import type { Row } from "./row";

const t = String.raw;

// Limits (26) and continuity (18)
const rows: Row[] = [
    ["lim", 5, t`Use the $\varepsilon$–$\delta$ definition to prove $\displaystyle\lim_{x\to 2}(3x - 1) = 5$.`, t`$\delta = \frac{\varepsilon}{3}$`,
        t`Let $\varepsilon > 0$ and set $\delta = \frac{\varepsilon}{3}$. If $0 < |x - 2| < \delta$, then
$$|(3x - 1) - 5| = 3|x - 2| < 3\delta = \varepsilon. \ \blacksquare$$`],
    ["lim", 7, t`Use the $\varepsilon$–$\delta$ definition to prove $\displaystyle\lim_{x\to 3} x^2 = 9$.`, t`$\delta = \min\left(1, \frac{\varepsilon}{7}\right)$`,
        t`$|x^2 - 9| = |x - 3||x + 3|$. If $|x - 3| < 1$ then $2 < x < 4$, so $|x + 3| < 7$.
Let $\delta = \min\left(1, \frac{\varepsilon}{7}\right)$. If $0 < |x - 3| < \delta$, then $|x^2 - 9| < 7|x - 3| < 7\cdot\frac{\varepsilon}{7} = \varepsilon$. $\blacksquare$`],
    ["lim", 7, t`Use the $\varepsilon$–$\delta$ definition to prove $\displaystyle\lim_{x\to 1}\frac{1}{x} = 1$.`, t`$\delta = \min\left(\frac{1}{2}, \frac{\varepsilon}{2}\right)$`,
        t`$\left|\frac{1}{x} - 1\right| = \frac{|x - 1|}{|x|}$. If $|x - 1| < \frac{1}{2}$ then $|x| > \frac{1}{2}$, so $\frac{1}{|x|} < 2$.
Let $\delta = \min\left(\frac{1}{2}, \frac{\varepsilon}{2}\right)$. If $0 < |x - 1| < \delta$, then $\left|\frac{1}{x} - 1\right| < 2|x - 1| < \varepsilon$. $\blacksquare$`],
    ["lim", 6, t`Use the $\varepsilon$–$\delta$ definition to prove $\displaystyle\lim_{x\to 4}\sqrt{x} = 2$.`, t`$\delta = \min(4, 2\varepsilon)$`,
        t`For $x \ge 0$: $|\sqrt{x} - 2| = \frac{|x - 4|}{\sqrt{x} + 2} \le \frac{|x - 4|}{2}$.
Let $\delta = \min(4, 2\varepsilon)$ (the $4$ keeps $x \ge 0$). If $0 < |x - 4| < \delta$, then $|\sqrt{x} - 2| \le \frac{|x - 4|}{2} < \varepsilon$. $\blacksquare$`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to 0} x^2\sin\left(\frac{1}{x}\right)$.`, t`$0$`,
        t`$-x^2 \le x^2\sin\frac{1}{x} \le x^2$ for $x \ne 0$, and $\pm x^2 \to 0$. By the squeeze theorem the limit is $0$.`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to 9}\frac{\sqrt{x} - 3}{x - 9}$.`, t`$\frac{1}{6}$`,
        t`$x - 9 = (\sqrt{x} - 3)(\sqrt{x} + 3)$, so the expression is $\frac{1}{\sqrt{x} + 3} \to \frac{1}{6}$.`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to 0}\frac{\sqrt{1 + x} - \sqrt{1 - x}}{x}$.`, t`$1$`,
        t`Multiply by the conjugate: $\frac{(1 + x) - (1 - x)}{x(\sqrt{1 + x} + \sqrt{1 - x})} = \frac{2}{\sqrt{1 + x} + \sqrt{1 - x}} \to \frac{2}{2} = 1$.`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to 0}\frac{\tan(3x)}{\sin(5x)}$.`, t`$\frac{3}{5}$`,
        t`$\frac{\tan 3x}{\sin 5x} = \frac{\sin 3x}{3x}\cdot\frac{5x}{\sin 5x}\cdot\frac{1}{\cos 3x}\cdot\frac{3}{5} \to 1\cdot 1\cdot 1\cdot\frac{3}{5} = \frac{3}{5}$.`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to 0}\frac{1 - \cos x}{x\sin x}$.`, t`$\frac{1}{2}$`,
        t`$\frac{1 - \cos x}{x\sin x} = \frac{1 - \cos x}{x^2}\cdot\frac{x}{\sin x}$.
