export const TOPICS = {
    logic: "Logic, sets & proof methods",
    ind: "Induction",
    div: "Divisibility & GCD",
    prime: "Primes & factorization",
    lde: "Linear Diophantine equations",
    cong: "Congruences & CRT",
    rsa: "RSA",
    cx: "Complex numbers",
    poly: "Polynomials",
} as const;

export type Topic = keyof typeof TOPICS;

export type MCQ = {
    id: string;
    topic: Topic;
    marks: number; // marks = target minutes for a strong student
    prompt: string; // text with $inline$ / $$display$$ math
    choices: string[]; // text with $inline$ math
    answer: number;
    explanation: string;
};

export type FinalQ = {
    id: string;
    topic: Topic;
    marks: number; // marks = target minutes for a strong student
    prompt: string;
    hint: string; // the key idea / which theorem to reach for, without the proof
    solution: string; // a full proof written the way it should be on a test
    pitfalls: string; // what markers take marks off for
};
