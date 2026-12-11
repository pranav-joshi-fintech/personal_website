import type { FinalQ } from "../topics";
import a from "./a-abs-seq";
import b from "./b-lim-cont";
import c from "./c-deriv-approx";
import d from "./d-mvt-lhop";
import e from "./e-apps";
import exam from "./f-exam";

// Written-answer questions in the style of a MATH 137 final. Original questions,
// not copied from past exams. ids are by position: add new questions in a new
// file appended last, so existing ids (and saved progress) don't shift.
export const FINALS: FinalQ[] = [...a, ...b, ...c, ...d, ...e].map(([topic, marks, prompt, answer, solution], i) => ({
    id: `F${String(i + 1).padStart(3, "0")}`,
    topic,
    marks,
    prompt,
    answer,
    solution,
}));

// Hard exam set, appended after the originals so their ids don't shift.
FINALS.push(
    ...exam.map(([topic, marks, skills, prompt, answer, solution], i) => ({
        id: `F${String(FINALS.length + i + 1).padStart(3, "0")}`,
        topic,
        marks,
        prompt,
        answer,
        solution,
        skills,
    })),
);
