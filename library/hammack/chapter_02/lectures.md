# Logic — Jeremy Teitelbaum’s lectures for Chapter 2 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 2.  
**Sources** — Nine local English YouTube caption files, the instructor’s Markdown notes, and selected annotated slides. This edited study text keeps the sequence of each available recording. Times come from the captions. Written bridges and editorial clarifications are labeled. Audio was not independently checked. [Course materials][course] · [Lecture catalog][catalog] · [Chapter playlist][playlist].

## Contents

1. [Statements and open sentences](#statements)
2. [Written bridge on connectives and conditionals](#connectives)
3. [Biconditionals and the converse](#biconditionals)
4. [Written bridge on truth tables](#truth-tables)
5. [Logical equivalence](#equivalence)
6. [Single quantifiers](#quantifiers)
7. [Paired quantifiers](#paired)
8. [Quantified implications](#implications)
9. [Translating English into logic](#translating)
10. [Negation, part I](#negation-1)
11. [Negation, part II](#negation-2)
12. [Written bridge on deduction](#deduction)

<a id="statements"></a>
## Logic and statements — §2.1

Source: 001 - Ch2 1.en.srt, through 12:58. [Video][v001] · [Instructor’s notes][n1].

<a id="statements-deduction"></a>
### [00:10][t001a] — What logic does

Logic studies the rules by which we draw conclusions from premises. If all birds have wings and a turkey is a bird, then a turkey has wings. The conclusion follows from the form of the argument. We do not need to examine this turkey individually once the premises are granted.

The lecturer connects the question of what logic can establish to the earlier discussion of foundations. Could one pick basic truths and derive every mathematical truth from them? He points to Gödel’s incompleteness work and recommends Douglas Hofstadter’s *Gödel, Escher, Bach* as further reading. **Editorial clarification.** The broad spoken description concerns sufficiently expressive, effectively axiomatized formal theories under the appropriate hypotheses.

<a id="statement-vs-open"></a>
### [04:01][t001b] — A false sentence can still be a statement

A statement makes an assertion with a definite truth value. “Every buffalo is a mammal” is a true statement. “There is a rational number whose square is two” is a false statement. The lecturer contrasts these with a command, a number by itself, and a set written in set-builder notation. Those expressions can all be meaningful. They do not assert propositions to classify as true or false.

Name statements by letters. For instance, take $P$ to say that every odd number is prime, and $Q$ to say that no even number is prime. The counterexamples $9$ and $2$ show that the respective statements are false. Now consider $P(x)$, “the integer $x$ is even.” This is an open sentence. Substitution produces many ordinary statements: $P(2)$ is true, whereas $P(3)$ is false.

<a id="collatz"></a>
### [08:01][t001c] — Tests can suggest a conjecture

A statement can have a definite truth value even when its truth has not been established. The lecturer mentions Goldbach’s conjecture and Fermat’s Last Theorem as examples of claims whose evaluation required, or in the first case still awaited in the lecture, a general argument.

In the Collatz game, start with a positive integer $x$. Divide by $2$ when the current value is even and replace it by $3x+1$ when it is odd. Starting with $5$ gives $5,16,8,4,2,1,4,2,1,\ldots$. Starting with $7$ gives
$$
7,22,11,34,17,52,26,13,40,20,10,5,\ldots,
$$
so it joins the previous run. Write $C(x)$ for the assertion that the starting value $x$ reaches the cycle $1,4,2,1$ after finitely many steps. The question becomes the statement $\forall x\in\mathbb N,\ C(x)$. One start that provably never reaches the cycle would disprove it. Seeing many successful runs illustrates the claim without providing the universal argument.

<a id="connectives"></a>
## Written bridge — §§2.2–2.3

No local captions for these sections. The following is drawn from the [connectives notes][n2] and [conditional notes][n3].

Conjunction $P\land Q$ requires both statements to be true. Disjunction $P\lor Q$ requires at least one, allowing both. Negation $\neg P$ reverses the truth value. A conditional $P\Rightarrow Q$ fails in exactly one case: $P$ is true and $Q$ is false. Read it as a promise. Only a case that meets the hypothesis and breaks the conclusion violates the promise. In “$P$ only if $Q$,” $Q$ is a necessary condition, and the direction is $P\Rightarrow Q$. In “$P$ if $Q$,” $Q$ is sufficient, giving $Q\Rightarrow P$.

<a id="biconditionals"></a>
## Biconditionals — §2.4

Source: 003 - Ch2 4.en.srt, through 12:25. [Video][v003] · [Instructor’s notes][n4].

<a id="converse-bmw"></a>
### [00:42][t003a] — The two directions have different failure cases

The converse of $P\Rightarrow Q$ is $Q\Rightarrow P$. Put the columns side by side. The first is false when $P$ is true and $Q$ is false. The second is false in the opposite middle row. Swapping the arrow changes the promise. If I own a BMW 335xi, I own a car. Owning a car by itself gives no guarantee that I own that particular model.

### [04:43][t003b] — Build an equivalence with two implications

The double arrow combines both directions:
$$
P\Leftrightarrow Q\equiv (P\Rightarrow Q)\land(Q\Rightarrow P).
$$
“$P$ if $Q$” reads from $Q$ to $P$. “$P$ only if $Q$” reads from $P$ to $Q$. Together they make “$P$ if and only if $Q$.” The language of necessary and sufficient conditions describes the same two obligations.

| $P$ | $Q$ | $P\Rightarrow Q$ | $Q\Rightarrow P$ | $P\Leftrightarrow Q$ |
|---|---|---|---|---|
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |

The middle rows fail because one direction fails. The outside rows agree. A biconditional of two particular propositions can therefore be true when both are false. Section 2.6 asks a stronger question of compound forms: do they agree under every assignment?

### [10:02][t003c] — Decode “and conversely”

For real numbers, rewrite “if $xy=0$, then $x=0$ or $y=0$, and conversely” as
$$
xy=0\iff(x=0\lor y=0).
$$
The entire disjunction is one side. Replacing it by $x=0$ changes the statement. In that case $x=3,y=0$ would make the product zero while failing the proposed conclusion. Going from a zero factor to a zero product remains valid.

<a id="truth-tables"></a>
## Written bridge — §2.5

No local captions for this section. The [instructor’s truth-table notes][n5] build a table by listing every assignment and adding a column for each intermediate expression. With three independent letters there are $2^3=8$ rows. A column for a negation reverses its input column. A column for an implication has a unique false input pair, T–F. Keeping intermediate columns visible makes it possible to find which operation produced a wrong final entry.

<a id="equivalence"></a>
## Logical equivalence — §2.6

Source: 005 - Ch2 6.en.srt, through 24:52. [Video][v005] · [Instructor’s notes][n6].

<a id="same-failure"></a>
### [00:41][t005a] — Same truth table, same way to fail

Compound statements are logically equivalent when they give the same output for every assignment. Start with $P$ compared to itself, then compare $P\Rightarrow Q$ and $\neg P\lor Q$. For the row order TT, TF, FT, FF, both columns are T, F, T, T. The biconditional comparing the columns is true in all four rows.

The lecturer interprets the same comparison as a promise about passing a course. “If you get an A on the final, you will pass the course” is broken if you get the A and still fail. “You will not get an A on the final, or you will pass the course” is false only if both alternatives are false: you get the A and fail. Watching for the same failure case explains the table. Treating compound forms with equal outputs as interchangeable is part of Boolean algebra.

### [10:02][t005b] — Negation changes the connective

The two De Morgan laws are
$$
\neg(P\land Q)\equiv\neg P\lor\neg Q,
\qquad \neg(P\lor Q)\equiv\neg P\land\neg Q.
$$
For the first law, begin with $P\land Q$, true only in the TT row. Its negation has column F, T, T, T. Compute $\neg P$ and $\neg Q$ separately, then take their disjunction. This gives the same column because at least one input is false in exactly the last three rows. The second law reverses the roles of the connectives.

### [13:20][t005c] — Contrast the converse and the contrapositive

The contrapositive of $P\Rightarrow Q$ is $\neg Q\Rightarrow\neg P$. Both fail exactly when $P$ is true and $Q$ is false. If raining implies cloudy, then a clear sky rules out rain under that premise. A cloudy sky alone leaves both possibilities open. The lecturer also uses a campaign promise about an airport to make listeners notice which implication has actually been promised.

### [17:22][t005d] — Associativity and distributivity

To compare $P\land(Q\land R)$ with $(P\land Q)\land R$, work out $Q\land R$ and $P\land Q$, then finish each column. Both final columns are true only on TTT. Repeated disjunction is associative for the same structural reason: the final condition is that at least one of the three inputs is true.

For distributivity, compare $P\land(Q\lor R)$ with $(P\land Q)\lor(P\land R)$. In row order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF, the result on each side is T, T, T, F, F, F, F, F. The lecturer uses multiplication and addition as a starting analogy, then points out a difference: in Boolean logic the dual law also holds, with $\lor$ distributing over $\land$. The final test is equality for every input, regardless of how familiar the algebraic shape looks.

<a id="quantifiers"></a>
## Quantifiers, part I — §2.7

Source: 006 - Ch2 7a.en.srt, through 20:55. [Video][v006] · [Instructor’s notes][n7].

<a id="domain-first"></a>
### [01:20][t006a] — The domain can change the answer

An open sentence such as $x>5$ cannot be assigned a truth value until $x$ is supplied. Solving an equation means finding the values that make its open sentence true. Ask first what values are allowed. Compare $3x=7$ and $x^2+5x+6=0$. Neither has a solution in the positive natural numbers. With integer inputs, the second has the roots $-2,-3$, while the first still has none. With rational inputs, $7/3$ solves the first and both integer roots are still available for the second.

<a id="witness-set"></a>
### [06:01][t006b] — Existence asks for a nonempty solution set

If $P(x)$ is an open sentence on a set $X$, consider $S=\{x\in X:P(x)\}$. The statement $\exists x\in X,\ P(x)$ is true exactly when $S\ne\varnothing$. One witness is sufficient. There exists a rational solution to $3x=7$ because $x=7/3$ works. The integer-restricted statement is still a statement, but it is false.

### [10:03][t006c] — Universality asks for the whole domain

The statement $\forall x\in X,\ P(x)$ is true exactly when $S=X$. Every positive natural number has positive square. This claim fails over $\mathbb Z$ at $x=0$. The instructor also considers a real solution to $x^2=15$, the bound $|\sin y|\le 1$ for every real $y$, and a five-element subset of $\mathbb N$. In the last example the object bound by the quantifier is itself a set. Formally, it is an element of $\mathcal P(\mathbb N)$.

<a id="quantifier-and-or"></a>
### [14:44][t006d] — Flip the test when negating

If no input in $X$ makes $P$ true, then every input in $X$ makes $\neg P$ true. If $P$ fails to hold universally, then it fails somewhere in $X$. Thus
$$
\neg(\exists x\in X\,P(x))\equiv\forall x\in X\,\neg P(x),
\qquad
\neg(\forall x\in X\,P(x))\equiv\exists x\in X\,\neg P(x).
$$
For example, “no real number has negative square” is equivalent to saying that all real squares are nonnegative. Negating positive square for every natural number asks for a natural number with square at most zero.

At [18:42][t006e] the lecturer describes existence as an OR over the domain and universality as an AND over the domain. For $\exists x\in\mathbb N,\ 2x=6$, think of $2(1)=6$ or $2(2)=6$ or $2(3)=6$, and so on. The third term is enough. An AND of all instances would make a different demand. This is a semantic analogy for infinite domains.

<a id="paired"></a>
## Quantifiers, part II — §2.7

Source: 007 - Ch2 7b.en.srt, through 18:00. [Video][v007] · [Instructor’s notes][n7b] · [Annotated slides][n7bp].

### [00:40][t007a] — When two identical quantifiers can be grouped

Read the outer quantifier first and regard what remains as the statement about its chosen input. For $\exists x\in\mathbb N\ \exists y\in\mathbb N\ (x+y=5)$, the witness $(2,3)$ is enough. Equivalently, seek a single suitable pair in $\mathbb N^2$. Two universal quantifiers similarly ask for every pair in the product. For instance, all pairs from $\mathbb N^2$ have positive product. If the first coordinate ranges over $\mathbb Z$, then $(0,1)$ is a counterexample. Quantifiers of the same kind can exchange order along with their variables and domains.

<a id="dependent-witness"></a>
### [05:22][t007b] — A witness can depend on the input

With $\forall x\in A\ \exists y\in B$, the choice of $y$ comes after $x$. To test $\forall x\in\mathbb N\ \exists y\in\mathbb N\ (2y=x)$, choose $x=5$. The inner statement would require a natural number equal to $5/2$. This one input defeats the universal claim. Changing to $\forall x\in\mathbb Z\ \exists y\in\mathbb Q\ (2y=x)$ makes the claim true. For each given integer, $y=x/2$ gives a rational witness.

### [08:00][t007c] — A calculus pattern with a hidden variable

In an epsilon–delta condition we are given $\epsilon>0$ and choose $\delta>0$. The resulting inequality must hold for every real $x$ that meets the distance bound. The lecture corrects the bound to $|x|<\delta$. Reconstructing the quantifiers in their intended order gives
$$
\forall \epsilon>0\ \exists \delta>0\ \forall x\in\mathbb R:
\quad |x|<\delta \Rightarrow x^2<\epsilon.
$$
The lecturer introduces the logical architecture and leaves the full calculation for later. **Editorial clarification.** The printed slide omits the absolute value, and one captioned restatement labels the $\delta$ quantifier as universal. The initial reading and the spoken correction give the form above.

### [10:40][t007d] — One fixed witness for every input

For $\exists x\in\mathbb N\ \forall y\in\mathbb N\ (xy>1)$, $x=2$ works because $y\ge1$. The same $x$ must work throughout. Contrast this with searching for a fresh witness after each input. What about $\exists x\in\mathbb Q\ \forall y\in\mathbb Q\ (xy<y)$? The lecturer tests signs and explains that a choice cannot work only for selected values of $y$. The statement is false. **Editorial shortcut.** The allowed input $y=0$ defeats every proposed $x$ immediately, since $x\cdot0=0$.

<a id="quantifier-geometry"></a>
### [14:40][t007e] — Hit every vertical line, or contain one entire line?

The first handwritten sketch is a strip stretching from left to right. The condition
$$
\forall x\in\mathbb R\ \exists y\in\mathbb R\ ((x,y)\in A)
$$
asks whether every vertical line meets $A$ at least once. The height may vary from line to line. A sharp turn that leaves some horizontal coordinate uncovered makes the condition fail.

The second sketch highlights a roughly vertical strip. The condition
$$
\exists x\in\mathbb R\ \forall y\in\mathbb R\ ((x,y)\in A)
$$
asks whether there is a single vertical line contained entirely in $A$. A nearby line that leaves the strip at one height is a failed candidate. Comparing the pictures makes the dependency visible. They represent different tests even though they use the same predicate.

<a id="implications"></a>
## Implications with open sentences — §2.8

Source: 008 - Ch2 8.en.srt, through 10:30. [Video][v008] · [Instructor’s notes][n8].

<a id="hidden-forall"></a>
### [00:09][t008a] — Find the implicit universal quantifier

Consider “If an integer is divisible by six, then it is even.” Let $P(x)$ say that $6$ divides $x$ and $Q(x)$ say that $x$ is even. The two predicates are open sentences, and so is their implication. Conventional mathematical reading supplies the universal quantifier:
$$
\forall x\in\mathbb Z\ [P(x)\Rightarrow Q(x)].
$$
Think of one implication for each integer, with all the instances joined by AND. For an integer that is not divisible by six, the hypothesis is false and the conditional is true. Whether $-5$ happens to be odd or $-4$ happens to be even has no effect on that reasoning. At $6$, the hypothesis holds, so we really have to check that $6$ is even.

### [06:43][t008b] — Focus the proof on the cases covered by the hypothesis

The quantifier ranges over all integers, yet only multiples of six can violate this particular implication. This is why a proof can begin with an arbitrary multiple of six. In “a differentiable real function is continuous,” the convention similarly covers all functions in the stated universe and puts differentiability in the hypothesis. For the algebraic example, the reader supplies $\forall x\in\mathbb R$ in
$$
x^2=x\Rightarrow (x=0\lor x=1).
$$
Inputs that do not solve the equation are harmless. For those that do, $x(x-1)=0$ yields the two possibilities.

<a id="translating"></a>
## Translating mathematical English — §2.9

Source: 009 - Ch2 9.en.srt, through 16:15. [Video][v009] · [Instructor’s notes][n9].

<a id="decode-theorem"></a>
### [00:10][t009a] — Read the architecture before tackling the mathematics

Reading formal mathematics requires moving in both directions between ordinary language and notation. The Mean Value Theorem gives a useful decoding example. Suppose $a<b$. Even if the technical terms were replaced with nonsense words, the grammar would still reveal a condition on a function, two properties joined by AND, and a conclusion that asserts the existence of a number.

Let $C(f)$ mean continuous on $[a,b]$ and $D(f)$ mean differentiable on $(a,b)$. The theorem, in the lecture’s setting, takes the form
$$
\forall f:\mathbb R\to\mathbb R,\quad
(C(f)\land D(f))\Rightarrow
\exists c\in(a,b)\ \left[f'(c)=\frac{f(b)-f(a)}{b-a}\right].
$$
The number $c$ may depend on the function and interval. The structure also tells you what a proof would need to do: begin with a function meeting both conditions and establish such a $c$.

### [06:01][t009b] — Translate the conditions and the witnesses separately

Examples such as $6=3+3$ and $8=3+5$ illustrate the Goldbach claim discussed in the lecture. The hypothesis on $x$ is that it is an even integer greater than $2$. The conclusion asks for two primes whose sum equals $x$. If $\mathcal P$ denotes the set of primes, one convenient translation is
$$
\forall x\in\mathbb Z\ \bigl[(x>2\land x\text{ is even})\Rightarrow
\exists p,q\in\mathcal P\ (x=p+q)\bigr].
$$
The example pairs establish individual cases only. The same prime can be used twice.

### [10:00][t009c] — Make an unbound witness explicit

For “if $x$ is prime, then $\sqrt{x}$ is not rational,” one may name $Q(x)$ as “$\sqrt{x}$ is rational” and write $P(x)\Rightarrow\neg Q(x)$, with the appropriate universal scope. A more explicit formulation avoids talking about a root as an object when the hypothesis is not met:
$$
\forall x\in\mathbb Z\ \bigl[x\text{ is prime}\Rightarrow
\neg\exists y\in\mathbb Q\ (y^2=x)\bigr].
$$
Equivalently, the conclusion says that every rational $y$ fails the equation. The alternative form shows which statement about the witness is being denied.

### [14:40][t009d] — Recognize an implication hidden in a phrase

In the textbook example “Everything is funny as long as it is happening to someone else,” define conditions $S(x)$ for happening to someone, $M(x)$ for happening to me, and $F(x)$ for being funny. One reading is $\forall x\,[(S(x)\land\neg M(x))\Rightarrow F(x)]$. “As long as” supplies the condition. The conclusion says what follows when that condition is met, without determining what happens in the other cases.

<a id="negation-1"></a>
## Negations, part I — §2.10

Source: 010 - Ch2 10a.en.srt, through 10:39. [Video][v010] · [Instructor’s notes][n10].

### [00:45][t010a] — Negate the proposition and then read it back

“$x$ and $y$ are even” is an open sentence with two variables. Write it as $P(x)\land Q(y)$. The negation $\neg(P(x)\land Q(y))$ is equivalent to $\neg P(x)\lor\neg Q(y)$. The lecturer verifies this by building the two sides from the intermediate truth-table columns, then translates back: $x$ is not even, or $y$ is not even. Thus at least one must fail evenness. Over the integers this means at least one is odd. It permits both to be odd.

<a id="negation-witness"></a>
### [05:23][t010b] — A negation need not be true

Write “the square of each real number is nonnegative” as $\forall x\in\mathbb R\ (x^2\ge0)$. Its negation is $\exists x\in\mathbb R\ (x^2<0)$. We are not claiming that every square is negative. We are asking for one counterexample. The negation is false, and that is consistent with the original statement being true.

For “there is an integer $y$ such that $y^2=20$,” negation gives $\forall y\in\mathbb Z\ (y^2\ne20)$. Here the original is false and the negation is true. In English, “no integer has square 20” says the same thing. The lecture uses both examples to revisit the AND and OR interpretation of the quantifiers.

<a id="negation-2"></a>
## Negations, part II — §2.10

Source: 011 - Ch2 10b.en.srt, through 17:06. [Video][v011] · [Instructor’s notes][n10].

### [00:09][t011a] — Read the assertion before negating it

The claim $\forall x\in\mathbb R\ \exists y\in\mathbb R\ (y^3=x)$ says that each real input $x$ has a cube root. The graph of the cube function covers every real output, so the claim is true. To deny it, first find a real $x$ for which the inner statement is false. Then deny existence for that fixed $x$. This gives
$$
\exists x\in\mathbb R\ \forall y\in\mathbb R\ (y^3\ne x).
$$
A short English reading is “there is a real number with no real cube root.” The two quantifiers change kind while staying in their original order.

<a id="broken-promise"></a>
### [06:42][t011b] — To refute a promise, meet the hypothesis and break the conclusion

The formula $\neg(P\Rightarrow Q)\equiv P\land\neg Q$ follows either from the single false row or by applying De Morgan to $\neg P\lor Q$. In the South Dakota example, denying “if I own a car, I am from South Dakota” says that I own a car and am not from South Dakota. This does not create another promise. For the version that claims this about all people, one person who owns a car and is not from South Dakota refutes it. The outer universal has become existential.

<a id="negation-fixed-domains"></a>
### [11:21][t011c] — Make each quantifier visible and keep all domains fixed

Consider the calculus-style condition
$$
\forall \epsilon\in\mathbb R_{>0}\ \exists M\in\mathbb Z_{>0}\ \forall x\in\mathbb R
\quad (x>M\Rightarrow |f(x)-b|<\epsilon).
$$
Here $f$ and $b$ are given. The quantifier on $x$ is implicit in the informal reading. First write it down. Then push the negation inward, exchanging quantifier types and negating the final implication. The result is
$$
\exists \epsilon\in\mathbb R_{>0}\ \forall M\in\mathbb Z_{>0}\ \exists x\in\mathbb R
\quad (x>M\land |f(x)-b|\ge\epsilon).
$$
There is one positive tolerance at which every proposed threshold fails. For each such threshold there may be a different offending $x$. The domain restrictions still select positive $\epsilon$ and positive integral $M$. A restriction on a quantifier specifies the inputs under discussion. Negating the claim does not exchange them for inputs outside its domain. **Editorial clarification.** Some captions lose the absolute value or render the final bound as strictly greater. The written notes and the negation of the strict inequality give the non-strict bound shown above.

<a id="deduction"></a>
## Written bridge — §§2.11–2.12

There are no local captions for §2.11. The [instructor’s deduction notes][n11] give three patterns. From $P$ together with $P\Rightarrow Q$, deduce $Q$ (modus ponens). From $\neg Q$ together with $P\Rightarrow Q$, deduce $\neg P$ using the contrapositive. From $P\lor Q$ together with $\neg P$, deduce $Q$ by eliminating an alternative. The closing note in Hammack’s §2.12 treats formal logic as a way to make reasoning precise in the proofs that follow. These written points have no lecture timestamps in this collection.

**Additional written source.** The instructor’s [February 8, 2022 worksheet][homework] switches between reading quantified formulas, identifying quantifiers in English, and translating then negating a calculus statement. This documents practice in a later offering and does not establish how the Fall 2020 classes were organized.

[course]: https://jeremy9959.net/2020-Fall-2710W-Math/
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RAhHc0z0v1MWpeXwQhGDQ9y
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.1.md
[n2]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.2.md
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.3.md
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.4.md
[n5]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.5.md
[n6]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.6.md
[n7]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.7.md
[n8]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.8.md
[n9]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.9.md
[n10]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.10.md
[n11]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.11.md
[n7b]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.7b.md
[n7bp]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter2/Ch2.7b.given.pdf#page=8
[homework]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/homework/20220208.md
[v001]: https://www.youtube.com/watch?v=6Xhbou3uKFo
[t001a]: https://www.youtube.com/watch?v=6Xhbou3uKFo&t=10s
[t001b]: https://www.youtube.com/watch?v=6Xhbou3uKFo&t=241s
[t001c]: https://www.youtube.com/watch?v=6Xhbou3uKFo&t=481s
[v003]: https://www.youtube.com/watch?v=NGk5IUCC2FY
[t003a]: https://www.youtube.com/watch?v=NGk5IUCC2FY&t=42s
[t003b]: https://www.youtube.com/watch?v=NGk5IUCC2FY&t=283s
[t003c]: https://www.youtube.com/watch?v=NGk5IUCC2FY&t=602s
[v005]: https://www.youtube.com/watch?v=Vu0h3y1y4Ys
[t005a]: https://www.youtube.com/watch?v=Vu0h3y1y4Ys&t=41s
[t005b]: https://www.youtube.com/watch?v=Vu0h3y1y4Ys&t=602s
[t005c]: https://www.youtube.com/watch?v=Vu0h3y1y4Ys&t=800s
[t005d]: https://www.youtube.com/watch?v=Vu0h3y1y4Ys&t=1042s
[v006]: https://www.youtube.com/watch?v=yva_X9aUnNA
[t006a]: https://www.youtube.com/watch?v=yva_X9aUnNA&t=80s
[t006b]: https://www.youtube.com/watch?v=yva_X9aUnNA&t=361s
[t006c]: https://www.youtube.com/watch?v=yva_X9aUnNA&t=603s
[t006d]: https://www.youtube.com/watch?v=yva_X9aUnNA&t=884s
[t006e]: https://www.youtube.com/watch?v=yva_X9aUnNA&t=1122s
[v007]: https://www.youtube.com/watch?v=g29HVZlBZYI
[t007a]: https://www.youtube.com/watch?v=g29HVZlBZYI&t=40s
[t007b]: https://www.youtube.com/watch?v=g29HVZlBZYI&t=322s
[t007c]: https://www.youtube.com/watch?v=g29HVZlBZYI&t=480s
[t007d]: https://www.youtube.com/watch?v=g29HVZlBZYI&t=640s
[t007e]: https://www.youtube.com/watch?v=g29HVZlBZYI&t=880s
[v008]: https://www.youtube.com/watch?v=UtqIX5BES10
[t008a]: https://www.youtube.com/watch?v=UtqIX5BES10&t=9s
[t008b]: https://www.youtube.com/watch?v=UtqIX5BES10&t=403s
[v009]: https://www.youtube.com/watch?v=eJp0l4dtsgA
[t009a]: https://www.youtube.com/watch?v=eJp0l4dtsgA&t=10s
[t009b]: https://www.youtube.com/watch?v=eJp0l4dtsgA&t=361s
[t009c]: https://www.youtube.com/watch?v=eJp0l4dtsgA&t=600s
[t009d]: https://www.youtube.com/watch?v=eJp0l4dtsgA&t=880s
[v010]: https://www.youtube.com/watch?v=OCR1bS1TQt0
[t010a]: https://www.youtube.com/watch?v=OCR1bS1TQt0&t=45s
[t010b]: https://www.youtube.com/watch?v=OCR1bS1TQt0&t=323s
[v011]: https://www.youtube.com/watch?v=xAKFRIbP2_Y
[t011a]: https://www.youtube.com/watch?v=xAKFRIbP2_Y&t=9s
[t011b]: https://www.youtube.com/watch?v=xAKFRIbP2_Y&t=402s
[t011c]: https://www.youtube.com/watch?v=xAKFRIbP2_Y&t=681s
