// Generates the multiple-choice bank. Every question comes from a template whose
// answer is computed from its random parameters, so the answer key can't be wrong
// by typo. Same seed -> same 1000 questions every time (ids are stable).

import type { MCQ, Topic } from "./topics";

const t = String.raw; // keeps TeX backslashes intact inside templates

// ---------- small helpers ----------
function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
}

type Rng = () => number;
const int = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const pick = <T,>(r: Rng, xs: readonly T[]) => xs[Math.floor(r() * xs.length)];
const nonzero = (r: Rng, a: number, b: number) => {
    let x = 0;
    while (x === 0) x = int(r, a, b);
    return x;
};
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Reduced fraction as TeX: 3, -\frac{1}{2}, ... */
function fr(n: number, d = 1): string {
    if (d === 0) throw new Error("zero denominator");
    if (d < 0) {
        n = -n;
        d = -d;
    }
    const g = gcd(n, d) || 1;
    n /= g;
    d /= g;
    if (d === 1) return `${n}`;
    return n < 0 ? t`-\frac{${-n}}{${d}}` : t`\frac{${n}}{${d}}`;
}

/** Polynomial from coefficients, highest degree first. */
function poly(cs: number[], v = "x"): string {
    const deg = cs.length - 1;
    let out = "";
    cs.forEach((c, i) => {
        const p = deg - i;
        if (c === 0) return;
        const sign = c < 0 ? "-" : "+";
        const abs = Math.abs(c);
        const coef = abs === 1 && p > 0 ? "" : `${abs}`;
        const term = p === 0 ? `${abs}` : p === 1 ? `${coef}${v}` : `${coef}${v}^{${p}}`;
        out += out === "" ? (c < 0 ? `-${term}` : term) : ` ${sign} ${term}`;
    });
    return out || "0";
}

/** "+ 3" / "- 3" for appending a constant. */
const plus = (k: number) => (k === 0 ? "" : k < 0 ? ` - ${-k}` : ` + ${k}`);
/** coefficient in front of a symbol: 1 -> "", -1 -> "-", 3 -> "3" */
const coef = (k: number) => (k === 1 ? "" : k === -1 ? "-" : `${k}`);
const ePow = (k: number) => (k === 0 ? "1" : k === 1 ? "e" : `e^{${k}}`);

type Draft = { prompt: string; answer: string; wrong: (string | number)[]; explanation: string } | null;
type Template = { topic: Topic; marks: number; make: (r: Rng) => Draft };

