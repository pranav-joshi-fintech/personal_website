"use client";

// A GoodNotes-style page: question content on white paper, ink on top.
// Apple Pencil (or mouse) draws; fingers pan, two fingers pinch-zoom. Palms are ignored while writing.
// Ink is stored in page coordinates, so it zooms with the page.

import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { safeSet } from "../_lib/storage";

export const PAGE_WIDTH = 820;
const MIN_WRITING_SPACE = 1100; // page units of blank paper below the question
const GROW_MARGIN = 500; // keep this much paper below the lowest ink

export const COLORS = ["#1c1c1e", "#1f5fd6", "#d63a2f"] as const;
export const PEN_SIZES = [1.6, 3, 5.5] as const;
export const ERASER_SIZES = [10, 26, 60] as const;

type Tool = "pen" | "eraser";
type Stroke = { t: Tool; c: number; s: number; p: number[] }; // p = x,y,pressure triples

type Settings = { tool: Tool; color: number; pen: number; eraser: number };
const DEFAULT_SETTINGS: Settings = { tool: "pen", color: 0, pen: 1, eraser: 1 };

// ---------- storage (ink for the last INK_LIMIT questions, LRU) ----------
const INK_PREFIX = "m137:ink:";
const INK_INDEX = "m137:ink-index";
const INK_LIMIT = 40;

function loadInk(key: string): Stroke[] {
    try {
        return JSON.parse(localStorage.getItem(INK_PREFIX + key) || "[]");
    } catch {
        return [];
    }
}

function saveInk(key: string, strokes: Stroke[]) {
    try {
        // when storage is full, safeSet drops the oldest questions' ink to make room
        const saved = strokes.length > 0 && safeSet(INK_PREFIX + key, JSON.stringify(strokes), key);
        if (!saved) localStorage.removeItem(INK_PREFIX + key);
        const index: string[] = JSON.parse(localStorage.getItem(INK_INDEX) || "[]").filter((k: string) => k !== key);
        if (saved) index.push(key);
        while (index.length > INK_LIMIT) localStorage.removeItem(INK_PREFIX + index.shift());
        safeSet(INK_INDEX, JSON.stringify(index));
    } catch {
        // storage unavailable: ink just won't persist
    }
}

// ---------- drawing ----------
/** Quadratic curves through segment midpoints, width varying with pressure, for points from index `from` on. */
function drawSegments(ctx: CanvasRenderingContext2D, st: Stroke, from: number) {
    const p = st.p;
    ctx.globalCompositeOperation = st.t === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = st.t === "eraser" ? "#000" : COLORS[st.c];
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = Math.max(3, from); i < p.length; i += 3) {
        const prevX = i === 3 ? p[0] : (p[i - 6] + p[i - 3]) / 2;
        const prevY = i === 3 ? p[1] : (p[i - 5] + p[i - 2]) / 2;
        ctx.beginPath();
        ctx.lineWidth = st.t === "eraser" ? st.s : st.s * (0.55 + 0.9 * p[i + 2]);
        ctx.moveTo(prevX, prevY);
        ctx.quadraticCurveTo(p[i - 3], p[i - 2], (p[i - 3] + p[i]) / 2, (p[i - 2] + p[i + 1]) / 2);
        ctx.stroke();
    }
}

// ---------- scribble to erase ----------
/**
 * A quick back-and-forth scribble over ink erases the pen strokes it covers (like GoodNotes).
 * Returns the indices of the strokes to erase, or null if this isn't a scribble-erase.
 */
