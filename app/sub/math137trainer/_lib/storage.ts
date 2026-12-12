// localStorage writes that survive a full quota. Pencil ink is by far the biggest
// thing stored, so when a write fails we drop the oldest saved ink and retry.
// Never throws: a failed save must not break grading or drawing.

const INK_PREFIX = "m137:ink:";
const INK_INDEX = "m137:ink-index";

export function safeSet(key: string, value: string, keepInk?: string): boolean {
    for (;;) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch {
            if (!dropOldestInk(keepInk)) return false;
        }
    }
}

function dropOldestInk(keep?: string): boolean {
    try {
        const index: string[] = JSON.parse(localStorage.getItem(INK_INDEX) || "[]");
        const i = index.findIndex((k) => k !== keep);
        if (i === -1) return false;
        localStorage.removeItem(INK_PREFIX + index[i]);
        index.splice(i, 1);
        localStorage.setItem(INK_INDEX, JSON.stringify(index)); // smaller than before, so it fits
        return true;
    } catch {
        return false;
    }
}
