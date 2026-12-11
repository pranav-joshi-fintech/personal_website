"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getQuestions } from "../_lib/questions";
import { TOPICS, type Question, type Topic } from "../_lib/types";

const QUESTIONS = getQuestions();
const LETTERS = ["A", "B", "C", "D"];
const MODES = [30, 60, 90, 0] as const; // seconds per question; 0 = timer off
type Mode = (typeof MODES)[number];
type Result = { r: number; w: number; last: number; lastOk: boolean };
type Results = Record<string, Result>;

const KEY_RESULTS = "e101:results";
const KEY_SETTINGS = "e101:settings";
const clock = () => Date.now();

function load<T>(key: string, fallback: T): T {
    try {
        return { ...fallback, ...JSON.parse(localStorage.getItem(key) || "{}") };
    } catch {
        return fallback;
    }
}

/** Missed questions come back first, then new ones, then the longest-unseen correct ones. */
function pickNext(pool: Question[], results: Results, recent: string[]): Question | null {
    if (!pool.length) return null;
    const fresh = pool.filter((q) => !recent.includes(q.id));
    const from = fresh.length ? fresh : pool;
    const now = clock();
    let best: Question | null = null;
    let bestScore = -1;
    for (const q of from) {
        const r = results[q.id];
        const days = r ? (now - r.last) / 86_400_000 : 0;
        const base = !r ? 3 : !r.lastOk ? 6 : Math.min(2, 0.2 + days) / (1 + r.r);
        const score = base * (0.5 + Math.random());
        if (score > bestScore) {
            bestScore = score;
            best = q;
        }
    }
    return best;
}

