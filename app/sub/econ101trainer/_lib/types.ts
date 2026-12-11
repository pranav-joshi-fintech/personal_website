export const TOPICS = {
    basics: "Scarcity, PPF & comparative advantage",
    sd: "Demand & supply",
    elast: "Elasticity",
    eff: "Surplus & efficiency",
    gov: "Price controls, taxes & subsidies",
    trade: "International trade",
    util: "Utility & consumer choice",
    cost: "Production & costs",
    pc: "Perfect competition",
    mono: "Monopoly",
    comp: "Monopolistic competition & oligopoly",
} as const;

export type Topic = keyof typeof TOPICS;

/** A question before shuffling: the correct choice plus three [wrong choice, the mistake behind it]. */
export type Draft = {
    topic: Topic;
    prompt: string;
    correct: string;
    wrong: [string, string][];
    explanation: string;
};

export type Question = {
    id: string;
    topic: Topic;
    prompt: string;
    choices: string[];
    answer: number;
    /** why[i]: the pitfall behind choice i (empty for the correct one) */
    why: string[];
    explanation: string;
};

/** Hand-written rows: [topic, prompt, correct, [wrong, pitfall] x3, explanation] */
export type Row = [Topic, string, string, [string, string], [string, string], [string, string], string];

export const toDraft = ([topic, prompt, correct, w1, w2, w3, explanation]: Row): Draft => ({ topic, prompt, correct, wrong: [w1, w2, w3], explanation });
