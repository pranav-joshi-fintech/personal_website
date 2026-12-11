import type { Topic } from "../topics";

/** [topic, marks (= target minutes), prompt, key idea, full proof, marker's notes] */
export type Row = [Topic, number, string, string, string, string];