export default function Trainer() {
    const [results, setResults] = useState<Results>(() => load<Results>(KEY_RESULTS, {}));
    const [settings, setSettings] = useState(() => load<{ mode: Mode; topic: Topic | "all" }>(KEY_SETTINGS, { mode: 60, topic: "all" }));
    const pool = useMemo(() => QUESTIONS.filter((q) => settings.topic === "all" || q.topic === settings.topic), [settings.topic]);
    const recent = useRef<string[]>([]);
    const [current, setCurrent] = useState<Question | null>(() => pickNext(pool, results, []));
    const [picked, setPicked] = useState<number | null>(null); // -1 = time ran out
    const [left, setLeft] = useState<number>(settings.mode);
    const startedAt = useRef(0);

    useEffect(() => localStorage.setItem(KEY_RESULTS, JSON.stringify(results)), [results]);
    useEffect(() => localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings)), [settings]);

    const answer = (i: number) => {
        if (!current || picked !== null) return;
        setPicked(i);
        const ok = i === current.answer;
        setResults((all) => {
            const prev = all[current.id] ?? { r: 0, w: 0, last: 0, lastOk: false };
            return { ...all, [current.id]: { r: prev.r + (ok ? 1 : 0), w: prev.w + (ok ? 0 : 1), last: clock(), lastOk: ok } };
        });
    };

    const go = (nextPool = pool, mode = settings.mode) => {
        if (current) recent.current = [...recent.current, current.id].slice(-15);
        setCurrent(pickNext(nextPool, results, recent.current));
        setPicked(null);
        setLeft(mode);
        startedAt.current = 0;
    };

    // countdown
    useEffect(() => {
        if (!current || picked !== null || settings.mode === 0) return;
        if (!startedAt.current) startedAt.current = Date.now();
        const id = setInterval(() => {
            const remaining = settings.mode - (Date.now() - startedAt.current) / 1000;
            setLeft(Math.max(0, remaining));
            if (remaining <= 0) answer(-1);
        }, 200);
        return () => clearInterval(id);
    });

    // keyboard: 1-4 / A-D answer, Enter or → next
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.target as HTMLElement).closest("select, input")) return;
            if (picked === null && /^[1-4]$/.test(e.key)) answer(Number(e.key) - 1);
            else if (picked === null && /^[a-dA-D]$/.test(e.key)) answer(e.key.toLowerCase().charCodeAt(0) - 97);
            else if (picked !== null && (e.key === "Enter" || e.key === "ArrowRight")) go();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    const attempted = Object.keys(results).length;
    const stats = useMemo(() => {
        const by: Record<string, { r: number; n: number }> = {};
        let r = 0, n = 0;
        for (const q of QUESTIONS) {
            const res = results[q.id];
            if (!res) continue;
            const t = (by[q.topic] ??= { r: 0, n: 0 });
            t.n++;
            n++;
            if (res.lastOk) {
                t.r++;
                r++;
            }
        }
        return { by, pct: n ? Math.round((r / n) * 100) : null };
    }, [results]);

    const done = picked !== null;
    const timedOut = picked === -1;
    const ok = current && picked === current.answer;

    return (
        <div className="min-h-dvh bg-[#f6f5f2] text-[#1c1c1e]" style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}>
            <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-[#e6e3dc]">
                <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <div className="leading-tight mr-auto">
                        <div className="font-semibold text-[16px]">ECON 101</div>
                        <div className="text-[11px] text-[#8e8a80]">Microeconomics practice · {attempted}/{QUESTIONS.length} tried{stats.pct !== null ? ` · ${stats.pct}% right` : ""}</div>
                    </div>
                    <select
                        value={settings.topic}
                        onChange={(e) => {
                            const topic = e.target.value as Topic | "all";
                            setSettings((s) => ({ ...s, topic }));
                            go(QUESTIONS.filter((q) => topic === "all" || q.topic === topic));
                        }}
                        className="h-9 px-2 rounded-lg border border-[#e6e3dc] bg-white text-[13px] max-w-[46vw]"
                        aria-label="Topic"
                    >
                        <option value="all">All topics</option>
                        {(Object.keys(TOPICS) as Topic[]).map((t) => (
                            <option key={t} value={t}>{TOPICS[t]}</option>
                        ))}
                    </select>
                    <div className="flex bg-[#efede8] rounded-lg p-0.5 text-[13px]" role="group" aria-label="Time per question">
                        {MODES.map((m) => (
                            <button
                                key={m}
                                type="button"
                                onClick={() => {
                                    setSettings((s) => ({ ...s, mode: m }));
                                    if (!done) {
                                        startedAt.current = 0;
                                        setLeft(m);
                                    }
                                }}
                                className={`px-2.5 h-8 rounded-md ${settings.mode === m ? "bg-white shadow-sm font-medium" : "text-[#6b675e]"}`}
                            >
                                {m ? `${m}s` : "Off"}
                            </button>
                        ))}
                    </div>
                </div>
                {settings.mode > 0 && (
                    <div className="h-1 bg-[#efede8]">
                        <div
                            className={`h-full transition-[width] duration-200 ${left < settings.mode * 0.25 ? "bg-[#d63a2f]" : "bg-[#2f6b4f]"}`}
                            style={{ width: `${done ? 0 : (left / settings.mode) * 100}%` }}
                        />
                    </div>
                )}
            </header>

            <main className="max-w-3xl mx-auto px-4 py-6 sm:py-10">
                {!current ? (
                    <p className="text-[#6b675e]">No questions in this topic.</p>
                ) : (
                    <>
                        <div className="flex items-center justify-between text-[12px] text-[#8e8a80] mb-2">
                            <span>{current.id} · {TOPICS[current.topic]}</span>
                            {settings.mode > 0 && !done && <span className={`tabular-nums ${left < 10 ? "text-[#d63a2f] font-medium" : ""}`}>{Math.ceil(left)}s</span>}
                        </div>
                        <h1 className="text-[19px] sm:text-[21px] leading-relaxed font-medium mb-5">{current.prompt}</h1>

                        <div className="grid gap-2.5">
                            {current.choices.map((c, i) => {
                                const isAns = i === current.answer;
                                const isPick = i === picked;
                                const tone = !done
                                    ? "bg-white border-[#e6e3dc] hover:border-[#2f6b4f] hover:bg-[#f3f8f5]"
                                    : isAns
                                      ? "bg-[#eaf6ef] border-[#2f9e5b]"
                                      : isPick
                                        ? "bg-[#fdeeed] border-[#d63a2f]"
                                        : "bg-white border-[#e6e3dc] opacity-90";
                                return (
                                    <button
                                        key={i}
                                        type="button"
                                        disabled={done}
                                        onClick={() => answer(i)}
                                        className={`text-left rounded-xl border px-4 py-3 transition-colors ${tone}`}
                                    >
                                        <div className="flex gap-3">
                                            <span className="font-semibold text-[#8e8a80] w-5 shrink-0">{LETTERS[i]}</span>
                                            <span className="text-[16px] leading-snug">{c}</span>
                                        </div>
                                        {done && !isAns && (
                                            <div className={`mt-1.5 ml-8 text-[13px] leading-snug ${isPick ? "text-[#a3271e]" : "text-[#6b675e]"}`}>
                                                <span className="font-medium">{isPick ? "Your pick: " : "Pitfall: "}</span>
                                                {current.why[i]}
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {done && (
                            <div className="mt-5 rounded-xl bg-white border border-[#e6e3dc] p-4">
                                <div className={`font-semibold mb-1 ${ok ? "text-[#1e7a45]" : "text-[#c0392b]"}`}>
                                    {timedOut ? `Time's up: the answer is ${LETTERS[current.answer]}.` : ok ? "Correct." : `Not quite: the answer is ${LETTERS[current.answer]}.`}
                                </div>
                                <p className="text-[15px] leading-relaxed text-[#3a3833]">{current.explanation}</p>
                                <button type="button" onClick={() => go()} className="mt-4 w-full sm:w-auto h-11 px-6 rounded-xl bg-[#2f6b4f] text-white font-medium hover:bg-[#285c44]">
                                    Next question →
                                </button>
                            </div>
                        )}
                        {!done && (
                            <div className="mt-5 flex justify-end">
                                <button type="button" onClick={() => go()} className="h-9 px-4 rounded-lg text-[14px] text-[#6b675e] hover:bg-black/5">Skip</button>
                            </div>
                        )}
                    </>
                )}

                <details className="mt-10 text-[14px]">
                    <summary className="cursor-pointer text-[#6b675e]">Progress by topic</summary>
                    <div className="mt-3 grid gap-1.5">
                        {(Object.keys(TOPICS) as Topic[]).map((t) => {
                            const s = stats.by[t];
                            const total = QUESTIONS.filter((q) => q.topic === t).length;
                            return (
                                <div key={t} className="flex items-center gap-3">
                                    <span className="flex-1 truncate">{TOPICS[t]}</span>
                                    <span className="text-[#8e8a80] tabular-nums text-[12px]">{s ? `${s.r}/${s.n} right · ` : ""}{total} Qs</span>
                                </div>
                            );
                        })}
                        <button
                            type="button"
                            className="mt-2 self-start text-[13px] text-[#c0392b]"
                            onClick={() => {
                                if (confirm("Reset all ECON 101 progress on this device?")) setResults({});
                            }}
                        >
                            Reset progress
                        </button>
                    </div>
                </details>
                <p className="mt-6 text-[12px] text-[#a19d93]">Keys: 1–4 or A–D to answer, Enter for the next question. Progress is saved in this browser only.</p>
            </main>
        </div>
    );
}
