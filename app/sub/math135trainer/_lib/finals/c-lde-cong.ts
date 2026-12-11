import type { Row } from "./row";

const t = String.raw;

// Linear Diophantine equations (7), congruences & CRT (16), RSA (4)
const rows: Row[] = [
    ["lde", 5, t`Find all integer solutions to $28x + 60y = 8$.`,
        t`LDET 1: is $\gcd(28, 60) \mid 8$? Find one solution, then LDET 2 gives the rest.`,
        t`$\gcd(28, 60) = 4$ and $4 \mid 8$, so by LDET 1 there are solutions. Dividing by 4: $7x + 15y = 2$. Since $7 \cdot 11 = 77 = 2 + 75$, $(x, y) = (11, -5)$ is a solution: $28(11) + 60(-5) = 308 - 300 = 8$.
By LDET 2, all solutions are $x = 11 + \frac{60}{4}n = 11 + 15n$, $y = -5 - \frac{28}{4}n = -5 - 7n$, $n \in \mathbb{Z}$.`,
        t`• LDET 2 steps by $\frac{b}{d}$ and $\frac{a}{d}$, not by $b$ and $a$. Using $60n$ and $28n$ misses most solutions.
• Opposite signs in the two parametrizations; check by substituting.
• State "$n \in \mathbb{Z}$" — the answer is a set.`],
    ["lde", 6, t`Stamps cost $15$¢ and $21$¢. In how many ways can you pay exactly $261$¢ using only these stamps? List them.`,
        t`Solve $15x + 21y = 261$ with LDETs, then impose $x, y \ge 0$.`,
        t`$\gcd(15, 21) = 3 \mid 261$, so solutions exist (LDET 1). Divide by 3: $5x + 7y = 87$. Particular solution: $y = 1$, $x = 16$.
By LDET 2: $x = 16 - 7n$, $y = 1 + 5n$, $n \in \mathbb{Z}$.
$x \ge 0 \iff n \le \frac{16}{7}$, i.e. $n \le 2$. $y \ge 0 \iff n \ge -\frac15$, i.e. $n \ge 0$. So $n \in \{0, 1, 2\}$: $(16, 1), (9, 6), (2, 11)$. Three ways.`,
        t`• Turn the inequalities on $n$ into integer bounds carefully (floor/ceiling).
• Verify one answer: $15 \cdot 9 + 21 \cdot 6 = 135 + 126 = 261$.`],
    ["lde", 5, t`Prove LDET 1: $ax + by = c$ (with $a, b$ not both $0$) has an integer solution if and only if $\gcd(a, b) \mid c$.`,
        t`($\Rightarrow$) DIC. ($\Leftarrow$) BL, then scale by $c/d$.`,
        t`Let $d = \gcd(a, b)$.
($\Rightarrow$) If $ax_0 + by_0 = c$, then since $d \mid a$ and $d \mid b$, DIC gives $d \mid c$.
($\Leftarrow$) If $d \mid c$, write $c = dk$. By BL there are $s, t$ with $as + bt = d$. Then $a(sk) + b(tk) = dk = c$, so $(sk, tk)$ is a solution.`,
        t`• Both directions; the reverse direction must construct a solution.`],
    ["lde", 7, t`Prove LDET 2: if $\gcd(a, b) = d$ with $a, b \ne 0$, and $(x_0, y_0)$ is one solution of $ax + by = c$, then the set of all integer solutions is $\left\{\left(x_0 + \frac bd n,\ y_0 - \frac ad n\right) : n \in \mathbb{Z}\right\}$.`,
        t`Show every listed pair is a solution, then that every solution is listed: subtract, divide by $d$, use CAD with DB GCD.`,
        t`Each listed pair works: $a\left(x_0 + \frac bd n\right) + b\left(y_0 - \frac ad n\right) = ax_0 + by_0 + \frac{ab}{d}n - \frac{ab}{d}n = c$.
Conversely let $(x, y)$ be a solution. Subtracting, $a(x - x_0) = -b(y - y_0)$, and dividing by $d$: $\frac ad(x - x_0) = -\frac bd(y - y_0)$.
So $\frac bd \mid \frac ad(x - x_0)$. By DB GCD, $\gcd\left(\frac ad, \frac bd\right) = 1$, so CAD gives $\frac bd \mid x - x_0$: $x = x_0 + \frac bd n$ for some $n \in \mathbb{Z}$. Substituting back, $\frac ad \cdot \frac bd n = -\frac bd(y - y_0)$, and since $\frac bd \ne 0$, $y = y_0 - \frac ad n$.`,
        t`• Set equality: both inclusions.
• Dividing by $d$ is what makes CAD applicable — without DB GCD, $b \mid a(x - x_0)$ alone doesn't give $b \mid x - x_0$.`],
    ["lde", 5, t`Find all solutions to $14x - 35y = 21$ with $0 < x < 20$.`,
        t`Divide by $\gcd = 7$, find a particular solution, then LDET 2 and the bound on $x$.`,
        t`$\gcd(14, 35) = 7 \mid 21$. Divide: $2x - 5y = 3$. Particular solution $(4, 1)$.
LDET 2 (with $a = 2$, $b = -5$): $x = 4 - 5n$, $y = 1 - 2n$; equivalently $x = 4 + 5m$, $y = 1 + 2m$, $m \in \mathbb{Z}$.
$0 < 4 + 5m < 20 \iff m \in \{0, 1, 2, 3\}$: $(4, 1), (9, 3), (14, 5), (19, 7)$.`,
        t`• The sign of $b$ matters in LDET 2: with $b = -5$, $x$ steps by $-5$.`],
    ["lde", 6, t`Let $a, b \in \mathbb{N}$ with $\gcd(a, b) = 1$. Prove that for every integer $c$, the equation $ax + by = c$ has a solution with $0 \le x < b$.`,
        t`Take any solution (LDET 1), then LDET 2 lets you shift $x$ by multiples of $b$; DA picks the right shift.`,
        t`Since $\gcd(a, b) = 1 \mid c$, LDET 1 gives a solution $(x_0, y_0)$. By DA, $x_0 = qb + r$ with $0 \le r < b$. By LDET 2 (with $d = 1$), $(x_0 - bq,\ y_0 + aq)$ is also a solution, and $x_0 - bq = r \in [0, b)$.`,
        t`• Use the general solution with $n = -q$; check the sign convention.`],
    ["lde", 4, t`For which integers $c$ with $1 \le c \le 30$ does $12x + 18y = c$ have integer solutions? Explain.`,
        t`LDET 1 with $\gcd(12, 18) = 6$.`,
        t`$\gcd(12, 18) = 6$, so by LDET 1 there are solutions exactly when $6 \mid c$: $c \in \{6, 12, 18, 24, 30\}$.`,
        t`• Cite LDET 1 explicitly; "because 12 and 18 are even" only rules out odd $c$.`],

    // congruences
    ["cong", 5, t`Prove Congruent Iff Same Remainder (CISR): $a \equiv b \pmod m$ if and only if $a$ and $b$ have the same remainder when divided by $m$.`,
        t`Write $a = q_1m + r_1$, $b = q_2m + r_2$ with $0 \le r_i < m$. Then $a - b = (q_1 - q_2)m + (r_1 - r_2)$ and $|r_1 - r_2| < m$.`,
        t`By DA, $a = q_1m + r_1$ and $b = q_2m + r_2$ with $0 \le r_1, r_2 < m$.
($\Leftarrow$) If $r_1 = r_2$, then $a - b = (q_1 - q_2)m$, so $m \mid a - b$.
($\Rightarrow$) If $m \mid a - b$, then by DIC $m \mid (a - b) - (q_1 - q_2)m = r_1 - r_2$. But $-m < r_1 - r_2 < m$, and the only multiple of $m$ in that range is $0$ (BBD). So $r_1 = r_2$.`,
        t`• The bound $|r_1 - r_2| < m$ is the key step; say how it forces $r_1 = r_2$.`],
    ["cong", 4, t`Find the remainder when $3^{100}$ is divided by $7$.`,
        t`FlT: $3^6 \equiv 1 \pmod 7$. Reduce the exponent mod 6.`,
        t`$7$ is prime and $7 \nmid 3$, so by FlT $3^6 \equiv 1 \pmod 7$. Since $100 = 6 \cdot 16 + 4$, $3^{100} = (3^6)^{16}\cdot 3^4 \equiv 3^4 = 81 \equiv 4 \pmod 7$. By CTR the remainder is $4$.`,
        t`• Reduce the exponent mod $p - 1$, not mod $p$.
• Check FlT's hypothesis ($p \nmid a$).`],
    ["cong", 4, t`Find the last two digits of $7^{2026}$.`,
        t`Work mod 100. $7^4 = 2401$.`,
        t`$7^4 = 2401 \equiv 1 \pmod{100}$. $2026 = 4 \cdot 506 + 2$, so $7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 49 \pmod{100}$. The last two digits are $49$.`,
        t`• FlT doesn't apply directly (100 isn't prime); look for a small power that is $\equiv 1$.`],
    ["cong", 5, t`Solve $14x \equiv 8 \pmod{22}$. Give all solutions modulo $22$.`,
        t`LCT: $\gcd(14, 22) = 2 \mid 8$, so two solutions mod 22. Divide through by 2 and invert $7$ mod $11$.`,
        t`$\gcd(14, 22) = 2$ and $2 \mid 8$, so by LCT there are exactly 2 solutions modulo 22.
The congruence is equivalent to $7x \equiv 4 \pmod{11}$ (as $22 \mid 14x - 8 \iff 11 \mid 7x - 4$). Since $7 \cdot 8 = 56 \equiv 1 \pmod{11}$, $x \equiv 8 \cdot 4 = 32 \equiv 10 \pmod{11}$.
So $x \equiv 10$ or $x \equiv 21 \pmod{22}$.`,
        t`• Dividing a congruence by 2 must also divide the modulus by 2 (when 2 divides all three).
• Give the answer modulo the original modulus: $\{10, 21\} \bmod 22$, not just $10 \bmod 11$ — both are correct descriptions, but the question asks mod 22.`],
    ["cong", 5, t`Prove that $x^2 - 5y = 2$ has no integer solutions.`,
        t`Reduce mod 5: it says $x^2 \equiv 2 \pmod 5$. Check the squares mod 5.`,
        t`Suppose $x^2 - 5y = 2$. Then $x^2 \equiv 2 \pmod 5$. By CTR, $x \equiv r \pmod 5$ with $r \in \{0, 1, 2, 3, 4\}$, so $x^2 \equiv r^2 \in \{0, 1, 4, 9, 16\} \equiv \{0, 1, 4, 4, 1\} \pmod 5$. None is $2$, a contradiction.`,
        t`• Check all residues; the table is the proof.`],
    ["cong", 5, t`Prove that an integer is divisible by 9 if and only if the sum of its decimal digits is divisible by 9.`,
        t`$10 \equiv 1 \pmod 9$, so $10^i \equiv 1$ (CP), and $n \equiv$ digit sum.`,
        t`Write $n = \sum_{i=0}^{k} d_i 10^i$. Since $10 \equiv 1 \pmod 9$, by Properties of Congruence (powers) $10^i \equiv 1$, so $n \equiv \sum d_i \pmod 9$. Hence $9 \mid n \iff n \equiv 0 \iff \sum d_i \equiv 0 \iff 9 \mid \sum d_i$.`,
        t`• Name the congruence properties used (sums, products, powers).`],
    ["cong", 5, t`Solve the system $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$.`,
        t`CRT: moduli are pairwise coprime, unique solution mod 105. Combine the first and third first ($x \equiv 2 \pmod{21}$).`,
        t`The moduli are pairwise coprime, so by CRT there is a unique solution mod $105$.
$x \equiv 2 \pmod 3$ and $x \equiv 2 \pmod 7$ give $x \equiv 2 \pmod{21}$ (SMT). Write $x = 2 + 21k$: $2 + 21k \equiv 2 + k \equiv 3 \pmod 5$, so $k \equiv 1 \pmod 5$. Then $x = 23 + 105j$: $x \equiv 23 \pmod{105}$.
Check: $23 = 7\cdot3 + 2 = 4\cdot5 + 3 = 3\cdot7 + 2$.`,
        t`• State the answer modulo the product, and check it against all three congruences.`],
    ["cong", 6, t`Solve each system or prove it has no solution:
(a) $x \equiv 3 \pmod 6$, $x \equiv 5 \pmod 8$.
(b) $x \equiv 1 \pmod 4$, $x \equiv 2 \pmod 6$.`,
        t`Moduli aren't coprime, so CRT doesn't apply directly. Substitute $x = 3 + 6k$ and solve a linear congruence (LCT).`,
        t`(a) $x = 3 + 6k$, so $6k \equiv 2 \pmod 8$. $\gcd(6, 8) = 2 \mid 2$: equivalent to $3k \equiv 1 \pmod 4$, so $k \equiv 3 \pmod 4$. Then $x = 3 + 6(3 + 4j) = 21 + 24j$: $x \equiv 21 \pmod{24}$.
(b) $x \equiv 1 \pmod 4$ makes $x$ odd; $x \equiv 2 \pmod 6$ makes $x$ even. No solution.`,
        t`• Solutions of non-coprime systems are unique mod $\operatorname{lcm}$, not the product: here mod 24, not 48.`],
    ["cong", 5, t`Let $p$ be prime. Prove that if $a^2 \equiv 1 \pmod p$ then $a \equiv 1$ or $a \equiv -1 \pmod p$.`,
        t`$p \mid (a - 1)(a + 1)$, then PAD.`,
        t`$p \mid a^2 - 1 = (a - 1)(a + 1)$. By PAD, $p \mid a - 1$ or $p \mid a + 1$, i.e. $a \equiv 1$ or $a \equiv -1 \pmod p$.`,
        t`• This fails for composite moduli: $4^2 \equiv 1 \pmod{15}$. PAD is where primality is used.`],
    ["cong", 4, t`Find the inverse of $17$ modulo $60$, and use it to solve $17x \equiv 5 \pmod{60}$.`,
        t`EEA on $(60, 17)$.`,
        t`EEA: $60 = 3 \cdot 17 + 9$, $17 = 1 \cdot 9 + 8$, $9 = 1 \cdot 8 + 1$. Back-substituting, $1 = 9 - 8 = 2 \cdot 9 - 17 = 2(60 - 3\cdot17) - 17 = 2 \cdot 60 - 7 \cdot 17$. So $17^{-1} \equiv -7 \equiv 53 \pmod{60}$ (check: $17 \cdot 53 = 901 = 15\cdot60 + 1$).
Then $x \equiv 53 \cdot 5 = 265 \equiv 25 \pmod{60}$.`,
        t`• Check the inverse by multiplying.
• Write the final answer as a residue in $[0, 60)$.`],
    ["cong", 6, t`Find all solutions to $x^2 \equiv 1 \pmod{15}$.`,
        t`SMT: equivalent to $x^2 \equiv 1 \pmod 3$ and $\pmod 5$. Each prime modulus gives $\pm1$; combine with CRT.`,
        t`Since $\gcd(3, 5) = 1$, by SMT $x^2 \equiv 1 \pmod{15} \iff x^2 \equiv 1 \pmod 3$ and $x^2 \equiv 1 \pmod 5$. Modulo a prime, $x^2 \equiv 1 \iff x \equiv \pm 1$ (PAD). So $x \equiv \pm1 \pmod 3$ and $x \equiv \pm 1 \pmod 5$: four combinations, by CRT
$x \equiv 1, 4, 11, 14 \pmod{15}$.`,
        t`• A quadratic congruence can have more than 2 roots for composite moduli; that's the point.`],
    ["cong", 5, t`Prove that $13 \mid 2^{70} + 3^{70}$.`,
        t`Find the orders: $2^{12} \equiv 1$ by FlT but $3^3 = 27 \equiv 1$ is quicker.`,
        t`By FlT, $2^{12} \equiv 1 \pmod{13}$, so $2^{70} = (2^{12})^5\cdot 2^{10} \equiv 2^{10} = 1024 \equiv 10 \pmod{13}$ ($1024 = 78\cdot13 + 10$).
$3^3 = 27 \equiv 1 \pmod{13}$, so $3^{70} = (3^3)^{23}\cdot 3 \equiv 3$.
So $2^{70} + 3^{70} \equiv 10 + 3 = 13 \equiv 0 \pmod{13}$.`,
        t`• Show the arithmetic reductions; skipping them makes it unverifiable.`],
    ["cong", 5, t`Prove that $7 \mid 2^{n+2} + 3^{2n+1}$ for all integers $n \ge 0$.`,
        t`$9 \equiv 2 \pmod 7$, so $3^{2n+1} = 3 \cdot 9^n \equiv 3 \cdot 2^n$.`,
        t`$3^{2n+1} = 3 \cdot 9^n \equiv 3 \cdot 2^n \pmod 7$ since $9 \equiv 2$. So $2^{n+2} + 3^{2n+1} \equiv 4 \cdot 2^n + 3\cdot 2^n = 7 \cdot 2^n \equiv 0 \pmod 7$.`,
        t`• Induction also works but is longer; either earns full marks if correct.`],
    ["cong", 6, t`Prove that $a^{13} \equiv a \pmod{35}$ for every integer $a$.`,
        t`Prove it mod 5 and mod 7 with FlT (with a separate case when $p \mid a$), then combine with SMT.`,
        t`Mod 5: if $5 \mid a$ both sides are $0$. Otherwise FlT gives $a^4 \equiv 1$, so $a^{13} = (a^4)^3 a \equiv a$.
Mod 7: if $7 \mid a$ both sides are $0$. Otherwise $a^6 \equiv 1$, so $a^{13} = (a^6)^2 a \equiv a$.
So $5 \mid a^{13} - a$ and $7 \mid a^{13} - a$, and since $\gcd(5, 7) = 1$, SMT gives $a^{13} \equiv a \pmod{35}$.`,
        t`• Handle the case $p \mid a$ separately: FlT needs $p \nmid a$.`],
    ["cong", 5, t`Prove that the linear congruence $ax \equiv c \pmod m$ has a solution if and only if $\gcd(a, m) \mid c$.`,
        t`Translate to the LDE $ax + my = c$ and apply LDET 1.`,
        t`$ax \equiv c \pmod m$ has a solution $x$ $\iff$ there are integers $x, y$ with $ax - c = -my$, i.e. $ax + my = c$. By LDET 1 this has a solution $\iff \gcd(a, m) \mid c$.`,
        t`• Make the translation between the congruence and the LDE explicit in both directions.`],
    ["cong", 4, t`Prove that for every prime $p$ and every integer $a$, $a^p \equiv a \pmod p$.`,
        t`Cases: $p \mid a$, or FlT.`,
        t`If $p \mid a$, then $a \equiv 0$ and $a^p \equiv 0 \equiv a \pmod p$. If $p \nmid a$, FlT gives $a^{p-1} \equiv 1$, and multiplying by $a$ gives $a^p \equiv a$.`,
        t`• Don't forget the $p \mid a$ case.`],
    ["cong", 5, t`Find the remainder when $5^{2^{10}}$ is divided by $11$. (The exponent is $2^{10} = 1024$.)`,
        t`FlT: reduce the exponent mod 10. $1024 \equiv 4 \pmod{10}$.`,
        t`By FlT, $5^{10} \equiv 1 \pmod{11}$. $1024 = 10 \cdot 102 + 4$, so $5^{1024} \equiv 5^4 = 625 = 56 \cdot 11 + 9 \equiv 9 \pmod{11}$. The remainder is $9$.`,
        t`• Reduce the exponent mod $p - 1 = 10$.`],
    ["cong", 5, t`Let $p$ be an odd prime and $a$ an integer with $p \nmid a$. Prove that $a^{(p-1)/2} \equiv \pm 1 \pmod p$.`,
        t`Let $b = a^{(p-1)/2}$. Then $b^2 = a^{p-1} \equiv 1$ by FlT. Apply the "$b^2 \equiv 1$ means $\pm1$" result.`,
        t`Let $b = a^{(p-1)/2}$, an integer since $p$ is odd. By FlT, $b^2 = a^{p-1} \equiv 1 \pmod p$. So $p \mid (b - 1)(b + 1)$ and by PAD $b \equiv 1$ or $b \equiv -1 \pmod p$.`,
        t`• Mention why $(p-1)/2$ is an integer.`],

    // RSA
    ["rsa", 6, t`RSA with $p = 5$, $q = 11$, $e = 3$. Find $n$, $\phi$ (the value $(p-1)(q-1)$), the private key $d$, encrypt $M = 2$, and verify that decrypting gives $2$ back.`,
        t`$n = pq$, $(p - 1)(q - 1) = 40$, $d \equiv e^{-1} \pmod{40}$. For decryption, compute mod 5 and mod 11 separately.`,
        t`$n = 55$, $\phi = 4 \cdot 10 = 40$. Solve $3d \equiv 1 \pmod{40}$: $d = 27$ ($81 = 2\cdot40 + 1$).
Encrypt: $C \equiv 2^3 = 8 \pmod{55}$.
Decrypt: $8^{27} \bmod 55$. Mod 5: $8 \equiv 3$, $3^4 \equiv 1$, $3^{27} \equiv 3^3 = 27 \equiv 2$. Mod 11: $8^{10} \equiv 1$, so $8^{27} \equiv 8^7$; $8^2 \equiv 9$, $8^4 \equiv 81 \equiv 4$, $8^7 \equiv 4 \cdot 9 \cdot 8 = 288 \equiv 2$. By CRT, $8^{27} \equiv 2 \pmod{55}$. ✓`,
        t`• $d$ is the inverse of $e$ modulo $(p - 1)(q - 1)$, not modulo $n$.
• Use SMT/CRT to decrypt by hand; powering mod 55 directly is error-prone.`],
    ["rsa", 7, t`Prove RSA works: let $n = pq$ with $p \ne q$ primes, $ed \equiv 1 \pmod{(p-1)(q-1)}$, and $0 \le M < n$. Prove $M^{ed} \equiv M \pmod n$.`,
        t`Write $ed = 1 + k(p - 1)(q - 1)$. Show $M^{ed} \equiv M \pmod p$ (cases $p \mid M$ or FlT), same for $q$, then SMT.`,
        t`Write $ed = 1 + k(p - 1)(q - 1)$ with $k \ge 0$.
Mod $p$: if $p \mid M$ both sides are $0$. Otherwise by FlT $M^{p-1} \equiv 1$, so $M^{ed} = M\left(M^{p-1}\right)^{k(q-1)} \equiv M \pmod p$.
Similarly $M^{ed} \equiv M \pmod q$. Since $\gcd(p, q) = 1$, SMT gives $M^{ed} \equiv M \pmod{pq}$. As $0 \le M < n$, CTR says $M$ is the remainder of $M^{ed}$ mod $n$, so decryption recovers $M$ exactly.`,
        t`• The case $p \mid M$ must be handled (FlT doesn't apply there).
• $p \ne q$ is needed for SMT.`],
    ["rsa", 5, t`An RSA public key is $(e, n) = (7, 77)$. Factor $n$, find the private key $d$, and explain why this would be insecure in practice.`,
        t`$77 = 7 \cdot 11$, $(p-1)(q-1) = 60$; solve $7d \equiv 1 \pmod{60}$.`,
        t`$77 = 7 \cdot 11$, so $(p - 1)(q - 1) = 6 \cdot 10 = 60$. Solve $7d \equiv 1 \pmod{60}$: $7 \cdot 43 = 301 = 5 \cdot 60 + 1$, so $d = 43$.
It's insecure because anyone who can factor $n$ can compute $d$ exactly like this. RSA's security rests on $n$ being too large to factor.`,
        t`• Check $\gcd(e, (p-1)(q-1)) = 1$, otherwise $d$ doesn't exist.`],
    ["rsa", 4, t`In RSA, why must $e$ satisfy $\gcd(e, (p-1)(q-1)) = 1$? Give a concrete example of what goes wrong otherwise.`,
        t`$d$ must be an inverse of $e$ mod $(p-1)(q-1)$: LCT.`,
        t`The private key solves $ed \equiv 1 \pmod{(p-1)(q-1)}$. By LCT this has a solution iff $\gcd(e, (p-1)(q-1)) \mid 1$, i.e. the gcd is $1$.
Example: $p = 3$, $q = 5$, $(p-1)(q-1) = 8$, $e = 2$. Then $2d \equiv 1 \pmod 8$ has no solution (LHS even), so no private key exists; indeed $M^2$ is the same for $M$ and $-M$, so encryption isn't even injective.`,
        t`• Cite LCT (or CCT) for "an inverse exists iff coprime".`],
];

export default rows;
