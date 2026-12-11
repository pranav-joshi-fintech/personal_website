import type { Row } from "./row";

const t = String.raw;

// Logic, sets & proof methods (16) and induction (14)
const rows: Row[] = [
    ["logic", 4, t`Write the negation of the statement below without using the word "not" in front of any quantifier, then decide which of the statement and its negation is true. Prove your answer.
$$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x^2 + y < 0.$$`,
        t`Negating swaps $\forall \leftrightarrow \exists$ and negates the open sentence at the end. Then pick $y$ depending on $x$.`,
        t`Negation: $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x^2 + y \ge 0$.
The original statement is true. Proof: let $x \in \mathbb{R}$ be arbitrary and choose $y = -x^2 - 1$. Then $x^2 + y = -1 < 0$. Since $x$ was arbitrary, the statement holds, so its negation is false.`,
        t`• The negation of $<$ is $\ge$, not $>$.
• $y$ may depend on $x$ (it is chosen after $x$). Writing "let $y = -1$" fails for $x = 2$.
• Say "let $x$ be arbitrary" before choosing $y$: the order of the quantifiers is the whole point.`],
    ["logic", 4, t`Prove or disprove: $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ x^2 + y < 0$.`,
        t`The order of the quantifiers changed: now one $y$ must work for every $x$. Prove the negation.`,
        t`The statement is false. We prove its negation, $\forall y \in \mathbb{R},\ \exists x \in \mathbb{R},\ x^2 + y \ge 0$.
Let $y \in \mathbb{R}$ be arbitrary and choose $x = |y| + 1$. Since $x \ge 1$, $x^2 \ge x$, so $x^2 + y \ge |y| + 1 + y \ge 1 > 0$. Hence the negation is true and the statement is false.`,
        t`• To disprove an $\exists\forall$ statement you must defeat every $y$, not just one: "take $y = 0$, then $x = 1$ fails" disproves nothing.
• A clean choice of $x$ in terms of $y$ beats a case analysis.`],
    ["logic", 3, t`Use a truth table to determine whether $(A \Rightarrow B) \Rightarrow C$ and $A \Rightarrow (B \Rightarrow C)$ are logically equivalent.`,
        t`Look for a row where they differ. Try making $A$ false.`,
        t`They are not equivalent. Take $A$ false, $B$ true or false, $C$ false.
Then $A \Rightarrow B$ is true, so $(A \Rightarrow B) \Rightarrow C$ is $T \Rightarrow F$, which is false.
But $A \Rightarrow (B \Rightarrow C)$ has a false hypothesis, so it is true.
A full table shows they differ exactly in the rows $A = F, C = F$ (two rows) and agree in the other six.`,
        t`• One differing row is enough to show non-equivalence, but say which row.
• An implication with a false hypothesis is true (vacuous truth).`],
    ["logic", 3, t`State the contrapositive and the converse of: "If $n^2$ is odd, then $n$ is odd." Which of the three statements (original, contrapositive, converse) are true for integers $n$?`,
        t`Contrapositive: negate both and swap. Converse: just swap. The contrapositive is equivalent to the original.`,
        t`Contrapositive: if $n$ is even then $n^2$ is even. Converse: if $n$ is odd then $n^2$ is odd.
All three are true. The contrapositive: $n = 2k \Rightarrow n^2 = 2(2k^2)$ is even, so the original is true too. The converse: $n = 2k + 1 \Rightarrow n^2 = 2(2k^2 + 2k) + 1$ is odd.`,
        t`• The converse is not the contrapositive; it is not automatically true (here it happens to be).
• "Not odd" should be written "even" for integers.`],
    ["logic", 4, t`Prove that for all integers $n$, if $3 \nmid n$ then $n^2 \equiv 1 \pmod 3$. Do not use congruence theorems: argue with the Division Algorithm.`,
        t`DA with divisor 3: $n = 3q + r$, and $3 \nmid n$ leaves $r \in \{1, 2\}$.`,
        t`By DA, $n = 3q + r$ with $r \in \{0, 1, 2\}$. Since $3 \nmid n$, $r \ne 0$.
If $r = 1$: $n^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$.
If $r = 2$: $n^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$.
In both cases $3 \mid n^2 - 1$, i.e. $n^2 \equiv 1 \pmod 3$.`,
        t`• Justify why $r \ne 0$ (that's where the hypothesis is used).
• Show the factor of 3 explicitly with an integer in brackets; "clearly divisible by 3" loses marks.`],
    ["logic", 5, t`Prove that $\sqrt{2} + \sqrt{3}$ is irrational. You may use that $\sqrt{6}$ is irrational.`,
        t`Contradiction. If $\sqrt2 + \sqrt3 = r$ is rational, square it and isolate $\sqrt6$.`,
        t`Suppose for a contradiction that $r = \sqrt{2} + \sqrt{3}$ is rational. Squaring, $r^2 = 5 + 2\sqrt{6}$, so $\sqrt{6} = \frac{r^2 - 5}{2}$.
Since the rationals are closed under multiplication, subtraction and division by a non-zero rational, $\frac{r^2 - 5}{2}$ is rational, so $\sqrt{6}$ is rational, a contradiction. Hence $\sqrt2 + \sqrt3$ is irrational.`,
        t`• "The sum of irrationals is irrational" is false ($\sqrt2 + (-\sqrt2) = 0$): don't use it.
• State the contradiction assumption at the start and name the contradiction at the end.`],
    ["logic", 4, t`Prove that if $a, b \in \mathbb{Z}$ and $ab$ is even, then $a$ is even or $b$ is even.`,
        t`An "or" conclusion: prove the contrapositive, "if $a$ and $b$ are both odd then $ab$ is odd".`,
        t`We prove the contrapositive: if $a$ and $b$ are both odd, then $ab$ is odd.
Write $a = 2k + 1$, $b = 2l + 1$ with $k, l \in \mathbb{Z}$. Then $ab = 4kl + 2k + 2l + 1 = 2(2kl + k + l) + 1$, which is odd.`,
        t`• The negation of "$a$ even or $b$ even" is "$a$ odd and $b$ odd" (De Morgan). Writing "or" there is the most common error.
• Use different letters $k, l$ for $a$ and $b$: $a = 2k + 1, b = 2k + 1$ forces $a = b$.`],
    ["logic", 4, t`Let $S = \{n \in \mathbb{Z} : 6 \mid n\}$ and $T = \{n \in \mathbb{Z} : 2 \mid n \text{ and } 3 \mid n\}$. Prove that $S = T$.`,
        t`Set equality = two subset proofs. One direction is TD; the other needs $2$ and $3$ coprime (or write $n = 2k$ and use $3 \mid 2k$).`,
        t`$S \subseteq T$: if $6 \mid n$ then since $2 \mid 6$ and $3 \mid 6$, TD gives $2 \mid n$ and $3 \mid n$.
$T \subseteq S$: let $2 \mid n$ and $3 \mid n$, say $n = 2k$. Then $3 \mid 2k$. Since $\gcd(3, 2) = 1$, CAD gives $3 \mid k$, say $k = 3l$. So $n = 6l$ and $6 \mid n$.
Hence $S = T$.`,
        t`• Both inclusions are needed; proving one is half marks.
• Start each inclusion with "let $n \in S$" (an arbitrary element), not with a specific number.
• "$2 \mid n$ and $3 \mid n$ so $6 \mid n$" needs a reason (CAD, or $\operatorname{lcm}$): it's false for $2$ and $4$.`],
    ["logic", 4, t`Let $A, B, C$ be sets. Prove that $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`,
        t`Element-chasing in both directions, splitting into cases on $x \in B$ or $x \in C$.`,
        t`($\subseteq$) Let $x \in A \cap (B \cup C)$. Then $x \in A$, and $x \in B$ or $x \in C$. If $x \in B$ then $x \in A \cap B$; if $x \in C$ then $x \in A \cap C$. Either way $x \in (A \cap B) \cup (A \cap C)$.
($\supseteq$) Let $x \in (A \cap B) \cup (A \cap C)$. If $x \in A \cap B$, then $x \in A$ and $x \in B \subseteq B \cup C$. If $x \in A \cap C$, similarly $x \in A$ and $x \in B \cup C$. Either way $x \in A \cap (B \cup C)$.`,
        t`• A Venn diagram is not a proof.
• Keep the case split explicit; markers look for "Case 1 / Case 2".`],
    ["logic", 3, t`Prove or disprove: for all sets $A, B, C$, if $A \cup C = B \cup C$ then $A = B$.`,
        t`Look for a counterexample where $C$ swallows the difference.`,
        t`False. Counterexample: $A = \{1\}$, $B = \varnothing$, $C = \{1\}$. Then $A \cup C = \{1\} = B \cup C$, but $A \ne B$.`,
        t`• A counterexample must be specific sets, and you must check both the hypothesis and that the conclusion fails.`],
    ["logic", 4, t`Prove that $A \subseteq B$ if and only if $A \cap B = A$.`,
        t`Two implications. For the reverse direction: an element of $A$ is in $A \cap B$.`,
        t`($\Rightarrow$) Suppose $A \subseteq B$. Always $A \cap B \subseteq A$. Conversely, if $x \in A$ then $x \in B$, so $x \in A \cap B$. Hence $A \cap B = A$.
($\Leftarrow$) Suppose $A \cap B = A$ and let $x \in A$. Then $x \in A \cap B$, so $x \in B$. Hence $A \subseteq B$.`,
        t`• "If and only if" needs both directions, each clearly labelled.
• In ($\Rightarrow$) the set equality itself needs two inclusions.`],
    ["logic", 5, t`Prove that for every integer $n$, $n^3 - n$ is divisible by $6$.`,
        t`Factor as $(n - 1)n(n + 1)$: three consecutive integers. Show $2 \mid$ and $3 \mid$, then combine (coprime).`,
        t`$n^3 - n = (n - 1)n(n + 1)$. Among two consecutive integers one is even, so $2 \mid n^3 - n$. By DA, $n = 3q + r$ with $r \in \{0, 1, 2\}$: if $r = 0$ then $3 \mid n$; if $r = 1$ then $3 \mid n - 1$; if $r = 2$ then $3 \mid n + 1$. So $3 \mid n^3 - n$.
Write $n^3 - n = 2k$. Then $3 \mid 2k$ and $\gcd(2, 3) = 1$, so by CAD $3 \mid k$, and $6 \mid n^3 - n$.`,
        t`• "Product of 3 consecutive integers is divisible by 6" is a fact you are being asked to prove: don't just quote it.
• Combining $2 \mid m$ and $3 \mid m$ into $6 \mid m$ needs coprimality (CAD).`],
    ["logic", 4, t`Prove that there is no largest even integer.`,
        t`Contradiction: suppose $N$ is the largest. What about $N + 2$?`,
        t`Suppose for a contradiction that $N$ is the largest even integer. Then $N + 2$ is even (as $N = 2k$ gives $N + 2 = 2(k + 1)$) and $N + 2 > N$, contradicting the maximality of $N$.`,
        t`• Show $N + 2$ is even, don't just assert it.`],
    ["logic", 5, t`Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = \dfrac{2x}{x^2 + 1}$. Is $f$ injective? Is $f$ surjective? Prove your answers.`,
        t`Look for two inputs with the same output (try $x$ and $1/x$). For surjectivity, can $f(x) = 2$? Use $(x - 1)^2 \ge 0$.`,
        t`Not injective: $f(2) = \frac{4}{5} = f\left(\frac{1}{2}\right)$ and $2 \ne \frac12$.
Not surjective: we show $f(x) \ne 2$ for all $x$. Since $(x - 1)^2 \ge 0$, $x^2 + 1 \ge 2x$, and as $x^2 + 1 > 0$, $f(x) = \frac{2x}{x^2 + 1} \le 1 < 2$. So $2$ is not in the range.`,
        t`• To show "not surjective" you need one specific value that is never hit, with proof for every $x$.
• Dividing by $x^2 + 1$ is fine because it is positive; say so.`],
    ["logic", 5, t`Let $f : A \to B$ and $g : B \to C$. Prove that if $g \circ f$ is injective then $f$ is injective. Give an example showing $g$ need not be injective.`,
        t`Assume $f(x) = f(y)$, apply $g$ to both sides.`,
        t`Suppose $g \circ f$ is injective and $f(x) = f(y)$. Then $g(f(x)) = g(f(y))$, i.e. $(g \circ f)(x) = (g \circ f)(y)$, so $x = y$. Hence $f$ is injective.
Example: $A = \{1\}$, $B = \{1, 2\}$, $C = \{1\}$, $f(1) = 1$, $g(1) = g(2) = 1$. Then $g \circ f$ is injective (its domain has one point) but $g$ is not.`,
        t`• Injectivity proofs start from equal outputs and end with equal inputs; don't go the other way.`],
    ["logic", 4, t`Prove that for all real $x$, if $x^3 + 3x < 4$ then $x < 1$.`,
        t`Contrapositive: if $x \ge 1$ then $x^3 + 3x \ge 4$.`,
        t`We prove the contrapositive. Suppose $x \ge 1$. Then $x^3 \ge 1$ and $3x \ge 3$, so $x^3 + 3x \ge 4$.`,
        t`• Negating $x < 1$ gives $x \ge 1$ (not $x > 1$).
• Solving the cubic is unnecessary; the contrapositive is two lines.`],

    // induction
    ["ind", 4, t`Prove by induction that $\displaystyle\sum_{i=1}^{n} (2i - 1) = n^2$ for all $n \in \mathbb{N}$.`,
        t`POMI. In the inductive step, split off the last term.`,
        t`Let $P(n)$ be the statement. Base case $n = 1$: LHS $= 1 = 1^2$.
Inductive hypothesis: assume $P(k)$ holds for some $k \in \mathbb{N}$, i.e. $\sum_{i=1}^{k}(2i - 1) = k^2$.
Then $\sum_{i=1}^{k+1}(2i - 1) = k^2 + (2(k + 1) - 1) = k^2 + 2k + 1 = (k + 1)^2$, so $P(k + 1)$ holds.
By POMI, $P(n)$ holds for all $n \in \mathbb{N}$.`,
        t`• State $P(n)$, the base case, the inductive hypothesis ("for some $k$", not "for all $k$"), and the conclusion with POMI.
• Assuming "for all $k$" in the hypothesis assumes what you are proving.
• Start from one side of $P(k + 1)$ and reach the other; don't manipulate the equation you want to prove.`],
    ["ind", 5, t`Prove that $6 \mid 7^n - 1$ for all $n \ge 0$.`,
        t`POMI. Write $7^{k+1} - 1 = 7(7^k - 1) + 6$ and use DIC.`,
        t`Base case: $7^0 - 1 = 0 = 6 \cdot 0$.
Assume $6 \mid 7^k - 1$ for some $k \ge 0$. Then $7^{k+1} - 1 = 7(7^k - 1) + 6$. Since $6 \mid 7^k - 1$ and $6 \mid 6$, DIC gives $6 \mid 7^{k+1} - 1$.
By POMI the result holds for all $n \ge 0$.`,
        t`• The base case is $n = 0$ here, matching the statement.
• Cite DIC (or show the integer explicitly).`],
    ["ind", 5, t`Prove that $2^n > n^2$ for all integers $n \ge 5$.`,
        t`POMI starting at 5. You'll need $2k^2 \ge (k + 1)^2$ for $k \ge 5$: write it as $k^2 \ge 2k + 1$.`,
        t`Base case: $2^5 = 32 > 25$.
Assume $2^k > k^2$ for some $k \ge 5$. Then $2^{k+1} = 2 \cdot 2^k > 2k^2 = k^2 + k^2$. Since $k \ge 5$, $k^2 \ge 5k = 2k + 3k > 2k + 1$. So $2^{k+1} > k^2 + 2k + 1 = (k + 1)^2$.
By POMI, $2^n > n^2$ for all $n \ge 5$.`,
        t`• Check where $k \ge 5$ is used; a proof that never uses it must be wrong (the claim fails at $n = 3, 4$).
• Chain inequalities in one direction; don't start from the conclusion.`],
    ["ind", 5, t`Let $a_1 = 1$, $a_2 = 3$ and $a_n = a_{n-1} + 2a_{n-2}$ for $n \ge 3$. Prove that $a_n = \dfrac{2^{n+1} + (-1)^n}{3}$ for all $n \ge 1$.`,
        t`Each term depends on two previous ones: use POSI (strong induction) with two base cases.`,
        t`Base cases: $n = 1$: $\frac{4 - 1}{3} = 1 = a_1$. $n = 2$: $\frac{8 + 1}{3} = 3 = a_2$.
Inductive step: let $k \ge 2$ and assume the formula holds for all $n$ with $1 \le n \le k$. Then
$a_{k+1} = a_k + 2a_{k-1} = \frac{2^{k+1} + (-1)^k}{3} + \frac{2^{k+1} + 2(-1)^{k-1}}{3} = \frac{2^{k+2} + (-1)^k - 2(-1)^k}{3} = \frac{2^{k+2} + (-1)^{k+1}}{3}$.
By POSI, the formula holds for all $n \ge 1$.`,
        t`• Two base cases are required; with one, the step for $k + 1 = 3$ uses $a_1$ and $a_2$ but $a_2$ was never checked.
• The inductive step must start at $k \ge 2$ so that $k - 1 \ge 1$.`],
    ["ind", 6, t`Prove that every integer $n \ge 12$ can be written as $n = 4a + 5b$ with $a, b$ non-negative integers.`,
        t`POSI with four base cases ($12, 13, 14, 15$), then $n = (n - 4) + 4$.`,
        t`Base cases: $12 = 4 \cdot 3$, $13 = 4 \cdot 2 + 5$, $14 = 4 + 5 \cdot 2$, $15 = 5 \cdot 3$.
Inductive step: let $k \ge 15$ and assume every $n$ with $12 \le n \le k$ has such a representation. Since $12 \le k - 3 \le k$, write $k - 3 = 4a + 5b$ with $a, b \ge 0$. Then $k + 1 = 4(a + 1) + 5b$.
By POSI, every $n \ge 12$ is of this form.`,
        t`• Four base cases because the step jumps back by 4.
• Check $k - 3 \ge 12$ is guaranteed (that's why $k \ge 15$).`],
    ["ind", 5, t`Prove that $\displaystyle\sum_{i=1}^{n} \frac{1}{i^2} \le 2 - \frac{1}{n}$ for all $n \in \mathbb{N}$.`,
        t`Prove the stronger bound by POMI; the step reduces to $\frac{1}{(k+1)^2} \le \frac{1}{k} - \frac{1}{k + 1}$.`,
        t`Base case: $1 \le 2 - 1$.
Assume $\sum_{i=1}^{k} \frac{1}{i^2} \le 2 - \frac{1}{k}$ for some $k \in \mathbb{N}$. Then
$\sum_{i=1}^{k+1}\frac{1}{i^2} \le 2 - \frac{1}{k} + \frac{1}{(k + 1)^2}$.
Now $\frac{1}{k} - \frac{1}{k + 1} = \frac{1}{k(k + 1)} \ge \frac{1}{(k + 1)^2}$, so $-\frac{1}{k} + \frac{1}{(k+1)^2} \le -\frac{1}{k + 1}$. Hence the sum is at most $2 - \frac{1}{k + 1}$.
By POMI the inequality holds for all $n$.`,
        t`• Inducting on "$\le 2$" directly fails: the hypothesis is too weak. This is the point of the question.`],
    ["ind", 4, t`Prove that $\displaystyle\sum_{i=1}^{n} i \cdot i! = (n + 1)! - 1$ for all $n \in \mathbb{N}$.`,
        t`POMI; factor $(k + 1)!$ from the new terms.`,
        t`Base case: $1 \cdot 1! = 1 = 2! - 1$.
Assume $\sum_{i=1}^{k} i \cdot i! = (k + 1)! - 1$. Then $\sum_{i=1}^{k+1} i \cdot i! = (k + 1)! - 1 + (k + 1)(k + 1)! = (k + 1)!(k + 2) - 1 = (k + 2)! - 1$.
By POMI the identity holds for all $n$.`,
        t`• Show the factoring step; it is the only real content.`],
    ["ind", 6, t`The Fibonacci numbers are $f_1 = f_2 = 1$, $f_{n} = f_{n-1} + f_{n-2}$. Prove that $f_n < \left(\frac{7}{4}\right)^n$ for all $n \ge 1$.`,
        t`POSI with two base cases. In the step, use $\left(\frac74\right)^{k} + \left(\frac74\right)^{k-1} = \left(\frac74\right)^{k-1}\cdot\frac{11}{4}$ and compare $\frac{11}{4}$ with $\frac{49}{16}$.`,
        t`Base cases: $f_1 = 1 < \frac74$, $f_2 = 1 < \frac{49}{16}$.
Let $k \ge 2$ and assume $f_n < (7/4)^n$ for $1 \le n \le k$. Then
$f_{k+1} = f_k + f_{k-1} < \left(\tfrac74\right)^{k-1}\left(\tfrac74 + 1\right) = \left(\tfrac74\right)^{k-1}\cdot\tfrac{44}{16} < \left(\tfrac74\right)^{k-1}\cdot\tfrac{49}{16} = \left(\tfrac74\right)^{k+1}$.
By POSI the inequality holds for all $n \ge 1$.`,
        t`• Uses two previous cases, so POSI with two base cases.`],
    ["ind", 5, t`Prove that for all $n \in \mathbb{N}$ and all real $x > -1$, $(1 + x)^n \ge 1 + nx$.`,
        t`Fix $x$, induct on $n$. Multiplying the hypothesis by $1 + x$ keeps the inequality because $1 + x > 0$.`,
        t`Fix $x > -1$. Base case $n = 1$: $1 + x \ge 1 + x$.
Assume $(1 + x)^k \ge 1 + kx$ for some $k$. Since $1 + x > 0$, multiplying gives $(1 + x)^{k+1} \ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2 \ge 1 + (k + 1)x$.
By POMI the inequality holds for all $n$.`,
        t`• Say why multiplying by $1 + x$ preserves the inequality; that is where $x > -1$ is used.
• $kx^2 \ge 0$ needs mentioning too.`],
    ["ind", 5, t`Prove by induction that a set with $n$ elements has $2^n$ subsets.`,
        t`Fix an element $x$ of an $(k+1)$-element set; subsets either contain $x$ or don't.`,
        t`Base case $n = 0$: the empty set has one subset, $\varnothing$, and $2^0 = 1$.
Assume every $k$-element set has $2^k$ subsets. Let $S$ have $k + 1$ elements, pick $x \in S$ and let $S' = S \setminus \{x\}$, with $k$ elements. Subsets of $S$ not containing $x$ are exactly the subsets of $S'$: $2^k$ of them. Subsets containing $x$ are $T \cup \{x\}$ for $T \subseteq S'$, again $2^k$. Total $2^{k+1}$.
By POMI the result holds for all $n \ge 0$.`,
        t`• Explain why the two kinds of subsets are each counted exactly once.`],
    ["ind", 4, t`Find the error in this "proof" that all horses are the same colour: "Base case: one horse. Step: given $k + 1$ horses, the first $k$ are one colour and the last $k$ are one colour; they overlap, so all $k + 1$ are one colour."`,
        t`Check the step for the smallest $k$ it must cover.`,
        t`The inductive step fails for $k = 1$ (going from 1 to 2 horses): the "first 1" and "last 1" horses are different horses and do not overlap, so nothing links their colours. The step is only valid for $k \ge 2$, and $P(2)$ was never proved.`,
        t`• Name the specific $k$ where the step breaks, and why.`],
    ["ind", 5, t`Prove that $\displaystyle\sum_{i=0}^{n} \binom{n}{i} = 2^n$ using induction and Pascal's identity $\binom{n+1}{i} = \binom{n}{i} + \binom{n}{i-1}$.`,
        t`Split $\sum_{i=0}^{k+1}\binom{k+1}{i}$ with Pascal into two sums, each equal to $2^k$.`,
        t`Base case $n = 0$: $\binom00 = 1 = 2^0$.
Assume $\sum_{i=0}^{k}\binom{k}{i} = 2^k$. Using Pascal for $1 \le i \le k$:
$\sum_{i=0}^{k+1}\binom{k+1}{i} = 1 + \sum_{i=1}^{k}\left[\binom{k}{i} + \binom{k}{i-1}\right] + 1 = \sum_{i=0}^{k}\binom{k}{i} + \sum_{j=0}^{k}\binom{k}{j} = 2^{k+1}$.
By POMI the identity holds for all $n \ge 0$.`,
        t`• Treat the end terms $i = 0$ and $i = k + 1$ separately; Pascal only applies for $1 \le i \le k$.`],
    ["ind", 5, t`Let $x_1 = 3$ and $x_{n+1} = 2x_n - 1$. Find a closed form for $x_n$ and prove it by induction.`,
        t`Compute a few terms: $3, 5, 9, 17$. Guess $2^n + 1$.`,
        t`Claim: $x_n = 2^n + 1$. Base case: $x_1 = 3 = 2 + 1$.
Assume $x_k = 2^k + 1$. Then $x_{k+1} = 2(2^k + 1) - 1 = 2^{k+1} + 1$. By POMI the formula holds for all $n \ge 1$.`,
        t`• Pattern-spotting is not a proof; the induction is what earns the marks.`],
    ["ind", 6, t`Prove that every integer $n \ge 2$ is a product of primes. (A prime counts as a product of one prime.)`,
        t`POSI. If $n$ isn't prime, $n = ab$ with $2 \le a, b < n$, and both have factorizations by the hypothesis.`,
        t`Base case: $n = 2$ is prime.
Let $k \ge 2$ and assume every $m$ with $2 \le m \le k$ is a product of primes. If $k + 1$ is prime we are done. Otherwise $k + 1 = ab$ with $1 < a, b < k + 1$, i.e. $2 \le a, b \le k$. By hypothesis $a$ and $b$ are products of primes, so $k + 1 = ab$ is too.
By POSI every $n \ge 2$ is a product of primes.`,
        t`• Ordinary POMI doesn't work: $a$ and $b$ are not $k$. Say "strong induction".
• Justify $2 \le a, b \le k$.`],
];

export default rows;
