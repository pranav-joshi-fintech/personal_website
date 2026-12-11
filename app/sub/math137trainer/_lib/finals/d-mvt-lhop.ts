import type { Row } from "./row";

const t = String.raw;

// Mean Value Theorem (18) and L'Hôpital's rule (16)
const rows: Row[] = [
    ["mvt", 6, t`Suppose $f$ is differentiable on $\mathbb{R}$, $f'(x) = f(x)$ for all $x$, and $f(0) = 1$. Prove that $f(x) = e^x$.`, t`Show $g(x) = f(x)e^{-x}$ is constant.`,
        t`Let $g(x) = f(x)e^{-x}$. Then $g'(x) = f'(x)e^{-x} - f(x)e^{-x} = 0$ for all $x$.
A function with zero derivative on an interval is constant (a consequence of the MVT), so $g(x) = g(0) = 1$, i.e. $f(x) = e^x$. $\blacksquare$`],
    ["mvt", 6, t`Prove that $x^3 + 3x + 1 = 0$ has exactly one real root.`, t`IVT for existence, Rolle for uniqueness.`,
        t`Existence: $f(x) = x^3 + 3x + 1$ is continuous, $f(-1) = -3 < 0$ and $f(0) = 1 > 0$, so the IVT gives a root.
Uniqueness: if $f(a) = f(b) = 0$ with $a < b$, Rolle's Theorem gives $c$ with $f'(c) = 3c^2 + 3 = 0$, impossible. $\blacksquare$`],
    ["mvt", 5, t`Prove that $|\sin a - \sin b| \le |a - b|$ for all real $a, b$.`, t`MVT with $|\cos c| \le 1$.`,
        t`If $a = b$ it's trivial. Otherwise, by the MVT there is $c$ between $a$ and $b$ with $\sin a - \sin b = \cos c\,(a - b)$.
Since $|\cos c| \le 1$, $|\sin a - \sin b| \le |a - b|$. $\blacksquare$`],
    ["mvt", 6, t`Prove that $e^x \ge 1 + x$ for all real $x$.`, t`$g(x) = e^x - 1 - x$ has a global minimum $0$ at $x = 0$.`,
        t`Let $g(x) = e^x - 1 - x$. Then $g'(x) = e^x - 1$, which is negative for $x < 0$ and positive for $x > 0$.
So $g$ decreases on $(-\infty, 0]$ and increases on $[0, \infty)$, and its minimum is $g(0) = 0$. Hence $g(x) \ge 0$. $\blacksquare$`],
    ["mvt", 5, t`Prove that $\ln(1 + x) < x$ for all $x > 0$.`, t`MVT on $\ln(1 + t)$ over $[0, x]$.`,
        t`By the MVT, $\ln(1 + x) - \ln 1 = \frac{1}{1 + c}\cdot x$ for some $c \in (0, x)$.
Since $c > 0$, $\frac{1}{1 + c} < 1$, so $\ln(1 + x) < x$. $\blacksquare$`],
    ["mvt", 6, t`Prove that $\arctan x + \arctan\frac{1}{x} = \frac{\pi}{2}$ for all $x > 0$.`, t`The derivative is $0$, so the function is constant.`,
        t`Let $g(x) = \arctan x + \arctan\frac{1}{x}$. Then $g'(x) = \frac{1}{1 + x^2} + \frac{-1/x^2}{1 + 1/x^2} = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0$.
A function with zero derivative on an interval is constant (by the MVT), so $g(x) = g(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$. $\blacksquare$`],
    ["mvt", 4, t`Suppose $f(0) = -3$ and $f'(x) \le 5$ for all $x$. What is the largest possible value of $f(2)$? Justify.`, t`$7$`,
        t`By the MVT, $f(2) - f(0) = 2f'(c) \le 10$, so $f(2) \le 7$. The function $f(x) = 5x - 3$ attains it.`],
    ["mvt", 6, t`Prove that $\sqrt{1 + x} < 1 + \frac{x}{2}$ for $x > 0$.`, t`MVT on $\sqrt{1 + t}$ over $[0, x]$.`,
        t`By the MVT there is $c \in (0, x)$ with $\sqrt{1 + x} - 1 = \frac{x}{2\sqrt{1 + c}}$.
Since $c > 0$, $\sqrt{1 + c} > 1$, so $\sqrt{1 + x} - 1 < \frac{x}{2}$. $\blacksquare$`],
    ["mvt", 6, t`Prove that if $f'(x) > 0$ for all $x \in (a, b)$, then $f$ is strictly increasing on $(a, b)$.`, t`MVT on $[x_1, x_2]$.`,
        t`Let $a < x_1 < x_2 < b$. $f$ is differentiable (hence continuous) on $[x_1, x_2]$, so the MVT gives $c \in (x_1, x_2)$ with $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$.
Both factors are positive, so $f(x_2) > f(x_1)$. $\blacksquare$`],
    ["mvt", 6, t`Prove that $2\sqrt{x} > 3 - \frac{1}{x}$ for all $x > 1$.`, t`$g(x) = 2\sqrt{x} - 3 + \frac{1}{x}$ is increasing with $g(1) = 0$.`,
        t`$g(1) = 2 - 3 + 1 = 0$ and $g'(x) = \frac{1}{\sqrt{x}} - \frac{1}{x^2} = \frac{x^{3/2} - 1}{x^2} > 0$ for $x > 1$.
So $g$ is strictly increasing on $[1, \infty)$ and $g(x) > g(1) = 0$ for $x > 1$. $\blacksquare$`],
    ["mvt", 6, t`Prove that $x^4 + 4x + c = 0$ has at most two real roots, for any constant $c$.`, t`$f'$ has only one root, so Rolle limits $f$ to two roots.`,
        t`$f'(x) = 4x^3 + 4 = 4(x + 1)(x^2 - x + 1)$, which is zero only at $x = -1$.
If $f$ had three roots $a < b < d$, Rolle's Theorem would give roots of $f'$ in $(a, b)$ and in $(b, d)$, two different roots. Contradiction. $\blacksquare$`],
    ["mvt", 3, t`Suppose $f$ is differentiable on $[1, 4]$, $f(1) = 2$ and $3 \le f'(x) \le 5$ for all $x$. Find the best possible bounds on $f(4)$.`, t`$11 \le f(4) \le 17$`,
        t`By the MVT, $f(4) - f(1) = 3f'(c)$ for some $c \in (1, 4)$, so $9 \le f(4) - 2 \le 15$, i.e. $11 \le f(4) \le 17$.
Both bounds are attained, by $f(x) = 2 + 3(x - 1)$ and $f(x) = 2 + 5(x - 1)$.`],
    ["mvt", 6, t`Show that $10 + \frac{1}{22} < \sqrt{101} < 10 + \frac{1}{20}$.`, t`$\sqrt{101} - 10 = \frac{1}{2\sqrt{c}}$ with $100 < c < 101$.`,
        t`By the MVT on $\sqrt{x}$ over $[100, 101]$: $\sqrt{101} - 10 = \frac{1}{2\sqrt{c}}$ for some $c \in (100, 101)$.
Then $10 < \sqrt{c} < \sqrt{101} < 11$, so $\frac{1}{22} < \frac{1}{2\sqrt{c}} < \frac{1}{20}$. $\blacksquare$`],
    ["mvt", 5, t`$f$ is differentiable with $f(0) = 0$, $f(1) = 1$, $f(2) = 1$. Show that (a) $f'(c) = \frac{1}{2}$ for some $c \in (0, 2)$, and (b) $f'(d) = 0$ for some $d \in (1, 2)$.`, t`(a) MVT on $[0, 2]$. (b) Rolle on $[1, 2]$.`,
        t`(a) MVT on $[0, 2]$: $f'(c) = \frac{f(2) - f(0)}{2} = \frac{1}{2}$.
(b) $f(1) = f(2)$, so Rolle on $[1, 2]$ gives $f'(d) = 0$.`],
    ["mvt", 6, t`Suppose $f$ is differentiable, $f(0) = 0$ and $|f'(x)| \le 1$ for all $x$. Prove that $|f(x)| \le |x|$ for all $x$.`, t`MVT between $0$ and $x$.`,
        t`For $x = 0$ it's clear. Otherwise the MVT gives $c$ between $0$ and $x$ with $f(x) = f(x) - f(0) = f'(c)\,x$.
So $|f(x)| = |f'(c)||x| \le |x|$. $\blacksquare$`],
    ["mvt", 5, t`Prove that $\tan x > x$ for $0 < x < \frac{\pi}{2}$.`, t`$g(x) = \tan x - x$ is increasing with $g(0) = 0$.`,
        t`$g(0) = 0$ and $g'(x) = \sec^2 x - 1 = \tan^2 x > 0$ on $\left(0, \frac{\pi}{2}\right)$.
So $g$ is strictly increasing there and $g(x) > 0$. $\blacksquare$`],
    ["mvt", 4, t`$f(x) = 1 - x^{2/3}$ satisfies $f(-1) = f(1) = 0$, but $f'(x) \ne 0$ for every $x$ in $(-1, 1)$ where it exists. Why doesn't this contradict Rolle's Theorem?`, t`$f$ is not differentiable at $x = 0$.`,
        t`$f'(x) = -\frac{2}{3}x^{-1/3}$ for $x \ne 0$, which is never $0$, and $f'(0)$ does not exist (the graph has a cusp).
Rolle's Theorem needs differentiability on all of $(-1, 1)$, so it doesn't apply.`],
    ["mvt", 5, t`Prove that $|\arctan a - \arctan b| \le |a - b|$ for all real $a, b$.`, t`MVT with $\frac{1}{1 + c^2} \le 1$.`,
        t`By the MVT, $\arctan a - \arctan b = \frac{1}{1 + c^2}(a - b)$ for some $c$ between them.
Since $0 < \frac{1}{1 + c^2} \le 1$, the inequality follows. $\blacksquare$`],

    // ---- L'Hôpital ----
    ["lhop", 5, t`Find $\displaystyle\lim_{x\to 0^+}(1 + \sin 2x)^{1/x}$.`, t`$e^2$`,
        t`Let $y = (1 + \sin 2x)^{1/x}$, so $\ln y = \frac{\ln(1 + \sin 2x)}{x}$, a $\frac{0}{0}$ form.
L'Hôpital: $\frac{2\cos 2x/(1 + \sin 2x)}{1} \to 2$. So $\ln y \to 2$ and, since $e^x$ is continuous, $y \to e^2$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to 0}\frac{x - \sin x}{x^3}$.`, t`$\frac{1}{6}$`,
        t`Three applications of L'Hôpital: $\frac{1 - \cos x}{3x^2} \to \frac{\sin x}{6x} \to \frac{\cos x}{6} \to \frac{1}{6}$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to 0^+} x\ln x$.`, t`$0$`,
        t`Rewrite as $\frac{\ln x}{1/x}$ ($\frac{-\infty}{\infty}$). L'Hôpital: $\frac{1/x}{-1/x^2} = -x \to 0$.`],
    ["lhop", 5, t`Find $\displaystyle\lim_{x\to 0^+} x^x$.`, t`$1$`,
        t`$x^x = e^{x\ln x}$, and $x\ln x \to 0$ (write it as $\frac{\ln x}{1/x}$ and use L'Hôpital). So $x^x \to e^0 = 1$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to\infty} x^{1/x}$.`, t`$1$`,
        t`$\ln\left(x^{1/x}\right) = \frac{\ln x}{x}$, an $\frac{\infty}{\infty}$ form. L'Hôpital: $\frac{1/x}{1} \to 0$. So $x^{1/x} = e^{\ln x / x} \to e^0 = 1$.`],
    ["lhop", 6, t`Find $\displaystyle\lim_{x\to 0}\left(\frac{1}{x} - \frac{1}{\sin x}\right)$.`, t`$0$`,
        t`Combine: $\frac{\sin x - x}{x\sin x}$, which is $\frac{0}{0}$.
L'Hôpital: $\frac{\cos x - 1}{\sin x + x\cos x}$, still $\frac{0}{0}$. Again: $\frac{-\sin x}{2\cos x - x\sin x} \to \frac{0}{2} = 0$.`],
    ["lhop", 5, t`Find $\displaystyle\lim_{x\to\infty}\left(1 + \frac{3}{x}\right)^{2x}$.`, t`$e^6$`,
        t`Take logs: $2x\ln\left(1 + \frac{3}{x}\right) = \frac{2\ln(1 + 3/x)}{1/x}$, which is $\frac{0}{0}$.
L'Hôpital: $\frac{2\cdot\frac{-3/x^2}{1 + 3/x}}{-1/x^2} = \frac{6}{1 + 3/x} \to 6$. So the limit is $e^6$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to 0}\frac{\tan x - x}{x^3}$.`, t`$\frac{1}{3}$`,
        t`L'Hôpital: $\frac{\sec^2 x - 1}{3x^2} = \frac{\tan^2 x}{3x^2} = \frac{1}{3}\left(\frac{\tan x}{x}\right)^2 \to \frac{1}{3}$.`],
    ["lhop", 5, t`Find $\displaystyle\lim_{x\to 1} x^{1/(1 - x)}$.`, t`$e^{-1}$`,
        t`Take logs: $\frac{\ln x}{1 - x}$, which is $\frac{0}{0}$. L'Hôpital: $\frac{1/x}{-1} \to -1$. So the limit is $e^{-1}$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to\infty} x\left(e^{1/x} - 1\right)$.`, t`$1$`,
        t`Let $u = \frac{1}{x} \to 0^+$: $\frac{e^u - 1}{u}$, and by L'Hôpital this tends to $e^0 = 1$.`],
    ["lhop", 6, t`Find $\displaystyle\lim_{x\to 0}\frac{e^x - e^{-x} - 2x}{x - \sin x}$.`, t`$2$`,
        t`Apply L'Hôpital three times ($\frac{0}{0}$ each time):
$\frac{e^x + e^{-x} - 2}{1 - \cos x} \to \frac{e^x - e^{-x}}{\sin x} \to \frac{e^x + e^{-x}}{\cos x} \to \frac{2}{1} = 2$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to\infty}\frac{(\ln x)^2}{x}$.`, t`$0$`,
        t`L'Hôpital: $\frac{2\ln x\cdot\frac{1}{x}}{1} = \frac{2\ln x}{x}$, again $\frac{\infty}{\infty}$: $\frac{2/x}{1} \to 0$.`],
    ["lhop", 6, t`Find $\displaystyle\lim_{x\to 0^+}(\sin x)^x$.`, t`$1$`,
        t`Take logs: $x\ln\sin x = \frac{\ln\sin x}{1/x}$. L'Hôpital: $\frac{\cos x/\sin x}{-1/x^2} = -\frac{x^2\cos x}{\sin x} = -x\cos x\cdot\frac{x}{\sin x} \to 0$.
So the limit is $e^0 = 1$.`],
    ["lhop", 4, t`Find $\displaystyle\lim_{x\to\pi/2^-}(\sec x - \tan x)$.`, t`$0$`,
        t`$\sec x - \tan x = \frac{1 - \sin x}{\cos x}$, which is $\frac{0}{0}$. L'Hôpital: $\frac{-\cos x}{-\sin x} \to \frac{0}{1} = 0$.`],
    ["lhop", 5, t`Explain why L'Hôpital's rule gives no answer for $\displaystyle\lim_{x\to\infty}\frac{x + \sin x}{x}$, and find the limit another way.`, t`The derivative ratio $1 + \cos x$ has no limit; the actual limit is $1$.`,
        t`L'Hôpital gives $\frac{1 + \cos x}{1}$, which oscillates, so the rule's hypothesis (that the limit of $f'/g'$ exists) fails. That doesn't mean the original limit fails to exist.
Directly: $\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x} \to 1$, since $\left|\frac{\sin x}{x}\right| \le \frac{1}{x}$.`],
    ["lhop", 6, t`Find $\displaystyle\lim_{x\to 0}\frac{\cos x - 1 + \frac{x^2}{2}}{x^4}$.`, t`$\frac{1}{24}$`,
        t`Four applications of L'Hôpital: $\frac{-\sin x + x}{4x^3} \to \frac{-\cos x + 1}{12x^2} \to \frac{\sin x}{24x} \to \frac{\cos x}{24} \to \frac{1}{24}$.`],
];

export default rows;
