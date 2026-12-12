// Progress tracking and the "Smart" picker. Everything lives in localStorage.

import { TOPICS, type Topic } from "./topics";
import { safeSet } from "./storage";

export type Kind = "written" | "mcq";
export type Item = { id: string; topic: Topic; marks: number };

/** Per-question history. r = right in time, s = right but over the mark budget, w = wrong. */
export type Result = { r: number; s: number; w: number; last: number; lastOk: boolean; lastSlow: boolean };
export type Results = Record<string, Result>;
export type Recent = { kind: Kind; ok: boolean; slow: boolean }[];

const RESULTS_KEY = "m137:results";
const RECENT_KEY = "m137:recent";

export function loadResults(): Results {
    try {
        return JSON.parse(localStorage.getItem(RESULTS_KEY) || "{}");
    } catch {
        return {};
    }
}

export function loadRecent(): Recent {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    } catch {
        return [];
    }
}

export function record(results: Results, recent: Recent, item: Item, kind: Kind, ok: boolean, seconds: number) {
    const slow = ok && seconds > item.marks * 60;
    const prev = results[item.id] ?? { r: 0, s: 0, w: 0, last: 0, lastOk: false, lastSlow: false };
    const next: Results = {
        ...results,
        [item.id]: {
            r: prev.r + (ok && !slow ? 1 : 0),
            s: prev.s + (slow ? 1 : 0),
            w: prev.w + (ok ? 0 : 1),
            last: Date.now(),
            lastOk: ok,
            lastSlow: slow,
        },
    };
    const nextRecent = [...recent, { kind, ok, slow }].slice(-30);
    safeSet(RESULTS_KEY, JSON.stringify(next));
    safeSet(RECENT_KEY, JSON.stringify(nextRecent));
    return { results: next, recent: nextRecent, slow };
}

/** Mastery per topic in [0, 1]: smoothed share of correct answers (slow ones count 0.6). */
export function topicMastery(results: Results, items: Item[]): Record<Topic, { score: number; attempts: number }> {
    const acc = Object.fromEntries(Object.keys(TOPICS).map((t) => [t, { good: 0, attempts: 0 }])) as Record<Topic, { good: number; attempts: number }>;
    for (const it of items) {
        const res = results[it.id];
        if (!res) continue;
        acc[it.topic].good += res.r + 0.6 * res.s;
        acc[it.topic].attempts += res.r + res.s + res.w;
    }
    return Object.fromEntries(
        Object.entries(acc).map(([t, a]) => [t, { score: (a.good + 1) / (a.attempts + 2), attempts: a.attempts }]),
    ) as Record<Topic, { score: number; attempts: number }>;
}

/**
 * Weighted random pick:
 * - missed questions come back first (more so the longer ago you missed them),
 * - new questions next, questions you got right return slowly (spaced review),
 * - weak topics are boosted,
 * - marks are matched to your recent accuracy (do well -> longer questions).
 */
export function smartPick(pool: Item[], allItems: Item[], kind: Kind, results: Results, recent: Recent, avoid: string[]): { item: Item; reason: string } | null {
    if (!pool.length) return null;
    const candidates = pool.length > avoid.length + 1 ? pool.filter((q) => !avoid.includes(q.id)) : pool;
    const mastery = topicMastery(results, allItems);

    const mine = recent.filter((r) => r.kind === kind).slice(-10);
    const accuracy = mine.length ? mine.reduce((a, r) => a + (r.ok ? (r.slow ? 0.6 : 1) : 0), 0) / mine.length : 0.5;
    const marks = pool.map((q) => q.marks);
    const lo = Math.min(...marks), hi = Math.max(...marks);
    const target = lo + (hi - lo) * accuracy;
    const spread = Math.max(1, (hi - lo) / 3);

    const now = Date.now();
    const weighted = candidates.map((q) => {
        const res = results[q.id];
        let w: number;
        let reason: string;
        if (!res) {
            w = 1;
            reason = "New question";
        } else if (!res.lastOk) {
            w = 3 + Math.min(3, (now - res.last) / 600_000);
            reason = "You missed this one";
        } else {
            const days = (now - res.last) / 86_400_000;
            w = (0.1 + 0.8 * Math.min(1, days / 5)) * (res.lastSlow ? 2 : 1);
            reason = res.lastSlow ? "Right last time, but over time" : "Review";
        }
        const weakness = 1 - mastery[q.topic].score;
        w *= 0.4 + 1.6 * weakness;
        if (weakness > 0.5 && mastery[q.topic].attempts >= 3 && reason === "New question") reason = "Weak topic";
        w *= Math.exp(-Math.abs(q.marks - target) / spread);
        return { q, w, reason };
    });

    const total = weighted.reduce((a, x) => a + x.w, 0);
    let roll = Math.random() * total;
    for (const x of weighted) {
        roll -= x.w;
        if (roll <= 0) return { item: x.q, reason: x.reason };
    }
    const last = weighted[weighted.length - 1];
    return { item: last.q, reason: last.reason };
}
