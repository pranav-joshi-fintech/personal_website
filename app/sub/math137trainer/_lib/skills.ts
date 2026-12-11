import type { Topic } from "./topics";

// The 60 items on the MATH 137 self-check sheet (definitions, theorems, methods).
// Hard exam-set questions are tagged with the item numbers they use.
export const SKILLS: Record<number, string> = {
    1: "Triangle Inequality I and II",
    2: "Definition of lim aₙ = L (ε–N)",
    3: "Definition of lim aₙ = ∞",
    4: "Arithmetic Rules for Limits (sequences)",
    5: "Squeeze Theorem for sequences",
    6: "Upper bound, lub, glb",
    7: "Monotonic sequences",
    8: "Monotone Convergence Theorem (MCT)",
    9: "Principle of Mathematical Induction (POMI)",
    10: "Limit of a recursive sequence",
    11: "Definition of lim f(x) = L (ε–δ)",
    12: "Sequential Characterization of Limits",
    13: "Arithmetic Rules for Function Limits",
    14: "Limit of a Rational Function",
    15: "Squeeze Theorem for functions",
    16: "One-sided limits",
    17: "Limits through one-sided limits",
    18: "Fundamental Trigonometric Limit (FTL)",
    19: "Limits at ±∞; horizontal asymptotes",
    20: "Rational Function Limits at Infinity",
    21: "Fundamental Logarithmic Limit (FLL)",
    22: "Infinite limits; vertical asymptotes",
    23: "Definition of continuity",
    24: "Continuity of compositions",
    25: "Continuity on (a, b) and [a, b]",
    26: "Types of discontinuities",
    27: "Intermediate Value Theorem (IVT)",
    28: "Bisection Method",
    29: "Definition of f′(a); tangent line",
    30: "Differentiability Implies Continuity",
    31: "Derivatives of common functions",
    32: "Product, Quotient and Chain Rules",
    33: "Linear approximation Lₐ(x)",
    34: "Error bound for Lₐ(x)",
    35: "Newton's Method",
    36: "Inverse Function Theorem (IFT)",
    37: "Derivatives of arcsin, arccos, arctan",
    38: "Implicit differentiation",
    39: "Logarithmic differentiation",
    40: "Related rates",
    41: "Global and local max/min",
    42: "Extreme Value Theorem (EVT)",
    43: "Fermat's Theorem",
    44: "Critical points",
    45: "Closed Interval Method",
    46: "Rolle's Theorem",
    47: "Mean Value Theorem (MVT)",
    48: "Antiderivatives",
    49: "Constant Function Theorem (CFT)",
    50: "Antiderivative Theorem",
    51: "Increasing/Decreasing Function Theorem",
    52: "Bounded Derivative Theorem (BDT)",
    53: "Concavity and f″",
    54: "Points of inflection (POI)",
    55: "First Derivative Test (FDT)",
    56: "Second Derivative Test (SDT)",
    57: "Indeterminate forms",
    58: "L'Hôpital's Rule",
    59: "Curve sketching",
    60: "Optimization",
};

export const CHAPTERS: Record<string, string> = {
    "1": "Ch 1 · Absolute values & sequences",
    "2": "Ch 2 · Function limits & continuity",
    "3": "Ch 3 · Derivatives",
    "4": "Ch 4 · Applications of the derivative",
};

export const skillChapter = (n: number) => (n <= 10 ? "1" : n <= 28 ? "2" : n <= 39 ? "3" : "4");

const TOPIC_CHAPTER: Record<Topic, string> = {
    abs: "1", seq: "1", lim: "2", cont: "2", deriv: "3", approx: "3", mvt: "4", lhop: "4", apps: "4",
};

/** Chapters a question belongs to: from its skill tags, else from its topic. */
export function chaptersOf(q: { topic: Topic; skills?: number[] }): string[] {
    if (q.skills?.length) return [...new Set(q.skills.map(skillChapter))];
    return [TOPIC_CHAPTER[q.topic]];
}
