# Equivalence and Existence — Jeremy Teitelbaum’s lectures for Chapter 7 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 7.  
**Sources** — 5 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. The fifth recording has a numerical Euclidean calculation and is linked by its local captions. The catalog does not uniquely identify a separate URL for the short nonexistence recap. A written bridge covers uniqueness and constructive proofs. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](7.pdf).

## Contents

1. [Two implications and cycles of equivalences (§§7.1–7.2)](#part-1)
2. [Universal claims and existence claims (§§7.3–7.4)](#part-2)
3. [The negation of existence (§7.3)](#part-3)
4. [Bézout’s identity through the least positive linear combination (§7.3)](#part-4)
5. [Computing the gcd and its witness coefficients (§7.3)](#part-5)
6. [Written bridge on existence and uniqueness (§§7.3–7.4)](#part-w)

<a id="part-1"></a>
## Two implications and cycles of equivalences — §§7.1–7.2

**Recording** — 001 - Ch7 1, through 18:10. [Local captions](<../../субтитры/Глава 7/001 - Ch7 1.en.srt>) · [Instructor’s notes][n1] · [Catalog video][v1].

### [00:01][t1-1] — Give each direction its own proof

The assertion that $a\in\mathbb Z$ is even iff $a^3+a^2+a$ is even requires two arguments. First let $a=2k$. Then $a^3+a^2+a=2(4k^3+2k^2+k)$, an even integer. For the reverse implication, take its contrapositive. If $a$ is odd, then $a^2$ and $a^3$ are odd and their sum with $a$ is odd. The direction of the outer implication and the direction of the contrapositive are separate choices. State which one is being proved before starting each paragraph.

### [07:00][t1-420] — The reverse direction may need a new idea

If $14\mid a$, then $a=14k$ makes both $2\mid a$ and $7\mid a$ immediate. To reverse the argument, the primes $2$ and $7$ both occur in the prime factorization of $|a|$ when $a\ne0$. Thus $14\mid a$, and $a=0$ is immediate. Teitelbaum tests the generalization with $4$ and $6$: both divide $12$, but their product does not. The relevant general hypothesis is that the factors are coprime.

### [12:00][t1-720] — An implication cycle connects more than two statements

For a real square matrix, invertibility, unique solvability for every right-hand side, a trivial null space, identity reduced row-echelon form and nonzero determinant are familiar equivalent conditions. A cycle $P_1\Rightarrow P_2\Rightarrow\cdots\Rightarrow P_k\Rightarrow P_1$ proves equivalence. Start at any true condition and carry truth around the cycle. Check that the last arrow closes it. A chain alone gives only implications along that chain.

<a id="part-2"></a>
## Universal claims and existence claims — §§7.3–7.4

**Recording** — 002 - Ch7 3, through 05:03. [Local captions](<../../субтитры/Глава 7/002 - Ch7 3.en.srt>) · [Instructor’s notes][n2] · [Catalog video][v2].

### [00:00][t2-0] — Recover the implicit quantifier

The calculus statement “if a differentiable function is given, then it is continuous” is a universal implication over the functions under discussion. The invertible-matrix criterion likewise ranges over all matrices of the specified size and entries. In an existence problem one instead asks for some object meeting stated conditions.

### [02:00][t2-120] — Finding and checking a witness

The triple $(3,4,5)$ is a witness for the existence of positive integers with $a^2+b^2=c^2$. Check the domains and $9+16=25$. The written notes also give an example with very large integers satisfying a rational equation. The explanation distinguishes checking a witness from discovering it. The lecturer mentions the Navier–Stokes problem as an example where existence questions can be deep. **Written bridge (§7.4).** A constructive proof produces the object. A nonconstructive proof establishes the existence statement without identifying a particular witness.

<a id="part-3"></a>
## The negation of existence — §7.3

**Recording** — 003 - Ch7 3a, through 04:26. [Local captions](<../../субтитры/Глава 7/003 - Ch7 3a.en.srt>) · [Instructor’s notes][n3].

### 00:00 — What must be ruled out?

Write an existence claim about a triple as $\exists(a,b,c)\in\mathbb N^3:\ P(a,b,c)$. A nonexistence proof establishes $\forall(a,b,c)\in\mathbb N^3:\ \neg P(a,b,c)$. Checking one failing triple leaves the other candidates open. A direct argument can show an arbitrary candidate fails, or a contradiction can begin by supposing one successful candidate exists. This short recording continues the existential-quantifier discussion and prepares the examples in Chapter 9.

<a id="part-4"></a>
## Bézout’s identity through the least positive linear combination — §7.3

**Recording** — 004 - Ch7 3b, through 23:17. [Local captions](<../../субтитры/Глава 7/004 - Ch7 3b.en.srt>) · [Instructor’s notes][n4] · [Catalog video][v4].

### [00:30][t4-30] — Explore the combinations before committing to a proof

For positive integers $a,b$, the claim is that $\gcd(a,b)=ak+b\ell$ for some integers $k,\ell$. With $(a,b)=(7,3)$, $7-2\cdot3=1$. With $(15,9)$, $2\cdot15-3\cdot9=3$. The lecturer tabulates values of $ak+b\ell$ by giving $k,\ell$ their own axes. Stepping horizontally or vertically changes the entry by one of the fixed coefficients. All entries for $15,9$ are multiples of $3$. These observations suggest that the gcd is the least positive entry.

### [12:00][t4-720] — Use closure and the division algorithm

Let $S=\{ak+b\ell:k,\ell\in\mathbb Z\}$. This set is closed under addition and subtraction, by adding and subtracting the coefficient pairs. It contains $a>0$, so take its least positive element $d=ax+by$. Divide $a$ by $d$ to obtain $a=qd+r$, $0\le r<d$. Since $a,d\in S$, the remainder $r=a-qd$ is also in $S$. Minimality forces $r=0$, so $d\mid a$. The same step for $b$ gives $d\mid b$. Every common divisor of $a,b$ divides the linear combination $d$. Thus $d$ is their greatest common divisor. The conclusion also explains why the grid entries are precisely the multiples of $d$.

<a id="part-5"></a>
## Computing the gcd and its witness coefficients — §7.3

**Recording** — 005 - Ch7 3 numerical, through 05:26. [Local captions](<../../субтитры/Глава 7/005 - Ch7 3 numerical.en.srt>) · [Instructor’s notes][n5].

### 00:00 — Carry the coefficient pair through the Euclidean algorithm

Attach the pair $(1,0)$ to $155$ and $(0,1)$ to $37$. At every step subtract the quotient times the second row from the first row in all three columns. The remainders are $7,2,1,0$. The coefficient pairs after the nonzero remainders are $(1,-4)$, $(-5,21)$ and $(16,-67)$. The last nonzero remainder equals the gcd, and the final pair certifies $16\cdot155-67\cdot37=1$. More than one pair can represent the same gcd. Uniqueness of the gcd as a number does not grant uniqueness of its coefficients.

<a id="part-w"></a>
## Written bridge on existence and uniqueness — §§7.3–7.4

**Written sources** — [Textbook chapter](7.pdf) · [Instructor’s notes][nw].

Prove existence by supplying or establishing a witness. Prove uniqueness separately by taking two objects satisfying the conditions and deriving their equality. For example, existence of a greatest element means there is an element at least as large as every member. Two such elements satisfy both opposite inequalities and are equal. A proof may establish existence nonconstructively. Its uniqueness argument still needs to compare any two eligible objects. [Instructor’s constructive and nonconstructive examples][ch7forms].

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RCKUcM9OhX6lqjLrpczB5Hq
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[ch7forms]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.4.md
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.1.md
[v1]: https://www.youtube.com/watch?v=FFN5TTz52m4
[t1-1]: https://www.youtube.com/watch?v=FFN5TTz52m4&t=1s
[t1-420]: https://www.youtube.com/watch?v=FFN5TTz52m4&t=420s
[t1-720]: https://www.youtube.com/watch?v=FFN5TTz52m4&t=720s
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.3.md
[v2]: https://www.youtube.com/watch?v=O2E5RghK3HE
[t2-0]: https://www.youtube.com/watch?v=O2E5RghK3HE&t=0s
[t2-120]: https://www.youtube.com/watch?v=O2E5RghK3HE&t=120s
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.3.md
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.3b.md
[v4]: https://www.youtube.com/watch?v=QSjF6s5mQKE
[t4-30]: https://www.youtube.com/watch?v=QSjF6s5mQKE&t=30s
[t4-720]: https://www.youtube.com/watch?v=QSjF6s5mQKE&t=720s
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.3b.md
[nw]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter7/Ch7.3c.md
