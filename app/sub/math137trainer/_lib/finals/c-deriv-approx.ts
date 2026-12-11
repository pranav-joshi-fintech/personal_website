import type { Row } from "./row";

const t = String.raw;

// Derivatives (26) and linear approximation / Newton's method (16)
const rows: Row[] = [
    ["deriv", 5, t`Use the limit definition of the derivative to find $f'(x)$ for $f(x) = \dfrac{1}{x + 1}$.`, t`$f'(x) = -\frac{1}{(x + 1)^2}$`,
        t`$\frac{f(x + h) - f(x)}{h} = \frac{1}{h}\left(\frac{1}{x + h + 1} - \frac{1}{x + 1}\right) = \frac{1}{h}\cdot\frac{-h}{(x + h + 1)(x + 1)} = \frac{-1}{(x + h + 1)(x + 1)}$.
As $h \to 0$ this tends to $-\frac{1}{(x + 1)^2}$.`],
    ["deriv", 5, t`Use the limit definition of the derivative to find $f'(x)$ for $f(x) = \sqrt{x}$, $x > 0$.`, t`$f'(x) = \frac{1}{2\sqrt{x}}$`,
        t`$\frac{\sqrt{x + h} - \sqrt{x}}{h} = \frac{(x + h) - x}{h(\sqrt{x + h} + \sqrt{x})} = \frac{1}{\sqrt{x + h} + \sqrt{x}} \to \frac{1}{2\sqrt{x}}$.`],
    ["deriv", 4, t`Use the limit definition of the derivative to find $f'(x)$ for $f(x) = x^3$.`, t`$f'(x) = 3x^2$`,
        t`$\frac{(x + h)^3 - x^3}{h} = \frac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2 \to 3x^2$.`],
    ["deriv", 5, t`Is $f(x) = x|x|$ differentiable at $x = 0$? If so, find $f'(0)$.`, t`Yes, $f'(0) = 0$.`,
        t`$\frac{f(h) - f(0)}{h} = \frac{h|h|}{h} = |h| \to 0$. So $f$ is differentiable at $0$ with $f'(0) = 0$.`],
    ["deriv", 7, t`Let $f(x) = x^2\sin\left(\frac{1}{x}\right)$ for $x \ne 0$ and $f(0) = 0$. Show that $f$ is differentiable at $0$ but $f'$ is not continuous at $0$.`, t`$f'(0) = 0$, but $\lim_{x\to 0} f'(x)$ does not exist.`,
        t`$\frac{f(h) - f(0)}{h} = h\sin\frac{1}{h}$, and $|h\sin\frac{1}{h}| \le |h| \to 0$, so $f'(0) = 0$.
For $x \ne 0$: $f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$. The first term $\to 0$, but $\cos\frac{1}{x}$ has no limit as $x \to 0$ (it takes values $1$ and $-1$ along $x = \frac{1}{2n\pi}$ and $x = \frac{1}{(2n+1)\pi}$). So $\lim_{x\to 0} f'(x)$ doesn't exist and $f'$ is not continuous at $0$.`],
    ["deriv", 5, t`Find $a$ and $b$ so that $f(x) = \begin{cases} x^2 & x \le 1 \\ ax + b & x > 1\end{cases}$ is differentiable everywhere.`, t`$a = 2$, $b = -1$`,
        t`Continuity at $1$: $1 = a + b$. Matching derivatives at $1$: $2x\big|_{x=1} = 2 = a$. So $a = 2$ and $b = -1$.`],
    ["deriv", 4, t`Let $f(x) = x + e^x$. Show that $f$ has an inverse and find $(f^{-1})'(1)$.`, t`$\frac{1}{2}$`,
        t`$f'(x) = 1 + e^x > 0$, so $f$ is strictly increasing, hence one-to-one, and its inverse is differentiable by the Inverse Function Theorem.
$f(0) = 1$, so $(f^{-1})'(1) = \frac{1}{f'(0)} = \frac{1}{2}$.`],
    ["deriv", 4, t`Differentiate $y = \ln(\sec x + \tan x)$ and simplify.`, t`$y' = \sec x$`,
        t`$y' = \frac{\sec x\tan x + \sec^2 x}{\sec x + \tan x} = \frac{\sec x(\tan x + \sec x)}{\sec x + \tan x} = \sec x$.`],
    ["deriv", 5, t`Differentiate $y = x^{\sin x}$ for $x > 0$.`, t`$y' = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right)$`,
        t`$\ln y = \sin x\ln x$. Differentiate: $\frac{y'}{y} = \cos x\ln x + \frac{\sin x}{x}$. Multiply by $y = x^{\sin x}$.`],
    ["deriv", 6, t`Find the tangent line to the folium $x^3 + y^3 = 6xy$ at the point $(3, 3)$.`, t`$y = -x + 6$`,
        t`Differentiate: $3x^2 + 3y^2 y' = 6y + 6xy'$, so $y' = \frac{2y - x^2}{y^2 - 2x}$.
At $(3, 3)$: $y' = \frac{6 - 9}{9 - 6} = -1$. Tangent: $y - 3 = -(x - 3)$, i.e. $y = -x + 6$.`],
    ["deriv", 6, t`For the circle $x^2 + y^2 = 25$, find $\frac{d^2y}{dx^2}$ in terms of $y$.`, t`$y'' = -\frac{25}{y^3}$`,
        t`$2x + 2yy' = 0$, so $y' = -\frac{x}{y}$.
$y'' = -\frac{y - xy'}{y^2} = -\frac{y + x^2/y}{y^2} = -\frac{x^2 + y^2}{y^3} = -\frac{25}{y^3}$.`],
    ["deriv", 6, t`Differentiate $y = \arctan\left(\dfrac{1 + x}{1 - x}\right)$ and simplify.`, t`$y' = \frac{1}{1 + x^2}$`,
        t`Let $u = \frac{1 + x}{1 - x}$; then $u' = \frac{(1 - x) + (1 + x)}{(1 - x)^2} = \frac{2}{(1 - x)^2}$.
$1 + u^2 = \frac{(1 - x)^2 + (1 + x)^2}{(1 - x)^2} = \frac{2(1 + x^2)}{(1 - x)^2}$.
So $y' = \frac{u'}{1 + u^2} = \frac{2}{2(1 + x^2)} = \frac{1}{1 + x^2}$.`],
    ["deriv", 5, t`Let $f(x) = x^5 + 2x + 1$. Explain why $f$ has an inverse and find $(f^{-1})'(4)$.`, t`$(f^{-1})'(4) = \frac{1}{7}$`,
        t`$f'(x) = 5x^4 + 2 > 0$, so $f$ is strictly increasing and one-to-one.
$f(1) = 4$, so $(f^{-1})'(4) = \frac{1}{f'(1)} = \frac{1}{7}$.`],
    ["deriv", 6, t`Derive the formula $\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$ for $-1 < x < 1$.`, t`Differentiate $\sin y = x$ implicitly.`,
        t`Let $y = \arcsin x$, so $\sin y = x$ with $-\frac{\pi}{2} < y < \frac{\pi}{2}$. Differentiating: $\cos y\cdot y' = 1$.
On this interval $\cos y > 0$, so $\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$, and $y' = \frac{1}{\sqrt{1 - x^2}}$. $\blacksquare$`],
    ["deriv", 5, t`Use logarithmic differentiation to find $y'$ for $y = \dfrac{(x^2 + 1)^3 (x - 1)^2}{\sqrt{x}}$.`, t`$y' = y\left(\frac{6x}{x^2 + 1} + \frac{2}{x - 1} - \frac{1}{2x}\right)$`,
        t`$\ln|y| = 3\ln(x^2 + 1) + 2\ln|x - 1| - \frac{1}{2}\ln x$.
Differentiate: $\frac{y'}{y} = \frac{6x}{x^2 + 1} + \frac{2}{x - 1} - \frac{1}{2x}$, then multiply by $y$.`],
    ["deriv", 6, t`Let $f(x) = x^3 + x$ and $g = f^{-1}$. Find $g''(2)$.`, t`$-\frac{3}{32}$`,
        t`$f(1) = 2$, so $g(2) = 1$. From $f(g(y)) = y$: $g'(y) = \frac{1}{f'(g(y))}$. Differentiating again,
$g''(y) = -\frac{f''(g(y))\,g'(y)}{f'(g(y))^2} = -\frac{f''(g(y))}{f'(g(y))^3}$.
$f'(1) = 4$ and $f''(1) = 6$, so $g''(2) = -\frac{6}{64} = -\frac{3}{32}$.`],
    ["deriv", 6, t`Find the equations of both tangent lines to $y = x^2$ that pass through the point $(1, -3)$.`, t`$y = 6x - 9$ and $y = -2x - 1$`,
        t`The tangent at $(a, a^2)$ is $y = a^2 + 2a(x - a)$. It passes through $(1, -3)$ when $-3 = a^2 + 2a(1 - a)$, i.e. $a^2 - 2a - 3 = 0$, so $a = 3$ or $a = -1$.
$a = 3$: $y = 9 + 6(x - 3) = 6x - 9$. $a = -1$: $y = 1 - 2(x + 1) = -2x - 1$.`],
    ["deriv", 6, t`Prove by induction that $\frac{d^n}{dx^n}\left(xe^x\right) = (x + n)e^x$ for all $n \ge 1$.`, t`Induction on $n$.`,
        t`$n = 1$: $(xe^x)' = e^x + xe^x = (x + 1)e^x$.
Suppose $\frac{d^n}{dx^n}(xe^x) = (x + n)e^x$. Then $\frac{d^{n+1}}{dx^{n+1}}(xe^x) = \frac{d}{dx}\left[(x + n)e^x\right] = e^x + (x + n)e^x = (x + n + 1)e^x$. $\blacksquare$`],
    ["deriv", 4, t`Show that $f(x) = |x - 2|$ is not differentiable at $x = 2$.`, t`The one-sided difference quotients are $1$ and $-1$.`,
        t`$\frac{f(2 + h) - f(2)}{h} = \frac{|h|}{h}$, which is $1$ for $h > 0$ and $-1$ for $h < 0$. The one-sided limits differ, so $f'(2)$ doesn't exist.`],
    ["deriv", 4, t`Where is $f(x) = |x^2 - 1|$ differentiable? Find $f'$ where it exists.`, t`Everywhere except $x = \pm 1$; $f'(x) = 2x$ for $|x| > 1$ and $f'(x) = -2x$ for $|x| < 1$.`,
        t`For $|x| > 1$, $f(x) = x^2 - 1$, so $f'(x) = 2x$. For $|x| < 1$, $f(x) = 1 - x^2$, so $f'(x) = -2x$.
At $x = 1$ the left derivative is $-2$ and the right derivative is $2$, so $f$ is not differentiable there. $f$ is even, so the same happens at $x = -1$.`],
    ["deriv", 4, t`Suppose $g(1) = 3$ and $g'(1) = -2$. (a) If $f(x) = g(x)^2$, find $f'(1)$. (b) If $h(x) = g(x^2)$, find $h'(1)$.`, t`(a) $-12$ (b) $-4$`,
        t`(a) $f'(x) = 2g(x)g'(x)$, so $f'(1) = 2(3)(-2) = -12$.
(b) $h'(x) = g'(x^2)\cdot 2x$, so $h'(1) = g'(1)\cdot 2 = -4$.`],
    ["deriv", 6, t`Let $f(x) = x^2$ for rational $x$ and $f(x) = 0$ for irrational $x$. Show that $f$ is differentiable at $0$, and that $f$ is not continuous at $1$.`, t`$f'(0) = 0$; at $1$, rational and irrational sequences give different limits.`,
        t`For $h \ne 0$, $\left|\frac{f(h) - f(0)}{h}\right| \le \frac{h^2}{|h|} = |h| \to 0$, so by the Squeeze Theorem $f'(0) = 0$.
At $1$: take rationals $r_n \to 1$ and irrationals $s_n \to 1$. Then $f(r_n) = r_n^2 \to 1$ but $f(s_n) = 0$, so $\lim_{x\to 1} f(x)$ doesn't exist (sequential characterization) and $f$ is not continuous at $1$.`],
    ["deriv", 5, t`Find $\frac{dy}{dx}$ if $e^{xy} = x + y$.`, t`$y' = \frac{1 - ye^{xy}}{xe^{xy} - 1}$`,
        t`Differentiate: $e^{xy}(y + xy') = 1 + y'$. Collect $y'$: $y'(xe^{xy} - 1) = 1 - ye^{xy}$.`],
    ["deriv", 5, t`Show that the hyperbolas $x^2 - y^2 = a$ and $xy = b$ ($a, b \ne 0$) meet at right angles wherever they intersect.`, t`The product of the slopes is $-1$.`,
        t`On $x^2 - y^2 = a$: $2x - 2yy' = 0$, slope $\frac{x}{y}$. On $xy = b$: $y + xy' = 0$, slope $-\frac{y}{x}$.
At an intersection point ($x, y \ne 0$ since $b \ne 0$) the product of the slopes is $\frac{x}{y}\cdot\left(-\frac{y}{x}\right) = -1$, so the tangents are perpendicular. $\blacksquare$`],
    ["deriv", 5, t`Let $f(x) = x(x - 1)(x - 2)\cdots(x - 10)$. Find $f'(0)$.`, t`$f'(0) = 10! = 3628800$`,
        t`$f'(0) = \lim_{h\to 0}\frac{f(h) - f(0)}{h} = \lim_{h\to 0}(h - 1)(h - 2)\cdots(h - 10) = (-1)(-2)\cdots(-10) = (-1)^{10}10! = 10!$.`],
    ["deriv", 4, t`Find all $r$ such that $y = e^{rx}$ satisfies $y'' + y' - 6y = 0$.`, t`$r = 2$ or $r = -3$`,
        t`$y' = re^{rx}$, $y'' = r^2e^{rx}$, so $(r^2 + r - 6)e^{rx} = 0$. Since $e^{rx} > 0$: $r^2 + r - 6 = (r + 3)(r - 2) = 0$.`],

    // ---- linear approximation & Newton ----
    ["approx", 4, t`Use linearization to estimate $\sqrt[3]{28}$.`, t`$\sqrt[3]{28} \approx 3 + \frac{1}{27} = \frac{82}{27}$`,
        t`$f(x) = x^{1/3}$ at $a = 27$: $f(27) = 3$, $f'(27) = \frac{1}{3}\cdot 27^{-2/3} = \frac{1}{27}$.
$L(28) = 3 + \frac{1}{27}(1) = \frac{82}{27} \approx 3.0370$.`],
    ["approx", 5, t`Estimate $\sqrt{4.1}$ using linearization, and bound the error. Is the estimate too big or too small?`, t`$\approx 2.025$, error $\le \frac{1}{6400}$; too big.`,
        t`At $a = 4$: $L(x) = 2 + \frac{x - 4}{4}$, so $L(4.1) = 2.025$.
$f''(x) = -\frac{1}{4}x^{-3/2}$, so $|f''(x)| \le \frac{1}{4}\cdot 4^{-3/2} = \frac{1}{32}$ on $[4, 4.1]$.
Error bound: $|f(x) - L(x)| \le \frac{M}{2}(x - a)^2 = \frac{1}{64}(0.1)^2 = \frac{1}{6400}$.
$f'' < 0$, so $f$ is concave down and lies below its tangent line: the estimate is too big.`],
    ["approx", 5, t`Use linearization to estimate $\sqrt{1.1}$. Is your estimate too big or too small?`, t`$L(x) = 1 + \frac{x}{2}$; $\sqrt{1.1} \approx 1.05$, an overestimate.`,
        t`$f(0) = 1$, $f'(0) = \frac{1}{2}$, so $L(x) = 1 + \frac{x}{2}$ and $\sqrt{1.1} \approx 1.05$.
$f''(x) = -\frac{1}{4}(1 + x)^{-3/2} < 0$, so $f$ is concave down and lies below its tangent line: the estimate is too big.`],
    ["approx", 5, t`Use linearization to estimate $\tan(0.8)$.`, t`$\approx 1 + 2\left(0.8 - \frac{\pi}{4}\right) \approx 1.0292$`,
        t`$\tan\frac{\pi}{4} = 1$ and $\sec^2\frac{\pi}{4} = 2$, so $L(x) = 1 + 2\left(x - \frac{\pi}{4}\right)$.
$0.8 - \frac{\pi}{4} \approx 0.014602$, so $\tan(0.8) \approx 1.0292$.`],
    ["approx", 6, t`Apply Newton's method to $f(x) = x^3 - 2x - 5$ with $x_0 = 2$. Find $x_1$ and $x_2$.`, t`$x_1 = 2.1$, $x_2 \approx 2.094568$`,
        t`$f'(x) = 3x^2 - 2$.
$x_1 = 2 - \frac{f(2)}{f'(2)} = 2 - \frac{-1}{10} = 2.1$.
$f(2.1) = 9.261 - 4.2 - 5 = 0.061$ and $f'(2.1) = 13.23 - 2 = 11.23$, so $x_2 = 2.1 - \frac{0.061}{11.23} \approx 2.094568$.`],
    ["approx", 4, t`Apply Newton's method to $f(x) = x^2 - 2$ with $x_0 = 1$. Find $x_1$ and $x_2$ exactly.`, t`$x_1 = \frac{3}{2}$, $x_2 = \frac{17}{12}$`,
        t`$x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{x_n^2 + 2}{2x_n}$.
$x_1 = \frac{1 + 2}{2} = \frac{3}{2}$. $x_2 = \frac{9/4 + 2}{3} = \frac{17}{12}$.`],
    ["approx", 5, t`Show that Newton's method applied to $f(x) = \frac{1}{x} - a$ ($a > 0$) gives $x_{n+1} = x_n(2 - ax_n)$, a way to compute $\frac{1}{a}$ without dividing.`, t`Simplify $x_n - f(x_n)/f'(x_n)$.`,
        t`$f'(x) = -\frac{1}{x^2}$. Then $x_{n+1} = x_n - \frac{1/x_n - a}{-1/x_n^2} = x_n + x_n^2\left(\frac{1}{x_n} - a\right) = x_n + x_n - ax_n^2 = x_n(2 - ax_n)$. $\blacksquare$`],
    ["approx", 5, t`Show that Newton's method fails for $f(x) = x^{1/3}$ from any starting point $x_0 \ne 0$.`, t`$x_{n+1} = -2x_n$, which diverges.`,
        t`$f'(x) = \frac{1}{3}x^{-2/3}$, so $x_{n+1} = x_n - \frac{x_n^{1/3}}{\frac{1}{3}x_n^{-2/3}} = x_n - 3x_n = -2x_n$.
So $|x_n| = 2^n|x_0| \to \infty$: the iterates move away from the root $0$.`],
    ["approx", 5, t`The radius of a sphere is measured as $10$ cm with a possible error of $0.1$ cm. Use differentials to estimate the maximum error in the computed volume, and the relative error.`, t`About $40\pi \approx 126$ cm³, a relative error of about $3\%$.`,
        t`$V = \frac{4}{3}\pi r^3$, so $dV = 4\pi r^2\,dr = 4\pi(100)(0.1) = 40\pi$ cm³.
Relative error: $\frac{dV}{V} = 3\frac{dr}{r} = 3(0.01) = 0.03$.`],
    ["approx", 4, t`Show that Newton's method for $f(x) = x^3 - 2x + 2$ starting at $x_0 = 0$ never converges.`, t`The iterates alternate $0, 1, 0, 1, \dots$`,
        t`$f'(x) = 3x^2 - 2$. $x_1 = 0 - \frac{f(0)}{f'(0)} = 0 - \frac{2}{-2} = 1$, and $x_2 = 1 - \frac{f(1)}{f'(1)} = 1 - \frac{1}{1} = 0$.
So the iterates cycle $0, 1, 0, 1, \dots$ and never converge (and neither is a root: $f(0) = 2$, $f(1) = 1$).`],
    ["approx", 6, t`Prove that $\sqrt{1 + x} \le 1 + \frac{x}{2}$ for all $x \ge -1$.`, t`Show $g(x) = 1 + \frac{x}{2} - \sqrt{1 + x}$ has minimum $0$ at $x = 0$.`,
        t`$g(0) = 0$ and $g'(x) = \frac{1}{2} - \frac{1}{2\sqrt{1 + x}}$ for $x > -1$.
$g'(x) < 0$ for $-1 < x < 0$ and $g'(x) > 0$ for $x > 0$, so $g$ has its minimum at $x = 0$ (and $g(-1) = \frac{1}{2} \ge 0$). Hence $g(x) \ge 0$. $\blacksquare$`],
    ["approx", 4, t`Use linearization to estimate $(1.01)^{10}$.`, t`$L(x) = 1 + kx$; $(1.01)^{10} \approx 1.1$`,
        t`$f(0) = 1$ and $f'(0) = k$, so $L(x) = 1 + kx$. With $k = 10$, $x = 0.01$: $(1.01)^{10} \approx 1.1$.`],
    ["approx", 5, t`Use linearization to estimate $\cos 61^\circ$.`, t`$\approx \frac{1}{2} - \frac{\sqrt{3}}{2}\cdot\frac{\pi}{180} \approx 0.4849$`,
        t`$61^\circ = \frac{\pi}{3} + \frac{\pi}{180}$. $L(x) = \cos\frac{\pi}{3} - \sin\frac{\pi}{3}\left(x - \frac{\pi}{3}\right) = \frac{1}{2} - \frac{\sqrt{3}}{2}\left(x - \frac{\pi}{3}\right)$.
So $\cos 61^\circ \approx 0.5 - 0.8660\cdot 0.017453 \approx 0.4849$. (Angles must be in radians.)`],
    ["approx", 5, t`Apply one step of Newton's method to solve $x = \cos x$, starting from $x_0 = 1$.`, t`$x_1 = 1 - \frac{1 - \cos 1}{1 + \sin 1} \approx 0.7504$`,
        t`Let $f(x) = x - \cos x$, $f'(x) = 1 + \sin x$.
$x_1 = 1 - \frac{1 - \cos 1}{1 + \sin 1} \approx 1 - \frac{0.459698}{1.841471} \approx 0.750364$.`],
    ["approx", 3, t`For $f(x) = x^2$, show that the error of the linear approximation at $a$ is exactly $h^2$, where $h = x - a$.`, t`$f(a + h) - L(a + h) = h^2$`,
        t`$L(x) = a^2 + 2a(x - a)$. Then $f(a + h) - L(a + h) = (a + h)^2 - a^2 - 2ah = h^2$.`],
    ["approx", 4, t`Use linearization to estimate $\sqrt{99.8}$.`, t`$\approx 9.99$`,
        t`$f(x) = \sqrt{x}$ at $a = 100$: $f(100) = 10$, $f'(100) = \frac{1}{20}$.
$L(99.8) = 10 + \frac{1}{20}(-0.2) = 9.99$.`],
];

export default rows;