$\frac{1 - \cos x}{x^2} = \frac{\sin^2 x}{x^2(1 + \cos x)} \to \frac{1}{2}$ and $\frac{x}{\sin x} \to 1$, so the limit is $\frac{1}{2}$.`],
    ["lim", 5, t`Prove that $\displaystyle\lim_{x\to 0}\cos\left(\frac{1}{x}\right)$ does not exist.`, t`Two sequences $x_n \to 0$ give different limits of $\cos(1/x_n)$.`,
        t`Let $x_n = \frac{1}{2n\pi}$ and $y_n = \frac{1}{(2n + 1)\pi}$. Both tend to $0$ and are never $0$.
$\cos(1/x_n) = \cos(2n\pi) = 1$, but $\cos(1/y_n) = \cos((2n + 1)\pi) = -1$.
By the sequential characterization of limits, if the limit were $L$ then both sequences of values would tend to $L$. So the limit does not exist. $\blacksquare$`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to 2^+}\frac{x^2 - 4}{|x - 2|}$ and $\displaystyle\lim_{x\to 2^-}\frac{x^2 - 4}{|x - 2|}$. Does the two-sided limit exist?`, t`$4$ and $-4$; the two-sided limit does not exist.`,
        t`For $x > 2$: $|x - 2| = x - 2$, so the expression is $x + 2 \to 4$.
For $x < 2$: $|x - 2| = -(x - 2)$, so it is $-(x + 2) \to -4$.
The one-sided limits differ, so the two-sided limit does not exist.`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2 + 5x} - x\right)$.`, t`$\frac{5}{2}$`,
        t`Conjugate: $\frac{5x}{\sqrt{x^2 + 5x} + x} = \frac{5}{\sqrt{1 + 5/x} + 1} \to \frac{5}{2}$ (for $x > 0$, $\sqrt{x^2} = x$).`],
    ["lim", 6, t`Find $\displaystyle\lim_{x\to -\infty}\left(\sqrt{x^2 + 5x} + x\right)$.`, t`$-\frac{5}{2}$`,
        t`Conjugate: $\frac{(x^2 + 5x) - x^2}{\sqrt{x^2 + 5x} - x} = \frac{5x}{\sqrt{x^2 + 5x} - x}$.
