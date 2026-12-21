# Proof by Contradiction — Jeremy Teitelbaum’s lectures for Chapter 6 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 6.  
**Sources** — Three distinct English caption tracks, instructor’s notes and the textbook. Times refer to the local captions and mark approximate starts of topics. The audio was not independently checked. Caption file names are given as downloaded. The local recording labeled **Ch6 1b** is the logic recap. The Euclid recording is labeled **Ch6 1c** and matches the Euclid entry in the course catalog. The catalog does not identify a separate video link for the recap, so it is linked by its local captions. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](6.pdf).

## Contents

1. [Irrationality of the square root of two (§6.1)](#irrationality)
2. [The logical structure of a conditional proof by contradiction (§6.2)](#conditional)
3. [Euclid’s proof of infinitely many primes (§6.1)](#euclid)
4. [Written extensions on combining and choosing methods (§§6.2–6.4)](#extensions)

<a id="irrationality"></a>
## Ch6 1a — Two proofs that the square root of two is irrational (§6.1)

**Recording** — [Video][v61] · [Instructor’s notes][n61] · [Local captions](<../../субтитры/Глава 6/001 - Ch6 1a.en.srt>) through 15:53.

### [00:05][t61a] — What would make a temporary assumption impossible?

Suppose a statement is false and follow the consequences. If those consequences include an impossibility, the temporary assumption cannot hold. Teitelbaum uses the example of supposing his dog is an elephant. Elephants have trunks, so the assumption gives the dog a trunk. The speaker also knows that his dog has no trunk. Those two conclusions cannot both hold, so the assumption fails. The two sides of the contradiction should be explicit.

### [03:00][t61b] — Translate irrationality into an integer equation

Suppose $\sqrt2=a/b$ for positive integers $a,b$ with $b\ne0$. Squaring and clearing the denominator gives $a^2=2b^2$. The equation by itself admits $(0,0)$. A rational representation would give a solution with a nonzero denominator, which is the case the proof must rule out.

The needed lemma says that if an integer’s square is even, then the integer is even. To prove it, suppose $a$ is odd, so $a=2k+1$. Then
$$
a^2=4k^2+4k+1=2(2k^2+2k)+1,
$$
so $a^2$ is odd. This smaller proof uses the contrapositive inside a larger proof by contradiction.

### [06:52][t61c] — First route: remove common factors of two

Choose a representation of $\sqrt2$ in which at least one of $a,b$ is odd. If both were even, divide out a common factor of $2$. Positive integer numerators cannot keep decreasing indefinitely, so this procedure eventually yields the stated normalization.

From $a^2=2b^2$, the lemma gives $a=2m$ for some integer $m$. Substituting gives $4m^2=2b^2$, hence $b^2=2m^2$. The lemma now gives $b$ even. But $a$ is even and the normalization requires at least one odd entry, so $b$ is odd as well. This is the contradiction.

### [10:47][t61d] — Second route: choose a smallest numerator and descend

If there is any positive solution, take $(a_0,b_0)$ with the least possible positive numerator $a_0$. This uses the fact that a nonempty subset of positive integers has a least element. The same parity argument makes both $a_0$ and $b_0$ even. Write $a_0=2m$, $b_0=2n$. Then $m^2=2n^2$, with $m,n$ positive and $m<a_0$. This contradicts the choice of $a_0$. The algebra is shared with the first proof. The final impossibility in this version is a smaller solution than the supposed least one.

<a id="conditional"></a>
## Ch6 1b — A contradiction inside the logic of an implication (§6.2)

**Recording** — [Local captions](<../../субтитры/Глава 6/002 - Ch6 1b.en.srt>) through 05:57 · [Instructor’s notes on logical structure][n61].

### 00:00 — Name the impossible conclusion

For any statement $C$, the compound statement $C\land\neg C$ is false. “It is sunny and it is not sunny,” understood for the same place and time, illustrates the form. A proof by contradiction aims for incompatible assertions of this kind, which may at first look unrelated to the original claim.

### 01:00 — Assume exactly the failure case of the implication

To prove $P\Rightarrow Q$, work under $P\land\neg Q$. Show that this situation leads to $C\land\neg C$. Since the reasoning is valid and its conclusion is impossible, $P\land\neg Q$ must be false. Consequently whenever $P$ holds, $Q$ holds.

Recast the irrationality argument in this form. For $a,b\in\mathbb Z$ take $P$ to be $a^2-2b^2=0$ and $Q$ to be $a=b=0$. The negation of $Q$ says the pair is not $(0,0)$, so under $P$ it has $b\ne0$. A nonzero integer pair would give a rational expression for the positive square root via $|a/b|$. The previous normalization produces an even and odd denominator at once. Thus a nonzero solution is impossible.

### 04:45 — Choose contradiction when it exposes the mathematical reason

Teitelbaum recommends looking for a direct or contrapositive proof when either makes the argument clearer. Contradiction is logically valid. Its additional assumption can make the reason for the final impossibility harder to find or to explain, so each assumption should do visible work.

<a id="euclid"></a>
## Ch6 1c — Euclid’s proof of infinitely many primes (§6.1)

**Recording** — [Euclid video entry][v63] · [Instructor’s notes][n63] · [Local captions](<../../субтитры/Глава 6/003 - Ch6 1c.en.srt>) through 05:50.

### [00:55][t63a] — Make a number from the alleged complete list

The needed fact is that every integer greater than $1$ has a prime divisor. Suppose the primes are finite and list them as $p_1,\ldots,p_k$. Let $N=p_1\cdots p_k$. Now form $N+1$, which has a prime divisor $p$. Write $N+1=pA$ for some positive integer $A$. The proof requires a prime divisor of $N+1$ and makes no claim that $N+1$ itself is prime.

### [03:00][t63b] — Subtract to see what the list assumption forces

If the list is complete, $p$ must occur among its entries, so $p$ divides $N$. Write $N=pB$. Subtraction gives
$$
1=(N+1)-N=p(A-B).
$$
Therefore $p$ divides $1$. A positive divisor of $1$ equals $1$, in conflict with $p>1$. The assumption that the list is complete fails. The construction works for any purported finite list of all primes.

<a id="extensions"></a>
## Written extensions — Conditional examples and combinations of methods

### §6.2 — One extra example from Hammack

To show that for integers $a\ge2$ and $b$, at least one of $a\nmid b$ or $a\nmid(b+1)$ holds, assume failure of the conclusion. Then $a$ divides both $b$ and $b+1$, so $a$ divides their difference $1$, contrary to $a\ge2$. The negation of the disjunction is what licenses both divisibility claims.

### §6.3 — Use a smaller proof inside a larger one

The book shows that any nonzero rational $r$ is a product of two irrational numbers. Begin directly by exhibiting $r=\sqrt2\,(r/\sqrt2)$. The remaining obligation is to show that $r/\sqrt2$ is irrational. If it were rational, it would be nonzero and then $\sqrt2=r/(r/\sqrt2)$ would be rational, conflicting with §6.1. The contradiction discharges the local obligation, and the original direct construction is complete.

### §6.4 — Check whether the assumed hypothesis does any work

Hammack compares two arguments for “if $a^2-2a+7$ is even, then the integer $a$ is odd.” Assuming $a$ even, write $a=2c$ to get $a^2-2a+7=2(2c^2-2c+3)+1$. Thus even $a$ forces the expression to be odd. This already proves the contrapositive. Adding the assumption that the expression is even would also yield a contradiction, but the useful mathematical step can be written on its own.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RCv8fYNoUW_2KAHlM0yarvt
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n61]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter6/Ch6.1.md
[n63]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter6/Ch6.1b.md
[v61]: https://www.youtube.com/watch?v=hu2mVcUeRPs
[v63]: https://www.youtube.com/watch?v=wFPbUlkzMr4
[t61a]: https://www.youtube.com/watch?v=hu2mVcUeRPs&t=5s
[t61b]: https://www.youtube.com/watch?v=hu2mVcUeRPs&t=180s
[t61c]: https://www.youtube.com/watch?v=hu2mVcUeRPs&t=412s
[t61d]: https://www.youtube.com/watch?v=hu2mVcUeRPs&t=647s
[t63a]: https://www.youtube.com/watch?v=wFPbUlkzMr4&t=55s
[t63b]: https://www.youtube.com/watch?v=wFPbUlkzMr4&t=180s
