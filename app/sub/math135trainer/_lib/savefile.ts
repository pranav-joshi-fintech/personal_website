// Save files: everything the trainer keeps in localStorage (keys starting "m135:"),
// written as a .txt with a header line followed by JSON.

import type { Result, Results } from "./progress";

const HEADER = "MATH135-TRAINER-SAVE v1";
const PREFIX = "m135:";
const INK_PREFIX = "m135:ink:";
const INK_INDEX = "m135:ink-index";
const INK_LIMIT = 40;

type Data = Record<string, string>; // localStorage key -> raw value

function readAll(): Data {
    const out: Data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)!;
        if (k.startsWith(PREFIX)) out[k] = localStorage.getItem(k)!;
    }
    return out;
}

const parse = <T,>(raw: string | undefined, fallback: T): T => {
    try {
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

export function downloadSave() {
    const text = `${HEADER}\n${JSON.stringify({ savedAt: new Date().toISOString(), data: readAll() })}`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    const d = new Date();
    a.download = `math135-progress-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

export type SaveFile = { savedAt: string; data: Data; attempted: number };

/** Throws with a readable message if the file isn't a trainer save. */
export function parseSave(text: string): SaveFile {
    const nl = text.indexOf("\n");
    if (text.slice(0, nl).trim() !== HEADER) throw new Error("This isn't a MATH 135 trainer save file.");
    const body = parse<{ savedAt?: string; data?: unknown }>(text.slice(nl + 1), {});
    if (!body.data || typeof body.data !== "object") throw new Error("The save file is damaged.");
    const data: Data = {};
    for (const [k, v] of Object.entries(body.data as Record<string, unknown>)) {
        if (k.startsWith(PREFIX) && typeof v === "string") data[k] = v;
    }
    return { savedAt: body.savedAt ?? "", data, attempted: Object.keys(parse<Results>(data["m135:results"], {})).length };
}

/** Replace everything with the file's contents. */
export function overwriteWith(file: SaveFile) {
    for (const k of Object.keys(readAll())) localStorage.removeItem(k);
    for (const [k, v] of Object.entries(file.data)) localStorage.setItem(k, v);
}

/**
 * Combine with what's here. Merging the same file twice changes nothing:
 * - per question, keep whichever record has more attempts (ties: the more recent one),
 * - ink: keep this device's page where both have one, add the file's others,
 * - tool, filter and mode settings: keep this device's.
 */
export function mergeWith(file: SaveFile) {
    const here = readAll();

    const mine = parse<Results>(here["m135:results"], {});
    const theirs = parse<Results>(file.data["m135:results"], {});
    const total = (r: Result) => r.r + r.s + r.w;
    const merged: Results = { ...mine };
    for (const [id, r] of Object.entries(theirs)) {
        const m = merged[id];
        if (!m || total(r) > total(m) || (total(r) === total(m) && r.last > m.last)) merged[id] = r;
    }
    localStorage.setItem("m135:results", JSON.stringify(merged));

    const recentHere = parse<unknown[]>(here["m135:recent"], []);
    const recentFile = parse<unknown[]>(file.data["m135:recent"], []);
    localStorage.setItem("m135:recent", JSON.stringify(recentHere.length >= recentFile.length ? recentHere : recentFile));

    for (const [k, v] of Object.entries(file.data)) {
        if (k.startsWith(INK_PREFIX) && !(k in here)) localStorage.setItem(k, v);
    }
    const index = [...parse<string[]>(file.data[INK_INDEX], []).filter((k) => !(INK_PREFIX + k in here)), ...parse<string[]>(here[INK_INDEX], [])];
    const unique = [...new Set(index)];
    while (unique.length > INK_LIMIT) localStorage.removeItem(INK_PREFIX + unique.shift());
    localStorage.setItem(INK_INDEX, JSON.stringify(unique));

    for (const [k, v] of Object.entries(file.data)) {
        if (!k.startsWith(INK_PREFIX) && !(k in here) && !(k in { "m135:results": 1, "m135:recent": 1, [INK_INDEX]: 1 })) localStorage.setItem(k, v);
    }
}
