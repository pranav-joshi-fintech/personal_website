import type { FinalQ } from "../topics";
import a from "./a-logic-ind";
import b from "./b-div-prime";
import c from "./c-lde-cong";
import d from "./d-cx-poly";

// Written proof questions in the style of MATH 135 midterms and finals. Original
// questions, not copied from past tests. ids are by position: add new questions in
// a new file appended last, so existing ids (and saved progress) don't shift.
export const FINALS: FinalQ[] = [...a, ...b, ...c, ...d].map(([topic, marks, prompt, hint, solution, pitfalls], i) => ({
    id: `P${String(i + 1).padStart(3, "0")}`,
    topic,
    marks,
    prompt,
    hint,
    solution,
    pitfalls,
}));
