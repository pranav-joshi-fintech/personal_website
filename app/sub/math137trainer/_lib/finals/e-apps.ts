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
    ["apps", 7, t`An open box is made from a $12 \times 12$ sheet by cutting equal squares from each corner and folding up the sides. Find the maximum volume.`, t`$128$ (cut $x = 2$)`,
        t`$V(x) = x(12 - 2x)^2$ for $0 \le x \le 6$.
$V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)$, zero at $x = 2$ (and $x = 6$, where $V = 0$).
$V(0) = V(6) = 0$ and $V(2) = 2\cdot 64 = 128$.`],
    ["apps", 7, t`Find the point on the curve $y = \sqrt{x}$ closest to $(3, 0)$.`, t`$\left(\frac{5}{2}, \sqrt{\frac{5}{2}}\right)$, at distance $\frac{\sqrt{11}}{2}$`,
        t`Minimize the squared distance $D(x) = (x - 3)^2 + x$ for $x \ge 0$.
$D'(x) = 2(x - 3) + 1 = 0$ at $x = \frac{5}{2}$, and $D'' = 2 > 0$, so it's the minimum ($D(0) = 9$ is larger).
$D\left(\frac{5}{2}\right) = \frac{1}{4} + \frac{5}{2} = \frac{11}{4}$, so the distance is $\frac{\sqrt{11}}{2}$.`],
    ["apps", 8, t`A closed cylindrical can must hold $1000$ cm³. Find the radius and height that minimize its surface area.`, t`$r = \left(\frac{500}{\pi}\right)^{1/3} \approx 5.42$ cm, $h = 2r$`,
        t`$\pi r^2h = 1000$, so $h = \frac{1000}{\pi r^2}$ and $A(r) = 2\pi r^2 + 2\pi rh = 2\pi r^2 + \frac{2000}{r}$.
$A'(r) = 4\pi r - \frac{2000}{r^2} = 0 \Rightarrow r^3 = \frac{500}{\pi}$. $A'' > 0$, so this is a minimum.
Then $h = \frac{1000}{\pi r^2} = \frac{2\cdot 500}{\pi r^2} = \frac{2r^3}{r^2} = 2r$.`],
    ["apps", 6, t`Find the largest area of a rectangle inscribed in a semicircle of radius $R$ (one side on the diameter).`, t`$R^2$`,
        t`With corners at $(\pm x, \sqrt{R^2 - x^2})$: $A(x) = 2x\sqrt{R^2 - x^2}$ on $[0, R]$.
$A'(x) = 2\sqrt{R^2 - x^2} - \frac{2x^2}{\sqrt{R^2 - x^2}} = \frac{2(R^2 - 2x^2)}{\sqrt{R^2 - x^2}} = 0$ at $x = \frac{R}{\sqrt{2}}$.
$A = 2\cdot\frac{R}{\sqrt{2}}\cdot\frac{R}{\sqrt{2}} = R^2$ (and $A = 0$ at the endpoints).`],
    ["apps", 5, t`A $10$ m ladder leans against a wall. Its bottom slides away at $1$ m/s. How fast is the top sliding down when the bottom is $6$ m from the wall?`, t`$\frac{3}{4}$ m/s`,
        t`$x^2 + y^2 = 100$, so $x x' + y y' = 0$. When $x = 6$, $y = 8$: $6(1) + 8y' = 0$, so $y' = -\frac{3}{4}$ m/s.`],
    ["apps", 6, t`Water flows at $2$ m³/min into an inverted cone with height $4$ m and top radius $2$ m. How fast is the water level rising when the water is $3$ m deep?`, t`$\frac{8}{9\pi}$ m/min`,
        t`By similar triangles $r = \frac{h}{2}$, so $V = \frac{1}{3}\pi r^2h = \frac{\pi h^3}{12}$ and $V' = \frac{\pi h^2}{4}h'$.
At $h = 3$: $2 = \frac{9\pi}{4}h'$, so $h' = \frac{8}{9\pi}$ m/min.`],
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
    ["apps", 6, t`Prove that among all rectangles with a given area $A$, the square has the least perimeter.`, t`Minimize $P(x) = 2\left(x + \frac{A}{x}\right)$.`,
        t`With sides $x$ and $\frac{A}{x}$: $P(x) = 2x + \frac{2A}{x}$ for $x > 0$.
$P'(x) = 2 - \frac{2A}{x^2} = 0$ at $x = \sqrt{A}$; $P' < 0$ before and $> 0$ after, so this is the global min. Then both sides are $\sqrt{A}$: a square. $\blacksquare$`],
    ["apps", 6, t`Find and classify the critical points of $f(x) = x^{2/3}(x - 5)$.`, t`Local max at $x = 0$ ($f = 0$); local min at $x = 2$ ($f = -3\sqrt[3]{4}$).`,
        t`$f(x) = x^{5/3} - 5x^{2/3}$, so $f'(x) = \frac{5}{3}x^{2/3} - \frac{10}{3}x^{-1/3} = \frac{5(x - 2)}{3x^{1/3}}$.
Critical points: $x = 2$ ($f' = 0$) and $x = 0$ ($f'$ undefined).
Signs: $f' > 0$ for $x < 0$, $< 0$ on $(0, 2)$, $> 0$ for $x > 2$. So $f(0) = 0$ is a local max and $f(2) = 2^{2/3}(-3) = -3\sqrt[3]{4}$ is a local min.`],
    ["apps", 6, t`Two positive numbers add to $20$. Find them if the product of one with the square of the other is as large as possible.`, t`$\frac{20}{3}$ and $\frac{40}{3}$ (product $\frac{32000}{27}$)`,
        t`Maximize $P(y) = (20 - y)y^2$ on $[0, 20]$. $P'(y) = 40y - 3y^2 = y(40 - 3y) = 0$ at $y = \frac{40}{3}$.
$P(0) = P(20) = 0$, so the max is at $y = \frac{40}{3}$, $x = \frac{20}{3}$, with $P = \frac{20}{3}\cdot\frac{1600}{9} = \frac{32000}{27}$.`],
    ["apps", 4, t`Use the second derivative test to classify the critical points of $f(x) = x^3 - 6x^2 + 9x + 1$.`, t`Local max $f(1) = 5$; local min $f(3) = 1$.`,
        t`$f'(x) = 3(x - 1)(x - 3)$ and $f''(x) = 6x - 12$.
$f''(1) = -6 < 0$: local max $f(1) = 5$. $f''(3) = 6 > 0$: local min $f(3) = 1$.`],
    ["apps", 6, t`A $2$ m tall person walks away from a $6$ m lamppost at $1.5$ m/s. How fast is their shadow lengthening, and how fast is the tip of the shadow moving?`, t`Shadow grows at $0.75$ m/s; the tip moves at $2.25$ m/s.`,
        t`Let $x$ = distance to the post and $s$ = shadow length. Similar triangles: $\frac{s}{2} = \frac{x + s}{6}$, so $s = \frac{x}{2}$ and $s' = \frac{1.5}{2} = 0.75$ m/s.
The tip is at distance $x + s$, moving at $1.5 + 0.75 = 2.25$ m/s.`],
    ["apps", 4, t`Show that $f(x) = e^x - x$ has absolute minimum $1$.`, t`The only critical point is $x = 0$, a global min.`,
        t`$f'(x) = e^x - 1$ is negative for $x < 0$ and positive for $x > 0$, so $f$ decreases then increases, and $f(0) = 1$ is the absolute minimum.`],
    ["apps", 8, t`A window is a rectangle topped by a semicircle, with total perimeter $10$ m. Find the dimensions that admit the most light (maximum area).`, t`Radius $r = \frac{10}{4 + \pi}$; width $\frac{20}{4 + \pi}$; rectangle height $h = \frac{10}{4 + \pi}$.`,
        t`Let the width be $2r$ and the rectangle's height $h$. Perimeter: $2r + 2h + \pi r = 10$, so $h = \frac{10 - (2 + \pi)r}{2}$.
$A = 2rh + \frac{\pi r^2}{2} = 10r - 2r^2 - \frac{\pi r^2}{2}$.
$A'(r) = 10 - (4 + \pi)r = 0$ gives $r = \frac{10}{4 + \pi}$ ($A'' < 0$, a max). Then $h = \frac{10(4 + \pi) - 10(2 + \pi)}{2(4 + \pi)} = \frac{10}{4 + \pi}$.`],
    ["apps", 4, t`Where is $f(x) = \ln(x^2 + 1)$ concave up?`, t`On $(-1, 1)$`,
        t`$f'(x) = \frac{2x}{x^2 + 1}$, $f''(x) = \frac{2(x^2 + 1) - 4x^2}{(x^2 + 1)^2} = \frac{2(1 - x^2)}{(x^2 + 1)^2}$, which is positive exactly when $|x| < 1$.`],
    ["apps", 5, t`Find the point on the line $y = 2x + 1$ closest to $(4, 0)$.`, t`$\left(\frac{2}{5}, \frac{9}{5}\right)$, at distance $\frac{9}{\sqrt{5}}$`,
        t`Minimize $D(x) = (x - 4)^2 + (2x + 1)^2$. $D'(x) = 2(x - 4) + 4(2x + 1) = 10x - 4 = 0$ at $x = \frac{2}{5}$.
The point is $\left(\frac{2}{5}, \frac{9}{5}\right)$ and $D = \frac{324}{25} + \frac{81}{25} = \frac{81}{5}$, so the distance is $\frac{9}{\sqrt{5}}$.`],
    ["apps", 8, t`Sketch $f(x) = \dfrac{x^2 - 4}{x^2 - 1}$: asymptotes, intervals of monotonicity, extrema, concavity and intercepts.`, t`VAs $x = \pm 1$, HA $y = 1$; local min $(0, 4)$; concave up on $(-1, 1)$, down for $|x| > 1$; $x$-intercepts $\pm 2$.`,
        t`$f(x) = 1 - \frac{3}{x^2 - 1}$. Vertical asymptotes $x = \pm 1$; $f \to 1$ as $x \to \pm\infty$.
$f'(x) = \frac{6x}{(x^2 - 1)^2}$: decreasing for $x < 0$, increasing for $x > 0$ (away from $\pm 1$), so $f(0) = 4$ is a local min.
$f''(x) = -\frac{6(3x^2 + 1)}{(x^2 - 1)^3}$: positive (concave up) for $|x| < 1$, negative for $|x| > 1$. No inflection points.
Intercepts: $(\pm 2, 0)$ and $(0, 4)$. $f$ is even.`],

];

export default rows;
