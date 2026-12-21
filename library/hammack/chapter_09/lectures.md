# Disproof — Jeremy Teitelbaum’s lectures for Chapter 9 of *Book of Proof*

**Course** — UConn MATH 2710W, Transition to Higher Mathematics, Fall 2020.  
**Textbook** — Richard Hammack, *Book of Proof*, third edition, Chapter 9.  
**Sources** — 3 distinct local English caption tracks, instructor’s notes and the textbook. This edited study text follows the recorded explanations. Times mark approximate starts of topics. Audio was not checked separately. The local sample set has positions 001, 003 and 004. The URL of the product counterexample in position 003 could not be matched reliably by topic, so its local caption track is linked directly. [Chapter playlist][playlist] · [Lecture catalog][catalog] · [Textbook chapter](9.pdf).

## Contents

1. [Conjectures, evidence and disproof (§9.1)](#part-1)
2. [A hidden empty-set case in a product claim (§9.1)](#part-3)
3. [Disproving an existential claim directly and by contradiction (§§9.2–9.3)](#part-4)

<a id="part-1"></a>
## Conjectures, evidence and disproof — §9.1

**Recording** — 001 - Ch9 1a, through 15:08. [Local captions](<../../субтитры/Глава 9/001 - Ch9 1a.en.srt>) · [Instructor’s notes][n1] · [Catalog video][v1].

### [00:00][t1-0] — Give an unproved assertion the right status

A conjecture can emerge from calculation or patterns. If it is proved it becomes a theorem. If it fails, look at the failure to see whether a revised claim can survive. Teitelbaum discusses Goldbach and twin primes to illustrate the gap between evidence and proof. Evidence about finitely many inputs does not settle a statement over an infinite domain.

### [05:00][t1-300] — Pythagorean triples and a change of exponent

Diophantus’s discussion of integer right triangles leads to $a=u^2-v^2$, $b=2uv$, $c=u^2+v^2$ with $u>v>0$. For $(u,v)=(3,2)$ this gives $(5,12,13)$. Squaring and expanding gives $a^2+b^2=c^2$. The lecturer then changes the exponent and asks whether positive integers could solve $a^n+b^n=c^n$ for $n\ge3$.

### [10:00][t1-600] — The theorem rules out a witness

Fermat’s marginal claim took centuries to establish. The point for this chapter is the form of the result: the positive-integer solutions disappear for the higher exponents, and repeated failed searches do not establish nonexistence. The account closes with Wiles’s proof and the repair of a gap with Richard Taylor, illustrating the role of checking even an announced proof.

<a id="part-3"></a>
## A hidden empty-set case in a product claim — §9.1

**Recording** — 003 - Ch9 1c, through 05:33. [Local captions](<../../субтитры/Глава 9/003 - Ch9 1c.en.srt>) · [Instructor’s notes][n3].

### 00:00 — Test the step that requires a witness

Consider “If $A\times C=B\times C$, then $A=B$.” The tempting argument chooses $a\in A$ and some $c\in C$. Equality would give $(a,c)\in B\times C$, forcing $a\in B$. Reversing the argument would yield the other inclusion. But choosing $c$ assumes that $C$ is nonempty.

### 03:00 — Keep the hypothesis, break the conclusion

Take $A=\{1\}$, $B=\mathbb R$ and $C=\varnothing$. Both products are empty, even though $A\ne B$. This is a counterexample because the hypothesis holds and the conclusion fails. It also suggests the precise repair: with $C\ne\varnothing$ the attempted proof works. Teitelbaum encourages checking analogous boundary cases such as zero or negative values when the proof seems to require an unstated restriction. The catalog does not separately identify the video for this filename.

<a id="part-4"></a>
## Disproving an existential claim directly and by contradiction — §§9.2–9.3

**Recording** — 004 - Ch9 2 3, through 10:40. [Local captions](<../../субтитры/Глава 9/004 - Ch9 2 3.en.srt>) · [Instructor’s notes][n4] · [Catalog video][v4].

### [00:00][t4-0] — Negate the quantifier before choosing the method

To disprove a universal claim, supply a counterexample. To disprove an existential claim, show that every candidate fails. For a Pythagorean triple, the claim that all three entries may be odd is false. If $a$ or $b$ is even, it already supplies an even entry. If both are odd, $a^2+b^2=c^2$ is even and the parity lemma implies $c$ even. Thus every such triple has an even entry.

### [06:00][t4-360] — Let the assumed inequalities contradict one another

Suppose there were a real $x$ with $x^4<x<x^2$. The first inequality implies $x>0$. Divide the second by $x$ to get $1<x$. Divide the first by $x$ to get $x^3<1$. Since $x^3-1=(x-1)(x^2+x+1)$ and the second factor is positive for $x>0$, this implies $x<1$. These bounds cannot both hold. Establishing positivity first is essential, since it licenses division without reversing an inequality.

**Attribution** — Edited study material based on Richard Hammack’s textbook, Jeremy Teitelbaum’s captioned lectures and his [course notes][repo]. The source repository labels its materials [CC BY-SA 4.0][license]. The ownership and licensing of the video caption tracks were not independently verified.

[playlist]: https://www.youtube.com/playlist?list=PLHmPFY5Rz0RCVkEoDbXTW_2qttHm4n2zE
[catalog]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/notes-directory.md
[repo]: https://github.com/jeremy9959/2020-Fall-2710W-Math
[license]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/LICENSE
[n1]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter9/Ch9.1a.md
[v1]: https://www.youtube.com/watch?v=k88MMZEBE3c
[t1-0]: https://www.youtube.com/watch?v=k88MMZEBE3c&t=0s
[t1-300]: https://www.youtube.com/watch?v=k88MMZEBE3c&t=300s
[t1-600]: https://www.youtube.com/watch?v=k88MMZEBE3c&t=600s
[n3]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter9/Ch9.1b.md
[n4]: https://github.com/jeremy9959/2020-Fall-2710W-Math/blob/master/notes/Chapter9/Ch9.2-3.md
[v4]: https://www.youtube.com/watch?v=uwODZ_UeokU
[t4-0]: https://www.youtube.com/watch?v=uwODZ_UeokU&t=0s
[t4-360]: https://www.youtube.com/watch?v=uwODZ_UeokU&t=360s
