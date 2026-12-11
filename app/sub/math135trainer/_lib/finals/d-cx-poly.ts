import type { Row } from "./row";

const t = String.raw;

// Complex numbers (12) and polynomials (11)
const rows: Row[] = [
    ["cx", 4, t`Prove that for all $z, w \in \mathbb{C}$, $|zw| = |z||w|$.`,
        t`Use $|z|^2 = z\bar z$ and PCJ ($\overline{zw} = \bar z\,\bar w$), then take square roots of non-negative reals.`,
        t`$|zw|^2 = (zw)\overline{(zw)} = zw\,\bar z\,\bar w = (z\bar z)(w \bar w) = |z|^2|w|^2$, using PCJ. Both $|zw|$ and $|z||w|$ are non-negative reals, so taking square roots gives $|zw| = |z||w|$.`,
        t`• Say why taking square roots is allowed (both sides $\ge 0$).
• Expanding with $z = a + bi$, $w = c + di$ also works but is long; if you do it, show every term.`],
    ["cx", 4, t`Write $(1 + i)^{10}$ in standard form.`,
        t`Polar form: $1 + i = \sqrt2\, e^{i\pi/4}$. Then DMT.`,
        t`$1 + i = \sqrt{2}\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$. By DMT, $(1 + i)^{10} = 2^5\left(\cos\frac{10\pi}{4} + i\sin\frac{10\pi}{4}\right) = 32\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 32i$.`,
        t`• $(\sqrt2)^{10} = 2^5$, not $2^{10}$.
• Reduce the angle: $\frac{10\pi}{4} = 2\pi + \frac{\pi}{2}$.`],
    ["cx", 5, t`Find all $z \in \mathbb{C}$ with $z^4 = -16$, in standard form.`,
        t`CNRT: $-16 = 16e^{i\pi}$, so $z = 2e^{i(\pi + 2k\pi)/4}$, $k = 0, 1, 2, 3$.`,
        t`$-16 = 16(\cos\pi + i\sin\pi)$. By CNRT the four solutions are $z_k = 2\left(\cos\frac{\pi + 2k\pi}{4} + i\sin\frac{\pi + 2k\pi}{4}\right)$, $k = 0, 1, 2, 3$, i.e. angles $\frac\pi4, \frac{3\pi}4, \frac{5\pi}{4}, \frac{7\pi}{4}$:
$z = \sqrt2 + \sqrt2 i,\ -\sqrt2 + \sqrt2 i,\ -\sqrt2 - \sqrt2 i,\ \sqrt2 - \sqrt2 i$.`,
        t`• Exactly $n$ distinct $n$-th roots: list all four.
• The modulus of each root is $16^{1/4} = 2$.`],
    ["cx", 6, t`Prove De Moivre's Theorem (DMT) for natural numbers: $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ for all $n \in \mathbb{N}$.`,
        t`POMI. In the step, multiply and use the angle-sum formulas.`,
        t`Base case $n = 1$: trivial.
Assume it holds for $n = k$. Then
$(\cos\theta + i\sin\theta)^{k+1} = (\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta)$
$= (\cos k\theta\cos\theta - \sin k\theta\sin\theta) + i(\sin k\theta\cos\theta + \cos k\theta\sin\theta)$
$= \cos((k+1)\theta) + i\sin((k+1)\theta)$
by the angle-sum identities. By POMI, DMT holds for all $n \in \mathbb{N}$.`,
        t`• Name the trig identities used.`],
    ["cx", 6, t`Solve $z^2 - (3 + i)z + (2 + 2i) = 0$.`,
        t`Quadratic formula; you'll need a square root of $-2i$. Try $(a + bi)^2 = -2i$.`,
        t`Discriminant: $(3 + i)^2 - 4(2 + 2i) = 8 + 6i - 8 - 8i = -2i$.
Square root of $-2i$: $(a + bi)^2 = a^2 - b^2 + 2abi = -2i$ gives $a^2 = b^2$, $ab = -1$, so $a = 1, b = -1$: $(1 - i)^2 = -2i$.
So $z = \frac{(3 + i) \pm (1 - i)}{2}$, i.e. $z = 2$ or $z = 1 + i$.
Check: sum $3 + i$, product $2 + 2i$. ✓`,
        t`• The quadratic formula works over $\mathbb{C}$, but "$\sqrt{-2i}$" must be computed, not left.
• Check with sum and product of roots.`],
    ["cx", 4, t`Prove that $z \in \mathbb{R}$ if and only if $z = \bar z$.`,
        t`Write $z = a + bi$; $z = \bar z \iff 2bi = 0$.`,
        t`Write $z = a + bi$ with $a, b \in \mathbb{R}$. Then $z = \bar z \iff a + bi = a - bi \iff 2b = 0 \iff b = 0 \iff z \in \mathbb{R}$.`,
        t`• Each $\iff$ should be justified (equality of complex numbers means equal real and imaginary parts).`],
    ["cx", 5, t`Prove the triangle inequality: $|z + w| \le |z| + |w|$ for all $z, w \in \mathbb{C}$.`,
        t`Expand $|z + w|^2 = (z + w)(\bar z + \bar w)$ and use $\operatorname{Re}(u) \le |u|$.`,
        t`$|z + w|^2 = (z + w)\overline{(z + w)} = |z|^2 + z\bar w + \bar z w + |w|^2 = |z|^2 + 2\operatorname{Re}(z\bar w) + |w|^2$, since $\bar z w = \overline{z \bar w}$.
Since $\operatorname{Re}(u) \le |u|$, and $|z\bar w| = |z||w|$ (PM), $|z + w|^2 \le |z|^2 + 2|z||w| + |w|^2 = (|z| + |w|)^2$. Both sides are non-negative, so $|z + w| \le |z| + |w|$.`,
        t`• Justify $\operatorname{Re}(u) \le |u|$: $\operatorname{Re}(u)^2 \le \operatorname{Re}(u)^2 + \operatorname{Im}(u)^2$.`],
    ["cx", 4, t`Describe and sketch the set $\{z \in \mathbb{C} : |z - 1| = |z + i|\}$.`,
        t`Points equidistant from $1$ and $-i$. Or expand with $z = x + yi$.`,
        t`With $z = x + yi$: $(x - 1)^2 + y^2 = x^2 + (y + 1)^2 \iff -2x + 1 = 2y + 1 \iff y = -x$.
The set is the line $y = -x$: the perpendicular bisector of the segment from $1$ to $-i$.`,
        t`• Square both sides only after noting they are non-negative.`],
    ["cx", 5, t`Let $n \ge 2$. Prove that the sum of all $n$-th roots of unity is $0$.`,
        t`They are $1, \omega, \omega^2, \dots, \omega^{n-1}$ with $\omega = e^{2\pi i/n} \ne 1$: a geometric series.`,
        t`By CNRT the $n$-th roots of unity are $\omega^k$, $k = 0, \dots, n - 1$, with $\omega = \cos\frac{2\pi}{n} + i\sin\frac{2\pi}{n}$. Since $n \ge 2$, $\omega \ne 1$. So
$\sum_{k=0}^{n-1}\omega^k = \frac{\omega^n - 1}{\omega - 1} = \frac{1 - 1}{\omega - 1} = 0$.`,
        t`• The geometric series formula needs $\omega \ne 1$: that is where $n \ge 2$ is used.`],
    ["cx", 4, t`Find the smallest positive integer $n$ such that $(\sqrt3 + i)^n$ is a positive real number, and find its value.`,
        t`$\sqrt3 + i = 2e^{i\pi/6}$. Need $\frac{n\pi}{6}$ to be a multiple of $2\pi$.`,
        t`$\sqrt3 + i = 2\left(\cos\frac\pi6 + i\sin\frac\pi6\right)$, so by DMT $(\sqrt3 + i)^n = 2^n\left(\cos\frac{n\pi}{6} + i\sin\frac{n\pi}{6}\right)$. This is a positive real iff $\frac{n\pi}{6} = 2k\pi$ for an integer $k$, i.e. $12 \mid n$. Smallest: $n = 12$, value $2^{12} = 4096$.`,
        t`• "Real" alone would allow $n = 6$ (value $-64$); "positive" forces $12$.`],
    ["cx", 3, t`Prove that if $|z| = 1$ then $\bar z = \dfrac{1}{z}$.`,
        t`$z\bar z = |z|^2$.`,
        t`$z \bar z = |z|^2 = 1$. Since $|z| = 1$, $z \ne 0$, so dividing by $z$ gives $\bar z = \frac1z$.`,
        t`• Note $z \ne 0$ before dividing.`],
    ["cx", 5, t`Use De Moivre's Theorem to express $\cos 3\theta$ in terms of $\cos\theta$.`,
        t`Expand $(\cos\theta + i\sin\theta)^3$ binomially and take the real part.`,
        t`By DMT, $\cos3\theta + i\sin 3\theta = (\cos\theta + i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$.
Real parts: $\cos 3\theta = \cos^3\theta - 3\cos\theta\sin^2\theta = \cos^3\theta - 3\cos\theta(1 - \cos^2\theta) = 4\cos^3\theta - 3\cos\theta$.`,
        t`• Track the powers of $i$: $i^2 = -1$, $i^3 = -i$.`],

    // polynomials
    ["poly", 4, t`Find the remainder when $x^{100}$ is divided by $x^2 - 1$.`,
        t`DAP: $x^{100} = (x^2 - 1)q(x) + ax + b$. Plug in the roots $\pm1$.`,
        t`By DAP, $x^{100} = (x^2 - 1)q(x) + r(x)$ with $\deg r < 2$, so $r(x) = ax + b$. Substituting $x = 1$: $1 = a + b$. Substituting $x = -1$: $1 = -a + b$. So $a = 0$, $b = 1$: the remainder is $1$.`,
        t`• The remainder has degree less than the divisor, so it's $ax + b$ — not a constant you guess.`],
    ["poly", 5, t`Factor $p(x) = 2x^3 - 3x^2 - 3x + 2$ completely over $\mathbb{Q}$.`,
        t`RRT: rational roots are $\pm1, \pm2, \pm\frac12$. Find one, then divide (FT).`,
        t`By RRT any rational root $\frac rs$ has $r \mid 2$, $s \mid 2$: candidates $\pm1, \pm2, \pm\frac12$. $p(2) = 16 - 12 - 6 + 2 = 0$, so by FT $(x - 2) \mid p(x)$.
Dividing: $p(x) = (x - 2)(2x^2 + x - 1) = (x - 2)(2x - 1)(x + 1)$.`,
        t`• Check the root before dividing; show the division or the factor check.`],
    ["poly", 6, t`Prove the Rational Roots Theorem (RRT): if $p(x) = a_nx^n + \dots + a_0 \in \mathbb{Z}[x]$, $a_n \ne 0$, and $\frac rs$ (with $\gcd(r, s) = 1$, $s > 0$) is a root, then $r \mid a_0$ and $s \mid a_n$.`,
        t`Clear denominators: multiply $p(r/s) = 0$ by $s^n$. Isolate $a_0s^n$ and $a_nr^n$ and use CAD.`,
        t`Multiply $p(r/s) = 0$ by $s^n$: $a_nr^n + a_{n-1}r^{n-1}s + \dots + a_1rs^{n-1} + a_0s^n = 0$.
So $a_0 s^n = -r(a_nr^{n-1} + \dots + a_1s^{n-1})$, hence $r \mid a_0s^n$. Since $\gcd(r, s) = 1$, $\gcd(r, s^n) = 1$ (no prime divides both), so CAD gives $r \mid a_0$.
Similarly $a_nr^n = -s(a_{n-1}r^{n-1} + \dots + a_0s^{n-1})$, so $s \mid a_nr^n$ and CAD gives $s \mid a_n$.`,
        t`• $\gcd(r, s) = 1 \Rightarrow \gcd(r, s^n) = 1$ needs a reason (PAD or UFT).`],
    ["poly", 5, t`Given that $1 + 2i$ is a root of $p(x) = x^4 - 2x^3 + 6x^2 - 2x + 5$, factor $p$ over $\mathbb{R}$ and over $\mathbb{C}$.`,
        t`CJRT: $1 - 2i$ is also a root, so $(x - 1 - 2i)(x - 1 + 2i) = x^2 - 2x + 5$ divides $p$.`,
        t`$p$ has real coefficients, so by CJRT $1 - 2i$ is also a root. Then $(x - (1 + 2i))(x - (1 - 2i)) = x^2 - 2x + 5$ divides $p$. Dividing: $p(x) = (x^2 - 2x + 5)(x^2 + 1)$.
Over $\mathbb{R}$: $(x^2 - 2x + 5)(x^2 + 1)$ (both have negative discriminant, so are irreducible).
Over $\mathbb{C}$: $(x - 1 - 2i)(x - 1 + 2i)(x - i)(x + i)$.`,
        t`• CJRT needs real coefficients: say so.
• Justify irreducibility over $\mathbb{R}$ (negative discriminant).`],
    ["poly", 5, t`Prove the Conjugate Roots Theorem (CJRT): if $p(x)$ has real coefficients and $p(z) = 0$, then $p(\bar z) = 0$.`,
        t`Take conjugates of $p(z) = 0$; PCJ moves the bar through sums, products and powers; real coefficients are their own conjugates.`,
        t`Write $p(x) = \sum a_kx^k$ with $a_k \in \mathbb{R}$. Then $p(\bar z) = \sum a_k\bar z^k = \sum \overline{a_k}\,\overline{z^k} = \overline{\sum a_kz^k} = \overline{p(z)} = \bar 0 = 0$, using PCJ and $\overline{a_k} = a_k$.`,
        t`• The step $\overline{a_k} = a_k$ is exactly where "real coefficients" is used.`],
    ["poly", 5, t`Prove that every polynomial with real coefficients and odd degree has a real root.`,
        t`By FTA it has $n$ complex roots (with multiplicity). By CJRT non-real roots come in conjugate pairs. $n$ odd means one is left over.`,
        t`Let $\deg p = n$, odd. By FTA (and FT), $p$ has exactly $n$ complex roots counted with multiplicity. By CJRT, non-real roots occur in conjugate pairs $z, \bar z$ with $z \ne \bar z$ (and with equal multiplicity), so the number of non-real roots is even. Since $n$ is odd, at least one root is real.`,
        t`• Mention multiplicities (a pair contributes equally).`],
    ["poly", 6, t`Factor $x^4 + 1$ into irreducible factors over $\mathbb{C}$ and over $\mathbb{R}$.`,
        t`Roots are the 4th roots of $-1$ (CNRT). Pair conjugates to get real quadratics.`,
        t`By CNRT the roots of $x^4 = -1$ are $e^{i\pi/4}, e^{3i\pi/4}, e^{5i\pi/4}, e^{7i\pi/4}$, i.e. $\pm\frac{\sqrt2}{2} \pm \frac{\sqrt2}{2}i$.
Over $\mathbb{C}$: $\prod_k (x - e^{i(2k+1)\pi/4})$.
Pairing conjugates: $(x - e^{i\pi/4})(x - e^{-i\pi/4}) = x^2 - \sqrt2x + 1$ and $(x - e^{3i\pi/4})(x - e^{-3i\pi/4}) = x^2 + \sqrt2x + 1$.
Over $\mathbb{R}$: $x^4 + 1 = (x^2 - \sqrt2 x + 1)(x^2 + \sqrt2 x + 1)$, both irreducible (discriminant $2 - 4 < 0$).`,
        t`• "$x^4 + 1$ has no real roots, so it's irreducible over $\mathbb{R}$" is false: no roots ≠ irreducible for degree 4.`],
    ["poly", 4, t`Use the Rational Roots Theorem to prove that $\sqrt[3]{2}$ is irrational.`,
        t`$\sqrt[3]2$ is a root of $x^3 - 2$. List its possible rational roots.`,
        t`$\sqrt[3]2$ is a root of $p(x) = x^3 - 2 \in \mathbb{Z}[x]$. By RRT, any rational root is in $\{\pm1, \pm2\}$. But $p(1) = -1$, $p(-1) = -3$, $p(2) = 6$, $p(-2) = -10$, none zero. So $p$ has no rational roots, and $\sqrt[3]2$ is irrational.`,
        t`• Test every candidate.`],
    ["poly", 4, t`Find a polynomial with real coefficients of smallest degree having $2$ and $3 - i$ as roots.`,
        t`CJRT forces $3 + i$ too.`,
        t`By CJRT a real polynomial with root $3 - i$ also has $3 + i$, so the degree is at least 3. $(x - (3 - i))(x - (3 + i)) = x^2 - 6x + 10$. Answer: $(x - 2)(x^2 - 6x + 10) = x^3 - 8x^2 + 22x - 20$ (any non-zero real multiple also works).`,
        t`• Explain why degree 2 is impossible.`],
    ["poly", 3, t`Find $k$ such that $x - 2$ is a factor of $x^3 + kx^2 - 4x + 8$.`,
        t`FT: $x - 2$ is a factor iff $p(2) = 0$.`,
        t`By FT, $(x - 2) \mid p(x) \iff p(2) = 0$: $8 + 4k - 8 + 8 = 0$, so $k = -2$. (Then $p(x) = (x - 2)^2(x + 2)$.)`,
        t`• Cite FT; plugging in is only valid because of it.`],
    ["poly", 6, t`Prove that a non-zero polynomial of degree $n$ over $\mathbb{C}$ has at most $n$ distinct roots.`,
        t`Induction on $n$; if $c$ is a root, FT gives $p(x) = (x - c)q(x)$ with $\deg q = n - 1$.`,
        t`Induct on $n$. Degree $0$: a non-zero constant has no roots.
Assume every non-zero polynomial of degree $k$ has at most $k$ roots, and let $\deg p = k + 1$. If $p$ has no roots we're done. Otherwise let $c$ be a root; by FT, $p(x) = (x - c)q(x)$ with $\deg q = k$. If $p(d) = 0$ and $d \ne c$, then $(d - c)q(d) = 0$ with $d - c \ne 0$, so $q(d) = 0$. Hence the roots of $p$ are $c$ together with roots of $q$: at most $1 + k$ of them.
By POMI the claim holds for all $n$.`,
        t`• Uses "no zero divisors" in $\mathbb{C}$: $(d - c)q(d) = 0$ with $d \ne c$ forces $q(d) = 0$. Say so.`],
];

export default rows;
