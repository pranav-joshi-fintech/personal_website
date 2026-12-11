import type { Topic } from "../topics";

const t = String.raw;

/** [topic, marks (= minutes for an A student), self-check items used, prompt, final answer, worked solution] */
export type ExamRow = [Topic, number, number[], string, string, string];

// Hard exam set. Each question mixes several items from the MATH 137 self-check
// sheet (numbers in the third column, see ../skills.ts). Solutions are written
// the way the course expects: name the theorem (IVT, MVT, EVT, CFT, BDT, MCT,
// POMI, FTL, FLL, IFT, FDT, SDT, L'H) and check its hypotheses.
const rows: ExamRow[] = [
    // ================= Chapter 1 =================
    ["abs", 4, [1], t`(a) Prove that $|a - c| \le |a - b| + |b - c|$ for all real $a, b, c$.
(b) Suppose $|x - 2| < \delta$ and $|y - 5| < \delta$. Prove that $|x - y| > 3 - 2\delta$.`,
        t`(b) Write $3 = (5 - y) + (y - x) + (x - 2)$ and apply the triangle inequality.`,
        t`(a) $a - c = (a - b) + (b - c)$, so by the Triangle Inequality $|a - c| \le |a - b| + |b - c|$.
(b) $3 = |5 - 2| = |(5 - y) + (y - x) + (x - 2)| \le |5 - y| + |y - x| + |x - 2| < \delta + |x - y| + \delta$.
Hence $|x - y| > 3 - 2\delta$. $\blacksquare$`],
    ["abs", 4, [1, 6], t`Let $S = \{\, |x| - |x - 1| : x \in \mathbb{R} \,\}$. Find $\sup S$ and $\inf S$ and prove your answers. Are they attained?`,
        t`$\sup S = \max S = 1$, $\inf S = \min S = -1$.`,
        t`By the Triangle Inequality II, $\big||x| - |x - 1|\big| \le |x - (x - 1)| = 1$, so $-1 \le s \le 1$ for every $s \in S$: $1$ is an upper bound and $-1$ is a lower bound.
$x = 1$ gives $1 - 0 = 1 \in S$ and $x = 0$ gives $0 - 1 = -1 \in S$.
An upper bound that belongs to $S$ is the least upper bound, so $\sup S = 1$ (attained); likewise $\inf S = -1$ (attained).`],
    ["seq", 6, [2], t`Using only the $\varepsilon$–$N$ definition, prove $\displaystyle\lim_{n\to\infty} \frac{n^2 + 3n}{2n^2 - 5} = \frac{1}{2}$.`,
        t`For $n \ge 5$, $\left|a_n - \tfrac{1}{2}\right| \le \tfrac{7}{2n}$; take $N > \max\{5, \tfrac{7}{2\varepsilon}\}$.`,
        t`$\left|\frac{n^2 + 3n}{2n^2 - 5} - \frac{1}{2}\right| = \frac{|2n^2 + 6n - 2n^2 + 5|}{2(2n^2 - 5)} = \frac{6n + 5}{2(2n^2 - 5)}$ for $n \ge 2$.
For $n \ge 5$: $2n^2 - 5 \ge n^2$ (since $n^2 \ge 5$) and $6n + 5 \le 7n$ (since $n \ge 5$). So $\left|a_n - \frac{1}{2}\right| \le \frac{7n}{2n^2} = \frac{7}{2n}$.
Let $\varepsilon > 0$ and choose $N \in \mathbb{N}$ with $N > \max\{5, \frac{7}{2\varepsilon}\}$. If $n \ge N$ then $\left|a_n - \frac{1}{2}\right| \le \frac{7}{2n} \le \frac{7}{2N} < \varepsilon$. $\blacksquare$`],
    ["seq", 5, [3], t`(a) Using the definition, prove $\displaystyle\lim_{n\to\infty} \frac{n^2 - 10n}{n + 1} = \infty$.
(b) Using the definition, prove that $b_n = n\big(1 + (-1)^n\big)$ does not diverge to $\infty$, even though it is unbounded.`,
        t`(a) For $n \ge 20$, $a_n \ge \tfrac{n}{4}$; take $N > \max\{20, 4M\}$. (b) $M = 1$ fails: odd $n$ give $b_n = 0$.`,
        t`(a) For $n \ge 20$: $n - 10 \ge \frac{n}{2}$ and $n + 1 \le 2n$, so $a_n = \frac{n(n - 10)}{n + 1} \ge \frac{n \cdot n/2}{2n} = \frac{n}{4}$.
Let $M > 0$; choose $N > \max\{20, 4M\}$. For $n \ge N$, $a_n \ge \frac{n}{4} \ge \frac{N}{4} > M$. $\blacksquare$
(b) $b_n \to \infty$ would mean: for every $M > 0$ there is $N$ with $b_n > M$ for all $n \ge N$. Take $M = 1$. For any $N$, pick an odd $n \ge N$; then $b_n = 0 < 1$. So no $N$ works and $b_n \not\to \infty$ (it is unbounded since $b_{2k} = 4k$).`],
    ["seq", 6, [2], t`Suppose $a_n \to L$ where $L > 0$.
(a) Prove from the definition that there is $N$ such that $a_n > \frac{L}{2}$ for all $n \ge N$.
(b) Prove from the definition that $\sqrt{a_n} \to \sqrt{L}$.`,
        t`(a) Use $\varepsilon = L/2$. (b) $|\sqrt{a_n} - \sqrt{L}| \le |a_n - L|/\sqrt{L}$.`,
        t`(a) Take $\varepsilon = \frac{L}{2} > 0$: there is $N_1$ with $|a_n - L| < \frac{L}{2}$ for $n \ge N_1$, so $a_n > L - \frac{L}{2} = \frac{L}{2}$.
(b) For $n \ge N_1$, $a_n > 0$, so $\sqrt{a_n}$ is defined and
$|\sqrt{a_n} - \sqrt{L}| = \frac{|a_n - L|}{\sqrt{a_n} + \sqrt{L}} \le \frac{|a_n - L|}{\sqrt{L}}$.
Let $\varepsilon > 0$. Since $a_n \to L$, there is $N_2$ with $|a_n - L| < \varepsilon\sqrt{L}$ for $n \ge N_2$. With $N = \max\{N_1, N_2\}$, $n \ge N$ gives $|\sqrt{a_n} - \sqrt{L}| < \varepsilon$. $\blacksquare$`],
    ["seq", 5, [4, 2], t`Prove or give a counterexample.
(a) If $a_n b_n \to 0$ then $a_n \to 0$ or $b_n \to 0$.
(b) If $a_n \to L$ and $(b_n)$ diverges, then $(a_n + b_n)$ diverges.
(c) If $(a_n + b_n)$ and $(a_n - b_n)$ both converge, then $(a_n)$ converges.`,
        t`(a) False. (b) True. (c) True.`,
        t`(a) False: $a_n = 1, 0, 1, 0, \dots$ and $b_n = 0, 1, 0, 1, \dots$ give $a_n b_n = 0$ for all $n$, but neither converges.
(b) True. Suppose $a_n + b_n \to M$. Then $b_n = (a_n + b_n) - a_n \to M - L$ by the Arithmetic Rules for Limits, contradicting that $(b_n)$ diverges.
(c) True. $a_n = \frac{1}{2}\big[(a_n + b_n) + (a_n - b_n)\big]$ is a constant multiple of a sum of convergent sequences, so it converges by the Arithmetic Rules.`],
    ["seq", 5, [5, 4], t`Evaluate, with full justification:
(a) $\displaystyle\lim_{n\to\infty} \frac{n!}{n^n}$  (b) $\displaystyle\lim_{n\to\infty} \left(2^n + 3^n + 5^n\right)^{1/n}$
You may use $\lim_{n\to\infty} c^{1/n} = 1$ for $c > 0$.`,
        t`(a) $0$  (b) $5$`,
        t`(a) $0 < \frac{n!}{n^n} = \frac{1}{n}\cdot\frac{2}{n}\cdots\frac{n}{n} \le \frac{1}{n}$ since every factor after the first is $\le 1$. As $\frac{1}{n} \to 0$, the Squeeze Theorem gives the limit $0$.
(b) $5^n \le 2^n + 3^n + 5^n \le 3\cdot 5^n$, and $x \mapsto x^{1/n}$ is increasing on $[0, \infty)$, so $5 \le (2^n + 3^n + 5^n)^{1/n} \le 3^{1/n}\cdot 5$.
$3^{1/n}\cdot 5 \to 1\cdot 5 = 5$ (Arithmetic Rules), so by the Squeeze Theorem the limit is $5$.`],
    ["seq", 7, [6], t`Let $A, B \subseteq \mathbb{R}$ be non-empty and bounded above, and $A + B = \{a + b : a \in A, b \in B\}$.
(a) Prove that $\sup(A + B) = \sup A + \sup B$.
(b) Hence find $\sup\left\{\frac{1}{n} - \frac{1}{m} : m, n \in \mathbb{N}\right\}$ and decide whether it is attained.`,
        t`(b) $1$, not attained.`,
        t`(a) Let $\alpha = \sup A$, $\beta = \sup B$. For $a \in A$, $b \in B$: $a + b \le \alpha + \beta$, so $\alpha + \beta$ is an upper bound of $A + B$.
Let $\varepsilon > 0$. $\alpha - \frac{\varepsilon}{2}$ is not an upper bound of $A$, so there is $a \in A$ with $a > \alpha - \frac{\varepsilon}{2}$; similarly $b \in B$ with $b > \beta - \frac{\varepsilon}{2}$. Then $a + b > \alpha + \beta - \varepsilon$, so no number smaller than $\alpha + \beta$ is an upper bound. Hence $\sup(A + B) = \alpha + \beta$. $\blacksquare$
(b) The set is $A + B$ with $A = \{\frac{1}{n}\}$, $B = \{-\frac{1}{m}\}$. $\sup A = 1$ (attained at $n = 1$). $\sup B = 0$: $0$ is an upper bound, and for $\varepsilon > 0$ pick $m > \frac{1}{\varepsilon}$, so $-\frac{1}{m} > -\varepsilon$. So the sup is $1 + 0 = 1$.
It is not attained: $\frac{1}{n} - \frac{1}{m} = 1$ would need $\frac{1}{n} = 1 + \frac{1}{m} > 1$.`],
    ["seq", 8, [7, 8, 9, 10], t`Let $c \ge 0$, $a_1 = c$ and $a_{n+1} = \sqrt{2a_n + 3}$. Prove that $(a_n)$ converges for every $c \ge 0$, and find its limit.`,
        t`$a_n \to 3$ for every $c \ge 0$.`,
        t`Key identity: $a_{n+1}^2 - a_n^2 = 2a_n + 3 - a_n^2 = (3 - a_n)(1 + a_n)$.
Case $0 \le c < 3$. Claim (POMI): $0 \le a_n < 3$. True for $n = 1$. If $0 \le a_k < 3$ then $a_{k+1} = \sqrt{2a_k + 3} \in [\sqrt{3}, 3)$. So the claim holds for all $n$.
Then $a_{n+1}^2 - a_n^2 = (3 - a_n)(1 + a_n) > 0$, and both terms are non-negative, so $a_{n+1} > a_n$: the sequence is increasing and bounded above by $3$. By the MCT it converges, say to $L$, with $c \le L \le 3$.
Case $c > 3$: the same induction gives $a_n > 3$, and then $(3 - a_n)(1 + a_n) < 0$ gives $a_{n+1} < a_n$: decreasing and bounded below by $3$, so it converges by the MCT. Case $c = 3$: constant.
Limit: $a_{n+1} \to L$ as well, and $\sqrt{2a_n + 3} \to \sqrt{2L + 3}$ (continuity of the square root). So $L = \sqrt{2L + 3}$, $L^2 - 2L - 3 = 0$, $(L - 3)(L + 1) = 0$. Since $a_n \ge 0$, $L \ge 0$, so $L = 3$.`],
    ["seq", 8, [7, 8, 9, 10], t`Let $a_{n+1} = a_n(2 - a_n)$.
(a) If $a_1 = \frac{1}{2}$, prove that $(a_n)$ converges and find the limit.
(b) If $a_1 = 3$, prove that $(a_n)$ diverges.`,
        t`(a) $1$  (b) $a_n \le -3$ for $n \ge 2$, but any limit would be $0$ or $1$.`,
        t`Note $a_{n+1} = 1 - (1 - a_n)^2$, and any limit $L$ satisfies $L = L(2 - L)$, i.e. $L \in \{0, 1\}$ (taking limits of both sides with the Arithmetic Rules).
(a) Claim (POMI): $\frac{1}{2} \le a_n < 1$. True for $n = 1$. If true for $a_k$, then $0 < 1 - a_k \le \frac{1}{2}$, so $0 < (1 - a_k)^2 \le \frac{1}{4}$ and $a_{k+1} \in [\frac{3}{4}, 1)$.
Monotone: $a_{n+1} - a_n = a_n(1 - a_n) > 0$. Increasing and bounded above by $1$, so by the MCT $a_n \to L$. Since $a_n \ge \frac{1}{2}$, $L \ge \frac{1}{2}$, which rules out $0$: $L = 1$.
(b) $a_2 = 3(2 - 3) = -3$. Claim: $a_n \le -3$ for $n \ge 2$. If $a_k \le -3$ then $2 - a_k \ge 5$ and $a_{k+1} = a_k(2 - a_k) \le 5a_k \le -15 \le -3$.
If $a_n \to L$, then $L \le -3$ (limits preserve $\le$), but $L$ must be $0$ or $1$. Contradiction, so $(a_n)$ diverges.`],
    ["seq", 7, [9, 3, 10], t`Let $a_1 = 2$ and $a_{n+1} = a_n + \dfrac{1}{a_n}$.
(a) Prove that $a_n^2 \ge 2n + 2$ for all $n \in \mathbb{N}$.
(b) Prove from the definition that $a_n \to \infty$.
(c) A student writes "let $L = \lim a_n$; then $L = L + \frac{1}{L}$, which has no solution, so the limit is $\infty$." What is wrong with this as a proof?`,
        t`(a) POMI using $a_{n+1}^2 = a_n^2 + 2 + a_n^{-2}$. (b) $N > M^2/2$. (c) It assumes the limit exists.`,
        t`First, $a_n > 0$ for all $n$ (POMI: $a_1 = 2 > 0$, and $a_k > 0 \Rightarrow a_k + \frac{1}{a_k} > 0$).
(a) POMI. $n = 1$: $a_1^2 = 4 \ge 4$. If $a_k^2 \ge 2k + 2$ then $a_{k+1}^2 = a_k^2 + 2 + \frac{1}{a_k^2} > a_k^2 + 2 \ge 2(k + 1) + 2$. $\blacksquare$
(b) Let $M > 0$ and choose $N > \frac{M^2}{2}$. For $n \ge N$: $a_n \ge \sqrt{2n + 2} > \sqrt{2N} > M$. $\blacksquare$
(c) The equation $L = L + \frac{1}{L}$ only describes a finite limit if one exists. Having no solution proves the sequence does not converge; it does not show $a_n \to \infty$ (a divergent sequence might oscillate). One needs monotonicity and unboundedness, or a direct argument like (b).`],
    ["seq", 6, [9, 5], t`(a) Prove Bernoulli's inequality: $(1 + x)^n \ge 1 + nx$ for all $n \in \mathbb{N}$ and all $x \ge -1$.
(b) Hence evaluate $\displaystyle\lim_{n\to\infty}\left(1 - \frac{1}{n^2}\right)^n$.`,
        t`(b) $1$`,
        t`(a) POMI on $n$, with $x \ge -1$ fixed. $n = 1$: equality. Suppose $(1 + x)^k \ge 1 + kx$. Since $1 + x \ge 0$,
$(1 + x)^{k+1} = (1 + x)^k(1 + x) \ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2 \ge 1 + (k + 1)x$. $\blacksquare$
(b) With $x = -\frac{1}{n^2} \ge -1$: $1 - \frac{1}{n} \le \left(1 - \frac{1}{n^2}\right)^n \le 1$. Both bounds tend to $1$, so by the Squeeze Theorem the limit is $1$.`],
    ["seq", 5, [2, 1], t`(a) Prove from the definition that if $a_n \to L$ then $|a_n| \to |L|$.
(b) Is the converse true? Determine exactly for which $L$ it holds, with proof.`,
        t`(b) Only for $L = 0$.`,
        t`(a) By the Triangle Inequality II, $\big||a_n| - |L|\big| \le |a_n - L|$. Given $\varepsilon > 0$, take $N$ with $|a_n - L| < \varepsilon$ for $n \ge N$; then $\big||a_n| - |L|\big| < \varepsilon$. $\blacksquare$
(b) If $L = 0$: $|a_n - 0| = \big||a_n| - 0\big|$, so $|a_n| \to 0 \Rightarrow a_n \to 0$.
If $L \ne 0$ it fails: $a_n = (-1)^n|L|$ has $|a_n| \to |L|$ but $(a_n)$ diverges (its terms alternate between $|L|$ and $-|L|$, which are $2|L| > 0$ apart).`],
    ["seq", 5, [3, 7, 8, 6], t`(a) Prove that if $(a_n)$ is non-decreasing and not bounded above, then $a_n \to \infty$.
(b) Deduce that every non-decreasing sequence either converges or diverges to $\infty$.
(c) Give a sequence that is unbounded above but does not diverge to $\infty$, and justify.`,
        t`(c) e.g. $a_n = n$ for even $n$, $0$ for odd $n$.`,
        t`(a) Let $M > 0$. Since $(a_n)$ is not bounded above, $M$ is not an upper bound: there is $N$ with $a_N > M$. For $n \ge N$, monotonicity gives $a_n \ge a_N > M$. So $a_n \to \infty$. $\blacksquare$
(b) If it is bounded above, the MCT says it converges (to its lub). Otherwise (a) applies.
(c) $a_n = n$ ($n$ even), $a_n = 0$ ($n$ odd) is unbounded, but with $M = 1$, every $N$ has an odd $n \ge N$ with $a_n = 0 < M$.`],
    ["seq", 5, [5, 2], t`(a) Prove the Squeeze Theorem for sequences from the $\varepsilon$–$N$ definition.
(b) For a fixed real $x$, find $\displaystyle\lim_{n\to\infty} \frac{\lfloor nx \rfloor}{n}$.`,
        t`(b) $x$`,
        t`(a) Suppose $a_n \le b_n \le c_n$ for $n \ge N_0$ and $a_n, c_n \to L$. Let $\varepsilon > 0$. Choose $N_1, N_2$ with $|a_n - L| < \varepsilon$ for $n \ge N_1$ and $|c_n - L| < \varepsilon$ for $n \ge N_2$. For $n \ge N = \max\{N_0, N_1, N_2\}$:
$L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon$, so $|b_n - L| < \varepsilon$. $\blacksquare$
(b) $nx - 1 < \lfloor nx \rfloor \le nx$, so $x - \frac{1}{n} < \frac{\lfloor nx \rfloor}{n} \le x$. Squeeze: the limit is $x$.`],
    ["seq", 5, [4, 5], t`(a) Evaluate $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2 + 3n} - n\right)$, citing the limit rule used at each step.
(b) Evaluate $\displaystyle\lim_{n\to\infty} \frac{2n^3 - n\cos n}{n^3 + 1}$.
(c) Find the error: "$\lim (1 + \frac{1}{n})^n = (\lim (1 + \frac{1}{n}))^n = 1^n = 1$."`,
        t`(a) $\tfrac{3}{2}$  (b) $2$  (c) The power rule needs a fixed exponent.`,
        t`(a) $\sqrt{n^2 + 3n} - n = \frac{3n}{\sqrt{n^2 + 3n} + n} = \frac{3}{\sqrt{1 + 3/n} + 1}$. Since $\frac{3}{n} \to 0$, $1 + \frac{3}{n} \to 1$ (sum rule), $\sqrt{1 + 3/n} \to 1$ (root rule), the denominator $\to 2 \ne 0$, and the quotient rule gives $\frac{3}{2}$.
(b) Divide by $n^3$: $\frac{2 - \cos n / n^2}{1 + 1/n^3}$. Since $\left|\frac{\cos n}{n^2}\right| \le \frac{1}{n^2} \to 0$, Squeeze gives $\frac{\cos n}{n^2} \to 0$. The quotient rule gives $\frac{2 - 0}{1 + 0} = 2$.
(c) The rule $\lim a_n^k = (\lim a_n)^k$ is for a fixed power $k$. Here the exponent $n$ changes with $n$, so the rule does not apply (the true limit is $e$).`],

    // ================= Chapter 2 =================
    ["lim", 6, [11, 1], t`Using the $\varepsilon$–$\delta$ definition, prove $\displaystyle\lim_{x\to 2} \frac{x^2 + 1}{x + 1} = \frac{5}{3}$.`,
        t`For $|x - 2| < 1$ the difference is $< \tfrac{5}{3}|x - 2|$; take $\delta = \min\{1, \tfrac{3\varepsilon}{5}\}$.`,
        t`$\frac{x^2 + 1}{x + 1} - \frac{5}{3} = \frac{3x^2 + 3 - 5x - 5}{3(x + 1)} = \frac{(3x + 1)(x - 2)}{3(x + 1)}$.
If $|x - 2| < 1$ then $1 < x < 3$, so $|3x + 1| < 10$ and $|x + 1| > 2$. Then $\left|\frac{x^2 + 1}{x + 1} - \frac{5}{3}\right| < \frac{10}{6}|x - 2| = \frac{5}{3}|x - 2|$.
Let $\varepsilon > 0$ and $\delta = \min\{1, \frac{3\varepsilon}{5}\}$. If $0 < |x - 2| < \delta$ then the difference is $< \frac{5}{3}\cdot\frac{3\varepsilon}{5} = \varepsilon$. $\blacksquare$`],
    ["lim", 5, [11, 16, 17], t`(a) Write the negation of "$\lim_{x\to a} f(x) = L$" in $\varepsilon$–$\delta$ form.
(b) Using (a), prove that $\lim_{x\to 1} \lfloor x \rfloor \ne 1$.
(c) Decide whether $\lim_{x\to 1}\lfloor x \rfloor$ exists.`,
        t`(b) $\varepsilon = \tfrac{1}{2}$. (c) No: left limit $0$, right limit $1$.`,
        t`(a) There exists $\varepsilon > 0$ such that for every $\delta > 0$ there is an $x$ with $0 < |x - a| < \delta$ and $|f(x) - L| \ge \varepsilon$.
(b) Take $\varepsilon = \frac{1}{2}$. Given $\delta > 0$, let $x = 1 - \frac{1}{2}\min\{\delta, 1\}$. Then $0 < |x - 1| < \delta$ and $x \in [\frac{1}{2}, 1)$, so $\lfloor x \rfloor = 0$ and $|0 - 1| = 1 \ge \varepsilon$.
(c) $\lim_{x\to 1^-}\lfloor x \rfloor = 0$ and $\lim_{x\to 1^+}\lfloor x \rfloor = 1$. The one-sided limits differ, so the limit does not exist.`],
    ["lim", 7, [12, 26, 15], t`(a) Use the Sequential Characterization of Limits to prove that $\lim_{x\to 0}\sin(1/x)$ does not exist.
(b) Let $g(x) = x\sin(1/x)$ for $x \ne 0$, $g(0) = 1$, and $h(x) = \sin(1/x)$ for $x \ne 0$, $h(0) = 0$. Classify the discontinuity of each at $0$.`,
        t`(b) $g$: removable; $h$: oscillatory.`,
        t`(a) $x_n = \frac{1}{n\pi} \to 0$ ($x_n \ne 0$) gives $\sin(1/x_n) = 0 \to 0$. $y_n = \frac{1}{\pi/2 + 2n\pi} \to 0$ gives $\sin(1/y_n) = 1 \to 1$. Two sequences give different limits, so by the Sequential Characterization the limit does not exist.
(b) $|x\sin(1/x)| \le |x| \to 0$, so by the Squeeze Theorem $\lim_{x\to 0} g(x) = 0$. The limit exists but $\ne g(0) = 1$: removable discontinuity.
For $h$, by (a) neither one-sided limit exists (the sequences above can be taken positive, or negative), and $h$ is bounded: oscillatory discontinuity.`],
    ["lim", 7, [12, 23, 15], t`Let $f(x) = x$ if $x \in \mathbb{Q}$ and $f(x) = 0$ if $x \notin \mathbb{Q}$. Prove that $f$ is continuous at $0$ and at no other point. (You may use that every interval contains rationals and irrationals.)`,
        t`Squeeze at $0$; two sequences at $a \ne 0$.`,
        t`At $0$: $|f(x)| \le |x|$ for all $x$, so by the Squeeze Theorem $\lim_{x\to 0} f(x) = 0 = f(0)$. Continuous.
At $a \ne 0$: choose rationals $x_n \to a$ and irrationals $y_n \to a$ (all $\ne a$). Then $f(x_n) = x_n \to a$ and $f(y_n) = 0 \to 0$. Since $a \ne 0$, the Sequential Characterization shows $\lim_{x\to a} f(x)$ does not exist, so $f$ is not continuous at $a$. $\blacksquare$`],
    ["lim", 6, [13, 14, 19, 20], t`Evaluate without L'Hôpital's Rule:
(a) $\displaystyle\lim_{x\to 2} \frac{x^3 - 8}{x^2 - 3x + 2}$  (b) $\displaystyle\lim_{x\to -\infty}\left(\sqrt{x^2 + 4x} + x\right)$  (c) $\displaystyle\lim_{x\to\infty} \frac{3x^3 - x}{2 - 5x^3 + x^2}$`,
        t`(a) $12$  (b) $-2$  (c) $-\tfrac{3}{5}$`,
        t`(a) Both vanish at $2$: $\frac{(x - 2)(x^2 + 2x + 4)}{(x - 1)(x - 2)} = \frac{x^2 + 2x + 4}{x - 1}$ for $x \ne 2$. This rational function has non-zero denominator at $2$, so the limit is $\frac{12}{1} = 12$.
(b) $\sqrt{x^2 + 4x} + x = \frac{4x}{\sqrt{x^2 + 4x} - x}$. For $x < 0$, $\sqrt{x^2 + 4x} = |x|\sqrt{1 + 4/x} = -x\sqrt{1 + 4/x}$, so the expression is $\frac{4x}{-x(\sqrt{1 + 4/x} + 1)} = \frac{-4}{\sqrt{1 + 4/x} + 1} \to -2$.
(c) Equal degrees: ratio of leading coefficients, $\frac{3}{-5}$.`],
    ["lim", 6, [15, 19, 17], t`Evaluate, with justification:
(a) $\displaystyle\lim_{x\to 0} x\left\lfloor \frac{1}{x} \right\rfloor$  (b) $\displaystyle\lim_{x\to\infty} \frac{2x - \sin x}{3x + \cos x}$`,
        t`(a) $1$  (b) $\tfrac{2}{3}$`,
        t`(a) $\frac{1}{x} - 1 < \lfloor \frac{1}{x} \rfloor \le \frac{1}{x}$.
For $x > 0$, multiply by $x$: $1 - x < x\lfloor \frac{1}{x} \rfloor \le 1$, so the right-hand limit is $1$ (Squeeze).
For $x < 0$ the inequalities flip: $1 \le x\lfloor \frac{1}{x} \rfloor < 1 - x$, so the left-hand limit is $1$.
Both one-sided limits equal $1$, so the limit is $1$.
(b) For $x > 0$: $\frac{2 - \frac{\sin x}{x}}{3 + \frac{\cos x}{x}}$. $\left|\frac{\sin x}{x}\right|, \left|\frac{\cos x}{x}\right| \le \frac{1}{x} \to 0$, so both tend to $0$ (Squeeze). Limit $\frac{2}{3}$.`],
    ["cont", 6, [16, 17, 26], t`Let $g(x) = \lfloor x \rfloor + \lfloor -x \rfloor$ and $h(x) = \lfloor x \rfloor \cdot \lfloor -x \rfloor$.
(a) For which $c$ does $\lim_{x\to c} g(x)$ exist? Classify every discontinuity of $g$.
(b) At which integers is $h$ continuous?`,
        t`(a) Every $c$ (limit $-1$); removable at each integer. (b) Only at $0$.`,
        t`(a) If $x \notin \mathbb{Z}$, $\lfloor -x \rfloor = -\lfloor x \rfloor - 1$, so $g(x) = -1$; if $x \in \mathbb{Z}$, $g(x) = 0$. Near any $c$, all points other than (possibly) $c$ itself are non-integers in a small punctured neighbourhood, so $\lim_{x\to c} g(x) = -1$ for every $c$.
$g$ is continuous at non-integers; at each integer the limit exists but $\ne g(n) = 0$: removable.
(b) At $x = n \in \mathbb{Z}$: $h(n) = -n^2$. For $x \in (n - 1, n)$: $h(x) = (n - 1)(-n)$, so $\lim_{x\to n^-} h = -n^2 + n$. For $x \in (n, n + 1)$: $h(x) = n(-n - 1)$, so $\lim_{x\to n^+} h = -n^2 - n$.
These agree (and equal $h(n)$) only when $n = 0$. So $h$ is continuous at $0$ and has a jump at every other integer.`],
    ["lim", 5, [18, 19, 13], t`Evaluate without L'Hôpital's Rule:
(a) $\displaystyle\lim_{x\to 0} \frac{1 - \cos 3x}{x\sin 2x}$  (b) $\displaystyle\lim_{x\to\pi} \frac{\sin x}{x - \pi}$  (c) $\displaystyle\lim_{x\to\infty} x\sin\frac{1}{x}$`,
        t`(a) $\tfrac{9}{4}$  (b) $-1$  (c) $1$`,
        t`(a) $1 - \cos 3x = 2\sin^2\frac{3x}{2}$, so the expression is $\frac{2\left(\frac{\sin(3x/2)}{3x/2}\right)^2\cdot\frac{9x^2}{4}}{2x^2\cdot\frac{\sin 2x}{2x}} \to \frac{2\cdot\frac{9}{4}}{2} = \frac{9}{4}$ by the FTL.
(b) Let $u = x - \pi \to 0$. $\sin x = \sin(u + \pi) = -\sin u$, so the limit is $-\lim_{u\to 0}\frac{\sin u}{u} = -1$.
(c) Let $u = \frac{1}{x} \to 0^+$: $\frac{\sin u}{u} \to 1$ (FTL).`],
    ["lim", 7, [19, 22, 16, 26], t`(a) Find all horizontal and vertical asymptotes of $f(x) = \dfrac{\sqrt{9x^2 + x}}{x + 2}$, with the one-sided behaviour at each vertical asymptote.
(b) Let $g(x) = \dfrac{e^{1/x}}{1 + e^{1/x}}$. Find $\lim_{x\to 0^\pm} g(x)$ and $\lim_{x\to\pm\infty} g(x)$, and classify the discontinuity at $0$.`,
        t`(a) HA $y = 3$ (at $+\infty$), $y = -3$ (at $-\infty$); VA $x = -2$ with $f \to +\infty$ from the right, $-\infty$ from the left. (b) $1$, $0$, $\tfrac12$, $\tfrac12$; jump.`,
        t`(a) Domain: $x(9x + 1) \ge 0$, i.e. $x \le -\frac{1}{9}$ or $x \ge 0$, and $x \ne -2$.
$\sqrt{9x^2 + x} = |x|\sqrt{9 + 1/x}$. For $x > 0$: $f = \frac{\sqrt{9 + 1/x}}{1 + 2/x} \to 3$. For $x < 0$: $f = \frac{-\sqrt{9 + 1/x}}{1 + 2/x} \to -3$.
At $x = -2$ the numerator $\to \sqrt{34} > 0$ while $x + 2 \to 0^\pm$: $\lim_{x\to -2^+} f = +\infty$, $\lim_{x\to -2^-} f = -\infty$. No other VA (the denominator vanishes only at $-2$).
(b) $x \to 0^+$: $\frac{1}{x} \to \infty$; write $g = \frac{1}{e^{-1/x} + 1} \to \frac{1}{0 + 1} = 1$. $x \to 0^-$: $e^{1/x} \to 0$, so $g \to 0$.
$x \to \pm\infty$: $\frac{1}{x} \to 0$, $e^{1/x} \to 1$, $g \to \frac{1}{2}$: HA $y = \frac{1}{2}$.
The one-sided limits at $0$ exist and differ: jump discontinuity.`],
    ["lim", 7, [21, 24, 18, 13], t`Using the Fundamental Logarithmic Limit $\lim_{x\to 0}\frac{\ln(1 + x)}{x} = 1$ (no L'Hôpital), evaluate:
(a) $\displaystyle\lim_{x\to 0}\frac{\ln(1 + 3x)}{\sin x}$  (b) $\displaystyle\lim_{x\to\infty}\left(1 + \frac{2}{x}\right)^x$  (c) $\displaystyle\lim_{x\to 0}\frac{e^x - 1}{x}$`,
        t`(a) $3$  (b) $e^2$  (c) $1$`,
        t`(a) $\frac{\ln(1 + 3x)}{\sin x} = 3\cdot\frac{\ln(1 + 3x)}{3x}\cdot\frac{x}{\sin x} \to 3\cdot 1\cdot 1 = 3$ (FLL with $u = 3x$, FTL).
(b) $\left(1 + \frac{2}{x}\right)^x = e^{x\ln(1 + 2/x)}$. With $u = \frac{2}{x} \to 0^+$: $x\ln(1 + \frac{2}{x}) = 2\cdot\frac{\ln(1 + u)}{u} \to 2$. Since $e^t$ is continuous at $2$, by continuity of compositions the limit is $e^2$.
(c) Let $u = e^x - 1$; $u \to 0$ and $u \ne 0$ for $x \ne 0$, with $x = \ln(1 + u)$. So $\frac{e^x - 1}{x} = \frac{u}{\ln(1 + u)} \to \frac{1}{1} = 1$.`],
    ["cont", 6, [23, 25, 24, 18], t`Find all $a, b$ for which $f$ is continuous on $\mathbb{R}$, justifying continuity at every point:
$$f(x) = \begin{cases} \dfrac{\sin(ax)}{x} & x < 0 \\ b & x = 0 \\ \dfrac{\sqrt{1 + x} - 1}{x} & x > 0 \end{cases}$$`,
        t`$a = b = \tfrac{1}{2}$`,
        t`For $x < 0$: $\sin(ax)$ is a composition of continuous functions and $x \ne 0$, so $f$ is continuous (quotient). For $x > 0$: $\sqrt{1 + x}$ is continuous (composition), so again a continuous quotient.
At $0$: $\lim_{x\to 0^+} \frac{\sqrt{1 + x} - 1}{x} = \lim \frac{1}{\sqrt{1 + x} + 1} = \frac{1}{2}$.
$\lim_{x\to 0^-} \frac{\sin(ax)}{x} = a\cdot\frac{\sin(ax)}{ax} \to a$ for $a \ne 0$ (FTL), and $= 0$ if $a = 0$.
Continuity at $0$ needs both one-sided limits equal to $f(0) = b$: $a = \frac{1}{2}$, $b = \frac{1}{2}$.`],
    ["cont", 5, [27, 25], t`(a) Suppose $f$ is continuous on $[a, b]$ and $f(x) \in \mathbb{Q}$ for every $x$. Prove that $f$ is constant.
(b) Suppose $f$ is continuous on $\mathbb{R}$ and $f(x)^2 = 1$ for all $x$. Prove that $f \equiv 1$ or $f \equiv -1$.`,
        t`Both by contradiction with the IVT.`,
        t`(a) Suppose $f(c) \ne f(d)$ for some $c < d$ in $[a, b]$. Between $f(c)$ and $f(d)$ there is an irrational $r$. $f$ is continuous on $[c, d]$, so by the IVT there is $x \in (c, d)$ with $f(x) = r \notin \mathbb{Q}$. Contradiction.
(b) $f(x) \in \{1, -1\}$ for all $x$. If $f(c) = 1$ and $f(d) = -1$, the IVT on the interval between $c$ and $d$ gives $x$ with $f(x) = 0$, but $0^2 \ne 1$. So $f$ takes only one value.`],
    ["cont", 5, [27, 51], t`Prove that $e^x + x^3 = 3$ has exactly one real solution.`,
        t`IVT on $[0, 1]$ for existence; $g' > 0$ for uniqueness.`,
        t`Let $g(x) = e^x + x^3 - 3$, continuous on $\mathbb{R}$.
Existence: $g(0) = -2 < 0$ and $g(1) = e - 2 > 0$. By the IVT there is $c \in (0, 1)$ with $g(c) = 0$.
Uniqueness: $g'(x) = e^x + 3x^2 > 0$ for all $x$, so by the Increasing Function Theorem $g$ is strictly increasing on $\mathbb{R}$ and has at most one zero. $\blacksquare$`],
    ["cont", 6, [27, 46], t`Prove that $\cos x = x^2$ has exactly two real solutions. Use Rolle's Theorem for the uniqueness part.`,
        t`One root in $(0, \tfrac{\pi}{2})$ by IVT, no second positive root by Rolle, symmetric negative root.`,
        t`Let $h(x) = x^2 - \cos x$: continuous, differentiable, even, and $h(0) = -1 \ne 0$.
Existence: $h(0) = -1 < 0$, $h(\frac{\pi}{2}) = \frac{\pi^2}{4} > 0$. By the IVT there is a root in $(0, \frac{\pi}{2})$.
At most one positive root: if $0 < r < s$ were roots, Rolle's Theorem on $[r, s]$ gives $c \in (r, s)$ with $h'(c) = 2c + \sin c = 0$. But for $c > 0$: if $c \ge 1$ then $2c + \sin c \ge 2 - 1 > 0$; if $0 < c < 1$ then $\sin c > 0$. Contradiction.
By evenness the negative roots are the negatives of the positive ones. So exactly two solutions. $\blacksquare$`],
    ["cont", 7, [46, 41], t`(a) Prove that for every constant $c$, $x^4 + 4x + c = 0$ has at most two real roots.
(b) Find exactly the values of $c$ for which it has two real roots.`,
        t`(a) Rolle twice. (b) $c < 3$.`,
        t`Let $f(x) = x^4 + 4x + c$, so $f'(x) = 4x^3 + 4 = 4(x + 1)(x^2 - x + 1)$, which is $0$ only at $x = -1$.
(a) If $f$ had roots $r < s < t$, Rolle's Theorem on $[r, s]$ and $[s, t]$ gives two different zeros of $f'$. Contradiction.
(b) $f' < 0$ on $(-\infty, -1)$ and $f' > 0$ on $(-1, \infty)$, so $f$ is decreasing then increasing and $f(-1) = c - 3$ is the global minimum.
If $c < 3$: $f(-1) < 0$, and $f(x) \to \infty$ as $x \to \pm\infty$, so there are $p < -1 < q$ with $f(p), f(q) > 0$. The IVT gives a root in $(p, -1)$ and in $(-1, q)$: two roots (and no more by (a)).
If $c = 3$: the only root is $x = -1$ ($f > 0$ elsewhere). If $c > 3$: $f > 0$, no roots. So exactly $c < 3$.`],
    ["cont", 6, [27, 51, 22], t`Prove that $\tan x = x$ has exactly one solution in $\left(\pi, \frac{3\pi}{2}\right)$.`,
        t`IVT using $g(\pi) < 0$ and $g \to \infty$ at $\tfrac{3\pi}{2}^-$; $g' = \tan^2 x > 0$.`,
        t`Let $g(x) = \tan x - x$, continuous on $[\pi, \frac{3\pi}{2})$.
$g(\pi) = -\pi < 0$. As $x \to \frac{3\pi}{2}^-$, $\tan x \to +\infty$, so $g(x) \to +\infty$; hence there is $b \in (\pi, \frac{3\pi}{2})$ with $g(b) > 0$. By the IVT on $[\pi, b]$ there is a root in $(\pi, b)$.
$g'(x) = \sec^2 x - 1 = \tan^2 x > 0$ on $(\pi, \frac{3\pi}{2})$ (where $\tan x \ne 0$). By the Increasing Function Theorem $g$ is strictly increasing there, so the root is unique. $\blacksquare$`],
    ["cont", 7, [28, 27, 35], t`Let $f(x) = x^3 + x - 1$.
(a) Show $f$ has a root in $[0, 1]$.
(b) Do three steps of the Bisection Method starting from $[0, 1]$; give the final interval.
(c) How many bisection steps guarantee an interval of length less than $10^{-4}$?
(d) Do one step of Newton's Method from $x_0 = 0.75$.`,
        t`(b) $[0.625, 0.75]$  (c) $14$  (d) $x_1 \approx 0.68605$`,
        t`(a) $f$ is continuous, $f(0) = -1 < 0 < 1 = f(1)$; IVT.
(b) $f(0.5) = -0.375 < 0 \Rightarrow [0.5, 1]$. $f(0.75) = 0.171875 > 0 \Rightarrow [0.5, 0.75]$. $f(0.625) \approx -0.1309 < 0 \Rightarrow [0.625, 0.75]$.
(c) After $n$ steps the length is $2^{-n}$. Need $2^n > 10^4$: $2^{13} = 8192$, $2^{14} = 16384$, so $n = 14$.
(d) $f'(x) = 3x^2 + 1$, $f'(0.75) = 2.6875$. $x_1 = 0.75 - \frac{0.171875}{2.6875} \approx 0.68605$ (the root is $\approx 0.68233$).`],
    ["cont", 6, [27, 25], t`(a) Prove that every continuous $f : [0, 1] \to [0, 1]$ has a fixed point ($f(c) = c$).
(b) Suppose $f$ is continuous on $[0, 2]$ and $f(0) = f(2)$. Prove there is $c \in [0, 1]$ with $f(c) = f(c + 1)$.`,
        t`(a) IVT on $f(x) - x$. (b) IVT on $f(x + 1) - f(x)$.`,
        t`(a) $g(x) = f(x) - x$ is continuous on $[0, 1]$, $g(0) = f(0) \ge 0$, $g(1) = f(1) - 1 \le 0$. If either is $0$ we are done; otherwise $g(0) > 0 > g(1)$ and the IVT gives $c \in (0, 1)$ with $g(c) = 0$.
(b) $g(x) = f(x + 1) - f(x)$ is continuous on $[0, 1]$ (composition and difference). $g(0) + g(1) = f(1) - f(0) + f(2) - f(1) = f(2) - f(0) = 0$. So either $g(0) = 0$ (take $c = 0$), or $g(0)$ and $g(1)$ have opposite signs and the IVT gives $c \in (0, 1)$ with $g(c) = 0$.`],
    ["cont", 6, [25, 42, 27, 23], t`True or false? Prove or give a counterexample.
(a) If $f$ is continuous on $(0, 1)$, then $f$ is bounded on $(0, 1)$.
(b) If $f$ is continuous on $[0, 1]$ and $f(x) > 0$ for all $x \in [0, 1]$, then there is $m > 0$ with $f(x) \ge m$ on $[0, 1]$.
(c) If $|f|$ is continuous at $a$, then $f$ is continuous at $a$.
(d) If $f$ is continuous on $[a, b]$ and $f(a) < 0 < f(b)$, then $f$ has exactly one root in $(a, b)$.`,
        t`(a) F  (b) T  (c) F  (d) F`,
        t`(a) False: $f(x) = \frac{1}{x}$. The EVT needs a closed interval.
(b) True: by the EVT, $f$ attains a minimum $m = f(c)$ on $[0, 1]$, and $m = f(c) > 0$.
(c) False: $f(x) = 1$ for $x \ge 0$, $f(x) = -1$ for $x < 0$. Then $|f| \equiv 1$ is continuous but $f$ jumps at $0$.
(d) False: the IVT gives at least one root, not exactly one. $f(x) = \sin x$ on $[-\frac{\pi}{2}, \frac{5\pi}{2}]$ has roots $0, \pi, 2\pi$.`],

    // ================= Chapter 3 =================
    ["deriv", 7, [29, 32, 12, 15, 23], t`Let $f(x) = x^2\sin(1/x)$ for $x \ne 0$ and $f(0) = 0$.
(a) Find $f'(0)$ from the definition.
(b) Find $f'(x)$ for $x \ne 0$ and prove that $f'$ is not continuous at $0$.`,
        t`(a) $0$  (b) $f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$; $\lim_{x\to 0} f'(x)$ does not exist.`,
        t`(a) $f'(0) = \lim_{h\to 0}\frac{h^2\sin(1/h)}{h} = \lim_{h\to 0} h\sin(1/h) = 0$ by the Squeeze Theorem ($|h\sin(1/h)| \le |h|$).
(b) Product and Chain Rules: $f'(x) = 2x\sin\frac{1}{x} + x^2\cos\frac{1}{x}\cdot\left(-\frac{1}{x^2}\right) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$.
$2x\sin\frac{1}{x} \to 0$ (Squeeze). If $\lim_{x\to 0} f'(x)$ existed, then $\cos\frac{1}{x} = 2x\sin\frac{1}{x} - f'(x)$ would have a limit too (Arithmetic Rules). But $x_n = \frac{1}{2n\pi}$ gives $\cos\frac{1}{x_n} = 1$ and $y_n = \frac{1}{(2n + 1)\pi}$ gives $-1$, so it does not (Sequential Characterization). Hence $\lim f'(x)$ does not exist and $f'$ is not continuous at $0$, although $f$ is differentiable everywhere.`],
    ["deriv", 6, [29, 30, 16], t`(a) Find all $a, b$ such that $f(x) = \begin{cases} ax + b & x < 1 \\ \sqrt{x} & x \ge 1 \end{cases}$ is differentiable at $1$. Use one-sided difference quotients.
(b) Is $g(x) = |x - 1|\sqrt{x}$ differentiable at $x = 1$?`,
        t`(a) $a = b = \tfrac{1}{2}$  (b) No.`,
        t`(a) Differentiable implies continuous, so first $\lim_{x\to 1^-}(ax + b) = a + b = f(1) = 1$.
Right: $\lim_{h\to 0^+}\frac{\sqrt{1 + h} - 1}{h} = \lim\frac{1}{\sqrt{1 + h} + 1} = \frac{1}{2}$.
Left: $\lim_{h\to 0^-}\frac{a(1 + h) + b - 1}{h} = \lim_{h\to 0^-}\frac{(a + b - 1) + ah}{h} = a$ (using $a + b = 1$; otherwise this blows up).
So $a = \frac{1}{2}$, $b = \frac{1}{2}$.
(b) $\frac{g(1 + h) - g(1)}{h} = \frac{|h|\sqrt{1 + h}}{h}$, which tends to $1$ as $h \to 0^+$ and $-1$ as $h \to 0^-$. The one-sided limits differ, so $g'(1)$ does not exist.`],
    ["deriv", 6, [29, 31], t`(a) If $f$ is differentiable at $a$, find $\displaystyle\lim_{h\to 0}\frac{f(a + 3h) - f(a - 2h)}{h}$ in terms of $f'(a)$.
(b) Show that $\displaystyle\lim_{h\to 0}\frac{f(a + h) - f(a - h)}{2h}$ can exist even if $f'(a)$ does not.
(c) Let $f(x) = |x|^3$. Find $f'(0)$, $f''(0)$, and decide whether $f'''(0)$ exists.`,
        t`(a) $5f'(a)$  (b) $f = |x|$, $a = 0$  (c) $0$, $0$, no.`,
        t`(a) $\frac{f(a + 3h) - f(a - 2h)}{h} = 3\cdot\frac{f(a + 3h) - f(a)}{3h} + 2\cdot\frac{f(a - 2h) - f(a)}{-2h} \to 3f'(a) + 2f'(a) = 5f'(a)$.
(b) $f(x) = |x|$, $a = 0$: $\frac{|h| - |-h|}{2h} = 0 \to 0$, but $f'(0)$ does not exist.
(c) $f'(0) = \lim\frac{|h|^3}{h} = 0$. For $x \ne 0$, $f'(x) = 3x|x|$ ($3x^2$ for $x > 0$, $-3x^2$ for $x < 0$), and this formula also gives $f'(0)$.
$f''(0) = \lim\frac{3h|h|}{h} = \lim 3|h| = 0$, and $f''(x) = 6|x|$.
$f'''(0) = \lim\frac{6|h|}{h}$, which is $6$ from the right and $-6$ from the left: does not exist.`],
    ["deriv", 6, [38, 29], t`Consider the curve $x^2 + xy + y^2 = 3$.
(a) Find all points where the tangent line is horizontal.
(b) Find all points where the tangent line passes through the origin.`,
        t`(a) $(1, -2)$ and $(-1, 2)$  (b) None.`,
        t`Implicit differentiation: $2x + y + xy' + 2yy' = 0$, so $y' = -\frac{2x + y}{x + 2y}$ (where $x + 2y \ne 0$).
(a) $y' = 0 \iff y = -2x$. Substitute: $x^2 - 2x^2 + 4x^2 = 3 \Rightarrow x = \pm 1$. Points $(1, -2)$ and $(-1, 2)$ (there $x + 2y = \mp 3 \ne 0$).
(b) The tangent at $(x_0, y_0)$ passes through $(0, 0)$ iff $y_0 = y'(x_0)\,x_0$, i.e. $y_0(x_0 + 2y_0) = -x_0(2x_0 + y_0)$, i.e. $2x_0^2 + 2x_0y_0 + 2y_0^2 = 0$. But on the curve $x_0^2 + x_0y_0 + y_0^2 = 3 \ne 0$. (Vertical tangents occur where $y = -\frac{x}{2}$, at $(\pm 2, \mp 1)$; those lines $x = \pm 2$ miss the origin too.) No such points.`],
    ["deriv", 7, [37, 32, 49], t`Let $f(x) = \arctan\left(\dfrac{1 + x}{1 - x}\right)$, $x \ne 1$.
(a) Show that $f'(x) = \dfrac{1}{1 + x^2}$.
(b) Find a formula for $f(x) - \arctan x$ on each interval of the domain. Why is one constant not enough?`,
        t`(b) $\tfrac{\pi}{4}$ on $(-\infty, 1)$, $-\tfrac{3\pi}{4}$ on $(1, \infty)$.`,
        t`(a) Let $u = \frac{1 + x}{1 - x}$. Quotient Rule: $u' = \frac{(1 - x) + (1 + x)}{(1 - x)^2} = \frac{2}{(1 - x)^2}$. Also $1 + u^2 = \frac{(1 - x)^2 + (1 + x)^2}{(1 - x)^2} = \frac{2(1 + x^2)}{(1 - x)^2}$.
Chain Rule: $f'(x) = \frac{u'}{1 + u^2} = \frac{2}{2(1 + x^2)} = \frac{1}{1 + x^2}$.
(b) $g(x) = f(x) - \arctan x$ has $g' = 0$ on $(-\infty, 1)$ and on $(1, \infty)$. By the CFT, $g$ is constant on each interval, but the CFT needs an interval, and the domain is not one, so the constants can differ.
On $(-\infty, 1)$: $g(0) = \arctan 1 - 0 = \frac{\pi}{4}$.
On $(1, \infty)$: as $x \to \infty$, $\frac{1 + x}{1 - x} \to -1$, so $g \to -\frac{\pi}{4} - \frac{\pi}{2} = -\frac{3\pi}{4}$ (check: $x = \sqrt{3}$ gives $-\frac{5\pi}{12} - \frac{\pi}{3} = -\frac{3\pi}{4}$).`],
    ["deriv", 7, [39, 41, 55], t`(a) Find $\frac{dy}{dx}$ for $y = (\sin x)^{\cos x}$, $0 < x < \pi$.
(b) Find the global maximum of $g(x) = x^{1/x}$ on $(0, \infty)$.
(c) Hence decide, without a calculator, which is larger: $e^\pi$ or $\pi^e$.`,
        t`(b) $e^{1/e}$ at $x = e$  (c) $e^\pi > \pi^e$`,
        t`(a) $\ln y = \cos x\,\ln(\sin x)$. Differentiate: $\frac{y'}{y} = -\sin x\ln(\sin x) + \cos x\cdot\frac{\cos x}{\sin x}$. So $y' = (\sin x)^{\cos x}\left(\frac{\cos^2 x}{\sin x} - \sin x\ln(\sin x)\right)$.
(b) $\ln g = \frac{\ln x}{x}$, so $\frac{g'}{g} = \frac{1 - \ln x}{x^2}$ and, since $g > 0$, $g'$ has the sign of $1 - \ln x$: positive on $(0, e)$, negative on $(e, \infty)$. So $g$ increases on $(0, e]$ and decreases on $[e, \infty)$, and $g(e) = e^{1/e}$ is the global max (FDT; strict elsewhere).
(c) $\pi \ne e$, so $\pi^{1/\pi} < e^{1/e}$. Raising both (positive) sides to the power $e\pi > 0$ preserves the inequality: $\pi^e < e^\pi$.`],
    ["approx", 6, [33, 34, 53], t`(a) Use the linear approximation of $f(x) = \sqrt[3]{x}$ at $a = 27$ to estimate $\sqrt[3]{26}$.
(b) Use the error bound to show the error is less than $0.004$.
(c) Is the estimate too high or too low? Justify.`,
        t`(a) $\tfrac{80}{27} \approx 2.96296$  (c) Too high.`,
        t`(a) $f'(x) = \frac{1}{3}x^{-2/3}$, $f'(27) = \frac{1}{27}$. $L_{27}(x) = 3 + \frac{1}{27}(x - 27)$, so $L_{27}(26) = 3 - \frac{1}{27} = \frac{80}{27} \approx 2.96296$.
(b) $f''(x) = -\frac{2}{9}x^{-5/3}$. For $t \in [26, 27]$, $t \ge 8$, so $|f''(t)| \le \frac{2}{9}\cdot 8^{-5/3} = \frac{2}{9\cdot 32} = \frac{1}{144} = M$.
Error bound: $|f(26) - L_{27}(26)| \le \frac{M}{2}(26 - 27)^2 = \frac{1}{288} < 0.004$.
(c) $f'' < 0$ on $(0, \infty)$, so $f$ is concave down and lies below its tangent line: the estimate is too high. (Actual: $2.96250$.)`],
    ["approx", 6, [34, 33, 15], t`(a) Use the error bound for $L_0(x)$ applied to $f(x) = \sin x$ to prove $|\sin x - x| \le \frac{|x|^3}{2}$ for all $x$.
(b) Estimate $\sin(0.1)$ and bound the error.
(c) Deduce $\displaystyle\lim_{x\to 0}\frac{\sin x - x}{x^2}$.`,
        t`(b) $0.1$, error $\le 0.0005$  (c) $0$`,
        t`(a) $L_0(x) = \sin 0 + \cos 0\cdot x = x$. For $t$ between $0$ and $x$: $|f''(t)| = |\sin t| \le |t| \le |x|$. So take $M = |x|$: $|\sin x - x| \le \frac{|x|}{2}x^2 = \frac{|x|^3}{2}$.
(b) $\sin(0.1) \approx 0.1$ with error $\le \frac{0.001}{2} = 0.0005$.
(c) $\left|\frac{\sin x - x}{x^2}\right| \le \frac{|x|}{2} \to 0$, so the limit is $0$ by the Squeeze Theorem.`],
    ["approx", 8, [35], t`Let $f(x) = x^3 - 2x + 2$.
(a) Show that Newton's Method with $x_0 = 0$ fails.
(b) Prove that $f$ has exactly one real root, and locate it between consecutive integers.
(c) Do two steps of Newton's Method from $x_0 = -2$.`,
        t`(a) $0 \to 1 \to 0 \to \cdots$ (b) One root in $(-2, -1)$. (c) $x_1 = -1.8$, $x_2 \approx -1.76995$.`,
        t`$f'(x) = 3x^2 - 2$.
(a) $x_1 = 0 - \frac{2}{-2} = 1$, $x_2 = 1 - \frac{1}{1} = 0$: the iterates cycle between $0$ and $1$ and never converge.
(b) $f(-2) = -2 < 0 < 3 = f(-1)$: by the IVT there is a root in $(-2, -1)$. Critical points $\pm\sqrt{2/3}$. $f$ increases on $(-\infty, -\sqrt{2/3}]$, so at most one root there. On $[-\sqrt{2/3}, \infty)$ the minimum is the local min $f(\sqrt{2/3}) = 2 - \frac{4}{3}\sqrt{\frac{2}{3}} \approx 0.911 > 0$ (or the left endpoint value $f(-\sqrt{2/3}) \approx 3.09$), so no root there. Exactly one root.
(c) $x_1 = -2 - \frac{-2}{10} = -1.8$. $f(-1.8) = -0.232$, $f'(-1.8) = 7.72$, $x_2 = -1.8 + \frac{0.232}{7.72} \approx -1.76995$ (root $\approx -1.76929$).`],
    ["approx", 6, [35, 33], t`(a) Show that Newton's Method for $f(x) = x^2 - a$ ($a > 0$) is $x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$, and explain why $x_{n+1}$ is the zero of $L_{x_n}(x)$.
(b) Show that for $f(x) = \sqrt[3]{x}$, Newton's Method diverges from every $x_0 \ne 0$.`,
        t`(b) $x_{n+1} = -2x_n$.`,
        t`(a) $x_{n+1} = x_n - \frac{x_n^2 - a}{2x_n} = \frac{x_n^2 + a}{2x_n} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$.
In general $L_{x_n}(x) = f(x_n) + f'(x_n)(x - x_n)$; setting this to $0$ gives $x = x_n - \frac{f(x_n)}{f'(x_n)} = x_{n+1}$. Newton's Method replaces $f$ by its tangent line and solves that instead.
(b) $f'(x) = \frac{1}{3}x^{-2/3}$, so $x_{n+1} = x_n - \frac{x_n^{1/3}}{\frac{1}{3}x_n^{-2/3}} = x_n - 3x_n = -2x_n$. Then $|x_n| = 2^n|x_0| \to \infty$.`],
    ["deriv", 7, [36, 51], t`Let $f(x) = x^5 + x^3 + x$.
(a) Prove that $f$ has an inverse defined on all of $\mathbb{R}$.
(b) Find $(f^{-1})'(3)$.
(c) Find $(f^{-1})''(3)$.`,
        t`(b) $\tfrac{1}{9}$  (c) $-\tfrac{26}{729}$`,
        t`(a) $f'(x) = 5x^4 + 3x^2 + 1 > 0$, so $f$ is strictly increasing (Increasing Function Theorem), hence one-to-one. $f$ is continuous with $f(x) \to \pm\infty$ as $x \to \pm\infty$, so by the IVT its range is $\mathbb{R}$.
(b) $f(1) = 3$, $f'(1) = 9 \ne 0$. By the IFT, $(f^{-1})'(3) = \frac{1}{f'(1)} = \frac{1}{9}$.
(c) Let $g = f^{-1}$, so $g'(y) = \frac{1}{f'(g(y))}$. Chain Rule: $g''(y) = -\frac{f''(g(y))\,g'(y)}{f'(g(y))^2}$. At $y = 3$: $f''(x) = 20x^3 + 6x$, $f''(1) = 26$, so $g''(3) = -\frac{26\cdot\frac{1}{9}}{81} = -\frac{26}{729}$.`],
    ["deriv", 8, [36, 37, 49, 32], t`(a) Use the Inverse Function Theorem to derive $\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$ on $(-1, 1)$, stating the hypotheses you check.
(b) Show that $\frac{d}{dx}\arcsin\!\left(2x\sqrt{1 - x^2}\right) = \frac{2}{\sqrt{1 - x^2}}$ for $|x| < \frac{1}{\sqrt{2}}$.
(c) Deduce that $\arcsin\!\left(2x\sqrt{1 - x^2}\right) = 2\arcsin x$ for $|x| < \frac{1}{\sqrt{2}}$.`,
        t`(c) Both sides have the same derivative and agree at $0$: CFT.`,
        t`(a) $\sin$ is continuous, strictly increasing and differentiable on $(-\frac{\pi}{2}, \frac{\pi}{2})$ with $\cos y \ne 0$ there. For $x = \sin y$, the IFT gives $(\arcsin)'(x) = \frac{1}{\cos y}$. Since $\cos y > 0$ on that interval, $\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$. (At $x = \pm 1$, $\cos y = 0$, so the IFT does not apply.)
(b) Let $u = 2x\sqrt{1 - x^2}$. $u' = 2\sqrt{1 - x^2} - \frac{2x^2}{\sqrt{1 - x^2}} = \frac{2(1 - 2x^2)}{\sqrt{1 - x^2}}$. Also $1 - u^2 = 1 - 4x^2 + 4x^4 = (1 - 2x^2)^2$, so $\sqrt{1 - u^2} = |1 - 2x^2| = 1 - 2x^2$ when $|x| < \frac{1}{\sqrt{2}}$.
Chain Rule: $\frac{u'}{\sqrt{1 - u^2}} = \frac{2}{\sqrt{1 - x^2}}$.
(c) $h(x) = \arcsin(2x\sqrt{1 - x^2}) - 2\arcsin x$ has $h' = 0$ on the interval $(-\frac{1}{\sqrt 2}, \frac{1}{\sqrt 2})$, so by the CFT $h$ is constant, and $h(0) = 0$.`],
    ["deriv", 6, [38, 53], t`For the curve $x^3 + y^3 = 6xy$:
(a) Find $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$ at $(3, 3)$.
(b) Near $(3, 3)$, does the curve lie above or below its tangent line? Justify.`,
        t`(a) $y' = -1$, $y'' = -\tfrac{16}{3}$  (b) Below.`,
        t`Differentiate and divide by $3$: $x^2 + y^2y' = 2y + 2xy'$, so $y' = \frac{2y - x^2}{y^2 - 2x}$. At $(3, 3)$: $y' = \frac{6 - 9}{9 - 6} = -1$.
Differentiate $x^2 + y^2y' = 2y + 2xy'$ again: $2x + 2y(y')^2 + y^2y'' = 2y' + 2y' + 2xy''$.
At $(3, 3)$, $y' = -1$: $6 + 6 + 9y'' = -4 + 6y''$, so $y'' = -\frac{16}{3}$.
(b) $y'' < 0$: near $(3, 3)$ the curve is concave down, so it lies below its tangent line $y = 6 - x$.`],
    ["deriv", 5, [39, 32], t`(a) Let $f(x) = \dfrac{(x^2 + 1)^3\sqrt{2x - 1}}{(x + 3)^4 e^x}$. Find $f'(1)$.
(b) Find $\frac{d}{dx}\, x^{(x^x)}$ for $x > 0$.`,
        t`(a) $\tfrac{1}{16e}$  (b) $x^{x^x}x^x\left(\ln^2 x + \ln x + \tfrac{1}{x}\right)$`,
        t`(a) $\ln f = 3\ln(x^2 + 1) + \frac{1}{2}\ln(2x - 1) - 4\ln(x + 3) - x$, so $\frac{f'}{f} = \frac{6x}{x^2 + 1} + \frac{1}{2x - 1} - \frac{4}{x + 3} - 1$.
At $x = 1$: $3 + 1 - 1 - 1 = 2$. $f(1) = \frac{8\cdot 1}{256e} = \frac{1}{32e}$, so $f'(1) = \frac{2}{32e} = \frac{1}{16e}$.
(b) $y = x^{x^x}$: $\ln y = x^x\ln x$. With $(x^x)' = x^x(\ln x + 1)$:
$\frac{y'}{y} = x^x(\ln x + 1)\ln x + \frac{x^x}{x}$, so $y' = x^{x^x}x^x\left(\ln^2 x + \ln x + \frac{1}{x}\right)$.`],
    ["deriv", 6, [31, 29, 18], t`(a) Using the definition of the derivative and the FTL, prove $\frac{d}{dx}\sin x = \cos x$. (Show the limit of $\frac{\cos h - 1}{h}$ you need.)
(b) Hence derive $\frac{d}{dx}\tan x$.`,
        t`(b) $\sec^2 x$`,
        t`(a) $\frac{\sin(x + h) - \sin x}{h} = \sin x\cdot\frac{\cos h - 1}{h} + \cos x\cdot\frac{\sin h}{h}$.
$\frac{\cos h - 1}{h} = \frac{\cos^2 h - 1}{h(\cos h + 1)} = -\frac{\sin h}{h}\cdot\frac{\sin h}{\cos h + 1} \to -1\cdot\frac{0}{2} = 0$ (FTL, continuity).
So the quotient $\to \sin x\cdot 0 + \cos x\cdot 1 = \cos x$.
(b) With $\frac{d}{dx}\cos x = -\sin x$ and the Quotient Rule: $\frac{d}{dx}\frac{\sin x}{\cos x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \sec^2 x$.`],
    ["deriv", 5, [31, 32], t`Differentiate and simplify:
(a) $y = 2^{x^2}\sec(3x)$  (b) $y = \ln|\sec x + \tan x|$  (c) $y = \log_x 2$, $x > 1$`,
        t`(a) $2^{x^2}\sec 3x\,(2x\ln 2 + 3\tan 3x)$  (b) $\sec x$  (c) $-\dfrac{\ln 2}{x\ln^2 x}$`,
        t`(a) $(2^{x^2})' = 2^{x^2}\ln 2\cdot 2x$ and $(\sec 3x)' = 3\sec 3x\tan 3x$. Product Rule: $y' = 2^{x^2}\sec 3x\,(2x\ln 2 + 3\tan 3x)$.
(b) $y' = \frac{\sec x\tan x + \sec^2 x}{\sec x + \tan x} = \frac{\sec x(\tan x + \sec x)}{\sec x + \tan x} = \sec x$.
(c) $y = \frac{\ln 2}{\ln x}$, so $y' = -\frac{\ln 2}{(\ln x)^2}\cdot\frac{1}{x}$.`],
    ["deriv", 5, [30, 29, 16], t`(a) Prove that if $f$ is differentiable at $a$, then $f$ is continuous at $a$.
(b) Let $f(x) = x^2 + 1$ for $x \le 1$ and $f(x) = 3x - c$ for $x > 1$. Find $c$ so that $f$ is continuous at $1$. For that $c$, is $f$ differentiable at $1$? Is there any $c$ making $f$ differentiable at $1$?`,
        t`(b) $c = 1$; not differentiable; no $c$ works.`,
        t`(a) For $x \ne a$: $f(x) - f(a) = \frac{f(x) - f(a)}{x - a}(x - a) \to f'(a)\cdot 0 = 0$. So $\lim_{x\to a} f(x) = f(a)$.
(b) Continuity: $\lim_{x\to 1^+}(3x - c) = 3 - c$ must equal $f(1) = 2$, so $c = 1$.
Then left quotient: $\frac{(1 + h)^2 + 1 - 2}{h} = 2 + h \to 2$; right quotient: $\frac{3(1 + h) - 1 - 2}{h} = 3$. They differ: not differentiable.
Any $c$ making $f$ differentiable would make it continuous by (a), forcing $c = 1$, which fails. So none.`],
    ["deriv", 5, [30, 26, 16], t`True or false? Justify each.
(a) If $f$ is continuous at $a$, then $f$ is differentiable at $a$.
(b) If $f$ has a removable discontinuity at $a$, then $f'(a)$ does not exist.
(c) If $f$ has a jump discontinuity at $a$, then the right-hand limit $\lim_{h\to 0^+}\frac{f(a + h) - f(a)}{h}$ cannot exist.`,
        t`(a) F  (b) T  (c) F`,
        t`(a) False: $|x|$ at $0$.
(b) True: $f$ is not continuous at $a$, and differentiability implies continuity (contrapositive).
(c) False: $f(x) = 0$ for $x < 0$, $f(x) = 1$ for $x \ge 0$ has a jump at $0$, but $\frac{f(h) - f(0)}{h} = 0$ for $h > 0$, so the right-hand limit is $0$. (The left-hand one is $\lim_{h \to 0^-}\frac{-1}{h} = \infty$.)`],
    ["approx", 5, [34, 33, 53], t`Use the linear approximation of $\ln x$ at $a = 1$ to estimate $\ln(1.1)$ and $\ln(0.9)$. For each, give an error bound and say whether it is an over- or underestimate.`,
        t`$0.1$ (error $\le 0.005$) and $-0.1$ (error $\le \tfrac{1}{162} \approx 0.0062$); both overestimates.`,
        t`$L_1(x) = x - 1$, so $\ln(1.1) \approx 0.1$ and $\ln(0.9) \approx -0.1$.
$f''(t) = -\frac{1}{t^2}$. On $[1, 1.1]$: $|f''| \le 1$, so error $\le \frac{1}{2}(0.1)^2 = 0.005$.
On $[0.9, 1]$: $|f''| \le \frac{1}{0.81}$, so error $\le \frac{1}{2\cdot 0.81}(0.01) = \frac{1}{162} \approx 0.0062$.
$f'' < 0$: $\ln$ is concave down, below its tangent line, so both are overestimates.`],
    ["deriv", 5, [36, 51, 37], t`(a) Show that $f(x) = 2x + \cos x$ is invertible on $\mathbb{R}$ and find $(f^{-1})'(1)$.
(b) Let $g(x) = x^3 + x$. Find the equation of the tangent line to $y = g^{-1}(x)$ at $x = 10$.`,
        t`(a) $\tfrac{1}{2}$  (b) $y = 2 + \tfrac{1}{13}(x - 10)$`,
        t`(a) $f'(x) = 2 - \sin x \ge 1 > 0$, so $f$ is strictly increasing (Increasing Function Theorem) and invertible. $f(0) = 1$, so by the IFT $(f^{-1})'(1) = \frac{1}{f'(0)} = \frac{1}{2}$.
(b) $g'(x) = 3x^2 + 1 > 0$, so $g$ is invertible. $g(2) = 10$, so $g^{-1}(10) = 2$ and $(g^{-1})'(10) = \frac{1}{g'(2)} = \frac{1}{13}$. Tangent: $y = 2 + \frac{1}{13}(x - 10)$.`],
    ["deriv", 7, [38, 53], t`The curve $x^2y + y^3 = 10$ passes through $(1, 2)$.
(a) Find $\frac{dy}{dx}$ at $(1, 2)$.
(b) Does the curve have a vertical tangent anywhere?
(c) Find $\frac{d^2y}{dx^2}$ at $(1, 2)$.`,
        t`(a) $-\tfrac{4}{13}$  (b) No  (c) $-\tfrac{660}{2197}$`,
        t`(a) $2xy + x^2y' + 3y^2y' = 0$, so $y' = -\frac{2xy}{x^2 + 3y^2}$. At $(1, 2)$: $-\frac{4}{13}$.
(b) A vertical tangent needs $x^2 + 3y^2 = 0$, i.e. $(0, 0)$, which is not on the curve ($0 \ne 10$). No.
(c) Differentiate $2xy + (x^2 + 3y^2)y' = 0$: $2y + 2xy' + (2x + 6yy')y' + (x^2 + 3y^2)y'' = 0$.
At $(1, 2)$ with $y' = -\frac{4}{13}$: $4 - \frac{8}{13} + \left(2 - \frac{48}{13}\right)\left(-\frac{4}{13}\right) + 13y'' = 0$, i.e. $\frac{676 - 104 + 88}{169} + 13y'' = 0$, so $y'' = -\frac{660}{2197}$.`],

    // ================= Chapter 4 =================
    ["apps", 5, [40], t`A tank is an inverted cone of height $10$ m and top radius $4$ m. Water is pumped in at $2$ m³/min while it leaks out at a constant rate. When the water is $5$ m deep, the depth is rising at $0.1$ m/min. Find the leak rate.`,
        t`$2 - 0.4\pi \approx 0.743$ m³/min`,
        t`Similar triangles: $r = \frac{2h}{5}$, so $V = \frac{\pi}{3}r^2h = \frac{4\pi}{75}h^3$.
$\frac{dV}{dt} = \frac{4\pi}{25}h^2\frac{dh}{dt}$. At $h = 5$, $\frac{dh}{dt} = 0.1$: $\frac{dV}{dt} = \frac{4\pi}{25}\cdot 25\cdot 0.1 = 0.4\pi$.
$\frac{dV}{dt} = 2 - (\text{leak})$, so leak $= 2 - 0.4\pi \approx 0.743$ m³/min.`],
    ["apps", 5, [40, 37], t`A plane flies horizontally at altitude $5$ km and $600$ km/h, directly away from an observer it has just passed over. How fast is the angle of elevation from the observer to the plane changing when the horizontal distance is $5$ km? Give the answer in rad/min.`,
        t`$-1$ rad/min`,
        t`Let $x$ be the horizontal distance, $\theta = \arctan\frac{5}{x}$.
$\frac{d\theta}{dt} = \frac{1}{1 + 25/x^2}\cdot\left(-\frac{5}{x^2}\right)\frac{dx}{dt} = -\frac{5}{x^2 + 25}\frac{dx}{dt}$.
At $x = 5$, $\frac{dx}{dt} = 600$: $\frac{d\theta}{dt} = -\frac{5\cdot 600}{50} = -60$ rad/h $= -1$ rad/min (the angle is decreasing).`],
    ["apps", 6, [40], t`A $2$ m tall person walks away from a $6$ m lamppost at $1.5$ m/s.
(a) How fast is the tip of the shadow moving? How fast is the shadow lengthening? Do these depend on where the person is?
(b) How fast is the angle of elevation of the lamp, seen from the tip of the shadow, changing when the person is $4$ m from the post?`,
        t`(a) $2.25$ m/s, $0.75$ m/s; no. (b) $-0.1875$ rad/s`,
        t`(a) Let $x$ = person's distance, $T$ = tip's distance from the post. Similar triangles: $\frac{T}{6} = \frac{T - x}{2}$, so $T = \frac{3}{2}x$ and $T' = \frac{3}{2}(1.5) = 2.25$ m/s. Shadow length $s = T - x = \frac{x}{2}$, $s' = 0.75$ m/s. Both are constant (independent of $x$).
(b) $\tan\theta = \frac{6}{T}$. Differentiate: $\sec^2\theta\,\theta' = -\frac{6}{T^2}T'$. At $x = 4$: $T = 6$, $\tan\theta = 1$, $\sec^2\theta = 2$. So $2\theta' = -\frac{6}{36}(2.25) = -0.375$ and $\theta' = -0.1875$ rad/s.`],
    ["apps", 6, [41, 42, 44, 45], t`Let $f(x) = x^{2/3}(x - 5)$.
(a) Find the global max and min of $f$ on $[-1, 4]$.
(b) Does $f$ have a global max on $(-1, 4)$? A global min?`,
        t`(a) Max $0$ at $x = 0$; min $-6$ at $x = -1$. (b) Max yes ($0$); min no.`,
        t`$f(x) = x^{5/3} - 5x^{2/3}$, $f'(x) = \frac{5}{3}x^{2/3} - \frac{10}{3}x^{-1/3} = \frac{5(x - 2)}{3x^{1/3}}$.
Critical points: $x = 2$ ($f' = 0$) and $x = 0$ ($f'$ does not exist).
(a) $f$ is continuous on $[-1, 4]$, so the EVT applies. Closed Interval Method: $f(-1) = -6$, $f(0) = 0$, $f(2) = -3\sqrt[3]{4} \approx -4.76$, $f(4) = -\sqrt[3]{16} \approx -2.52$. Max $0$ at $x = 0$, min $-6$ at $x = -1$.
(b) The max value $0$ is attained at $0 \in (-1, 4)$, so yes. On $(-1, 4)$, $f(x) > -6$ but $f(x) \to -6$ as $x \to -1^+$, and every other candidate is larger than that ($f(2) \approx -4.76$), so the infimum $-6$ is not attained: no global min. (The EVT needs a closed interval.)`],
    ["apps", 8, [42, 43, 30], t`(a) Suppose $f$ is differentiable on $[a, b]$ (one-sided at the endpoints) and $f'(a) < 0 < f'(b)$. Prove there is $c \in (a, b)$ with $f'(c) = 0$. (Do not assume $f'$ is continuous.)
(b) Deduce that there is no differentiable function $f$ on $\mathbb{R}$ with $f'(x) = 0$ for $x < 0$ and $f'(x) = 1$ for $x \ge 0$.`,
        t`(a) EVT gives a minimum; $f'(a) < 0$ and $f'(b) > 0$ keep it off the endpoints; Fermat.`,
        t`(a) $f$ is differentiable, hence continuous, on $[a, b]$. By the EVT it attains a global minimum at some $c \in [a, b]$.
$f'(a) = \lim_{h\to 0^+}\frac{f(a + h) - f(a)}{h} < 0$, so for small $h > 0$ the quotient is negative and $f(a + h) < f(a)$: the minimum is not at $a$.
$f'(b) = \lim_{h\to 0^-}\frac{f(b + h) - f(b)}{h} > 0$; for small $h < 0$ the quotient is positive, so $f(b + h) - f(b) < 0$: not at $b$ either.
So $c \in (a, b)$ is a local min where $f'(c)$ exists. By Fermat's Theorem $f'(c) = 0$. $\blacksquare$
(b) Apply (a) to $g(x) = f(x) - \frac{x}{2}$ on $[-1, 1]$: $g'(-1) = -\frac{1}{2} < 0 < \frac{1}{2} = g'(1)$, so $g'(c) = 0$, i.e. $f'(c) = \frac{1}{2}$ for some $c$. But $f'$ only takes the values $0$ and $1$. Contradiction.`],
    ["apps", 5, [43, 44, 41], t`True or false? Justify.
(a) If $f'(c) = 0$ then $f$ has a local extremum at $c$.
(b) If $f$ has a local max at $c$ then $f'(c) = 0$.
(c) If $f$ has a local max at $c$ and $f'(c)$ exists, then $f'(c) = 0$.
(d) If $f$ is continuous on $[a, b]$ and its global max occurs at $c \in (a, b)$, then $c$ is a critical point.`,
        t`(a) F  (b) F  (c) T  (d) T`,
        t`(a) False: $x^3$ at $0$.
(b) False: $-|x|$ has a local max at $0$, where $f'(0)$ does not exist.
(c) True: Fermat's Theorem.
(d) True: an interior global max is a local max. Either $f'(c)$ does not exist, or it exists and equals $0$ by Fermat. Either way $c$ is a critical point.`],
    ["apps", 5, [43, 29], t`(a) Prove Fermat's Theorem: if $f$ has a local maximum at $c$ and $f'(c)$ exists, then $f'(c) = 0$.
(b) Where exactly does your proof use that $c$ is an interior point? Give an example showing the conclusion fails at an endpoint of $[a, b]$.`,
        t`(b) $f(x) = x$ on $[0, 1]$ has its max at $1$ with $f'(1) = 1$.`,
        t`(a) For $h$ near $0$, $f(c + h) \le f(c)$. For $h > 0$: $\frac{f(c + h) - f(c)}{h} \le 0$, so $f'(c) = \lim_{h\to 0^+} \le 0$. For $h < 0$: the quotient is $\ge 0$, so $f'(c) = \lim_{h\to 0^-} \ge 0$. Hence $f'(c) = 0$. $\blacksquare$
(b) Both one-sided limits need $f$ defined on both sides of $c$. At an endpoint only one side exists: $f(x) = x$ on $[0, 1]$ has a max at $1$ but $f'(1) = 1$ (one-sided).`],
    ["mvt", 6, [47], t`(a) Prove that $\dfrac{b - a}{b} < \ln\dfrac{b}{a} < \dfrac{b - a}{a}$ for $0 < a < b$.
(b) Deduce that $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$ for all $n \in \mathbb{N}$.`,
        t`(a) MVT on $\ln$ over $[a, b]$. (b) $a = n$, $b = n + 1$.`,
        t`(a) $\ln$ is continuous on $[a, b]$ and differentiable on $(a, b)$. By the MVT there is $c \in (a, b)$ with $\ln b - \ln a = \frac{1}{c}(b - a)$. Since $a < c < b$, $\frac{1}{b} < \frac{1}{c} < \frac{1}{a}$. Multiply by $b - a > 0$. $\blacksquare$
(b) With $a = n$, $b = n + 1$: $\frac{1}{n + 1} < \ln\left(1 + \frac{1}{n}\right) < \frac{1}{n}$.
Right inequality times $n$: $n\ln(1 + \frac{1}{n}) < 1$, so $(1 + \frac{1}{n})^n < e$. Left inequality times $n + 1$: $(n + 1)\ln(1 + \frac{1}{n}) > 1$, so $(1 + \frac{1}{n})^{n+1} > e$ ($e^x$ is increasing).`],
    ["mvt", 6, [47, 52], t`(a) Prove $|\arctan a - \arctan b| \le |a - b|$ for all real $a, b$.
(b) Without a calculator, prove $10 + \frac{1}{22} < \sqrt{101} < 10.05$.`,
        t`(a) BDT with $|f'| \le 1$. (b) MVT on $\sqrt{x}$ over $[100, 101]$.`,
        t`(a) $f(x) = \arctan x$ has $|f'(x)| = \frac{1}{1 + x^2} \le 1$ on $\mathbb{R}$. By the BDT, $|f(a) - f(b)| \le 1\cdot|a - b|$.
(b) MVT on $[100, 101]$: $\sqrt{101} - 10 = \frac{1}{2\sqrt{c}}$ for some $c \in (100, 101)$. Then $\sqrt{c} > 10$ gives $\frac{1}{2\sqrt c} < \frac{1}{20} = 0.05$, and $\sqrt{c} < \sqrt{101} < 11$ gives $\frac{1}{2\sqrt c} > \frac{1}{22}$.`],
    ["mvt", 5, [48, 49, 50], t`Suppose $f'(x) = \frac{1}{x}$ for all $x \ne 0$, $f(1) = 0$ and $f(-1) = 1$.
(a) Find $f(x)$ for every $x \ne 0$.
(b) A student answers "$f(x) = \ln|x| + C$". Explain precisely why this is wrong, naming the theorem whose hypothesis fails.`,
        t`(a) $f(x) = \ln x$ for $x > 0$, $\ln(-x) + 1$ for $x < 0$.`,
        t`(a) $\ln|x|$ is an antiderivative of $\frac{1}{x}$ on each of $(0, \infty)$ and $(-\infty, 0)$. By the Antiderivative Theorem, on each interval separately $f(x) = \ln|x| + C$, with possibly different constants.
On $(0, \infty)$: $f(1) = 0 \Rightarrow C_1 = 0$. On $(-\infty, 0)$: $f(-1) = 1 \Rightarrow C_2 = 1$.
(b) The Antiderivative Theorem (from the CFT) needs an interval. The domain $\mathbb{R}\setminus\{0\}$ is not an interval, so one constant can't be forced across $0$. A single $C$ would need $f(1) = f(-1)$, which is false here.`],
    ["mvt", 7, [49], t`(a) Suppose $f$ is twice differentiable on $\mathbb{R}$, $f'' + f = 0$, and $f(0) = f'(0) = 0$. Prove that $f \equiv 0$. (Hint: consider $f^2 + (f')^2$.)
(b) Deduce that if $y'' + y = 0$ with $y(0) = a$, $y'(0) = b$, then $y = a\cos x + b\sin x$.`,
        t`(a) $g = f^2 + (f')^2$ has $g' = 0$, so it is constant (CFT) and equal to $g(0) = 0$.`,
        t`(a) Let $g = f^2 + (f')^2$. Then $g' = 2ff' + 2f'f'' = 2f'(f + f'') = 0$ on $\mathbb{R}$. By the CFT, $g$ is constant: $g \equiv g(0) = 0$. A sum of squares is $0$ only when each is $0$, so $f \equiv 0$. $\blacksquare$
(b) Let $f = y - a\cos x - b\sin x$. Then $f'' + f = (y'' + y) - (\text{same expression for } a\cos x + b\sin x) = 0 - 0 = 0$, $f(0) = a - a = 0$, $f'(0) = b - b = 0$. By (a), $f \equiv 0$.`],
    ["mvt", 6, [46], t`(a) Prove: if $f$ is twice differentiable and has three distinct zeros, then $f''$ has a zero.
(b) Prove that for any constant $c$, $x^3 - 3x + c = 0$ has at most one root in $[-1, 1]$.
(c) Prove that for even $n \ge 2$ and any $a, b$, $x^n + ax + b$ has at most two real roots.`,
        t`Rolle's Theorem, once or twice.`,
        t`(a) Zeros $r < s < t$. Rolle on $[r, s]$ and $[s, t]$: $f'(u) = f'(v) = 0$ with $u < v$. Rolle on $[u, v]$ for $f'$ (differentiable): $f''(w) = 0$.
(b) $f'(x) = 3x^2 - 3 < 0$ on $(-1, 1)$. Two roots $r < s$ in $[-1, 1]$ would give, by Rolle, $f'(u) = 0$ for some $u \in (r, s) \subseteq (-1, 1)$. Contradiction.
(c) $p'(x) = nx^{n-1} + a$ with $n - 1$ odd, so $p''(x) = n(n-1)x^{n-2} \ge 0$ with equality only at $0$: $p'$ is strictly increasing and has at most one zero. Three roots of $p$ would give two zeros of $p'$ (Rolle). So at most two.`],
    ["mvt", 7, [51, 47], t`(a) Prove $\tan x > x$ for $0 < x < \frac{\pi}{2}$.
(b) Prove $\sin x > x - \frac{x^3}{6}$ for all $x > 0$.`,
        t`Show a difference function is $0$ at $0$ and increasing; for (b) apply this twice.`,
        t`(a) $g(x) = \tan x - x$ is continuous on $[0, \frac{\pi}{2})$, $g(0) = 0$, $g'(x) = \tan^2 x > 0$ on $(0, \frac{\pi}{2})$. For $0 < x < \frac{\pi}{2}$, the MVT on $[0, x]$ gives $g(x) - g(0) = g'(c)x > 0$.
(b) Let $g(x) = \sin x - x + \frac{x^3}{6}$. $g'(x) = \cos x - 1 + \frac{x^2}{2}$, $g''(x) = x - \sin x$.
$g''(x) > 0$ for $x > 0$ (since $\sin x < x$ there), so $g'$ is strictly increasing on $[0, \infty)$ with $g'(0) = 0$: $g'(x) > 0$ for $x > 0$. Hence $g$ is strictly increasing on $[0, \infty)$ with $g(0) = 0$: $g(x) > 0$ for $x > 0$. $\blacksquare$`],
    ["mvt", 8, [52, 47, 51], t`Suppose $f$ is differentiable on $\mathbb{R}$ and $|f'(x)| \le \frac{1}{2}$ for all $x$. Prove that the equation $f(x) = x$ has exactly one solution.`,
        t`$g = f(x) - x$ is strictly decreasing (uniqueness); BDT bounds give a sign change (existence, IVT).`,
        t`Let $g(x) = f(x) - x$, differentiable (so continuous) on $\mathbb{R}$.
Uniqueness: $g'(x) = f'(x) - 1 \le -\frac{1}{2} < 0$, so $g$ is strictly decreasing (Decreasing Function Theorem): at most one zero.
Existence: by the BDT, $|f(x) - f(0)| \le \frac{1}{2}|x|$.
For $x > 0$: $g(x) \le f(0) + \frac{x}{2} - x = f(0) - \frac{x}{2}$, which is negative for $x > 2|f(0)|$.
For $x < 0$: $g(x) \ge f(0) - \frac{|x|}{2} + |x| = f(0) + \frac{|x|}{2}$, which is positive for $|x| > 2|f(0)|$.
So $g$ takes both signs, and the IVT gives a zero. $\blacksquare$`],
    ["mvt", 5, [52, 47], t`(a) Prove $|\ln(1 + x) - \ln(1 + y)| \le 2|x - y|$ for all $x, y \ge -\frac{1}{2}$.
(b) Prove $|\sqrt{x} - \sqrt{y}| \le \frac{1}{2}|x - y|$ for $x, y \ge 1$.
(c) Is there a constant $M$ with $|\ln(1 + x) - \ln(1 + y)| \le M|x - y|$ for all $x, y > -1$?`,
        t`(a), (b) BDT. (c) No.`,
        t`(a) $f(t) = \ln(1 + t)$ has $|f'(t)| = \frac{1}{1 + t} \le 2$ on $[-\frac{1}{2}, \infty)$. BDT on the interval between $x$ and $y$.
(b) $|(\sqrt{t})'| = \frac{1}{2\sqrt t} \le \frac{1}{2}$ for $t \ge 1$. BDT.
(c) No. Take $y = 0$ and $x \to -1^+$: the left side $|\ln(1 + x)| \to \infty$ while $M|x| \le M$. So no $M$ works ($f'$ is unbounded near $-1$).`],
    ["mvt", 6, [48, 50, 41], t`Let $f : (0, \infty) \to \mathbb{R}$ satisfy $f''(x) = \frac{1}{x^2}$, $f(1) = 0$ and $f'(1) = 0$.
(a) Find $f$.
(b) Prove that $f(x) \ge 0$ for all $x > 0$, and deduce $\ln x \le x - 1$.`,
        t`(a) $f(x) = x - \ln x - 1$`,
        t`(a) $-\frac{1}{x}$ is an antiderivative of $\frac{1}{x^2}$ on the interval $(0, \infty)$, so by the Antiderivative Theorem $f'(x) = -\frac{1}{x} + C_1$; $f'(1) = 0$ gives $C_1 = 1$.
Then $f(x) = x - \ln x + C_2$; $f(1) = 0$ gives $C_2 = -1$. So $f(x) = x - \ln x - 1$.
(b) $f'(x) = 1 - \frac{1}{x}$: negative on $(0, 1)$, positive on $(1, \infty)$. So $f$ decreases on $(0, 1]$ and increases on $[1, \infty)$, and $f(1) = 0$ is the global minimum. Hence $x - \ln x - 1 \ge 0$, i.e. $\ln x \le x - 1$.`],
    ["mvt", 5, [48, 50, 37, 49], t`(a) Show that $F(x) = \arctan x$ and $G(x) = -\arctan\frac{1}{x}$ are both antiderivatives of $\frac{1}{1 + x^2}$ on $(0, \infty)$ and on $(-\infty, 0)$.
(b) Find $F - G$ on each interval.
(c) Is $G$ an antiderivative of $\frac{1}{1 + x^2}$ on $\mathbb{R}$?`,
        t`(b) $\tfrac{\pi}{2}$ on $(0, \infty)$, $-\tfrac{\pi}{2}$ on $(-\infty, 0)$. (c) No.`,
        t`(a) $G'(x) = -\frac{1}{1 + 1/x^2}\cdot\left(-\frac{1}{x^2}\right) = \frac{1}{x^2 + 1}$ for $x \ne 0$, and $F' = \frac{1}{1 + x^2}$.
(b) By the Antiderivative Theorem, $F - G$ is constant on each interval: $F(1) - G(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$ and $F(-1) - G(-1) = -\frac{\pi}{4} - \frac{\pi}{4} = -\frac{\pi}{2}$.
(c) No: $G$ is not defined at $0$ (and cannot be extended continuously: $G \to -\frac{\pi}{2}$ as $x \to 0^+$ and $\frac{\pi}{2}$ as $x \to 0^-$).`],
    ["apps", 7, [53, 54, 55, 44, 59], t`Let $f(x) = x^{4/3} - 4x^{1/3}$.
(a) Find all critical points and classify them.
(b) Find the intervals of concavity and all points of inflection.
(c) Give a function with $f''(0) = 0$ but no POI at $0$.`,
        t`(a) $x = 0$ (not an extremum), $x = 1$ (local min $-3$). (b) Up on $(-\infty, -2)$ and $(0, \infty)$, down on $(-2, 0)$; POIs $(-2, 6\sqrt[3]{2})$ and $(0, 0)$. (c) $x^4$.`,
        t`$f'(x) = \frac{4}{3}x^{1/3} - \frac{4}{3}x^{-2/3} = \frac{4(x - 1)}{3x^{2/3}}$. Critical points: $1$ ($f' = 0$) and $0$ ($f'$ does not exist).
(a) $x^{2/3} > 0$ for $x \ne 0$, so $f'$ has the sign of $x - 1$: negative on both sides of $0$, so by the FDT $0$ is not an extremum; $f'$ changes from $-$ to $+$ at $1$: local min $f(1) = -3$.
(b) $f''(x) = \frac{4}{9}x^{-2/3} + \frac{8}{9}x^{-5/3} = \frac{4(x + 2)}{9x^{5/3}}$. Sign: $x < -2$: $+$; $-2 < x < 0$: $-$; $x > 0$: $+$.
Concavity changes at $-2$ ($f'' = 0$) and at $0$ ($f''$ does not exist, but $f$ is continuous there), so both are POIs: $f(-2) = 2^{4/3} + 4\cdot 2^{1/3} = 6\sqrt[3]{2}$, $f(0) = 0$.
(c) $g(x) = x^4$: $g''(0) = 0$ but $g'' = 12x^2 \ge 0$ does not change sign.`],
    ["apps", 5, [55, 56, 44], t`Let $f(x) = x^4 - 4x^3$.
(a) Find and classify every critical point. Say where the SDT is inconclusive and what you use instead.
(b) Find the global min of $f$ on $\mathbb{R}$, if it exists.`,
        t`(a) $0$: neither; $3$: local min. (b) $-27$ at $x = 3$.`,
        t`(a) $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$: critical points $0$ and $3$. $f''(x) = 12x^2 - 24x$.
$f''(3) = 36 > 0$: local min (SDT). $f''(0) = 0$: SDT inconclusive. FDT: $f' < 0$ on both sides of $0$ (near $0$, $4x^2 > 0$ and $x - 3 < 0$), so $0$ is not an extremum.
(b) $f' \le 0$ on $(-\infty, 3]$ and $f' > 0$ on $(3, \infty)$, so $f$ decreases then increases: global min $f(3) = 81 - 108 = -27$.`],
    ["apps", 7, [56, 45, 41], t`Let $f(x) = \sin x + \cos^2 x$ on $[0, 2\pi]$.
(a) Find all critical points and classify each using the Second Derivative Test.
(b) Find the global max and min on $[0, 2\pi]$.`,
        t`(a) Local max at $\tfrac{\pi}{6}, \tfrac{5\pi}{6}$ (value $\tfrac54$); local min at $\tfrac{\pi}{2}$ (value $1$), $\tfrac{3\pi}{2}$ (value $-1$). (b) Max $\tfrac54$, min $-1$.`,
        t`(a) $f'(x) = \cos x - 2\sin x\cos x = \cos x(1 - 2\sin x)$. Zeros in $(0, 2\pi)$: $\cos x = 0$ at $\frac{\pi}{2}, \frac{3\pi}{2}$; $\sin x = \frac{1}{2}$ at $\frac{\pi}{6}, \frac{5\pi}{6}$.
$f''(x) = -\sin x - 2\cos 2x$.
$f''(\frac{\pi}{6}) = -\frac{1}{2} - 1 = -\frac{3}{2} < 0$: local max, $f = \frac{1}{2} + \frac{3}{4} = \frac{5}{4}$. Same at $\frac{5\pi}{6}$.
$f''(\frac{\pi}{2}) = -1 + 2 = 1 > 0$: local min, $f = 1$. $f''(\frac{3\pi}{2}) = 1 + 2 = 3 > 0$: local min, $f = -1$.
(b) Closed Interval Method: also $f(0) = f(2\pi) = 1$. Global max $\frac{5}{4}$ (at $\frac{\pi}{6}, \frac{5\pi}{6}$), global min $-1$ (at $\frac{3\pi}{2}$).`],
    ["apps", 6, [56, 55, 44], t`Let $f(x) = x^3 + ax^2 + bx$.
(a) Find $a, b$ so that $f$ has a local max at $x = -1$ and a local min at $x = 3$. Confirm with the SDT.
(b) Find $a, b$ with $f'(1) = f''(1) = 0$. Does $f$ then have an extremum at $1$?`,
        t`(a) $a = -3$, $b = -9$  (b) $a = -3$, $b = 3$; no extremum.`,
        t`(a) $f'(x) = 3x^2 + 2ax + b$ must vanish at $-1$ and $3$: $f'(x) = 3(x + 1)(x - 3) = 3x^2 - 6x - 9$, so $a = -3$, $b = -9$. $f''(x) = 6x - 6$: $f''(-1) = -12 < 0$ (max), $f''(3) = 12 > 0$ (min).
(b) $f''(1) = 6 + 2a = 0 \Rightarrow a = -3$; $f'(1) = 3 - 6 + b = 0 \Rightarrow b = 3$. Then $f'(x) = 3(x - 1)^2 \ge 0$, which does not change sign, so by the FDT there is no extremum at $1$ (the SDT is inconclusive since $f''(1) = 0$).`],
    ["lhop", 5, [57, 58, 24, 39], t`Name each indeterminate form, then evaluate:
(a) $\displaystyle\lim_{x\to 0^+}(\sin x)^x$  (b) $\displaystyle\lim_{x\to\infty}\left(x + e^x\right)^{1/x}$`,
        t`(a) $0^0$; $1$  (b) $\infty^0$; $e$`,
        t`(a) $0^0$. $\ln y = x\ln\sin x = \frac{\ln\sin x}{1/x}$, type $\frac{-\infty}{\infty}$. L'H: $\frac{\cos x/\sin x}{-1/x^2} = -\frac{x}{\sin x}\cdot x\cos x \to -1\cdot 0 = 0$. By continuity of $e^t$, $y \to e^0 = 1$.
(b) $\infty^0$. $\ln y = \frac{\ln(x + e^x)}{x}$, type $\frac{\infty}{\infty}$. L'H: $\frac{1 + e^x}{x + e^x}$, again $\frac{\infty}{\infty}$; L'H: $\frac{e^x}{1 + e^x} = \frac{1}{e^{-x} + 1} \to 1$. So $y \to e$.`],
    ["lhop", 6, [57, 58], t`Name each indeterminate form, then evaluate:
(a) $\displaystyle\lim_{x\to 1} x^{1/(1 - x)}$  (b) $\displaystyle\lim_{x\to 0}\left(\frac{1}{x} - \frac{1}{\ln(1 + x)}\right)$`,
        t`(a) $1^\infty$; $e^{-1}$  (b) $\infty - \infty$; $-\tfrac{1}{2}$`,
        t`(a) $1^\infty$. $\ln y = \frac{\ln x}{1 - x}$, type $\frac{0}{0}$. L'H: $\frac{1/x}{-1} \to -1$. So $y \to e^{-1}$.
(b) $\infty - \infty$. Combine: $\frac{\ln(1 + x) - x}{x\ln(1 + x)}$, type $\frac{0}{0}$. L'H: $\frac{\frac{1}{1 + x} - 1}{\ln(1 + x) + \frac{x}{1 + x}}$. Multiply top and bottom by $1 + x$: $\frac{-x}{(1 + x)\ln(1 + x) + x}$, still $\frac{0}{0}$. L'H: $\frac{-1}{\ln(1 + x) + 1 + 1} \to -\frac{1}{2}$.`],
    ["lhop", 5, [58, 15], t`(a) Evaluate $\displaystyle\lim_{x\to\infty}\frac{x + \sin x}{x}$. What happens if you apply L'Hôpital's Rule, and why is there no contradiction?
(b) Same for $\displaystyle\lim_{x\to 0}\frac{x^2\sin(1/x)}{\sin x}$.`,
        t`(a) $1$  (b) $0$. In both, L'H's hypothesis that $\lim f'/g'$ exists fails.`,
        t`(a) $\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x} \to 1$ (Squeeze: $|\frac{\sin x}{x}| \le \frac{1}{x}$). L'H gives $\frac{1 + \cos x}{1}$, which has no limit. L'H only says something when $\lim\frac{f'}{g'}$ exists (or is $\pm\infty$); if it doesn't, the rule is silent.
(b) $\frac{x^2\sin(1/x)}{\sin x} = \frac{x}{\sin x}\cdot x\sin\frac{1}{x} \to 1\cdot 0 = 0$ (FTL, Squeeze). L'H gives $\frac{2x\sin(1/x) - \cos(1/x)}{\cos x}$, which has no limit as $x \to 0$. No contradiction, same reason.`],
    ["lhop", 6, [58, 57], t`Find constants $a, b$ such that $\displaystyle\lim_{x\to 0}\frac{\sin 3x + ax + bx^3}{x^3} = 0$. (Use L'Hôpital's Rule, justifying each application.)`,
        t`$a = -3$, $b = \tfrac{9}{2}$`,
        t`Type $\frac{0}{0}$. L'H: $\lim\frac{3\cos 3x + a + 3bx^2}{3x^2}$. The denominator $\to 0$, so for a finite limit the numerator must $\to 0$: $3 + a = 0$, $a = -3$.
Now type $\frac{0}{0}$; L'H: $\lim\frac{-9\sin 3x + 6bx}{6x} = \lim\left(-\frac{9}{2}\cdot\frac{\sin 3x}{3x} + b\right) = -\frac{9}{2} + b$ (FTL).
Setting this to $0$: $b = \frac{9}{2}$. Each L'H step is valid because the next limit exists.`],
    ["apps", 10, [59, 22, 19, 53, 54, 57, 58], t`Sketch $f(x) = xe^{1/x}$. Find: domain, all asymptotes (including one-sided behaviour at $0$ and any oblique asymptote), intervals of increase/decrease, local extrema, concavity, and inflection points.`,
        t`VA $x = 0$ (from the right only; $f \to 0$ from the left); oblique asymptote $y = x + 1$; increasing on $(-\infty, 0)$ and $(1, \infty)$, decreasing on $(0, 1)$; local min $(1, e)$; concave down on $(-\infty, 0)$, up on $(0, \infty)$; no POI.`,
        t`Domain $x \ne 0$; no intercepts ($f(x) \ne 0$).
At $0$: let $t = \frac{1}{x}$. $x \to 0^+$: $f = \frac{e^t}{t}$ with $t \to \infty$, type $\frac{\infty}{\infty}$, L'H: $e^t \to \infty$. So VA $x = 0$, $f \to +\infty$. $x \to 0^-$: $t \to -\infty$, $\frac{e^t}{t} \to \frac{0}{-\infty} = 0$.
At $\pm\infty$: $f(x) - x = x(e^{1/x} - 1) = \frac{e^t - 1}{t} \to 1$ (type $\frac{0}{0}$, L'H). Oblique asymptote $y = x + 1$ both ways (no HA).
$f'(x) = e^{1/x} + xe^{1/x}\left(-\frac{1}{x^2}\right) = e^{1/x}\frac{x - 1}{x}$. Positive on $(-\infty, 0)$ and $(1, \infty)$, negative on $(0, 1)$: local min $f(1) = e$.
$f''(x) = \frac{e^{1/x}}{x^3}$ (differentiate $e^{1/x}(1 - \frac{1}{x})$: $-\frac{e^{1/x}}{x^2}(1 - \frac{1}{x}) + \frac{e^{1/x}}{x^2}$). Concave down for $x < 0$, up for $x > 0$. Concavity changes only across $0$, which is not in the domain: no POI.`],
    ["apps", 10, [59, 53, 54, 55, 44], t`Sketch $f(x) = x^{2/3}(6 - x)^{1/3}$. Find all critical points (with the type of tangent at each), local extrema, concavity, inflection points and any oblique asymptote. You may use $f''(x) = \dfrac{-8}{x^{4/3}(6 - x)^{5/3}}$.`,
        t`Critical points $0$ (cusp, local min $0$), $4$ (local max $2\sqrt[3]{4}$), $6$ (vertical tangent); concave down on $(-\infty, 0)$ and $(0, 6)$, up on $(6, \infty)$; POI $(6, 0)$; asymptote $y = 2 - x$.`,
        t`Logarithmic differentiation: $\frac{f'}{f} = \frac{2}{3x} - \frac{1}{3(6 - x)} = \frac{4 - x}{x(6 - x)}$, so $f'(x) = \frac{4 - x}{x^{1/3}(6 - x)^{2/3}}$.
Critical points: $4$ ($f' = 0$); $0$ and $6$ ($f'$ does not exist).
Signs: $(6 - x)^{2/3} > 0$. $x < 0$: $\frac{+}{-} < 0$. $0 < x < 4$: $> 0$. $4 < x < 6$: $< 0$. $x > 6$: $< 0$.
FDT: local min $f(0) = 0$; at $0$, $f' \to -\infty$ from the left and $+\infty$ from the right: a cusp. Local max $f(4) = 4^{2/3}2^{1/3} = 2\sqrt[3]{4} = 2^{5/3}$. At $6$, $f' \to -\infty$ from both sides: vertical tangent, not an extremum.
Concavity: $x^{4/3} > 0$; $(6 - x)^{5/3} > 0$ for $x < 6$ and $< 0$ for $x > 6$. So $f'' < 0$ on $(-\infty, 0)$ and $(0, 6)$, $f'' > 0$ on $(6, \infty)$. POI at $(6, 0)$ ($f$ continuous, concavity changes). $0$ is not a POI (no change).
Asymptote: $f(x) = -x\left(1 - \frac{6}{x}\right)^{1/3}$ for $x \ne 0$. $f(x) + x = x\left(1 - (1 - \frac{6}{x})^{1/3}\right) = \frac{1 - (1 - 6t)^{1/3}}{t}$ with $t = \frac{1}{x} \to 0$; L'H: $\frac{2(1 - 6t)^{-2/3}}{1} \to 2$. So $y = 2 - x$ as $x \to \pm\infty$.`],
    ["apps", 6, [60, 45, 42], t`Find the dimensions of the right circular cylinder of largest volume that can be inscribed in a sphere of radius $R$. Justify that your answer is the global max.`,
        t`$h = \tfrac{2R}{\sqrt3}$, $r = R\sqrt{\tfrac23}$, $V = \tfrac{4\pi R^3}{3\sqrt3}$`,
        t`With height $h$ and radius $r$: $r^2 + \frac{h^2}{4} = R^2$, so $V(h) = \pi h\left(R^2 - \frac{h^2}{4}\right)$ for $h \in [0, 2R]$.
$V$ is continuous on the closed interval $[0, 2R]$, so the EVT applies. $V'(h) = \pi\left(R^2 - \frac{3h^2}{4}\right) = 0 \Rightarrow h = \frac{2R}{\sqrt 3}$.
Closed Interval Method: $V(0) = V(2R) = 0$ and $V\left(\frac{2R}{\sqrt 3}\right) = \pi\frac{2R}{\sqrt 3}\cdot\frac{2R^2}{3} = \frac{4\pi R^3}{3\sqrt 3} > 0$. So that is the global max, with $r^2 = R^2 - \frac{R^2}{3} = \frac{2R^2}{3}$.`],
    ["apps", 7, [60, 45, 51], t`A river is $2$ km wide. A cable runs from point $A$ on one bank to point $B$ on the other bank, $6$ km downstream. It goes underwater in a straight line to a point $P$ on the far bank, then along the bank to $B$. Cost per km (in thousands of dollars): 5 underwater, 3 on land.
(a) Where should $P$ be to minimize cost?
(b) What if land cable instead costs 6 per km?`,
        t`(a) $1.5$ km downstream (cost 26 thousand). (b) $P = B$: all underwater.`,
        t`Let $P$ be $y$ km downstream, $0 \le y \le 6$. Cost $C(y) = 5\sqrt{4 + y^2} + 3(6 - y)$.
(a) $C'(y) = \frac{5y}{\sqrt{4 + y^2}} - 3 = 0 \Rightarrow 25y^2 = 9(4 + y^2) \Rightarrow y = \frac{3}{2}$.
Closed Interval Method: $C(0) = 28$, $C(\frac{3}{2}) = 5\cdot\frac{5}{2} + 3\cdot\frac{9}{2} = 26$, $C(6) = 5\sqrt{40} \approx 31.6$. Minimum at $y = 1.5$.
(b) $C(y) = 5\sqrt{4 + y^2} + 6(6 - y)$, $C'(y) = \frac{5y}{\sqrt{4 + y^2}} - 6 < 5 - 6 < 0$ (since $\frac{y}{\sqrt{4 + y^2}} < 1$). So $C$ is strictly decreasing on $[0, 6]$ (Decreasing Function Theorem) and the minimum is at $y = 6$: cost $5\sqrt{40} = 10\sqrt{10} \approx 31.6$.`],
    ["apps", 6, [60, 55, 41], t`A closed cylindrical can must hold $1000$ cm³. Find the radius and height that minimize the surface area, and prove it is a global minimum on $(0, \infty)$.`,
        t`$r = \sqrt[3]{500/\pi}$, $h = 2r$`,
        t`$\pi r^2h = 1000 \Rightarrow h = \frac{1000}{\pi r^2}$. $A(r) = 2\pi r^2 + 2\pi rh = 2\pi r^2 + \frac{2000}{r}$, $r > 0$.
$A'(r) = 4\pi r - \frac{2000}{r^2} = \frac{4\pi r^3 - 2000}{r^2}$, zero at $r_0 = \sqrt[3]{500/\pi}$.
$A' < 0$ on $(0, r_0)$ and $A' > 0$ on $(r_0, \infty)$, so $A$ decreases then increases: $r_0$ is the global min on the open interval (EVT doesn't apply here, so this sign argument is needed).
$h = \frac{1000}{\pi r_0^2} = \frac{2\cdot 500}{\pi r_0^2} = \frac{2\pi r_0^3}{\pi r_0^2} = 2r_0$.`],

    // ---- filling the remaining Chapter 2 gaps ----
    ["lim", 6, [11], t`(a) Using the $\varepsilon$–$\delta$ definition, prove $\displaystyle\lim_{x\to 4}\frac{1}{\sqrt x} = \frac{1}{2}$.
(b) Prove from the definition: if $\lim_{x\to a} f(x) = L > 0$, then there is $\delta > 0$ with $f(x) > 0$ whenever $0 < |x - a| < \delta$.`,
        t`(a) $\delta = \min\{3, 6\varepsilon\}$  (b) Use $\varepsilon = L/2$.`,
        t`(a) $\left|\frac{1}{\sqrt x} - \frac{1}{2}\right| = \frac{|2 - \sqrt x|}{2\sqrt x} = \frac{|4 - x|}{2\sqrt x(2 + \sqrt x)}$.
If $|x - 4| < 3$ then $x > 1$, so $\sqrt x > 1$ and $2\sqrt x(2 + \sqrt x) > 6$: the difference is $< \frac{|x - 4|}{6}$.
Given $\varepsilon > 0$, let $\delta = \min\{3, 6\varepsilon\}$. Then $0 < |x - 4| < \delta$ gives a difference $< \varepsilon$. $\blacksquare$
(b) Take $\varepsilon = \frac{L}{2}$: there is $\delta > 0$ with $|f(x) - L| < \frac{L}{2}$ for $0 < |x - a| < \delta$, so $f(x) > \frac{L}{2} > 0$. $\blacksquare$`],
    ["lim", 5, [14, 22, 16], t`For which $c$ does $\displaystyle\lim_{x\to 2}\frac{x^2 + cx - 6}{x^2 - 4}$ exist? Find it, and for the other values of $c$ describe the behaviour near $x = 2$. Also find all vertical asymptotes when the limit exists.`,
        t`Only $c = 1$, limit $\tfrac54$; otherwise one-sided limits are $\pm\infty$. For $c = 1$, VA $x = -2$ only.`,
        t`The denominator vanishes at $2$. If the numerator doesn't ($4 + 2c - 6 \ne 0$, i.e. $c \ne 1$), then near $2$ the quotient is (non-zero)/(small), and $x^2 - 4$ changes sign at $2$, so the one-sided limits are $+\infty$ and $-\infty$: no limit, VA $x = 2$.
If $c = 1$: $\frac{(x + 3)(x - 2)}{(x + 2)(x - 2)} = \frac{x + 3}{x + 2} \to \frac{5}{4}$.
For $c = 1$: at $x = -2$ the numerator is $4 - 2 - 6 = -4 \ne 0$, so $x = -2$ is a VA. At $x = 2$ there is a hole, not an asymptote.`],
    ["lim", 5, [14, 20, 19, 22], t`Find $a, b, c$ such that $f(x) = \dfrac{ax^2 + bx + c}{x^2 - 1}$ has horizontal asymptote $y = 2$ and $\lim_{x\to 1} f(x) = 3$. Then find every vertical asymptote of $f$.`,
        t`$a = 2$, $b = 2$, $c = -4$; VA $x = -1$.`,
        t`Rational limit at infinity (equal degrees): HA $y = a$, so $a = 2$.
For $\lim_{x\to 1}$ to be finite, the numerator must vanish at $1$, so it factors as $(x - 1)(2x + k)$. Then $f(x) = \frac{2x + k}{x + 1}$ for $x \ne \pm 1$, and $\lim_{x\to 1} f = \frac{2 + k}{2} = 3 \Rightarrow k = 4$.
Numerator $(x - 1)(2x + 4) = 2x^2 + 2x - 4$: $a = 2$, $b = 2$, $c = -4$.
At $x = -1$ the numerator is $2 - 2 - 4 = -4 \ne 0$: VA $x = -1$. At $x = 1$: a hole.`],
    ["lim", 6, [21, 20, 24, 13], t`Using the FLL (no L'Hôpital), evaluate:
(a) $\displaystyle\lim_{x\to\infty} x\ln\left(1 + \frac{3}{x}\right)$  (b) $\displaystyle\lim_{x\to\infty}\left(\frac{x^2 + 1}{x^2 - 2}\right)^{x^2}$  (c) $\displaystyle\lim_{x\to 0}\frac{\log_2(1 + x)}{x}$`,
        t`(a) $3$  (b) $e^3$  (c) $\tfrac{1}{\ln 2}$`,
        t`(a) $u = \frac{3}{x} \to 0^+$: $x\ln(1 + \frac{3}{x}) = 3\cdot\frac{\ln(1 + u)}{u} \to 3$.
(b) $\frac{x^2 + 1}{x^2 - 2} = 1 + \frac{3}{x^2 - 2}$. Let $u = \frac{3}{x^2 - 2} \to 0^+$. Then $x^2\ln(1 + u) = \frac{\ln(1 + u)}{u}\cdot\frac{3x^2}{x^2 - 2} \to 1\cdot 3 = 3$ (rational limit at infinity). By continuity of $e^t$ (compositions), the limit is $e^3$.
(c) $\log_2(1 + x) = \frac{\ln(1 + x)}{\ln 2}$, so the limit is $\frac{1}{\ln 2}$.`],
    ["lim", 5, [21, 18, 24], t`Without L'Hôpital's Rule, evaluate:
(a) $\displaystyle\lim_{x\to 0}\frac{\ln(\cos x)}{x^2}$  (b) $\displaystyle\lim_{x\to 0}(\cos x)^{1/x^2}$`,
        t`(a) $-\tfrac{1}{2}$  (b) $e^{-1/2}$`,
        t`(a) Let $u = \cos x - 1$; $u \to 0$ and $u \ne 0$ for $0 < |x| < 2\pi$. Then $\frac{\ln(\cos x)}{x^2} = \frac{\ln(1 + u)}{u}\cdot\frac{\cos x - 1}{x^2}$.
FLL: $\frac{\ln(1 + u)}{u} \to 1$. FTL: $\frac{\cos x - 1}{x^2} = -\frac{2\sin^2(x/2)}{x^2} = -\frac{1}{2}\left(\frac{\sin(x/2)}{x/2}\right)^2 \to -\frac{1}{2}$. So the limit is $-\frac{1}{2}$.
(b) $(\cos x)^{1/x^2} = e^{\ln(\cos x)/x^2} \to e^{-1/2}$ by (a) and continuity of $e^t$.`],
    ["cont", 6, [28, 25], t`Let $f(x) = \cos x - x$.
(a) Do four steps of the Bisection Method on $[0, 1]$ (4 decimal places) and give the final interval.
(b) If the midpoint of the final interval is used as the estimate, how many steps guarantee an error of at most $10^{-3}$?`,
        t`(a) $[0.6875, 0.75]$  (b) $9$`,
        t`$f$ is continuous on $[0, 1]$ with $f(0) = 1 > 0$, $f(1) \approx -0.4597 < 0$.
$f(0.5) \approx 0.3776 > 0 \Rightarrow [0.5, 1]$. $f(0.75) \approx -0.0183 < 0 \Rightarrow [0.5, 0.75]$. $f(0.625) \approx 0.1860 > 0 \Rightarrow [0.625, 0.75]$. $f(0.6875) \approx 0.0853 > 0 \Rightarrow [0.6875, 0.75]$.
(b) After $n$ steps the interval has length $2^{-n}$, and its midpoint is within $2^{-(n+1)}$ of the root. Need $2^{n+1} \ge 1000$: $2^{10} = 1024$, so $n + 1 = 10$, $n = 9$.`],
    ["cont", 7, [28, 8, 12, 23], t`Let $f$ be continuous on $[a, b]$ with $f(a) < 0 < f(b)$. The Bisection Method produces intervals $[a_n, b_n]$ with $f(a_n) \le 0 \le f(b_n)$ and $b_n - a_n = \frac{b - a}{2^n}$.
Prove that $(a_n)$ and $(b_n)$ converge to the same $c$, and that $f(c) = 0$.`,
        t`MCT for $(a_n)$, $(b_n)$; length $\to 0$; continuity via sequences.`,
        t`Each step keeps one half, so $a_n$ is non-decreasing, $b_n$ is non-increasing, and $a \le a_n \le b_n \le b$.
$(a_n)$ is non-decreasing and bounded above by $b$, so by the MCT $a_n \to c$. Likewise $(b_n)$ is non-increasing and bounded below, so $b_n \to d$. Then $d - c = \lim(b_n - a_n) = \lim\frac{b - a}{2^n} = 0$, so $c = d$, and $c \in [a, b]$.
$f$ is continuous at $c$, so (sequential characterization) $f(a_n) \to f(c)$ and $f(b_n) \to f(c)$. Limits preserve inequalities: $f(c) = \lim f(a_n) \le 0$ and $f(c) = \lim f(b_n) \ge 0$. Hence $f(c) = 0$. $\blacksquare$`],
];

export default rows;
