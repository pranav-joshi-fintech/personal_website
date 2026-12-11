import type { Topic } from "../topics";

/** [topic, marks (= target minutes), prompt, final answer, worked solution] */
export type Row = [Topic, number, string, string, string];
