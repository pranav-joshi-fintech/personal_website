import type { Draft } from "./types";

// Numeric ECON 101 questions built from templates with a fixed seed, so the same
// questions (and ids) appear on every visit. Every wrong choice comes from a
// specific, common mistake, and its note names that mistake.

function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
}

type R = () => number;
const ri = (r: R, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: R, xs: T[]) => xs[Math.floor(r() * xs.length)];
const n2 = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/0$/, ""));
const $ = (x: number) => (x < 0 ? "-$" : "$") + n2(Math.abs(x));
const GOODS = [["wheat", "cloth"], ["laptops", "phones"], ["maple syrup", "lumber"], ["cheese", "wine"], ["software", "furniture"]];
const MARKETS = ["coffee", "concert tickets", "e-bikes", "textbooks", "avocados", "gym memberships", "headphones", "pizza"];

type Template = (r: R) => Draft | null;

const T: Template[] = [
    // opportunity cost from production data
    (r) => {
        const [x, y] = pick(r, GOODS);
        const ax = ri(r, 2, 9), ay = ri(r, 2, 9), bx = ri(r, 2, 9), by = ri(r, 2, 9);
        if (ax === ay || ay * bx === by * ax) return null;
        return {
            topic: "basics",
            prompt: `In one hour, a worker in Northland can produce ${ax} units of ${x} or ${ay} units of ${y}. A worker in Southland can produce ${bx} units of ${x} or ${by} units of ${y}. What is Northland's opportunity cost of one unit of ${x}?`,
            correct: `${n2(ay / ax)} units of ${y}`,
            wrong: [
                [`${n2(ax / ay)} units of ${y}`, "Inverted: that is the cost of a unit of " + y + " measured in " + x + "."],
                [`${n2(by / bx)} units of ${y}`, "That is Southland's opportunity cost, not Northland's."],
                [`${ay} units of ${y}`, "That is the cost of a whole hour of " + x + " (" + ax + " units), not of one unit."],
            ],
            explanation: `Giving up one hour of ${y} (${ay} units) yields ${ax} units of ${x}, so one unit of ${x} costs ${ay}/${ax} = ${n2(ay / ax)} units of ${y}.`,
        };
    },
    // comparative advantage
    (r) => {
        const [x, y] = pick(r, GOODS);
        const ax = ri(r, 2, 12), ay = ri(r, 2, 12), bx = ri(r, 2, 12), by = ri(r, 2, 12);
        const ocA = ay / ax, ocB = by / bx;
        if (ocA === ocB) return null;
        const absA = ax > bx; // absolute advantage in x
        const caA = ocA < ocB;
        if (absA === caA && r() < 0.6) return null; // favour cases where absolute and comparative advantage differ
        const who = caA ? "Northland" : "Southland", other = caA ? "Southland" : "Northland";
        return {
            topic: "basics",
            prompt: `Per hour, Northland produces ${ax} ${x} or ${ay} ${y}; Southland produces ${bx} ${x} or ${by} ${y}. Which country has the comparative advantage in ${x}?`,
            correct: who,
            wrong: [
                [other, absA !== caA ? `${other} has the absolute advantage (more ${x} per hour), but comparative advantage depends on opportunity cost.` : `${other} has the higher opportunity cost of ${x}.`],
                ["Neither: one country is better at both goods", "Even a country with an absolute advantage in both goods has a comparative advantage in only one."],
                ["Both countries equally", "Comparative advantage is relative: if opportunity costs differ, exactly one country has it in each good."],
            ],
            explanation: `Opportunity cost of one ${x}: Northland ${n2(ocA)} ${y}, Southland ${n2(ocB)} ${y}. ${who} gives up less, so it has the comparative advantage in ${x}.`,
        };
    },
    // equilibrium
    (r) => {
        const m = pick(r, MARKETS);
        const P = ri(r, 4, 20), b = ri(r, 2, 6), d = ri(r, 1, 5), c = ri(r, 0, 30);
        const a = c + (b + d) * P, Q = c + d * P;
        return {
            topic: "sd",
            prompt: `In the market for ${m}, demand is Qd = ${a} − ${b}P and supply is Qs = ${c ? c + " + " : ""}${d}P. What are the equilibrium price and quantity?`,
            correct: `P = ${$(P)}, Q = ${Q}`,
            wrong: [
                [`P = ${$(P + 1)}, Q = ${c + d * (P + 1)}`, "At this price Qs exceeds Qd: there's a surplus, so it isn't an equilibrium."],
                [`P = ${$(P - 1)}, Q = ${a - b * (P - 1)}`, "At this price Qd exceeds Qs: there's a shortage, so it isn't an equilibrium."],
                [`P = ${$(P)}, Q = ${a}`, `${a} is the quantity demanded at a price of zero, not at the equilibrium price.`],
            ],
            explanation: `Set Qd = Qs: ${a} − ${b}P = ${c} + ${d}P, so ${b + d}P = ${a - c} and P = ${P}. Then Q = ${Q}.`,
        };
    },
    // price ceiling
    (r) => {
        const m = pick(r, MARKETS);
        const P = ri(r, 8, 20), b = ri(r, 2, 6), d = ri(r, 1, 5), c = ri(r, 0, 20);
        const a = c + (b + d) * P;
        const above = r() < 0.25;
        const pc = above ? P + ri(r, 1, 4) : P - ri(r, 1, 5);
        const qd = a - b * pc, qs = c + d * pc;
        if (above) {
            return {
                topic: "gov",
                prompt: `Demand for ${m} is Qd = ${a} − ${b}P and supply is Qs = ${c ? c + " + " : ""}${d}P. The government imposes a price ceiling of ${$(pc)}. What happens?`,
                correct: `Nothing: the ceiling is above the equilibrium price of ${$(P)}`,
                wrong: [
                    [`A shortage of ${qs - qd} units`, "A ceiling only binds if it is below the equilibrium price."],
                    [`A surplus of ${qs - qd} units`, "A ceiling allows prices below it; the market simply stays at equilibrium."],
                    [`Price rises to ${$(pc)}`, "A ceiling is a maximum, not a target: the price stays at equilibrium."],
                ],
                explanation: `Equilibrium: P = ${$(P)}. A ceiling of ${$(pc)} is above it, so it does not bind.`,
            };
        }
        return {
            topic: "gov",
            prompt: `Demand for ${m} is Qd = ${a} − ${b}P and supply is Qs = ${c ? c + " + " : ""}${d}P. The government imposes a price ceiling of ${$(pc)}. What is the result?`,
            correct: `A shortage of ${qd - qs} units`,
            wrong: [
                [`A surplus of ${qd - qs} units`, "A binding ceiling (below equilibrium) creates a shortage, not a surplus."],
                [`A shortage of ${qd - (c + d * P)} units`, "Measure the shortage as Qd − Qs at the ceiling price, not against the old equilibrium quantity."],
                ["No effect: ceilings only matter above equilibrium", "Backwards: a ceiling binds when it is below the equilibrium price."],
            ],
            explanation: `Equilibrium P = ${$(P)}. At ${$(pc)}: Qd = ${qd}, Qs = ${qs}. Shortage = ${qd} − ${qs} = ${qd - qs}. Quantity traded falls to ${qs}.`,
        };
    },
    // price floor
    (r) => {
        const m = pick(r, ["milk", "unskilled labour", "wheat", "taxi rides"]);
        const P = ri(r, 6, 18), b = ri(r, 2, 6), d = ri(r, 1, 5), c = ri(r, 0, 20);
        const a = c + (b + d) * P;
        const pf = P + ri(r, 1, 5);
        const qd = a - b * pf, qs = c + d * pf;
        if (qd <= 0) return null;
        return {
            topic: "gov",
            prompt: `In the market for ${m}, Qd = ${a} − ${b}P and Qs = ${c ? c + " + " : ""}${d}P. A price floor of ${$(pf)} is imposed. How many units are actually bought and sold?`,
            correct: `${qd}`,
            wrong: [
                [`${qs}`, "That is quantity supplied. With a surplus, sales are limited by buyers: the short side of the market."],
                [`${c + d * P}`, "That's the old equilibrium quantity; the binding floor reduces it."],
                [`${qs - qd}`, "That is the surplus (Qs − Qd), not the quantity traded."],
            ],
            explanation: `Equilibrium P = ${$(P)}, so the floor of ${$(pf)} binds. Qd = ${qd}, Qs = ${qs}. Trade is the smaller of the two: ${qd} units, leaving a surplus of ${qs - qd}.`,
        };
    },
    // midpoint elasticity
    (r) => {
        const m = pick(r, MARKETS);
        const p1 = ri(r, 2, 15), p2 = p1 + ri(r, 1, 6), q1 = ri(r, 20, 90), q2 = q1 - ri(r, 2, 30);
        if (q2 <= 0) return null;
        const e = ((q1 - q2) / ((q1 + q2) / 2)) / ((p2 - p1) / ((p1 + p2) / 2));
        const naive = ((q1 - q2) / q1) / ((p2 - p1) / p1);
        const E = Math.round(e * 100) / 100, N = Math.round(naive * 100) / 100, I = Math.round((1 / e) * 100) / 100;
        if (E === N || E === I || N === I || Math.abs(E - 1) < 0.05) return null;
        const cls = (x: number) => (x > 1 ? "elastic" : "inelastic");
        return {
            topic: "elast",
            prompt: `When the price of ${m} rises from ${$(p1)} to ${$(p2)}, quantity demanded falls from ${q1} to ${q2}. Using the midpoint method, the price elasticity of demand (in absolute value) is about:`,
            correct: `${E.toFixed(2)} (${cls(E)})`,
            wrong: [
                [`${N.toFixed(2)} (${cls(N)})`, "That uses the starting values as the base; the midpoint method uses the averages."],
                [`${I.toFixed(2)} (${cls(I)})`, "Inverted: elasticity is % change in quantity divided by % change in price."],
                [`${E.toFixed(2)} (${cls(E) === "elastic" ? "inelastic" : "elastic"})`, "Right number, wrong label: demand is elastic when the value exceeds 1."],
            ],
            explanation: `%ΔQ = ${q1 - q2}/${(q1 + q2) / 2} ≈ ${(((q1 - q2) / ((q1 + q2) / 2)) * 100).toFixed(1)}%, %ΔP = ${p2 - p1}/${(p1 + p2) / 2} ≈ ${(((p2 - p1) / ((p1 + p2) / 2)) * 100).toFixed(1)}%. Ratio ≈ ${E.toFixed(2)}, which is ${cls(E)}.`,
        };
    },
    // total revenue and elasticity
    (r) => {
        const m = pick(r, MARKETS);
        const e = pick(r, [0.2, 0.4, 0.5, 0.6, 0.8, 1.5, 2, 2.5, 3]);
        const x = pick(r, [2, 4, 5, 10]);
        const up = r() < 0.5;
        const dq = Math.round(e * x * 10) / 10;
        const trUp = up ? e < 1 : e > 1;
        return {
            topic: "elast",
            prompt: `The price elasticity of demand for ${m} is ${e} (absolute value). If the price ${up ? "rises" : "falls"} by ${x}%, then approximately:`,
            correct: `Quantity ${up ? "falls" : "rises"} ${dq}% and total revenue ${trUp ? "rises" : "falls"}`,
            wrong: [
                [`Quantity ${up ? "falls" : "rises"} ${dq}% and total revenue ${trUp ? "falls" : "rises"}`, e < 1 ? "With inelastic demand, price and total revenue move in the same direction." : "With elastic demand, price and total revenue move in opposite directions."],
                [`Quantity ${up ? "falls" : "rises"} ${Math.round((x / e) * 10) / 10}% and total revenue ${trUp ? "rises" : "falls"}`, "%ΔQ = elasticity × %ΔP, not %ΔP ÷ elasticity."],
                [`Quantity ${up ? "rises" : "falls"} ${dq}% and total revenue ${trUp ? "rises" : "falls"}`, "Law of demand: quantity moves opposite to price."],
            ],
            explanation: `%ΔQ ≈ ${e} × ${x}% = ${dq}%. Demand is ${e < 1 ? "inelastic, so revenue moves with price" : "elastic, so revenue moves against price"}: revenue ${trUp ? "rises" : "falls"}.`,
        };
    },
    // income elasticity
    (r) => {
        const g = pick(r, ["restaurant meals", "bus rides", "instant noodles", "bread", "cruises", "jewellery", "used cars", "electricity"]);
        const i1 = ri(r, 3, 8) * 10, i2 = i1 + ri(r, 1, 3) * 10;
        const q1 = ri(r, 20, 80);
        const kind = pick(r, ["inferior", "necessity", "luxury"]);
        const pctI = (i2 - i1) / ((i1 + i2) / 2);
        let q2: number;
        if (kind === "inferior") q2 = q1 - ri(r, 2, 10);
        else if (kind === "necessity") q2 = q1 + Math.max(1, Math.round(q1 * pctI * 0.4));
        else q2 = q1 + Math.round(q1 * pctI * 2.2) + 1;
        const e = ((q2 - q1) / ((q1 + q2) / 2)) / pctI;
        const cls = e < 0 ? "inferior good" : e < 1 ? "normal good (necessity)" : "normal good (luxury)";
        if (Math.abs(e - 1) < 0.08 || Math.abs(e) < 0.03) return null;
        const others = ["inferior good", "normal good (necessity)", "normal good (luxury)"].filter((c) => c !== cls);
        const why: Record<string, string> = {
            "inferior good": "Inferior goods have negative income elasticity: quantity falls as income rises.",
            "normal good (necessity)": "A necessity has income elasticity between 0 and 1.",
            "normal good (luxury)": "A luxury has income elasticity above 1: spending rises faster than income.",
        };
        return {
            topic: "elast",
            prompt: `When average income rises from $${i1}k to $${i2}k, the quantity of ${g} bought changes from ${q1} to ${q2}. Using midpoints, the income elasticity of demand is about ${e.toFixed(2)}. So ${g} is:`,
            correct: `a ${cls}`,
            wrong: [
                [`a ${others[0]}`, why[others[0]] + ` Here it is ${e.toFixed(2)}.`],
                [`a ${others[1]}`, why[others[1]] + ` Here it is ${e.toFixed(2)}.`],
                ["a substitute", "Substitutes and complements are about cross-price elasticity, not income."],
            ],
            explanation: `Income elasticity = %ΔQ ÷ %ΔIncome ≈ ${e.toFixed(2)}. ${why[cls]}`,
        };
    },
    // cross-price elasticity
    (r) => {
        const pairs = [["coffee", "tea"], ["printers", "ink"], ["gasoline", "SUVs"], ["Coke", "Pepsi"], ["hot dogs", "buns"], ["Netflix", "Disney+"]];
        const [x, y] = pick(r, pairs);
        const pctP = ri(r, 5, 20);
        const sign = r() < 0.5 ? 1 : -1;
        const pctQ = sign * ri(r, 2, 30);
        const e = pctQ / pctP;
        const rel = e > 0 ? "substitutes" : "complements";
        return {
            topic: "elast",
            prompt: `The price of ${y} rises ${pctP}% and the quantity of ${x} demanded ${pctQ > 0 ? "rises" : "falls"} ${Math.abs(pctQ)}%. The cross-price elasticity and the relationship are:`,
            correct: `${n2(Math.round(e * 100) / 100)}; ${rel}`,
            wrong: [
                [`${n2(Math.round(e * 100) / 100)}; ${rel === "substitutes" ? "complements" : "substitutes"}`, "Positive cross elasticity means substitutes; negative means complements."],
                [`${n2(Math.round((pctP / pctQ) * 100) / 100)}; ${rel}`, "Inverted: it's %ΔQ of one good over %ΔP of the other."],
                [`${n2(Math.abs(Math.round(e * 100) / 100) * (e > 0 ? -1 : 1))}; ${rel === "substitutes" ? "complements" : "substitutes"}`, "The sign matters for cross elasticity; don't drop or flip it."],
            ],
            explanation: `Cross elasticity = ${pctQ}% / ${pctP}% = ${n2(Math.round(e * 100) / 100)}. ${e > 0 ? "Positive: buyers switch to " + x + " when " + y + " gets pricier, so substitutes." : "Negative: they're used together, so complements."}`,
        };
    },
    // consumer surplus
    (r) => {
        const b = ri(r, 1, 4), Q = ri(r, 4, 20) * 2, P = ri(r, 2, 20);
        const a = P + b * Q;
        const cs = 0.5 * (a - P) * Q;
        return {
            topic: "eff",
            prompt: `Inverse demand is P = ${a} − ${b}Q and the market price is ${$(P)}. What is consumer surplus?`,
            correct: $(cs),
            wrong: [
                [$(2 * cs), "Forgot the ½: consumer surplus is a triangle, not a rectangle."],
                [$(P * Q), "That is total spending (P × Q), not the surplus above the price."],
                [$(0.5 * a * Q), "That is the whole area under demand; subtract what consumers actually pay."],
            ],
            explanation: `Q = (${a} − ${P})/${b} = ${Q}. CS = ½ × (${a} − ${P}) × ${Q} = ${$(cs)}.`,
        };
    },
    // producer surplus
    (r) => {
        const d = ri(r, 1, 4), Q = ri(r, 4, 20) * 2, c = ri(r, 0, 10);
        const P = c + d * Q;
        const ps = 0.5 * (P - c) * Q;
        return {
            topic: "eff",
            prompt: `Inverse supply is P = ${c ? c + " + " : ""}${d}Q and the market price is ${$(P)}. What is producer surplus?`,
            correct: $(ps),
            wrong: [
                [$(2 * ps), "Forgot the ½: producer surplus is the triangle between price and supply."],
                [$(P * Q), "That is total revenue, not surplus."],
                [$(0.5 * P * Q), c ? "That triangle runs down to $0, but supply starts at " + $(c) + "." : "That's half of revenue; check it against the supply curve's intercept."],
            ],
            explanation: `Q = (${P} − ${c})/${d} = ${Q}. PS = ½ × (${P} − ${c}) × ${Q} = ${$(ps)}.`,
        };
    },
    // tax incidence: price buyers pay
    (r) => {
        const m = pick(r, MARKETS);
        const b = ri(r, 1, 4), d = ri(r, 1, 4), k = ri(r, 1, 3), t = k * (b + d), Qt = ri(r, 5, 25), c = ri(r, 2, 15);
        const Q0 = Qt + k, a = c + (b + d) * Q0;
        const P0 = a - b * Q0, Pb = a - b * Qt, Ps = Pb - t;
        if (b === d) return null;
        return {
            topic: "gov",
            prompt: `For ${m}, inverse demand is P = ${a} − ${b}Q and inverse supply is P = ${c} + ${d}Q. A ${$(t)} per-unit tax is levied on sellers. What price do buyers pay after the tax?`,
            correct: $(Pb),
            wrong: [
                [$(P0 + t), "Assumes the whole tax is passed to buyers; that happens only with perfectly inelastic demand or perfectly elastic supply."],
                [$(P0), "A tax on sellers still raises the price buyers pay; who legally pays doesn't decide who bears it."],
                [$(Ps), "That's what sellers keep after paying the tax."],
            ],
            explanation: `Before: Q = ${Q0}, P = ${$(P0)}. With the tax, supply shifts up by ${t}: ${a} − ${b}Q = ${c + t} + ${d}Q gives Q = ${Qt}. Buyers pay ${$(Pb)}, sellers keep ${$(Ps)}. Buyers bear ${$(Pb - P0)} of the ${$(t)}.`,
        };
    },
    // deadweight loss of tax
    (r) => {
        const b = ri(r, 1, 4), d = ri(r, 1, 4), k = ri(r, 1, 3), t = k * (b + d), Qt = ri(r, 5, 25), c = ri(r, 2, 15);
        const Q0 = Qt + k, a = c + (b + d) * Q0;
        const dwl = 0.5 * t * k;
        return {
            topic: "gov",
            prompt: `Inverse demand is P = ${a} − ${b}Q, inverse supply is P = ${c} + ${d}Q. A per-unit tax of ${$(t)} is imposed. What is the deadweight loss?`,
            correct: $(dwl),
            wrong: [
                [$(t * k), "Forgot the ½: the deadweight loss is a triangle."],
                [$(t * Qt), "That's the government's tax revenue, which is a transfer, not a loss."],
                [$(0.5 * t * Qt), "Use the drop in quantity (" + k + " units) as the base, not the after-tax quantity."],
            ],
            explanation: `Quantity falls from ${Q0} to ${Qt} (a fall of ${k}). DWL = ½ × tax × ΔQ = ½ × ${t} × ${k} = ${$(dwl)}.`,
        };
    },
    // tax revenue
    (r) => {
        const b = ri(r, 1, 4), d = ri(r, 1, 4), k = ri(r, 1, 3), t = k * (b + d), Qt = ri(r, 5, 25), c = ri(r, 2, 15);
        const Q0 = Qt + k, a = c + (b + d) * Q0;
        return {
            topic: "gov",
            prompt: `Inverse demand is P = ${a} − ${b}Q and inverse supply is P = ${c} + ${d}Q. How much revenue does a ${$(t)} per-unit tax raise?`,
            correct: $(t * Qt),
            wrong: [
                [$(t * Q0), "Uses the pre-tax quantity; the tax reduces quantity before it's collected."],
                [$(0.5 * t * k), "That's the deadweight loss."],
                [$((a - b * Qt) * Qt), "That's buyers' total spending, not the tax collected."],
            ],
            explanation: `After-tax quantity: ${a} − ${b}Q = ${c + t} + ${d}Q gives Q = ${Qt}. Revenue = ${t} × ${Qt} = ${$(t * Qt)}.`,
        };
    },
    // tariff: imports
    (r) => {
        const g = pick(r, ["steel", "sugar", "running shoes", "solar panels", "t-shirts"]);
        const b = ri(r, 2, 5), d = ri(r, 2, 5), pw = ri(r, 4, 10), t = ri(r, 1, 3), s0 = ri(r, 0, 10);
        const a = ri(r, 100, 200);
        const qd = (p: number) => a - b * p, qs = (p: number) => s0 + d * p;
        const m0 = qd(pw) - qs(pw), m1 = qd(pw + t) - qs(pw + t);
        if (m1 <= 0) return null;
        return {
            topic: "trade",
            prompt: `Canada's demand for ${g} is Qd = ${a} − ${b}P and domestic supply is Qs = ${s0 ? s0 + " + " : ""}${d}P. The world price is ${$(pw)}. After a ${$(t)} tariff, how many units are imported?`,
            correct: `${m1}`,
            wrong: [
                [`${m0}`, "That's imports at the world price, before the tariff."],
                [`${qd(pw + t)}`, "That's total domestic consumption; subtract domestic production."],
                [`${m0 - m1}`, "That's the fall in imports caused by the tariff."],
            ],
            explanation: `Domestic price becomes ${$(pw + t)}. Qd = ${qd(pw + t)}, Qs = ${qs(pw + t)}, so imports = ${m1} (down from ${m0}).`,
        };
    },
    // tariff revenue
    (r) => {
        const b = ri(r, 2, 5), d = ri(r, 2, 5), pw = ri(r, 4, 10), t = ri(r, 1, 3), s0 = ri(r, 0, 10);
        const a = ri(r, 100, 200);
        const qd = (p: number) => a - b * p, qs = (p: number) => s0 + d * p;
        const m0 = qd(pw) - qs(pw), m1 = qd(pw + t) - qs(pw + t);
        if (m1 <= 0) return null;
        return {
            topic: "trade",
            prompt: `Domestic demand is Qd = ${a} − ${b}P, domestic supply is Qs = ${s0 ? s0 + " + " : ""}${d}P and the world price is ${$(pw)}. What revenue does a ${$(t)} per-unit tariff raise?`,
            correct: $(t * m1),
            wrong: [
                [$(t * m0), "Uses imports before the tariff; the tariff reduces imports."],
                [$(t * qd(pw + t)), "The tariff applies only to imports, not to domestically produced units."],
                [$((pw + t) * m1), "That's total spending on imports, not the tariff collected."],
            ],
            explanation: `At ${$(pw + t)}, imports = ${qd(pw + t)} − ${qs(pw + t)} = ${m1}. Revenue = ${t} × ${m1} = ${$(t * m1)}.`,
        };
    },
    // marginal utility per dollar
    (r) => {
        const pa = ri(r, 1, 6), pb = ri(r, 1, 6), mua = ri(r, 4, 40), mub = ri(r, 4, 40);
        const ra = mua / pa, rb = mub / pb;
        if (ra === rb || mua === mub || pa === pb) return null;
        if ((mua > mub) === (ra > rb)) return null; // make "pick the higher MU" a trap
        const best = ra > rb ? "A" : "B", other = best === "A" ? "B" : "A";
        return {
            topic: "util",
            prompt: `Sam spends all their budget. For the last units bought, good A gives marginal utility ${mua} at price ${$(pa)}, and good B gives ${mub} at price ${$(pb)}. To raise total utility, Sam should:`,
            correct: `Buy more ${best} and less ${other}`,
            wrong: [
                [`Buy more ${other} and less ${best}`, `${other} has the higher marginal utility, but compare utility per dollar: ${n2(Math.round((other === "A" ? ra : rb) * 100) / 100)} vs ${n2(Math.round((best === "A" ? ra : rb) * 100) / 100)}.`],
                ["Keep the same bundle: it's already optimal", "Optimal requires MU_A/P_A = MU_B/P_B, which fails here."],
                ["Buy more of both goods", "The budget is fully spent; more of one means less of the other."],
            ],
            explanation: `MU per dollar: A = ${mua}/${pa} ≈ ${n2(Math.round(ra * 100) / 100)}, B = ${mub}/${pb} ≈ ${n2(Math.round(rb * 100) / 100)}. Move spending toward ${best} until the ratios are equal.`,
        };
    },
    // budget line
    (r) => {
        const px = ri(r, 2, 10), py = ri(r, 2, 10), M = px * py * ri(r, 2, 6);
        if (px === py) return null;
        return {
            topic: "util",
            prompt: `Income is ${$(M)}, the price of X is ${$(px)} and the price of Y is ${$(py)}. With X on the horizontal axis, what is the slope of the budget line, and where does it meet the X axis?`,
            correct: `Slope −${n2(Math.round((px / py) * 100) / 100)}; meets X axis at ${M / px}`,
            wrong: [
                [`Slope −${n2(Math.round((py / px) * 100) / 100)}; meets X axis at ${M / px}`, "Inverted: slope is −Px/Py (the relative price of the horizontal good)."],
                [`Slope −${n2(Math.round((px / py) * 100) / 100)}; meets X axis at ${M / py}`, "M/Py is the Y-axis intercept: the most Y you can afford."],
                [`Slope +${n2(Math.round((px / py) * 100) / 100)}; meets X axis at ${M / px}`, "A budget line slopes down: more X means less Y."],
            ],
            explanation: `X-intercept = M/Px = ${M / px}. Y-intercept = M/Py = ${M / py}. Slope = −Px/Py = −${n2(Math.round((px / py) * 100) / 100)}.`,
        };
    },
    // marginal cost from a TC table
    (r) => {
        const fc = ri(r, 2, 10) * 10;
        const mcs = [ri(r, 10, 20)];
        mcs.push(mcs[0] - ri(r, 1, 5));
        for (let i = 2; i < 5; i++) mcs.push(mcs[i - 1] + ri(r, 3, 10));
        const tc = [fc];
        mcs.forEach((m) => tc.push(tc[tc.length - 1] + m));
        const q = ri(r, 3, 5);
        const atc = tc[q] / q, avc = (tc[q] - fc) / q;
        if ([mcs[q - 1], atc, avc].some((v, i, arr) => arr.indexOf(v) !== i)) return null;
        return {
            topic: "cost",
            prompt: `A firm's total cost for outputs 0 to 5 is: ${tc.map((v, i) => `Q=${i}: $${v}`).join(", ")}. What is the marginal cost of the ${q === 3 ? "3rd" : q + "th"} unit?`,
            correct: $(mcs[q - 1]),
            wrong: [
                [$(Math.round(atc * 100) / 100), "That's average total cost at Q = " + q + " (TC ÷ Q)."],
                [$(Math.round(avc * 100) / 100), "That's average variable cost at Q = " + q + "."],
                [$(tc[q] - fc), "That's total variable cost; MC is the change in TC from one more unit."],
            ],
            explanation: `MC = TC(${q}) − TC(${q - 1}) = ${tc[q]} − ${tc[q - 1]} = ${$(mcs[q - 1])}. Fixed cost is TC at Q = 0: ${$(fc)}.`,
        };
    },
    // ATC vs AVC
    (r) => {
        const fc = ri(r, 2, 12) * 10, q = ri(r, 4, 20), vc = q * ri(r, 3, 15);
        const atc = (fc + vc) / q, avc = vc / q, afc = fc / q;
        if (!Number.isInteger(afc * 100)) return null;
        return {
            topic: "cost",
            prompt: `A firm has fixed cost ${$(fc)}. Producing ${q} units, its variable cost is ${$(vc)}. What is its average total cost?`,
            correct: $(Math.round(atc * 100) / 100),
            wrong: [
                [$(Math.round(avc * 100) / 100), "That's average variable cost; ATC includes fixed cost too."],
                [$(fc + vc), "That's total cost; divide by output."],
                [$(Math.round(afc * 100) / 100), "That's average fixed cost alone."],
            ],
            explanation: `ATC = (FC + VC)/Q = (${fc} + ${vc})/${q} = ${$(Math.round(atc * 100) / 100)} = AFC ${$(Math.round(afc * 100) / 100)} + AVC ${$(Math.round(avc * 100) / 100)}.`,
        };
    },
    // perfect competition: shutdown decision
    (r) => {
        const avc = ri(r, 4, 20), atc = avc + ri(r, 2, 8);
        const kind = pick<"profit" | "loss" | "shut">(r, ["profit", "loss", "shut"]);
        const P = kind === "profit" ? atc + ri(r, 1, 5) : kind === "loss" ? ri(r, avc + 1, atc - 1) : avc - ri(r, 1, 3);
        if (P <= 0 || (kind === "loss" && P >= atc)) return null;
        const C = {
            profit: "Produce where P = MC and earn an economic profit",
            loss: "Keep producing where P = MC, at a loss smaller than fixed cost",
            shut: "Shut down temporarily, losing only fixed cost",
        };
        const N = {
            profit: "Price is above minimum ATC, so the firm earns a profit, not a loss.",
            loss: "Price is between minimum AVC and minimum ATC: producing covers variable cost and part of fixed cost.",
            shut: "Price is below minimum AVC: every unit loses money on top of fixed cost.",
        };
        const wrongKinds = (["profit", "loss", "shut"] as const).filter((k) => k !== kind);
        return {
            topic: "pc",
            prompt: `A perfectly competitive firm's minimum AVC is ${$(avc)} and minimum ATC is ${$(atc)}. The market price is ${$(P)}. In the short run the firm should:`,
            correct: C[kind],
            wrong: [
                [C[wrongKinds[0]], N[kind]],
                [C[wrongKinds[1]], N[kind]],
                ["Raise its price above the market price", "A price taker can't: it would sell nothing."],
            ],
            explanation: `Compare P with min AVC (shutdown point) and min ATC (break-even point). P = ${$(P)}: ${N[kind]}`,
        };
    },
    // perfect competition: profit
    (r) => {
        const q = ri(r, 10, 60), atc = ri(r, 5, 30), P = atc + ri(r, -6, 8), avc = atc - ri(r, 1, 5);
        if (P <= avc || P === atc) return null;
        const pi = (P - atc) * q;
        return {
            topic: "pc",
            prompt: `A competitive firm sells ${q} units at the market price of ${$(P)}. At that output, ATC = ${$(atc)} and AVC = ${$(avc)}. What is its economic profit?`,
            correct: $(pi),
            wrong: [
                [$((P - avc) * q), "Using AVC ignores fixed cost; that's the contribution to fixed cost, not profit."],
                [$(P * q), "That's total revenue."],
                [$(-pi), "Sign flipped: profit = (P − ATC) × Q."],
            ],
            explanation: `Profit = (P − ATC) × Q = (${P} − ${atc}) × ${q} = ${$(pi)}.`,
        };
    },
    // perfect competition: output choice
    (r) => {
        const m = ri(r, 2, 12), k = ri(r, 1, 4), Q = ri(r, 3, 20), P = m + k * Q;
        return {
            topic: "pc",
            prompt: `A perfectly competitive firm's marginal cost is MC = ${m} + ${k}Q. The market price is ${$(P)} (above minimum AVC). How much should it produce?`,
            correct: `${Q}`,
            wrong: [
                [`${Math.round((P / k) * 100) / 100}`, "Dropped the intercept of MC: solve P = " + m + " + " + k + "Q."],
                [`${Math.round(((P - m) / (2 * k)) * 100) / 100}`, "That treats MR as falling (a monopoly). For a price taker, MR = P."],
                [`${Math.round(((P + m) / k) * 100) / 100}`, "Sign slip when moving the intercept across."],
            ],
            explanation: `A price taker's MR = P. Set P = MC: ${P} = ${m} + ${k}Q, so Q = ${Q}.`,
        };
    },
    // monopoly price and quantity
    (r) => {
        const b = ri(r, 1, 4), c = ri(r, 2, 20), Q = ri(r, 3, 20);
        const a = c + 2 * b * Q, P = a - b * Q;
        return {
            topic: "mono",
            prompt: `A single-price monopoly faces inverse demand P = ${a} − ${b}Q and constant marginal cost ${$(c)}. What are its profit-maximizing quantity and price?`,
            correct: `Q = ${Q}, P = ${$(P)}`,
            wrong: [
                [`Q = ${2 * Q}, P = ${$(c)}`, "That's the competitive outcome (P = MC). A monopoly sets MR = MC."],
                [`Q = ${Q}, P = ${$(c)}`, "Right quantity, but the price is read off the demand curve, not the MR or MC curve."],
                [`Q = ${Math.round((a / (2 * b)) * 100) / 100}, P = ${$(Math.round((a / 2) * 100) / 100)}`, "MR = 0 maximizes revenue, not profit (unless MC = 0)."],
            ],
            explanation: `MR = ${a} − ${2 * b}Q (twice the slope of demand). MR = MC: ${a} − ${2 * b}Q = ${c}, so Q = ${Q}. Price from demand: P = ${a} − ${b}(${Q}) = ${$(P)}.`,
        };
    },
    // monopoly deadweight loss
    (r) => {
        const b = ri(r, 1, 4), c = ri(r, 2, 20), Q = ri(r, 3, 20);
        const a = c + 2 * b * Q, P = a - b * Q;
        const dwl = 0.5 * (P - c) * Q;
        return {
            topic: "mono",
            prompt: `Inverse demand is P = ${a} − ${b}Q and marginal cost is constant at ${$(c)}. Compared with perfect competition, what deadweight loss does a single-price monopoly create?`,
            correct: $(dwl),
            wrong: [
                [$(0.5 * (a - c) * 2 * Q), "That is total surplus under perfect competition, not the part monopoly destroys."],
                [$((P - c) * Q), "That's the monopoly's profit (or the DWL without the ½). Profit is a transfer from consumers, not a loss to society."],
                [$(0.5 * P * Q), "Used the full price as the triangle's height; the height is the markup P − MC."],
            ],
            explanation: `Monopoly: Q = ${Q}, P = ${$(P)}. Competition: P = MC = ${c}, Q = ${2 * Q}. DWL = ½ × (${P} − ${c}) × (${2 * Q} − ${Q}) = ${$(dwl)}.`,
        };
    },
    // marginal revenue at a point
    (r) => {
        const b = ri(r, 1, 5), Q = ri(r, 2, 15), a = b * Q + ri(r, 5, 40);
        const P = a - b * Q, mr = a - 2 * b * Q;
        if (mr === P - b) return null;
        return {
            topic: "mono",
            prompt: `A monopoly faces inverse demand P = ${a} − ${b}Q. What is marginal revenue when it sells ${Q} units?`,
            correct: $(mr),
            wrong: [
                [$(P), "That's the price. For a single-price monopoly MR < P, because selling more lowers the price on every unit."],
                [$(P * Q), "That's total revenue."],
                [$(a - b * Q / 2), "MR has twice the slope of demand, not half."],
            ],
            explanation: `TR = ${a}Q − ${b}Q², so MR = ${a} − ${2 * b}Q = ${$(mr)} at Q = ${Q} (while P = ${$(P)}).`,
        };
    },
];

export function generated(): Draft[] {
    const out: Draft[] = [];
    const perTemplate = 10;
    T.forEach((tmpl, ti) => {
        const r = mulberry32(1010 + ti * 7919);
        const seen = new Set<string>();
        let made = 0;
        for (let tries = 0; made < perTemplate && tries < 2000; tries++) {
            const q = tmpl(r);
            if (!q) continue;
            const texts = [q.correct, ...q.wrong.map((w) => w[0])];
            if (new Set(texts).size !== 4 || seen.has(q.prompt)) continue;
            seen.add(q.prompt);
            out.push(q);
            made++;
        }
    });
    return out;
}