// ---------- templates ----------
const templates: Template[] = [
    // ---- absolute values ----
    // ---- series & sup/inf (course notes ch. 1) ----
    {
        topic: "seq",
        marks: 2,
        make: (r) => {
            const p = int(r, 1, 4), q = int(r, p + 1, 7), s = pick(r, [1, 1, -1]), k = int(r, 0, 2), c = int(r, 1, 5);
            if (gcd(p, q) !== 1) return null;
            const sp = s * p;
            const first = fr(c * sp ** k, q ** k);
            const sum = fr(c * sp ** k * q, q ** k * (q - sp));
            return {
                prompt: t`Find $\displaystyle\sum_{n=${k}}^{\infty} ${c === 1 ? "" : c}\left(${fr(sp, q)}\right)^{n}$.`,
                answer: sum,
                wrong: [fr(c * q, q - sp), fr(c * sp ** (k + 1) * q, q ** (k + 1) * (q - sp)), fr(c * sp ** k * q, q ** k * (q + sp)), first],
                explanation: t`Geometric series with ratio $r = ${fr(sp, q)}$, $|r| < 1$, so it converges. First term (at $n = ${k}$): $${first}$. Sum $= \frac{\text{first term}}{1 - r} = ${first} \div ${fr(q - sp, q)} = ${sum}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 1,
        make: (r) => {
            const a = int(r, 1, 5), b = int(r, -3, 5), c = int(r, 1, 5), d = int(r, 1, 6);
            const div = t`\text{The series diverges.}`, conv = t`\text{The series converges.}`, inc = t`\text{The test is inconclusive.}`;
            if (r() < 0.5) {
                const term = t`\frac{${poly([a, b], "n")}}{${poly([c, d], "n")}}`;
                return {
                    prompt: t`What does the Divergence Test say about $\displaystyle\sum_{n=1}^{\infty} ${term}$?`,
                    answer: div,
                    wrong: [conv, inc, t`\text{The series converges to } ${fr(a, c)}.`],
                    explanation: t`The terms $${term} \to ${fr(a, c)} \ne 0$, so the series diverges.`,
                };
            }
            const term = r() < 0.5 ? t`\frac{${a}}{n + ${d}}` : t`\frac{${coef(a)}n}{n^2 + ${d}}`;
            return {
                prompt: t`What does the Divergence Test say about $\displaystyle\sum_{n=1}^{\infty} ${term}$?`,
                answer: inc,
                wrong: [div, conv, t`\text{The series converges to } 0.`],
                explanation: t`The terms tend to $0$, and the Divergence Test only gives a conclusion when they don't. (This series does diverge, by comparison with $\sum \frac{1}{n}$, but not by this test.)`,
            };
        },
    },
    {
        topic: "seq",
        marks: 2,
        make: (r) => {
            const a = int(r, 1, 6), c = int(r, 1, 5), b = int(r, -6, 6);
            if (a * c - b <= 0) return null;
            const set = t`S = \left\{ \frac{${poly([a, b], "n")}}{n + ${c}} : n \in \mathbb{N} \right\}`;
            const first = fr(a + b, 1 + c);
            const why = t`$\frac{${poly([a, b], "n")}}{n + ${c}} = ${a} - \frac{${a * c - b}}{n + ${c}}$ increases with $n$ towards $${a}$ but never reaches it. So $\sup S = ${a}$ (not attained) and $\inf S = \min S = ${first}$, at $n = 1$.`;
            if (r() < 0.5)
                return { prompt: t`Let $${set}$. Find $\sup S$.`, answer: `${a}`, wrong: [first, fr(b, c), `${a + b}`, t`\text{S has no supremum}`], explanation: why };
            return { prompt: t`Let $${set}$. Find $\inf S$.`, answer: first, wrong: [`${a}`, fr(b, c), "0", t`\text{S has no infimum}`], explanation: why };
        },
    },
    {
        topic: "abs",
        marks: 3,
        make: (r) => {
            // |x - a| + |x - b| = c with a < b, c > b - a: two solutions
            const a = int(r, -5, 3), b = a + int(r, 1, 5), c = b - a + 2 * int(r, 1, 4);
            const x1 = (a + b - c) / 2, x2 = (a + b + c) / 2;
            return {
                prompt: t`Find all solutions of $|x${plus(-a)}| + |x${plus(-b)}| = ${c}$.`,
                answer: t`x = ${x1} \text{ or } x = ${x2}`,
                wrong: [t`x = ${x2} \text{ only}`, t`x = ${a + b - c} \text{ or } x = ${a + b + c}`, t`${a} \le x \le ${b}`, t`\text{no solutions}`],
                explanation: t`For $x \ge ${b}$: $2x ${plus(-(a + b))} = ${c}$ gives $x = ${x2}$. For $x \le ${a}$: $${a + b} - 2x = ${c}$ gives $x = ${x1}$. Between them the sum is constant $${b - a} \ne ${c}$.`,
            };
        },
    },

    // ---- sequences ----
    {
        topic: "seq",
        marks: 1,
        make: (r) => {
            const a = nonzero(r, -6, 6), b = int(r, -9, 9), c = nonzero(r, -9, 9);
            const d = nonzero(r, -6, 6), e = int(r, -9, 9), f = nonzero(r, -9, 9);
            const deg = pick(r, [2, 3]);
            const num = deg === 2 ? poly([a, b, c], "n") : poly([a, 0, b, c], "n");
            const den = deg === 2 ? poly([d, e, f], "n") : poly([d, e, 0, f], "n");
            return {
                prompt: t`Find $\displaystyle\lim_{n\to\infty} \frac{${num}}{${den}}$.`,
                answer: fr(a, d),
                wrong: [fr(c, f), fr(d, a), "0", t`\text{diverges}`, fr(a + b + c, d + e + f || 1)],
                explanation: t`Divide top and bottom by $n^{${deg}}$; every other term goes to $0$, leaving $${fr(a, d)}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 2,
        make: (r) => {
            const a = int(r, 1, 9), b = nonzero(r, -6, 8);
            if (a === b) return null;
            return {
                prompt: t`Find $\displaystyle\lim_{n\to\infty} \left(\sqrt{n^2 + ${a}n} - \sqrt{n^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)}n}\right)$.`,
                answer: fr(a - b, 2),
                wrong: ["0", fr(a - b), t`\infty`, fr(a + b, 2), fr(a - b, 4)],
                explanation: t`Multiply by the conjugate: $\frac{(${a}${plus(-b)})n}{\sqrt{n^2+${a}n}+\sqrt{n^2${b < 0 ? "-" : "+"}${Math.abs(b)}n}}$. Dividing by $n$, the denominator tends to $2$, so the limit is $${fr(a - b, 2)}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 2,
        make: (r) => {
            const a = nonzero(r, -4, 5), b = int(r, 1, 4);
            return {
                prompt: t`Find $\displaystyle\lim_{n\to\infty} \left(1 ${a < 0 ? "-" : "+"} \frac{${Math.abs(a)}}{n}\right)^{${b === 1 ? "" : b}n}$.`,
                answer: ePow(a * b),
                wrong: [ePow(a), "1", t`e^{${fr(a, b)}}`, ePow(a + b), t`\infty`],
                explanation: t`$\left(1 + \frac{a}{n}\right)^{n} \to e^{a}$, so raising to the power $${b}$ gives $e^{${a}\cdot ${b}} = ${ePow(a * b)}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 3,
        make: (r) => {
            if (r() < 0.5) {
                const L = int(r, 2, 7), k = L * L - L;
                return {
                    prompt: t`Find $\displaystyle\lim_{n\to\infty} a_n$, where $a_1 = 1$ and $a_{n+1} = \sqrt{${k} + a_n}$.`,
                    answer: `${L}`,
                    wrong: [t`\sqrt{${k}}`, `${L + 1}`, `${1 - L}`, `${L - 1}`, `${k}`],
                    explanation: t`If $a_n \to L$ then $L = \sqrt{${k} + L}$, so $L^2 - L - ${k} = 0 = (L - ${L})(L + ${L - 1})$. All terms are positive, so $L = ${L}$.`,
                };
            }
            const p = pick(r, [2, 3, 4]), q = nonzero(r, -6, 9);
            return {
                prompt: t`Assuming it converges, find the limit of $a_1 = 0$, $a_{n+1} = \frac{a_n}{${p}} ${q < 0 ? "-" : "+"} ${Math.abs(q)}$.`,
                answer: fr(q * p, p - 1),
                wrong: [`${q}`, fr(q, p - 1), fr(q * p, p + 1), "0"],
                explanation: t`The limit satisfies $L = \frac{L}{${p}} + ${q}$, so $L\left(1 - \frac{1}{${p}}\right) = ${q}$ and $L = ${fr(q * p, p - 1)}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 2,
        make: (r) => {
            const a = int(r, 2, 8), b = int(r, a + 1, 9);
            return {
                prompt: t`Find $\displaystyle\lim_{n\to\infty} \left(${a}^n + ${b}^n\right)^{1/n}$.`,
                answer: `${b}`,
                wrong: [`${a}`, `${a + b}`, "1", `${a * b}`, t`\infty`],
                explanation: t`$${b}^n \le ${a}^n + ${b}^n \le 2\cdot ${b}^n$, so $${b} \le (\ldots)^{1/n} \le 2^{1/n}\cdot ${b} \to ${b}$. By the squeeze theorem the limit is $${b}$.`,
            };
        },
    },
    {
        topic: "seq",
        marks: 1,
        make: (r) => {
            const a = nonzero(r, -7, 7), b = int(r, 1, 9), c = nonzero(r, -7, 7), d = int(r, 1, 9);
            return {
                prompt: t`Find $\displaystyle\lim_{n\to\infty} \frac{${coef(a)}n + (-1)^n \cdot ${b}}{${coef(c)}n + ${d}}$.`,
                answer: fr(a, c),
                wrong: [fr(b, d), t`\text{does not exist}`, "0", fr(a + b, c + d || 1)],
                explanation: t`Divide by $n$: $\frac{${a} + (-1)^n ${b}/n}{${c} + ${d}/n}$. Since $|(-1)^n ${b}/n| \le ${b}/n \to 0$, the limit is $${fr(a, c)}$.`,
            };
        },
    },

    // ---- limits ----
    {
        topic: "lim",
        marks: 2,
        make: (r) => {
            const rr = int(r, -5, 5), s = int(r, -5, 5), u = int(r, -5, 5);
            if (s === rr || u === rr || s === u) return null;
            return {
                prompt: t`Find $\displaystyle\lim_{x\to ${rr}} \frac{${poly([1, -(rr + s), rr * s])}}{${poly([1, -(rr + u), rr * u])}}$.`,
                answer: fr(rr - s, rr - u),
                wrong: [t`\text{does not exist}`, u !== 0 ? fr(s, u) : "1", "0", rr + u !== 0 ? fr(rr + s, rr + u) : "-1", fr(rr - u, rr - s)],
                explanation: t`Factor: $\frac{(x${plus(-rr)})(x${plus(-s)})}{(x${plus(-rr)})(x${plus(-u)})} = \frac{x${plus(-s)}}{x${plus(-u)}}$ for $x \ne ${rr}$. Plug in $x = ${rr}$: $${fr(rr - s, rr - u)}$.`,
            };
        },
    },
    {
        topic: "lim",
        marks: 1,
        make: (r) => {
            const a = int(r, 1, 9), b = int(r, 1, 9);
            if (a === b) return null;
            const kind = pick(r, ["sin/x", "tan/sin", "sin/sin"]);
            const top = kind === "sin/x" ? t`\sin(${coef(a)}x)` : kind === "tan/sin" ? t`\tan(${coef(a)}x)` : t`\sin(${coef(a)}x)`;
            const bot = kind === "sin/x" ? `${coef(b)}x` : t`\sin(${coef(b)}x)`;
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{${top}}{${bot}}$.`,
                answer: fr(a, b),
                wrong: [fr(b, a), "1", "0", `${a * b}`],
                explanation: t`Write it as $\frac{${top}}{${a}x}\cdot\frac{${b}x}{${bot}}\cdot\frac{${a}}{${b}}$. Using $\frac{\sin u}{u} \to 1$ (and $\frac{\tan u}{u} \to 1$), the limit is $${fr(a, b)}$.`,
            };
        },
    },
    {
        topic: "lim",
        marks: 2,
        make: (r) => {
            const a = int(r, 1, 7);
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{1 - \cos(${coef(a)}x)}{x^2}$.`.replace("cos(x)", "cos x"),
                answer: fr(a * a, 2),
                wrong: [fr(a, 2), `${a * a}`, "0", fr(a * a, 4), "1"],
                explanation: t`Multiply by $1 + \cos(${a}x)$: $\frac{\sin^2(${a}x)}{x^2(1+\cos(${a}x))} = ${a * a}\left(\frac{\sin ${a}x}{${a}x}\right)^2 \frac{1}{1+\cos ${a}x} \to ${a * a}\cdot 1 \cdot \frac{1}{2} = ${fr(a * a, 2)}$.`,
            };
        },
    },
    {
        topic: "lim",
        marks: 3,
        make: (r) => {
            const k = int(r, 1, 5), b = int(r, -9, 9), c = nonzero(r, -6, 6), d = int(r, -9, 9);
            const neg = r() < 0.6;
            const ans = neg ? fr(-k, c) : fr(k, c);
            return {
                prompt: t`Find $\displaystyle\lim_{x\to ${neg ? "-" : ""}\infty} \frac{\sqrt{${poly([k * k, b, 0])}}}{${poly([c, d])}}$.`,
                answer: ans,
                wrong: [neg ? fr(k, c) : fr(-k, c), fr(k * k, c), "0", t`\infty`],
                explanation: neg
                    ? t`For $x < 0$, $\sqrt{x^2} = |x| = -x$, so $\sqrt{${k * k}x^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)}x} = -x\sqrt{${k * k} ${b < 0 ? "-" : "+"} ${Math.abs(b)}/x}$. Dividing top and bottom by $x$ gives $\frac{-\sqrt{${k * k}}}{${c}} = ${ans}$.`
                    : t`Factor $x$ out of the root ($\sqrt{x^2} = x$ for $x > 0$) and divide by $x$: $\frac{\sqrt{${k * k}}}{${c}} = ${ans}$.`,
            };
        },
    },
    {
        topic: "lim",
        marks: 1,
        make: (r) => {
            const a = nonzero(r, -6, 6), b = nonzero(r, -9, 9), c = nonzero(r, -6, 6), d = nonzero(r, -9, 9);
            if (a * d === b * c) return null;
            const neg = r() < 0.5;
            return {
                prompt: t`Find $\displaystyle\lim_{x\to ${neg ? "-" : ""}\infty} \frac{${coef(a)}e^{x}${plus(b)}}{${coef(c)}e^{x}${plus(d)}}$.`,
                answer: neg ? fr(b, d) : fr(a, c),
                wrong: [neg ? fr(a, c) : fr(b, d), "1", "0", fr(a + b, c + d || 1)],
                explanation: neg
                    ? t`As $x \to -\infty$, $e^x \to 0$, so the limit is $\frac{${b}}{${d}} = ${fr(b, d)}$.`
                    : t`Divide top and bottom by $e^x$; $e^{-x} \to 0$, leaving $\frac{${a}}{${c}} = ${fr(a, c)}$.`,
            };
        },
    },
    {
        topic: "lim",
        marks: 2,
        make: (r) => {
            const m = nonzero(r, -6, 6), b = int(r, -9, 9), a = int(r, -5, 5), k = pick(r, [10, 20, 50, 100, 1000]);
            return {
                prompt: t`For $\displaystyle\lim_{x\to ${a}} (${poly([m, b])}) = ${m * a + b}$ and $\varepsilon = \frac{1}{${k}}$, what is the largest $\delta$ that works in the $\varepsilon$–$\delta$ definition?`,
                answer: fr(1, k * Math.abs(m)),
                wrong: [fr(1, k), fr(Math.abs(m), k), fr(1, 2 * k * Math.abs(m)), fr(1, k * (Math.abs(m) + 1))],
                explanation: t`$|(${poly([m, b])}) - (${m * a + b})| = ${Math.abs(m)}|x${plus(-a)}| < \varepsilon \iff |x${plus(-a)}| < \frac{\varepsilon}{${Math.abs(m)}}$, so $\delta = ${fr(1, k * Math.abs(m))}$.`,
            };
        },
    },

    // ---- continuity ----
    {
        topic: "cont",
        marks: 2,
        make: (r) => {
            const c = nonzero(r, -3, 3), m = int(r, -6, 6), p = int(r, -6, 6);
            const k = fr(c * c + p - m, c);
            return {
                prompt: t`For which $k$ is $f(x) = \begin{cases} kx${plus(m)} & x < ${c} \\ ${poly([1, 0, p])} & x \ge ${c} \end{cases}$ continuous everywhere?`,
                answer: k,
                wrong: [fr(c * c + p + m, c), `${c * c + p - m}`, fr(p - m, c), fr(c * c + p - m, -c)],
                explanation: t`Both pieces are continuous, so only $x = ${c}$ matters. Need $${c}k${plus(m)} = ${c * c + p}$, so $k = ${k}$.`,
            };
        },
    },
    {
        topic: "cont",
        marks: 2,
        make: (r) => {
            const a = int(r, 1, 5), b = int(r, -25, 25);
            const f = (x: number) => x ** 3 + a * x + b;
            // f is increasing, so exactly one root; find the integer n with f(n) < 0 < f(n+1)
            let n = -10;
            while (f(n + 1) <= 0) n++;
            if (f(n) === 0 || f(n + 1) === 0) return null;
            const iv = (x: number) => t`[${x},\ ${x + 1}]`;
            return {
                prompt: t`Which interval is guaranteed by the IVT to contain a root of $f(x) = ${poly([1, 0, a, b])}$?`,
                answer: iv(n),
                wrong: [iv(n + 1), iv(n - 1), iv(n - 2), iv(n + 2)],
                explanation: t`$f$ is continuous with $f(${n}) = ${f(n)} < 0$ and $f(${n + 1}) = ${f(n + 1)} > 0$, so the IVT gives a root in $${iv(n)}$.`,
            };
        },
    },
    {
        topic: "cont",
        marks: 2,
        make: (r) => {
            const k = int(r, 1, 8);
            return {
                prompt: t`What value of $f(0)$ makes $f(x) = \frac{\sqrt{x + ${k * k}} - ${k}}{x}$ continuous at $0$?`,
                answer: fr(1, 2 * k),
                wrong: [fr(1, k), "0", `${2 * k}`, fr(1, k * k)],
                explanation: t`Rationalize: $\frac{(x + ${k * k}) - ${k * k}}{x(\sqrt{x+${k * k}} + ${k})} = \frac{1}{\sqrt{x+${k * k}} + ${k}} \to \frac{1}{${2 * k}}$.`,
            };
        },
    },

    // ---- derivatives ----
    {
        topic: "lim",
        marks: 2,
        make: (r) => {
            const a = nonzero(r, -5, 5), b = nonzero(r, -4, 4);
            const inner = t`1 ${a < 0 ? "-" : "+"} ${coef(Math.abs(a))}x`;
            if (r() < 0.5)
                return {
                    prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{\ln(${inner})}{${coef(b)}x}$.`,
                    answer: fr(a, b),
                    wrong: [fr(b, a), fr(-a, b), "1", "0"],
                    explanation: t`Write it as $${fr(a, b)}\cdot\frac{\ln(1 + u)}{u}$ with $u = ${coef(a)}x \to 0$. The fundamental log limit $\frac{\ln(1 + u)}{u} \to 1$ gives $${fr(a, b)}$.`,
                };
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \left(${inner}\right)^{${b}/x}$.`,
                answer: ePow(a * b),
                wrong: [ePow(a), ePow(b), ePow(a + b), "1"],
                explanation: t`Take logs: $\frac{${b}\ln(${inner})}{x} = ${a * b}\cdot\frac{\ln(1 + u)}{u}$ with $u = ${coef(a)}x \to 0$, which tends to $${a * b}$. So the limit is $${ePow(a * b)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 3,
        make: (r) => {
            const a = int(r, 1, 4), b = int(r, -5, 5), x0 = nonzero(r, -2, 2);
            const y0 = x0 ** 3 + a * x0 + b, fp = 3 * x0 * x0 + a;
            return {
                prompt: t`Let $f(x) = ${poly([1, 0, a, b])}$ and $g = f^{-1}$. Find $g''(${y0})$.`,
                answer: fr(-6 * x0, fp ** 3),
                wrong: [fr(1, fp), fr(6 * x0, fp ** 3), fr(-6 * x0, fp ** 2), fr(-1, fp * fp)],
                explanation: t`$f(${x0}) = ${y0}$, so $g(${y0}) = ${x0}$. Differentiating $g'(y) = \frac{1}{f'(g(y))}$ gives $g''(y) = -\frac{f''(g(y))}{f'(g(y))^3}$. With $f'(${x0}) = ${fp}$ and $f''(${x0}) = ${6 * x0}$: $g''(${y0}) = ${fr(-6 * x0, fp ** 3)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 2,
        make: (r) => {
            const a = nonzero(r, -3, 3), b = int(r, -5, 5), x0 = nonzero(r, -2, 2);
            const m = 2 * a * x0, k = a * x0 * x0 + b - m * x0;
            const mk = (mm: number, kk: number) => t`m = ${mm},\ k = ${kk}`;
            return {
                prompt: t`Find $m$ and $k$ so that $f(x) = \begin{cases} ${poly([a, 0, b])} & x \le ${x0} \\ mx + k & x > ${x0} \end{cases}$ is differentiable at $x = ${x0}$.`,
                answer: mk(m, k),
                wrong: [mk(m, a * x0 * x0 + b), mk(a * x0, a * x0 * x0 + b - a * x0 * x0), mk(-m, k), mk(m, -k)],
                explanation: t`Differentiable at $${x0}$ needs continuity there, $${a * x0 * x0 + b} = ${x0}m + k$, and matching one-sided derivatives, $m = ${2 * a}(${x0}) = ${m}$. Then $k = ${k}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 1,
        make: (r) => {
            const a = int(r, 1, 5), b = int(r, 1, 9), x0 = nonzero(r, -3, 3);
            const g = a * x0 * x0 + b;
            return {
                prompt: t`Find the derivative of $\ln(${poly([a, 0, b])})$ at $x = ${x0}$.`,
                answer: fr(2 * a * x0, g),
                wrong: [fr(1, g), `${2 * a * x0}`, fr(2 * a * x0, g * g), fr(-2 * a * x0, g)],
                explanation: t`$\frac{d}{dx}\ln g(x) = \frac{g'(x)}{g(x)} = \frac{${2 * a}x}{${poly([a, 0, b])}}$. At $x = ${x0}$: $\frac{${2 * a * x0}}{${g}} = ${fr(2 * a * x0, g)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 3,
        make: (r) => {
            const a = nonzero(r, -3, 3), p = nonzero(r, -3, 3), q = nonzero(r, -3, 3);
            const C = p * p + a * p * q + q * q;
            const num = -(2 * p + a * q), den = a * p + 2 * q;
            if (den === 0 || num === 0) return null;
            return {
                prompt: t`The curve $x^2 ${a < 0 ? "-" : "+"} ${coef(Math.abs(a))}xy + y^2 = ${C}$ passes through $(${p}, ${q})$. Find $\frac{dy}{dx}$ there.`,
                answer: fr(num, den),
                wrong: [fr(-num, den), fr(-p, q), fr(num, 2 * q), fr(den, num)],
                explanation: t`Differentiate: $2x + ${a}(y + xy') + 2yy' = 0$, so $y' = -\frac{2x + ${a}y}{${a}x + 2y}$. At $(${p}, ${q})$: $${fr(num, den)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 3,
        make: (r) => {
            const a = int(r, 1, 6), b = int(r, -9, 9), x0 = int(r, -2, 2);
            const y0 = x0 ** 3 + a * x0 + b, d = 3 * x0 * x0 + a;
            return {
                prompt: t`Let $f(x) = ${poly([1, 0, a, b])}$, which is one-to-one. Find $(f^{-1})'(${y0})$.`,
                answer: fr(1, d),
                wrong: [`${d}`, fr(1, 3 * y0 * y0 + a), x0 !== 0 ? fr(1, 3 * x0 * x0) : fr(1, a + 1), fr(-1, d)],
                explanation: t`$f(${x0}) = ${y0}$, so $(f^{-1})'(${y0}) = \frac{1}{f'(${x0})} = \frac{1}{3(${x0})^2 + ${a}} = ${fr(1, d)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 1,
        make: (r) => {
            const a = nonzero(r, -4, 4), x0 = nonzero(r, -3, 3);
            const den = 1 + a * a * x0 * x0;
            return {
                prompt: t`Find the derivative of $\arctan(${coef(a)}x)$ at $x = ${x0}$.`,
                answer: fr(a, den),
                wrong: [fr(1, den), fr(a, 1 + Math.abs(a) * x0 * x0), fr(a, den * den), fr(-a, den)],
                explanation: t`$\frac{d}{dx}\arctan(${a}x) = \frac{${a}}{1 + (${a}x)^2}$. At $x = ${x0}$: $\frac{${a}}{${den}}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 2,
        make: (r) => {
            const [a, x0] = pick(r, [[5, 3], [5, 4], [13, 5], [13, 12], [10, 6], [10, 8], [25, 7], [25, 24], [25, 15], [25, 20], [17, 8], [17, 15]] as const);
            const m = Math.sqrt(a * a - x0 * x0);
            return {
                prompt: t`Find the derivative of $\arcsin\left(\frac{x}{${a}}\right)$ at $x = ${x0}$.`,
                answer: fr(1, m),
                wrong: [fr(a, m), fr(1, a * m), fr(-1, m), fr(x0, m)],
                explanation: t`$\frac{d}{dx}\arcsin\frac{x}{${a}} = \frac{1/${a}}{\sqrt{1 - x^2/${a * a}}} = \frac{1}{\sqrt{${a * a} - x^2}}$. At $x = ${x0}$: $\frac{1}{\sqrt{${a * a - x0 * x0}}} = ${fr(1, m)}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 1,
        make: (r) => {
            const c = nonzero(r, -3, 4), n = int(r, 2, 5);
            const ans = n * c ** (n - 1);
            return {
                prompt: t`Evaluate $\displaystyle\lim_{h\to 0} \frac{(${c}+h)^{${n}} - ${c < 0 ? `(${c})` : c}^{${n}}}{h}$.`,
                answer: `${ans}`,
                wrong: [`${c ** n}`, `${n * c ** n}`, `${(n - 1) * c ** (n - 1)}`, "0", `${ans * c}`],
                explanation: t`This is the definition of $f'(${c})$ for $f(x) = x^{${n}}$, so it equals $${n}\cdot(${c})^{${n - 1}} = ${ans}$.`,
            };
        },
    },
    {
        topic: "deriv",
        marks: 3,
        make: (r) => {
            const a = int(r, 2, 5);
            return {
                prompt: t`Let $f(x) = x^{${a}x}$ for $x > 0$. Find $f'(e)$.`,
                answer: t`${2 * a}e^{${a}e}`,
                wrong: [t`${a}e^{${a}e}`, t`e^{${a}e}`, t`${a}e \cdot e^{${a}e - 1}`, t`${a + 1}e^{${a}e}`],
                explanation: t`$\ln f = ${a}x\ln x$, so $\frac{f'}{f} = ${a}\ln x + ${a}$. At $x = e$: $f'(e) = e^{${a}e}(${a} + ${a}) = ${2 * a}e^{${a}e}$.`,
            };
        },
    },

    // ---- approximation ----
    {
        topic: "cont",
        marks: 2,
        make: (r) => {
            const p = int(r, 1, 5), a = int(r, -2, 2);
            const L = -((a + 1) ** 3 + p * (a + 1)), U = -(a ** 3 + p * a);
            const q = int(r, L + 1, U - 1);
            if (q <= L || q >= U) return null;
            const f = (x: number) => x ** 3 + p * x + q;
            let lo = a, hi = a + 1;
            const steps: string[] = [];
            for (let i = 0; i < 2; i++) {
                const m = (lo + hi) / 2, v = f(m);
                if (v === 0) return null;
                steps.push(t`$f(${m}) ${v > 0 ? ">" : "<"} 0$, keep $[${v > 0 ? lo : m}, ${v > 0 ? m : hi}]$`);
                if (v > 0) hi = m;
                else lo = m;
            }
            const iv = (x: number, y: number) => t`\left[${x},\ ${y}\right]`;
            const quarters = [0, 1, 2, 3].map((i) => iv(a + i / 4, a + (i + 1) / 4));
            return {
                prompt: t`$f(x) = ${poly([1, 0, p, q])}$ has a root in $[${a}, ${a + 1}]$. Which interval contains it after two steps of the bisection method?`,
                answer: iv(lo, hi),
                wrong: [...quarters.filter((x) => x !== iv(lo, hi)), iv(a, a + 0.5), iv(a + 0.5, a + 1)],
                explanation: t`$f(${a}) = ${f(a)} < 0 < f(${a + 1}) = ${f(a + 1)}$. Then ${steps.join("; ")}.`,
            };
        },
    },
    {
        topic: "approx",
        marks: 2,
        make: (r) => {
            const s = int(r, 2, 10), d = nonzero(r, -4, 4), N = s * s + d;
            return {
                prompt: t`Use linearization to estimate $\sqrt{${N}}$.`,
                answer: fr(s * s + N, 2 * s),
                wrong: [fr(s * s + d, s), `${s}`, fr(2 * s + d, 2), fr(2 * s * N + d, 2 * N)],
                explanation: t`$L(x) = ${s} + \frac{1}{2\cdot ${s}}(x - ${s * s})$. So $\sqrt{${N}} \approx ${s} + \frac{${d}}{${2 * s}} = ${fr(s * s + N, 2 * s)}$.`,
            };
        },
    },
    {
        topic: "approx",
        marks: 2,
        make: (r) => {
            if (r() < 0.6) {
                const N = int(r, 2, 30), x0 = int(r, 1, 6);
                if (x0 * x0 === N) return null;
                return {
                    prompt: t`Apply one step of Newton's method to $f(x) = x^2 - ${N}$ starting at $x_0 = ${x0}$. What is $x_1$?`,
                    answer: fr(x0 * x0 + N, 2 * x0),
                    wrong: [fr(3 * x0 * x0 - N, 2 * x0), fr(2 * x0 * x0, x0 * x0 - N || 1), `${x0 - (x0 * x0 - N)}`, fr(x0 + N, 2)],
                    explanation: t`$x_1 = x_0 - \frac{f(x_0)}{f'(x_0)} = ${x0} - \frac{${x0 * x0 - N}}{${2 * x0}} = ${fr(x0 * x0 + N, 2 * x0)}$.`,
                };
            }
            const N = int(r, 2, 40), x0 = int(r, 1, 4);
            if (x0 ** 3 === N) return null;
            return {
                prompt: t`Apply one step of Newton's method to $f(x) = x^3 - ${N}$ starting at $x_0 = ${x0}$. What is $x_1$?`,
                answer: fr(2 * x0 ** 3 + N, 3 * x0 * x0),
                wrong: [fr(4 * x0 ** 3 - N, 3 * x0 * x0), `${x0 - (x0 ** 3 - N)}`, fr(x0 ** 3 + N, 2 * x0 * x0), fr(2 * x0 ** 3 + N, 3 * x0)],
                explanation: t`$x_1 = x_0 - \frac{x_0^3 - ${N}}{3x_0^2} = ${x0} - \frac{${x0 ** 3 - N}}{${3 * x0 * x0}} = ${fr(2 * x0 ** 3 + N, 3 * x0 * x0)}$.`,
            };
        },
    },

    // ---- MVT ----
    {
        topic: "mvt",
        marks: 2,
        make: (r) => {
            if (r() < 0.6) {
                const p = int(r, -6, 6), q = int(r, -6, 6), a = int(r, -5, 3), b = a + int(r, 1, 6);
                return {
                    prompt: t`Find the $c$ guaranteed by the Mean Value Theorem for $f(x) = ${poly([1, p, q])}$ on $[${a}, ${b}]$.`,
                    answer: fr(a + b, 2),
                    wrong: [fr(b - a, 2), `${a + b + p}`, `${a + b}`, fr(a + b + p, 2)],
                    explanation: t`$\frac{f(${b}) - f(${a})}{${b} - (${a})} = ${a + b + p}$ and $f'(c) = 2c${plus(p)}$. Solving $2c${plus(p)} = ${a + b + p}$ gives $c = ${fr(a + b, 2)}$, the midpoint.`,
                };
            }
            const b = int(r, 1, 9);
            return {
                prompt: t`Find the $c$ guaranteed by the Mean Value Theorem for $f(x) = x^3$ on $[0, ${b}]$.`,
                answer: t`\frac{${b}}{\sqrt{3}}`,
                wrong: [fr(b, 3), fr(b, 2), t`\frac{${b}}{\sqrt{2}}`, t`${b === 1 ? "" : b}\sqrt{3}`],
                explanation: t`$\frac{${b}^3 - 0}{${b}} = ${b * b}$ and $f'(c) = 3c^2$, so $c^2 = \frac{${b * b}}{3}$ and $c = \frac{${b}}{\sqrt{3}} \in (0, ${b})$.`,
            };
        },
    },
    {
        topic: "mvt",
        marks: 2,
        make: (r) => {
            const a = int(r, -3, 3), b = a + int(r, 1, 6), A = int(r, -9, 9), M = nonzero(r, -5, 6);
            return {
                prompt: t`$f$ is differentiable on $\mathbb{R}$, $f(${a}) = ${A}$, and $f'(x) \le ${M}$ for all $x$. What is the largest possible value of $f(${b})$?`,
                answer: `${A + M * (b - a)}`,
                wrong: [`${A + M * b}`, `${M * (b - a)}`, `${A - M * (b - a)}`, `${A + M * (b + a)}`, `${A + M}`],
                explanation: t`By the MVT, $f(${b}) - f(${a}) = f'(c)(${b} - (${a})) \le ${M}\cdot ${b - a}$, so $f(${b}) \le ${A} + ${M * (b - a)} = ${A + M * (b - a)}$. A line of slope ${M} attains it.`,
            };
        },
    },

    // ---- L'Hôpital ----
    {
        topic: "lhop",
        marks: 2,
        make: (r) => {
            const a = nonzero(r, -5, 5);
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{e^{${coef(a)}x} - 1 ${a < 0 ? "+" : "-"} ${coef(Math.abs(a))}x}{x^2}$.`,
                answer: fr(a * a, 2),
                wrong: [fr(a, 2), `${a * a}`, "0", fr(a * a, 4), t`\infty`],
                explanation: t`$\frac{0}{0}$; L'Hôpital twice: $\frac{${a}e^{${a}x} - ${a}}{2x} \to \frac{${a * a}e^{${a}x}}{2} \to ${fr(a * a, 2)}$.`,
            };
        },
    },
    {
        topic: "lhop",
        marks: 1,
        make: (r) => {
            if (r() < 0.5) {
                const a = int(r, 2, 9);
                return {
                    prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{${a}^x - 1}{x}$.`,
                    answer: t`\ln ${a}`,
                    wrong: [`${a}`, t`\frac{1}{\ln ${a}}`, "0", t`${a}\ln ${a}`],
                    explanation: t`$\frac{0}{0}$; L'Hôpital: $\frac{${a}^x \ln ${a}}{1} \to \ln ${a}$.`,
                };
            }
            const a = int(r, 1, 9), b = int(r, 1, 9);
            if (a === b) return null;
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{\ln(1 + ${coef(a)}x)}{${coef(b)}x}$.`,
                answer: fr(a, b),
                wrong: [fr(b, a), "1", "0", fr(1, b)],
                explanation: t`$\frac{0}{0}$; L'Hôpital: $\frac{${a}/(1 + ${a}x)}{${b}} \to ${fr(a, b)}$.`,
            };
        },
    },
    {
        topic: "lhop",
        marks: 3,
        make: (r) => {
            const a = nonzero(r, -4, 5), b = int(r, 1, 5);
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0^+} \left(1 ${a < 0 ? "-" : "+"} ${coef(Math.abs(a))}x\right)^{${b}/x}$.`,
                answer: ePow(a * b),
                wrong: ["1", ePow(a), t`e^{${fr(a, b)}}`, t`\infty`, ePow(a + b)],
                explanation: t`Take logs: $\frac{${b}\ln(1 ${a < 0 ? "-" : "+"} ${Math.abs(a)}x)}{x}$ is $\frac{0}{0}$; L'Hôpital gives $\frac{${b}\cdot ${a}}{1 + ${a}x} \to ${a * b}$. So the limit is $${ePow(a * b)}$.`,
            };
        },
    },
    {
        topic: "lhop",
        marks: 3,
        make: (r) => {
            const a = int(r, 1, 4);
            return {
                prompt: t`Find $\displaystyle\lim_{x\to 0} \frac{\sin(${coef(a)}x) - ${coef(a)}x}{x^3}$.`.replace("sin(x)", "sin x"),
                answer: fr(-(a ** 3), 6),
                wrong: [fr(a ** 3, 6), fr(-(a ** 3), 3), "0", fr(-a, 6)],
                explanation: t`$\frac{0}{0}$; L'Hôpital three times: $\frac{${a}\cos(${a}x) - ${a}}{3x^2} \to \frac{-${a * a}\sin(${a}x)}{6x} \to \frac{-${a ** 3}\cos(${a}x)}{6} \to ${fr(-(a ** 3), 6)}$.`,
            };
        },
    },

    // ---- applications ----
    {
        topic: "apps",
        marks: 2,
        make: (r) => {
            const k = int(r, 1, 4), b = int(r, -9, 9);
            return {
                prompt: t`Find the local maximum value of $f(x) = ${poly([1, 0, -3 * k * k, b])}$.`,
                answer: `${2 * k ** 3 + b}`,
                wrong: [`${-2 * k ** 3 + b}`, `${b}`, `${-k}`, `${2 * k ** 3 - b}`, `${k}`],
                explanation: t`$f'(x) = 3x^2 - ${3 * k * k} = 3(x - ${k})(x + ${k})$. $f'$ changes from $+$ to $-$ at $x = -${k}$, so the local max is $f(-${k}) = ${2 * k ** 3 + b}$.`,
            };
        },
    },
    {
        topic: "apps",
        marks: 3,
        make: (r) => {
            const k = int(r, 1, 2), lo = int(r, -4, 0), hi = int(r, 1, 4);
            const f = (x: number) => x ** 3 - 3 * k * k * x;
            const cands = [lo, hi, -k, k].filter((x) => x >= lo && x <= hi);
            const vals = [...new Set(cands.map(f))];
            const max = Math.max(...vals), min = Math.min(...vals);
            return {
                prompt: t`Find the absolute maximum value of $f(x) = ${poly([1, 0, -3 * k * k, 0])}$ on $[${lo}, ${hi}]$.`,
                answer: `${max}`,
                wrong: [...vals.filter((v) => v !== max).map(String), `${min}`, `${2 * k ** 3}`, `${max + 2}`, `${-max}`],
                explanation: t`Critical points: $x = \pm ${k}$. Compare $f$ at the endpoints and the critical points inside $[${lo}, ${hi}]$: ${cands.map((x) => `$f(${x}) = ${f(x)}$`).join(", ")}. The largest is $${max}$.`,
            };
        },
    },
    {
        topic: "apps",
        marks: 1,
        make: (r) => {
            const a = nonzero(r, -9, 9), b = int(r, -9, 9), c = int(r, -9, 9);
            return {
                prompt: t`Find the $x$-coordinate of the inflection point of $f(x) = ${poly([1, a, b, c])}$.`,
                answer: fr(-a, 3),
                wrong: [fr(a, 3), fr(-2 * a, 3), fr(-a, 6), fr(-b, 2 * a)],
                explanation: t`$f''(x) = 6x${plus(2 * a)}$, which changes sign at $x = ${fr(-a, 3)}$.`,
            };
        },
    },
    {
        topic: "apps",
        marks: 3,
        make: (r) => {
            const k = int(r, 1, 3), c = int(r, -20, 20), M = 2 * k ** 3;
            const n = Math.abs(c) < M ? 3 : Math.abs(c) === M ? 2 : 1;
            const why = n === 3 ? "The local max is positive and the local min is negative, so there is one root on each of the three monotone pieces." : n === 2 ? "One of them is exactly $0$, so that root is a double root: two distinct real solutions." : "Both have the same sign, so only one monotone piece crosses zero.";
            return {
                prompt: t`How many real solutions does $${poly([1, 0, -3 * k * k, c])} = 0$ have?`,
                answer: `${n}`,
                wrong: ["0", "1", "2", "3"].filter((x) => x !== `${n}`),
                explanation: t`$f'(x) = 3(x^2 - ${k * k})$: $f$ increases, decreases on $(-${k}, ${k})$, then increases. Local max $f(-${k}) = ${M + c}$, local min $f(${k}) = ${c - M}$. ` + why,
            };
        },
    },
    {
        topic: "apps",
        marks: 2,
        make: (r) => {
            const a = nonzero(r, -6, 6), b = int(r, -5, 5), c = int(r, -5, 5);
            const lo = a > 0 ? fr(-a, 2) : "0", hi = a > 0 ? "0" : fr(-a, 2);
            const iv = (x: string, y: string) => t`\left(${x},\ ${y}\right)`;
            return {
                prompt: t`On which interval is $f(x) = ${poly([1, a, 0, b, c])}$ concave down?`,
                answer: iv(lo, hi),
                wrong: [t`(-\infty,\ ${lo}) \cup (${hi},\ \infty)`, a > 0 ? iv(`${-a}`, "0") : iv("0", `${-a}`), a > 0 ? iv(fr(-a, 4), "0") : iv("0", fr(-a, 4)), t`\text{nowhere}`],
                explanation: t`$f''(x) = 12x^2 ${plus(6 * a)}x = 6x(2x ${plus(a)})$, which is negative strictly between its roots $0$ and $${fr(-a, 2)}$.`,
            };
        },
    },

];

// ---------- assemble ----------
function shuffle<T>(r: Rng, xs: T[]): T[] {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export const MCQ_COUNT = 1000;

let cache: MCQ[] | null = null;

export function getMCQs(): MCQ[] {
    if (cache) return cache;
    const r = mulberry32(137);
    const out: MCQ[] = [];
    const seen = new Set<string>();
    const exhausted = new Set<number>();
    let ti = 0;
    while (out.length < MCQ_COUNT && exhausted.size < templates.length) {
        const idx = ti++ % templates.length;
        if (exhausted.has(idx)) continue;
        const tpl = templates[idx];
        let made = false;
        for (let attempt = 0; attempt < 60 && !made; attempt++) {
            let d: Draft = null;
            try {
                d = tpl.make(r);
            } catch {
                continue; // degenerate parameters (e.g. a zero denominator): roll again
            }
            if (!d || seen.has(d.prompt)) continue;
            const wrong = [...new Set(d.wrong.map(String))].filter((w) => w !== d.answer);
            if (wrong.length < 3) continue;
            const choices = shuffle(r, [d.answer, ...shuffle(r, wrong).slice(0, 3)]);
            seen.add(d.prompt);
            out.push({
                id: `Q${String(out.length + 1).padStart(4, "0")}`,
                topic: tpl.topic,
                marks: tpl.marks,
                prompt: d.prompt,
                choices,
                answer: choices.indexOf(d.answer),
                explanation: d.explanation,
            });
            made = true;
        }
        if (!made) exhausted.add(idx);
    }
    cache = out;
    return out;
}
