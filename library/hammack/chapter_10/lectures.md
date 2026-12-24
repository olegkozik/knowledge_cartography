# Mathematical Induction — Jeremy Teitelbaum’s lectures for Chapter 10 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 10.  
**Sources** — 5 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. Positions 001 and 003 are absent from this local caption set. The recording at position 005 treats strong induction and trees. Its connection to smallest counterexamples is supplied in a labeled written companion. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](10.pdf).

## Contents

1. [Induction from a chosen starting index (§10.1)](#part-2)
2. [Strong induction and the jump of three (§10.2)](#part-4)
3. [Steps of length two and splitting a tree (§§10.2–10.3)](#part-5)
4. [Existence and uniqueness of prime factorizations (§10.4)](#part-6)
5. [Fibonacci numbers and an alternating invariant (§10.5)](#part-7)

<a id="part-2"></a>
## Induction from a chosen starting index — §10.1

**Recording** — 002 - Ch10 1, through 21:40. [Local captions](<../../субтитры/Глава 10/002 - Ch10 1.en.srt>) · [Instructor’s notes][n2] · [Catalog video][v2].

### [00:00][t2-0] — State the family of propositions and the starting point

The examples start at different indices. A family $Q(n)$ beginning at $0$ can be rewritten as $P(n)=Q(n-1)$ beginning at $1$. Then $P(1)$ is $Q(0)$ and the step $P(n)\Rightarrow P(n+1)$ is $Q(n-1)\Rightarrow Q(n)$. This makes clear why the start can change without altering the reasoning. In the proof, name the assertion before using its truth at the old index.

### [07:00][t2-420] — Expose the earlier sum in a longer sum

For triangular numbers, the target is $1+\cdots+n=n(n+1)/2$. The base case is $1=1(2)/2$. At the next index, add $n+1$ to the sum covered by the hypothesis. The new value is $n(n+1)/2+(n+1)=(n+1)(n+2)/2$. The same organization proves the geometric sum. For $x\ne1$, the old value is $(x^{n+1}-1)/(x-1)$, and after adding $x^{n+1}$ the numerator becomes $x^{n+2}-1$. At $x=1$ the original sum is $n+1$.

### [15:00][t2-900] — Induction can extend a two-set rule

Use the binary De Morgan identity as the base case. For $n+1$ sets in a common universe, let $X$ be the intersection of the first $n$. Then $(X\cap A_{n+1})^c=X^c\cup A_{n+1}^c$. The hypothesis expands $X^c$ into the union of the first $n$ complements. This makes the recurrence apply to sets rather than a numerical expression.

<a id="part-4"></a>
## Strong induction and the jump of three — §10.2

**Recording** — 004 - Ch10 2, through 11:53. [Local captions](<../../субтитры/Глава 10/004 - Ch10 2.en.srt>) · [Instructor’s notes][n4] · [Catalog video][v4].

### [00:00][t4-0] — The next step may use more than the last case

Strong induction permits all earlier assertions in the specified range when proving the next one. This matters when the natural step returns to an index smaller than $n$. Teitelbaum asks how to express all integers at least $12$ as $3a+7b$ with $a,b$ nonnegative integers. The initial range is $12=4\cdot3$, $13=2\cdot3+7$, $14=2\cdot7$.

### [04:00][t4-240] — Work out which earlier case is needed

If all cases from $12$ to $n$ hold and $n\ge14$, use the representation of $n-2$ and add $3$ to obtain $n+1$. The first use is for $15$ from $12$, so the three initial cases are needed by this argument. Ordinary induction can prove the strong form by taking $S(n)$ to say that all $P(1),\ldots,P(n)$ hold. The next step proves $P(n+1)$ from $S(n)$ and retains the earlier claims.

<a id="part-5"></a>
## Steps of length two and splitting a tree — §§10.2–10.3

**Recording** — 005 - Ch10 3, through 19:13. [Local captions](<../../субтитры/Глава 10/005 - Ch10 3.en.srt>) · [Instructor’s notes][n5] · [Catalog video][v5].

### [00:00][t5-0] — Keep the part the hypothesis can recognize

For $P(n)$ saying $6\mid n^3-n$, expansion at $n+1$ leaves $3n^2+3n$, and simply seeing a factor $3$ does not yet give $6$. The lecture explores a step of length two. The difference
$$
((n+2)^3-(n+2))-(n^3-n)=6n^2+12n+6
$$
is visibly divisible by $6$. Thus $P(n)$ implies $P(n+2)$. Check both $P(1)$ and $P(2)$ so the proof covers odd and even indices. The old expression is kept as a group rather than absorbed into the expansion.

### [09:00][t5-540] — A tree splits into two smaller trees

A finite tree is connected and has no cycle. The one-vertex tree has no edges. Removing one edge of a larger tree produces two smaller trees. If it did not disconnect the graph, a path joining its endpoints would remain, producing a cycle with the removed edge. For subtree sizes $k_1,k_2$, the strong hypothesis counts $k_1-1$ and $k_2-1$ edges. Restoring one edge gives $k_1+k_2-1$ edges. The split explains why $P(n)$ alone is an inconvenient hypothesis.

**Written companion (§10.3).** The least-counterexample form assumes there is a failing index and chooses the smallest one. All smaller admissible indices then satisfy the claim. Using those cases to prove the allegedly failing one gives a contradiction. [Instructor’s notes on minimal counterexamples][ch10minimal].

<a id="part-6"></a>
## Existence and uniqueness of prime factorizations — §10.4

**Recording** — 006 - Ch10 4, through 18:50. [Local captions](<../../субтитры/Глава 10/006 - Ch10 4.en.srt>) · [Instructor’s notes][n6] · [Catalog video][v6].

### [01:00][t6-60] — Prove the prime-divisor lemma before cancellation

If a prime $p$ divides $ab$ and $p$ does not divide $a$, then $\gcd(p,a)=1$. Bézout’s identity gives $up+va=1$ for integers $u,v$. Multiplication by $b$ gives $b=ubp+vab$, a multiple of $p$. This proves the two-factor case. Group the first $k$ factors and the last factor to extend the claim inductively to any finite product. The conclusion guarantees at least one divisible factor.

### [09:00][t6-540] — Separate factorization from uniqueness

For existence, use strong induction beginning at $2$. A prime is already a product of one prime. A composite $n$ has a factorization $n=ab$ with $1<a,b<n$. Factor $a$ and $b$ by the hypothesis and combine the lists. For uniqueness, assume the least positive integer greater than $1$ with different prime factorizations. A prime from one list must divide a prime in the other list, so those two primes agree. Cancel one occurrence from each list. The remaining smaller integer has unique factorization, giving identical remaining lists up to order. The lists may repeat primes, so cancellation is of occurrences rather than of set members.

<a id="part-7"></a>
## Fibonacci numbers and an alternating invariant — §10.5

**Recording** — 007 - Ch10 5, through 11:03. [Local captions](<../../субтитры/Глава 10/007 - Ch10 5.en.srt>) · [Instructor’s notes][n7] · [Catalog video][v7].

### [00:00][t7-0] — Look at successive ratios before stating the target

Let $F_1=F_2=1$ and $F_{n+1}=F_n+F_{n-1}$. The ratios $1,2,3/2,5/3,8/5,\ldots$ suggest a connection with the golden ratio, the positive root of $r^2-r-1=0$. Numerical comparison motivates the calculation. It does not by itself establish convergence.

### [05:00][t7-300] — Turn the numerical pattern into an inductive identity

Compute $F_{n+1}^2-F_nF_{n+1}-F_n^2$ for the first few pairs. The results alternate between $-1$ and $1$. If $D(u,v)=v^2-uv-u^2$, then direct expansion gives $D(v,u+v)=-D(u,v)$. With $D(1,1)=-1$, induction gives $D(F_n,F_{n+1})=(-1)^n$. Dividing by $F_n^2$ gives the expression $r_n^2-r_n-1$, where $r_n=F_{n+1}/F_n$. Since $F_n$ grows and $r_n\ge1$, factoring this polynomial at its two roots also proves that $r_n$ approaches $(1+\sqrt5)/2$.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RDe8rBqVo1XFJzQVi-7KhkR
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[ch10minimal]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.wellordering.md
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.1.md
[v2]: https://www.youtube.com/watch?v=jqZIhny-hSk
[t2-0]: https://www.youtube.com/watch?v=jqZIhny-hSk&t=0s
[t2-420]: https://www.youtube.com/watch?v=jqZIhny-hSk&t=420s
[t2-900]: https://www.youtube.com/watch?v=jqZIhny-hSk&t=900s
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.2.md
[v4]: https://www.youtube.com/watch?v=T0IdONyrDJE
[t4-0]: https://www.youtube.com/watch?v=T0IdONyrDJE&t=0s
[t4-240]: https://www.youtube.com/watch?v=T0IdONyrDJE&t=240s
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.3.md
[v5]: https://www.youtube.com/watch?v=ymnEPwmUzXY
[t5-0]: https://www.youtube.com/watch?v=ymnEPwmUzXY&t=0s
[t5-540]: https://www.youtube.com/watch?v=ymnEPwmUzXY&t=540s
[n6]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.4.md
[v6]: https://www.youtube.com/watch?v=ZpIW8gNazxg
[t6-60]: https://www.youtube.com/watch?v=ZpIW8gNazxg&t=60s
[t6-540]: https://www.youtube.com/watch?v=ZpIW8gNazxg&t=540s
[n7]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter10/Ch10.5.md
[v7]: https://www.youtube.com/watch?v=339vGGvIPyM
[t7-0]: https://www.youtube.com/watch?v=339vGGvIPyM&t=0s
[t7-300]: https://www.youtube.com/watch?v=339vGGvIPyM&t=300s
