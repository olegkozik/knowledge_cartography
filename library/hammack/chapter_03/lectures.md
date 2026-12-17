# Counting — Jeremy Teitelbaum’s lectures for Chapter 3 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 3.  
**Sources** — Two distinct English caption tracks for this chapter, verified against the topics and instructor’s notes. This is edited lecture text. Time ranges follow the local captions and the audio was not independently checked. The chapter playlist includes further recordings. Sections supported by notes or the textbook are marked accordingly. [Chapter playlist][playlist] · [Course catalog][catalog] · [Textbook chapter](3.pdf).

The course file names and Hammack’s section numbers differ. The recording named **Ch3 1** covers §§3.1–3.2 and **Ch3 4b** covers §3.5. Teitelbaum says he teaches counting after induction so he can expose the inductive reasoning behind the early chapter.

## Contents

1. [Lists and the multiplication principle (§§3.1–3.2)](#lists)
2. [Written bridge on addition, subtraction and permutations (§§3.3–3.4)](#addition-permutations)
3. [Counting subsets by induction (§3.5)](#subsets)
4. [Written bridge on Pascal’s triangle (§3.6)](#pascal)
5. [Textbook bridge on the remaining sections (§§3.7–3.10)](#book-bridge)

<a id="lists"></a>
## Lists and the multiplication principle — §§3.1–3.2

**Recording** — [Ch3 1][v31], through 11:23. [Local captions](<../../субтитры/Глава 3/001 - Ch3 1.en.srt>) · [Instructor’s list and product notes][n31] · [Companion notes][n31a].

### [00:03][t31a] — What counts as one list?

The counting chapter appears earlier in the book, but many of its results rely on induction. Now that we can use induction, it is worth seeing what justifies the rules. Start by deciding what a list is. “Me, you, Fred, Jan, …, Millie” has entries in a particular order. Each position draws from a specified set. A finite list is therefore a tuple $(a_1,\ldots,a_n)$ with $a_i\in X_i$, an element of $X_1\times\cdots\times X_n$.

If there are $A_i$ choices for position $i$, the multiplication principle says that there are $A_1\cdots A_n$ lists. In this fixed-set situation $A_i=|X_i|$. Take $X_1=\{a,b\}$, $X_2=\{1,2\}$. The lists are $(a,1),(a,2),(b,1),(b,2)$. Order distinguishes positions even though we are counting elements of a set of lists.

### [03:45][t31b] — From a grid to a proof for any number of factors

For two sets, write the elements of one set down the rows and the elements of the other across the columns. Every grid cell represents exactly one ordered pair. If the grid has $m$ rows and $n$ columns, there are $mn$ pairs. This is the base case Teitelbaum uses.

For the next step, group the first $n$ entries of an $(n+1)$-entry list into a single prefix. The list amounts to giving the prefix and then one last entry. Every choice in either description determines the other:
$$
(a_1,\ldots,a_n,a_{n+1})
\longleftrightarrow ((a_1,\ldots,a_n),a_{n+1}).
$$
The induction hypothesis counts the possible prefixes as $A_1\cdots A_n$. Apply the two-set grid argument to the set of prefixes and $X_{n+1}$ to get $A_1\cdots A_nA_{n+1}$. The extra parentheses change the representation without changing the count.

### [09:25][t31c] — Coffee orders as triples

Specify milk (whole, skim or soy), size (small, medium or large) and one or two shots of espresso. “Whole, small, one shot” is one triple. Each valid order occurs once in the Cartesian product, so there are $3\cdot3\cdot2=18$ orders.

**Written companion examples, §§3.1–3.2.** The notes vary the restrictions on four positions drawn from seven letters: repetitions allowed, repetitions forbidden, and an $E$ required. With no repetitions the available counts decrease to $7,6,5,4$. Requiring $E$ forces a choice about its position, while allowing repeated $E$'s makes the possible positions overlap. The binary-string material makes the same logical distinction: requiring a $1$ at both the second and fourth positions fixes two of eight slots, giving $2^6$. “At the second or fourth” permits both, so counting the two conditions independently requires correcting overlap. [Cartesian-product notes][n31a] · [Binary strings][n31b] · [Product video 1][v31a] · [Product video 2][v31b].

<a id="addition-permutations"></a>
## Written bridge — addition, subtraction and permutations

### §3.3 — Separate cases before adding

If finite sets $X_1,\ldots,X_n$ are pairwise disjoint, then
$$
\left|\bigcup_{i=1}^{n}X_i\right|=\sum_{i=1}^{n}|X_i|.
$$
An empty intersection of all the sets does not guarantee pairwise disjointness. Also, if $U\subseteq X$ and $X$ is finite, then $|X\setminus U|=|X|-|U|$. The notes use a lineup of five same-color cards: every valid lineup uses only red or only black cards. Each case allows $26\cdot25\cdot24\cdot23\cdot22$ choices in order. The cases have no overlap, so their counts add. An instructor’s follow-up considers even five-digit numbers with no zeros and exactly one $6$. The final digit is either the $6$, or one of $2,4,8$; in the latter case the position of the $6$ is among the first four. These cases are disjoint, yielding $8^4+3\cdot4\cdot8^3$. [Notes][n32] · [Written follow-up][n32redo] · [Video][v32].

### §3.4 — Order and the ban on repetition

For $0\le k\le n$, the number of ordered selections of $k$ distinct elements from $n$ is
$$
P(n,k)=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$
With $0!=1$, this accounts for one empty list. When $k=n$ it counts all permutations of the set. Assigning president, vice-president, secretary and treasurer to different people from a club of 15 is a $4$-permutation. The same four people in two different assignments produce two outcomes. [Notes][n33] · [Video][v33].

<a id="subsets"></a>
## Counting subsets by induction — §3.5

**Recording** — [Ch3 4b][v34b], through 12:14. [Local captions](<../../субтитры/Глава 3/007 - Ch3 4b.en.srt>) · [Instructor’s notes][n34].

### [00:04][t34a] — The first argument, recalled for comparison

Define $\binom nk$ as the number of $k$-element subsets of an $n$-element set. The earlier argument arranges all ordered $k$-selections in columns. A column corresponds to one underlying subset. It has $k!$ orders, and the total size of the array is $P(n,k)=n!/(n-k)!$. Hence
$$
\binom nk=\frac{n!}{(n-k)!k!}.
$$
Teitelbaum returns to the same statement with a different idea. The first argument uses the constant number of ordered lists representing each subset. The second partitions the subsets themselves. [Earlier video][v34a].

### [02:00][t34b] — Decide whether one distinguished element is present

For a one-element set, both the empty subset and the full subset occur exactly once for their respective sizes. Assume the formula holds for smaller sets with admissible subset sizes. For a set $X$ of $n$ elements, choose one element $a\in X$. Imagine choosing 30 elements out of 100: either the chosen subset contains that specific element or it does not. This is the split, independent of which subset is selected.

If $a$ is present, removing it gives a $(k-1)$-subset of $X\setminus\{a\}$, and adjoining it reverses the operation. If $a$ is absent, the whole chosen subset is a $k$-subset of the smaller set. Therefore
$$
\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}.
$$
**Editorial boundary check.** The factorial substitutions below use $1\le k\le n-1$. For $k=0$ and $k=n$ there is one subset in each case. With the convention that out-of-range coefficients are zero, the recurrence also holds on the boundary.

### [09:02][t34c] — Where the numerator $n$ comes from

For interior $k$, substitute the two factorial formulas. The first denominator is missing the factor $k$ and the second is missing $n-k$ compared with $(n-k)!k!$. Thus
$$
\begin{aligned}
\binom{n-1}{k-1}+\binom{n-1}{k}
 &=\frac{k(n-1)!+(n-k)(n-1)!}{(n-k)!k!}\\
 &=\frac{n!}{(n-k)!k!}.
\end{aligned}
$$
This closes the induction. In the written applications, choosing which seven of 16 binary positions carry a $1$ gives $\binom{16}{7}$. A flush is counted by first choosing its suit and then five cards from that suit, giving $4\binom{13}{5}$. [Related application video][v34c].

<a id="pascal"></a>
## Written bridge — Pascal’s triangle and the binomial theorem (§3.6)

Place the coefficients in rows indexed by $n$. The edges are $1$; each internal entry is the sum of the two above it by the distinguished-element recurrence. The instructor’s notes state
$$
(x+y)^n=\sum_{k=0}^n\binom nk x^k y^{n-k}.
$$
They propose induction. Multiplying the row for $n$ by $x+y$ and collecting like powers gives the next Pascal row. A complementary interpretation in the textbook counts choices of the $k$ factors supplying $x$. [Instructor’s notes][n35] · [Video][v35].

<a id="book-bridge"></a>
## Textbook bridge — §§3.7–3.10

These sections are included for navigation and chapter completeness. Their formulations below are textbook-based.

- **§3.7 Inclusion–exclusion.** Add individual sizes, subtract pairwise intersections, add triple intersections, and continue alternating. An element in exactly $j$ sets has net contribution $\sum_{i=1}^j(-1)^{i+1}\binom ji=1$.
- **§3.8 Counting multisets.** A size-$k$ multiset on $n\ge1$ types corresponds to nonnegative counts $x_1+\cdots+x_n=k$. Encode it as $k$ stars and $n-1$ dividers, allowing consecutive or end dividers. This counts $\binom{k+n-1}{n-1}$.
- **§3.9 Division and pigeonhole principles.** Divide by a common class size only when every class has that size. If $m$ objects are placed in $n\ge1$ boxes, some box has at least $\lceil m/n\rceil$. The course treats the latter again via functions in [Chapter 12][v123].
- **§3.10 Combinatorial proof.** Identify one set of outcomes and count it in two ways. For example, complementing a $k$-subset is an invertible correspondence with the $(n-k)$-subsets, yielding $\binom nk=\binom n{n-k}$.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RD_cfkhDhjpPR4GIypLcR8k
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n31]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.1.md
[n31a]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.1a.md
[n31b]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.1b.md
[n32]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.2.md
[n32redo]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.2.Example5Redo.md
[n33]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.3.md
[n34]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.4.md
[n35]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter3/Ch3.5.md
[v31]: https://www.youtube.com/watch?v=htUxyzdnDNU
[v31a]: https://www.youtube.com/watch?v=mxA0jEySfO0
[v31b]: https://www.youtube.com/watch?v=fC9FgVX876Q
[v32]: https://www.youtube.com/watch?v=-XvZzoL9sZY
[v33]: https://www.youtube.com/watch?v=g6qGqLdnL7k
[v34a]: https://www.youtube.com/watch?v=CVwM4IPgGxs
[v34b]: https://www.youtube.com/watch?v=8BYykxv9VQQ
[v34c]: https://www.youtube.com/watch?v=butO1Tz63J0
[v35]: https://www.youtube.com/watch?v=yyNjIMQlQCk
[v123]: https://www.youtube.com/watch?v=5-B7ZjXlDLI
[t31a]: https://www.youtube.com/watch?v=htUxyzdnDNU&t=3s
[t31b]: https://www.youtube.com/watch?v=htUxyzdnDNU&t=225s
[t31c]: https://www.youtube.com/watch?v=htUxyzdnDNU&t=565s
[t34a]: https://www.youtube.com/watch?v=8BYykxv9VQQ&t=4s
[t34b]: https://www.youtube.com/watch?v=8BYykxv9VQQ&t=120s
[t34c]: https://www.youtube.com/watch?v=8BYykxv9VQQ&t=542s
