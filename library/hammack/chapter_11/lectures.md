# Relations — Jeremy Teitelbaum’s lectures for Chapter 11 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 11.  
**Sources** — 7 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. The exercise recording appears after the partition recording in the local order, although it revisits material from §11.3. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](11.pdf).

## Contents

1. [From familiar relationships to subsets of ordered pairs (§11.1)](#part-1)
2. [Reflexivity, symmetry and transitivity as distinct tests (§11.2)](#part-2)
3. [Equivalence classes represent what is treated as the same (§11.3)](#part-3)
4. [The classes form a partition (§11.4)](#part-4)
5. [Worked tests of equivalence relations (§11.3)](#part-5)
6. [Adding and multiplying residue classes (§11.5)](#part-6)
7. [Relations between different sets (§11.6)](#part-7)

<a id="part-1"></a>
## From familiar relationships to subsets of ordered pairs — §11.1

**Recording** — 001 - Ch11 1, through 24:55. [Local captions](<../../субтитры/Глава 11/001 - Ch11 1.en.srt>) · [Instructor’s notes][n1] · [Catalog video][v1].

### [00:00][t1-0] — Identify what one pair says

A relation on $A$ is a subset of $A\times A$. Write $aRb$ when $(a,b)\in R$. Equality, order and relationships between people all fit the notation. With $<$, the pair $(1,2)$ belongs to the relation while $(5,4)$ does not. On a grid the pairs for $<$ lie above the diagonal. A graph of flight connections represents the same idea using an arrow from the departure city to the destination.

### [13:00][t1-780] — Change the representation without changing the relation

On a small finite set, same parity is a list of pairs and can also be drawn with arrows joining elements of the same parity. A table marks whether each row-column pair occurs. The diagonal tests self-relatedness and reversing a pair swaps the row and column. The lecture also combines relations as subsets, using operations such as intersection. For a table representing $\ge$, read the first coordinate as the first argument of the inequality. A different drawing can preserve the relation if it marks exactly the same ordered pairs.

<a id="part-2"></a>
## Reflexivity, symmetry and transitivity as distinct tests — §11.2

**Recording** — 002 - Ch11 2, through 25:50. [Local captions](<../../субтитры/Глава 11/002 - Ch11 2.en.srt>) · [Instructor’s notes][n2] · [Catalog video][v2].

### [01:00][t2-60] — Watch which variables each definition ranges over

Reflexivity checks every $x$ for $xRx$. Symmetry checks every ordered pair and asks that $xRy$ imply $yRx$. Transitivity checks triples and asks that $xRy$ and $yRz$ together imply $xRz$. Equality has all three properties. Order $\le$ is reflexive and transitive but generally fails symmetry. To show failure, a single admissible input or tuple with the stated premise and absent conclusion suffices.

### [10:00][t2-600] — Read a finite relation through its arrows

Look for a missing loop, a one-way arrow or a two-edge path lacking its shortcut. All candidate pairs need not be checked once a witness of failure has been found. For congruence, return to divisibility of differences. Reflexivity uses $x-x=0$, symmetry changes the sign, and transitivity adds $(x-y)+(y-z)$. The three tests work on the same relation while asking three different logical questions.

<a id="part-3"></a>
## Equivalence classes represent what is treated as the same — §11.3

**Recording** — 003 - Ch11 3, through 27:00. [Local captions](<../../субтитры/Глава 11/003 - Ch11 3.en.srt>) · [Instructor’s notes][n3] · [Catalog video][v3].

### [00:00][t3-0] — Decide which distinctions matter

An equivalence relation is reflexive, symmetric and transitive. Two objects can differ in many ways while agreeing on a chosen feature. The lecturer uses houses with the same price and books grouped by author as motivation for thinking about the feature defining a class. A representative $a$ gives the set $[a]=\{x:xRa\}$.

### [11:00][t3-660] — Find classes explicitly and compare their representatives

For same parity on $\{-2,-1,1,2,3,4\}$, the classes are $\{-2,2,4\}$ and $\{-1,1,3\}$. Different labels in the same class name the same set. Modulo $3$, the integers split into the three progressions $3k$, $3k+1$, $3k+2$ with $k\in\mathbb Z$. The lecture moves from finite examples to these infinite classes, then considers pairs representing a rational number. For nonzero denominators, equality of fractions is expressed by cross multiplication. A fraction can have infinitely many representations without changing the number it denotes.

<a id="part-4"></a>
## The classes form a partition — §11.4

**Recording** — 004 - Ch11 4, through 15:53. [Local captions](<../../субтитры/Глава 11/004 - Ch11 4.en.srt>) · [Instructor’s notes][n4] · [Catalog video][v4].

### [00:00][t4-0] — State coverage and disjointness separately

A partition consists of nonempty blocks covering the whole set, with different blocks disjoint. Remainders modulo $3$ give three blocks because each integer has exactly one remainder from $0,1,2$.

### [07:00][t4-420] — Show that a shared element forces the same class

Every $a$ lies in $[a]$ by reflexivity. Suppose $x$ belongs to both $[a]$ and $[b]$. Using symmetry and transitivity gives $aRb$. For any $y\in[a]$, transitivity gives $yRb$, so $[a]\subseteq[b]$. The reverse is analogous, giving equality. Thus classes cannot overlap partially. Conversely, a partition induces an equivalence relation by declaring two elements related when they belong to the same block.

<a id="part-5"></a>
## Worked tests of equivalence relations — §11.3

**Recording** — 005 - Ch11 3a, through 15:52. [Local captions](<../../субтитры/Глава 11/005 - Ch11 3a.en.srt>) · [Instructor’s notes][n5] · [Catalog video][v5].

### [00:00][t5-0] — Complete the relation using the required properties

In the finite example, reflexivity adds all loops, symmetry adds reverse arrows and transitivity adds links obtained by following arrows. The drawing lets the lecturer point to the missing reverse or shortcut. Recheck the conditions after adding a pair, since additional paths can create new obligations.

### [04:00][t5-240] — Prove three properties and then simplify the relation

For integers, let $xRy$ mean $3x-5y$ is even. Reflexivity follows from $3x-5x=-2x$. Symmetry follows because $(3x-5y)+(3y-5x)=-2(x+y)$ is even. For transitivity, add $3x-5y$ and $3y-5z$ and correct the middle term by adding $2y$. More economically, modulo $2$ both $3$ and $5$ are congruent to $1$, so $3x-5y$ is even exactly when $x,y$ have equal parity. Its classes are the even and odd integers. A later example applies the class definition to ordered pairs.

<a id="part-6"></a>
## Adding and multiplying residue classes — §11.5

**Recording** — 006 - Ch11 5, through 14:41. [Local captions](<../../субтитры/Глава 11/006 - Ch11 5.en.srt>) · [Instructor’s notes][n6] · [Catalog video][v6].

### [00:00][t6-0] — Distinguish the class from the integer that labels it

An element of $\mathbb Z/n\mathbb Z$ is a congruence class. The division algorithm makes $0,\ldots,n-1$ convenient representatives and proves that each integer has exactly one such representative. For example, modulo $5$ the class of $2$ is the arithmetic progression $2+5\mathbb Z$, including $-3$ and $7$.

### [07:00][t6-420] — Verify independence from the choice of representatives

Define $[a]+[b]=[a+b]$ and $[a][b]=[ab]$. If $a\equiv a'$ and $b\equiv b'$ modulo $n$, addition gives congruent sums. For products use $ab-a'b'=b(a-a')+a'(b-b')$, a multiple of $n$. Thus the operations are well-defined. In modulo $5$, $[4]+[3]=[7]=[2]$. Substituting other representatives changes the written calculation without changing the resulting class.

<a id="part-7"></a>
## Relations between different sets — §11.6

**Recording** — 007 - Ch11 6, through 12:10. [Local captions](<../../субтитры/Глава 11/007 - Ch11 6.en.srt>) · [Instructor’s notes][n7] · [Catalog video][v7].

### [01:00][t7-60] — The two coordinates may have different roles

A relation from $A$ to $B$ is a subset of $A\times B$. For $A=\mathbb Z$ and $B=\{0,1\}$, one example pairs even integers with $0$ and odd integers with $1$. A grid has integer positions for the first coordinate and two rows for the second. Switching coordinates instead gives a relation from $B$ to $A$.

### [07:00][t7-420] — Use a two-column diagram for different types of objects

For applicants and residency programs, a pair may indicate that a person applied to a program. A drawing places the two sets in separate columns and connects exactly the related pairs. An applicant can have several arrows, and a program can receive several. Tests like reflexivity for a relation on one set are generally outside their original setting here. The arrow diagram and the paired-coordinate view prepare the additional conditions for a function.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RArorcN4Xn1iiEa8ISRgVRf
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.1.md
[v1]: https://www.youtube.com/watch?v=Q4WMPBWMUlE
[t1-0]: https://www.youtube.com/watch?v=Q4WMPBWMUlE&t=0s
[t1-780]: https://www.youtube.com/watch?v=Q4WMPBWMUlE&t=780s
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.2.md
[v2]: https://www.youtube.com/watch?v=oSyN1YcBJZY
[t2-60]: https://www.youtube.com/watch?v=oSyN1YcBJZY&t=60s
[t2-600]: https://www.youtube.com/watch?v=oSyN1YcBJZY&t=600s
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.3.md
[v3]: https://www.youtube.com/watch?v=ycUcelxAnn4
[t3-0]: https://www.youtube.com/watch?v=ycUcelxAnn4&t=0s
[t3-660]: https://www.youtube.com/watch?v=ycUcelxAnn4&t=660s
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.4.md
[v4]: https://www.youtube.com/watch?v=jjkAQPNWGw8
[t4-0]: https://www.youtube.com/watch?v=jjkAQPNWGw8&t=0s
[t4-420]: https://www.youtube.com/watch?v=jjkAQPNWGw8&t=420s
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.3a.md
[v5]: https://www.youtube.com/watch?v=GRLzw-QE9LA
[t5-0]: https://www.youtube.com/watch?v=GRLzw-QE9LA&t=0s
[t5-240]: https://www.youtube.com/watch?v=GRLzw-QE9LA&t=240s
[n6]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.5.md
[v6]: https://www.youtube.com/watch?v=ZMuZulUDa3Q
[t6-0]: https://www.youtube.com/watch?v=ZMuZulUDa3Q&t=0s
[t6-420]: https://www.youtube.com/watch?v=ZMuZulUDa3Q&t=420s
[n7]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter11/Ch11.6.md
[v7]: https://www.youtube.com/watch?v=kVFxJNp8RJk
[t7-60]: https://www.youtube.com/watch?v=kVFxJNp8RJk&t=60s
[t7-420]: https://www.youtube.com/watch?v=kVFxJNp8RJk&t=420s