function scribbleTargets(sc: Stroke, strokes: Stroke[], durationMs: number, zoom: number): number[] | null {
    const p = sc.p;
    if (p.length < 30) return null;
    // resample the path every ~4 page units and measure it
    const pts: [number, number][] = [[p[0], p[1]]];
    let length = 0;
    let minX = p[0], maxX = p[0], minY = p[1], maxY = p[1];
    for (let i = 3; i < p.length; i += 3) {
        const [lx, ly] = pts[pts.length - 1];
        const d = Math.hypot(p[i] - lx, p[i + 1] - ly);
        minX = Math.min(minX, p[i]); maxX = Math.max(maxX, p[i]);
        minY = Math.min(minY, p[i + 1]); maxY = Math.max(maxY, p[i + 1]);
        if (d >= 4) {
            length += d;
            pts.push([p[i], p[i + 1]]);
        }
    }
    const diag = Math.hypot(maxX - minX, maxY - minY);
    const screenSpeed = (length * zoom) / Math.max(durationMs, 1); // px per ms
    if (length < 2.5 * diag || screenSpeed < 0.45) return null;
    // count sharp direction reversals
    let reversals = 0;
    for (let i = 2, cool = 0; i + 2 < pts.length; i++) {
        if (cool > 0) { cool--; continue; }
        const ax = pts[i][0] - pts[i - 2][0], ay = pts[i][1] - pts[i - 2][1];
        const bx = pts[i + 2][0] - pts[i][0], by = pts[i + 2][1] - pts[i][1];
        const cos = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1);
        if (cos < -0.6) { reversals++; cool = 2; }
    }
    if (reversals < 4) return null;
    // pen strokes the scribble touches and that lie mostly inside its area
    const reach = sc.s + 6;
    const pad = 10;
    const hits: number[] = [];
    strokes.forEach((st, idx) => {
        if (st.t !== "pen") return;
        const q = st.p;
        let inside = 0;
        let touched = false;
        for (let j = 0; j < q.length; j += 3) {
            const x = q[j], y = q[j + 1];
            if (x >= minX - pad && x <= maxX + pad && y >= minY - pad && y <= maxY + pad) {
                inside++;
                if (!touched) touched = pts.some(([sx, sy]) => Math.abs(sx - x) < reach && Math.abs(sy - y) < reach);
            }
        }
        if (touched && inside * 2 >= q.length / 3) hits.push(idx); // at least half its points
    });
    return hits.length ? hits : null;
}

function drawStroke(ctx: CanvasRenderingContext2D, st: Stroke) {
    const p = st.p;
    if (p.length < 3) return;
    ctx.globalCompositeOperation = st.t === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = st.t === "eraser" ? "#000" : COLORS[st.c];
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const width = (pressure: number) => (st.t === "eraser" ? st.s : st.s * (0.55 + 0.9 * pressure));

    if (p.length === 3) {
        ctx.beginPath();
        ctx.arc(p[0], p[1], width(p[2]) / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
    }
    drawSegments(ctx, st, 3);
    // tail: last midpoint to the last point
    const n = p.length;
    ctx.beginPath();
    ctx.lineWidth = width(p[n - 1]);
    ctx.moveTo(n >= 9 ? (p[n - 6] + p[n - 3]) / 2 : p[0], n >= 9 ? (p[n - 5] + p[n - 2]) / 2 : p[1]);
    ctx.lineTo(p[n - 3], p[n - 2]);
    ctx.stroke();
}

// ---------- icons ----------
const PenIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M4 20l1.2-4.6L15.8 4.8a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8 4 20z" />
        <path d="M13.5 7l3.5 3.5" />
    </svg>
);
const EraserIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M8.5 20H20M3.8 14.6l9.9-9.9a2 2 0 0 1 2.8 0l3 3a2 2 0 0 1 0 2.8L11.6 18.4a2 2 0 0 1-1.4.6H7.4a2 2 0 0 1-1.4-.6l-2.2-2.2a1.1 1.1 0 0 1 0-1.6z" />
        <path d="M9 9.5l5.5 5.5" />
    </svg>
);
const UndoIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 14L4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </svg>
);
const RedoIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14l5-5-5-5" />
        <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
    </svg>
);
const TrashIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12a2 2 0 0 0 2 1.8h7a2 2 0 0 0 2-1.8l1-12M9 7V4.5h6V7" />
    </svg>
);

function ToolButton({ active, onClick, label, children }: { active?: boolean; onClick: () => void; label: string; children: ReactNode }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            className={`w-9 h-9 grid place-items-center rounded-lg transition-colors ${
                active ? "bg-[#e8f0fe] text-[#1f5fd6]" : "text-[#3a3a3c] hover:bg-black/5"
            }`}
        >
            {children}
        </button>
    );
}

