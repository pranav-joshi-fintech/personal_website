export const TOPICS = {
    abs: "Absolute values & inequalities",
    seq: "Sequences & series",
    lim: "Limits",
    cont: "Continuity & IVT",
    deriv: "Derivatives",
    approx: "Linear approximation & Newton's method",
    mvt: "Mean Value Theorem",
    lhop: "L'Hôpital's rule",
    apps: "Extrema & curve sketching",
} as const;

export type Topic = keyof typeof TOPICS;

export type MCQ = {
    id: string;
    topic: Topic;
    marks: number; // marks = target minutes for a strong student
    prompt: string; // text with $inline$ / $$display$$ math
    choices: string[]; // each choice is pure TeX
    answer: number;
    explanation: string;
};

export type FinalQ = {
    id: string;
    topic: Topic;
    marks: number; // marks = target minutes for a strong student
    prompt: string;
    answer: string; // short final answer
    solution: string; // full worked solution
    skills?: number[]; // self-check items used (hard exam set only), see skills.ts
};
