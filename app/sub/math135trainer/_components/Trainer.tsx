"use client";

import "katex/dist/katex.min.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Notebook from "./Notebook";
import { Tex } from "./Tex";
import { FINALS } from "../_lib/finals";
import { getMCQs } from "../_lib/mcq";
import { TOPICS, type FinalQ, type MCQ, type Topic } from "../_lib/topics";
import { SHORTFORMS } from "../_lib/shortforms";
import { downloadSave, mergeWith, overwriteWith, parseSave, type SaveFile } from "../_lib/savefile";
import { loadRecent, loadResults, record, smartPick, topicMastery, type Kind, type Recent, type Results } from "../_lib/progress";

type Order = "smart" | "random" | "topic" | "marks-asc" | "marks-desc";
type Status = "all" | "new" | "missed";
type Filters = { topic: Topic | "all"; marks: string; status: Status; order: Order };

const ORDER_LABELS: Record<Order, string> = {
    smart: "Smart (adapts to you)",
    random: "Random",
    topic: "By topic",
    "marks-asc": "Marks: low → high",
    "marks-desc": "Marks: high → low",
};
const MARK_BUCKETS: Record<Kind, { key: string; label: string; min: number; max: number }[]> = {
    written: [
        { key: "short", label: "2–4", min: 2, max: 4 },
        { key: "mid", label: "5–6", min: 5, max: 6 },
        { key: "long", label: "7+", min: 7, max: 99 },
    ],
    mcq: [
        { key: "1", label: "1", min: 1, max: 1 },
        { key: "2", label: "2", min: 2, max: 2 },
        { key: "3", label: "3", min: 3, max: 3 },
    ],
};
const DEFAULT_FILTERS: Filters = { topic: "all", marks: "all", status: "all", order: "smart" };
const TOPIC_ORDER = Object.keys(TOPICS) as Topic[];
const LETTERS = ["A", "B", "C", "D"];

// Time source for the attempt timer (only called from handlers and effects).
const clock = () => Date.now();
// Safari still uses prefixed fullscreen names.
type FsDocument = Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type Item = FinalQ | MCQ;
const MCQS = getMCQs();
const ITEMS: Record<Kind, Item[]> = { written: FINALS, mcq: MCQS };
const ALL_ITEMS: Item[] = [...FINALS, ...MCQS];

function poolFor(kind: Kind, f: Filters, results: Results): Item[] {
    const bucket = MARK_BUCKETS[kind].find((b) => b.key === f.marks);
    return ITEMS[kind].filter((q) => {
        if (f.topic !== "all" && q.topic !== f.topic) return false;
        if (bucket && (q.marks < bucket.min || q.marks > bucket.max)) return false;
        const res = results[q.id];
        if (f.status === "new" && res) return false;
        if (f.status === "missed" && (!res || res.lastOk)) return false;
        return true;
    });
}

function sortPool(pool: Item[], order: Order): Item[] {
    const p = [...pool];
    if (order === "topic") p.sort((a, b) => TOPIC_ORDER.indexOf(a.topic) - TOPIC_ORDER.indexOf(b.topic) || a.marks - b.marks);
    if (order === "marks-asc") p.sort((a, b) => a.marks - b.marks);
    if (order === "marks-desc") p.sort((a, b) => b.marks - a.marks);
    return p;
}

type Pick = { id: string | null; reason: string };

function pickNext(kind: Kind, f: Filters, results: Results, recent: Recent, currentId: string | null, history: string[]): Pick {
    const pool = sortPool(poolFor(kind, f, results), f.order);
    if (!pool.length) return { id: null, reason: "" };
    if (f.order === "smart") {
        const pick = smartPick(pool, ALL_ITEMS, kind, results, recent, history);
        return { id: pick?.item.id ?? null, reason: pick?.reason ?? "" };
    }
    if (f.order === "random") {
        const others = pool.length > 1 ? pool.filter((q) => q.id !== currentId) : pool;
        return { id: others[Math.floor(Math.random() * others.length)].id, reason: "" };
    }
    const idx = pool.findIndex((q) => q.id === currentId);
    return { id: pool[(idx + 1) % pool.length].id, reason: "" };
}

