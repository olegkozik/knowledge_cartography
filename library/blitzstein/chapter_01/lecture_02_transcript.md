# Harvard STAT 110 · Lecture 02 · Story Proofs, Axioms of Probability

Joseph K. Blitzstein · [Harvard recording](https://www.youtube.com/watch?v=FJd_1H3rZGg) · Local duration 00:45:39

[Course profile](pedagogical_profile.md)

English transcription from the local audio. Chalkboard reconstructions follow each speech block. The board text and mathematical clarifications are editorial annotations. The chapter references are to Blitzstein and Hwang, *Introduction to Probability*, [2nd edition](https://probabilitybook.net/).

Speech labels are based on recognizable conversational turns. “Speaker uncertain” marks audience-area speech or a turn whose speaker could not be established. “Unclear in audio” marks apparent recognition problems. Timecodes locate the original audio approximately to the displayed second.

<a id="lec02.block001"></a>

## lec02.block001 · Common sense and self-annotating answers

**[00:00:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=0s)–00:02:36** · Reading combinatorial expressions as counts

**Textbook.** 1.4.2 Adjusting for overcounting; 1.4.20 Full house in poker.

### Transcript

**[00:00:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=0s) · Blitzstein.** So as far as clarifications and hints and comments and so on [unclear in audio] the homework, these are kind of general comments. One is don't lose your common sense. That doesn't mean you can rely only on common sense because we're going to see over and over again in this course a lot of counterintuitive results that may seem to defy common sense. But that doesn't mean just because we're doing something

**[00:00:29](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=29s) · Blitzstein.** some counterintuitive stuff sometimes doesn't mean you should abandon common sense. And I also mean, I mean this not only in terms of like, do your answers make sense, but also just like in terms of being reasonable, like a couple of you asked about calculators and things like that. On the homework you can use calculators if you want, but it shouldn't be necessary for the most part. Once in a while it will be obvious that you should use a calculator for that part. On the exams there's no calculators allowed, but also no calculators

**[00:01:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=60s) · Blitzstein.** So either on the homework or on the exam, you know, you should use some common sense. And for example, if you have $\binom{52}{5}$, it's perfectly fine to leave it as $\binom{52}{5}$. Certainly on the exam, you know, common sense, I don't expect you to compute $\binom{52}{5}$ by hand. On the homework, if you're curious what the number is, you can do this very easily using a calculator or computer. But you can also leave it as $\binom{52}{5}$, which has the virtue of being what, what, What I call this self-annotating.

**[00:01:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=90s) · Blitzstein.** $\binom{52}{5}$, it's some big number, right? If I just gave you that big number, it would be hard to know what it was. But $\binom{52}{5}$ is already making you think, oh, this has something to do with choosing 5 out of 52. So this is self-annotating, which is good. You could leave it that way. On the other hand, so this you would leave. But common sense would be, well, if you have 4 divided by two times one. I would prefer either on the homework on the exam. I would prefer

**[00:02:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=120s) · Blitzstein.** that you simplify it to two. Occasionally, you may need to add fractions. So, you know, one-half plus one-third, I'm assuming you can do without a calculator. But you're never going to have ugly, tedious stuff on the exam, certainly. And if it's tedious on the homework, then you can use a calculator for that. And that's also a hint. If on the midterm or finally, you find yourself doing all these massive calculations, with huge fractions and things like that, then there's probably something wrong.

**[00:02:31](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=151s) · Blitzstein.** Okay. So that's just a clarification about that.

### Chalkboard and formulas

[01:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=90s)–[02:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=120s). The board marks $\binom{52}{5}$ as self-annotating and suggests leaving it in that form when the expression conveys the model. The tiny contrasting numerical example is $4/(2\cdot1)=2$.

<a id="lec02.block002"></a>

## lec02.block002 · Check simple and extreme cases

**[00:02:36](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=156s)–00:03:57** · Sanity checks for conjectures and answers

**Textbook.** 1.1 Why study probability? (approximate).

### Transcript

**[00:02:36](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=156s) · Blitzstein.** Second, useful throughout the course, do check answers. And I'll talk more about checking answers at different points. But just briefly, checking answers does not mean go through and look what you did and say that looks okay.

**[00:02:54](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=174s) · Blitzstein.** [unclear in audio] do the same thing twice, right? Because if you made a mistake the first time, you're probably not going to detect it when you look through it again. Checking answer means like trying special cases, things like that, thinking of another approach. A lot of problems can be solved in more than one method. And if you get the same answer, you're happy. If you get a different answer, then you have to think harder, and you'll learn something from that. So the best advice for this is especially by doing simple and extreme cases.

**[00:03:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=206s) · Blitzstein.** If you're like, you know, you might have a problem that, you know, you have some answer in terms of n and k and q and w. And if you plug in n equals 1, and it's completely obviously wrong, then that's useful information, right? But most students don't bother to just plug log in n equals 1 and see if it makes sense. So simple and extreme cases.

**[00:03:55](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=235s) · Blitzstein.** The third thing, I've

### Chalkboard and formulas

[04:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=240s). The second practical instruction on the board is to check answers by doing simple and extreme cases.

<a id="lec02.block003"></a>

## lec02.block003 · Label people and objects

**[00:03:57](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=237s)–00:07:54** · Distinguishability and encoding of outcomes

**Textbook.** 1.4.1 Multiplication rule; 1.4.11 Labeling objects.

### Transcript

**[00:03:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=236s) · Blitzstein.** never seen it given a name

**[00:04:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=240s) · Blitzstein.** or any emphasis at all, but it's very, very useful to label. And let me tell you what I mean by label, people, objects, whatever. Let me tell you what I mean by that. So on a lot of the homework problems, and a lot of problems in this course would say, well, you have a group of NPs.

**[00:04:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=266s) · Blitzstein.** or a group of N-elk or gummy bears or something, right? And it's asking about this collection of objects or people or animals. And all I mean by this is just if you have N people, so the problem would just say we have N people, blah, blah, blah. Then assume that they're labeled [unclear in audio] the numbers 1 up to N.

**[00:04:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=296s) · Blitzstein.** very, very simple, okay, but that's extremely useful. So basically, you have this collection of people. Now, in the problem, I'm not going to give names to all of these N people, and N could be a billion or anything, right? But assume that they each have, just think of this as an ID number or social security number or whatever. So you definitely want to do that with the people. That's going to be helpful with the elk. And you have a homework problem about

**[00:05:22](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=322s) · Blitzstein.** [unclear in audio] balls in a jar, right? There's a certain number of red balls and a certain number of green balls. It's very useful if you, for example, you can choose your own notation. It's very useful, for example, though, you could say, let's number or label the red balls one through R and the green balls, you know, R plus one through R plus G, for example. You do something like that. And you're referring to specific balls. Now, this might seem very obvious,

**[00:05:51](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=351s) · Blitzstein.** but I'm stressing it just because I've seen students very often get confused because they're not thinking of this laboy. And for

**[00:05:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=359s) · Blitzstein.** for people, it's pretty clear, right? Like even if you have identical twins, you know, you can still tell them apart in some way, right? Okay? So perfect sense with people. People start to get more confused when we talk about this for like balls that are, and the question is like are they indistinguishable or distinguishable and whatever? So suppose you had like, you know, 10 green balls in a jar and [unclear in audio] of them. And they all look completely identical to you.

**[00:06:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=390s) · Blitzstein.** I'm not actually saying that the numbers are actually written on them. They may look completely identical to you. But the point is that as far as probability is concerned, as far as nature is concerned, it behaves as if they are distinguishable and labeled. And that's going to give you the correct answers. Whereas if you just say, well, they're completely identical, so they're indistinguishable, you'll run into trouble. So it helps to think about the labeling. Okay.

**[00:06:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=419s) · Blitzstein.** And I think that is also relevant for the robberies and districts. There's six districts, six robberies. I think the best way to think about it is to imagine numbering the districts one to six, number the robberies one to six, and think about it that way. Someone asked me whether robberies are distinguishable or indistinguishable. Well, the problem doesn't designate this robbery was

**[00:07:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=446s) · Blitzstein.** [unclear in audio] this type and this was this type, they may look very similar, but they're different robberies, right? They didn't occur at exactly the same time, exactly the same circumstances. There's something that distinguishes them. You may as well give each one an ID number, as if you're like, you file or report on each one, you have robbery one through six, and think about that will work better. We'll come back to this issue of indistinguishable later [unclear in audio] it's actually quite

### Chalkboard and formulas

[05:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=300s). Give $n$ people or objects labels $1,2,\ldots,n$ so that a result can be specified without ambiguity.
At [05:35](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=335s), the spoken example labels $R$ red balls $1,\ldots,R$ and $G$ green balls $R+1,\ldots,R+G$. The labels can be conceptual even when the balls look identical.

<a id="lec02.block004"></a>

## lec02.block004 · Two teams and the hidden factor of two

**[00:07:54](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=474s)–00:11:28** · Unlabeled partitions and overcounting

**Textbook.** 1.4.2 Adjusting for overcounting; 1.5 Story proofs.

### Transcript

**[00:07:54](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=474s) · Blitzstein.** subtle.

**[00:07:54](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=474s) · Blitzstein.** [unclear in audio] And just a quick clarification about the problem about the teams, you know, you're up. I think it's clearly worded, but just to make sure everyone understands, if I say you have 10 people and you want to split them into a team of four and a team of six, let me just do that as a quick example,

**[00:08:16](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=496s) · Blitzstein.** because there's actually some interesting things here. It's a bit of a hint, but it's want to split into a team of 6 and a team of 4.

**[00:08:37](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=517s) · Blitzstein.** I want to know how many ways are there to do that. Well, then it's just $\binom{10}{4}$.

**[00:08:47](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=527s) · Blitzstein.** Because I picked the team of 4, whoever's left is the team of 6. That's it, right? All right. Of course, I could have said pick the team of six, and whoever's left is the team of four. So I could have said $\binom{10}{6}$.

**[00:09:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=540s) · Blitzstein.** We actually just proved that $\binom{10}{4}$ equals $\binom{10}{6}$, right? Because I just counted the same thing in two different ways. Must be the same. You can check this. You know, this is 10 factorial over 6 factorial 4 factorial, and so is this, so it's true. But we proved it just by thinking about it. On the other hand, if we wanted two teams of 5, now we have [unclear in audio] If we just do $\binom{10}{5}$, we're going to be off.

**[00:09:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=570s) · Blitzstein.** Because I say pick 5 for one team and the remaining 5 are the other team. But if I had picked the remaining 5 first, that would have been the same. Because it's not like I said that there's a team A and a team B that have some difference between them. It's just two teams. So picking play, again, it helps to label them. So assume the people are numbered 1 through 5. If the teams are 1 through 5 and 6 through 10, there's only one way to do that. I'm not designating some distinction between the two teams. Therefore, in this case,

**[00:10:27](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=627s) · Blitzstein.** [unclear in audio] a subtle distinction that sometimes gets missed, so I want to emphasize that a little bit. All right, so there's a difference there. So you should think carefully about issues like that. It's a little too simplistic to say order matters or order doesn't matter. Well, what matters is thinking in a way that makes sense, okay? And for this homework, the naive definition of probability is enough for all the probability questions, cuz that's the power of probability we've done so far. But that doesn't mean you can just naively apply the naive definition of

**[00:10:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=656s) · Blitzstein.** probability, right? It's the naive assumes you've broken up your problem into equally likely outcomes. So if you break up the problem in a way where they're clearly not equally likely, then a naive definition will not work. So what I'm saying is for every [unclear in audio] question on the homework, if you frame it in the right way, you can apply the naive definition. But, you know, you have to think hard about making sure that it makes sense that does [unclear in audio] equally likely outcomes. Does that make sense? Okay.

**[00:11:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=686s) · Blitzstein.** [unclear in audio]

### Chalkboard and formulas

[09:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=570s). A split into teams of sizes $4$ and $6$ can be specified by either team:
$$
\binom{10}{4}=\binom{10}{6}.
$$
[11:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=660s). With two unlabeled teams of five, each split is specified twice by naming a five-person subset. Thus the number of splits is $\binom{10}{5}/2$. If the teams have different assignments or names, those assignments distinguish the two choices.

<a id="lec02.block005"></a>

## lec02.block005 · Unordered draws with replacement

**[00:11:28](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=688s)–00:19:20** · Bose–Einstein count and boundary cases

**Textbook.** 1.4.22 Bose-Einstein.

### Transcript

**[00:11:28](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=688s) · Blitzstein.** So coming back to this sampling table, so I drew this 2 by 2 table last time. I won't draw the whole table again, but you can look it up in your notes to refresh you. Three of the four entries, so the table had sampling with and without replacement, and order matters or it doesn't matter. And last time, we talked about the fact

**[00:11:53](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=713s) · Blitzstein.** that three of the four entries of the table are obvious just from the multiplication rule. So

**[00:11:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=719s) · Blitzstein.** three of the four entries you could just fill in right away once you've mastered the multiplication rule. The fourth entry is the tricky one. So that's the one I want to talk about now. So for the fourth one, I stated the result. I wrote it down, but it's mysterious where it comes from. So I want to show you where does that come from. So the problem is we want to pick k times.

**[00:12:24](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=744s) · Blitzstein.** [unclear in audio] from a set of n objects, could be objects, people, whatever. And we're looking at the case where order doesn't matter, and it's with replacement. That's the case we're interested in.

**[00:12:53](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=773s) · Blitzstein.** So we pick one of the n objects, pick another one, put it back, do that k times, but we also don't

**[00:13:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=780s) · Blitzstein.** care whether we, if we got that same list in a different order, that counts as the same. So we want to count how many ways are there to do this. And I stated last time that the answer is $\binom{n+k-1}{k}$ ways. So I want to prove this result and also give you a little more intuition for it. The other three results should be easy. But this one, [unclear in audio] is, [unclear in audio] one, is [unclear in audio] one is tricky.

**[00:13:29](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=809s) · Blitzstein.** But first, I should follow my own advice. Let's see. Is that plausible? Let's check a couple simple and extreme cases. Well, the most extreme cases, the most extreme example I can think of is k equals 0. k equals 0 says you don't do anything. OK? So k equals 0, but let's just see if it makes sense.

**[00:13:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=839s) · Blitzstein.** Assuming that this this is correct, k equals zero, this is $\binom{n-1}{0}$. $\binom{n-1}{0}$ is one. For the same reasoning, why zero factorial one? Well, I always think of factorial in terms of, you know, if you have n people and they're lined up for ice cream, how many ways can you order them? Well, if there's no one there, there's one way. You know, it's the way when there's no one there. There's one way. $0!=1$.

**[00:14:29](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=869s) · Blitzstein.** N choose 0 is 1 for any n, because if you have a group of n people and you choose none of them, there's one way to do that. You just don't choose anyone. So it's 1, not 0, is the key point. So if you had memorized this and memorized it, and then got confused whether this was k or n, if you put n here, then it would be, I'm changing k to n in my mind, and let that k be 0. n minus 1, choose n is 0. Because you can't pick n people out of n minus 1. There's not enough people.

**[00:14:58](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=898s) · Blitzstein.** The answer should be one, not zero, so that makes sense. Now let's do a slightly less extreme case than that. Well, what if k equals one? If k equals one, then this would just be $\binom n1$, which equals n. Well that makes sense. You're just picking once. If you're only picking, notice if you only pick once,

**[00:15:28](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=928s) · Blitzstein.** it makes no difference if it's with replacement or without replacement. It makes no difference if it's ordered or unordered. It has to be n. So there would be something really wrong if we didn't get that. All right. And let's do one other case that is pretty simple. Let's do n equals 2. That's an interesting case for us.

**[00:15:57](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=957s) · Blitzstein.** You can try n equals 1 is another easy case. But let's do N equals two. N equals two is what I would call the simplest non-trivial example. And that's one of the best general pieces of research advice in general is to look at the simplest non-trivial example. So this one is special in some sense. Simplest non-trivial. These ones are pretty trivial, but they're still worth checking, because if they're wrong, then we know there's something wrong.

**[00:16:22](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=982s) · Blitzstein.** This is the simplest non-trivial example. If n equals 2, according to this formula, this is going to be k plus 1 choose k. Notice k plus 1 choose k is the same thing as $\binom{k+1}{1}$. Same argument in y is $\binom{10}{4}$, the same as $\binom{10}{6}$.

**[00:16:51](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1011s) · Blitzstein.** you could choose the four or you could choose the six, the same thing. This is exactly the same reason, so that's the same as that. $\binom{k+1}{1}$ is obviously k plus one,

**[00:17:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1020s) · Blitzstein.** because you're choosing one thing out of K plus 1. All right, now let's see if that's correct. We have two objects, and we are picking K times. So let's just draw two buckets to represent the two objects. And we're picking K times. So let's just put a check mark.

**[00:17:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1050s) · Blitzstein.** But for simplicity, I'll put a dot every time I put this object 1, this is object 2.

**[00:17:35](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1055s) · Blitzstein.** [unclear in audio] Every time I select object 1, I'm going to put a dot here. Every time I select object 2, I'm going to put a dot here. Okay? So, well, you know, I didn't, you know, you can make up some numbers if you want. Well, maybe it looks like that. I chose object 1 three times, object 2 four times. Since it's, you know, since it's with replacement, you know, [unclear in audio] know, There's no restriction on how many as long as the total

**[00:17:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1079s) · Blitzstein.** equals whatever the total is supposed to be. And since order doesn't matter, I don't actually care which dot came before which dot. It's just all I care is there's three dots here and four dots here. Okay? Now, it follows from that that in order to specify this result, all we need to do is say, how many dots are there in this box, right? Okay? Because if I know how many dots are in this box, Then however many are left here in this one.

**[00:18:28](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1108s) · Blitzstein.** So the number of dots here, number of dots, is in the set 0, 1 up to k, right? Because I have k dots. In my example, k is 7, but k could be whatever, k dots. So however many are in here, it could be that they're all in here or none of them or anything in between. So there are k plus 1 possibilities.

**[00:18:55](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1135s) · Blitzstein.** So this is just by thinking of this, two boxes. That gives a a direct proof that this is correct in this case. Okay, so that gives us some comfort. And I'll come back a little bit to this case, n equals 2. But now let's prove that this formula is correct in general. All right, well, this dot picture

### Chalkboard and formulas

[13:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=810s)–[17:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1050s). For $n\ge1$ and $k\ge0$, the proposed count is $\binom{n+k-1}{k}$. The board checks
$$
k=0:\quad\binom{n-1}{0}=1,\qquad
k=1:\quad\binom n1=n,\qquad
n=2:\quad\binom{k+1}{k}=\binom{k+1}{1}=k+1.
$$
[19:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1140s). With two labeled boxes, the number of dots in the first box ranges through $0,1,\ldots,k$ and determines the other occupancy. Exactly one unordered sample has zero draws because the empty sample is a valid outcome. In speech, Blitzstein makes the same point about $0!=1$ using the empty ice-cream line.

<a id="lec02.block006"></a>

## lec02.block006 · Dots and dividers

**[00:19:20](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1160s)–00:26:52** · Bijection between occupancies and symbol sequences

**Textbook.** 1.4.22 Bose-Einstein.

### Transcript

**[00:19:20](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1160s) · Blitzstein.** is already giving us a hint at the problem. One of the most difficult and most important things in this course is to try to get in the habit of trying to recognize pattern and structure. That is recognizing when two problems are equivalent, even if they sound different. Okay, so that's not a calculus thing, that's a thinking thing. You have to think hard. So the way to think about this problem, the best way to think about this problem is not actually to think of it this way.

**[00:19:49](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1189s) · Blitzstein.** is to notice that this is equivalent to having indistinguishable particles, indistinguishable boxes. So I'll just say this is equivalent, and you can think through for yourself why is this the same thing? This is already giving you a hint as to why this is equivalent, but you should think about why this is

**[00:20:06](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1206s) · Blitzstein.** true in general. So equivalently, how many ways are there to put k indistinguishable particles into n distinguishable boxes. So I'm thinking of these dots as indistinguishable particles. The boxes are distinguishable because this is box one and this is box two.

**[00:20:35](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1235s) · Blitzstein.** Okay, indistinguishable particles into n distinguishable boxes.

**[00:20:52](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1252s) · Blitzstein.** Okay, and the answer is $\binom{n+k-1}{k}$, but let's see why. So another piece of advice that I could have added there is draw a diagram and try some simple examples. I mentioned the simple examples, but I didn't mention draw a diagram. I'm just going to draw a picture that should make everything nice. So, suppose we had, that

**[00:21:16](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1276s) · Blitzstein.** was a really easy case where we only had two boxes, okay? Let's boldly do four boxes. I Well, once you see the idea, it could be any number of boxes. OK, I'll draw a picture with four boxes. Suppose that this box has three particles. This box is empty. This box has two particles, and this box has one particle.

**[00:21:44](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1304s) · Blitzstein.** So just for this picture, we had n equals 4, and we had k equals 6, just the number of particles, number of boxes. Okay, and you know, you could try to draw out, I wouldn't suggest doing it for

**[00:22:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1320s) · Blitzstein.** this case, that there's already too many possibilities. It'll be very tedious to list them all out. But you could do one that's somewhere in between this one and this one, and just try listing out the cases. Doing an example that's simple enough that's not too tedious, just as a check. But here, it's already getting complicated because I can have empty boxes, I can have all four over here, anything. Now this idea of indistinguishable-ishability, this is in contrast to the [unclear in audio] that I'm [unclear in audio] to [unclear in audio]

**[00:22:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1346s) · Blitzstein.** the labeling problem. So for most real life marbles and things like that, it behaves more like that where you can label them. For certain counting problems and for certain problems in physics, they are so completely indistinguishable that you can't even think of them as labeled. In other words, if I swapped this one and this one, when you weren't looking, you would never know the difference. But not only would you never know the difference,

**[00:22:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1376s) · Blitzstein.** [unclear in audio] God could not tell the difference. That's this problem here.

**[00:23:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1380s) · Blitzstein.** Usually, that's not the case, right? So usually, we can think of labeling, where even if you can't tell a difference, God can tell a difference. That's the most common scenario. For some physics problems, it behaves more like this, and also for some counting problems. I just wanted to emphasize that this is important in physics, but most of you are not physicists. I'm not a physicist. The reason I'm talking about is not because the physics applications, but because it is important for counting. Okay?

**[00:23:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1406s) · Blitzstein.** But for probability, usually with the naive definition, you're not going to be able to apply this because it's going to function more like the labeled case, not like this case. All right, so now it doesn't look like we've done anything except draw a picture. But actually, we're basically done deriving the result. Almost done. All we need to do is convert this. This picture will be kind of hard to type up. You need to draw this. Let's convert this into something simpler that you could actually write down easier.

**[00:23:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1436s) · Blitzstein.** So I'm just going to make up a little code. This is a very simple code. I'm going to represent these dots by dots. So dot, dot, dot. And then I'm not going to draw these rectangles. I'm just going to draw separators. So I'm going to draw a vertical line segment to denote the separators between boxes like that.

**[00:24:25](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1465s) · Blitzstein.** [unclear in audio] So the second box was empty. So therefore I'm drawing two vertical lines without any dots in between. The third box had two dots, and then there's a separator, and then there's another dot. Okay? So does everyone see what I did? So it's a very simple encoding. So notice, I mean, I just did this as an example, but obviously no matter what configuration we had drawn here, that can be encoded in this way.

**[00:24:53](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1493s) · Blitzstein.** And you can go from here to here, you can go from here to here. It's just a different way to represent the same situation. Once we have

**[00:25:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1500s) · Blitzstein.** this, we actually are done because in this picture, there must be K dots, because there were K dots here. There must be K dots here. And there must be N minus 1 separators. That looks like a 1, but that's a separator symbol. [unclear in audio] Because if I have N boxes, then there's N minus 1 separators.

**[00:25:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1526s) · Blitzstein.** [unclear in audio] between. Now to specify this, how many ways are there to do this? Well, you could think of it as like the factorial of all these things except that that's over counting. It's similar to the problem like on the strategic practice there's a problem like how many ways are there to rearrange the letters of the word pepper, right? So it's not just the factorial of the number of letters in pepper because there's multiple P's and multiple E's and you have to adjust for that over counting. Same as that.

**[00:25:56](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1556s) · Blitzstein.** But an even easier way to think of it is to specify this, we have n plus k minus 1 positions here. And in order to specify our code, all we need to do is specify where are the dots, right? Choose the positions for the dots. The remaining positions are the positions for the separators. So $\binom{n+k-1}{k}$.

**[00:26:23](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1583s) · Blitzstein.** [unclear in audio] There isn't even anything else I can write on. This is self annotating again. I have n plus k minus 1 positions here, and I'm going to pick k of them to put the dots. If you want, you could also say this is n plus k minus 1, choose n minus 1. Choose where the dots are, and then the separators are determined, or choose where the separators are, and then the dots are determined. Same thing. Okay, so that completes the proof of that result.

### Chalkboard and formulas

[22:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1320s) and [25:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1500s). Four labeled boxes contain $(3,0,2,1)$ dots in order. The board turns that configuration into
$$
\bullet\bullet\bullet\mid\mid\bullet\bullet\mid\bullet.
$$
Adjacent dividers represent an empty box. The two outside walls are implicit. At [26:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1590s), $k$ dots and $n-1$ internal dividers give $n+k-1$ positions. Choosing dot positions or divider positions gives the same count:
$$
\binom{n+k-1}{k}=\binom{n+k-1}{n-1}.
$$

<a id="lec02.block007"></a>

## lec02.block007 · Unordered outcomes can have unequal weights

**[00:26:52](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1612s)–00:29:44** · Equally likely elementary outcomes and a warning about Bose–Einstein counts

**Textbook.** 1.3 Naive definition of probability; 1.4.23 When the Bose-Einstein count is inappropriate for probability (approximate).

### Transcript

**[00:26:53](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1613s) · Blitzstein.** So just coming back very briefly to this n equals 2 case, a case where you could think of that would be,

**[00:26:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1619s) · Blitzstein.** if you imagine flipping two coins, okay? Usually, we think of that as having four, assume they're fair coins, so heads and tails are equally likely. Usually, we think of four equally likely outcomes, right? Heads, heads, tails, tails, [unclear in audio] tails. So there's four of them, right? Now suppose the coins look completely

**[00:27:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1646s) · Blitzstein.** [unclear in audio] to you. Still, we could imagine that there's coin number one and coin number two. Or rather than flipping two coins, we could think of flipping the same coin twice. So we have the first toss and the second toss. So even if the coins look the same to you, we would think of four outcomes, right? Does that make sense? Heads, heads, heads, tails, tails, heads, tails, tails. OK. Okay.

**[00:27:52](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1672s) · Blitzstein.** A massive controversy in physics arose in the 1920s when a young

**[00:27:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1679s) · Blitzstein.** Indian physicist named Bose proposed not for coins, he was doing a particle physics problem, but what he was saying was equivalent for coins as saying that there are only three outcomes, not four, and all are equally likely. In terms of coins, he would be saying, well, either it's heads, tails, tails, or one head and one tail. [unclear in audio] And if the coins are completely [unclear in audio] then they're not [unclear in audio]

**[00:28:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1706s) · Blitzstein.** distinguishable so you can't distinguish between heads, tails, and tails, heads. So he was proposing a model in physics, not for coins, where there were three equally likely outcomes, not four. And he basically got laughed at for that. But he wrote a letter to a guy called Einstein. And Einstein really liked the idea. And then they were able to get it at, you know, finally start convincing. Well, that was in the 1920s.

**[00:28:53](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1733s) · Blitzstein.** So they actually use something, and this just looks like a simple little counting thing. But ideas along these lines in physics, they use these to

**[00:28:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1739s) · Blitzstein.** predict a new state of matter called the Bose-Einstein condensate, which was only, they predicted that theoretically. It was only empirically observed 70 years later. So they predicted it 70 years in advance. And this is not a physics class. But you can look that up if you're curious. It has all kinds of bizarre properties. The point of this though is that for coins, you know, it's not a physics class. But you can look that up if you're curious. It has all kinds of bizarre properties. The point of this though is that for coins, you know, it's not a physics class.

**[00:29:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1766s) · Blitzstein.** But the thinking of it as labeled, whether you can tell them a part or not, is normally the right way to go. So this is useful for counting and for physics, but you have to be careful about using this with the naive definition of probability.

**[00:29:43](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1783s) · Blitzstein.** [unclear in audio]

### Chalkboard and formulas

At [27:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1620s)–[27:50](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1670s), Blitzstein discusses ordered outcomes $HH,HT,TH,TT$ for two distinguishable fair flips. In the brief physics analogy, the unordered categories are $HH$, one of each, and $TT$. He recounts the origins of the Bose–Einstein name, which appears on the board at [29:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1740s), and warns against applying the naive definition to ordinary coin-flip categories.

For ordinary independent fair flips, the unordered categories have respective probabilities $1/4,1/2,1/4$. The group with one head and one tail contains both $HT$ and $TH$.

<a id="lec02.block008"></a>

## lec02.block008 · Story proof and the complement of a subset

**[00:29:44](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1784s)–00:31:48** · Proof by interpretation and a complement bijection

**Textbook.** 1.5 Story proofs.

### Transcript

**[00:29:44](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1784s) · Blitzstein.** So let's talk a little more about counting and what I call story proofs. So, let's start with a simple example.

**[00:30:04](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1804s) · Blitzstein.** So a story proof is still a proof. Otherwise, I wouldn't call it a proof. Someone asked whether that means an example. What it means is an application or an interpretation, so proof by interpretation, I would say, rather than proof by algebra or calculus. So there are some examples on the strategic practice, and I just wanted to do a couple more quick examples.

**[00:30:34](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1834s) · Blitzstein.** [unclear in audio] And then we're ready to go beyond the naive definition of probability. So, proof by interpretation. What do I mean by that? Well, we already saw an example today. We proved the $\binom{10}{4}$ equals $\binom{10}{6}$. So in general, $\binom{n}{k}$ equals n choose n minus

**[00:31:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1860s) · Blitzstein.** k. That's a very useful fact. And I'm not going to write the proof again. This one is, so this is example one. This one is easy to do using algebra as well. But it's even easier to just say, well, if I pick k out of n, or I could pick the other n minus k, and you could write one sentence explaining that. But I already talked about that, so I'm not going to write that again. It's the same idea, right? OK, so this is obvious by the story.

**[00:31:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1890s) · Blitzstein.** The story is just the interpretation that we are picking k people out of n, right, rather than just thinking of this as a formal symbol involving factorials that you manipulate. That's actually thinking about what this means, rather than manipulating factorials. That's what I mean by that. Let's do a slightly harder one, and

### Chalkboard and formulas

[30:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1830s)–[31:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1890s). The board defines “Story Proof” as “proof by interpretation” and records
$$
\binom nk=\binom n{n-k}.
$$
A subset of size $k$ uniquely specifies its complement of size $n-k$ and vice versa.

<a id="lec02.block009"></a>

## lec02.block009 · Pick a committee and its president

**[00:31:48](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1908s)–00:35:03** · Double counting a subset with a distinguished member

**Textbook.** 1.5 Story proofs.

### Transcript

**[00:31:47](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1907s) · Blitzstein.** then one that would be a nightmare using algebra. So here's kind of an intermediate example. This is a very handy identity.

**[00:32:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1920s) · Blitzstein.** that N choose, $\binom{n-1}{k-1}$ equals K times $\binom{n}{k}$. So, I didn't memorize. I've used this.

**[00:32:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1946s) · Blitzstein.** [unclear in audio] this identity many, many times in my life. But I don't like memorizing things. So I wrote this kind of slowly because I didn't remember it. I just derived it. Again, you can check this by algebra pretty easily. But that's not going to help you remember it or understand it. That's just like you could write out the algebra

**[00:32:55](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1975s) · Blitzstein.** [unclear in audio] brain will just look like a curiosity. Oh, it cancels out and it doesn't give you any intuition for why that's true. So the story proof for this would be to imagine that we're going to pick K people out of N. Of course, it doesn't have to be people. It can be whatever example you want. But the point is you're not losing any generality. I'm not saying three people or something. It's still a general interpretation. Doesn't matter that I've said it's people.

**[00:33:22](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2002s) · Blitzstein.** pick K people out of N with one of them designated as, you know, as the president, say, or whatever you want to call the title. That is, you have a committee and there's a chair of a committee or a president or whatever, okay? President of the club. So I want to know how many ways are there to do that? Well, there's two different approaches is I could take.

**[00:33:50](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2030s) · Blitzstein.** Either I could first select who's in the club, right? There are K people in my club. There are N people in the population. There are K people in my club. So I could pick who's in the club,

**[00:34:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2040s) · Blitzstein.** [unclear in audio] is that [unclear in audio] of [unclear in audio] president [unclear in audio] elected [unclear in audio] the president is

**[00:34:06](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2046s) · Blitzstein.** [unclear in audio] same. [unclear in audio] probability of the president being elected by the president is not the same. The probability of the president being elected by the president is not the same. The probability of the president being elected by the president is not the same. The probability of the president being elected by the president is not the same. That's a proof, that's a completely rigorous mathematical proof, but it also gives you some interpretation, okay?

**[00:34:34](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2074s) · Blitzstein.** So that's the kind of thing that I mean, that we're counting the same thing in two different ways. So if both ways are correct, they must agree, right? So that's the idea. So count the same thing in two ways. Okay, and one more example. that

### Chalkboard and formulas

[32:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=1950s)–[35:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2100s). For $1\le k\le n$, the board compares
$$
n\binom{n-1}{k-1}=k\binom nk.
$$
One procedure chooses the president first and then the $k-1$ other members. The other chooses the committee first and then one of its $k$ members. Both count the same committee-president pairs.

<a id="lec02.block010"></a>

## lec02.block010 · Vandermonde’s identity

**[00:35:03](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2103s)–00:39:06** · Partition a selection by its count in the first group

**Textbook.** 1.5 Story proofs; 1.5.3 Vandermonde’s identity.

### Transcript

**[00:35:04](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2104s) · Blitzstein.** will be useful several times in this course. It's a handy identity. Suppose we had $\binom{m+n}{k}$. [unclear in audio] And I want to write this as a sum. Usually it goes the other way around. We're going to see a sum that looks like this. And we want to, so we're going to sum j equals zero to k. of $\binom{m}{j}$ and choose k minus j.

**[00:35:35](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2135s) · Blitzstein.** So suppose we have this sum. And we want to prove that this sum just collapses just to this one binomial coefficient. This is a famous identity in math called Vandermonde's identity. It comes up actually a lot in different areas of math, and especially in probability. but it also comes up outside of probability. So if you try to derive this one using algebra, it's pretty horrible, right? I mean, write all this in terms

**[00:36:01](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2161s) · Blitzstein.** of factorials. You can try to cancel stuff. But you still have to deal with this. You can try to apply the binomial theorem. You can do a lot of stuff. But it's not easy at all. So let's prove this using a story. Well, again, it's very helpful that this is self-annotating.

**[00:36:23](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2183s) · Blitzstein.** [unclear in audio] don't have to be that smart to think of, well, this says $\binom{m+n}{k}$. So I'm going to think about picking k people out of m plus n. That's what it says to do, right? So that's what I'm going to do. I'm going to pick m k out of m plus n. That's the story, OK? Now I have to say, well, of course, clearly that's this. But how does that relate to the sum here? How does that relate to picking k out of m plus n? Well, m plus n is kind of self-annotating also.

**[00:36:50](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2210s) · Blitzstein.** So it means I have an m and I have an n and I added them together. So I'm imagining two groups, a group of size m and a group of size n and together it's m plus n. So that seems

**[00:36:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2219s) · Blitzstein.** like a pretty natural thing to do, right? I mean, that's what M plus N means. So we have a group of M. Here's M people. I'm not going to try to draw stick figures or anything. But these dots represent people, not indistinguishable particles. So you should think of these people as labeled. If you want, you can call this person 1, 2, 3. So 1 through M are in this group. And then N, maybe M is 3 and N is 5. five, here's n people.

**[00:37:29](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2249s) · Blitzstein.** So maybe I'll number these one through three, and these ones are four, five, six, seven, eight. Or however you want to label them. Now I need to select k people from total, from these two groups. So maybe I picked, I'll just circle the ones I picked. Maybe I picked this one, this one, this one. I picked four of them, for example. Well, let's pick five of them. There. Okay. So, how many ways are there to do that? Well,

**[00:38:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2280s) · Blitzstein.** obviously I need to pick some number of people from this group and some number from this group such that the total is K. [unclear in audio] So suppose that I picked J from here, pick J. And suppose I picked, well, so in this case J is 2, I picked 2 from this group. And I don't know why the projector is going on. I picked J from this group, J is 2 in this example.

**[00:38:27](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2307s) · Blitzstein.** [unclear in audio] if I need five total and I pick two from here, there must be three from here, obviously, right? So this is just k minus j from over here. If there's j here, there must be k minus j here. How many ways are there to pick j here, k minus j here? Well, it's just this, right? That's the multiplication rule. Then we add those up. We're not double counting anything. We're just adding up disjoint cases. So we just add them up, and that's that. And that's the proof. That's it.

**[00:38:55](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2335s) · Blitzstein.** So just writing up a few sentences about that in words, That's a proof, and it's a lot better to do it that way than to try to do that using algebra. Okay?

### Chalkboard and formulas

[36:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2160s)–[38:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2310s). Two boxes represent disjoint groups of sizes $m$ and $n$. Select $k$ people directly from their union, or assign each selection to the case with exactly $j$ people from the first group:
$$
\binom{m+n}{k}=\sum_{j=0}^{k}\binom mj\binom n{k-j}.
$$
The pictured example has $m=3$, $n=5$, $k=5$ and $j=2$, so three selections must come from the second group.
Binomial coefficients for impossible selections are zero. The effective range is $\max(0,k-n)\le j\le\min(k,m)$.

<a id="lec02.block011"></a>

## lec02.block011 · The non-naive definition

**[00:39:06](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2346s)–00:45:39** · Probability as a function, normalization and countable additivity

**Textbook.** 1.6 Non-naive definition of probability.

### Transcript

**[00:39:07](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2347s) · Blitzstein.** All right. So, last thing for today is to start, just very briefly start on the non-naive definition of probability, and then we'll, you know, obviously we'll be continuing that for the rest of the semester, but I just want to get the basic structure in place. So, here's the general definition of probability.

**[00:39:26](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2366s) · Blitzstein.** [unclear in audio] until now we were assuming equally likely outcomes. And we want to go beyond that. We don't want to assume everything's equally likely. And we don't want to have to assume that there are only finitely many possible outcomes. We want to go beyond that. So this is the non-naive definition. For the non-naive definition, we need the notion of a probability space.

**[00:39:51](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2391s) · Blitzstein.** And I already introduced the concept of a sample space. So a probability space consists of two ingredients, which I'll call S and P. And I just have to tell you what S and P are and what rules they obey.

**[00:40:18](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2418s) · Blitzstein.** So S, same notation we used before, S is a sample space. Remember that's just the set of all possible outcomes of some experiment and we're interpret the word experiment very broadly. So S is a sample space, I already talked about what that means. Up until now, we had to assume that this was finite and that all of the outcomes were equally likely. And now we're gonna go way, way beyond that and not have to assume that anymore.

**[00:40:48](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2448s) · Blitzstein.** So P is a function, okay? But it's not the kind of function that you usually see like f of x equals x squared. The domain of P

**[00:40:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2459s) · Blitzstein.** is all subsets of S. So P is a function. It's a mapping that takes as an input. It takes an event. Remember we talked before, and there's also a handout that you should look at if you haven't already. An event is a subset of S.

**[00:41:25](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2485s) · Blitzstein.** So it's a function which takes an event, any event, [unclear in audio] I'll just call it a, an event a, which is a subset of s as input. So an event is a subset of s at the subset symbol input and gives $P(a)$, which is a number between

**[00:41:55](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2515s) · Blitzstein.** zero and one because we want probabilities just by convention.

**[00:41:59](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2519s) · Blitzstein.** standard convention is that we want probabilities to be numbers between 0 and 1. So the input is an event, the output is a number between 0 and 1. So that's the output. Now, the only thing left is I have to tell you what axioms does this have to satisfy. In other words, what properties do we need P to satisfy? Aside from the fact that it's between 0 and 1. [unclear in audio] So you might think that, you know, Probability is a very complicated thing.

**[00:42:29](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2549s) · Blitzstein.** All this understanding uncertainty is a very complicated thing, but actually we only need two axioms, two rules. So such that rule number one, the probability of the empty set equals zero and the probability of the full space equals one. And you might say I cheated by including two things in one.

**[00:42:57](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2577s) · Blitzstein.** Actually, you can try to simplify the axioms and derive, you know, and you could try to derive this, but I'm not trying to make this completely minimal. I like to write it this way because these are the two extremes. The probability of the empty set equals zero, that makes sense intuitively. What would it mean for the empty set to occur? We say that an event occurs, so our setup is, you know, we have this, you know,

**[00:43:25](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2605s) · Blitzstein.** [unclear in audio] Venn diagrams are useful here. S is like the universe of all possible outcomes. And we get one specific, let's say this is A, is this oval. And suppose that S is [unclear in audio] lowercase S, but I did it big, so that's visible. That's lowercase $s_0$ is an example of an outcome. So our picture is before we do the experiment, we just have this general sample space. After we do the experiment, then we get to observe the outcome. And so suppose that the actual outcome of the experiment

**[00:43:54](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2634s) · Blitzstein.** [unclear in audio] $s_0$. Now, if that actual outcome is an element of A, then we say that

**[00:44:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2640s) · Blitzstein.** A occurred. And if this $s_0$ is outside of A, we say it doesn't occur. All right. Now what would it mean for the empty set to occur? It would mean that this $s_0$ is in the empty set, but nothing is in the empty set. It's empty. So that's why I want this to be zero. [unclear in audio] What that's saying is we want impossible events to have probability zero. This is impossible. This, on the other hand, S itself is happens with certainty.

**[00:44:25](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2665s) · Blitzstein.** [unclear in audio] If somehow $s_0$ fell outside of that rectangle, that would mean you had the wrong rectangle.

**[00:44:33](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2673s) · Blitzstein.** [unclear in audio] This is the whole universe here. It can't be outside. So that's one. That's basically a convention. The most important axiom is the second one. And luckily there's only two. Okay? So you're not going to memorize ten axioms. It's just two simple rules. So just very quickly, the second one says that the probability of the union, so I'm assuming that you know unions now, this is called a countable union, I'm taking a union of infinitely many, but it's called

**[00:45:03](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2703s) · Blitzstein.** countably infinitely many. So the probability of the union equals the sum of the probabilities, and there's an important condition there. That's true if the A1, A2, et cetera are disjoint, which just means that no two of them overlap. So I'll just say non-overlapping. So those are the two axioms of probability. And I find it pretty amazing that from these two simple

**[00:45:32](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2732s) · Blitzstein.** rules, you can derive every single theorem and result in probability eventually follows from these two rules. Okay.

**[00:45:39](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2739s) · Blitzstein.** [unclear in audio]

### Chalkboard and formulas

[42:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2550s). The board writes $S$ for the sample space and $P$ for the function taking an event $A\subseteq S$ to $P(A)\in[0,1]$. [43:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2580s). It states
$$
P(\varnothing)=0,\qquad P(S)=1.
$$
[44:00](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2640s). A rectangle $S$ contains the oval $A$ and the marked outcome $s_0$. An event occurs exactly when the realized outcome belongs to it. This makes the empty set and the full space the two extreme cases. [45:30](https://www.youtube.com/watch?v=FJd_1H3rZGg&t=2730s). For pairwise disjoint $A_1,A_2,\ldots$, the board states
$$
P\!\left(\bigcup_{n=1}^{\infty} A_n\right)=\sum_{n=1}^{\infty}P(A_n).
$$

## Quality and coverage

**Source and verification.** The local recording was `Lecture 2_ Story Proofs, Axioms of Probability _ Statistics 110[640x480]_[get-from.net].mp4` (2739.61 seconds). The English audio was processed locally with faster-whisper `base.en` in 46 windows. Selected windows were checked with `small.en` and the board was checked using 30-second contact sheets and selected close checks. The timecodes refer to the local recording. The checked audio windows start at 10:00, 19:00, 20:00, 34:00, 40:00.

46 source windows decoded across 00:45:39. The recognition output contained about 7,125 words before editorial cleanup.

- Machine-assisted transcription with selective verification. Individual words and overlapping speech can remain inaccurate.
- Board reviewed through sampled frames. Occlusion, off-camera writing and faint handwriting limit recovery.
- Speaker attribution is selective. Not all audience utterances can be isolated.
- Book references identify the nearest topic in the second edition. Video and book can use different examples or order.
