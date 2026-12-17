# Direct Proof — Jeremy Teitelbaum’s lectures for Chapter 4 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 4.  
**Sources** — Six distinct English caption tracks, instructor’s notes and the textbook. Times follow the local captions and the audio was not independently checked. Written and editorial material is marked. The local captions have gaps at playlist positions 002 and 005. The written bridge on §4.2 is based on author notes and the book; no oral content is reconstructed for the unverified position 005. [Chapter playlist][playlist] · [Course catalog][catalog] · [Textbook chapter](4.pdf).

## Contents

1. [Terminology, definitions and proofs (§§4.1–4.2)](#terminology)
2. [Written bridge on axioms and divisibility (§§4.1–4.2)](#axioms)
3. [Direct proof and the sum of two odd integers (§4.3)](#direct)
4. [Discovering the AM–GM proof (§4.3)](#amgm)
5. [Using a definition in two directions (§4.3)](#independence)
6. [Reading and unpacking the least-common-multiple proof (§4.3)](#lcm)
7. [Working by cases and using symmetry (§§4.4–4.5)](#cases)

<a id="terminology"></a>
## Ch4 1 — Theorems, definitions and proofs

**Textbook** — §§4.1–4.2. [Video][v41] · [Instructor’s notes][n41] · [Local captions](<../../субтитры/Глава 4/001 - Ch4 1.en.srt>) through 16:41.

### [00:30][t41a] — What a theorem says

A theorem is a statement established by proof. To read the Pythagorean theorem, we must know what a right triangle and a hypotenuse are. To read the assertion that the sum of two even integers is even, we must know “integer” and “even.” Once the conditions are clear, both statements can be read as implications. Given a right triangle with legs $a,b$ and hypotenuse $c$, the conclusion is $a^2+b^2=c^2$. Given even integers $a,b$, the conclusion is that $a+b$ is even. A theorem can subsequently justify conclusions in other proofs.

### [04:00][t41b] — A definition carries both directions

A definition gives an exact, unambiguous meaning. Take “right triangle,” “prime,” or “continuous at $x=a$.” Defining a prime number requires knowing what a divisor is. The definition of continuity for $f:\mathbb R\to\mathbb R$ uses $\lim_{x\to a} f(x)=f(a)$. Mathematical definitions are frequently worded with “if,” but the defining condition can be read both ways. Once we know a triangle is right, we may use the fact that it has a right angle. Given that it has a right angle, we may call it a right triangle. Read this definitional convention separately from an ordinary implication.

### [08:42][t41c] — What a proof communicates

A short area argument for Pythagoras places four copies of the triangle inside a square of side $a+b$, leaving an inner square of side $c$. The areas give $(a+b)^2=4(ab/2)+c^2$ and hence $a^2+b^2=c^2$. A written proof gives the steps the reader needs to see why the conclusion follows. How much to spell out depends on the audience. A fully formal derivation would make every permitted rule explicit; a conventional proof leaves routine steps to the reader. Computer verification can help detect mistakes even in advanced published arguments.

### [12:35][t41d] — Lemma, proposition, corollary, conjecture

A lemma is typically a proved result needed on the way to a larger result. “Proposition” often labels a modest theorem. A corollary follows immediately or with little additional work; continuity of quadratic functions follows from continuity of all polynomials. These labels help readers recognize the roles of the results. A conjecture is a plausible claim awaiting proof or disproof. Goldbach’s conjecture illustrates a claim with extensive supporting evidence and no general proof presented in the course.

<a id="axioms"></a>
## Written bridge — Axioms, division and definitions

**Textbook** — §§4.1–4.2. [Instructor’s notes][n42] · [Video entry][v42]. This section uses the written sources; a local caption track for the recording was unavailable.

An axiom is an assumption on which the theory is built. The course takes the usual arithmetic and order of the number systems as background. For $a,b\in\mathbb Z$ with $b>0$, the division algorithm gives unique $q,r\in\mathbb Z$ with $a=bq+r$ and $0\le r<b$. Every integer $n>1$ has a prime factorization unique up to order. These results then serve as tools.

- **Parity.** An integer is even iff it is $2k$ and odd iff it is $2k+1$, for some integer $k$.
- **Divisibility.** $a\mid b$ iff $b=ac$ for an integer $c$. To prove divisibility, exhibit a multiplier and verify its integrality.
- **Common divisors and multiples.** $\gcd(a,b)$ is the greatest common divisor for integers $a,b$ not both zero. For nonzero $a,b$, $\operatorname{lcm}(a,b)$ is the **least positive** common multiple. Positivity is explicit in the textbook and in the later oral treatment. It repairs an abbreviated formulation in the written notes.

<a id="direct"></a>
## Ch4 3a — Direct proof and the sum of odd integers

**Textbook** — §4.3. [Video][v43a] · [Instructor’s notes][n43a] · [Local captions](<../../субтитры/Глава 4/003 - Ch4 3a.en.srt>) through 14:28.

### [00:58][t43a1] — Start and finish with the two sides of the implication

To prove $P\Rightarrow Q$ directly, assume $P$ and derive $Q$. The truth table explains the task: the implication can fail only when $P$ holds and $Q$ fails. A proof is a succession of justified steps from the hypothesis to the conclusion. Writing the two endpoints first exposes the gap that needs filling.

### [04:40][t43a2] — Distinct witnesses for the two odd numbers

Let $a,b$ be arbitrary odd integers. By definition, $a=2k+1$ and $b=2u+1$ for integers $k,u$. The two witnesses need separate names; using $k$ for both would silently impose $a=b$. The conclusion asks for an integer witness of the form $a+b=2w$. Regroup:
$$
a+b=2k+1+2u+1=2(k+u+1).
$$
Since $k+u+1$ is an integer, the definition of even applies.

### [09:53][t43a3] — The discovery happens before the final proof

Why should adding two odd numbers work? Imagine each odd quantity grouped into pairs with one leftover. The two leftovers pair up, so the combined collection also consists of pairs. For negative integers the formal argument still uses $2k+1$, because $k$ may be negative. The grouping picture suggests the move; the algebra supplies the general argument. Teitelbaum distinguishes finding the idea from writing a proof after the idea is clear.

<a id="amgm"></a>
## Ch4 3b — Discovering the arithmetic–geometric mean inequality

**Textbook** — §4.3. [Video][v43b] · [Instructor’s notes][n43b] · [Local captions](<../../субтитры/Глава 4/004 - Ch4 3b.en.srt>) through 13:23.

### [01:02][t43b1] — Work backwards on scratch paper

For positive $a,b$, the geometric mean is $\sqrt{ab}$ and the arithmetic mean is $(a+b)/2$. The claim is $\sqrt{ab}\le(a+b)/2$. Because the quantities are positive, exploring the squared inequality leads to $4ab\le(a+b)^2$, then to $0\le(a-b)^2$. That last inequality is a familiar truth. The draft calculation suggests where a forward proof can start. It also exposes a missing justification: the square-root operation must preserve the order of the positive sides.

### [06:44][t43b2] — Isolate a lemma, then run the proof forward

For $0<u\le v$, use
$$
v-u=(\sqrt v-\sqrt u)(\sqrt v+\sqrt u).
$$
The second factor is positive, so dividing preserves the inequality and gives $\sqrt u\le\sqrt v$. In the recording the lemma is identified first, the main proof is written, then the lemma is justified.

Start the main proof from $(a-b)^2\ge0$. Expand and add $4ab$ to obtain $(a+b)^2\ge4ab$. Apply the lemma to get $a+b\ge 2\sqrt{ab}$ and divide by $2$. The surprising-looking first step is the residue of the earlier backwards work. The audience can check the final sequence without having to reconstruct the search that found it.

<a id="independence"></a>
## Ch4 3d — Using a definition with an implication inside it

**Textbook** — §4.3, with a linear algebra example. [Video][v43d] · [Instructor’s notes][n43d] · [Local captions](<../../субтитры/Глава 4/006 - Ch4 3d.en.srt>) through 12:55.

### [00:20][t43d1] — Translate the embedded implication into a goal

A set $\{v_1,\ldots,v_n\}$ is linearly independent iff for every tuple of scalars,
$$
\sum_{i=1}^n a_iv_i=0\quad\Longrightarrow\quad a_1=\cdots=a_n=0.
$$
The outer “if and only if” identifies the meaning of independence. Inside is a universal implication. To establish independence, consider arbitrary coefficients satisfying the equation and show they all vanish. To disprove independence, find one tuple making the premise true and the conclusion false.

### [04:20][t43d2] — Two vectors in $\mathbb R^2$

Assume $a_1(1,3)+a_2(2,2)=0$. A vector equals zero exactly when its coordinates vanish. Therefore $a_1+2a_2=0$ and $3a_1+2a_2=0$. Subtracting gives $2a_1=0$, then $a_2=0$. The reasoning works for any scalars satisfying the initial equation.

### [08:34][t43d3] — The same definition points to a different proof obligation

For $\{(1,1,1),(2,2,2),(1,3,2)\}$, seek a zero sum with a nonzero coefficient. Coordinate comparison gives the three equations
$$
a_1+2a_2+a_3=a_1+2a_2+3a_3=a_1+2a_2+2a_3=0.
$$
Their differences imply $a_3=0$, leaving $a_1=-2a_2$. Taking $(a_1,a_2,a_3)=(2,-1,0)$ supplies the single witness needed to establish dependence.

<a id="lcm"></a>
## Ch4 3e — Reading the least-common-multiple proof

**Textbook** — §4.3, proposition on p. 122. [Video][v43e] · [Instructor’s notes][n43e] · [Local captions](<../../субтитры/Глава 4/007 - Ch4 3e.en.srt>) through 25:46.

### [00:44][t43e1] — Read the definitions and test the claim

For positive integers $a,b,c$, Hammack asserts
$$
\operatorname{lcm}(ca,cb)=c\,\operatorname{lcm}(a,b).
$$
Before reading the proof, unpack what is being compared. A positive common multiple need not be the least. For example, $48$ is a common multiple of $6$ and $8$, but $24$ is already a smaller one. With $a=2,b=3,c=5$, compare $\operatorname{lcm}(10,15)=30$ with $5\operatorname{lcm}(2,3)$. With $a=6,b=8,c=2$, compare $\operatorname{lcm}(12,16)=48$ with $2\operatorname{lcm}(6,8)$. Listing multiples verifies these cases and makes the statement easier to read. A general proof still needs the definition in a form that supports inference.

### [09:45][t43e2] — Turn “least” into a usable inequality

To say that $L$ is the smallest positive common multiple means both that $L$ is a positive common multiple and that $L\le t$ for every positive common multiple $t$. If we can produce a candidate $t$ known to be a common multiple, the second clause gives an inequality immediately. The same rephrasing works for a least or greatest element of another ordered set, with the appropriate inequality direction and the membership requirement.

### [13:05][t43e3] — Read the architecture before the algebra

Skim the opening and closing lines of each paragraph to see the purpose of the paragraph. With $m=\operatorname{lcm}(ca,cb)$ and $n=c\operatorname{lcm}(a,b)$, the first paragraph is responsible for $m\le n$, the second for $n\le m$. Once this is visible the natural work is to find an eligible common multiple in each direction.

Write $L=\operatorname{lcm}(a,b)=ax=by$ for positive integers $x,y$. Then $cL=(ca)x=(cb)y$ is a positive common multiple of $ca,cb$, giving $m\le cL=n$. Conversely $m=(ca)u=(cb)v$ for positive integers $u,v$. It follows that $m/c=au=bv$ is a positive integer and common multiple of $a,b$, hence $L\le m/c$. Multiplying by $c>0$ yields $n\le m$. Together the inequalities prove equality.

### [22:00][t43e4] — Extract a move that can be used again

Understanding a proof enough to check it and finding it from scratch are different achievements. After checking each step, ask what made the approach possible. Here the reusable moves are to restate a definition as a test we can act on, split an equality into two inequalities, and decide the purpose of a paragraph before examining its algebra.

<a id="cases"></a>
## Ch4 4 — Proof by cases, the triangle inequality and symmetry

**Textbook** — §§4.4–4.5. [Video][v44] · [Instructor’s notes][n44] · [Local captions](<../../субтитры/Глава 4/008 - Ch4 4.en.srt>) through 20:00.

### [00:38][t441] — Let the expression suggest how to split the cases

To show $4\mid K(n)$ for $K(n)=1+(-1)^n(2n-1)$ and $n\in\mathbb N$, try small values to see the pattern. The factor $(-1)^n$ explains why parity should control the proof. If $n=2m$, then $K(n)=2n=4m$. If $n=2m+1$, then $K(n)=2-2n=-4m$. Both are multiples of four and the two cases cover every natural number. **Editorial correction.** The odd case gives $-4m$; the written notes drop the minus sign on the final line.

### [07:21][t442] — Split again only when a definition requires it

The absolute value function is $|z|=z$ for $z\ge0$ and $|z|=-z$ for $z<0$. The triangle inequality $|x+y|\le |x|+|y|$ naturally invites a sign split.

- If $x,y\ge0$, both sides equal $x+y$.
- If $x,y<0$, both sides equal $-x-y$.
- If $x\ge0$ and $y<0$, the sign of the sum is still unknown. Examples $(15,-5)$ and $(15,-20)$ show why a subcase is needed. When $x+y\ge0$, $|x+y|=|x|-|y|\le |x|+|y|$. When $x+y<0$, $|x+y|=|y|-|x|\le|x|+|y|$.
- If $x<0$ and $y\ge0$, exchange $x,y$. Addition and the right side are unchanged by this exchange.

While editing the proof, Teitelbaum removes a true intermediate inequality when he notices that it does no work. Each remaining line has a role.

### [17:50][t443] — Justify “without loss of generality”

It is acceptable to prove one mixed-sign case and transfer it by exchanging the names. The reason is the symmetry of both the assumptions under the exchange of cases and the target under the exchange of variables. State the reason for the transfer, and make the cases clear enough to check coverage and boundaries. In early proofs it is also reasonable to write both cases explicitly.

**Book-only companion.** In §4.4 Hammack also proves a converse: every integer multiple of $4$ occurs as $K(n)$ for a positive integer $n$. For $4a$, take $n=1$ when $a=0$, $n=2a$ when $a>0$, and $n=1-2a$ when $a<0$. In §4.5 an analogous symmetry argument proves that integers of opposite parity have odd sum. These are written textbook extensions of the lecture examples.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RCnpQ1M9ujwlwxQgZ00ZFd0
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n41]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.1.md
[n42]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.2.md
[n43a]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.3a.md
[n43b]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.3b.md
[n43d]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.3d.md
[n43e]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.3e.md
[n44]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter4/Ch4.4.md
[v41]: https://www.youtube.com/watch?v=YM1rHq0YCH4
[v42]: https://www.youtube.com/watch?v=Hvt6Q6du4YU
[v43a]: https://www.youtube.com/watch?v=KLOM5WsKo8g
[v43b]: https://www.youtube.com/watch?v=b7SfBuRzARU
[v43d]: https://www.youtube.com/watch?v=duKUy5qHFUM
[v43e]: https://www.youtube.com/watch?v=Ob01N2kEJ0Q
[v44]: https://www.youtube.com/watch?v=b-JU7Co_kSk
[t41a]: https://www.youtube.com/watch?v=YM1rHq0YCH4&t=30s
[t41b]: https://www.youtube.com/watch?v=YM1rHq0YCH4&t=240s
[t41c]: https://www.youtube.com/watch?v=YM1rHq0YCH4&t=522s
[t41d]: https://www.youtube.com/watch?v=YM1rHq0YCH4&t=755s
[t43a1]: https://www.youtube.com/watch?v=KLOM5WsKo8g&t=58s
[t43a2]: https://www.youtube.com/watch?v=KLOM5WsKo8g&t=280s
[t43a3]: https://www.youtube.com/watch?v=KLOM5WsKo8g&t=593s
[t43b1]: https://www.youtube.com/watch?v=b7SfBuRzARU&t=62s
[t43b2]: https://www.youtube.com/watch?v=b7SfBuRzARU&t=404s
[t43d1]: https://www.youtube.com/watch?v=duKUy5qHFUM&t=20s
[t43d2]: https://www.youtube.com/watch?v=duKUy5qHFUM&t=260s
[t43d3]: https://www.youtube.com/watch?v=duKUy5qHFUM&t=514s
[t43e1]: https://www.youtube.com/watch?v=Ob01N2kEJ0Q&t=44s
[t43e2]: https://www.youtube.com/watch?v=Ob01N2kEJ0Q&t=585s
[t43e3]: https://www.youtube.com/watch?v=Ob01N2kEJ0Q&t=785s
[t43e4]: https://www.youtube.com/watch?v=Ob01N2kEJ0Q&t=1320s
[t441]: https://www.youtube.com/watch?v=b-JU7Co_kSk&t=38s
[t442]: https://www.youtube.com/watch?v=b-JU7Co_kSk&t=441s
[t443]: https://www.youtube.com/watch?v=b-JU7Co_kSk&t=1070s
