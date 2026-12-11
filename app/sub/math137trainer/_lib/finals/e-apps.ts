import type { Row } from "./row";

const t = String.raw;

// Extrema, sketching & optimization (24)
const rows: Row[] = [
    ["apps", 8, t`Sketch $f(x) = xe^{-x}$: find intervals of increase/decrease, local extrema, concavity, inflection points and asymptotic behaviour.`, t`Max $\left(1, \frac{1}{e}\right)$; inflection at $x = 2$; $y \to 0$ as $x \to \infty$; $y \to -\infty$ as $x \to -\infty$.`,
        t`$f'(x) = (1 - x)e^{-x}$: increasing on $(-\infty, 1)$, decreasing on $(1, \infty)$, local (and absolute) max $f(1) = \frac{1}{e}$.
$f''(x) = (x - 2)e^{-x}$: concave down on $(-\infty, 2)$, up on $(2, \infty)$, inflection at $\left(2, \frac{2}{e^2}\right)$.
As $x \to \infty$, $\frac{x}{e^x} \to 0$ (horizontal asymptote $y = 0$); as $x \to -\infty$, $f(x) \to -\infty$. Only intercept: $(0, 0)$.`],
    ["apps", 8, t`Sketch $f(x) = \dfrac{x}{x^2 + 1}$: find extrema, inflection points and asymptotes.`, t`Max $\left(1, \frac{1}{2}\right)$, min $\left(-1, -\frac{1}{2}\right)$; inflections at $x = 0, \pm\sqrt{3}$; asymptote $y = 0$.`,
        t`$f'(x) = \frac{1 - x^2}{(x^2 + 1)^2}$: decreasing on $(-\infty, -1)$, increasing on $(-1, 1)$, decreasing on $(1, \infty)$. Min $f(-1) = -\frac{1}{2}$, max $f(1) = \frac{1}{2}$.
$f''(x) = \frac{2x(x^2 - 3)}{(x^2 + 1)^3}$, which changes sign at $x = -\sqrt{3}, 0, \sqrt{3}$.
$f(x) \to 0$ as $x \to \pm\infty$. $f$ is odd.`],
    ["apps", 5, t`Find the absolute maximum and minimum of $f(x) = x^3 - 3x^2 + 1$ on $[-1, 4]$.`, t`Max $17$ (at $x = 4$); min $-3$ (at $x = -1$ and $x = 2$).`,
        t`$f'(x) = 3x(x - 2)$, so the critical points are $0$ and $2$.
$f(-1) = -3$, $f(0) = 1$, $f(2) = -3$, $f(4) = 17$. The max is $17$ and the min is $-3$.`],
    ["apps", 5, t`Find the absolute extrema of $f(x) = x - 2\sin x$ on $[0, \pi]$.`, t`Min $\frac{\pi}{3} - \sqrt{3}$ at $x = \frac{\pi}{3}$; max $\pi$ at $x = \pi$.`,
        t`$f'(x) = 1 - 2\cos x = 0$ at $x = \frac{\pi}{3}$.
$f(0) = 0$, $f\left(\frac{\pi}{3}\right) = \frac{\pi}{3} - \sqrt{3} \approx -0.685$, $f(\pi) = \pi$.`],
    ["apps", 8, t`Sketch $f(x) = x^{1/3}(x - 4)$: intervals of increase/decrease, local extrema, concavity, inflection points and intercepts.`, t`Decreasing on $(-\infty, 1)$, increasing on $(1, \infty)$, local min $f(1) = -3$; concave up on $(-\infty, -2)$ and $(0, \infty)$, down on $(-2, 0)$; inflection points at $x = -2$ and $x = 0$ (vertical tangent at $0$).`,
        t`$f(x) = x^{4/3} - 4x^{1/3}$, with intercepts $x = 0$ and $x = 4$.
$f'(x) = \frac{4}{3}x^{1/3} - \frac{4}{3}x^{-2/3} = \frac{4(x - 1)}{3x^{2/3}}$. Critical points: $x = 1$ ($f' = 0$) and $x = 0$ ($f'$ undefined: vertical tangent).
$f' < 0$ for $x < 1$, $x \ne 0$, and $f' > 0$ for $x > 1$: decreasing on $(-\infty, 1)$, increasing on $(1, \infty)$, local (and global) min $f(1) = -3$. $x = 0$ is not an extremum.
$f''(x) = \frac{4}{9}x^{-2/3} + \frac{8}{9}x^{-5/3} = \frac{4(x + 2)}{9x^{5/3}}$: positive on $(-\infty, -2)$ and $(0, \infty)$, negative on $(-2, 0)$.
Inflection points at $x = -2$ (where $f(-2) = 6\sqrt[3]{2}$) and $x = 0$.`],
    ["apps", 7, t`Let $f$ be continuous on $\mathbb{R}$ with $\displaystyle\lim_{x\to\pm\infty} f(x) = 0$ and $f(1) = 1$. Prove that $f$ attains a global maximum.`, t`Apply the EVT on a large interval $[-M, M]$.`,
        t`Choose $M > 1$ such that $|f(x)| < \frac{1}{2}$ whenever $|x| > M$ (possible since both limits at infinity are $0$).
By the Extreme Value Theorem, $f$ attains a maximum on $[-M, M]$ at some $c$. Since $1 \in [-M, M]$, $f(c) \ge f(1) = 1$.
For $|x| > M$, $f(x) < \frac{1}{2} < f(c)$. So $f(c)$ is the global maximum of $f$ on $\mathbb{R}$. $\blacksquare$`],
    ["apps", 8, t`Sketch $f(x) = \dfrac{\ln x}{x}$: domain, asymptotes, intervals of increase/decrease, extrema, concavity and inflection points.`, t`Domain $x > 0$; vertical asymptote $x = 0$ ($f \to -\infty$), horizontal asymptote $y = 0$; increasing on $(0, e)$, decreasing on $(e, \infty)$, max $f(e) = \frac{1}{e}$; concave down on $(0, e^{3/2})$, up on $(e^{3/2}, \infty)$.`,
        t`Domain $(0, \infty)$, zero at $x = 1$. As $x \to 0^+$, $\ln x \to -\infty$ and $\frac{1}{x} \to \infty$, so $f \to -\infty$. As $x \to \infty$, $\frac{\ln x}{x} \to 0$ (L'Hôpital).
$f'(x) = \frac{1 - \ln x}{x^2}$: positive on $(0, e)$, negative on $(e, \infty)$. Global max $f(e) = \frac{1}{e}$.
$f''(x) = \frac{2\ln x - 3}{x^3}$: negative for $x < e^{3/2}$, positive for $x > e^{3/2}$. Inflection point $\left(e^{3/2}, \frac{3}{2}e^{-3/2}\right)$.`],
    ["apps", 6, t`Find and classify the critical points of $f(x) = x^4 - x^6$.`, t`Local min at $x = 0$; local maxima at $x = \pm\sqrt{2/3}$, with value $\frac{4}{27}$.`,
        t`$f'(x) = 4x^3 - 6x^5 = 2x^3(2 - 3x^2)$: critical points $x = 0, \pm\sqrt{2/3}$.
$f''(x) = 12x^2 - 30x^4$. $f''(\pm\sqrt{2/3}) = 8 - \frac{40}{3} < 0$: local maxima, with $f = \frac{4}{9} - \frac{8}{27} = \frac{4}{27}$.
$f''(0) = 0$, so the second derivative test says nothing. First derivative test: near $0$, $f'$ has the sign of $x^3$, negative then positive, so $x = 0$ is a local min.`],
    ["apps", 5, t`Prove that $f(x) = x - \sin x$ is strictly increasing on $\mathbb{R}$.`, t`$f' = 1 - \cos x \ge 0$, and it is zero only at isolated points.`,
        t`$f'(x) = 1 - \cos x \ge 0$, with equality only at $x = 2k\pi$.
Let $a < b$. Split $[a, b]$ at the finitely many points $2k\pi$ inside it. On each piece the MVT gives $f(\text{right}) - f(\text{left}) = f'(c)\cdot(\text{length})$ with $f'(c) > 0$, since $c$ is strictly inside the piece. Adding up, $f(a) < f(b)$. $\blacksquare$`],
    ["apps", 7, t`Prove that $\sin x > x - \frac{x^3}{6}$ for all $x > 0$.`, t`Differentiate the difference repeatedly, using $\sin x < x$ for $x > 0$.`,
        t`Let $h(x) = \sin x - x + \frac{x^3}{6}$, so $h(0) = 0$, $h'(x) = \cos x - 1 + \frac{x^2}{2}$ and $h'(0) = 0$.
$h''(x) = x - \sin x > 0$ for $x > 0$. So $h'$ is increasing on $[0, \infty)$, and $h'(x) > h'(0) = 0$ for $x > 0$.
Then $h$ is increasing on $[0, \infty)$, so $h(x) > h(0) = 0$ for $x > 0$. $\blacksquare$`],
    ["apps", 5, t`Find the intervals of increase and decrease and the local extrema of $f(x) = x^4 - 4x^3$.`, t`Decreasing on $(-\infty, 3)$, increasing on $(3, \infty)$; local min $f(3) = -27$; $x = 0$ is not an extremum.`,
        t`$f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$. $f' < 0$ for $x < 3$ ($x \ne 0$) and $f' > 0$ for $x > 3$.
So $f(3) = 81 - 108 = -27$ is a local (and absolute) min. $f'$ doesn't change sign at $0$, so it's not an extremum.`],
    ["apps", 4, t`Find the intervals of concavity and the inflection points of $f(x) = x^4 - 4x^3$.`, t`Up on $(-\infty, 0) \cup (2, \infty)$, down on $(0, 2)$; inflection points at $x = 0$ and $x = 2$.`,
        t`$f''(x) = 12x^2 - 24x = 12x(x - 2)$, positive for $x < 0$ or $x > 2$, negative on $(0, 2)$.
Inflection points: $(0, 0)$ and $(2, -16)$.`],
    ["apps", 5, t`Find all asymptotes of $f(x) = \dfrac{2x^2 + 3}{x - 1}$.`, t`Vertical $x = 1$; oblique $y = 2x + 2$.`,
        t`At $x = 1$ the numerator is $5 \ne 0$, so $x = 1$ is a vertical asymptote.
Long division: $\frac{2x^2 + 3}{x - 1} = 2x + 2 + \frac{5}{x - 1}$, and $\frac{5}{x - 1} \to 0$, so $y = 2x + 2$ is an oblique asymptote.`],
    ["apps", 4, t`Show that $f(x) = x^3 + x$ has no local extrema, and find its inflection point.`, t`$f' > 0$ everywhere; inflection at $(0, 0)$.`,
        t`$f'(x) = 3x^2 + 1 > 0$, so $f$ is strictly increasing and has no local extrema.
$f''(x) = 6x$ changes sign at $0$, so $(0, 0)$ is the inflection point.`],
    ["apps", 5, t`Find the absolute maximum and minimum of $f(x) = x^{2/3}(2 - x)$ on $[-1, 2]$.`, t`Max $3$ at $x = -1$; min $0$ at $x = 0$ and $x = 2$.`,
        t`$f'(x) = \frac{2}{3}x^{-1/3}(2 - x) - x^{2/3} = \frac{4 - 5x}{3x^{1/3}}$. Critical points: $x = \frac{4}{5}$, and $x = 0$ where $f'$ is undefined.
Compare: $f(-1) = 3$, $f(0) = 0$, $f\left(\frac{4}{5}\right) = \frac{6}{5}\left(\frac{4}{5}\right)^{2/3} \approx 1.03$, $f(2) = 0$.
Absolute max $3$ at $x = -1$; absolute min $0$ at $x = 0$ and $x = 2$.`],
    ["apps", 6, t`Find and classify the critical points of $f(x) = x^{2/3}(x - 5)$.`, t`Local max at $x = 0$ ($f = 0$); local min at $x = 2$ ($f = -3\sqrt[3]{4}$).`,
        t`$f(x) = x^{5/3} - 5x^{2/3}$, so $f'(x) = \frac{5}{3}x^{2/3} - \frac{10}{3}x^{-1/3} = \frac{5(x - 2)}{3x^{1/3}}$.
Critical points: $x = 2$ ($f' = 0$) and $x = 0$ ($f'$ undefined).
Signs: $f' > 0$ for $x < 0$, $< 0$ on $(0, 2)$, $> 0$ for $x > 2$. So $f(0) = 0$ is a local max and $f(2) = 2^{2/3}(-3) = -3\sqrt[3]{4}$ is a local min.`],
    ["apps", 6, t`Suppose $f''(x) > 0$ for all $x$. Prove that $f(x) \ge f(a) + f'(a)(x - a)$ for all $x$ and $a$.`, t`MVT between $a$ and $x$, then $f'$ is increasing.`,
        t`If $x = a$ there is nothing to prove. If $x > a$, the MVT gives $c \in (a, x)$ with $f(x) - f(a) = f'(c)(x - a)$. Since $f'' > 0$, $f'$ is increasing, so $f'(c) > f'(a)$ and $f(x) - f(a) > f'(a)(x - a)$.
If $x < a$, the MVT gives $c \in (x, a)$ with $f(a) - f(x) = f'(c)(a - x)$ and $f'(c) < f'(a)$, so $f(a) - f(x) < f'(a)(a - x)$, i.e. $f(x) > f(a) + f'(a)(x - a)$. $\blacksquare$`],
    ["apps", 4, t`Classify the critical points of $f(x) = x^3 - 6x^2 + 9x + 1$.`, t`Local max $f(1) = 5$; local min $f(3) = 1$.`,
        t`$f'(x) = 3(x - 1)(x - 3)$ and $f''(x) = 6x - 12$.
$f''(1) = -6 < 0$: local max $f(1) = 5$. $f''(3) = 6 > 0$: local min $f(3) = 1$.`],
    ["apps", 6, t`How many real solutions does $e^x = 2x + 3$ have? Justify.`, t`Exactly two.`,
        t`Let $g(x) = e^x - 2x - 3$. $g'(x) = e^x - 2$ is zero only at $x = \ln 2$: $g$ decreases on $(-\infty, \ln 2)$ and increases on $(\ln 2, \infty)$.
$g(\ln 2) = 2 - 2\ln 2 - 3 = -1 - 2\ln 2 < 0$, while $g(x) \to \infty$ as $x \to \pm\infty$.
By the IVT $g$ has a zero on each side of $\ln 2$, and at most one on each side since $g$ is strictly monotone there. So there are exactly two solutions.`],
    ["apps", 4, t`Show that $f(x) = e^x - x$ has absolute minimum $1$.`, t`The only critical point is $x = 0$, a global min.`,
        t`$f'(x) = e^x - 1$ is negative for $x < 0$ and positive for $x > 0$, so $f$ decreases then increases, and $f(0) = 1$ is the absolute minimum.`],
    ["apps", 8, t`Sketch $f(x) = x - 2\arctan x$: extrema, concavity, inflection points and asymptotes.`, t`Local max $f(-1) = \frac{\pi}{2} - 1$, local min $f(1) = 1 - \frac{\pi}{2}$; concave down on $(-\infty, 0)$, up on $(0, \infty)$, inflection at $0$; asymptotes $y = x - \pi$ as $x \to \infty$ and $y = x + \pi$ as $x \to -\infty$.`,
        t`$f$ is odd. $f'(x) = 1 - \frac{2}{1 + x^2} = \frac{x^2 - 1}{x^2 + 1}$: positive for $|x| > 1$, negative for $|x| < 1$.
So $f$ increases on $(-\infty, -1)$, decreases on $(-1, 1)$, increases on $(1, \infty)$: local max $f(-1) = \frac{\pi}{2} - 1$, local min $f(1) = 1 - \frac{\pi}{2}$.
$f''(x) = \frac{4x}{(1 + x^2)^2}$: concave down for $x < 0$, up for $x > 0$, inflection at $(0, 0)$.
Since $\arctan x \to \pm\frac{\pi}{2}$, $f(x) - (x \mp \pi) \to 0$ as $x \to \pm\infty$: asymptotes $y = x - \pi$ and $y = x + \pi$.`],
    ["apps", 4, t`Where is $f(x) = \ln(x^2 + 1)$ concave up?`, t`On $(-1, 1)$`,
        t`$f'(x) = \frac{2x}{x^2 + 1}$, $f''(x) = \frac{2(x^2 + 1) - 4x^2}{(x^2 + 1)^2} = \frac{2(1 - x^2)}{(x^2 + 1)^2}$, which is positive exactly when $|x| < 1$.`],
    ["apps", 5, t`Find all values of $k$ for which $x^3 - 3x + k = 0$ has three distinct real solutions.`, t`$-2 < k < 2$`,
        t`Let $g(x) = x^3 - 3x + k$, so $g'(x) = 3(x^2 - 1)$. $g$ increases on $(-\infty, -1)$, decreases on $(-1, 1)$ and increases on $(1, \infty)$, so it has at most one root on each piece.
There are three roots exactly when the local max $g(-1) = k + 2 > 0$ and the local min $g(1) = k - 2 < 0$ (IVT on each piece), i.e. $-2 < k < 2$.`],
    ["apps", 8, t`Sketch $f(x) = \dfrac{x^2 - 4}{x^2 - 1}$: asymptotes, intervals of monotonicity, extrema, concavity and intercepts.`, t`VAs $x = \pm 1$, HA $y = 1$; local min $(0, 4)$; concave up on $(-1, 1)$, down for $|x| > 1$; $x$-intercepts $\pm 2$.`,
        t`$f(x) = 1 - \frac{3}{x^2 - 1}$. Vertical asymptotes $x = \pm 1$; $f \to 1$ as $x \to \pm\infty$.
$f'(x) = \frac{6x}{(x^2 - 1)^2}$: decreasing for $x < 0$, increasing for $x > 0$ (away from $\pm 1$), so $f(0) = 4$ is a local min.
$f''(x) = -\frac{6(3x^2 + 1)}{(x^2 - 1)^3}$: positive (concave up) for $|x| < 1$, negative for $|x| > 1$. No inflection points.
Intercepts: $(\pm 2, 0)$ and $(0, 4)$. $f$ is even.`],

];

export default rows;