// ---------- component ----------
export default memo(function Notebook({ inkKey, children }: { inkKey: string; children: ReactNode }) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pageRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const view = useRef({ s: 1, tx: 0, ty: 0 });
    const strokes = useRef<Stroke[]>([]);
    // undo history: adding a stroke, or erasing strokes by scribbling
    type Action = { k: "add"; st: Stroke } | { k: "erase"; items: { i: number; st: Stroke }[] };
    const undoStack = useRef<Action[]>([]);
    const redoStack = useRef<Action[]>([]);
    const penDownAt = useRef(0);
    const current = useRef<Stroke | null>(null);
    const drawingPointer = useRef<number | null>(null);
    const touches = useRef(new Map<number, { x: number; y: number }>());
    const gesture = useRef<{ dist: number; midX: number; midY: number; s: number; tx: number; ty: number } | null>(null);
    // Palm rejection: view before the current touch gesture began, and when the pencil last lifted.
    const viewBeforeTouch = useRef<{ s: number; tx: number; ty: number } | null>(null);
    const penUpAt = useRef(-Infinity);
    const penIsDown = useRef(false);
    const eraserRing = useRef<HTMLDivElement>(null);
    const pageHeight = useRef(MIN_WRITING_SPACE);
    const contentHeight = useRef(0);

    const [settings, setSettings] = useState<Settings>(() => {
        try {
            return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem("m137:tools") || "{}") };
        } catch {
            return DEFAULT_SETTINGS;
        }
    });
    const settingsRef = useRef(settings);
    const [history, setHistory] = useState({ undo: 0, redo: 0, ink: 0 });
    const [zoomPct, setZoomPct] = useState(100);
    const fitScale = useRef(1);

    useEffect(() => {
        settingsRef.current = settings;
        safeSet("m137:tools", JSON.stringify(settings));
    }, [settings]);

    const syncHistory = () =>
        setHistory({ undo: undoStack.current.length + strokes.current.length, redo: redoStack.current.length, ink: strokes.current.length });

    // Recompute paper height from question height and lowest ink.
    const updatePageHeight = useCallback(() => {
        let lowest = 0;
        for (const st of strokes.current) for (let i = 1; i < st.p.length; i += 3) lowest = Math.max(lowest, st.p[i]);
        if (current.current) for (let i = 1; i < current.current.p.length; i += 3) lowest = Math.max(lowest, current.current.p[i]);
        const h = Math.max(contentHeight.current + MIN_WRITING_SPACE, lowest + GROW_MARGIN);
        if (h !== pageHeight.current) {
            pageHeight.current = h;
            if (pageRef.current) pageRef.current.style.height = `${h}px`;
        }
    }, []);

    const frame = useRef(0);
    const liveDrawn = useRef(0); // how many points of the live stroke are already on the canvas

    const redrawNow = useCallback(() => {
        frame.current = 0;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d")!;
        const dpr = window.devicePixelRatio || 1;
        const { s, tx, ty } = view.current;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
        for (const st of strokes.current) drawStroke(ctx, st);
        if (current.current) {
            drawStroke(ctx, current.current);
            liveDrawn.current = current.current.p.length;
        }
        ctx.globalCompositeOperation = "source-over";
    }, []);

    // Full redraws (zoom, pan, undo) happen at most once per frame.
    const redraw = useCallback(() => {
        if (!frame.current) frame.current = requestAnimationFrame(redrawNow);
    }, [redrawNow]);

    // While writing, only the new piece of the live stroke is drawn.
    const drawLive = () => {
        const st = current.current;
        const canvas = canvasRef.current;
        if (!st || !canvas || frame.current) return; // a full redraw is coming anyway
        const ctx = canvas.getContext("2d")!;
        const dpr = window.devicePixelRatio || 1;
        const { s, tx, ty } = view.current;
        ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
        if (st.p.length === 3) drawStroke(ctx, st);
        else drawSegments(ctx, st, Math.max(3, liveDrawn.current));
        liveDrawn.current = st.p.length;
        ctx.globalCompositeOperation = "source-over";
    };

    // Keep the page within reach and apply the transform.
    const applyView = useCallback(() => {
        const vp = viewportRef.current;
        if (!vp) return;
        const v = view.current;
        const vw = vp.clientWidth;
        const vh = vp.clientHeight;
        const pw = PAGE_WIDTH * v.s;
        const ph = pageHeight.current * v.s;
        v.tx = pw + 48 <= vw ? (vw - pw) / 2 : Math.min(24, Math.max(vw - pw - 24, v.tx));
        v.ty = Math.min(24, Math.max(Math.min(24, vh - ph - 24), v.ty));
        if (pageRef.current) pageRef.current.style.transform = `translate(${v.tx}px, ${v.ty}px) scale(${v.s})`;
        setZoomPct(Math.round((v.s / fitScale.current) * 100));
        redraw();
    }, [redraw]);

    const fitToWidth = useCallback(() => {
        const vp = viewportRef.current;
        if (!vp) return;
        fitScale.current = Math.min(1.6, (vp.clientWidth - 32) / PAGE_WIDTH);
        view.current = { s: fitScale.current, tx: 0, ty: 16 };
        applyView();
    }, [applyView]);

    const zoomAt = useCallback(
        (factor: number, cx: number, cy: number) => {
            const v = view.current;
            const s = Math.min(fitScale.current * 5, Math.max(fitScale.current * 0.5, v.s * factor));
            v.tx = cx - ((cx - v.tx) * s) / v.s;
            v.ty = cy - ((cy - v.ty) * s) / v.s;
            v.s = s;
            applyView();
        },
        [applyView],
    );

    // Stop Safari from treating a palm or pencil press as text selection, the magnifier or a callout.
    // (Pointer events still arrive; only the browser's own touch behaviour is cancelled.)
    useEffect(() => {
        const vp = viewportRef.current!;
        const stop = (e: TouchEvent) => e.preventDefault();
        vp.addEventListener("touchstart", stop, { passive: false });
        vp.addEventListener("touchmove", stop, { passive: false });
        return () => {
            vp.removeEventListener("touchstart", stop);
            vp.removeEventListener("touchmove", stop);
            cancelAnimationFrame(frame.current);
            frame.current = 0;
        };
    }, []);

    // Canvas size follows the viewport.
    useEffect(() => {
        const vp = viewportRef.current!;
        const canvas = canvasRef.current!;
        let first = true;
        const ro = new ResizeObserver(() => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = Math.round(vp.clientWidth * dpr);
            canvas.height = Math.round(vp.clientHeight * dpr);
            if (first) {
                first = false;
                fitToWidth();
            } else {
                const old = fitScale.current;
                fitScale.current = Math.min(1.6, (vp.clientWidth - 32) / PAGE_WIDTH);
                view.current.s *= fitScale.current / old;
                applyView();
            }
        });
        ro.observe(vp);
        return () => ro.disconnect();
    }, [fitToWidth, applyView]);

    // Question height feeds the paper height.
    useEffect(() => {
        const el = contentRef.current!;
        const ro = new ResizeObserver(() => {
            contentHeight.current = el.offsetHeight;
            updatePageHeight();
            applyView();
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, [updatePageHeight, applyView]);

    // New question: load its ink and reset the view.
    useEffect(() => {
        strokes.current = loadInk(inkKey);
        undoStack.current = [];
        redoStack.current = [];
        current.current = null;
        syncHistory();
        updatePageHeight();
        fitToWidth();
    }, [inkKey, updatePageHeight, fitToWidth]);

    // Wheel: scroll pans, ctrl/cmd + scroll (or trackpad pinch) zooms.
    useEffect(() => {
        const vp = viewportRef.current!;
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const r = vp.getBoundingClientRect();
            if (e.ctrlKey || e.metaKey) {
                zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
            } else {
                view.current.tx -= e.deltaX;
                view.current.ty -= e.deltaY;
                applyView();
            }
        };
        // Safari trackpad pinch
        const onGesture = (e: Event) => e.preventDefault();
        vp.addEventListener("wheel", onWheel, { passive: false });
        vp.addEventListener("gesturestart", onGesture);
        vp.addEventListener("gesturechange", onGesture);
        return () => {
            vp.removeEventListener("wheel", onWheel);
            vp.removeEventListener("gesturestart", onGesture);
            vp.removeEventListener("gesturechange", onGesture);
        };
    }, [zoomAt, applyView]);

    const toPage = (clientX: number, clientY: number) => {
        const r = viewportRef.current!.getBoundingClientRect();
        const { s, tx, ty } = view.current;
        return [(clientX - r.left - tx) / s, (clientY - r.top - ty) / s];
    };

    const addPoint = (e: PointerEvent | React.PointerEvent) => {
        const st = current.current!;
        const [x, y] = toPage(e.clientX, e.clientY);
        const pressure = e.pointerType === "pen" ? e.pressure || 0.5 : 0.5;
        const n = st.p.length;
        if (n >= 3 && Math.abs(st.p[n - 3] - x) < 0.4 && Math.abs(st.p[n - 2] - y) < 0.4) return;
        st.p.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(pressure * 100) / 100);
    };

    // White ring that follows the pencil/mouse while the eraser is selected.
    const moveRing = (e: React.PointerEvent) => {
        const ring = eraserRing.current;
        if (!ring) return;
        if (e.pointerType === "touch" || settingsRef.current.tool !== "eraser") {
            ring.style.display = "none";
            return;
        }
        const r = viewportRef.current!.getBoundingClientRect();
        const d = ERASER_SIZES[settingsRef.current.eraser] * view.current.s;
        ring.style.display = "block";
        ring.style.width = ring.style.height = `${d}px`;
        ring.style.transform = `translate(${e.clientX - r.left - d / 2}px, ${e.clientY - r.top - d / 2}px)`;
    };
    const hideRing = () => {
        if (eraserRing.current) eraserRing.current.style.display = "none";
    };

    const onPointerDown = (e: React.PointerEvent) => {
        moveRing(e);
        const vp = viewportRef.current!;
        if (e.pointerType === "touch") {
            // Ignore touches while the pencil is writing, just after it lifts, and big contacts (a palm).
            // Big contacts only count as a palm right around writing; otherwise any finger can pan and pinch.
            const sincePen = e.timeStamp - penUpAt.current;
            if (penIsDown.current || sincePen < 500 || (sincePen < 1500 && Math.max(e.width, e.height) > 60)) return;
            const r = vp.getBoundingClientRect();
            if (touches.current.size === 0) viewBeforeTouch.current = { ...view.current };
            touches.current.set(e.pointerId, { x: e.clientX - r.left, y: e.clientY - r.top });
            vp.setPointerCapture(e.pointerId);
            startGesture();
            return;
        }
        if (e.button !== 0 || drawingPointer.current !== null) return;
        penDownAt.current = e.timeStamp;
        if (e.pointerType === "pen") {
            penIsDown.current = true;
            // A finger still down when the pencil lands is a resting palm: drop it and undo its pan.
            if (touches.current.size) {
                touches.current.clear();
                gesture.current = null;
                if (viewBeforeTouch.current) {
                    Object.assign(view.current, viewBeforeTouch.current);
                    applyView();
                }
            }
        }
        vp.setPointerCapture(e.pointerId);
        drawingPointer.current = e.pointerId;
        const st = settingsRef.current;
        current.current =
            st.tool === "pen"
                ? { t: "pen", c: st.color, s: PEN_SIZES[st.pen], p: [] }
                : { t: "eraser", c: 0, s: ERASER_SIZES[st.eraser], p: [] };
        liveDrawn.current = 0;
        addPoint(e);
        drawLive();
    };

    const startGesture = () => {
        const pts = [...touches.current.values()];
        const v = view.current;
        if (pts.length === 1) {
            gesture.current = { dist: 0, midX: pts[0].x, midY: pts[0].y, s: v.s, tx: v.tx, ty: v.ty };
        } else if (pts.length >= 2) {
            const [a, b] = pts;
            gesture.current = {
                dist: Math.hypot(a.x - b.x, a.y - b.y),
                midX: (a.x + b.x) / 2,
                midY: (a.y + b.y) / 2,
                s: v.s,
                tx: v.tx,
                ty: v.ty,
            };
        }
    };

    const onPointerMove = (e: React.PointerEvent) => {
        moveRing(e);
        if (e.pointerType === "touch") {
            if (!touches.current.has(e.pointerId) || !gesture.current) return;
            const r = viewportRef.current!.getBoundingClientRect();
            touches.current.set(e.pointerId, { x: e.clientX - r.left, y: e.clientY - r.top });
            const pts = [...touches.current.values()];
            const g = gesture.current;
            const v = view.current;
            if (pts.length === 1) {
                v.tx = g.tx + pts[0].x - g.midX;
                v.ty = g.ty + pts[0].y - g.midY;
            } else {
                const [a, b] = pts;
                const dist = Math.hypot(a.x - b.x, a.y - b.y);
                const midX = (a.x + b.x) / 2;
                const midY = (a.y + b.y) / 2;
                const s = Math.min(fitScale.current * 5, Math.max(fitScale.current * 0.5, (g.s * dist) / (g.dist || 1)));
                // keep the page point under the starting midpoint under the fingers
                v.tx = midX - ((g.midX - g.tx) * s) / g.s;
                v.ty = midY - ((g.midY - g.ty) * s) / g.s;
                v.s = s;
            }
            applyView();
            return;
        }
        if (e.pointerId !== drawingPointer.current || !current.current) return;
        const coalesced = e.nativeEvent.getCoalescedEvents?.();
        const events = coalesced?.length ? coalesced : [e.nativeEvent];
        for (const ev of events) addPoint(ev);
        drawLive();
    };

    const onPointerUp = (e: React.PointerEvent) => {
        if (e.pointerType === "touch") {
            touches.current.delete(e.pointerId);
            startGesture();
            if (touches.current.size === 0) gesture.current = null;
            return;
        }
        if (e.pointerType === "pen") hideRing(); // the pencil lifted (a hover-capable iPad shows it again on hover)
        if (e.pointerId !== drawingPointer.current) return;
        drawingPointer.current = null;
        if (e.pointerType === "pen") {
            penIsDown.current = false;
            penUpAt.current = e.timeStamp;
        }
        const st = current.current;
        current.current = null;
        if (st && st.p.length) {
            const targets = st.t === "pen" ? scribbleTargets(st, strokes.current, e.timeStamp - penDownAt.current, view.current.s) : null;
            if (targets) {
                const items = targets.map((i) => ({ i, st: strokes.current[i] }));
                strokes.current = strokes.current.filter((_, i) => !targets.includes(i));
                undoStack.current.push({ k: "erase", items });
            } else {
                strokes.current.push(st);
                undoStack.current.push({ k: "add", st });
            }
            redoStack.current = [];
            saveInk(inkKey, strokes.current);
            syncHistory();
            updatePageHeight();
            applyView();
        }
    };

    const undo = () => {
        // strokes saved from an earlier visit have no history entry: undo them one by one
        const a = undoStack.current.pop() ?? (strokes.current.length ? ({ k: "add", st: strokes.current[strokes.current.length - 1] } as Action) : null);
        if (!a) return;
        if (a.k === "add") strokes.current.pop();
        else for (const { i, st } of a.items) strokes.current.splice(i, 0, st); // ascending order restores positions
        redoStack.current.push(a);
        saveInk(inkKey, strokes.current);
        syncHistory();
        redraw();
    };
    const redo = () => {
        const a = redoStack.current.pop();
        if (!a) return;
        if (a.k === "add") strokes.current.push(a.st);
        else {
            const gone = new Set(a.items.map((x) => x.st));
            strokes.current = strokes.current.filter((st) => !gone.has(st));
        }
        undoStack.current.push(a);
        saveInk(inkKey, strokes.current);
        syncHistory();
        redraw();
    };
    const clear = () => {
        if (!strokes.current.length) return;
        undoStack.current = [];
        redoStack.current = [];
        strokes.current = [];
        saveInk(inkKey, []);
        syncHistory();
        updatePageHeight();
        applyView();
    };

    const sizes = settings.tool === "pen" ? PEN_SIZES : ERASER_SIZES;
    const sizeIndex = settings.tool === "pen" ? settings.pen : settings.eraser;

    return (
        <div className="flex flex-col h-full min-h-0">
            {/* toolbar */}
            <div className="flex items-center gap-1 px-2 sm:px-3 h-12 bg-white border-b border-[#e3e3e8] shrink-0 overflow-x-auto">
                <ToolButton label="Pen" active={settings.tool === "pen"} onClick={() => setSettings({ ...settings, tool: "pen" })}>
                    <PenIcon />
                </ToolButton>
                <ToolButton label="Eraser" active={settings.tool === "eraser"} onClick={() => setSettings({ ...settings, tool: "eraser" })}>
                    <EraserIcon />
                </ToolButton>

                <div className="w-px h-6 bg-[#e3e3e8] mx-1.5" />

                {settings.tool === "pen" && (
                    <>
                        {COLORS.map((c, i) => (
                            <button
                                key={c}
                                type="button"
                                aria-label={`Colour ${i + 1}`}
                                onClick={() => setSettings({ ...settings, color: i })}
                                className="w-9 h-9 grid place-items-center"
                            >
                                <span
                                    className="block w-[22px] h-[22px] rounded-full"
                                    style={{
                                        background: c,
                                        boxShadow: settings.color === i ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : "none",
                                    }}
                                />
                            </button>
                        ))}
                        <div className="w-px h-6 bg-[#e3e3e8] mx-1.5" />
                    </>
                )}

                {sizes.map((size, i) => (
                    <button
                        key={size}
                        type="button"
                        aria-label={`${settings.tool === "pen" ? "Pen" : "Eraser"} size ${i + 1}`}
                        onClick={() => setSettings(settings.tool === "pen" ? { ...settings, pen: i } : { ...settings, eraser: i })}
                        className={`w-9 h-9 grid place-items-center rounded-lg ${sizeIndex === i ? "bg-[#e8f0fe]" : "hover:bg-black/5"}`}
                    >
                        <span
                            className={`block rounded-full ${settings.tool === "eraser" ? "border border-[#8e8e93] bg-white" : ""}`}
                            style={{
                                width: 6 + i * 6,
                                height: 6 + i * 6,
                                background: settings.tool === "pen" ? (sizeIndex === i ? COLORS[settings.color] : "#8e8e93") : undefined,
                            }}
                        />
                    </button>
                ))}

                <div className="flex-1" />

                <button
                    type="button"
                    onClick={fitToWidth}
                    title="Fit page to width"
                    className="text-xs tabular-nums text-[#636366] px-2 h-7 rounded-md hover:bg-black/5"
                >
                    {zoomPct}%
                </button>
                <ToolButton label="Undo" onClick={undo}>
                    <span className={history.undo ? "" : "opacity-30"}>
                        <UndoIcon />
                    </span>
                </ToolButton>
                <ToolButton label="Redo" onClick={redo}>
                    <span className={history.redo ? "" : "opacity-30"}>
                        <RedoIcon />
                    </span>
                </ToolButton>
                <ToolButton label="Clear page" onClick={clear}>
                    <span className={history.ink ? "" : "opacity-30"}>
                        <TrashIcon />
                    </span>
                </ToolButton>
            </div>

            {/* desk */}
            <div
                ref={viewportRef}
                className="relative flex-1 min-h-0 overflow-hidden bg-[#e9e9ee] select-none"
                style={{ touchAction: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" } as React.CSSProperties}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onPointerLeave={hideRing}
                onContextMenu={(e) => e.preventDefault()}
            >
                <div
                    ref={pageRef}
                    className="absolute left-0 top-0 bg-white rounded-sm"
                    style={{
                        width: PAGE_WIDTH,
                        height: MIN_WRITING_SPACE, // updated directly by updatePageHeight()
                        transformOrigin: "0 0",
                        boxShadow: "0 1px 3px rgba(0,0,0,.08), 0 6px 24px rgba(0,0,0,.06)",
                        backgroundImage: "radial-gradient(circle, #d9d9de 1px, transparent 1.2px)",
                        backgroundSize: "28px 28px",
                        backgroundPosition: "14px 14px",
                    }}
                >
                    <div ref={contentRef} className="bg-white px-12 pt-10 pb-8 border-b border-dashed border-[#e3e3e8]">
                        {children}
                    </div>
                </div>
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
                <div
                    ref={eraserRing}
                    className="absolute left-0 top-0 rounded-full pointer-events-none"
                    style={{ display: "none", border: "1.5px solid #fff", boxShadow: "0 0 0 1px rgba(0,0,0,.35), inset 0 0 0 1px rgba(0,0,0,.2)" }}
                />
            </div>
        </div>
    );
});
