import type { Row } from "./row";

const t = String.raw;

// Absolute values (12) and sequences (26)
const rows: Row[] = [
    ["abs", 4, t`Solve $|2x - 3| \le |x + 1|$.`, t`$\frac{2}{3} \le x \le 4$`,
        t`Both sides are non-negative, so square: $4x^2 - 12x + 9 \le x^2 + 2x + 1$, i.e. $3x^2 - 14x + 8 \le 0$.
Factor: $(3x - 2)(x - 4) \le 0$, so $\frac{2}{3} \le x \le 4$.`],
    ["abs", 4, t`Solve $|x - 1| + |x + 2| < 5$.`, t`$-3 < x < 2$`,
        t`Split at $x = -2$ and $x = 1$.
$x \ge 1$: $2x + 1 < 5 \Rightarrow x < 2$, giving $[1, 2)$.
$-2 \le x < 1$: the sum is $(1 - x) + (x + 2) = 3 < 5$, always true.
$x < -2$: $-2x - 1 < 5 \Rightarrow x > -3$, giving $(-3, -2)$.
Together: $(-3, 2)$.`],
    ["abs", 5, t`Solve $|x^2 - 4| < 3x$.`, t`$1 < x < 4$`,
        t`The right side must be positive, so $x > 0$.
If $x \ge 2$: $x^2 - 4 < 3x \iff (x - 4)(x + 1) < 0 \iff x < 4$, giving $[2, 4)$.
If $0 < x < 2$: $4 - x^2 < 3x \iff (x + 4)(x - 1) > 0 \iff x > 1$, giving $(1, 2)$.
Together: $(1, 4)$.`],
    ["abs", 4, t`Prove that $|a + b| \ge |a| - |b|$ for all real $a, b$.`, t`Follows from the triangle inequality applied to $a = (a + b) + (-b)$.`,
        t`By the triangle inequality, $|a| = |(a + b) + (-b)| \le |a + b| + |-b| = |a + b| + |b|$.
Subtracting $|b|$ gives $|a| - |b| \le |a + b|$. $\blacksquare$`],
    ["abs", 5, t`Prove that $\big||x| - |y|\big| \le |x - y|$ for all real $x, y$.`, t`Show $|x| - |y| \le |x - y|$ and $|y| - |x| \le |x - y|$.`,
        t`$|x| = |(x - y) + y| \le |x - y| + |y|$, so $|x| - |y| \le |x - y|$.
Swapping the roles of $x$ and $y$: $|y| - |x| \le |y - x| = |x - y|$.
Since $\big||x| - |y|\big|$ is one of $\pm(|x| - |y|)$, it is at most $|x - y|$. $\blacksquare$`],
    ["abs", 4, t`Solve $\dfrac{|x + 3|}{|x - 1|} \ge 2$.`, t`$-\frac{1}{3} \le x \le 5$, $x \ne 1$`,
        t`For $x \ne 1$ the inequality is $|x + 3| \ge 2|x - 1|$. Square: $x^2 + 6x + 9 \ge 4x^2 - 8x + 4$, so $3x^2 - 14x - 5 \le 0$.
Factor: $(3x + 1)(x - 5) \le 0$, so $-\frac{1}{3} \le x \le 5$. Exclude $x = 1$.`],
    ["abs", 3, t`Show that if $|x - 2| < 1$ then $|x^2 - 4| < 5|x - 2|$.`, t`Bound $|x + 2| < 5$.`,
        t`$|x + 2| = |(x - 2) + 4| \le |x - 2| + 4 < 1 + 4 = 5$.
So $|x^2 - 4| = |x - 2|\,|x + 2| < 5|x - 2|$. $\blacksquare$`],
    ["abs", 5, t`Suppose $|x - 3| < 1$. Find a constant $M$ such that $\left|\frac{1}{x} - \frac{1}{3}\right| \le M|x - 3|$.`, t`$M = \frac{1}{6}$ works.`,
        t`$\left|\frac{1}{x} - \frac{1}{3}\right| = \frac{|3 - x|}{3|x|}$.
From $|x - 3| < 1$ we get $2 < x < 4$, so $\frac{1}{3|x|} < \frac{1}{6}$.
Hence $\left|\frac{1}{x} - \frac{1}{3}\right| \le \frac{1}{6}|x - 3|$.`],
    ["abs", 4, t`Solve $|3 - 2x| > x + 4$.`, t`$x < -\frac{1}{3}$ or $x > 7$`,
        t`If $x \le \frac{3}{2}$: $3 - 2x > x + 4 \Rightarrow x < -\frac{1}{3}$.
If $x > \frac{3}{2}$: $2x - 3 > x + 4 \Rightarrow x > 7$.
So $x < -\frac{1}{3}$ or $x > 7$.`],
    ["seq", 5, t`Let $S = \left\{\frac{n - 1}{n} : n \in \mathbb{N}\right\}$. Find $\sup S$ and $\inf S$, and prove your claim about $\sup S$.`, t`$\sup S = 1$ (not attained), $\inf S = 0$ (attained at $n = 1$).`,
        t`Every element is $1 - \frac{1}{n} < 1$, so $1$ is an upper bound.
If $u < 1$, pick $n > \frac{1}{1 - u}$. Then $1 - \frac{1}{n} > 1 - (1 - u) = u$, so $u$ is not an upper bound. Hence $\sup S = 1$, and it is not attained since $\frac{1}{n} > 0$.
The elements increase with $n$, so the least one is $0$ (at $n = 1$): $\inf S = \min S = 0$.`],
    ["abs", 4, t`Prove: if $|x - a| < \frac{\varepsilon}{2}$ and $|y - b| < \frac{\varepsilon}{2}$, then $|(x + y) - (a + b)| < \varepsilon$.`, t`Triangle inequality.`,
        t`$|(x + y) - (a + b)| = |(x - a) + (y - b)| \le |x - a| + |y - b| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. $\blacksquare$`],
    ["abs", 5, t`Solve $\big||x - 2| - 3\big| \le 1$.`, t`$x \in [-2, 0] \cup [4, 6]$`,
        t`$\big||x - 2| - 3\big| \le 1 \iff 2 \le |x - 2| \le 4$.
So $x - 2 \in [-4, -2] \cup [2, 4]$, i.e. $x \in [-2, 0] \cup [4, 6]$.`],

    // ---- sequences ----
    ["seq", 5, t`Use the definition of the limit to prove $\displaystyle\lim_{n\to\infty} \frac{3n + 1}{n + 2} = 3$.`, t`Take $N > \frac{5}{\varepsilon}$.`,
        t`$\left|\frac{3n + 1}{n + 2} - 3\right| = \frac{5}{n + 2} < \frac{5}{n}$.
Given $\varepsilon > 0$, choose $N > \frac{5}{\varepsilon}$. For $n > N$: $\frac{5}{n} < \frac{5}{N} < \varepsilon$. $\blacksquare$`],
    ["seq", 8, t`Let $a_1 = 2$ and $a_{n+1} = \frac{1}{2}\left(a_n + \frac{3}{a_n}\right)$. Prove that $(a_n)$ converges and find its limit.`, t`$\lim a_n = \sqrt{3}$`,
        t`All terms are positive (induction). By AM–GM, $a_{n+1} = \frac{1}{2}\left(a_n + \frac{3}{a_n}\right) \ge \sqrt{a_n\cdot\frac{3}{a_n}} = \sqrt{3}$, and $a_1 = 2 \ge \sqrt{3}$. So $a_n \ge \sqrt{3}$ for all $n$.
Then $a_{n+1} - a_n = \frac{3 - a_n^2}{2a_n} \le 0$, so the sequence is decreasing.
Decreasing and bounded below, so it converges by the Monotone Convergence Theorem, say to $L \ge \sqrt{3} > 0$.
Taking limits in the recursion: $L = \frac{1}{2}\left(L + \frac{3}{L}\right)$, so $L^2 = 3$ and $L = \sqrt{3}$.`],
    ["seq", 6, t`Let $a_1 = 2$ and $a_{n+1} = \frac{a_n + 6}{2}$. Prove that $(a_n)$ converges and find its limit.`, t`It converges to $6$.`,
        t`Bounded: if $a_n < 6$ then $a_{n+1} = \frac{a_n + 6}{2} < \frac{12}{2} = 6$; with $a_1 = 2 < 6$, induction gives $a_n < 6$ for all $n$.
Increasing: $a_{n+1} - a_n = \frac{6 - a_n}{2} > 0$.
By the Monotone Convergence Theorem $a_n \to L$, and $L = \frac{L + 6}{2}$ gives $L = 6$.`],
    ["seq", 8, t`Let $a_1 = 1$ and $a_{n+1} = \sqrt{2 + a_n}$. Prove that $(a_n)$ converges and find its limit.`, t`The limit is $2$.`,
        t`Bounded: $a_1 = 1 < 2$, and if $a_n < 2$ then $a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2$.
Increasing: $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$ since $0 < a_n < 2$, and both terms are positive, so $a_{n+1} > a_n$.
By the MCT, $a_n \to L$ with $L = \sqrt{2 + L}$, so $L^2 - L - 2 = (L - 2)(L + 1) = 0$. Since $L \ge a_1 > 0$, $L = 2$.`],
    ["seq", 8, t`Let $a_1 = 2$ and $a_{n+1} = 4 - \frac{3}{a_n}$. Prove that $(a_n)$ converges and find its limit.`, t`The limit is $3$.`,
        t`Claim: $2 \le a_n < 3$ and $(a_n)$ is increasing.
Upper bound: if $a_n < 3$ then $\frac{3}{a_n} > 1$, so $a_{n+1} < 3$.
Increasing: $a_{n+1} - a_n = 4 - \frac{3}{a_n} - a_n = -\frac{(a_n - 1)(a_n - 3)}{a_n} > 0$ for $1 < a_n < 3$.
By induction $2 = a_1 \le a_n < 3$ and the sequence increases, so by the MCT $a_n \to L$ with $L = 4 - \frac{3}{L}$, i.e. $(L - 1)(L - 3) = 0$. Since $L \ge 2$, $L = 3$.`],
    ["seq", 4, t`Find $\displaystyle\sum_{n=2}^{\infty} \frac{2^{n+1}}{5^{n}}$.`, t`$\frac{8}{15}$`,
        t`$\frac{2^{n+1}}{5^n} = 2\left(\frac{2}{5}\right)^n$: a geometric series with ratio $\frac{2}{5}$, $|r| < 1$, so it converges.
First term ($n = 2$): $2\cdot\frac{4}{25} = \frac{8}{25}$. Sum $= \frac{8/25}{1 - 2/5} = \frac{8}{25}\cdot\frac{5}{3} = \frac{8}{15}$.`],
    ["seq", 4, t`Find $\displaystyle\lim_{n\to\infty} n\sin\left(\frac{1}{n}\right)$.`, t`$1$`,
        t`Let $x = \frac{1}{n} \to 0^+$. Then $n\sin\frac{1}{n} = \frac{\sin x}{x} \to 1$.`],
    ["seq", 5, t`Find $\displaystyle\lim_{n\to\infty} \sqrt{n}\left(\sqrt{n + 1} - \sqrt{n}\right)$.`, t`$\frac{1}{2}$`,
        t`Multiply by the conjugate: $\sqrt{n}\cdot\frac{(n + 1) - n}{\sqrt{n + 1} + \sqrt{n}} = \frac{\sqrt{n}}{\sqrt{n + 1} + \sqrt{n}} = \frac{1}{\sqrt{1 + 1/n} + 1} \to \frac{1}{2}$.`],
    ["seq", 5, t`Prove that $\displaystyle\lim_{n\to\infty} \frac{n!}{n^n} = 0$.`, t`Squeeze between $0$ and $\frac{1}{n}$.`,
        t`$\frac{n!}{n^n} = \frac{1}{n}\cdot\frac{2}{n}\cdots\frac{n}{n}$. Every factor after the first is at most $1$, so $0 < \frac{n!}{n^n} \le \frac{1}{n}$.
Since $\frac{1}{n} \to 0$, the squeeze theorem gives the limit $0$. $\blacksquare$`],
    ["seq", 6, t`Suppose $a_n \to L$ with $L > 0$. Prove that $a_n > 0$ for all sufficiently large $n$.`, t`Use $\varepsilon = \frac{L}{2}$.`,
        t`Take $\varepsilon = \frac{L}{2} > 0$. There is $N$ with $|a_n - L| < \frac{L}{2}$ for $n > N$.
Then $a_n > L - \frac{L}{2} = \frac{L}{2} > 0$ for all $n > N$. $\blacksquare$`],
    ["seq", 6, t`Prove that every convergent sequence is bounded.`, t`Use $\varepsilon = 1$ and take a max over finitely many terms.`,
        t`Let $a_n \to L$. With $\varepsilon = 1$ there is $N$ such that $|a_n - L| < 1$, so $|a_n| < |L| + 1$, for $n > N$.
Let $M = \max\{|a_1|, \ldots, |a_N|, |L| + 1\}$. Then $|a_n| \le M$ for every $n$. $\blacksquare$`],
    ["seq", 5, t`Prove that the sequence $a_n = (-1)^n$ diverges.`, t`Suppose it converges to $L$ and use $\varepsilon = 1$.`,
        t`Suppose $a_n \to L$. With $\varepsilon = 1$, for large $n$ both $|1 - L| < 1$ (even $n$) and $|-1 - L| < 1$ (odd $n$).
Then $2 = |1 - (-1)| \le |1 - L| + |L + 1| < 2$, a contradiction. $\blacksquare$`],
    ["seq", 4, t`True or false: if $a_n b_n \to 0$, then $a_n \to 0$ or $b_n \to 0$. Justify.`, t`False.`,
        t`Counterexample: $a_n = 1, 0, 1, 0, \ldots$ and $b_n = 0, 1, 0, 1, \ldots$. Then $a_n b_n = 0$ for all $n$, but neither sequence converges to $0$ (neither converges at all).`],
    ["seq", 5, t`Find all $x$ for which $\displaystyle\sum_{n=0}^{\infty}\left(\frac{2x - 1}{3}\right)^n$ converges, and find its sum for those $x$.`, t`Converges for $-1 < x < 2$, with sum $\frac{3}{4 - 2x}$.`,
        t`A geometric series converges exactly when its ratio $r$ satisfies $|r| < 1$ (otherwise the terms don't tend to $0$).
$\left|\frac{2x - 1}{3}\right| < 1 \iff -3 < 2x - 1 < 3 \iff -1 < x < 2$.
Then the sum is $\frac{1}{1 - r} = \frac{1}{1 - \frac{2x - 1}{3}} = \frac{3}{4 - 2x}$.`],
    ["seq", 4, t`Give an example of a sequence such that $|a_n|$ converges but $a_n$ does not.`, t`$a_n = (-1)^n$.`,
        t`$a_n = (-1)^n$: $|a_n| = 1 \to 1$, but $a_n$ alternates between $1$ and $-1$ and diverges.`],
    ["seq", 6, t`Let $a_1 = 1$ and $a_{n+1} = \frac{a_n}{1 + a_n}$. Find a formula for $a_n$ and its limit.`, t`$a_n = \frac{1}{n} \to 0$`,
        t`All terms are positive. Take reciprocals: $\frac{1}{a_{n+1}} = \frac{1 + a_n}{a_n} = \frac{1}{a_n} + 1$.
So $\frac{1}{a_n} = \frac{1}{a_1} + (n - 1) = n$, giving $a_n = \frac{1}{n} \to 0$.`],
    ["seq", 5, t`Find $\displaystyle\lim_{n\to\infty} \left(\frac{n}{n + 3}\right)^n$.`, t`$e^{-3}$`,
        t`$\left(\frac{n}{n + 3}\right)^n = \left(1 + \frac{3}{n}\right)^{-n} = \frac{1}{(1 + 3/n)^n} \to \frac{1}{e^3}$.`],
    ["seq", 3, t`Does $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2n^2 + 1}$ converge? Justify.`, t`No: the terms tend to $\frac{1}{2} \ne 0$.`,
        t`$\frac{n^2}{2n^2 + 1} = \frac{1}{2 + 1/n^2} \to \frac{1}{2}$. The terms of a convergent series must tend to $0$, so by the Divergence Test the series diverges.`],
    ["seq", 6, t`Suppose $a_{2n} \to L$ and $a_{2n-1} \to L$. Prove that $a_n \to L$.`, t`Take $N = \max(2N_1, 2N_2 - 1)$.`,
        t`Let $\varepsilon > 0$. Choose $N_1$ with $|a_{2k} - L| < \varepsilon$ for $k \ge N_1$, and $N_2$ with $|a_{2k-1} - L| < \varepsilon$ for $k \ge N_2$.
Let $N = \max(2N_1, 2N_2 - 1)$ and $n \ge N$. If $n = 2k$ is even then $k \ge N_1$; if $n = 2k - 1$ is odd then $k \ge N_2$. Either way $|a_n - L| < \varepsilon$. $\blacksquare$`],
    ["seq", 7, t`Prove that if $a_n \to L$ then $a_n^2 \to L^2$.`, t`$|a_n^2 - L^2| = |a_n - L||a_n + L|$ with $|a_n + L|$ bounded.`,
        t`Convergent sequences are bounded: $|a_n| \le M$ for all $n$. Then $|a_n + L| \le M + |L|$.
Given $\varepsilon > 0$, pick $N$ with $|a_n - L| < \frac{\varepsilon}{M + |L| + 1}$ for $n > N$.
Then $|a_n^2 - L^2| = |a_n - L||a_n + L| < \frac{\varepsilon (M + |L|)}{M + |L| + 1} < \varepsilon$. $\blacksquare$`],
    ["seq", 8, t`Let $a_1 = 0$ and $a_{n+1} = \frac{a_n^2 + 2}{3}$. Prove that $(a_n)$ converges and find its limit.`, t`The limit is $1$.`,
        t`Claim: $0 \le a_n < 1$. True for $n = 1$; if $0 \le a_n < 1$ then $\frac{2}{3} \le a_{n+1} < \frac{1 + 2}{3} = 1$.
Increasing: $a_{n+1} - a_n = \frac{a_n^2 - 3a_n + 2}{3} = \frac{(a_n - 1)(a_n - 2)}{3} > 0$ since both factors are negative.
By the MCT $a_n \to L \le 1$, with $3L = L^2 + 2$, so $L \in \{1, 2\}$. Hence $L = 1$.`],
    ["seq", 5, t`Find $\displaystyle\lim_{n\to\infty} \left(1 + \frac{1}{n^2}\right)^n$.`, t`$1$`,
        t`Take logs: $n\ln\left(1 + \frac{1}{n^2}\right)$. Using $0 \le \ln(1 + x) \le x$ for $x \ge 0$: $0 \le n\ln\left(1 + \frac{1}{n^2}\right) \le \frac{n}{n^2} = \frac{1}{n} \to 0$.
So the log tends to $0$ and the limit is $e^0 = 1$.`],
    ["seq", 6, t`Prove that $a_n = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots + \frac{1}{n^2}$ converges.`, t`Increasing and bounded above by $2$.`,
        t`$(a_n)$ is increasing since each new term is positive.
For $k \ge 2$, $\frac{1}{k^2} \le \frac{1}{k(k - 1)} = \frac{1}{k - 1} - \frac{1}{k}$. Telescoping:
$$a_n \le 1 + \left(1 - \frac{1}{n}\right) < 2.$$
By the Monotone Convergence Theorem, $(a_n)$ converges. $\blacksquare$`],
    ["seq", 6, t`Let $H_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$. Prove that $(H_n)$ diverges.`, t`Group terms in blocks of length $2^{j-1}$.`,
        t`The block $\frac{1}{2^{j-1} + 1} + \cdots + \frac{1}{2^j}$ has $2^{j-1}$ terms, each $\ge \frac{1}{2^j}$, so it is $\ge \frac{1}{2}$.
$H_{2^k} = 1 + \sum_{j=1}^{k}(\text{block } j) \ge 1 + \frac{k}{2}$.
So $(H_n)$ is unbounded; since convergent sequences are bounded, it diverges. $\blacksquare$`],
    ["seq", 5, t`Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n + 2)}$.`, t`$\frac{3}{4}$`,
        t`$\frac{1}{n(n + 2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n + 2}\right)$, so the partial sums telescope:
$S_N = \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{N + 1} - \frac{1}{N + 2}\right) \to \frac{1}{2}\cdot\frac{3}{2} = \frac{3}{4}$.`],
    ["seq", 5, t`Find $\displaystyle\lim_{n\to\infty} \frac{3n + \sin n}{n + \cos n}$.`, t`$3$`,
        t`Divide by $n$: $\frac{3 + \frac{\sin n}{n}}{1 + \frac{\cos n}{n}}$. Since $\left|\frac{\sin n}{n}\right|, \left|\frac{\cos n}{n}\right| \le \frac{1}{n} \to 0$, the limit is $\frac{3}{1} = 3$.`],
];

export default rows;
