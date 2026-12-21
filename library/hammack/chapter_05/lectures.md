# Contrapositive Proof — Jeremy Teitelbaum’s lectures for Chapter 5 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 5.  
**Sources** — Two distinct English caption tracks for §5.2, instructor’s notes and the textbook. Times refer to the local captions and mark approximate starts of topics. The audio was not independently checked. The chapters were taught partly out of book order. The §5.1 video appears in the catalog, with no caption track in the local set. §§5.1 and 5.3 are covered by labeled written bridges. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](5.pdf).

## Contents

1. [Written bridge on contrapositive proof (§5.1)](#contrapositive)
2. [Congruence as divisibility and equal remainders (§5.2)](#congruences)
3. [Arithmetic of congruences and divisibility rules (§5.2)](#arithmetic)
4. [Textbook bridge on mathematical writing (§5.3)](#writing)

<a id="contrapositive"></a>
## Written bridge — Contrapositive proof (§5.1)

**Sources** — [Instructor’s notes][n51] · [Video entry][v51] · [Hammack §5.1](5.pdf). This section is based on the written materials.

The implication $P\Rightarrow Q$ is equivalent to $\neg Q\Rightarrow\neg P$. Both are false in the same situation, when $P$ holds and $Q$ fails. To prove the second implication directly, assume $\neg Q$ and show $\neg P$. Keep the standing assumptions, such as a restriction to integers, in force.

The instructor’s example asks us to prove that if $x^2-4x+3$ is even for an integer $x$, then $x$ is odd. Start with $x$ even, so $x=2m$ for some integer $m$. Then
$$
x^2-4x+3=4m^2-8m+3=2(2m^2-4m+1)+1.
$$
This is odd. The formula above corrects an algebraic slip in the instructor’s written intermediate line. The same argument extends to $B=x^2-ax+b$ when $a$ is even and $b$ is odd. If $a=2u$, $b=2v+1$ and $x=2m$, then $B=2(2m^2-2um+v)+1$.

The notes also use a calculus example. Let $f$ be continuous on $[a,b]$ and differentiable on $(a,b)$. If $f$ is not constant, choose $u<v$ with $f(u)\ne f(v)$. The mean value theorem produces a point $c\in(u,v)$ where
$$
f'(c)=\frac{f(v)-f(u)}{v-u}\ne0.
$$
This proves that if $f'=0$ throughout $(a,b)$, then $f$ is constant on $[a,b]$. The open interval in the derivative hypothesis suffices for the proof. Notice how negating the universal condition yields the task of producing one witness.

<a id="congruences"></a>
## Ch5 2a — Congruence as divisibility and equal remainders (§5.2)

**Recording** — [Video][v52a] · [Instructor’s notes][n52a] · [Local captions](<../../субтитры/Глава 5/002 - Ch5 2a.en.srt>) through 14:35.

### [00:40][t52a1] — Read congruence by testing a difference

Fix a positive integer $n$. For integers $a,b$,
$$
a\equiv b\pmod n\quad\Longleftrightarrow\quad n\mid(a-b).
$$
To use the definition, look for an integer $k$ for which $a-b=kn$. For instance, $11-3=8$ is not a multiple of $7$, whereas $11-4=7$ is. Thus $11\not\equiv3\pmod7$ and $11\equiv4\pmod7$.

### [03:00][t52a2] — The same remainder on a clock and on a line

Dividing $13$ by $7$ gives remainder $6$, since $13=7+6$. The numbers $20,27,34,\ldots$ also have remainder $6$. Moving the other way gives $6,-1,-8,\ldots$. On a number line the representatives are spaced by $7$. On a clock with seven positions they arrive at the same mark. Each trip around the clock adds or subtracts one modulus. The clock with two positions gives the familiar special case
$$
a\equiv0\pmod2\quad\text{for even }a,\qquad
a\equiv1\pmod2\quad\text{for odd }a.
$$
Writing an odd integer as $2k+1$ makes its difference from $1$ visible as a multiple of $2$.

### [07:30][t52a3] — Three properties follow from the same definition

Every integer is congruent to itself, because $a-a=0$. If $a-b=kn$, then $b-a=(-k)n$, giving symmetry. If $a-b=kn$ and $b-c=\ell n$, their sum is $a-c=(k+\ell)n$, giving transitivity. For a numerical check, $7\equiv2\pmod5$ and $2\equiv137\pmod5$, so $7\equiv137\pmod5$. The middle integer need not be positive or the least representative for the argument to work.

### [10:30][t52a4] — Describe all the integers in one class

For any integer $a$,
$$
\{x\in\mathbb Z:x\equiv a\pmod n\}
=\{a+kn:k\in\mathbb Z\}.
$$
With $a=3$ and $n=5$, this gives $\ldots,-7,-2,3,8,13,\ldots$. Allowing negative $k$ is essential. To link this representation to division, write $x=qn+r$ with $0\le r<n$. Then $x\equiv r\pmod n$. Two integers with the same remainder have difference divisible by $n$. Conversely, if their difference is divisible by $n$, the difference of the remainders is also a multiple of $n$ strictly between $-n$ and $n$, so it is zero.

<a id="arithmetic"></a>
## Ch5 2b — Congruence arithmetic and casting out nines (§5.2)

**Recording** — [Video][v52b] · [Instructor’s notes][n52b] · [Local captions](<../../субтитры/Глава 5/003 - Ch5 2b.en.srt>) through 15:12. Teitelbaum presents this as an extension of the textbook treatment.

### [00:40][t52b1] — Add congruences or multiply by a fixed integer

The sum of two multiples of $n$ is another multiple of $n$, since $kn+\ell n=(k+\ell)n$. If $a\equiv b\pmod n$ and $c\equiv d\pmod n$, then
$$
(a+c)-(b+d)=(a-b)+(c-d).
$$
Both terms on the right are multiples of $n$, so $a+c\equiv b+d\pmod n$. If $a\equiv b\pmod n$, then $ac-bc=c(a-b)$ gives $ac\equiv bc\pmod n$ for every integer $c$. The argument in each case acts on the difference of the two proposed sides.

**Editorial connection to Hammack.** Multiplication in the reverse direction needs its own justification. For example, $2\cdot1\equiv2\cdot4\pmod6$ but $1\not\equiv4\pmod6$. The chapter uses a contrapositive involving multiplication in §5.2.

### [06:00][t52b2] — Raise both sides to a positive integer power

The difference of squares and the difference of cubes suggest the common factor in
$$
x^r-y^r=(x-y)\bigl(x^{r-1}+x^{r-2}y+\cdots+y^{r-1}\bigr).
$$
Multiply out the two parts to see the cancellation of the intermediate terms. For $r=1$ the parenthesis is $1$. For integers $a,b$ the factor in parentheses is an integer. It follows that if $n\mid(a-b)$, then $n\mid(a^r-b^r)$, or $a^r\equiv b^r\pmod n$.

### [09:00][t52b3] — Explain why a digit test works

Since $10\equiv1\pmod9$, powers of $10$ can be replaced by $1$ when computing a remainder modulo $9$. The place values in $387$ give
$$
387=3\cdot10^2+8\cdot10+7\equiv3+8+7=18\equiv0\pmod9.
$$
The rule yields the remainder class as well as deciding divisibility. For $345$ the digit sum is $12$, so $345\equiv3\pmod9$. The speaker uses the concrete numerals to motivate the rule and notes that a full development can account for an arbitrary number of digits. In general, a finite decimal expansion $\sum_{i=0}^m d_i10^i$ is congruent to $\sum_{i=0}^m d_i$ modulo $9$ by repeated addition of congruences.

### [14:00][t52b4] — Change the modulus and predict what changes

Here the useful relation is $10\equiv-1\pmod{11}$. The powers of $10$ alternate between $1$ and $-1$ modulo $11$, beginning with $1$ for the units digit. Thus $345\equiv5-4+3=4\pmod{11}$. The lecture poses the general divisibility rule as a question to work out from the same place-value argument.

<a id="writing"></a>
## Textbook bridge — Mathematical writing (§5.3)

A proof is prose containing mathematical expressions. Begin sentences with words and punctuate them even when a formula ends the sentence. Keep two adjacent expressions distinct with words. Use symbols within mathematical statements and use ordinary words to connect those statements. Introduce each variable with its domain and role, including witnesses supplied by a definition. For example, write “Since $a$ divides $b$, there is an integer $c$ with $b=ac$.” Make each reference unambiguous. Hammack also recommends active voice and often uses “we” to guide the reader.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RBqYJULos-cEnWIFVspvpyg
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n51]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter5/Ch5.1.md
[n52a]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter5/Ch5.2a.md
[n52b]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter5/Ch5.2b.md
[v51]: https://www.youtube.com/watch?v=aK6U7nUi71c
[v52a]: https://www.youtube.com/watch?v=Nkxbv77cr64
[v52b]: https://www.youtube.com/watch?v=ZWUAtZCT1h4
[t52a1]: https://www.youtube.com/watch?v=Nkxbv77cr64&t=40s
[t52a2]: https://www.youtube.com/watch?v=Nkxbv77cr64&t=180s
[t52a3]: https://www.youtube.com/watch?v=Nkxbv77cr64&t=450s
[t52a4]: https://www.youtube.com/watch?v=Nkxbv77cr64&t=630s
[t52b1]: https://www.youtube.com/watch?v=ZWUAtZCT1h4&t=40s
[t52b2]: https://www.youtube.com/watch?v=ZWUAtZCT1h4&t=360s
[t52b3]: https://www.youtube.com/watch?v=ZWUAtZCT1h4&t=540s
[t52b4]: https://www.youtube.com/watch?v=ZWUAtZCT1h4&t=840s
