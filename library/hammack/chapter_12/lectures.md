# Functions — Jeremy Teitelbaum’s lectures for Chapter 12 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 12.  
**Sources** — 8 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. Positions 006–010 repeat positions 001–005 byte for byte and appear once here. The catalog identifies author material for the examples in §12.2, but no separate video entry for Ch12 2b. Inverse-function criteria and §12.6 are marked as written material. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](12.pdf).

## Contents

1. [A function as a relation with exactly one output per input (§12.1)](#part-1)
2. [Equality of functions through domain and graph (§12.1)](#part-2)
3. [Counting and testing small functions (§12.1)](#part-3)
4. [Injective, surjective and bijective (§12.2)](#part-4)
5. [Examples with altered codomain and finite functions (§12.2)](#part-5)
6. [The pigeonhole principle as a condition on functions (§12.3)](#part-11)
7. [Composition through a witness in the middle (§12.4)](#part-12)
8. [Identity maps and inverse relations (§12.5)](#part-13)
9. [Written bridge on image and preimage (§12.6)](#part-w)

<a id="part-1"></a>
## A function as a relation with exactly one output per input — §12.1

**Recording** — 001 - Ch12 1, through 29:41. [Local captions](<../../субтитры/Глава 12/001 - Ch12 1.en.srt>) · [Instructor’s notes][n1] · [Catalog video][v1].

### [02:00][t1-120] — Recover the function from its graph

Begin with familiar rules such as $x^2$ or $\sin x$ and draw their graphs. Regard the graph as the set of pairs $(x,f(x))$. This places it inside the Cartesian product of its domain and codomain. A general relation may contain any pairs. A function $f:A\to B$ must give exactly one pair starting with each $a\in A$. Separate “at least one” from “at most one.” In a graph of a real function this is the vertical-line test over the domain.

### [11:00][t1-660] — How to read an arrow diagram

An arrow diagram need not give a different target to every input. Two inputs may map to the same output, and some values in the codomain may have no incoming arrow. What matters for being a function is one outgoing arrow at each source point. For empty domain the condition is vacuous and the graph is empty. The range is the set $\{f(a):a\in A\}$ of outputs that actually occur. For $\sin:\mathbb R\to\mathbb R$, the range is the interval $[-1,1]$.

### [25:00][t1-1500] — Use an earlier theorem to compute a range

For $\phi(m,n)=6m-9n$ on $\mathbb Z^2$, every value is divisible by $3$. Conversely, Bézout’s identity supplies a combination equal to $3$, and scaling gives every integer multiple of $3$. For example, $\phi(2k,k)=3k$. Thus the range is $3\mathbb Z$. The example reuses earlier membership and set-equality arguments.

<a id="part-2"></a>
## Equality of functions through domain and graph — §12.1

**Recording** — 002 - Ch12 1b, through 10:42. [Local captions](<../../субтитры/Глава 12/002 - Ch12 1b.en.srt>) · [Instructor’s notes][n2] · [Catalog video][v2].

### [00:00][t2-0] — Unpack equality as equality of sets of pairs

If two functions have identical graphs, any input in one domain appears in a pair of the other graph. The same applies to the ranges. The reverse implication needs more than matching domain and range because the same outputs can be assigned to different inputs. Check the value at each input.

### [06:00][t2-360] — Prove the pointwise criterion

With the graph convention used here, equality holds precisely when the domains agree and the values agree for all inputs in the common domain. In one direction equality of graphs forces unique outputs to agree. In the other, any pair $(x,f(x))$ also equals $(x,g(x))$, proving one inclusion, and the same check in reverse proves equality. In this treatment the same graph can be presented with different containing codomains. When discussing surjectivity, always state the chosen codomain. Other conventions include the codomain as part of the specified function.

<a id="part-3"></a>
## Counting and testing small functions — §12.1

**Recording** — 003 - Ch12 1c, through 08:48. [Local captions](<../../субтитры/Глава 12/003 - Ch12 1c.en.srt>) · [Instructor’s notes][n3] · [Catalog video][v3].

### [00:00][t3-0] — Count relations and functions with different models

The Cartesian product of two two-element sets has four pairs. Any subset is a relation, so there are $2^4=16$ relations. A function has one output for each source, so there are $2\cdot2=4$ functions. The arrow diagrams make the difference visible: arbitrary subsets can leave a source unmatched or match one source to two targets.

### [05:00][t3-300] — Exhibit the specific failed condition

To give a relation that is not a function, produce a domain element with no associated pair or one with two different second coordinates. These failures have distinct witnesses. Check them against the named domain and codomain before deciding whether a displayed relation qualifies.

<a id="part-4"></a>
## Injective, surjective and bijective — §12.2

**Recording** — 004 - Ch12 2, through 16:15. [Local captions](<../../субтитры/Глава 12/004 - Ch12 2.en.srt>) · [Instructor’s notes][n4] · [Catalog video][v4].

### [00:00][t4-0] — Ask different questions of the same arrows

Injectivity says distinct inputs have distinct outputs. Its contrapositive, $f(a)=f(a')\Rightarrow a=a'$, is often easier to use. Surjectivity says every $b$ in the codomain has some preimage $a$, so it has the form $\forall b\in B\ \exists a\in A:\ f(a)=b$. Bijection requires both.

### [04:00][t4-240] — Solve for the input under the appropriate obligation

For $f:\mathbb R\to\mathbb R$, $f(a)=3a+2$, equality of outputs gives $3a+2=3a'+2$ and hence $a=a'$. For surjectivity, start with an arbitrary $b\in\mathbb R$, choose $a=(b-2)/3$, and substitute to check the choice. The injection proof compares two inputs, while the surjection proof picks one witness after the target is given.

### [10:00][t4-600] — Read properties from the codomain side

Injectivity means at most one incoming arrow per target. Surjectivity means at least one, and bijectivity means exactly one. On graphs, the horizontal-line test for injectivity checks that a given output does not occur twice. The outcome of the surjectivity test depends on which outputs belong to the stated codomain.

<a id="part-5"></a>
## Examples with altered codomain and finite functions — §12.2

**Recording** — 005 - Ch12 2b, through 25:14. [Local captions](<../../субтитры/Глава 12/005 - Ch12 2b.en.srt>) · [Instructor’s notes][n5].

### 00:00 — Keep the formula fixed and change the codomain

The rule $f(x)=1/x+1$ on $\mathbb R\setminus\{0\}$ is injective because equal outputs give equal reciprocals and then equal inputs. It does not hit $1$, so it is not onto $\mathbb R$. With codomain $\mathbb R\setminus\{1\}$, every target $y$ has a valid preimage $1/(y-1)$. Stating the codomain is part of the proof obligation.

### 07:00 — Solve for both integer coordinates

For $g(m,n)=(m+n,m+2n)$ on $\mathbb Z^2$, equality of both outputs gives equality of the differences $n$, hence of $m$. Given an arbitrary integer pair $(u,v)$, choose $n=v-u$ and $m=2u-v$. Both are integers and substitution gives $(u,v)$. The same equations organize the two proofs, but the roles of the variables change.

### 11:00 — Count all functions and then add restrictions

Between two seven-element sets there are $7^7$ functions. An injection has seven choices for the first image then six for the second and so on, giving $7!$. A surjective function between sets of the same finite size must also be injective. Otherwise two inputs would share a target and some target would not be covered. Thus there are $7!$ surjections and $7!$ bijections. The finite size assumption supports the counting argument.

<a id="part-11"></a>
## The pigeonhole principle as a condition on functions — §12.3

**Recording** — 011 - Ch12 3, through 16:39. [Local captions](<../../субтитры/Глава 12/011 - Ch12 3.en.srt>) · [Instructor’s notes][n11] · [Catalog video][v11].

### [00:00][t11-0] — Choose which objects are balls and which are boxes

If more balls than boxes are assigned one box each, some box receives at least two. For $f:A\to B$ with finite sets, use source elements as balls and targets as boxes. If $|A|>|B|$, injectivity is impossible. If $|A|<|B|$, a function also cannot be surjective. A purported surjection would need at least one distinct preimage for each target. The contrapositive counting bound is $M\le N$ when no box contains two balls.

### [06:00][t11-360] — Build the pigeonholes from the quantity that must coincide

Ten distinct integers between $1$ and $100$ have $2^{10}=1024$ subsets. Each subset sum is an integer from $0$ to $1000$. Since there are fewer possible sums than subsets, some two different subsets have the same sum. The map assigns a sum to each subset, so the collision occurs exactly where the problem needs it.

### [11:00][t11-660] — Group last digits by sign modulo ten

The last digits partition into six classes $\{0\},\{5\},\{1,9\},\{2,8\},\{3,7\},\{4,6\}$. Among seven positive integers, two digits fall in the same class. Equal digits give a difference divisible by $10$. In a complementary pair the sum is divisible by $10$. With six integers this choice of boxes gives no forced collision. One can check the boundary with $\{1,2,3,4,5,10\}$.

<a id="part-12"></a>
## Composition through a witness in the middle — §12.4

**Recording** — 012 - Ch12 4, through 28:45. [Local captions](<../../субтитры/Глава 12/012 - Ch12 4.en.srt>) · [Instructor’s notes][n12] · [Catalog video][v12].

### [00:00][t12-0] — Draw three sets and follow the arrows

For $f:A\to B$ and $g:B\to C$, define $(g\circ f)(a)=g(f(a))$. In the graph viewpoint, $(a,c)\in g\circ f$ iff there exists $b\in B$ with $(a,b)\in f$ and $(b,c)\in g$. The middle point witnesses the connection. The domains determine what can be composed. Read from the inside outward, so the symbol nearest the input acts first.

### [09:00][t12-540] — Order can change the result, associativity changes grouping

Compute both orders on a finite arrow diagram when both make sense. The outputs may differ because the first step selects a different intermediate point. By contrast, for compatible $f,g,h$ the two bracketings yield the same value $h(g(f(a)))$ on every input, so composition is associative.

### [22:00][t12-1320] — Check where each hypothesis is used

If both maps are injective, equality of $g(f(a))$ and $g(f(a'))$ permits cancellation of $g$ on the two intermediate values and then cancellation of $f$. If both are surjective, start with $c\in C$, choose $b\in B$ with $g(b)=c$, then choose $a\in A$ with $f(a)=b$. This constructs a preimage through the two stages. The two arguments run in different directions through the same diagram.

<a id="part-13"></a>
## Identity maps and inverse relations — §12.5

**Recording** — 013 - Ch12 5, through 15:05. [Local captions](<../../субтитры/Глава 12/013 - Ch12 5.en.srt>) · [Instructor’s notes][n13] · [Catalog video][v13].

### [00:00][t13-0] — The identity keeps each element fixed

The identity $i_A:A\to A$ takes $a$ to $a$ and has graph $\{(a,a):a\in A\}$. Each target is hit once, so it is bijective. When a map is composed with the appropriate identity, the original pointwise values are unchanged.

### [06:00][t13-360] — Reverse pairs and see what changes

For a relation $R\subseteq A\times B$, the inverse is $R^{-1}=\{(b,a):(a,b)\in R\}$ from $B$ to $A$. In a coordinate diagram this swaps axes, and on $\mathbb R^2$ it reflects points across the diagonal. Reversing $<$ gives $>$. Reversing “divides” gives “is divisible by.” The operation always gives a relation.

**Written companion (§12.5).** Reversing the graph of $f:A\to B$ gives a function on all of $B$ exactly when every target had one preimage in $A$, which means $f$ is bijective. Then $f^{-1}\circ f=i_A$ and $f\circ f^{-1}=i_B$. [Instructor’s inverse-function notes][ch12inverse].

<a id="part-w"></a>
## Written bridge on image and preimage — §12.6

**Written sources** — [Textbook chapter](12.pdf) · [Instructor’s notes][nw].

For $X\subseteq A$ the image is $f(X)=\{f(x):x\in X\}$. For $Y\subseteq B$ the preimage is $f^{-1}(Y)=\{a\in A:f(a)\in Y\}$. The latter set is defined for any function. The common notation does not require an inverse function. An image preserves unions and satisfies $f(X\cap X')\subseteq f(X)\cap f(X')$. The reverse inclusion holds if $f$ is injective, since two witnesses of the same image must then agree. Preimages preserve both unions and intersections directly by checking membership of an arbitrary input.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RAIuGbcGdRQ4fwvBJXJk4GY
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[ch12inverse]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.5b.md
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.1.md
[v1]: https://www.youtube.com/watch?v=V0l3Z_6_AWw
[t1-120]: https://www.youtube.com/watch?v=V0l3Z_6_AWw&t=120s
[t1-660]: https://www.youtube.com/watch?v=V0l3Z_6_AWw&t=660s
[t1-1500]: https://www.youtube.com/watch?v=V0l3Z_6_AWw&t=1500s
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.1a.md
[v2]: https://www.youtube.com/watch?v=oj-FUHc0_00
[t2-0]: https://www.youtube.com/watch?v=oj-FUHc0_00&t=0s
[t2-360]: https://www.youtube.com/watch?v=oj-FUHc0_00&t=360s
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.1b.md
[v3]: https://www.youtube.com/watch?v=QnJ2O1zrbiQ
[t3-0]: https://www.youtube.com/watch?v=QnJ2O1zrbiQ&t=0s
[t3-300]: https://www.youtube.com/watch?v=QnJ2O1zrbiQ&t=300s
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.2.md
[v4]: https://www.youtube.com/watch?v=UnZVb3Ai5zk
[t4-0]: https://www.youtube.com/watch?v=UnZVb3Ai5zk&t=0s
[t4-240]: https://www.youtube.com/watch?v=UnZVb3Ai5zk&t=240s
[t4-600]: https://www.youtube.com/watch?v=UnZVb3Ai5zk&t=600s
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.2a.md
[n11]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.3.md
[v11]: https://www.youtube.com/watch?v=5-B7ZjXlDLI
[t11-0]: https://www.youtube.com/watch?v=5-B7ZjXlDLI&t=0s
[t11-360]: https://www.youtube.com/watch?v=5-B7ZjXlDLI&t=360s
[t11-660]: https://www.youtube.com/watch?v=5-B7ZjXlDLI&t=660s
[n12]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.4.md
[v12]: https://www.youtube.com/watch?v=02z6pEgUh6w
[t12-0]: https://www.youtube.com/watch?v=02z6pEgUh6w&t=0s
[t12-540]: https://www.youtube.com/watch?v=02z6pEgUh6w&t=540s
[t12-1320]: https://www.youtube.com/watch?v=02z6pEgUh6w&t=1320s
[n13]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.5.md
[v13]: https://www.youtube.com/watch?v=LH-HgL7p5no
[t13-0]: https://www.youtube.com/watch?v=LH-HgL7p5no&t=0s
[t13-360]: https://www.youtube.com/watch?v=LH-HgL7p5no&t=360s
[nw]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter12/Ch12.6.md