For $x < 0$, $\sqrt{x^2 + 5x} = |x|\sqrt{1 + 5/x} = -x\sqrt{1 + 5/x}$. Divide top and bottom by $x$:
$$\frac{5}{-\sqrt{1 + 5/x} - 1} \to \frac{5}{-2} = -\frac{5}{2}.$$`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to 0}\frac{\ln(1 + 3x)}{\sin(2x)}$.`, t`$\frac{3}{2}$`,
        t`$\frac{\ln(1 + 3x)}{\sin(2x)} = \frac{\ln(1 + 3x)}{3x}\cdot\frac{2x}{\sin(2x)}\cdot\frac{3}{2}$.
By the fundamental log limit and the fundamental trig limit the first two factors tend to $1$, so the limit is $\frac{3}{2}$.`],
    ["lim", 3, t`Find $\displaystyle\lim_{x\to\infty}\frac{e^{2x} + x}{e^{2x} - 1}$.`, t`$1$`,
        t`Divide by $e^{2x}$: $\frac{1 + x e^{-2x}}{1 - e^{-2x}}$. Since $xe^{-2x} \to 0$ and $e^{-2x} \to 0$, the limit is $1$.`],
    ["lim", 6, t`Prove that $\displaystyle\lim_{x\to 0}\sin\left(\frac{1}{x}\right)$ does not exist.`, t`Two sequences tending to $0$ give different limits.`,
        t`Let $x_n = \frac{1}{n\pi} \to 0$; then $\sin\frac{1}{x_n} = \sin(n\pi) = 0 \to 0$.
Let $y_n = \frac{1}{\pi/2 + 2n\pi} \to 0$; then $\sin\frac{1}{y_n} = 1 \to 1$.
If the limit $L$ existed, both sequences of values would converge to $L$, so $L = 0 = 1$, a contradiction. $\blacksquare$`],
    ["lim", 4, t`Does $\displaystyle\lim_{x\to 0}\frac{\sin x}{|x|}$ exist?`, t`No: the right limit is $1$ and the left limit is $-1$.`,
        t`For $x > 0$: $\frac{\sin x}{x} \to 1$. For $x < 0$: $\frac{\sin x}{-x} \to -1$. The one-sided limits differ, so the limit does not exist.`],
    ["lim", 6, t`Find constants $a$ and $b$ such that $\displaystyle\lim_{x\to 1}\frac{x^2 + ax + b}{x - 1} = 5$.`, t`$a = 3$, $b = -4$`,
        t`The denominator tends to $0$, so the numerator must too: $1 + a + b = 0$, so $b = -1 - a$.
Then $x^2 + ax - 1 - a = (x - 1)(x + 1 + a)$, and the limit is $2 + a = 5$. So $a = 3$, $b = -4$.`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to 0}\frac{x}{\sqrt{x + 4} - 2}$.`, t`$4$`,
        t`Multiply by the conjugate: $\frac{x(\sqrt{x + 4} + 2)}{(x + 4) - 4} = \sqrt{x + 4} + 2 \to 4$.`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to\pi}\frac{\sin x}{x - \pi}$.`, t`$-1$`,
        t`Let $u = x - \pi \to 0$. Then $\sin x = \sin(u + \pi) = -\sin u$, so the limit is $\lim_{u\to 0}\frac{-\sin u}{u} = -1$.`],
    ["lim", 6, t`Find $\displaystyle\lim_{x\to 0}\frac{\sin(x^2)}{1 - \cos x}$.`, t`$2$`,
        t`$\frac{\sin(x^2)}{1 - \cos x} = \frac{\sin(x^2)}{x^2}\cdot\frac{x^2}{1 - \cos x}$. The first factor $\to 1$ and $\frac{1 - \cos x}{x^2} \to \frac{1}{2}$, so the second $\to 2$. The limit is $2$.`],
    ["lim", 4, t`Let $f(x) = \dfrac{x + 1}{x^2 - 1}$. Find all vertical asymptotes and removable discontinuities.`, t`Vertical asymptote $x = 1$; removable discontinuity at $x = -1$ (limit $-\frac{1}{2}$).`,
        t`For $x \ne \pm 1$, $f(x) = \frac{x + 1}{(x - 1)(x + 1)} = \frac{1}{x - 1}$.
At $x = -1$: $f(x) \to -\frac{1}{2}$, so the discontinuity is removable.
At $x = 1$: $\frac{1}{x - 1} \to \pm\infty$, a vertical asymptote.`],
    ["lim", 4, t`Find $\displaystyle\lim_{x\to 0}\frac{e^{3x} - 1}{x}$.`, t`$3$`,
        t`$\frac{e^{3x} - 1}{x} = 3\cdot\frac{e^{3x} - 1}{3x} \to 3\cdot 1 = 3$.`],
    ["lim", 5, t`Find $\displaystyle\lim_{x\to\infty}\frac{x + \sin x}{x + \cos x}$.`, t`$1$`,
        t`Divide by $x$: $\frac{1 + \frac{\sin x}{x}}{1 + \frac{\cos x}{x}}$. Since $\left|\frac{\sin x}{x}\right|, \left|\frac{\cos x}{x}\right| \le \frac{1}{x} \to 0$, the limit is $1$.`],
    ["lim", 6, t`Suppose $\displaystyle\lim_{x\to a} f(x) = L > 0$. Prove there is $\delta > 0$ such that $f(x) > \frac{L}{2}$ whenever $0 < |x - a| < \delta$.`, t`Use $\varepsilon = \frac{L}{2}$.`,
        t`Take $\varepsilon = \frac{L}{2}$. By definition there is $\delta > 0$ with $|f(x) - L| < \frac{L}{2}$ for $0 < |x - a| < \delta$.
Then $f(x) > L - \frac{L}{2} = \frac{L}{2}$ there. $\blacksquare$`],
    ["lim", 7, t`Find $\displaystyle\lim_{x\to 0} x\left\lfloor\frac{1}{x}\right\rfloor$.`, t`$1$`,
        t`$\frac{1}{x} - 1 < \left\lfloor\frac{1}{x}\right\rfloor \le \frac{1}{x}$.
For $x > 0$, multiply by $x$: $1 - x < x\lfloor 1/x\rfloor \le 1$.
For $x < 0$, multiplying flips the inequalities: $1 \le x\lfloor 1/x\rfloor < 1 - x$.
In both cases the bounds tend to $1$, so by the squeeze theorem the limit is $1$.`],

    // ---- continuity ----
    ["cont", 4, t`Find $c$ so that $f(x) = \begin{cases} cx^2 + 2x & x < 2 \\ x^3 - cx & x \ge 2\end{cases}$ is continuous everywhere.`, t`$c = \frac{2}{3}$`,
        t`Each piece is a polynomial, so only $x = 2$ matters: $4c + 4 = 8 - 2c$, so $6c = 4$ and $c = \frac{2}{3}$.`],
    ["cont", 5, t`Find $a$ and $b$ so that $f(x) = \begin{cases} x + 1 & x < 1 \\ ax^2 + b & 1 \le x < 2 \\ 3x & x \ge 2\end{cases}$ is continuous everywhere.`, t`$a = \frac{4}{3}$, $b = \frac{2}{3}$`,
        t`At $x = 1$: $2 = a + b$. At $x = 2$: $4a + b = 6$.
Subtracting: $3a = 4$, so $a = \frac{4}{3}$ and $b = \frac{2}{3}$.`],
    ["cont", 6, t`Prove that $x^3 + x - 1 = 0$ has exactly one real solution, and that it lies in $(0, 1)$.`, t`IVT for existence; $f$ is strictly increasing for uniqueness.`,
        t`Let $f(x) = x^3 + x - 1$, a continuous function. $f(0) = -1 < 0$ and $f(1) = 1 > 0$, so by the IVT there is a root in $(0, 1)$.
$f'(x) = 3x^2 + 1 > 0$, so $f$ is strictly increasing and has at most one root. $\blacksquare$`],
    ["cont", 5, t`Prove that the equation $\cos x = x$ has a solution.`, t`Apply the IVT to $g(x) = \cos x - x$ on $[0, \frac{\pi}{2}]$.`,
        t`$g(x) = \cos x - x$ is continuous. $g(0) = 1 > 0$ and $g\left(\frac{\pi}{2}\right) = -\frac{\pi}{2} < 0$.
By the IVT there is $c \in \left(0, \frac{\pi}{2}\right)$ with $g(c) = 0$, i.e. $\cos c = c$. $\blacksquare$`],
    ["cont", 4, t`Show that $x^5 - 3x^4 + 2x - 1 = 0$ has a solution in $(2, 3)$.`, t`$f(2) = -13 < 0 < 5 = f(3)$`,
        t`$f$ is a polynomial, hence continuous. $f(2) = 32 - 48 + 4 - 1 = -13$ and $f(3) = 243 - 243 + 6 - 1 = 5$.
By the IVT, $f$ has a root in $(2, 3)$.`],
    ["cont", 6, t`Let $f : [0, 1] \to [0, 1]$ be continuous. Prove that $f(c) = c$ for some $c \in [0, 1]$.`, t`Apply the IVT to $g(x) = f(x) - x$.`,
        t`$g(x) = f(x) - x$ is continuous on $[0, 1]$, with $g(0) = f(0) \ge 0$ and $g(1) = f(1) - 1 \le 0$.
If either is $0$ we're done. Otherwise $g(0) > 0 > g(1)$, and the IVT gives $c$ with $g(c) = 0$, i.e. $f(c) = c$. $\blacksquare$`],
    ["cont", 7, t`Let $f$ be continuous on $[0, 2]$ with $f(0) = f(2)$. Prove there is $c \in [0, 1]$ with $f(c) = f(c + 1)$.`, t`Apply the IVT to $g(x) = f(x + 1) - f(x)$ on $[0, 1]$.`,
        t`$g(x) = f(x + 1) - f(x)$ is continuous on $[0, 1]$.
$g(0) = f(1) - f(0)$ and $g(1) = f(2) - f(1) = f(0) - f(1) = -g(0)$.
So $g(0)$ and $g(1)$ are $0$ or have opposite signs; by the IVT, $g(c) = 0$ for some $c \in [0, 1]$. $\blacksquare$`],
    ["cont", 5, t`Find and classify the discontinuities of $f(x) = \dfrac{x^2 - x - 2}{x^2 - 4}$.`, t`Removable at $x = 2$ (limit $\frac{3}{4}$); infinite at $x = -2$.`,
        t`$f(x) = \frac{(x - 2)(x + 1)}{(x - 2)(x + 2)} = \frac{x + 1}{x + 2}$ for $x \ne 2$.
At $x = 2$: the limit is $\frac{3}{4}$, so the discontinuity is removable.
At $x = -2$: the numerator tends to $-1 \ne 0$ and the denominator to $0$, so $f \to \pm\infty$ (vertical asymptote).`],
    ["cont", 4, t`Let $f(x) = x\sin\left(\frac{1}{x}\right)$ for $x \ne 0$ and $f(0) = 0$. Is $f$ continuous at $0$?`, t`Yes.`,
        t`$|x\sin(1/x)| \le |x| \to 0$, so by the squeeze theorem $\lim_{x\to 0} f(x) = 0 = f(0)$. $f$ is continuous at $0$.`],
    ["cont", 5, t`Where is $f(x) = \lfloor x\rfloor + \lfloor -x\rfloor$ continuous? Classify its discontinuities.`, t`Continuous at every non-integer; removable discontinuities at the integers.`,
        t`If $x \in \mathbb{Z}$: $f(x) = x - x = 0$. If $x \notin \mathbb{Z}$: $\lfloor -x\rfloor = -\lfloor x\rfloor - 1$, so $f(x) = -1$.
So $f = -1$ except at integers, where $f = 0$. At each integer the limit is $-1 \ne f(n)$: removable discontinuities. Elsewhere $f$ is locally constant, hence continuous.`],
    ["cont", 5, t`Use the $\varepsilon$–$\delta$ definition to prove $f(x) = 2x + 3$ is continuous at every $a \in \mathbb{R}$.`, t`$\delta = \frac{\varepsilon}{2}$`,
        t`Let $\varepsilon > 0$ and set $\delta = \frac{\varepsilon}{2}$. If $|x - a| < \delta$, then $|f(x) - f(a)| = 2|x - a| < \varepsilon$. $\blacksquare$`],
    ["cont", 5, t`Apply three steps of the bisection method to $x^3 - x - 1 = 0$ on $[1, 2]$. How many steps guarantee that the midpoint of the final interval is within $10^{-3}$ of the root?`, t`The root is in $[1.25, 1.375]$ (estimate $1.3125$); $9$ steps.`,
        t`$f(1) = -1 < 0 < f(2) = 5$.
$f(1.5) = 0.875 > 0$: keep $[1, 1.5]$. $f(1.25) \approx -0.297 < 0$: keep $[1.25, 1.5]$. $f(1.375) \approx 0.225 > 0$: keep $[1.25, 1.375]$.
After $n$ steps the interval has length $2^{-n}$, so its midpoint is within $2^{-(n+1)}$ of the root. $2^{-(n+1)} < 10^{-3} \iff 2^{n+1} > 1000 \iff n + 1 \ge 10$, so $9$ steps.`],
    ["cont", 6, t`Show that $p(x) = x^4 + 2x^3 - 7$ has at least two real roots.`, t`Sign changes on $(-3, 0)$ and $(0, 2)$.`,
        t`$p$ is continuous, with $p(-3) = 81 - 54 - 7 = 20 > 0$, $p(0) = -7 < 0$ and $p(2) = 16 + 16 - 7 = 25 > 0$.
By the IVT there is a root in $(-3, 0)$ and another in $(0, 2)$.`],
    ["cont", 3, t`Does $f(x) = \frac{1}{x}$ attain a maximum on $(0, 1]$? Why doesn't the Extreme Value Theorem apply?`, t`No; the interval is not closed.`,
        t`$f(x) \to \infty$ as $x \to 0^+$, so $f$ is unbounded and has no maximum.
The EVT needs a continuous function on a closed, bounded interval; $(0, 1]$ is not closed.`],
    ["cont", 6, t`Prove that $e^x = 3 - x$ has exactly one real solution.`, t`IVT on $g(x) = e^x + x - 3$, and $g$ is increasing.`,
        t`$g(x) = e^x + x - 3$ is continuous with $g(0) = -2 < 0$ and $g(1) = e - 2 > 0$, so it has a root in $(0, 1)$.
$g'(x) = e^x + 1 > 0$, so $g$ is strictly increasing and the root is unique. $\blacksquare$`],
    ["cont", 5, t`Find all $k$ for which $f(x) = \begin{cases} k^2 x & x \le 1 \\ 3x - 2k & x > 1\end{cases}$ is continuous.`, t`$k = 1$ or $k = -3$`,
        t`Only $x = 1$ matters: $k^2 = 3 - 2k$, so $k^2 + 2k - 3 = (k + 3)(k - 1) = 0$. Hence $k = 1$ or $k = -3$.`],
    ["cont", 6, t`Prove that every polynomial of odd degree has at least one real root.`, t`Opposite infinite limits, then the IVT.`,
        t`Let $p(x) = a_n x^n + \cdots$ with $n$ odd and (without loss of generality) $a_n > 0$.
Then $p(x) = x^n\left(a_n + \frac{a_{n-1}}{x} + \cdots\right)$, and the bracket $\to a_n > 0$, so $p(x) \to \infty$ as $x \to \infty$ and $p(x) \to -\infty$ as $x \to -\infty$ (since $n$ is odd).
So there are $A < B$ with $p(A) < 0 < p(B)$, and by the IVT $p$ has a root in $(A, B)$. $\blacksquare$`],
    ["cont", 3, t`Find $\displaystyle\lim_{x\to 0}\cos\left(\frac{\pi\sin x}{2x}\right)$.`, t`$0$`,
        t`$\frac{\pi\sin x}{2x} \to \frac{\pi}{2}$, and $\cos$ is continuous, so the limit is $\cos\frac{\pi}{2} = 0$.`],
];

export default rows;
