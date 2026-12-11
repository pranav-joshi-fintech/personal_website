import a from "./concepts-a";
import b from "./concepts-b";
import { generated } from "./generated";
import { toDraft, type Question } from "./types";

// 400 questions: hand-written concepts first, then template-generated numeric ones.
// Choices are shuffled with a fixed seed so each question's answer letter is stable.
// ids are by position: append new questions at the end.

function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
}

let cache: Question[] | null = null;

export function getQuestions(): Question[] {
    if (cache) return cache;
    const rand = mulberry32(101);
    const drafts = [...a.map(toDraft), ...b.map(toDraft), ...generated()].slice(0, 400);
    cache = drafts.map((d, i) => {
        const opts: [string, string][] = [[d.correct, ""], ...d.wrong];
        for (let j = opts.length - 1; j > 0; j--) {
            const k = Math.floor(rand() * (j + 1));
            [opts[j], opts[k]] = [opts[k], opts[j]];
        }
        return {
            id: `Q${String(i + 1).padStart(3, "0")}`,
            topic: d.topic,
            prompt: d.prompt,
            choices: opts.map((o) => o[0]),
            answer: opts.findIndex((o) => o[0] === d.correct),
            why: opts.map((o) => o[1]),
            explanation: d.explanation,
        };
    });
    return cache;
}
