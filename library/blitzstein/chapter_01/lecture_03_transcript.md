# Harvard STAT 110 · Lecture 03 · Birthday Problem, Properties of Probability

Joseph K. Blitzstein · [Harvard recording](https://www.youtube.com/watch?v=LZ5Wergp_PA) · Local duration 00:48:54

[Course profile](pedagogical_profile.md)

English transcription from the local audio. Chalkboard reconstructions follow each speech block. The board text and mathematical clarifications are editorial annotations. The chapter references are to Blitzstein and Hwang, *Introduction to Probability*, [2nd edition](https://probabilitybook.net/).

Speech labels are based on recognizable conversational turns. “Speaker uncertain” marks audience-area speech or a turn whose speaker could not be established. “Unclear in audio” marks apparent recognition problems. Timecodes locate the original audio approximately to the displayed second.

<a id="lec03.block001"></a>

## lec03.block001 · The birthday problem and its assumptions

**[00:00:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=0s)–00:05:09** · Set up a collision event and a probability model

**Textbook.** 1.4.10 Birthday problem.

### Transcript

**[00:00:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=0s) · Blitzstein.** So I wanted to do one of the most famous problems and probability to start with, and then we'll go back into the non-neive definition. At the very end of last time, we started the non-neive definition, so we'll get back to that in a little bit. But first, this is a problem that everyone who studies probability should be familiar with. That's called the birthday problem. It's a very natural problem.

**[00:00:25](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=25s) · Blitzstein.** Some of you have seen it, I'm sure, but it's very, very surprising to most people the first time that they see this result. And I wanted to talk about how to think about, even if you've seen it before, I wanted to talk more about how to think about the problem. So the birthday problem is very simple to state. The problem is just you have a group of people at a party or something and you want to know how likely is it that two people have the same birthday? Maybe three people have the same birthday,

**[00:00:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=56s) · Blitzstein.** maybe there are several pairs that have the same birthday. But how likely is it that you can find at least one pair of people who share the same birthday? Because if it's a large party, then no one would be surprised. But if there's a small number of people, most of you will think that that's a pretty big coincidence. So we want to know, for example, we might want to ask, how many people do you need in order to have at least a 50-50 chance that two people have the same birthday? We want to answer questions like that.

**[00:01:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=86s) · Blitzstein.** So that's called the birthday problem. So just to state it in general, let's say we have k people, and we want to find the probability that two have the same birthday. Not a specific two, of course, but that in that group that you can find two with the same birthday. Well, we need to make a few assumptions about birthdays before we can actually solve this.

**[00:01:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=116s) · Blitzstein.** Was anyone here in this room born on a February 29th?

**[00:02:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=120s) · Audience.** [A response is indicated by the lecturer’s follow-up. Words could not be established.]

**[00:02:01](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=121s) · Blitzstein.** [unclear in audio] You were? Yeah. Okay. Well, will you be offended if I exclude February 29th? Okay. So we have permission to exclude February 29th. You know, it's a hassle. We can do this problem dealing with leap years if we really want, but it's a hassle. February 29th is less likely than any other day, so I don't want to treat it as 366 days in a year. But we want to use 365. It's not going to make that much of a difference. It's pretty rare.

**[00:02:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=149s) · Blitzstein.** We have a large enough class, you know, at this point, but you know how to compute the probability that at least one person in this room has February 29th. Well, now we know the probability is one. Before that, we didn't know. You can compute that probability if you know how many people are here as a large class. Okay, well anyway, but I got permission

**[00:02:54](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=174s) · Blitzstein.** just for simplicity. And we're going to assume that the other 365

**[00:03:01](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=181s) · Blitzstein.** days are equally likely. So, I mean, that seems like a plausible assumption. It sounds plausible to assume the other 365 days are equally likely. That's an empirical question. not a mathematical question, is that true or not?

**[00:03:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=209s) · Blitzstein.** If you look at data on this, it's actually not exactly true. There are seasonal effects, which kind of strangely differ in different countries of different seasonal effects. There are more babies born nine months after a holiday. And you can try to figure out why. Not a huge difference, but there are some small differences. But anyway, we're going to assume they're equally likely. Okay, and we're also going to assume independence.

**[00:03:58](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=238s) · Blitzstein.** Later we're going to talk more about the formal definition of independence. I'm going to say independence of births. Later we'll talk more about the formal definition of independence. But right now I just mean that in the intuitive sense, like for example, if we knew that in this group of K people, if we knew that we had twins, then that's going to change things, right? But I assume that everyone, one person's birthday has no effect on anyone else's birthday. So using the word independent kind of in an intuitive way here. Okay, those are our assumptions.

**[00:04:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=269s) · Blitzstein.** And now we want to find the probability. Well, a lot of the, you know, challenge of this course is just recognizing pattern and structure, right? And this problem, you know, sounds like something we haven't done, but it should start reminding you of some of the homework stuff, right? The courses, the robberies, this is pretty similar to the robberies problem. Just a different, you know, different application, different setting, but it has a similar structure.

**[00:04:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=296s) · Blitzstein.** So therefore, you're all kind of experts at this kind of problem now, and I can do it pretty quickly. [unclear in audio] So first of all, if K is greater

### Chalkboard and formulas

[02:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=120s)–[05:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=300s). The board asks for the probability of a shared birthday among $k$ people, excludes February 29, assumes 365 equally likely days, and assumes independence of birthdays. A match means there is at least one pair with the same day. Individuals can be labeled so that an outcome specifies one day for each person.

<a id="lec03.block002"></a>

## lec03.block002 · The pigeonhole threshold

**[00:05:09](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=309s)–00:09:00** · Guaranteed collision by counting days and people

**Textbook.** 1.4.10 Birthday problem.

### Transcript

**[00:05:09](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=309s) · Blitzstein.** than 365, then the probability is 1.

**[00:05:13](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=313s) · Blitzstein.** [unclear in audio] you [unclear in audio] to [unclear in audio] that, you can [unclear in audio] of this as like a balls and boxes kind of thing. But like, remember I was talking last time about, you know, labeling? We should think of these people as labeled from one to K. We're not going to treat people as indistinguishable particles, right? They're people, they have individuality, okay? So if I want to draw a picture, I'm going to draw 365 boxes, but I'll put a dot, dot, dot, so I don't actually have to draw 365 boxes.

**[00:05:43](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=343s) · Blitzstein.** This is the January 1st box, or bucket, or whatever you want to call it. This is the January 2nd one. This is December 31st. So imagine I had these 365 boxes. And then each person, I'm assuming that the people are labeled. So, but

**[00:06:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=360s) · Blitzstein.** just going to put dots for now. So, you know, this would be the case where three people are born on January 1st, one on January 2nd, two on December 30th, and however many are in between there. So, we'd imagine a situation like this. Okay. Now, if you have more than 365 people, but you only have 365 boxes, then clearly there must be a box with more than one dot in it. Right? Does that seem like intuitively obvious?

**[00:06:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=389s) · Blitzstein.** There's more people than boxes in that case. That's called the pigeonhole principle in math. It's a useful, it's a very simple fact, right? If you have more dots than boxes, then you have to have a box with multiple dots. But it's a useful principle, simple but useful. And, [unclear in audio] so that's the answer when K is greater than 365. And I also want to mention, by the way, that this kind of problem is extremely important

**[00:06:58](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=418s) · Blitzstein.** in computer science, Often you have problems where you have clever ways of storing information in different data structures. And problems happen when two things try to store them in the same way. That's called a collision, and you want to know what's a problem that you're going to have collisions like that. So it's a fun problem to talk about, but it also has a lot of applications in CS and engineering and elsewhere.

**[00:07:24](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=444s) · Blitzstein.** [unclear in audio] OK, well, that was an easy problem of K is greater than And now let's do K less than or equal 365.

**[00:07:39](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=459s) · Blitzstein.** Now, I've asked a lot of people over the years, I've asked a lot of people who have never seen this problem to just guess, just guess intuitively, how many people would you need in order to have a 50-50 chance that there is a birthday match?

**[00:07:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=473s) · Blitzstein.** [unclear in audio] a typical guess is like 150 or 180. Maybe take 365 divided by 2. or something. Some are definitely well over 100. Everyone I've ever asked this question to, if they hadn't seen it before, says something over 100. Okay, so that's the intuition of almost everyone on this, before they've studied it. The answer is 23. So that says if you have 23 people, so that's not,

**[00:08:23](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=503s) · Blitzstein.** I mean, here we have hundreds in this room. We just take a couple rows here. I'm not gonna spend 20 minutes surveying all your birthdays, but if we just took a few rows here, it's extremely likely that there's gonna be a birthday match. So we wanna just see mathematically, first of all, we wanna see mathematically how do you compute that. And then secondly, what's the intuition? How could it be 23, when there are 365 days in a year. But if you have 23 people, which is a small fraction of 365, why is it already 50-50?

**[00:08:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=533s) · Blitzstein.** It's slightly over 50-50, I think it's like 50.7% chance if you have 23 people.

### Chalkboard and formulas

[06:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=360s)–[07:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=420s). Labeled boxes run from January 1, January 2, and so on to December 31. Each dot represents a person placed in the box corresponding to their birthday. If $k>365$, at least one box contains two or more dots, so $P(\text{match})=1$. The guarantee follows solely from the assignment to 365 boxes. At [07:39](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=459s), Blitzstein asks for a prediction for about even odds and says that guesses of 150 or 180 are typical. At [08:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=535s), he gives 23 people and about $50.7\%$ before deriving it.

<a id="lec03.block003"></a>

## lec03.block003 · Count the complement

**[00:09:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=540s)–00:11:17** · Ordered lists and sampling without replacement inside the no-match event

**Textbook.** 1.4.10 Birthday problem.

### Transcript

**[00:09:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=540s) · Blitzstein.** [unclear in audio] let's find the probability of a match. Now, it's a little bit easier to work with the complement first. So, let's find the probability of no match. Then we can always do one minus that to get the probability that there's at least one match. So, that's often a useful strategy. You want to think about, is it easier to find the probability of the event or the complement of the event? In this case, it's easier to do the complement. Okay, now, we're going to [unclear in audio] a [unclear in audio] bit of a [unclear in audio] Now this is really similar to homework, so I'll just do this quickly.

**[00:09:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=570s) · Blitzstein.** We're just going to use the naive definition of probability. That's justified because I assumed equally likely.

**[00:09:36](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=576s) · Blitzstein.** [unclear in audio] so that an omnidator, we immediately know that an omnidator is 365 to the k. It's just immediate from the multiplication rule. Numerator is just imagine the people coming into the, [unclear in audio] that we've given each person an ID number and imagine that they're coming to the party one by one in order of their ID number. That's the easiest way to think about it. First person could have any birthday, 365.

**[00:10:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=600s) · Blitzstein.** Second person could have any birthday that's not the same as the first person, so that's 364. Multiplication rule again, so this is very, very straightforward from what we've done already. Next person could be any birthday except the first two, so 363, and so on, so you just multiply. And the only thing you have to be careful about is to make sure you have the correct number of terms here. If k equals 1, the probability of no match should be 1, because if k equals 1, the probability of no match should be 1. There's only one person that there's no one to match with.

**[00:10:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=630s) · Blitzstein.** So this is going to be 365 minus k plus 1. It'll be really messed up if we forget the plus 1. That's another one, the most common mistakes in programming is to be off by 1 and not being careful about the number of terms. So I want to have k terms here because there are k people. So that's going to be 365 minus k plus 1.

**[00:10:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=656s) · Blitzstein.** So we're already done with the problem, so this was easy. I did it quickly because you've done similar stuff at this point. So if you compute the, well, there are ways to [unclear in audio] this, to approximate this in terms of an exponential, and we'll talk about some of those approximations in a later lecture. But for now, this is something obviously you wouldn't do by hand, but something

### Chalkboard and formulas

[09:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=570s)–[11:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=660s). For $1\le k\le365$, count ordered birthday lists. The board divides the number of ordered lists with no repeated day by the number of all ordered lists:
$$
P(\text{no match})
=\frac{365\cdot364\cdot363\cdots(365-k+1)}{365^k}.
$$
Thus $P(\text{match})=1-P(\text{no match})$. The denominator allows every day at each position. The numerator restricts the allowed entries at each position as previous distinct days are used.

<a id="lec03.block004"></a>

## lec03.block004 · Check the surprise by counting pairs

**[00:11:17](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=677s)–00:17:40** · Collision probabilities and the number of potential matches

**Textbook.** 1.4.10 Birthday problem.

### Transcript

**[00:11:17](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=677s) · Blitzstein.** you can do very easily on a computer or a calculator. And if you do the computation, what you get for the probability of a match, in a few cases. Well, as I mentioned, it's a little above 50%. So this is 50.7% if n equals 23, k equals 23.

**[00:11:43](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=703s) · Blitzstein.** So that's the first case where it exceeds 50%. Now let's just look at a couple other cases. cases, if k equals, say, 50, so a little more than double of 23. So obviously, it's going to be more likely.

**[00:11:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=719s) · Blitzstein.** The question, though, is how much more likely? Well, if you do the computation, you'll find that with 50 people, there's a 97% chance. So, it goes way up. And 50 people, again, that's way, most people's intuition was that with 150 people, it's still not even going to be 50-50. This says that with only 50, not 150, it's 97% likely. And suppose that we had 100 people. Well, 100 people, [unclear in audio] had 100 people.

**[00:12:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=746s) · Blitzstein.** [unclear in audio] a fairly large number, but it's still less than a third of 365. It's not an enormous number. With 100 people, it's 99.999 something. I'll just say greater than 99.999%. I think it's 99.999 for, but maybe there's another nine in there. So it's at least 99.999% likely with 100 people.

**[00:12:52](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=772s) · Blitzstein.** Okay, so that's the result of the birthday problem. But I want to, you know,

**[00:12:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=779s) · Blitzstein.** I mean, mathematically, this is basically something that's hard to argue with. If anyone wants to argue, feel free, but your argument will be futile. This is, this is, this is, this is, kind of, unobjectionable, but it's not that intuitive yet. Like, how could, I mean, this is, you know, this is just correct. And you've, you've done similar problems now, but how could it get 100 people 99.999% likely? How could that be? So I want to talk a little more about the intuition.

**[00:13:31](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=811s) · Blitzstein.** The basic intuition is that looking at k is sort of the, is intuitive, is just like how many people. That's actually not the most relevant quantity here. The more relevant quantity is not k, but $\binom{k}{2}$. There are k people, but there are $\binom{k}{2}$ pairs of people. So that's the more relevant thing to be looking at. $\binom{k}{2}$ is K, K minus 1 over 2.

**[00:14:02](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=842s) · Blitzstein.** And for example, if we do 23 choose 2, so we said that it's just above 50% if you have 23 people. 23 choose 2 is 23 times 22 divided by 2, 23 times 11. Does everyone know how to easily multiply by 11? Add the 2 and the 3 and put it in the middle, 253. So with 23 people, there are 253 pairs of people. And now it's sounding a little more plausible, I think.

**[00:14:32](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=872s) · Blitzstein.** With 23 is a fairly small number. With 253, that's a lot of possible pairs. Any one of those pairs, they may have the same birthday. So now this is getting closer to the order of 365, where it seems more plausible at that point. So we'll come back to later in the course some more complicated versions of this.

**[00:15:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=900s) · Blitzstein.** So this one is straightforward at this point. But suppose we asked another question. Suppose, you know, because we're talking about coincidences. And if two people have birthdays that are one day apart, they also might find that a bit of a coincidence. It's not as surprising as having the same birthday. But it's like, oh, my birthday is the day after yours. That's a little bit surprising. So if we ask the same question,

**[00:15:24](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=924s) · Blitzstein.** [unclear in audio] instead of saying they have to have the same birthday, it's the same or off by one, then the 23 reduces to 14. And that again surprises, mostly people, I think. With 14 people, there's a better than 50, 50 chance. The two of them have the same birthday, or just one day apart. Now, if you want to prove that result about the 14, it's much more complicated than this. You can try to do this and say, well, this should

**[00:15:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=953s) · Blitzstein.** It should be 363 instead of 362 or 362 or something because I'm avoiding that day

**[00:15:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=959s) · Blitzstein.** and the day before and the day after. So I guess you would try to subtract three from that. But then it doesn't work. Because you're filling in the year and you kind of have these gaps that you can't just multiply all these. That's a much harder problem. And later in the course we'll come back to ways to approximate more complicated problems like that. So the basic idea here is coincidences. There's a saying that the biggest coincidence of all would be, if there were no coincidences.

**[00:16:28](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=988s) · Blitzstein.** You think of all the possible coincidences that there could ever be in the world as a mind-boggling number of possible coincidences. So some of them are going to happen. And what this is saying is it's only 23 people. That's 253 coincidences that could have occurred. So it's not at all surprising. So that's the birthday problem. And I also want to mention there's a very nice applet. There's a link on the course website

**[00:16:54](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1014s) · Blitzstein.** [unclear in audio] with like probability by surprise, Applet developed at Stanford.

**[00:17:01](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1021s) · Blitzstein.** [unclear in audio] to [unclear in audio] It helps build intuition, I think, by running a simulation.

**[00:17:06](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1026s) · Blitzstein.** [unclear in audio] can easily find birthday problem [unclear in audio] Try it for yourself. Run simulations and see how the matches are coming. It seems only 23 people, but you can build some intuition that way. But that's one way to think of it. All right. So that's the birthday problem. So now let's come back to the non-neive definition of probability.

**[00:17:35](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1055s) · Blitzstein.** And I'll just remind you, because we only did it quickly, and it's easy to state

### Chalkboard and formulas

[12:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=720s)–[16:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=960s). The board gives these approximate figures.

| $k$ people | $P(\text{match})$ shown on the board |
|---:|---:|
| $23$ | $50.7\%$ |
| $50$ | $97\%$ |
| $100$ | $99.999\%$ |

At [15:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=900s), the board compares those figures with
$$
\binom{k}{2}=\frac{k(k-1)}2,\qquad
\binom{23}{2}=\frac{23\cdot22}{2}=253.
$$
The displayed percentages use the board's rounding. Direct evaluation gives about $99.999969\%$ for $k=100$. The pair count explains why the probability grows quickly. It measures opportunities for overlap and serves a different purpose from the exact probability calculation.

<a id="lec03.block005"></a>

## lec03.block005 · Recall the probability axioms

**[00:17:40](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1060s)–00:22:42** · Normalization, countable additivity and the disjointness condition

**Textbook.** 1.6 Non-naive definition of probability.

### Transcript

**[00:17:39](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1059s) · Blitzstein.** again. We only need two axioms. One, so we're defining this. Remember, we have the sample space, and we have a function p. p stands for probability. It's a pretty good notation. And there are only two axioms.

**[00:17:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1073s) · Blitzstein.** [unclear in audio] is that probability of the empty set is 0, and the probability of the full

**[00:18:02](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1082s) · Blitzstein.** [unclear in audio] And secondly, so this says that the empty set is an event. And if you're not yet clear on how to think of events as sets, then you really want to master that as soon as possible. The empty set is an event, but it's an event that can never occur. We give it probability zero. The full sample space is an event that always occurs. It's guaranteed. So just by convention, we want for impossible events to have probability zero and events that are certain we

**[00:18:31](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1111s) · Blitzstein.** We want to have probability 1 by convention. And then there's only one other axiom, which is the fact that the probability of a union,

**[00:18:47](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1127s) · Blitzstein.** this could be a finite union where I go from n equals 1 up to m, say, or up to infinity either way. I'm just going to write it this way because it's more general. But you shouldn't know that this also applies in

**[00:19:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1140s) · Blitzstein.** the finite union case equals the sum of p of [unclear in audio] n n equals 1 to infinity. And then there's a very, very important condition that this is if the A1 through A2 and so on are disjoint events. That is, they don't overlap. So that's the key condition. And this should be pretty intuitive. If you think about a Venn diagram,

**[00:19:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1170s) · Blitzstein.** though this is our sample space, S, and I'm not going to try to draw infinitely many, but let's just draw three events. So here we have a1, a2, a3, just three blobs or three ovals. As a first intuition of probability, we can think of probability as area. Later we'll see more sophisticated ways to think about it, but that's fine for now to just think of it as area. So suppose that this rectangle doesn't, it's a little too curtly a

**[00:19:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1199s) · Blitzstein.** rectangle. What doesn't matter? Suppose that the area of this region is one. Think of probability as area. Then all it says is that the union is this, this, and this. The area is this area plus this area. That's it. So that's what the whole thing is saying. And it says we also want to extend that to if we have infinitely many of them. But it's the same idea. [unclear in audio] So that's the axiom. These are the axiom.

**[00:20:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1226s) · Blitzstein.** I mean, I'll write the word axioms here, but it's just, these are the two conditions that P has to satisfy. And this was a big breakthrough. I mentioned before that a big breakthrough in probability was to think of it in terms of sets and events and unions and intersections and things like that. And the other big breakthrough, mathematically speaking, was just writing down these two axioms and exploring that. And Colmogorov was a famous mathematician,

**[00:20:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1256s) · Blitzstein.** who's one of the people most responsible for this.

**[00:21:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1260s) · Blitzstein.** Before we just had these axioms, it was harder to say what's a correct argument and probability, what's an incorrect argument. There were a lot of philosophical debates about what is the meaning of probability, and those debates continue to this day. Those debates in philosophy have continued for hundreds of years. I think in statistics, it's important to think about these foundations.

**[00:21:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1286s) · Blitzstein.** [unclear in audio] issues, what does probability really mean?

**[00:21:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1290s) · Blitzstein.** [unclear in audio] in the real world. It's important, but that's not the main subject for this course. And it didn't lead to as much progress as just having these rules, because basically, from a mathematical point of view, as long as you have a sample space and you have a function p satisfying this and this, and p is a function that takes events as inputs and returns a number between 0 and 1. satisfies this and this. As long as that's true, then we consider p a probability.

**[00:22:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1320s) · Blitzstein.** And every theorem about probability that we do then is applicable. And we don't have to worry about what does it really mean. [unclear in audio] There are different interpretations of probability that people can debate and people can use. But as long as the interpretation satisfies this and this, then we'll be okay. So, just from these two simple rules, we can derive every theorem that's ever been derived about probability. Okay? So let's start with something simple.

**[00:22:27](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1347s) · Blitzstein.** So let's just develop some simple consequences of these axioms. So let's start with something that should also be very intuitive. So I'll just call this properties.

### Chalkboard and formulas

[19:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1170s)–[22:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1320s). The board displays $P(\varnothing)=0$, $P(S)=1$, and
$$
P\!\left(\bigcup_{n=1}^{\infty} A_n\right)=\sum_{n=1}^{\infty}P(A_n)
\quad\text{for pairwise disjoint events }A_n.
$$
Three nonoverlapping circles $A_1,A_2,A_3$ inside the rectangle $S$ illustrate disjointness.

<a id="lec03.block006"></a>

## lec03.block006 · Complement rule from the axioms

**[00:22:42](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1362s)–00:24:50** · Prove the complement rule by a disjoint partition

**Textbook.** 1.6 Non-naive definition of probability.

### Transcript

**[00:22:45](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1365s) · Blitzstein.** Some properties of probability that we can develop quickly from using these axioms. OK? So the first one is very, very simple. The probability of A complement equals one

**[00:23:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1380s) · Blitzstein.** minus the probability of A. OK, so we've already used this fact before, because this fact is something you can see immediately in the case of the naive definition, because we're looking at favorable and unfavorable. So the total number of outcomes equals favorable outcomes [unclear in audio] number of favorable plus number of unfavorable. OK, but this says that this is always true, whether using the naive definition or not. In the picture, it's [unclear in audio] true. It should be intuitively clear, right?

**[00:23:28](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1408s) · Blitzstein.** Because let a1 equal a, a complement is everything that's outside of a1 or outside of a. If the total area is 1, then if this is 0.3, that outside has to be 0.7. So that's intuitively obvious once you look at the Venn diagram. But how do we prove it? Well, proof is very short as well. So we know that one equals the probability of the whole space.

**[00:23:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1439s) · Blitzstein.** That's axiom one. We also know that we can write S as A union A complement. S is the same thing as A, because that's everything that's inside A. That's everything that's outside A. Put those together. That's everything. Now, $P(A)$ union A complement is $P(A)$ plus $P(A)$ complement because A and A complement are disjoint. In set notation, we would write that as just saying

**[00:24:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1469s) · Blitzstein.** that their intersection is empty. There's nothing that could be in a and its complement by definition. So they're disjoint. So I'm using axiom 2. That equals that plus that. And that's the same thing we were trying to do. So the proof is just immediate for use axiom 1, use axiom 2, and we're done. OK? All right, so that's property 1. I'm calling it.

### Chalkboard and formulas

[24:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1470s). Since $A\cap A^c=\varnothing$ and $S=A\cup A^c$,
$$
1=P(S)=P(A\cup A^c)=P(A)+P(A^c),\qquad P(A^c)=1-P(A).
$$

<a id="lec03.block007"></a>

## lec03.block007 · Monotonicity

**[00:24:50](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1490s)–00:27:55** · Use a disjoint decomposition and nonnegativity

**Textbook.** 1.6 Non-naive definition of probability.

### Transcript

**[00:24:50](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1490s) · Blitzstein.** No one else calls it property 1, but property 1 for today. Property 2. Another useful fact,

**[00:25:01](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1501s) · Blitzstein.** if A is contained in B, so A and B are events, but this event is inside of this event. In words, we would say that what this relationship means is that if A occurs, then B occurs. So this is a larger event. Then, $P(A)$ is less than or equal to $P(B)$.

**[00:25:31](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1531s) · Blitzstein.** Again, this is obvious intuitively in terms of the Venn diagram, because it says like B is like a bigger oval containing the smaller one, it has a bigger area. That's obvious from the picture. But that's not a formal proof, and we want to prove this fact.

**[00:25:47](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1547s) · Blitzstein.** [unclear in audio] so let's just quickly prove this using the axioms. So the proof would go, well, I'm still going to draw a little picture for some intuition. Here's A, and here's B.

**[00:25:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1559s) · Blitzstein.** B is this bigger thing that contains A. Now, I'm going to think of B as being split into two parts. There's A, and then there's this ring of stuff that's in B that's not in A. So I'm going to decompose B into two parts. So I'm going to think of B as A union with this ring. This ring is the stuff that's in B that's not in A. So I'd write that as B intersect A complement.

**[00:26:27](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1587s) · Blitzstein.** The stuff that's in B that's not in A. And this is disjoint. That is A is disjoint from this. That's just saying that A is disjoint from this ring. So these are disjoint. So therefore we know that $P(B)$ equals $P(A)$. It's just immediate from axiom two. $P(B)$ is $P(A)$ plus $P(B)$ intersect A [unclear in audio]

**[00:26:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1615s) · Blitzstein.** And probability by definition probability has to be non-negative, so you're adding something here, adding something non-negative, so this is at least $P(A)$. So that's the end of the proof. So it's just almost immediate from the axiom, too. Question?

**[00:27:15](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1635s) · Audience.** [The lecturer pauses for a question. His reply concerns nonnegativity. The question is faint.]

**[00:27:17](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1637s) · Speaker uncertain.** Probably not supposed to be negative. [wording uncertain]

**[00:27:18](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1638s) · Blitzstein.** Well, I didn't write that. I wrote that yesterday. P is between, you can call that an axiom. If you want, in that case, call this axiom zero. I stated that last time. I didn't write it again this time. The reason I didn't write it as one of the axioms is if you're writing out in full, you would say p is a function from,

**[00:27:40](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1660s) · Blitzstein.** [unclear in audio] on events and taking values between zero and one such that this and this. But if you want to consider that an axiom, you can't. It's assumed that probably is always between zero and one by assumption. OK. So those are two simple

### Chalkboard and formulas

[26:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1560s)–[27:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1650s). An oval $A$ lies inside $B$ and the remaining portion of $B$ is marked. For $A\subseteq B$,
$$
B=A\cup(B\cap A^c),\qquad
P(B)=P(A)+P(B\cap A^c)\ge P(A).
$$
The two pieces are disjoint and $P(B\cap A^c)\ge0$. At [27:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1646s) he calls the range condition $P(E)\in[0,1]$ an optional “axiom zero” in response to a question.

<a id="lec03.block008"></a>

## lec03.block008 · Disjointification for a union of two events

**[00:27:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1675s)–00:34:03** · Proof of the two-event inclusion–exclusion formula

**Textbook.** 1.6 Non-naive definition of probability; 1.6.3 Inclusion-exclusion.

### Transcript

**[00:27:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1675s) · Blitzstein.** properties. Let's do one that's a little more complicated and also very very very useful And that's, the question is, how do we get the probability of a union? Sorry, the boards are pretty squeaky. So this is property three. How do we get the probability of a union? Now we know that if A and B are disjoint, we can just do $P(A)$ plus $P(B)$, okay? But if you think about the Venn diagram again,

**[00:28:24](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1704s) · Blitzstein.** [unclear in audio] here's A, here's B, and here's the intersection. Intuitively, if we want the area, what we should do is add the area of A plus the area of B, but then we've double counted the stuff in the intersection and we subtract that off again.

**[00:28:46](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1726s) · Blitzstein.** [unclear in audio] So we're going to prove that that is, in fact, the correct way to do it, whether or not the Venn diagram picture is applicable or not, that suggests the intuition and then let's prove the result. And then I'll do an example of how you use this. We'll be using

**[00:28:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1739s) · Blitzstein.** this kind of thing a lot, because we often want the probability of a union. And we're not necessarily so lucky as to have disjoint sets. So we want to know what happens if they're not disjoint. OK, and the result is that we can add up the probabilities, but we've double counted the intersection. So we subtract the probability of the intersection. OK, so let's prove that.

**[00:29:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1770s) · Blitzstein.** Well, again, let's think of it, kind of a strategy here, when you're confronted with a problem like this, and you don't know how to prove it, a strategy to use would be, we know we have to somehow apply these axioms, but this, and axiom two is the most important one, but this only applies when they're disjoint, So somehow we have to make things disjoint, right? So that's the strategy. So I'm going to write $P(a)$ union

**[00:29:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1799s) · Blitzstein.** B in a different way. Right here, I can't apply axiom 2 because they're not disjoint. So I'm going to write it in a disjoint way. I call this disjointification. And I think I coined that word, but I don't know. So we're going to do disjointification. I'll write the word. I'll probably regret this because it's a long word. I'll try to write it fast. So we're going to do disjointification. We're going to take A union B and we're going to try to write it disjointly. So how do we do that?

**[00:30:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1826s) · Blitzstein.** [unclear in audio] while we take A, and then we take everything in B that we did not already have in A. So it's A union B intersect A complement. So that looks similar to that. The only difference is there, we were assuming that A is contained in B. And here, this is completely general. A and B are just any two events. So it says we take A, and then everything in B, we need that.

**[00:30:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1855s) · Blitzstein.** but we don't need the stuff that we already had from A, so we're excluding it. Alright? this and this are disjoint, so we can immediately apply Axiom 2, and we get $P(A)$ plus $P(B)$ intersect A complement. Now, that's still not yet clear why is that the same as this. So here we use another proof strategy that I

**[00:31:22](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1882s) · Blitzstein.** [unclear in audio] wishful thinking. So I wish, I'm going to put a question mark here. It's very, very bad practice to just start writing things you wish as equality without justification. But it's OK if you put a question mark. I'm going to put a question mark here, $P(a)$ plus $P(b)$ minus $P(a)$ intersect b. I wish this is true.

**[00:31:49](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1909s) · Blitzstein.** Okay, now I know this is true, but I'm pretending I don't yet know this and I want to see whether it's true, okay? So that's my wish.

**[00:32:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1920s) · Blitzstein.** Now I'm going to try to compare this and this. Well, let's see, $P(A)$ is the same as $P(A)$. That's okay. So, this will be true if and only if this term is the same as this difference. So, this is equivalent to, I'll just rewrite that as this equals this minus this, but it's going to be easier to write it without the minus sign. So, I'm going to move the $P(A)$ intersect B over there. So, that's equivalent to saying this.

**[00:32:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1946s) · Blitzstein.** at $P(a)$ intersect b plus $P(b)$ intersect a complement equals $P(b)$. I just said for this to be true, what we want is for this to equal this difference. And then I just move that to the other side of the equation. OK, now we just have to check, is this true? Well, yes it is. This is true.

**[00:32:52](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1972s) · Blitzstein.** It's immediate by axiom two because this is true because

**[00:33:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1980s) · Blitzstein.** [unclear in audio] A complement, and I'll write it this way, A and B and A complement and [unclear in audio] are disjoint. Because if you had an element in both of these sets, it would be in both A and A complement, that's impossible. So, their disjoint and their union is B. Because, Because what we did was chopped B up into two parts.

**[00:33:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2010s) · Blitzstein.** We split B into two cases. We have the part of B that's in A, and we have the part of B that's not in A. So there's two disjoint cases. So that's the end of the proof. So this rule is a simple case of what's called inclusion, exclusion. And let's do a more general version of inclusion, exclusion. And then I'll talk a little bit about why it's called that. Then we'll do an example of inclusion, exclusion. Okay?

**[00:34:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2040s) · Blitzstein.** So here's the general inclusion

### Chalkboard and formulas

[30:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=1830s)–[34:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2040s). The board labels the method “disjointification.” The Venn diagram shows overlapping $A$ and $B$. Separate the full union into $A$ and the part of $B$ outside $A$:
$$
P(A\cup B)=P\bigl(A\cup(B\cap A^c)\bigr)=P(A)+P(B\cap A^c).
$$
Likewise, $B$ is the disjoint union of $A\cap B$ and $A^c\cap B$, so
$$
P(A\cap B)+P(B\cap A^c)=P(B).
$$
Substitution gives $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

<a id="lec03.block009"></a>

## lec03.block009 · From three events to inclusion–exclusion

**[00:34:03](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2043s)–00:38:20** · Alternating corrections for repeated counting

**Textbook.** 1.6.3 Inclusion-exclusion.

### Transcript

**[00:34:03](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2043s) · Blitzstein.** -exclusion formula. It looks ugly, but the idea is pretty simple. So I just want to extend that to the case where we have more than two events. So let's do the case with three of them first. $P(A)$ intersect B, sorry, A union B union C equals, and draw another little diagram.

**[00:34:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2066s) · Blitzstein.** Now we have three events, A, B, and C, like draw linking rings kind of thing. And then we want the probability of the union. So we're going to start out just like we did there by adding the individual probabilities. And then we're going to adjust for double counting, things like that. So we're going to do $P(A)$

**[00:34:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2096s) · Blitzstein.** clear just from thinking out the picture that we've added too much,

**[00:35:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2100s) · Blitzstein.** that we've overcounted stuff. So what we have to do is subtract off the intersections. So we're going to subtract off A intersect B, and we're going to subtract off A intersect C, and we're going to subtract B intersect C. Well, now we've subtracted too much. Think carefully about this picture. What happened to the stuff in the triple intersection? Any stuff in the triple intersection? triple intersection, we added it three times, then we

**[00:35:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2130s) · Blitzstein.** subtracted it three times, now we haven't counted it at all. Everything that's not in the triple intersection is correctly accounted for. Stuff that's in the triple intersection we have not counted yet, so we fixed that just by adding this back, A intersect B intersect C. So that's inclusion–exclusion. And you can prove this in a similar way to that. It's more tedious. I'm not going to write out the whole thing. There's also some more clever ways to do it that we might come to another

**[00:35:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2159s) · Blitzstein.** another time. It's completely analogous, just a more tedious version of that. And in general, you can use induction, and I'm not going to write out the whole induction because the idea is exactly the same as this idea. The general case, when we have the union of n events, the general form of inclusion-exclusion,

**[00:36:27](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2187s) · Blitzstein.** If you remember this, then it's really easy to write this down. It looks ugly, but it's the same idea. First, we add up the individual events. Then we subtract the intersections. So I'll just write this subtract i less than j, p of ai intersect aj. I wrote i less than j because then we don't have like a1 intersect a2 and a2 intersect a1, we only want to have that once.

**[00:36:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2216s) · Blitzstein.** And then you add the triple, so it's alternating, just like this is plus minus plus. We then have triple intersections, let's say i less than j less than k, ai intersect aj intersect ak minus dot dot dot. And then the last term is the intersection of everything. And so they're going to be a plus or a minus. And I think it should be negative one to the n plus one, because if we think about the case

**[00:37:23](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2243s) · Blitzstein.** [unclear in audio] n is 2, then we stopped by subtracting. In the case n equals 3, we stopped by adding. So it's negative 1 to the n plus 1. And then the intersection of everything. So hopefully you can see kind of what the intuition is for this. And why is it called inclusion-exclusion? Because just think of this case with three of them, we started by including all of these. But then we've overcounted, so we started excluding stuff. But then we have to adjust the other way. So we start including and excluding and keep

**[00:37:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2273s) · Blitzstein.** [unclear in audio] alternating including and excluding, and it all works out. Okay. Here. This one does not have a summation because there's all n of them. So this is all of them. So there's only one of these. The rest of them will have summations. Okay. So let me do one famous interesting example of inclusion-exclusion. How you can apply this to a

### Chalkboard and formulas

[35:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2100s)–[36:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2160s). Three overlapping ovals show that the center is counted three times by the single-event sum and removed three times by pairwise subtraction. Add it back once:
$$
\begin{aligned}
P(A\cup B\cup C)&=P(A)+P(B)+P(C)\\
 &\quad-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C).
\end{aligned}
$$
[37:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2250s). For $n$ events, the board shows the alternating pattern
$$
P\!\left(\bigcup_{i=1}^{n}A_i\right)=
\sum_{i=1}^{n}P(A_i)-\sum_{i<j}P(A_i\cap A_j)
+\sum_{i<j<k}P(A_i\cap A_j\cap A_k)-\cdots
+(-1)^{n+1}P(A_1\cap\cdots\cap A_n).
$$

<a id="lec03.block010"></a>

## lec03.block010 · De Montmort’s matching problem

**[00:38:20](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2300s)–00:43:14** · Define matches as fixed positions of a random permutation

**Textbook.** 1.6.4 de Montmort’s matching problem.

### Transcript

**[00:38:20](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2300s) · Blitzstein.** problem. This is a very old problem. It goes back to the [unclear in audio]

**[00:38:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2306s) · Blitzstein.** [unclear in audio] what's the guy's name, [unclear in audio] Montmorth problem, which was from 17 something. I wrote it down somewhere. 1713, yeah. And this goes by different names in the literature. Sometimes this is called the matching problem. Usually I'll just call it the matching problem, or I'll call it the

**[00:38:55](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2335s) · Blitzstein.** [unclear in audio] Mortman's problem. I don't actually care if you know the name of the problem. I care that you know the concept. It goes by other names because it's a pretty natural problem that comes up in different contexts. So there are many different ways we could phrase this problem, different forms of the same thing in different disguises. But I'll tell you the original one. Not surprisingly, this originated from considering a gambling game.

**[00:39:24](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2364s) · Blitzstein.** [unclear in audio] lot of different gambling problems. In 1713, probability was still in its infancy, and he was studying some of these gambling problems, which had real practical consequences for gamblers. There was a lot of money at stake in this. That was the motivation. So here's the problem. So consider the following card game. We have a deck of cards now.

**[00:39:52](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2392s) · Blitzstein.** Rather than thinking like Ace of Spades and Seven of Clubs, it's simpler to just assume that the cards are labeled one through n. So imagine that I have a deck of n cards, and each card just has a number from 1 to n on it,

**[00:40:05](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2405s) · Blitzstein.** [unclear in audio] number per card. So we have n cards labeled 1 through n. Here's the problem. So I'll describe the game. And I think they actually played this game back in 1700. Shuffle the cards.

**[00:40:25](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2425s) · Blitzstein.** [unclear in audio] now basically I'm going to flip over cards one at a time. And you're going to count from one to n. Okay, so I'll flip over the first card, you say one. I'll flip over the second card, you say two. Flip over the third card, you say three. That will continue that way. Now if it ever happens that I flipped over a number and you said that same number, you win, otherwise you lose. That's the game. That's what I call it matching because it's like you win if, for example,

**[00:40:53](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2453s) · Blitzstein.** [unclear in audio] example, the seventh card is card number seven. That is the card that's seventh in the deck has the number seven written on it.

**[00:41:01](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2461s) · Blitzstein.** [unclear in audio] Does everyone understand what the game is? Do you want to know what's the probability that that will happen? That there will be at least one card whose position in the deck is the same as the number written on the card. All right, so I'm not going to write out that whole description just now because hopefully you understand what the game is now. So let's find the probability. Well, to find the probability, we need to define some events, right?

**[00:41:22](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2482s) · Blitzstein.** [unclear in audio] By the way, you can try, you know, there's more than one way to solve this problem than you can try to do direct methods. But it's pretty hard to find a way to do this without inclusion exclusion, not impossible. But inclusion–exclusion is the easiest way to solve this, I think. And it's also a good example of it. So we need to define our events. So let's say, let's call it aj, be the event that I'll just say,

**[00:41:51](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2511s) · Blitzstein.** And the event is that card jthcard matches. In other words, the jthcard in

**[00:41:59](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2519s) · Blitzstein.** the deck is numbered as card j. So what we are interested in is the probability of the union. That is just the mathematical expression for the probability that at least one card matches. That's the probability that you win the game by having at least one match. [unclear in audio] So it's pretty hard to do directly, but inclusion–exclusion,

**[00:42:29](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2549s) · Blitzstein.** you know, it looks kind of ugly. So I usually try to find non, when I'm trying to solve [unclear in audio] I usually try to avoid inclusion–exclusion at first. But if I don't think of another method, then I'm going to try this because it's just a very powerful general technique for finding the probability of a union.

**[00:42:44](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2564s) · Blitzstein.** [unclear in audio] So well, we need to do inclusion–exclusion, right? So let's just start writing this out. Luckily, in this problem, we have a lot of symmetry, and we should take advantage of symmetry whenever we can. can. So initially, I would have to write out this sum, but actually, the probability of AJ... Well, let's just kind of do

### Chalkboard and formulas

[39:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2370s). The board titles the example “de Montmort’s Problem (1713), matching problem.” [42:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2550s). In a uniformly shuffled deck labeled $1,2,\ldots,n$, $A_j$ is the event that the $j$th card matches its position. The target is $P(A_1\cup\cdots\cup A_n)$.

<a id="lec03.block011"></a>

## lec03.block011 · Group intersections by symmetry

**[00:43:14](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2594s)–00:46:20** · Count permutations with specified fixed positions

**Textbook.** 1.6.4 de Montmort’s matching problem.

### Transcript

**[00:43:14](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2594s) · Blitzstein.** some kind of scratch calculations.

**[00:43:19](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2599s) · Blitzstein.** [unclear in audio] some scratch work over here. $P(a)$ j, $P(a)$ j is the probability that the jth card in the deck is card j. Now you can do this using naive definition of probability, cuz we're assuming, there's two ways to think of this. One way would be to have $n!$ is the denominator, because we're using a naive definition, we're assuming all permutations of the deck are equally likely. So that'll be fine. But an easier way to think of it is just that it's 1 over n.

**[00:43:49](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2629s) · Blitzstein.** It's 1 over n because all positions are equally likely, all positions are equally likely for the jth card.

**[00:44:06](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2646s) · Blitzstein.** Also, for the card label j. [unclear in audio] So if the car, I'm looking for like the A's, imagine you have 52 cards and I'm looking for the ace of spades. ace of spades is equally likely to be anywhere. So there's a 1 in 52 chance that's in any specific position. So I have to immediately 1 over n. You can also derive this using the naive definition with an n

**[00:44:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2670s) · Blitzstein.** [unclear in audio] e to the n minus 1 factor over n factor, that we get the same thing. Notice this does not depend on j. That's what saves us here. If we had some complicated thing involving j and n here, then we're going to have to do a summation. But there's no j here. So that means we're just going to multiply this by n. Now let's do p of a1 intersect a2. So I'm using symmetry. I could have written ai intersect a j where i0 [unclear in audio] j, but I may as well for concrete and let's pick one

**[00:45:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2700s) · Blitzstein.** and two. Let's just think about what this is. Here I will do the naive definition. There are $n!$ possible permutations of the deck of cards. Now, what does this event say? It says that the card on top of the deck has a one on it. The card that's second has a two on it. The other n minus two cards can be in any order whatsoever. But so ever. So for the rest of them, it's n minus 2 factorial. And we can either leave it this way,

**[00:45:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2730s) · Blitzstein.** or we can cancel some stuff out and write this as 1 over n n minus 1. Because everything else cancels. And continuing in this way, if we want p of a1 intersect, blah, blah, blah intersect. Let's say Ak. Well, what that says is that the first k

**[00:45:56](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2756s) · Blitzstein.** [unclear in audio] are exactly one up to k. The remaining n minus k cards can be in any order whatsoever, so the denominator is still $n!$, the numerator is n minus $k!$. All right? So that looks kind of messy. But the nice thing is that we have symmetry, so this will work, [unclear in audio] know, whatever choices you put there. [unclear in audio]

### Chalkboard and formulas

[44:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2670s)–[46:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2760s). Symmetry gives $P(A_j)=1/n$ because the card labeled $j$ is equally likely at every position. In the two-position case, the board fixes cards 1 and 2 and permutes the rest:
$$
P(A_1\cap A_2)=\frac{(n-2)!}{n!}=\frac1{n(n-1)}.
$$
For $k$ distinct specified positions the same count is $(n-k)!/n!$.

<a id="lec03.block012"></a>

## lec03.block012 · Evaluate the matching probability

**[00:46:20](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2780s)–00:48:54** · Group terms by intersection size and recognize the Taylor series

**Textbook.** 1.6.4 de Montmort’s matching problem; A.8 Taylor series (approximate).

### Transcript

**[00:46:19](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2779s) · Blitzstein.** So now let's just quickly apply inclusion-exclusion. We start by adding up these ones. And there's n of them. So it's n times 1 over n. Now we add the next one. How many of these are there? Well, there's n choose two of these terms, except we're subtracting now because we alternate. And there's n choose two. But I'm going to write n choose two as n, n minus 1 over 2

**[00:46:48](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2808s) · Blitzstein.** times that thing, 1 over n, n minus 1. So it's 1-2. And let's just do one more term, and then you'll get the idea. And choose three,

**[00:47:00](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2820s) · Blitzstein.** I can also write it as this way over $\binom{n}{3}$ is N, N minus 1, N minus 2 over 3 factorial. I can think of this as 2 factorial if I want. Times, and then whatever this thing is, in this case, well, it looks like N, N minus 1, N minus 2. So you actually see something really nice happens, which is you have N, N minus 1.

**[00:47:26](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2846s) · Blitzstein.** n and n cancels, n and n minus 1 cancels, n and n minus 1. Everything is basically canceling here. And what is left is these numbers, that's minus dot dot dot. So what this then works out to, it's going to look like this alternating sum. But I'll just say what it is approximately is 1. So it's 1 minus $1/2!$ plus $1/3!$.

**[00:47:57](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2877s) · Blitzstein.** minus one over four factorial plus blah blah blah, blah. This is actually equal at this point. Okay, and then the last term is whatever it is, negative 1 to the something over 1 over $n!$. Just get whatever the pattern is for the last one. I'm gonna make sure I got the last term right. And so, yeah, so this is plus $(-1)^n/n!$. I'm just following this same pattern here.

**[00:48:27](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2907s) · Blitzstein.** Okay, this looks messy, that's the exact answer. I know we're out of time, but this is the end, because this, we can immediately say, this looks familiar. This looks ugly, but it looks familiar, right? This should remind you of the Taylor series for e to the x. So in fact, this is approximately 1- 1 [unclear in audio] e.

**[00:48:44](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2924s) · Blitzstein.** [unclear in audio] we're gonna see this number 1 over e a lot in this class. Seems like this problem has nothing to do with e, but here e comes up just because we have this sum. Okay, so have a good weekend.

### Chalkboard and formulas

[47:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2850s)–[48:30](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2910s). There are $\binom nk$ intersections of $k$ different specified match events, each with probability $(n-k)!/n!$. Each group therefore contributes magnitude $1/k!$:
$$
P\!\left(\bigcup_{j=1}^n A_j\right)
=\sum_{k=1}^n(-1)^{k+1}\binom nk\frac{(n-k)!}{n!}
=1-\frac1{2!}+\frac1{3!}-\frac1{4!}+\cdots+\frac{(-1)^{n+1}}{n!}.
$$
**Editorial sign check.** The board at [48:45](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2925s) gives $+(-1)^n/n!$ for the final term. The alternating sequence that begins with $+1/1!$ requires $+(-1)^{n+1}/n!$, as in the second edition, Example 1.6.4. For instance, for $n=2$ only one of the two permutations has a match, and the formula must yield $1-1/2!$.

At [48:40](https://www.youtube.com/watch?v=LZ5Wergp_PA&t=2920s), Blitzstein recognizes the Taylor series for $e^x$ at $x=-1$ and gives $1-1/e$ as the approximation. Equivalently,
$$
\lim_{n\to\infty}P\!\left(\bigcup_{j=1}^n A_j\right)=1-e^{-1}\approx0.6321.
$$
The finite sum is exact. The limit explains the approximation for large $n$.

## Quality and coverage

**Source and verification.** The local recording was `Lecture 3_ Birthday Problem, Properties of Probability _ Statistics 110[640x480]_[get-from.net].mp4` (2934.35 seconds). The English audio was processed locally with faster-whisper `base.en` in 49 windows. Selected windows were checked with `small.en` and the board was checked using 30-second contact sheets and selected close checks. The timecodes refer to the local recording. The checked audio windows start at 08:00, 43:00, 48:00.

49 source windows decoded across 00:48:54. The recognition output contained about 7,758 words before editorial cleanup.

- Machine-assisted transcription with selective verification. Individual words and overlapping speech can remain inaccurate.
- Board reviewed through sampled frames. Occlusion, off-camera writing and faint handwriting limit recovery.
- Speaker attribution is selective. Not all audience utterances can be isolated.
- Book references identify the nearest topic in the second edition. Video and book can use different examples or order.