function loadSaved() {
    let filters: Record<Kind, Filters> = { written: DEFAULT_FILTERS, mcq: DEFAULT_FILTERS };
    let kind: Kind = "written";
    try {
        const saved = JSON.parse(localStorage.getItem("m135:filters") || "null");
        if (saved) filters = { written: { ...DEFAULT_FILTERS, ...saved.written }, mcq: { ...DEFAULT_FILTERS, ...saved.mcq } };
        for (const k of ["written", "mcq"] as Kind[]) if (filters[k].topic !== "all" && !(filters[k].topic in TOPICS)) filters[k].topic = "all";
        const k = localStorage.getItem("m135:kind");
        if (k === "written" || k === "mcq") kind = k;
    } catch {}
    const results = loadResults();
    const recent = loadRecent();
    return { filters, kind, results, recent, first: pickNext(kind, filters[kind], results, recent, null, []) };
}

export default function Trainer() {
    const [init] = useState(loadSaved);
    const [kind, setKind] = useState<Kind>(init.kind);
    const [filters, setFilters] = useState<Record<Kind, Filters>>(init.filters);
    const [results, setResults] = useState<Results>(init.results);
    const [recent, setRecent] = useState<Recent>(init.recent);
    const [currentId, setCurrentId] = useState<Record<Kind, string | null>>(() => ({ written: null, mcq: null, [init.kind]: init.first.id }));
    const [reason, setReason] = useState(init.first.reason);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [saveOpen, setSaveOpen] = useState(false);
    const [answerOpen, setAnswerOpen] = useState(false);
    const [timerOn, setTimerOn] = useState(() => localStorage.getItem("m135:timer") !== "off");
    const [hintOpen, setHintOpen] = useState(false);
    const [hintUsed, setHintUsed] = useState(false);
    const [glossaryOpen, setGlossaryOpen] = useState(false);
    const [canFullscreen] = useState(() => !!(document.fullscreenEnabled || (document as FsDocument).webkitFullscreenEnabled));
    const [isFullscreen, setIsFullscreen] = useState(false);
    useEffect(() => {
        const sync = () => setIsFullscreen(!!(document.fullscreenElement || (document as FsDocument).webkitFullscreenElement));
        document.addEventListener("fullscreenchange", sync);
        document.addEventListener("webkitfullscreenchange", sync);
        return () => {
            document.removeEventListener("fullscreenchange", sync);
            document.removeEventListener("webkitfullscreenchange", sync);
        };
    }, []);
    const toggleFullscreen = () => {
        const d = document as FsDocument;
        const el = document.documentElement as FsElement;
        if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen ? d.exitFullscreen() : d.webkitExitFullscreen?.())?.catch?.(() => {});
        else (el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen?.())?.catch?.(() => {});
    };
    const [pendingSave, setPendingSave] = useState<SaveFile | null>(null);
    const [saveError, setSaveError] = useState("");
    const fileInput = useRef<HTMLInputElement>(null);

    // per-attempt state
    const [revealed, setRevealed] = useState(false);
    const [picked, setPicked] = useState<number | null>(null);
    const [graded, setGraded] = useState<null | { ok: boolean; slow: boolean; partial?: boolean }>(null);
    const [elapsed, setElapsed] = useState(0);
    const startedAt = useRef(0);
    const stoppedAt = useRef(0); // when the answer was revealed: the timer stops there
    const history = useRef<string[]>(init.first.id ? [init.first.id] : []);

    const items = ITEMS[kind];
    const f = filters[kind];
    const pool = useMemo(() => poolFor(kind, f, results), [kind, f, results]);
    const current = useMemo(() => items.find((q) => q.id === currentId[kind]) ?? null, [items, currentId, kind]);

    const resetAttempt = () => {
        setRevealed(false);
        setAnswerOpen(false);
        setHintOpen(false);
        setHintUsed(false);
        setPicked(null);
        setGraded(null);
        setElapsed(0);
        startedAt.current = clock();
        stoppedAt.current = 0;
    };

    const reveal = () => {
        if (revealed) return;
        stoppedAt.current = clock();
        setElapsed((stoppedAt.current - startedAt.current) / 1000);
        setRevealed(true);
        setHintOpen(false);
        setAnswerOpen(true);
    };

    const show = (k: Kind, pick: Pick) => {
        setCurrentId((c) => ({ ...c, [k]: pick.id }));
        setReason(pick.reason);
        if (pick.id) history.current = [...history.current.filter((h) => h !== pick.id), pick.id].slice(-8);
        resetAttempt();
    };

    const next = () => show(kind, pickNext(kind, f, results, recent, currentId[kind], history.current));

    const prev = () => {
        if (f.order === "smart" || f.order === "random") {
            const h = history.current;
            if (h.length >= 2) {
                history.current = h.slice(0, -1);
                show(kind, { id: h[h.length - 2], reason: "" });
            }
            return;
        }
        const sorted = sortPool(pool, f.order);
        const idx = sorted.findIndex((q) => q.id === currentId[kind]);
        if (sorted.length) show(kind, { id: sorted[(idx - 1 + sorted.length) % sorted.length].id, reason: "" });
    };

    const changeKind = (k: Kind) => {
        if (k === kind) return;
        setKind(k);
        if (!currentId[k]) show(k, pickNext(k, filters[k], results, recent, null, history.current));
        else resetAttempt();
    };

    const setF = (patch: Partial<Filters>) => {
        const nf = { ...f, ...patch };
        setFilters((all) => ({ ...all, [kind]: nf }));
        show(kind, pickNext(kind, nf, results, recent, currentId[kind], history.current));
    };

    useEffect(() => {
        localStorage.setItem("m135:filters", JSON.stringify(filters));
        localStorage.setItem("m135:kind", kind);
        localStorage.setItem("m135:timer", timerOn ? "on" : "off");
    }, [filters, kind, timerOn]);

    // timer
    const done = graded !== null || revealed;
    useEffect(() => {
        if (done || !current) return;
        if (!startedAt.current) startedAt.current = Date.now();
        const id = setInterval(() => setElapsed((Date.now() - startedAt.current) / 1000), 500);
        return () => clearInterval(id);
    }, [done, current]);

    const grade = (ok: boolean, partial = false) => {
        if (!current || graded) return;
        const seconds = ((stoppedAt.current || clock()) - startedAt.current) / 1000;
        setElapsed(seconds);
        const out = record(results, recent, current, kind, ok, timerOn ? seconds : 0);
        setResults(out.results);
        setRecent(out.recent);
        setGraded({ ok, slow: out.slow, partial });
    };

    const choose = (i: number) => {
        if (!current || kind !== "mcq" || picked !== null) return;
        setPicked(i);
        reveal();
        grade(i === (current as MCQ).answer);
    };

    // keyboard: 1-4 / A-D choose, space shows answer, enter or → next, ← back
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.target as HTMLElement).closest("select, input, textarea")) return;
            if (kind === "mcq" && /^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
            else if (kind === "mcq" && /^[a-dA-D]$/.test(e.key)) choose(e.key.toLowerCase().charCodeAt(0) - 97);
            else if (e.key === " " && kind === "written" && !revealed) {
                e.preventDefault();
                reveal();
            } else if (e.key === "Enter" || e.key === "ArrowRight") next();
            else if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    const activeFilterCount = (f.topic !== "all" ? 1 : 0) + (f.marks !== "all" ? 1 : 0) + (f.status !== "all" ? 1 : 0);

    const doneCount = items.filter((q) => results[q.id]).length;
    const mastery = useMemo(() => topicMastery(results, ALL_ITEMS), [results]);
    const budget = (current?.marks ?? 0) * 60;
    const over = elapsed > budget;

    return (
        <div
            className="h-dvh flex flex-col bg-[#f2f2f7] text-[#1c1c1e] overflow-hidden select-none"
            style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif", WebkitUserSelect: "none", WebkitTouchCallout: "none" } as React.CSSProperties}
        >
            {/* top bar */}
            <header className="relative z-20 flex items-center gap-2 sm:gap-3 h-14 px-3 sm:px-4 bg-white border-b border-[#e3e3e8] shrink-0">
                <div className="leading-tight mr-1">
                    <div className="font-semibold text-[15px] whitespace-nowrap">MATH 135</div>
                    <div className="text-[11px] text-[#8e8e93] -mt-0.5 hidden sm:block">Proofs notebook</div>
                </div>
                <div className="flex bg-[#eeeef0] rounded-lg p-0.5 text-[13px]">
                    {(["written", "mcq"] as Kind[]).map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => changeKind(k)}
                            className={`px-2.5 sm:px-3 h-8 rounded-md transition-colors ${kind === k ? "bg-white shadow-sm font-medium" : "text-[#636366]"}`}
                        >
                            {k === "written" ? "Proofs" : <><span className="sm:hidden">MCQ</span><span className="hidden sm:inline">Multiple choice</span></>}
                        </button>
                    ))}
                </div>
                <div className="flex-1" />
                <div className="hidden md:block text-[12px] text-[#8e8e93] tabular-nums">
                    {doneCount}/{items.length} attempted
                </div>
                {canFullscreen && (
                    <button
                        type="button"
                        onClick={toggleFullscreen}
                        title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                        className="h-8 w-8 grid place-items-center rounded-lg border border-[#e3e3e8] text-[#3a3a3c] hover:bg-black/5"
                    >
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d={isFullscreen ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                        </svg>
                    </button>
                )}
                <button
                    type="button"
                    onClick={() => setGlossaryOpen(true)}
                    title="Theorem shortforms"
                    aria-label="Theorem shortforms"
                    className="h-8 min-w-8 px-1.5 sm:px-2 rounded-lg border border-[#e3e3e8] text-[13px] font-medium text-[#3a3a3c] hover:bg-black/5"
                >
                    <span className="sm:hidden">?</span>
                    <span className="hidden sm:inline">Shortforms</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setSaveOpen((o) => !o);
                        setFiltersOpen(false);
                    }}
                    title="Save or load progress"
                    aria-label="Save or load progress"
                    className={`h-8 w-8 grid place-items-center rounded-lg border ${saveOpen ? "bg-[#e8f0fe] border-[#c6dafc] text-[#1f5fd6]" : "border-[#e3e3e8] text-[#3a3a3c] hover:bg-black/5"}`}
                >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                    </svg>
                </button>
                <input
                    ref={fileInput}
                    type="file"
                    accept=".txt,text/plain"
                    className="hidden"
                    onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (!file) return;
                        try {
                            setPendingSave(parseSave(await file.text()));
                            setSaveError("");
                        } catch (err) {
                            setSaveError((err as Error).message);
                        }
                    }}
                />
                {saveOpen && (
                    <div className="absolute right-2 sm:right-4 top-[52px] w-[min(300px,calc(100vw-16px))] bg-white rounded-xl border border-[#e3e3e8] shadow-xl p-2 text-[14px]">
                        <button type="button" onClick={() => { downloadSave(); setSaveOpen(false); }} className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-black/5">
                            Download progress <span className="text-[#8e8e93]">(.txt)</span>
                        </button>
                        <button type="button" onClick={() => { setSaveOpen(false); fileInput.current?.click(); }} className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-black/5">
                            Load save file…
                        </button>
                        <div className="px-3 pt-1 pb-1.5 text-[12px] text-[#8e8e93]">Progress is stored in this browser. Use a save file to back it up or move it to another device.</div>
                    </div>
                )}
                <button
                    type="button"
                    onClick={() => {
                        setFiltersOpen((o) => !o);
                        setSaveOpen(false);
                    }}
                    className={`h-8 px-3 rounded-lg text-[13px] whitespace-nowrap border ${filtersOpen ? "bg-[#e8f0fe] border-[#c6dafc] text-[#1f5fd6]" : "border-[#e3e3e8] hover:bg-black/5"}`}
                >
                    <span className="hidden sm:inline">{f.order === "smart" ? "Smart" : "Sort"} · </span>Filters{activeFilterCount ? ` (${activeFilterCount})` : ""}
                </button>

                {filtersOpen && (
                    <div className="absolute right-2 sm:right-4 top-[52px] w-[min(360px,calc(100vw-16px))] bg-white rounded-xl border border-[#e3e3e8] shadow-xl p-4 space-y-4 text-[13px]">
                        <Field label="Order">
                            <select value={f.order} onChange={(e) => setF({ order: e.target.value as Order })} className="w-full h-9 px-2 rounded-lg border border-[#e3e3e8] bg-white">
                                {(Object.keys(ORDER_LABELS) as Order[]).map((o) => (
                                    <option key={o} value={o}>{ORDER_LABELS[o]}</option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Topic">
                            <select value={f.topic} onChange={(e) => setF({ topic: e.target.value as Topic | "all" })} className="w-full h-9 px-2 rounded-lg border border-[#e3e3e8] bg-white">
                                <option value="all">All topics</option>
                                {TOPIC_ORDER.map((t) => (
                                    <option key={t} value={t}>{TOPICS[t]}</option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Marks (= minutes)">
                            <Chips
                                value={f.marks}
                                onChange={(v) => setF({ marks: v })}
                                options={[{ key: "all", label: "Any" }, ...MARK_BUCKETS[kind].map((b) => ({ key: b.key, label: b.label }))]}
                            />
                        </Field>
                        <Field label="Show">
                            <Chips
                                value={f.status}
                                onChange={(v) => setF({ status: v as Status })}
                                options={[{ key: "all", label: "All" }, { key: "new", label: "New" }, { key: "missed", label: "Missed" }]}
                            />
                        </Field>
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] text-[#636366]">Timer</span>
                            <div className="flex bg-[#eeeef0] rounded-lg p-0.5 text-[13px]">
                                {[true, false].map((on) => (
                                    <button
                                        key={String(on)}
                                        type="button"
                                        onClick={() => setTimerOn(on)}
                                        className={`px-3 h-7 rounded-md ${timerOn === on ? "bg-white shadow-sm font-medium" : "text-[#636366]"}`}
                                    >
                                        {on ? "On" : "Off"}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-[12px] text-[#8e8e93]">
                            <span>{pool.length} questions match</span>
                            <button type="button" className="text-[#1f5fd6]" onClick={() => setF({ topic: "all", marks: "all", status: "all" })}>Reset filters</button>
                        </div>
                    <details className="pt-3 border-t border-[#f0f0f3]">
                        <summary className="cursor-pointer text-[12px] text-[#8e8e93] py-1">Your topics</summary>
                        <div className="space-y-1.5 pt-2">
                            {TOPIC_ORDER.map((t) => (
                                <button key={t} type="button" onClick={() => setF({ topic: t })} className="w-full text-left group">
                                    <div className="flex justify-between text-[12px]">
                                        <span className="group-hover:text-[#1f5fd6]">{TOPICS[t]}</span>
                                        <span className="text-[#8e8e93] tabular-nums">{mastery[t].attempts ? `${Math.round(mastery[t].score * 100)}%` : "–"}</span>
                                    </div>
                                    <div className="h-1 rounded-full bg-[#eeeef0] overflow-hidden mt-0.5">
                                        <div className="h-full bg-[#1f5fd6]" style={{ width: `${mastery[t].attempts ? mastery[t].score * 100 : 0}%` }} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </details>
                    </div>
                )}
            </header>

            {/* question bar: everything you tap lives up here, away from the writing hand */}
            {current && (
                <div className="relative z-10 shrink-0 bg-white border-b border-[#e3e3e8]">
                    <div className="flex items-center gap-1.5 sm:gap-2 h-12 px-2 sm:px-4">
                        {timerOn && (
                            <>
                                <div className={`tabular-nums text-[17px] font-semibold ${!graded && over ? "text-[#d63a2f]" : "text-[#1c1c1e]"}`}>{fmt(elapsed)}</div>
                                <div className="hidden sm:block text-[12px] text-[#8e8e93] whitespace-nowrap">/ {fmt(budget)}</div>
                            </>
                        )}
                        {f.order === "smart" && reason && <div className="hidden md:block text-[12px] text-[#8e8e93] truncate ml-1">· {reason}</div>}
                        <div className="flex-1" />
                        {kind === "mcq" ? (
                            <div className="flex gap-1 sm:gap-1.5">
                                {(current as MCQ).choices.map((_, i) => {
                                    const ans = (current as MCQ).answer;
                                    const state = picked === null ? "idle" : i === ans ? "right" : i === picked ? "wrong" : "dim";
                                    return (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => choose(i)}
                                            disabled={picked !== null}
                                            aria-label={`Answer ${LETTERS[i]}`}
                                            className={`w-8 sm:w-9 h-9 rounded-lg border text-[14px] font-semibold transition-colors ${
                                                state === "right"
                                                    ? "border-[#34c759] bg-[#eafaf0] text-[#1e8e3e]"
                                                    : state === "wrong"
                                                      ? "border-[#ff3b30] bg-[#fdecec] text-[#d63a2f]"
                                                      : state === "dim"
                                                        ? "border-[#e3e3e8] opacity-40"
                                                        : "border-[#e3e3e8] hover:border-[#1f5fd6] hover:bg-[#f5f8ff]"
                                            }`}
                                        >
                                            {LETTERS[i]}
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            !revealed && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setHintUsed(true);
                                            setHintOpen((o) => !o);
                                        }}
                                        className={`h-9 px-2.5 sm:px-3 rounded-lg border text-[14px] ${hintOpen ? "bg-[#fff6e5] border-[#f3d48a] text-[#8a5a00]" : "border-[#e3e3e8] hover:bg-black/5"}`}
                                        title="See the key idea without the proof"
                                    >
                                        Hint
                                    </button>
                                    <button type="button" onClick={reveal} className="h-9 px-3 sm:px-3.5 rounded-lg bg-[#1f5fd6] text-white text-[14px] font-medium hover:bg-[#1a52bb] whitespace-nowrap">
                                        Show proof
                                    </button>
                                </>
                            )
                        )}
                        {revealed && (
                            <button
                                type="button"
                                onClick={() => setAnswerOpen((o) => !o)}
                                className={`h-9 px-2.5 sm:px-3 rounded-lg border text-[14px] ${answerOpen ? "bg-[#e8f0fe] border-[#c6dafc] text-[#1f5fd6]" : "border-[#e3e3e8] hover:bg-black/5"}`}
                            >
                                <span className="hidden sm:inline">{kind === "written" ? "Solution " : "Why "}</span>
                                {answerOpen ? "▴" : "▾"}
                            </button>
                        )}
                        <div className="hidden sm:block w-px h-6 bg-[#e3e3e8] mx-0.5" />
                        <button type="button" onClick={prev} className="h-9 px-1.5 sm:px-2.5 rounded-lg text-[14px] text-[#636366] hover:bg-black/5" title="Previous (←)" aria-label="Previous question">←</button>
                        <button
                            type="button"
                            onClick={next}
                            className={`h-9 px-3 rounded-lg text-[14px] border ${graded ? "bg-[#1f5fd6] border-[#1f5fd6] text-white font-medium" : "border-[#e3e3e8] text-[#636366] hover:bg-black/5"}`}
                            title="Skip / next (→)"
                        >
                            {graded ? "Next →" : "Skip"}
                        </button>
                    </div>
                    {timerOn && (
                        <div className="h-[3px] bg-[#eeeef0]">
                            <div className={`h-full ${over ? "bg-[#d63a2f]" : "bg-[#1f5fd6]"}`} style={{ width: `${Math.min(100, (elapsed / Math.max(budget, 1)) * 100)}%` }} />
                        </div>
                    )}

                    {kind === "written" && !revealed && hintOpen && current && (
                        <div className="absolute right-2 sm:right-4 top-full mt-2 w-[min(460px,calc(100vw-16px))] max-h-[60vh] overflow-y-auto bg-white rounded-xl border border-[#e3e3e8] shadow-xl p-4 space-y-3">
                            <div className="rounded-xl bg-[#fff8eb] border border-[#f3dca6] p-3">
                                <div className="text-[11px] uppercase tracking-wide text-[#8a5a00] font-semibold mb-1">Key idea</div>
                                <Tex src={(current as FinalQ).hint} className="text-[15px] leading-relaxed" />
                            </div>
                            <div className="text-[12px] text-[#8e8e93]">The timer keeps running. Write the proof, then press Show proof.</div>
                        </div>
                    )}
                    {revealed && answerOpen && (
                        <div className="absolute right-2 sm:right-4 top-full mt-2 w-[min(460px,calc(100vw-16px))] max-h-[60vh] overflow-y-auto bg-white rounded-xl border border-[#e3e3e8] shadow-xl p-4 space-y-3">
                            {graded && (
                                <div className={`text-[14px] font-medium ${graded.ok ? (graded.slow ? "text-[#b25e00]" : "text-[#1e8e3e]") : graded.partial ? "text-[#b25e00]" : "text-[#d63a2f]"}`}>
                                    {graded.ok
                                        ? graded.slow
                                            ? `Correct, but over the ${current.marks}-minute target.`
                                            : (timerOn ? "Correct, within time." : "Correct.")
                                        : graded.partial
                                          ? "Partial marks. It'll come back until the proof is airtight."
                                          : "Not this time. It'll come back."}
                                </div>
                            )}
                            {kind === "written" && (
                                <div className="rounded-xl bg-[#f5f8ff] border border-[#dbe6fb] p-3">
                                    <div className="text-[11px] uppercase tracking-wide text-[#1f5fd6] font-semibold mb-1">Key idea{hintUsed ? " (you used the hint)" : ""}</div>
                                    <Tex src={(current as FinalQ).hint} className="text-[15px] leading-relaxed" />
                                </div>
                            )}
                            <div>
                                <div className="text-[11px] uppercase tracking-wide text-[#8e8e93] font-semibold mb-1">{kind === "written" ? "Full proof" : "Explanation"}</div>
                                <Tex
                                    src={kind === "written" ? (current as FinalQ).solution : (current as MCQ).explanation}
                                    className="text-[15px] leading-relaxed [&_.katex-display]:my-2 [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden"
                                />
                            </div>
                            {kind === "written" && (
                                <div className="rounded-xl bg-[#fff8eb] border border-[#f3dca6] p-3">
                                    <div className="text-[11px] uppercase tracking-wide text-[#8a5a00] font-semibold mb-1">Marker&apos;s notes: where marks are lost</div>
                                    <Tex src={(current as FinalQ).pitfalls} className="text-[14px] leading-relaxed" />
                                </div>
                            )}
                            {kind === "written" && !graded && (
                                <div>
                                    <div className="text-[12px] text-[#8e8e93] mb-1.5">Mark your proof against the full proof and the notes above:</div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <button type="button" onClick={() => grade(true)} className="h-11 rounded-xl bg-[#eafaf0] border border-[#34c759] text-[#1e8e3e] font-medium text-[14px]">Full marks</button>
                                        <button type="button" onClick={() => grade(false, true)} className="h-11 rounded-xl bg-[#fff6e5] border border-[#f0b43c] text-[#8a5a00] font-medium text-[14px]">Gaps</button>
                                        <button type="button" onClick={() => grade(false)} className="h-11 rounded-xl bg-[#fdecec] border border-[#ff3b30] text-[#d63a2f] font-medium text-[14px]">Missed it</button>
                                    </div>
                                </div>
                            )}
                            {graded && (
                                <button type="button" onClick={next} className="w-full h-11 rounded-xl bg-[#1f5fd6] text-white font-medium text-[15px] hover:bg-[#1a52bb]">
                                    Next question →
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}

            <div
                className="flex-1 min-h-0"
                onPointerDownCapture={(e) => {
                    // a tap outside an open menu just closes it (and doesn't draw)
                    if (filtersOpen || saveOpen) {
                        e.stopPropagation();
                        setFiltersOpen(false);
                        setSaveOpen(false);
                    }
                }}
            >
                <div className="h-full">
                    {current ? (
                        <Notebook inkKey={current.id}>
                            <div className="flex items-baseline justify-between gap-4 mb-5">
                                <div className="text-[13px] text-[#8e8e93]">
                                    {current.id} · {TOPICS[current.topic]}
                                </div>
                                <div className="text-[15px] font-semibold text-[#1c1c1e] whitespace-nowrap">[{current.marks} mark{current.marks === 1 ? "" : "s"}]</div>
                            </div>
                            <Tex src={current.prompt} className="text-[20px] leading-[1.7]" />
                            {kind === "mcq" && (
                                <div className="mt-6 grid gap-3">
                                    {(current as MCQ).choices.map((c, i) => (
                                        <div key={i} className="flex items-baseline gap-3 text-[19px]">
                                            <span className="text-[#8e8e93] font-medium w-6">({LETTERS[i]})</span>
                                            <Tex src={c} className="leading-relaxed" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Notebook>
                    ) : (
                        <div className="h-full grid place-items-center text-center px-6">
                            <div>
                                <div className="font-medium">No questions match these filters.</div>
                                <button type="button" className="mt-2 text-[#1f5fd6] text-sm" onClick={() => setF({ topic: "all", marks: "all", status: "all" })}>
                                    Reset filters
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>

            {glossaryOpen && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4" onClick={() => setGlossaryOpen(false)}>
                    <div className="w-full max-w-lg max-h-[80vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-5 text-[14px]" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="font-semibold text-[16px]">Theorem shortforms</div>
                            <button type="button" onClick={() => setGlossaryOpen(false)} className="h-8 px-3 rounded-lg text-[#1f5fd6] hover:bg-black/5">Done</button>
                        </div>
                        <p className="text-[12px] text-[#8e8e93] mb-3">Cite these by name in proofs. Exact names vary a little between terms; follow your instructor&apos;s notes if they differ.</p>
                        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
                            {SHORTFORMS.map(([k, v]) => (
                                <div key={k} className="contents">
                                    <dt className="font-semibold whitespace-nowrap">{k}</dt>
                                    <dd className="text-[#3a3a3c]">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            )}

            {(pendingSave || saveError) && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4" onClick={() => { setPendingSave(null); setSaveError(""); }}>
                    <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-5 text-[14px]" onClick={(e) => e.stopPropagation()}>
                        {saveError ? (
                            <>
                                <div className="font-semibold text-[16px] mb-1">Couldn&apos;t load that file</div>
                                <div className="text-[#636366] mb-4">{saveError}</div>
                                <button type="button" onClick={() => setSaveError("")} className="w-full h-10 rounded-xl border border-[#e3e3e8] hover:bg-black/5">OK</button>
                            </>
                        ) : pendingSave && (
                            <>
                                <div className="font-semibold text-[16px] mb-1">Load save file</div>
                                <div className="text-[#636366] mb-4">
                                    {pendingSave.attempted} question{pendingSave.attempted === 1 ? "" : "s"} attempted
                                    {pendingSave.savedAt && <> · saved {new Date(pendingSave.savedAt).toLocaleString()}</>}
                                </div>
                                <div className="grid gap-2">
                                    <button
                                        type="button"
                                        onClick={() => { mergeWith(pendingSave); window.location.reload(); }}
                                        className="h-11 rounded-xl bg-[#1f5fd6] text-white font-medium hover:bg-[#1a52bb]"
                                    >
                                        Merge with my progress
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { overwriteWith(pendingSave); window.location.reload(); }}
                                        className="h-11 rounded-xl border border-[#ff3b30] text-[#d63a2f] font-medium hover:bg-[#fdecec]"
                                    >
                                        Overwrite my progress
                                    </button>
                                    <button type="button" onClick={() => setPendingSave(null)} className="h-10 rounded-xl text-[#636366] hover:bg-black/5">Cancel</button>
                                </div>
                                <div className="text-[12px] text-[#8e8e93] mt-3">Merge keeps the more complete record for each question. Overwrite replaces everything here, including your notes.</div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <div className="text-[11px] uppercase tracking-wide text-[#8e8e93] font-semibold mb-1.5">{label}</div>
            {children}
        </label>
    );
}

function Chips({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { key: string; label: string }[] }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {options.map((o) => (
                <button
                    key={o.key}
                    type="button"
                    onClick={() => onChange(o.key)}
                    className={`h-8 px-3 rounded-lg border ${value === o.key ? "bg-[#1f5fd6] border-[#1f5fd6] text-white" : "border-[#e3e3e8] hover:bg-black/5"}`}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}
