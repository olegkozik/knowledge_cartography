# Sets — Jeremy Teitelbaum’s lectures for Chapter 1 of *Book of Proof*

**Course** — MATH 2710W, Transition to Higher Mathematics, University of Connecticut, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 1.  
**Sources** — Nine local English YouTube caption files, the instructor’s Markdown notes and selected handwritten lecture notes. The timestamps follow the supplied captions. Audio and video frames were unavailable for independent verification during this edit. Formulas express the lecture’s mathematical content. Additions drawn from notes and editorial corrections are labeled. [Course materials][course] · [Lecture catalog][catalog] · [Chapter playlist][playlist].

**Local-use provenance.** The course site and repository README identify CC BY 4.0 for course materials, while the repository license file specifies CC BY-SA 4.0. Permission to redistribute the edited YouTube caption derivatives has not been verified. [Repository license][license].

## Contents

1. [Set-builder notation (§1.1b)](#set-builder)
2. [Subsets (§1.3a)](#subsets)
3. [Union, intersection, and difference (§1.5)](#operations)
4. [Complement (§1.6)](#complement)
5. [Venn diagrams (§1.7)](#venn)
6. [Indexed sets I (§1.8a)](#indexed-1)
7. [Indexed sets II (§1.8b)](#indexed-2)
8. [Indexed sets III (§1.8c)](#indexed-3)
9. [Russell’s paradox (§1.10)](#russell)

This chapter uses $\mathbb N=\{1,2,3,\ldots\}$. The available captions omit §1.1a, §1.2, the remaining §1.3 materials, and §1.4. Where useful as prerequisites, their written examples appear as attributed additions. The catalog does not identify a separate §1.9 recording. Refer to the textbook for §1.9, *Sets That Are Number Systems*.

<a id="set-builder"></a>
## 1. Set-builder notation — §1.1, Introduction to Sets

Source captions `002 - Ch1 1b.en.srt`, ending 06:43. [Video][v1] · [Instructor’s notes][n1].

<a id="builder-rule"></a>
### [00:11][v1a] — Reading the expression and the rule

Set-builder notation makes sets using an expression and a rule. The braces announce a set, and the colon separates what we are collecting from the restriction. Start with the nonnegative integers. One way to write them is

$$
A=\{x\in\mathbb Z:x\ge0\}.
$$

You can also put both conditions on the right, $A=\{x:x\in\mathbb Z\text{ and }x\ge0\}$. Putting in the word *and* makes absolutely clear that the two conditions apply together. Which set is this? If we list its elements, we get $\{0,1,2,\ldots\}$.

**Written prerequisite — §1.1a.** The notes introduce sets by listing elements. The sets $\{1,2,3\}$ and $\{3,1,2\}$ are equal because their elements agree. For $A=\{1,2,3\}$, the notes distinguish $1\in A$ from $5\notin A$, write $|A|=3$, and give both $\varnothing$ and $\{\}$ for the empty set. [Introduction to sets][n1a].

<a id="builder-even"></a>
### [01:46][v1b] — Reading membership as “for some”

Now put an expression on the left. What does $E=\{2n:n\in\mathbb Z\}$ mean? An element $a$ is in $E$ if $a=2n$ for some integer $n$. Every such $a$ is an integer because a product of two integers is an integer. Ask the reverse question. Is every integer twice an integer? For $1$, there is no integer $n$ such that $1=2n$. Hence $1\notin E$. The elements are the even integers, $\{\ldots,-4,-2,0,2,4,6,\ldots\}$. The general notation $\{\text{expression}:\text{rule}\}$ collects the values of the expression when the rule is satisfied.

<a id="builder-intervals"></a>
### [03:50][v1c] — Intervals and the endpoints

Read $(a,b)$ as $\{x\in\mathbb R:a<x<b\}$. On a number line it is the portion between $a$ and $b$ with both endpoints left out. This picture assumes $a<b$. What if $b<a$? There is then no real number strictly greater than $a$ and strictly less than $b$, so the set is empty. A square bracket means to include that endpoint. Thus $[a,b]=\{x\in\mathbb R:a\le x\le b\}$. The two endpoint choices are independent, so a square bracket and a parenthesis can appear together.

Infinity in this notation means there is no finite endpoint on that side. The lecturer explicitly corrects the left-hand infinity sign during the sketch. On a number line, $(-\infty,a)$ extends all the way to the left and leaves $a$ out because the condition is $x<a$. The parenthesis is the visual cue for the strict inequality.

**Written addition — interval variants.** The notes also give $[a,b)$ with $a\le x<b$, $(a,b]$ with $a<x\le b$, $[a,\infty)$ with $x\ge a$, and $(a,\infty)$ with $x>a$. On the left-unbounded intervals the Markdown drops the minus sign. Following the spoken correction, the two forms are $(-\infty,a)$ with $x<a$ and $(-\infty,a]$ with $x\le a$. [Interval table][n1].

<a id="subsets"></a>
## 2. Subsets — §1.3

Source captions `004 - Ch1 3a.en.srt`, ending 11:49. [Video][v2] · [Instructor’s notes][n2].

<a id="subset-witness"></a>
### [00:08][v2a] — What would establish or disprove inclusion?

$A\subseteq B$ means that every element of $A$ is also an element of $B$. Suppose $A$ contains $-3$, $15$, and purple, while $B$ contains those same objects and elephant. Every element of $A$ appears in $B$. Now let $C$ contain $-3$, $14$, and purple. The element $14$ belongs to $C$ and is missing from $B$, so $C\not\subseteq B$.

Apply the same reasoning to $B=\{2,3,4,5,6,7\}$. To show $\{2,3,7\}\subseteq B$, check $2$, $3$, and $7$. To show $\{2,3,11\}\not\subseteq B$, exhibit $11$. A positive inclusion asks for every element; a negative inclusion asks for one witness.

<a id="subset-number-systems"></a>
### [03:41][v2b] — Why the familiar number systems are nested

The counting numbers are integers, so $\mathbb N\subseteq\mathbb Z$. Any integer $k$ can be written as $k/1$, giving $\mathbb Z\subseteq\mathbb Q$. In each case the reason is an element-level fact about the smaller set. It explains why every member also satisfies the description of the larger one.

<a id="subset-products"></a>
### [04:56][v2c] — Testing coordinates separately

An element of $\mathbb R\times\mathbb N$ is a pair $(r,n)$ with $r\in\mathbb R$ and $n\in\mathbb N$, such as $(\pi,4)$. An element of $\mathbb R\times\mathbb R$ is a pair of real numbers. Since a natural number is real, the second coordinate of every pair $(r,n)$ also qualifies as a real number. Therefore $\mathbb R\times\mathbb N\subseteq\mathbb R\times\mathbb R$.

Now try $\mathbb N\times\mathbb R\subseteq\mathbb R\times\mathbb N$. What would a counterexample look like? Its first coordinate must be natural and its second coordinate must be real. To fail the test on the right, choose a real number that is not natural for the second coordinate. The speech briefly says “rational” and immediately corrects to “natural.” The pair $(3,\pi)$ works. Its first coordinate is real, but $\pi\notin\mathbb N$.

**Written prerequisite — §1.2.** The notes define $A\times B=\{(a,b):a\in A,\ b\in B\}$ and ask learners to list the pairs for $A=\{1,2,3\}$ and $B=\{x,y\}$. They also contrast $\mathbb N\times(\mathbb N\times\mathbb N)$, with nested pairs, and $\mathbb N^3$, with triples. The handwritten page cataloged as §1.3d uses $[0,1]\times[1,2]$ to show how the independent coordinate conditions describe a rectangle in $\mathbb R^2$. [Cartesian products][n12] · [Handwritten rectangle][n23d].

<a id="subset-empty"></a>
### [09:16][v2d] — Reflexivity and the empty set

Certainly $A\subseteq A$, because an element of $A$ is an element of $A$. The empty set takes more thought. To say $\varnothing\subseteq A$ is to say that every element of $\varnothing$ lies in $A$. There are none to check. Now turn the question around. If the empty set failed to be a subset, you could produce an element of it outside $A$. You cannot produce such an element, since there are no elements of $\varnothing$. This pattern will come up again when we study logic.

**Written addition — membership and inclusion.** In $S=\{1,\{1\}\}$, both $\{1\}\in S$ and $\{1\}\subseteq S$ hold. Check the membership statement by looking at the listed elements. For the subset statement, ask whether $1\in S$. The power-set notes continue this distinction with $\mathcal P(A)=\{X:X\subseteq A\}$ and $\mathcal P(\varnothing)=\{\varnothing\}$, whose cardinality is one. [Membership examples][n23c] · [Power sets][n14].

<a id="operations"></a>
## 3. Union, intersection, and difference — §1.5

Source captions `007 - Ch1 5.en.srt`, ending 15:39. [Video][v3] · [Instructor’s notes][n3].

<a id="ops-union"></a>
### [00:10][v3a] — Union and inclusive “or”

The union symbol $\cup$ looks like a U. For sets $A$ and $B$,

$$
A\cup B=\{x:x\in A\text{ or }x\in B\}.
$$

In an ordinary conversation, offering pizza or a hamburger may suggest that the person should choose one. In mathematics, “or” also allows both. With $A=\{1,2,3\}$ and $B=\{3,5,6\}$, collect everything that appears in either list. The result is $\{1,2,3,5,6\}$, with $3$ appearing once.

<a id="ops-intersection"></a>
### [02:44][v3b] — Intersection returns a set

The upside-down U, $\cap$, picks out the elements in both sets.

$$
A\cap B=\{x:x\in A\text{ and }x\in B\}.
$$

Only $3$ passes both membership tests in the example. The intersection is $\{3\}$ because the result has to be a set, even when it contains a single element.

<a id="ops-difference"></a>
### [03:52][v3c] — Difference is directional

For $A-B$, start in $A$ and discard elements that also lie in $B$.

$$
A-B=\{x:x\in A\text{ and }x\notin B\}.
$$

In our example, $3$ is the only element of $A$ that is in $B$. That leaves $A-B=\{1,2\}$. Change the order and you start with $B$. Then $B-A=\{5,6\}$. Difference is generally asymmetric.

<a id="ops-products"></a>
### [05:09][v3d] — Intersecting two products

Let $A=\{0,1\}$ and $B=\{1,2\}$. We want $(A\times B)\cap(B\times B)$. In a little coordinate diagram, pick the first coordinate along the horizontal axis and the second along the vertical axis. This gives
$A\times B=\{(0,1),(1,1),(0,2),(1,2)\}$ and
$B\times B=\{(1,1),(2,1),(1,2),(2,2)\}$.

Which points occur twice? After correcting an initial slip about $(1,2)$, the lecturer keeps $(1,1)$ and $(1,2)$. The structural reason is that the first coordinate must be in both $A$ and $B$, hence it is $1$. The second coordinate comes from $B$ in either product, so either $1$ or $2$ can be used.

<a id="ops-boundary"></a>
### [08:00][v3e] — Two squares, their overlap, and which edges stay

Let $X=[1,3]\times[1,3]$ and $Y=[2,4]\times[2,4]$. The first square runs from $1$ to $3$ along each axis and the second from $2$ to $4$. Both include their boundaries. The union covers the area of both squares. The intersection is their overlapping square, $[2,3]\times[2,3]$, including its edges.

To draw $X-Y$, keep the lower-left L-shaped region. An exposed edge of $X$ stays when its points lie outside $Y$. The two edges that form the interior boundary of the L have points in both squares. Leave these points out and mark those edges dashed. For $Y-X$, do the same check in the upper-right L-shaped region. The lecturer finishes by reading the union as three disjoint pieces:

$$
X\cup Y=(X-Y)\cup(X\cap Y)\cup(Y-X).
$$

The diagram suggests the pieces, and the membership tests determine where to put the boundary points.

<a id="complement"></a>
## 4. Complement — §1.6

Source captions `008 - Ch1 6.en.srt`, ending 14:37. [Video][v4] · [Instructor’s notes][n4].

<a id="complement-universe"></a>
### [00:10][v4a] — “Everything else” needs a universe

If $X\subseteq U$, the complement $\overline X=U-X$ contains those elements of $U$ that are outside $X$. Why require a universal set? Try defining the complement of $X=\{4,20,\text{banana}\}$ as everything anywhere that does not belong to $X$. Does that include me? Does it include air? The questions expose the ambiguity of “everything.” Take $U$ to consist of fruits and natural numbers, and the answer becomes precise. The complement includes fruits other than bananas and natural numbers other than $4$ and $20$.

<a id="complement-disk"></a>
### [03:06][v4b] — A universe can be implicit

Let $X=\{(x,y)\in\mathbb R^2:x^2+y^2\le1\}$. In the drawing the circle and its interior form the region. It is natural to imagine the rest of the plane as the complement. This works because we are taking $U=\mathbb R^2$, even if someone forgets to state it. The complement is $\{(x,y)\in\mathbb R^2:x^2+y^2>1\}$. The speaker uses “unit circle” for the filled region in this passage. The inequality specifies the closed disk.

### [04:23][v4c] — Prime numbers

A prime is a natural number greater than $1$ whose only positive divisors are $1$ and itself. The sequence starts $2,3,5,7,11,13,17,19,\ldots$. In $U=\mathbb N$, the complement of the primes starts $1,4,6,8,9,10,\ldots$. The nonprime natural numbers greater than $1$ are composite. The number $1$ belongs to the complement but is neither prime nor composite. The point of the example is to define the complement relative to the natural numbers.

<a id="complement-boundary"></a>
### [06:24][v4d] — An open-by-closed rectangle

Take $X=(1,3)\times[1,2]$ in $\mathbb R^2$. A pair $(a,b)$ belongs to $X$ when $1<a<3$ and $1\le b\le2$. The upper and lower edges between the corners belong to $X$ because $b$ may equal $1$ or $2$. The vertical edges and all four corners are outside $X$ because $a$ may equal neither $1$ nor $3$. For example, $(1,1)$ fails the first coordinate test even though its second coordinate is allowed.

To sketch $\overline X$, color the exterior of the rectangle, including the vertical edges and corners. Leave the horizontal edges between the corners in $X$. The talk includes some restarts while the lecturer adjusts the coloring. The inclusion decisions follow the stated inequalities and the written example.

### [10:22][v4e] — Compute a complement before intersecting

Let $U=\{x\in\mathbb N:0\le x\le8\}$. Because $0\notin\mathbb N$ here, the first element is $1$. The even set is $A=\{2,4,6,8\}$ and the odd set is $B=\{1,3,5,7\}$. Walk through $U$ and keep just the elements outside $A$. This gives $\overline A=\{1,3,5,7\}=B$. Intersecting with $B$ leaves the set $B$.

<a id="complement-parabola"></a>
### [12:21][v4f] — The boundary of a strict inequality

For $X=\{(x,y)\in\mathbb R^2:y<x^2\}$, start by drawing $y=x^2$ to get oriented. At $x=1$ the graph is at height $1$, so the points of $X$ on this vertical line are below that height. Repeat this reading for each $x$. The graph itself is drawn dashed because it is excluded by the strict inequality. In $\mathbb R^2$ the complement consists of points on or above the graph, $y\ge x^2$. In particular the parabola comes back in.

<a id="venn"></a>
## 5. Venn diagrams — §1.7

Source captions `009 - Ch1 7.en.srt`, ending 18:29. [Video][v5] · [Instructor’s notes][n5].

### [00:09][v5a] — Read regions as membership conditions

Students may remember Venn diagrams from earlier exposure to sets. They are useful representations of set operations. Teitelbaum begins by showing how Venn’s 1880 paper represents the relationships among three collections. In the lecture’s two-set diagram, closed shapes represent $A$ and $B$. Color the part of $A$ outside $B$ for $A-B$, the middle for $A\cap B$, and the part of $B$ outside $A$ for $B-A$. Together the three regions make up $A\cup B$. [Venn’s paper][venn-paper].

<a id="venn-limits"></a>
### [04:02][v5b] — Accompany the picture with reasoning

A diagram can help you see what is going on and present what you found. A complete answer also explains what the regions mean. For three sets, label the curves $A$, $B$, and $C$. The part inside $B$ and $C$ and outside $A$ represents a different membership pattern from the part in all three. Outside all curves is another possible pattern. A standard three-circle drawing gives you a place to consider each possibility.

<a id="venn-union"></a>
### [04:33][v5c] — Build $A\cup(B\cap C)$ one operation at a time

Begin with $B\cap C$. A point only in $B$ fails, as does a point only in $C$. Keep every point in both $B$ and $C$. Membership in $A$ makes no difference to this step, so keep the triple overlap as well as the part in $B$ and $C$ outside $A$. To take the union with $A$, now keep the whole of $A$. The final region is $A$ with the part of $B\cap C$ sticking out of it.

<a id="venn-distributive"></a>
### [08:11][v5d] — Compare a second construction

On a fresh three-set diagram, mark every region in $A\cup B$ with one color and every region in $A\cup C$ with another. The first marking asks whether a point is in $A$ or $B$ and the second whether it is in $A$ or $C$. To form the intersection, keep every region with both colors. The result has the same appearance as the preceding construction. That suggests the distributive identity

$$
(A\cup B)\cap(A\cup C)=A\cup(B\cap C).
$$

To settle the identity definitively, the lecturer says to check the cases systematically. The demonstration uses the diagram to give a reason to expect the identity and leaves the formal verification for later.

### [12:04][v5e] — Change the test when the outer operation changes

To draw $(A-B)\cup C$, first mark the regions in $A$ and outside $B$. Then mark every region in $C$ with a second color. For this union, a region needs either marking. Both are allowed. The portion in $A\cap B$ but outside $C$ fails the difference test and the $C$ test. A portion outside both $A$ and $C$ fails both tests too. The caption gives a conflicting formula during the pointing sequence. The opening statement of the example and the notes both identify it as $(A-B)\cup C$.

<a id="venn-four"></a>
### [14:47][v5f] — How to test whether a drawing accounts for four sets

A four-circle attempt can look convincing until you ask where a point can be in $B$ and $D$ while being outside both $A$ and $C$. In the example, the overlap of $B$ and $D$ always comes with at least one of the other memberships. The needed region is missing. In the drawing with ellipses you can find it. To audit the whole picture, choose independently whether a point belongs to each of $A,B,C,D$. That gives $2^4=16$ membership patterns. Count the fifteen interior regions and the exterior region, which represents membership in none of the four sets. Four-circle Venn diagrams cannot accommodate all sixteen regions. The lecturer presents the ellipse construction and leaves the proof of that limitation for later study.

**Editorial clarification.** The lecturer sometimes calls the patterns “intersections.” Each region describes exact membership. For instance, the pattern “$A$ and $B$ only” is $(A\cap B)-(C\cup D)$. The exterior pattern means membership in no named set.

<a id="indexed-1"></a>
## 6. Indexed sets I — §1.8

Source captions `010 - Ch1 8a.en.srt`, ending 12:29. [Video][v6] · [Shared instructor’s notes][n6].

<a id="index-sum"></a>
### [00:05][v6a] — Use a notation already familiar from calculus

Take a list of numbers $a_1,a_2,\ldots,a_n$. For $4+7+8+13+11$ there are five positions. In

$$
\sum_{i=1}^{n}a_i=a_1+a_2+\cdots+a_n,
$$

the sigma means to add, $i$ labels the position, and the limits tell $i$ where to start and stop. Read the expression by substituting $i=1$, then $i=2$, and continuing to $i=n$. A series can let the index keep going through every natural number. The point of the notation is to avoid writing long strings and dots each time.

### [03:13][v6b] — Transfer the notation and say what membership means

When the indexed objects are sets, keep the index and change the operation sign.

$$
\bigcup_{i=1}^{n}A_i=A_1\cup\cdots\cup A_n,
\qquad
\bigcap_{i=1}^{n}A_i=A_1\cap\cdots\cap A_n.
$$

To belong to the union you need to belong to at least one $A_i$. To belong to the intersection you must belong to every $A_i$. The symbols tell you which of those two tests you have to pass.

<a id="index-finite"></a>
### [04:34][v6c] — Run both tests on the same three sets

Use $A_1=\{1,4,10,12\}$, $A_2=\{5,12,15\}$, and $A_3=\{1,4,15,35\}$. The third set is confirmed by the author’s notes and the lecturer’s element-by-element enumeration. Start the union with $1,4,10,12$, add $5$ and $15$ from $A_2$, then add $35$ from $A_3$. The result is $\{1,4,5,10,12,15,35\}$.

For the intersection, $1$ and $4$ are missing from $A_2$, as is $10$. The element $12$ is in the first two sets but missing from $A_3$. The element $5$ is missing from $A_1$, $15$ is missing from $A_1$, and $35$ appears only in $A_3$. No candidate passes every test. Thus $\bigcap_{i=1}^3 A_i=\varnothing$. In a Venn diagram the common region would contain no points of this example.

<a id="index-infinite"></a>
### [08:22][v6d] — Infinitely many sets, the same membership tests

For each positive integer $i$, take $A_i=\{-i,0,i\}$. The first sets are $\{-1,0,1\}$, $\{-2,0,2\}$, and $\{-3,0,3\}$. You can think of the family as a rule that takes an index and gives you a set. Every member of every $A_i$ is an integer. Conversely, each integer shows up somewhere. For example, $3{,}768\in A_{3768}$. The union is $\mathbb Z$. Zero belongs to every $A_i$, and no other integer does, so the intersection is $\{0\}$.

**Editorial clarification.** The spoken witness $n\in A_n$ needs a positive index. For a nonzero integer $n$, use $i=|n|$. For $n=0$, use any index, such as $i=1$. For the intersection, $A_1\cap A_2=\{0\}$ already rules out every other candidate, and zero passes all the tests.

<a id="indexed-2"></a>
## 7. Indexed sets II — §1.8

Source captions `011 - Ch1 8b.en.srt`, ending 12:58. [Video][v7] · [Shared instructor’s notes][n6] · [Handwritten notes][n6pdf].

<a id="index-labels"></a>
### [00:06][v7a] — The labels can come from any set

We wrote $\bigcup_{i=1}^{\infty}A_i$ when the labels were the positive integers. Equivalently, write $\bigcup_{i\in\mathbb N}A_i$. If we have a set for every integer, the labels extend both ways.
$\ldots,A_{-3},A_{-2},A_{-1},A_0,A_1,\ldots$.
In this case write $\bigcup_{i\in\mathbb Z}A_i$. Nothing requires the labels to be numbers. A real parameter or a county name can serve the same purpose.

<a id="index-counties"></a>
### [01:51][v7b] — Connecticut towns as an indexed family

Let $C$ be the set whose members are Tolland, Windham, New Haven, New London, Middlesex, Litchfield, Hartford, and Fairfield, the eight Connecticut counties in the example. For a county $c\in C$, let $T(c)$ be the set of its towns. For instance, Tolland County gives Andover, Bolton, Columbia, Coventry, Ellington, Hebron, Mansfield, Somers, Stafford, Tolland, Union, Vernon, and Willington.

What does the union over all counties contain? Any town in Connecticut is in at least one county, and the sets contain only towns in Connecticut. Thus $\bigcup_{c\in C}T(c)$ is the set of Connecticut towns in the example. What member would the intersection contain? It would have to belong to every county. Since each town belongs to one county in this example, $\bigcap_{c\in C}T(c)=\varnothing$.

<a id="index-disks"></a>
### [03:48][v7c] — Shrinking and growing disks

Let the index set be $\mathbb R_{+}=(0,\infty)$ and let

$$
A_r=\{(x,y)\in\mathbb R^2:x^2+y^2<r^2\},
\qquad r\in\mathbb R_{+}.
$$

$A_1$ is the interior of the unit circle, and $A_2$ contains the points with $x^2+y^2<4$. Changing $r$ changes the size of the disk. What pair could be in all the disks, no matter how small the radius becomes? The origin qualifies because $0<r^2$ for every $r>0$. Any other point has a positive distance to the origin and will be missed by a sufficiently small disk. Hence $\bigcap_{r\in\mathbb R_+}A_r=\{(0,0)\}$.

For the union a point only has to belong to one disk. As the disks grow, any chosen point $(x,y)$ is eventually inside one. The handwritten sketch shows the same point fixed while a larger circle encloses it. The inequality for inclusion is $r^2>x^2+y^2$. Therefore $\bigcup_{r\in\mathbb R_+}A_r=\mathbb R^2$.

**Editorial clarification.** At about 07:31, the captions compare the small radius directly to $x^2+y^2$. The set definition gives the needed squared comparison. For a nonzero point, choosing $r=\tfrac12\sqrt{x^2+y^2}$ gives $r^2<x^2+y^2$ and excludes that point. The radius is positive, as required.

<a id="index-nested"></a>
### [10:05][v7d] — See the equality in two directions

Now set $A_i=[0,i+1]$ for $i\in\mathbb N$. The labels are natural numbers, and each set itself consists of real numbers. Draw the first three intervals $[0,2]$, $[0,3]$, and $[0,4]$. They explain why the intersection should equal $[0,2]$, but there are two things to check.

Every point of $A_1=[0,2]$ belongs to each $A_i$, since the intervals extend farther and farther to the right. Thus $A_1\subseteq\bigcap_{i\in\mathbb N}A_i$. Conversely, any point in the intersection lies in every $A_i$, so it must lie in $A_1$. Both containments prove $\bigcap_{i\in\mathbb N}A_i=A_1$.

<a id="indexed-3"></a>
## 8. Indexed sets III — §1.8, worked homework question

Source captions `012 - Ch1 8c.en.srt`, ending 10:32. [Video][v8] · [Written exercise][n6] · [Handwritten proof][n6pdf].

<a id="exercise-statement"></a>
### [00:09][v8a] — Notice what the problem tells you

Let $J$ be a nonempty subset of $I$, and let $A_a$ be a set for each $a\in I$. Is
$\bigcap_{a\in I}A_a\subseteq\bigcap_{a\in J}A_a$?
Explain. We have no information about the individual sets $A_a$. That is the clue that the argument is about the index sets. “Explain” asks you to justify the decision.

### [01:47][v8b] — Choose the labels before choosing any elements

Try $I=\{1,2,3\}$ and $J=\{1,2\}$. This respects both assumptions. Now the two intersections are $A_1\cap A_2\cap A_3$ and $A_1\cap A_2$. Write out the membership tests. On the left a point $x$ must satisfy $x\in A_1$, $x\in A_2$, and $x\in A_3$. On the right it must satisfy the first two conditions. Passing all three tests guarantees passing those two. We did not have to choose particular elements for $A_1$, $A_2$, or $A_3$.

### [05:31][v8c] — Try the same reasoning with infinite index sets

Let $I=\mathbb Z$ and let $J$ be the even integers. Schematically, one side intersects the sets with indices $\ldots,-3,-2,-1,0,1,\ldots$. The other intersects those with indices $\ldots,-4,-2,0,2,4,\ldots$. To pass the first set of tests, $x\in A_n$ must hold for every integer $n$. Then it holds for every even integer $n$. An infinite list changes the number of tests, while the reason for the containment remains the same.

<a id="exercise-tests"></a>
### [08:00][v8d] — Generalize the test analogy

Think of membership in an intersection as passing a collection of tests. For every $a\in I$, the test is “Is $x\in A_a$?” The tests attached to $J$ form part of that collection. Let $x\in\bigcap_{a\in I}A_a$. Then $x\in A_a$ for every $a\in I$. Since $J\subseteq I$, every $a\in J$ is among those indices. Thus $x\in A_a$ for every $a\in J$ and $x\in\bigcap_{a\in J}A_a$. This establishes the proposed inclusion.

The handwritten proof ends with $J$ drawn inside $I$. A caption near 09:55 is unclear about the positions of the labels. The hypothesis, preceding argument, and drawing all give $J\subseteq I$.

**Editorial clarification.** The conclusion is ordinary inclusion, with equality allowed. For example, take all the $A_a$ equal. The author’s source uses a local LaTeX redefinition under which its subset symbol includes equality.

<a id="russell"></a>
## 9. Russell’s paradox — §1.10

Source captions `013 - Ch1 10.en.srt`, ending 10:41. The course listing identifies the topic and manuscript. The individual video ID could not be verified, so timestamps are shown as plain text. [Chapter playlist][playlist] · [Handwritten notes][n9].

### 00:07 — Frege’s question about logic and mathematics

Around the turn of the twentieth century, Gottlob Frege tried to clarify how logic relates to mathematics. If you start with axioms and use only deduction, can you recover everything mathematicians would regard as mathematics? Teitelbaum presents this as a philosophical question. In his account, Frege devised a system of principles for deriving new results and spent years developing an account of arithmetic. Then a letter from Bertrand Russell posed a problem for the system. The lecture presents the conversation in paraphrase.

<a id="russell-construction"></a>
### 02:16 — A proposed set whose members are themselves sets

A set can have other sets as elements. For instance, the two elements of $\{\{1,2\},\{1,3\}\}$ are $\{1,2\}$ and $\{1,3\}$. Now imagine collecting all sets that do not contain themselves as elements. The handwritten formula is

$$
A=\{X:X\text{ is a set and }X\notin X\}.
$$

At first this seems to describe a collection with familiar members. The set of integers is not itself an integer, so $\mathbb Z\notin\mathbb Z$ and the rule would place $\mathbb Z$ in $A$. The empty set has no elements, so $\varnothing\notin\varnothing$ and the rule would place $\varnothing$ in $A$ as well.

<a id="russell-contradiction"></a>
### 04:02 — Turn the membership rule on the set itself

Is $A\in A$? If it is, membership in $A$ requires $A\notin A$. If it is not, then $A$ satisfies the condition for inclusion, which requires $A\in A$. Both answers lead to contradiction. The problem comes from assuming the proposed collection is a set to which the rule can apply.

**Source clarification.** In parts of this passage both the captions and the handwritten explanation say “elements of $A$” where the membership rule needs “elements of themselves.” The set-builder formula at the top of the manuscript and the speaker’s explicit restatement support the latter reading.

### 05:41 — What the contradiction forces you to reconsider

In the lecturer’s retelling, Frege recognized a fundamental problem and added an appendix to his work. The proposed repair had difficulties of its own. The lecture then points toward the Zermelo–Fraenkel axioms and the foundations of mathematics, the area that asks which objects and constructions the axioms allow. The practical lesson here is to be more careful about what a rule in set-builder notation entitles you to collect.

**Editorial clarification.** The paradox concerns unrestricted comprehension. In Zermelo–Fraenkel set theory, Separation permits selection from a given set using a property. The displayed rule by itself gives no pre-existing set to select from. The lecture is describing how the axioms avoid this contradiction, without a proof of their overall consistency.

<a id="russell-analogies"></a>
### 08:20 — The barber

Imagine a town with a barber who cuts the hair of the people who do not cut their own hair. Who cuts the barber’s hair? If the barber cuts it, he is outside the class of people whose hair he cuts. If he does not, he is in that class. The rule creates the same two-case problem.

**Editorial clarification.** The analogy presumes that the barber is in the population covered by the rule and cuts the hair of a person in that population exactly when that person does not cut their own hair. Under those conditions, such a barber cannot exist.

### 08:59 — Hypergame

Two players play Hypergame. The first names a game, the second makes its first move, and they play that game. The winner of the named game wins Hypergame. If I name chess, you move first in chess. If I name tic-tac-toe, you move first in tic-tac-toe. The extra restriction is that the named game must end with a winner in finite time.

Can you name Hypergame itself? If the first player names it, the second player’s first move is to name a game. The second player could name Hypergame again, and the choices could continue indefinitely. But then the chosen game would fail the requirement that it end. The lecturer closes the chapter with this second rule that becomes problematic when applied to itself.

**Editorial clarification.** Chess and tic-tac-toe illustrate the opening move. Their ordinary rules allow draws. The argument assumes the permitted versions end with a winner in finite time, such as by specifying a tie-break rule.

[course]: https://jeremy9959.net/2020-Fall-2710W-Math/
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/LICENSE
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RCUbHjvzDoHM0Q1SQOjHTnL
[venn-paper]: https://doi.org/10.1080/14786448008626877
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.1b.md
[n1a]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.1a.md
[n12]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.2.md
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.3a.md
[n23c]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.3c.md
[n23d]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.3d.given.pdf
[n14]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.4.md
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.5.md
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.6.md
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.7.md
[n6]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.8.md
[n6pdf]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.8.given.pdf
[n9]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/b45f549d4a77c694385e51401a085e91bd856cc5/notes/Chapter1/Ch1.10.given.pdf
[v1]: https://www.youtube.com/watch?v=CbicJ9Qr5ys
[v1a]: https://www.youtube.com/watch?v=CbicJ9Qr5ys&t=11s
[v1b]: https://www.youtube.com/watch?v=CbicJ9Qr5ys&t=106s
[v1c]: https://www.youtube.com/watch?v=CbicJ9Qr5ys&t=230s
[v2]: https://www.youtube.com/watch?v=adGGRZxh_Lc
[v2a]: https://www.youtube.com/watch?v=adGGRZxh_Lc&t=8s
[v2b]: https://www.youtube.com/watch?v=adGGRZxh_Lc&t=221s
[v2c]: https://www.youtube.com/watch?v=adGGRZxh_Lc&t=296s
[v2d]: https://www.youtube.com/watch?v=adGGRZxh_Lc&t=556s
[v3]: https://www.youtube.com/watch?v=p3qHVM2WTm0
[v3a]: https://www.youtube.com/watch?v=p3qHVM2WTm0&t=10s
[v3b]: https://www.youtube.com/watch?v=p3qHVM2WTm0&t=164s
[v3c]: https://www.youtube.com/watch?v=p3qHVM2WTm0&t=232s
[v3d]: https://www.youtube.com/watch?v=p3qHVM2WTm0&t=309s
[v3e]: https://www.youtube.com/watch?v=p3qHVM2WTm0&t=480s
[v4]: https://www.youtube.com/watch?v=3IT0JpDBFOo
[v4a]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=10s
[v4b]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=186s
[v4c]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=263s
[v4d]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=384s
[v4e]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=622s
[v4f]: https://www.youtube.com/watch?v=3IT0JpDBFOo&t=741s
[v5]: https://www.youtube.com/watch?v=FAobGZheYHA
[v5a]: https://www.youtube.com/watch?v=FAobGZheYHA&t=9s
[v5b]: https://www.youtube.com/watch?v=FAobGZheYHA&t=242s
[v5c]: https://www.youtube.com/watch?v=FAobGZheYHA&t=273s
[v5d]: https://www.youtube.com/watch?v=FAobGZheYHA&t=491s
[v5e]: https://www.youtube.com/watch?v=FAobGZheYHA&t=724s
[v5f]: https://www.youtube.com/watch?v=FAobGZheYHA&t=887s
[v6]: https://www.youtube.com/watch?v=4HQ7grqOekY
[v6a]: https://www.youtube.com/watch?v=4HQ7grqOekY&t=5s
[v6b]: https://www.youtube.com/watch?v=4HQ7grqOekY&t=193s
[v6c]: https://www.youtube.com/watch?v=4HQ7grqOekY&t=274s
[v6d]: https://www.youtube.com/watch?v=4HQ7grqOekY&t=502s
[v7]: https://www.youtube.com/watch?v=-3DwopTBMEs
[v7a]: https://www.youtube.com/watch?v=-3DwopTBMEs&t=6s
[v7b]: https://www.youtube.com/watch?v=-3DwopTBMEs&t=111s
[v7c]: https://www.youtube.com/watch?v=-3DwopTBMEs&t=228s
[v7d]: https://www.youtube.com/watch?v=-3DwopTBMEs&t=605s
[v8]: https://www.youtube.com/watch?v=W0JQX21vb38
[v8a]: https://www.youtube.com/watch?v=W0JQX21vb38&t=9s
[v8b]: https://www.youtube.com/watch?v=W0JQX21vb38&t=107s
[v8c]: https://www.youtube.com/watch?v=W0JQX21vb38&t=331s
[v8d]: https://www.youtube.com/watch?v=W0JQX21vb38&t=480s
