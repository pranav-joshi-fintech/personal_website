import type { Row } from "./row";

const t = String.raw;

// Divisibility & GCD (17) and primes & factorization (11)
const rows: Row[] = [
    ["div", 3, t`Prove Transitivity of Divisibility (TD): for integers $a, b, c$, if $a \mid b$ and $b \mid c$ then $a \mid c$.`,
        t`Unpack the definition of divisibility twice and substitute.`,
        t`Since $a \mid b$, $b = ak$ for some $k \in \mathbb{Z}$. Since $b \mid c$, $c = bl$ for some $l \in \mathbb{Z}$. Then $c = a(kl)$ and $kl \in \mathbb{Z}$, so $a \mid c$.`,
        t`• Use different letters for the two integers ($k$ and $l$).
• Say $kl \in \mathbb{Z}$: that is what makes it divisibility.`],
    ["div", 4, t`Prove Divisibility of Integer Combinations (DIC): if $a \mid b$ and $a \mid c$ then $a \mid bx + cy$ for all $x, y \in \mathbb{Z}$.`,
        t`Write $b = ak$, $c = al$ and factor out $a$.`,
        t`Let $x, y \in \mathbb{Z}$. Write $b = ak$ and $c = al$ with $k, l \in \mathbb{Z}$. Then $bx + cy = a(kx + ly)$ with $kx + ly \in \mathbb{Z}$, so $a \mid bx + cy$.`,
        t`• "For all $x, y$": introduce them as arbitrary.`],
    ["div", 4, t`Prove Bounds By Divisibility (BBD): if $a \mid b$ and $b \ne 0$, then $|a| \le |b|$.`,
        t`$b = ak$ with $k \ne 0$, so $|k| \ge 1$.`,
        t`Write $b = ak$ with $k \in \mathbb{Z}$. Since $b \ne 0$, $k \ne 0$, so $|k| \ge 1$. Then $|b| = |a||k| \ge |a|$.`,
        t`• Where is $b \ne 0$ used? If $b = 0$, every $a$ divides $b$ and the bound fails.`],
    ["div", 5, t`Let $a, b \in \mathbb{Z}$, not both zero. Prove that if $a = qb + r$ with $q, r \in \mathbb{Z}$, then $\gcd(a, b) = \gcd(b, r)$. (This is GCD WR.)`,
        t`Show the two pairs have the same set of common divisors, using DIC both ways.`,
        t`Let $d$ be a common divisor of $a$ and $b$. Since $r = a - qb$, DIC gives $d \mid r$, so $d$ is a common divisor of $b$ and $r$.
Conversely, if $d \mid b$ and $d \mid r$ then $d \mid qb + r = a$ by DIC.
So $\{a, b\}$ and $\{b, r\}$ have exactly the same common divisors, hence the same greatest one: $\gcd(a, b) = \gcd(b, r)$.`,
        t`• The point is the sets of common divisors are equal; then their maxima agree.
• This holds for any integers $q, r$ with $a = qb + r$, not only the DA remainder.`],
    ["div", 5, t`Use the Extended Euclidean Algorithm to find $d = \gcd(1001, 357)$ and integers $x, y$ with $1001x + 357y = d$.`,
        t`EEA table with rows $(x, y, r, q)$, starting $(1, 0, 1001)$ and $(0, 1, 357)$.`,
        t`$1001 = 2 \cdot 357 + 287$, $357 = 1 \cdot 287 + 70$, $287 = 4 \cdot 70 + 7$, $70 = 10 \cdot 7$.
EEA table (x, y, r): $(1, 0, 1001)$, $(0, 1, 357)$, $(1, -2, 287)$, $(-1, 3, 70)$, $(5, -14, 7)$.
So $d = 7$ and $1001(5) + 357(-14) = 5005 - 4998 = 7$.`,
        t`• Always check the certificate at the end by multiplying out.
• The last non-zero remainder is the gcd.`],
    ["div", 5, t`Prove that if $d = \gcd(a, b) \ne 0$, then $\gcd\left(\frac{a}{d}, \frac{b}{d}\right) = 1$. (DB GCD)`,
        t`BL gives $ax + by = d$; divide by $d$, then use CCT.`,
        t`By BL there are $x, y \in \mathbb{Z}$ with $ax + by = d$. Dividing by $d \ne 0$: $\frac{a}{d}x + \frac{b}{d}y = 1$, where $\frac ad, \frac bd \in \mathbb{Z}$ since $d \mid a$ and $d \mid b$.
By CCT (an integer combination equal to 1 means coprime), $\gcd\left(\frac ad, \frac bd\right) = 1$.`,
        t`• Note $\frac ad$ and $\frac bd$ are integers.
• "$ax + by = d$ implies $\gcd(a, b) = d$" is false in general (e.g. $2 \cdot 2 + 4 \cdot 0 = 4$); it's only valid for $d = 1$ (CCT) or with $d$ a common divisor (GCD CT).`],
    ["div", 5, t`Prove Coprimeness and Divisibility (CAD): if $a \mid bc$ and $\gcd(a, b) = 1$, then $a \mid c$.`,
        t`BL: $ax + by = 1$. Multiply by $c$.`,
        t`By BL, $ax + by = 1$ for some $x, y \in \mathbb{Z}$. Multiplying by $c$: $acx + bcy = c$. Now $a \mid ac$ and $a \mid bc$, so by DIC $a \mid acx + bcy = c$.`,
        t`• Without coprimality this fails: $4 \mid 2 \cdot 6$ but $4 \nmid 6$ (here $\gcd(4, 2) = 2$).`],
    ["div", 5, t`Prove that for all integers $n$, $\gcd(3n + 2, 5n + 3) = 1$.`,
        t`Find an integer combination equal to 1: $5(3n + 2) - 3(5n + 3)$. Then CCT.`,
        t`$5(3n + 2) - 3(5n + 3) = 15n + 10 - 15n - 9 = 1$. By CCT, $\gcd(3n + 2, 5n + 3) = 1$.`,
        t`• Name CCT (or GCD CT with $d = 1$). A combination equal to some $d > 1$ would not prove the gcd is $d$ by itself.`],
    ["div", 5, t`Let $n \in \mathbb{Z}$. Find all possible values of $\gcd(n + 4, 2n + 3)$, with an example of each.`,
        t`Any common divisor divides $2(n + 4) - (2n + 3) = 5$. So the gcd is 1 or 5.`,
        t`Let $d = \gcd(n + 4, 2n + 3)$. By DIC, $d \mid 2(n + 4) - (2n + 3) = 5$, so $d \in \{1, 5\}$.
Both occur: $n = 0$ gives $\gcd(4, 3) = 1$; $n = 1$ gives $\gcd(5, 5) = 5$.`,
        t`• Showing $d \mid 5$ only restricts the options; you must show each one is attained.`],
    ["div", 6, t`Prove the GCD Characterization Theorem (GCD CT): if $d > 0$ is a common divisor of $a$ and $b$, and $d = ax + by$ for some integers $x, y$, then $d = \gcd(a, b)$.`,
        t`Any common divisor $c$ divides $ax + by = d$ (DIC), then BBD gives $c \le d$.`,
        t`Let $c$ be any common divisor of $a$ and $b$. By DIC, $c \mid ax + by = d$. Since $d > 0$, BBD gives $c \le |c| \le d$. So $d$ is a common divisor that is at least every common divisor: $d = \gcd(a, b)$.`,
        t`• All three hypotheses matter: positive, common divisor, integer combination.`],
    ["div", 5, t`Prove that if $\gcd(a, b) = 1$, $a \mid c$ and $b \mid c$, then $ab \mid c$.`,
        t`$c = ak$; then $b \mid ak$ with $\gcd(a, b) = 1$, so CAD gives $b \mid k$.`,
        t`Write $c = ak$. Then $b \mid ak$, and since $\gcd(b, a) = 1$, CAD gives $b \mid k$, say $k = bl$. So $c = abl$ and $ab \mid c$.`,
        t`• Counterexample without coprimality: $4 \mid 4$, $2 \mid 4$ but $8 \nmid 4$.`],
    ["div", 6, t`Prove that $\gcd(a, b) = \gcd(a, b + ka)$ for all integers $a, b, k$ (not both $a, b$ zero).`,
        t`GCD WR with $b = (-k)a + (b + ka)$, or show the common divisors coincide using DIC.`,
        t`We have $b = (-k)a + (b + ka)$, so by GCD WR (with quotient $-k$ and "remainder" $b + ka$), $\gcd(b, a) = \gcd(a, b + ka)$.
(Directly: a common divisor of $a, b$ divides $b + ka$ by DIC, and a common divisor of $a, b + ka$ divides $(b + ka) - ka = b$.)`,
        t`• GCD WR does not need $0 \le r < |b|$; any expression $a = qb + r$ works.`],
    ["div", 5, t`Prove that if $\gcd(a, b) = 1$ then $\gcd(a + b, a - b) \in \{1, 2\}$.`,
        t`A common divisor $d$ divides the sum $2a$ and the difference $2b$; then $d \mid \gcd(2a, 2b) = 2$.`,
        t`Let $d = \gcd(a + b, a - b)$. By DIC, $d \mid 2a$ and $d \mid 2b$. By BL, $ax + by = 1$ for some $x, y$, so $2ax + 2by = 2$ and DIC gives $d \mid 2$. Hence $d \in \{1, 2\}$.
(Both occur: $a = 2, b = 1$ gives $\gcd(3, 1) = 1$; $a = 3, b = 1$ gives $\gcd(4, 2) = 2$.)`,
        t`• "$d \mid 2a$ and $d \mid 2b$ so $d \mid 2$" needs a justification (BL/CDD GCD), not just intuition.`],
    ["div", 6, t`Prove that for all $n \in \mathbb{N}$, $\gcd(n! + 1, (n + 1)! + 1) = 1$.`,
        t`$(n + 1)! + 1 = (n + 1)(n! + 1) - n$. A common divisor divides $n$, and then also $n!$.`,
        t`Let $d$ be a positive common divisor. Since $(n + 1)! + 1 = (n + 1)(n! + 1) - n$, DIC gives $d \mid n$. As $n \mid n!$, TD gives $d \mid n!$. Then $d \mid (n! + 1) - n! = 1$, so $d = 1$.`,
        t`• Each step needs a named reason (DIC, TD); this is a pure "chain of divisibility" question.`],
    ["div", 4, t`Prove or disprove: for all integers $a, b, c$, if $a \mid bc$ then $a \mid b$ or $a \mid c$.`,
        t`This is PAD, which needs $a$ prime. Try $a = 6$.`,
        t`False. $a = 6$, $b = 2$, $c = 3$: $6 \mid 6 = bc$, but $6 \nmid 2$ and $6 \nmid 3$.`,
        t`• Only true when $a$ is prime (PAD) — that's the hypothesis you should notice is missing.`],
    ["div", 5, t`Prove that if $a^2 \mid b^2$ then $a \mid b$, for positive integers $a, b$.`,
        t`Let $d = \gcd(a, b)$, $a = da'$, $b = db'$ with $\gcd(a', b') = 1$. Then $a'^2 \mid b'^2$, forcing $a' = 1$.`,
        t`Let $d = \gcd(a, b)$ and write $a = da'$, $b = db'$; by DB GCD, $\gcd(a', b') = 1$. From $a^2 \mid b^2$: $d^2a'^2 \mid d^2b'^2$, so $a'^2 \mid b'^2$, hence $a' \mid b'^2$.
Since $a' \mid b' \cdot b'$ and $\gcd(a', b') = 1$, CAD gives $a' \mid b'$. Then $a'$ is a common divisor of $a'$ and $b'$, so $a' \mid \gcd(a', b') = 1$ and $a' = 1$. Then $a = d \mid b$.`,
        t`• Alternatively use UFT and compare exponents: $2\alpha_i \le 2\beta_i \Rightarrow \alpha_i \le \beta_i$. Either way, justify each step.`],
    ["div", 5, t`Find $\gcd(2^{60} - 1, 2^{42} - 1)$. Justify using GCD WR.`,
        t`$2^{60} - 1 = 2^{18}(2^{42} - 1) + (2^{18} - 1)$. Exponents run the Euclidean algorithm on $(60, 42)$.`,
        t`Since $2^{m} - 1 = 2^{m-n}(2^n - 1) + (2^{m-n} - 1)$, GCD WR gives $\gcd(2^m - 1, 2^n - 1) = \gcd(2^n - 1, 2^{m-n} - 1)$. Repeating, the exponents follow the Euclidean algorithm: $(60, 42) \to (42, 18) \to (18, 6) \to (6, 0)$ (since $18 = 3 \cdot 6$, $2^6 - 1 \mid 2^{18} - 1$).
So the gcd is $2^{\gcd(60, 42)} - 1 = 2^6 - 1 = 63$.`,
        t`• State the reduction step once in general, then apply it.`],

    // primes
    ["prime", 5, t`Prove that there are infinitely many primes.`,
        t`Contradiction: multiply all primes, add 1. It has a prime factor that can't be any of them.`,
        t`Suppose for a contradiction there are finitely many primes $p_1, \dots, p_k$. Let $N = p_1 p_2 \cdots p_k + 1 \ge 2$. $N$ has a prime factor $p$ (every integer $\ge 2$ does), so $p = p_i$ for some $i$. Then $p_i \mid N$ and $p_i \mid p_1\cdots p_k$, so by DIC $p_i \mid 1$, a contradiction.`,
        t`• $N$ itself need not be prime ($2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 59 \cdot 509$). Claiming it is prime is a classic error.`],
    ["prime", 5, t`Prove that if $p$ is prime and $p \mid a^n$ for some $n \in \mathbb{N}$, then $p \mid a$.`,
        t`Induction on $n$ using PAD: $p \mid a \cdot a^{k}$.`,
        t`Induct on $n$. $n = 1$ is immediate. Suppose the claim holds for $n = k$ and $p \mid a^{k+1} = a \cdot a^k$. By PAD, $p \mid a$ or $p \mid a^k$; in the second case the hypothesis gives $p \mid a$. By POMI the claim holds for all $n$.`,
        t`• PAD is stated for two factors; extending to $n$ factors needs induction (or cite the generalized PAD).`],
    ["prime", 5, t`Prove that $\sqrt{p}$ is irrational for every prime $p$.`,
        t`Contradiction with $\sqrt p = \frac ab$, $\gcd(a, b) = 1$; then $p \mid a^2$ so $p \mid a$, and then $p \mid b$.`,
        t`Suppose $\sqrt p = \frac ab$ with $a, b \in \mathbb{N}$ and $\gcd(a, b) = 1$. Then $a^2 = pb^2$, so $p \mid a^2$ and by PAD $p \mid a$. Write $a = pc$: $p^2c^2 = pb^2$, so $b^2 = pc^2$, and similarly $p \mid b$. Then $p$ is a common divisor of $a$ and $b$, contradicting $\gcd(a, b) = 1$.`,
        t`• Say why you can assume lowest terms (divide by the gcd, DB GCD).`],
    ["prime", 4, t`How many positive divisors does $n = 2^4 \cdot 3^2 \cdot 7$ have? How many of them are perfect squares? Justify with DFPF.`,
        t`DFPF: divisors are $2^a 3^b 7^c$ with $0 \le a \le 4$, $0 \le b \le 2$, $0 \le c \le 1$.`,
        t`By DFPF, positive divisors are exactly $2^a3^b7^c$ with $0 \le a \le 4$, $0 \le b \le 2$, $0 \le c \le 1$, each choice giving a different divisor (UFT). So there are $5 \cdot 3 \cdot 2 = 30$.
A square needs all exponents even: $a \in \{0, 2, 4\}$, $b \in \{0, 2\}$, $c = 0$: $3 \cdot 2 = 6$ squares.`,
        t`• Distinct exponent choices give distinct divisors because of UFT: mention it.`],
    ["prime", 5, t`Let $a = 2^3 \cdot 5^2 \cdot 11$ and $b = 2 \cdot 3^4 \cdot 5^3$. Find $\gcd(a, b)$ and $\operatorname{lcm}(a, b)$ and verify that their product is $ab$.`,
        t`GCD PF: take the minimum exponent of each prime; lcm takes the maximum.`,
        t`Write $a = 2^3 3^0 5^2 11^1$, $b = 2^1 3^4 5^3 11^0$.
By GCD PF, $\gcd(a, b) = 2^1 3^0 5^2 11^0 = 50$. $\operatorname{lcm}(a, b) = 2^3 3^4 5^3 11 = 891000$.
Product: $2^{4}3^{4}5^{5}11 = ab$, since $\min + \max$ of each pair of exponents is their sum.`,
        t`• Include primes with exponent 0 so both factorizations use the same primes.`],
    ["prime", 6, t`Prove that if $\gcd(a, b) = 1$ and $ab$ is a perfect square (with $a, b > 0$), then $a$ and $b$ are perfect squares.`,
        t`UFT: every prime exponent in $ab$ is even, and coprime means each prime appears in only one of $a, b$.`,
        t`Write $ab = c^2$. Let $p$ be a prime dividing $a$. Since $\gcd(a, b) = 1$, $p \nmid b$, so the exponent of $p$ in $ab$ equals its exponent in $a$. By UFT, that exponent equals the exponent of $p$ in $c^2$, which is even. So every prime exponent in $a$ is even, and $a$ is a square. The same argument works for $b$.`,
        t`• The coprimality is essential: $ab = 2 \cdot 8 = 16$ but neither is a square.`],
    ["prime", 5, t`Prove that $n^4 + 4$ is composite for every integer $n \ge 2$.`,
        t`Sophie Germain: $n^4 + 4 = (n^2 + 2)^2 - (2n)^2$.`,
        t`$n^4 + 4 = (n^2 + 2)^2 - 4n^2 = (n^2 - 2n + 2)(n^2 + 2n + 2)$. For $n \ge 2$, $n^2 - 2n + 2 = (n - 1)^2 + 1 \ge 2$ and $n^2 + 2n + 2 > n^2 - 2n + 2$. So both factors exceed 1 and $n^4 + 4$ is composite.`,
        t`• A factorization only proves compositeness if both factors are $> 1$: check it.`],
    ["prime", 5, t`Prove that every prime $p > 3$ satisfies $p^2 \equiv 1 \pmod{24}$.`,
        t`Show $8 \mid p^2 - 1$ and $3 \mid p^2 - 1$, then combine since $\gcd(8, 3) = 1$.`,
        t`$p^2 - 1 = (p - 1)(p + 1)$. $p$ is odd, so $p - 1$ and $p + 1$ are consecutive even numbers; one is divisible by 4, so $8 \mid (p - 1)(p + 1)$. $p$ is not divisible by 3, so one of $p - 1, p, p + 1$ is, and it isn't $p$: $3 \mid p^2 - 1$.
Since $\gcd(8, 3) = 1$, $24 \mid p^2 - 1$.`,
        t`• Combining $8 \mid m$ and $3 \mid m$ needs coprimality — cite it.`],
    ["prime", 4, t`Using FPF, determine whether $221$ and $227$ are prime.`,
        t`Only check primes up to $\sqrt n$: $\sqrt{227} < 16$.`,
        t`By FPF, a composite $n$ has a prime factor $\le \sqrt n$. $\sqrt{227} < 16$, so check $2, 3, 5, 7, 11, 13$.
$221 = 13 \cdot 17$, so $221$ is composite.
$227$ is not divisible by $2, 3, 5, 7$ ($7 \cdot 32 = 224$), $11$ ($11 \cdot 20 = 220$) or $13$ ($13 \cdot 17 = 221$). So $227$ is prime.`,
        t`• State why stopping at $\sqrt n$ is enough (FPF).`],
    ["prime", 6, t`Prove that $\log_2 3$ is irrational.`,
        t`If $\log_2 3 = \frac ab$ then $2^a = 3^b$; UFT says that's impossible for $a, b \ge 1$.`,
        t`$\log_2 3 > 0$. Suppose $\log_2 3 = \frac ab$ with $a, b \in \mathbb{N}$. Then $3 = 2^{a/b}$, so $3^b = 2^a$. The left side is odd and the right side is even (as $a \ge 1$), a contradiction. (Equivalently, UFT: one integer can't have two different prime factorizations.)`,
        t`• Note $a, b > 0$, which uses $\log_2 3 > 0$.`],
    ["prime", 5, t`Prove that $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = ab$ for positive integers $a, b$.`,
        t`Factor over the same primes and use $\min(\alpha, \beta) + \max(\alpha, \beta) = \alpha + \beta$.`,
        t`Write $a = \prod p_i^{\alpha_i}$ and $b = \prod p_i^{\beta_i}$ over the same primes (allowing zero exponents). By GCD PF and its lcm analogue, $\gcd(a, b) = \prod p_i^{\min(\alpha_i, \beta_i)}$ and $\operatorname{lcm}(a, b) = \prod p_i^{\max(\alpha_i, \beta_i)}$. Their product is $\prod p_i^{\alpha_i + \beta_i} = ab$, since $\min(x, y) + \max(x, y) = x + y$.`,
        t`• Requires $a, b > 0$ (signs).`],
];

export default rows;
