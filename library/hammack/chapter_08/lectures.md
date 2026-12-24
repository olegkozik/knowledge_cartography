# Proofs Involving Sets — Jeremy Teitelbaum’s lectures for Chapter 8 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 8.  
**Sources** — 3 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. The three recordings correspond to §§8.1–8.3. The treatment of perfect numbers in §8.4 is a textbook bridge. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](8.pdf).

## Contents

1. [Membership as a test for an individual object (§8.1)](#part-1)
2. [Inclusion as a universal implication (§8.2)](#part-2)
3. [Equality by mutual inclusion (§8.3)](#part-3)
4. [Textbook bridge on perfect numbers (§8.4)](#part-w)

<a id="part-1"></a>
## Membership as a test for an individual object — §8.1

**Recording** — 001 - Ch8 1, through 12:46. [Local captions](<../../субтитры/Глава 8/001 - Ch8 1.en.srt>) · [Instructor’s notes][n1] · [Catalog video][v1].

### [00:00][t1-0] — Read set-builder notation as a proof obligation

To establish $a\in\{x\in X:P(x)\}$, check that $a\in X$ and that $P(a)$ holds. In the previous chapter, saying that the gcd is an integer linear combination is exactly a membership claim about $\{ak+b\ell:k,\ell\in\mathbb Z\}$. A set may contain numbers, ordered pairs or sets. Identify the type of the proposed element before applying a condition.

### [03:00][t1-180] — Produce and verify the integer witness

For $A=\{3k+2:k\in\mathbb Z\}$, $14\in A$ with witness $k=4$. The same calculation for $13$ would give $k=11/3$, outside the permitted domain. Congruence $x\equiv2\pmod3$ supplies the required form $x=3k+2$. The examples move from enumeration to an exact membership criterion.

### [08:00][t1-480] — Membership in a family of sets

A family of subsets of $\mathbb N$ can require that every pair of its elements have distance less than $2$. First check that the proposed subset consists only of natural numbers. Then test the universal pair condition $\forall x,y\in X:\ |x-y|<2$. The pair $1,4$ violates it in $\{1,4\}$. The pair condition is about elements of the proposed set, while the result is about that set as an element of the family.

<a id="part-2"></a>
## Inclusion as a universal implication — §8.2

**Recording** — 002 - Ch8 2, through 20:10. [Local captions](<../../субтитры/Глава 8/002 - Ch8 2.en.srt>) · [Instructor’s notes][n2] · [Catalog video][v2].

### [00:00][t2-0] — Follow an arbitrary element

The meaning of $A\subseteq B$ is $\forall x\,(x\in A\Rightarrow x\in B)$. Let $x=4k+2$ with integer $k$. Writing $x=2(2k+1)$ proves it is even. Use a fresh name for the witness so it remains clear which variable denotes the element and which denotes a parameter. Similarly, if $k=nt$, then $k^2=n(nt^2)$, proving that a multiple of $n$ has square divisible by $n$.

### [09:00][t2-540] — Expand the membership of a pair

Suppose $B\subseteq C$. An arbitrary $(a,b)\in A\times B$ has $a\in A$ and $b\in B$. Inclusion upgrades the second fact to $b\in C$, leaving the first coordinate unchanged. Therefore $(a,b)\in A\times C$. The assumption is already a universal implication and can be applied to that particular coordinate.

### [13:00][t2-780] — Translate emptiness into logic

The condition $A\setminus B=\varnothing$ means that no $x$ is in $A$ while outside $B$. Negating the existential quantifier and the conjunction gives $\forall x\,(x\notin A\lor x\in B)$, the same statement as $A\subseteq B$. The truth table for implication justifies the last rewrite.

<a id="part-3"></a>
## Equality by mutual inclusion — §8.3

**Recording** — 003 - Ch8 3, through 25:35. [Local captions](<../../субтитры/Глава 8/003 - Ch8 3.en.srt>) · [Instructor’s notes][n3] · [Catalog video][v3].

### [00:00][t3-0] — Each side must imply the other

To prove $A=B$, establish both $A\subseteq B$ and $B\subseteq A$. Divisibility provides an example. Let $p,q$ be distinct primes. An integer divisible by both is divisible by $pq$, by prime factorization for nonzero integers and directly for zero. An integer divisible by $pq$ is a multiple of each prime. The two inclusions prove $p\mathbb Z\cap q\mathbb Z=pq\mathbb Z$. The distinctness assumption explains why this argument cannot use two copies of the same prime.

### [11:00][t3-660] — Geometric picture and proof of a product identity

For $A\times(B\cap C)=(A\times B)\cap(A\times C)$, track an arbitrary ordered pair. On the left its first coordinate lies in $A$ and the second in both $B$ and $C$, so it lies in both products. On the right these same membership tests arise by reading the two products separately. A picture of overlapping horizontal strips helps distinguish the shared coordinate condition from the two individual sets.

### [17:00][t3-1020] — Equality via two ways of writing an integer

Compare $\{12a+4b:a,b\in\mathbb Z\}$ with $4\mathbb Z$. One direction factors out $4$, giving $4(3a+b)$. The reverse takes $a=0,b=k$ for an arbitrary $4k$. Then project the graph of $y=x^2$ onto the second axis. Positive numbers are hit by the square-root witness, zero is hit at zero, and negative numbers are excluded because real squares are nonnegative. This gives another equality by checking both membership directions.

<a id="part-w"></a>
## Textbook bridge on perfect numbers — §8.4

**Written sources** — [Textbook chapter](8.pdf).

Hammack defines a positive integer to be perfect when it equals the sum of its positive proper divisors. For example, $6=1+2+3$ and $28=1+2+4+7+14$. If $p=2^m-1$ is prime, the proper divisors of $2^{m-1}p$ are $2^j$ for $0\le j\le m-1$ and $2^jp$ for $0\le j\le m-2$. These two lists are disjoint, and the resulting geometric sums add to $2^{m-1}p$. This establishes an inclusion into the set of perfect numbers. A characterization also needs a reverse direction with its own hypotheses. The textbook studies the reverse for even perfect numbers.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RA1KzyJ7WwH61cFeBEWr8lk
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter8/Ch8.1.md
[v1]: https://www.youtube.com/watch?v=i0-8gzHQJdk
[t1-0]: https://www.youtube.com/watch?v=i0-8gzHQJdk&t=0s
[t1-180]: https://www.youtube.com/watch?v=i0-8gzHQJdk&t=180s
[t1-480]: https://www.youtube.com/watch?v=i0-8gzHQJdk&t=480s
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter8/Ch8.2.md
[v2]: https://www.youtube.com/watch?v=D-bJxzifa6k
[t2-0]: https://www.youtube.com/watch?v=D-bJxzifa6k&t=0s
[t2-540]: https://www.youtube.com/watch?v=D-bJxzifa6k&t=540s
[t2-780]: https://www.youtube.com/watch?v=D-bJxzifa6k&t=780s
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter8/Ch8.3.md
[v3]: https://www.youtube.com/watch?v=0Lr2hifwmEU
[t3-0]: https://www.youtube.com/watch?v=0Lr2hifwmEU&t=0s
[t3-660]: https://www.youtube.com/watch?v=0Lr2hifwmEU&t=660s
[t3-1020]: https://www.youtube.com/watch?v=0Lr2hifwmEU&t=1020s
