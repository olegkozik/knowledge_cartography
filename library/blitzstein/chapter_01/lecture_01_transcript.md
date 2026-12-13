# Harvard STAT 110 · Lecture 01 · Probability and Counting

Joseph K. Blitzstein · [Harvard recording](https://www.youtube.com/watch?v=KbB0FjPg0mw) · Local duration 00:46:28

[Course profile](pedagogical_profile.md)

English transcription from the local audio. Chalkboard reconstructions follow each speech block. The board text and mathematical clarifications are editorial annotations. The chapter references are to Blitzstein and Hwang, *Introduction to Probability*, [2nd edition](https://probabilitybook.net/).

Speech labels are based on recognizable conversational turns. “Speaker uncertain” marks audience-area speech or a turn whose speaker could not be established. “Unclear in audio” marks apparent recognition problems. Timecodes locate the original audio approximately to the displayed second.

<a id="lec01.block001"></a>

## lec01.block001 · Strategic practice and pattern recognition

**[00:00:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=0s)–00:01:03** · Practice design and mathematical strategy

**Textbook.** Course-specific material.

### Transcript

**[00:00:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=0s) · Blitzstein.** And the reason I call it strategic practice is kind of that they're going to be grouped by theme. Like, these are problems that help you practice this topic. These are problems that help you practice that topic and so on. Which was like, you know, as I said, I'm a chess player and my favorite chess tactics books, they'll start out with like a chapter on pins and then a chapter on forks and chapter on skewers. Or you're just practicing individual chess tactics. And then towards the end, you get the chapters that mix everything together and you don't know whether it's going to be a fork or a pin or a skewer.

**[00:00:29](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=29s) · Blitzstein.** Well, you know, like on an exam, I'm not going to tell you whether it's a fork or a pin or a skewer. But, you know, by doing a lot of problems, you're going to be improving your pattern recognition skills. So a lot of this course is about pattern recognition, and that just takes practice, right? You have to practice as much as you can, so the more practice problems you do, the better. Right? I'm not trying to torture anyone with a lot of problems, but as I said last time, this is a difficult course.

**[00:00:57](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=57s) · Blitzstein.** And the best way to learn it is just by doing a lot of problems.

### Chalkboard and formulas

No mathematical diagram in the sampled frames.

<a id="lec01.block002"></a>

## lec01.block002 · How to write up a solution

**[00:01:03](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=63s)–00:04:43** · Exposition and justification

**Textbook.** Course-specific material.

### Transcript

**[00:01:03](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=63s) · Blitzstein.** So anyway, those are there. That also serves, if you look at the solutions to these strategic practice problems, it also, you can think of that as kind of an example of what ideally I would like to see on the homework. So when you're writing up your homeworks, what I don't want to see is like, the kind of thing I see sometimes, You have $x+3=4$, and then you kind of decide to subtract 3 from both sides.

**[00:01:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=90s) · Blitzstein.** Minus 3 equals 1, and then I need to square it for some reason. Well, 1 squared is still 1, so that's okay. Then add 7 equals 8. Put a box around it, then that's the answer. That's what you should not do. So what you should do is actually have words and sentences. Just because this is a mathematical class doesn't mean you shouldn't be using English and explaining

**[00:01:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=119s) · Blitzstein.** things as well as equations. So I'd like you to be as clear and detailed as possible in just fully justifying your answers, right? Like if the answer is 42, well, the TF knows that the answer is 42. The question is, what reasoning led you to think that? So clarity is a good word. And I'd even say honesty.

**[00:02:31](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=151s) · Blitzstein.** I hate it when students kind of like have very, so we say sloppy argument that I think the answer should work out to 12. And so just like, you know, put in some stuff somewhere and write in a very messy way and come up with 12, put a box around it. That's very bad. So just, you know, if you don't understand something,

**[00:02:52](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=172s) · Blitzstein.** [unclear in audio] then I'd much rather that you, well of course, try to talk to people and figure it out, but rather we say you don't understand it, then try to make something up like random gibberish.

**[00:03:06](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=186s) · Blitzstein.** I always think of it as like, you know, if I were considering hiring you to build a bridge for me, and thinking of three possibilities, like either, if you just tell me, here's the specifications, you do this, this and this, I'm not going to have much confidence if you just say that that's the answer. I'm not going to have blind faith, even if you've successfully built bridges before, I want to see why this is going to work.

**[00:03:32](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=212s) · Blitzstein.** On the other hand, if you tell me a bridge design and it collapses, do you think I'd prefer that or would I prefer if you tell me you don't know how to build the bridge? If you tell me you don't know how to build the bridge, then I would much rather have that happen. So clarity, honesty, and words. words. You may be used in other math classes. You just write all the derivative of x squared is 2x and maybe you don't need to write any words. But I like to see words,

**[00:03:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=239s) · Blitzstein.** justifications, and thinking, not just equations.

**[00:04:04](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=244s) · Blitzstein.** [unclear in audio] so that's the style of the homework, and you can look, as I said, you can look at the strategic practice for some examples of what that should look like. It doesn't mean we're going to be grading based on your grammar and spelling and things like that, and it doesn't mean you have to write a great American novel, but it should be something that you could actually take your homework.

**[00:04:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=265s) · Blitzstein.** [unclear in audio] should be able to actually read it out loud, and it would actually sound like English, with some equations thrown in. But even equations, you can read out the equations. In principle, you should be able to do that. That's what it should look like. Whereas if you did this, then you just can't read that.

### Chalkboard and formulas

[01:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=90s)–[02:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=150s). Blitzstein writes an equation beginning with $x+3=4$ and appends an unexplained chain that ends in a boxed $8$. The spoken example subtracts $3$, squares $1$, and adds $7$. The chain is a deliberately bad write-up. The board contrasts it with the words “Words, sentences, clarity, honesty.”

<a id="lec01.block003"></a>

## lec01.block003 · Course logistics and transition

**[00:04:43](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=283s)–00:06:30** · Course logistics

**Textbook.** Course-specific material.

### Transcript

**[00:04:43](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=283s) · Blitzstein.** So homework's due in a week. What else? The review? So the math review handout, I posted before, but I've made a few updates to it. So you can download a new copy of the math review. And hopefully most of that material is review. But you should definitely take a look at everything in there.

**[00:05:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=300s) · Blitzstein.** And then today at two review sessions are Fridays at two in Hall E. Usually these Friday review sections will just be reviewing the week's worth of material. But today's one, which [unclear in audio] is going to be a math review. So kind of dovetailing the math review handout.

**[00:05:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=325s) · Blitzstein.** So again, that's completely optional, but some of you may be rusty on your math and may find that useful. It's supposed to be videotaped. I have no control over when the video is posted, things like that. Usually they're posted fairly soon, but that's not up to me.

**[00:05:42](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=342s) · Blitzstein.** [unclear in audio] that will be available. Okay. Any questions, by the way, about anything about the course that we didn't get to yet before we actually start?

**[00:05:55](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=355s) · Blitzstein.** [unclear in audio] any other announcements, math reviews, strategic practice? OK, oh, and I also want to mention that, so the homework's due at the beginning of class. And there's really no leeway with late homework, because, first of all, it's such a large course. Secondly, I'm going to post the solutions to the homework very soon after you turn them in. But I do drop the two lowest homework scores. So if it's late, it would just become one of your dropped two.

**[00:06:27](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=387s) · Blitzstein.** Okay. All right. So

### Chalkboard and formulas

The board gives the course website and details of the Friday review.

<a id="lec01.block004"></a>

## lec01.block004 · What probability is for

**[00:06:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=390s)–00:15:00** · Motivation and applications

**Textbook.** 1.1 Why study probability? (approximate).

### Transcript

**[00:06:29](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=389s) · Blitzstein.** last time I was kind of quickly mentioning some of the areas where probability is used. I want to very briefly continue my little list and then we'll start with the naive definition of probability which was kind of the historical roots of the subject but we'll quickly want to the naive stage.

**[00:06:53](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=413s) · Blitzstein.** [unclear in audio] to continue my list a little bit. Last time I just mentioned

**[00:07:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=420s) · Blitzstein.** very briefly, in physics, quantum mechanics, it's all probability, genetics. You can't do genetics without probability. And some of the sciences, econ, econometrics, and game theory, and so on. But I want to mention a few of the less obvious applications like history. Well, you might think what is history and probability have to do with each other.

**[00:07:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=446s) · Blitzstein.** I just want to mention very quickly one example, kind of a really famous beautiful example at Maastel, you can look up details if you want online. Maastel and Wallace did some beautiful work studying the Federalist Papers. They were trying to resolve an off, so the Federalist Papers were or crucial documents in the history of the US, how many to do with the ratification

**[00:07:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=476s) · Blitzstein.** of the US Constitution. And there's a lot of

**[00:07:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=479s) · Blitzstein.** disagreement over the authorship, who wrote some of them, so that's an important historical question. So they were using probability, [unclear in audio] things we're going to be doing to address that. And Mosteller was actually the founder of the [unclear in audio] department here. And he was actually my grand advisor, so my advisor's advisor. So I like to talk about Mosteller. I didn't get to meet him. Actually, he died in 2006 and I came here in 2006, so I just missed him. But anyway. It is used in history.

**[00:08:28](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=508s) · Blitzstein.** And I wanted to mention, when I mentioned history, it reminds me that I was also going to say something about pass fail. So if anyone wants to take the course pass fail, I do allow it. The reason is for flexibility is because I trust you to decide what's best for you. Obviously, if you're counting this for concentration credit, you'll have to check with your concentration advisor about whether that would be OK. It's OK with me.

**[00:08:54](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=534s) · Blitzstein.** I don't usually recommend it, but I have had some cases before of students who were really afraid to take the course because they didn't know if they had enough math and they did pass fail. And the story that this reminds me of here is one, I had a history concentrator a few years ago. He had almost no math background, just basic calculus like 1B, so he was scared to take this, but he was interested in learning it.

**[00:09:21](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=561s) · Blitzstein.** So I let him take it past fail and he really loved it. And after that, every single elective he took for the rest of his time here was a stat course. He stayed a history concentrator but did lots of statistics electives. And now he's doing a PhD at Stanford applying statistics to political science and history. So there are examples like that. So there are more and more applications in history and government also. You can check out IQSS at Harvard, Institute for Quantitative

**[00:09:51](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=591s) · Blitzstein.** of social science, just take a look at their web page. If you have any interest in social science and government, look at the IQSS stuff. There's a huge amount of activity there that's at the intersection of statistics, political science, history, government, all come together. Okay, so there are a lot of applications and increasing number of applications in social sciences and even the humanities.

**[00:10:15](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=615s) · Blitzstein.** Last time I mentioned finance very quickly and I wanted to especially recommend STAT 123, which is not offered this year, but it will be offered next year, And probably the following year, the prerequisite is that 110. And it's a very interesting course for many reasons. But I won't talk about it more now. But if you're interested in finance, then you should definitely be interested in this.

**[00:10:42](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=642s) · Blitzstein.** If you're not interested in finance, then don't worry about it. All right. And then one more is gambling. And depending on how cynical you are, you could say that I've I've just repeated myself, but gambling is fun to talk about. Gambling is sort of, well, I mean, it's illegal in a lot of

**[00:11:06](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=666s) · Blitzstein.** [unclear in audio] Most forms of gambling are illegal in most parts of the US and has kind of an unsavory reputation. So I never know if anyone has some strong moral objections to gambling is going to be offended if I talk about gambling. It hasn't happened yet, but let me know if you're offended and I'll try to be more careful about it. But anyway, gambling, I feel justified in talking about

**[00:11:32](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=692s) · Blitzstein.** gambling in stat 110 because gambling is where probability came from. That the historical roots of the subject are exactly in games of chance, gambling. And so it gives me a chance to talk about a little bit of the history. It's also some familiar concrete examples like dice and cards and coins and things like that that people gamble with. So I mentioned the

**[00:12:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=720s) · Blitzstein.** math prerequisite before. I didn't mention the cards prerequisite. You should know what a 52 card deck of cards, you know, like, you know, you should know basically what a standard deck of cards looks like. So if you never, you don't actually have to know how to play poker in this class, but you should be familiar with the deck of cards. If you're, but you can easily learn that if you haven't played any card games before. So this is historically, well motivated.

**[00:12:28](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=748s) · Blitzstein.** And it's also just a source of interesting examples that we can easily explain without getting into a lot of technicalities. And then we can learn things. So there are some early examples. I'm just going to mention Fermat and Pascal in the mid-1650s. And there are other examples as well. But this is arguably the most important historical root of probability.

**[00:12:55](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=775s) · Blitzstein.** So, Fermat, you've probably heard of Fermat's last theorem. He was a

**[00:12:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=779s) · Blitzstein.** famous mathematician and also a lawyer, actually he was a lawyer and a mathematician on the side, not the other way around. Pascal was another very, very famous guy, Pascal's wager, Pascal's triangle, Pascal, there was a programming language before C and so on, very, very famous person. Anyway, they didn't have email back then obviously, so they were writing very long letters back and forth to each other. And most of the letters have survived.

**[00:13:28](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=808s) · Blitzstein.** You can actually find them online if you just look up, you know, Fermat–Pascal correspondence. It's pretty interesting to read their letters back and forth. And they were just writing letters back and forth to each other, analyzing different gambling games. And it's like if you have this gambling game, what's the probability that this will happen? What's the probability that that will happen? And that's all completely new at the time. You know, no one had mathematically derived these rules and how to work with probability. So they were just developing it just by writing letters back and forth discussing gambling.

**[00:13:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=839s) · Blitzstein.** So we will discuss some of those games that they talked about when we get to it. And then I mentioned life at the end last time. I'll come back to that. Life, I like to say statistics is the logic of uncertainty. Math is the logic of certainty. Statistics is the logic of uncertainty.

**[00:14:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=865s) · Blitzstein.** [unclear in audio] Everyone has uncertainty. If you're 100% certain of everything that there's something wrong with you. Everyone has a lot of uncertainties and probability and statistics are how we quantify and update our beliefs and deal with uncertainty. Okay. So that's what this course is going to be about. It's going to be about quantifying uncertainty. All right. So now we can get

**[00:14:55](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=895s) · Blitzstein.** to the naive definition of probability, which was the

### Chalkboard and formulas

[10:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=630s), [13:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=780s), [15:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=900s). The board collects examples from history (Mosteller and Wallace / Federalist Papers), government, finance, and gambling (Fermat and Pascal in the 1650s). A separate line describes statistics as the logic of uncertainty.

<a id="lec01.block005"></a>

## lec01.block005 · Sample spaces and events

**[00:15:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=900s)–00:21:22** · Modeling an experiment, outcomes and events

**Textbook.** 1.2 Sample spaces and Pebble World.

### Transcript

**[00:15:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=900s) · Blitzstein.** origins of the subject. So let me tell you what a sample space is first. Then I'll give you the naive definition. So a sample space just means the set of all possible outcomes of some experiment. And we're going to talk about experiments.

**[00:15:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=926s) · Blitzstein.** [unclear in audio] lot in this class. But you should interpret the word experiment in an extremely broad manner. Experiment can be just anything. Do anything as long as there are certain possible outcomes. So before the experiment, you don't know what's going to happen because there are different possible outcomes, and you don't know which one's going to happen. You do the experiment, and then something happens. So what I just said was very, very general. I mean, that could describe any number of situations.

**[00:15:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=956s) · Blitzstein.** So, sample space is the set of all possible outcomes

**[00:15:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=959s) · Blitzstein.** of an experiment. And we can interpret experiment however we want. So this is a very general concept. All possible outcomes of an experiment. And we might say that it's a random experiment, but I'm not going to use the word random right now because we haven't defined it. I'm just interpreting this very, very generally. [unclear in audio]

**[00:16:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=986s) · Blitzstein.** And then we need one more concept, which is that of an event. And we'll come back to this. But the earlier you start thinking about events, the better. An event is a subset of the sample space.

**[00:16:48](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1008s) · Blitzstein.** And by the way, there's also a one page handout that's on the course webpage called probability and sets or something like that. One of the big breakthroughs in probability that made it possible to actually treat this as a mathematical subject instead of just something more like astrology was the idea of using sets.

**[00:17:11](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1031s) · Blitzstein.** [unclear in audio] so most of you have seen like unions and intersections and things like that, but if you don't know much, you know, like basic facts about set theory like that, I put a short introduction into the review handout, but you know, you definitely need to be comfortable with unions, intersections, and complements in this course. That was a huge breakthrough because before people just kind of tried to like solve probability probability problems by just kind of writing down some stuff that sounded intuitive or reasoning

**[00:17:41](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1061s) · Blitzstein.** by analogy and various heuristics. Most of those heuristics unfortunately turned out to be completely wrong. And we'll talk about some of those famously wrong heuristics later. But even I should mention Isaac Newton. Also slightly later than this roughly

**[00:17:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1079s) · Blitzstein.** roughly around the same time, Isaac Newton is one of the most famous, probably top three most famous mathematician physicists of all time. And there were gamblers who were asking Newton gambling questions as well, because at the time, no one knew how to do probability, so if you were a degenerate gambler and you really needed to know the odds,

**[00:18:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1105s) · Blitzstein.** Then you had to go to someone of the stature of Isaac Newton, Fermat or Pascal to get an answer. That was 300 years ago.

**[00:18:35](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1115s) · Blitzstein.** [unclear in audio] of the cool things is that after a few weeks of stat 110, you will be able to easily do calculations that 300 years ago you would have to consult Isaac Newton with. We will talk about some of Newton's stuff in the next lecture. Newton did the calculation correctly. But even Newton's intuition turned out to be wrong for one of these. It was just a gambling problem about DICE. His intuition was wrong.

**[00:19:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1140s) · Blitzstein.** And so one thing that makes this subject difficult is that we're going to do a lot of things that are deeply, deeply counterintuitive to almost everyone. And I think that makes this a fun subject. It's a lot of fun teaching that [unclear in audio] are a lot of paradoxes we'll talk about [unclear in audio] lot of very surprising results. So to me that makes this more fun than calculus. You know, when you take a calculus class, I've never seen anyone shocked.

**[00:19:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1166s) · Blitzstein.** [unclear in audio] anything. I mean, the fundamental theorem of calculus, which we will need occasionally, is a very cool result. It links differential calculus, the derivatives and integrals are inverse to each other. I mean, that's pretty cool. But it doesn't amaze anyone. It's not that counterintuitive. Statistics is full of counterintuitive stuff, which just means you have to work hard. You have to think hard. And it will become more intuitive. The more you think about it, the more problems you solve.

**[00:19:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1196s) · Blitzstein.** [unclear in audio] at first, a lot of this might seem counterintuitive, even Isaac Newton. OK. So that's why we need to be more mathematically precise about it, because our intuitions can easily be completely wrong in probability. So that's why we need to make it more mathematical. And then, as I said, the breakthrough, mathematically speaking, was to start thinking of events as subsets. OK, so I'm going to draw a lot of like, Venn diagrams in this class.

**[00:20:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1225s) · Blitzstein.** [unclear in audio] I'll call the sample space capital S. And that is just a set. The elements of the set are possible outcomes of the experiment. So if our experiment is to roll two dice, six-sided dice, then there are 36 possible outcomes. We'll actually get to where the 36 comes from in a bit. There's 36 possible outcomes. And then this set would consist of all those outcomes.

**[00:20:52](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1252s) · Blitzstein.** And then an event, let's call it A, is just some subset.

**[00:20:57](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1257s) · Blitzstein.** [unclear in audio] and so there are a lot of, we'll we'll get into this more later, but you should also look at the handout later about probability and sets where we, what the purpose is to connect intuitive ideas about events and make that mathematically precise using unions and intersections and things like that. Okay, so we'll get into that more later. But I just wanted to get this word out there to help us now with

### Chalkboard and formulas

[16:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=990s)–[17:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1020s). A sample space is the set of all possible outcomes of an experiment. An event $A$ is a subset of the sample space $S$, written $A\subseteq S$. [21:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1260s). The board represents $S$ by a rectangle and $A$ by a closed region inside it.

<a id="lec01.block006"></a>

## lec01.block006 · Naive definition of probability

**[00:21:22](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1282s)–00:28:27** · Finite equiprobable outcomes and two coin flips

**Textbook.** 1.3 Naive definition of probability.

### Transcript

**[00:21:22](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1282s) · Blitzstein.** the naive definition of probability. probability. You could also call it the very naive definition of probability. So you can only use this definition when you have strong justification for doing so.

**[00:21:43](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1303s) · Blitzstein.** The definition just says that the probability of an event, of the letter capital P. Throughout this course capital P means probability. So we write $P(A)$, where A is an

**[00:21:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1319s) · Blitzstein.** event. So I'm imagining we have some experiment that we're considering. We have this sample space. We have a subset we're interested in. A, because we want to know, right, we want to know what's the chance? What are the odds that some particular event will occur? That's the question we're going to be considering throughout this course. [unclear in audio] so we want $P(A)$. How do we get that? Well, that's a hard question. That's what this entire course is about.

**[00:22:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1346s) · Blitzstein.** But the naive definition would be to just say, that's just number of possible outcomes in the denominator. And then the number of, I'll say number of favorable outcomes. And by favorable, I mean favorable to A divided by number of possible outcomes. So the denominator is just the size of the sample space. It's the number of possible outcomes.

**[00:22:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1376s) · Blitzstein.** And the numerator is just in how many of those outcomes did occur. So for example, if we flip a coin twice,

**[00:23:15](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1395s) · Blitzstein.** there are four possible outcomes. Either the coin lands heads on the first toss and heads on the second toss, or heads and then tails, or tails and then heads or tails and then tails. So we have these four different outcomes, okay? Now suppose we wanna know what's the probability that both tosses [unclear in audio] tails. Then according to this, it would be one quarter, right? Because we have one, this would be the favorable outcome.

**[00:23:44](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1424s) · Blitzstein.** There are four of them, one fourth, that's it. Okay, so that's sort of like the high school definition of probability as well. Just count how many possibilities there are. How many of them did the thing you want happen? And that's it. But notice though, I didn't say anything about, is it a fair coin? And well, that's a question is, what does it actually mean for a coin to be fair? We have to be careful of some circularity here. So if we say a coin is fair, we mean heads and tails are equally likely.

**[00:24:15](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1455s) · Blitzstein.** But even then, that's just talking about one toss. And if we have two tosses, what if the coin has some kind of sticky property that lands tails, and it's likely to land tails again the next time? There are all kinds of different possibilities that we'll consider. But the most naive way to write this down will be, [unclear in audio] we have these four cases. If we treat them all as equally likely, then if we want the probability of some event, we just count how many of those happen to divide by a number of things. That's the naive definition.

**[00:24:43](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1483s) · Blitzstein.** So it has a huge assumption. It assumes that all outcomes are And it also assumes that there are finitely many outcomes. I'll just say finite sample space. So if the outcome of your experiment

**[00:25:10](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1510s) · Blitzstein.** could be like any real number or any integer, then the denominator would be infinity, and then this is meaningless. So in order to apply this, it has to be that we have a finite denominator. And the assumption is that everything is equally likely. Well, that's a very, very strong assumption, okay? Now that's a reasonable assumption in some problems where we have some kind of symmetry, right?

**[00:25:36](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1536s) · Blitzstein.** Like if we roll a die and six-sided die and we think if all six sides are equally likely just because it's a symmetrical cube, then maybe it's reasonable to say each one is $\frac{1}{6}$, right? But it could be just as easily, it could be a loaded die that's weighted towards one side more than another, and then, okay. So taken to an extreme, this kind of

**[00:25:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1559s) · Blitzstein.** led to a dead end at some point and got kind of ridiculed, like if you take this to an extreme, you could say, well, what if I want to know, what's the probability that there is life on Neptune?

**[00:26:13](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1573s) · Blitzstein.** [unclear in audio] Well, I've never been there. I don't know if there's life on Neptune or not. So either there is or there isn't. That's two possibilities. One of them has life. The other one doesn't. So it would be one half. So most people would agree that's a ridiculous argument. Despite that, you can find many examples in the media, in the news. There's a daily show clip. I really like making fun of this. I'll post the link at some point.

**[00:26:42](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1602s) · Blitzstein.** And I've seen various examples where people are taking seriously arguments of that form, or they're using the naive definition with no justification. There's no justification for using the naive definition in that case, right? And the situation gets even worse. I just said, well, according to this, the probability of life on Neptune is

**[00:26:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1619s) · Blitzstein.** one-half. And what if I asked you instead, what's the probability that there's intelligent life on Neptune? Well, again, either there is or there isn't. So that would also be one-half. But there's something that seems [unclear in audio] severely wrong, but shouldn't it be strictly less likely that there's intelligent life than that there's any kind of life? There should be a strict inequality there. [unclear in audio]

**[00:27:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1646s) · Blitzstein.** then that's not reflected. So we will quickly need to go beyond this. However, as I said, this is where the subject got to start and for gambling. So it's still important. It's important, I mean both to understand how the subject evolved, but it's also important for a lot of problems where we are able to assume equally likely. I'm just emphasizing the fact that you need some justification or be very clear about what you're able to to assume.

**[00:27:55](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1675s) · Blitzstein.** And if you are able to assume that all the outcomes are equally likely, and there's finitely many,

**[00:28:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1680s) · Blitzstein.** then this is the definition of probability is perfectly good, otherwise you can't. [unclear in audio] So in order to be able to actually, I mean, I did a very, very simple example here, I just wrote down the four outcomes and we did it, but for anything that's more difficult than that, it would become too tedious to list everything out. So therefore the first major topic in this class is how do we count?

### Chalkboard and formulas

[23:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1380s) and [25:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1530s). The count ratio on the board reads
$$
P(A)=\frac{\#\text{ favorable outcomes}}{\#\text{ possible outcomes}}=\frac{|A|}{|S|}.
$$
The equality holds for a finite nonempty $S$ with equally likely outcomes. The board lists $HH,HT,TH,TT$ for two flips. The example asks for two tails, $A=\{TT\}$, giving $1/4$ if all four ordered outcomes are equally likely. The lecturer then raises the possibility of a sticky coin to question that assumption. In the life-on-Neptune thought experiment around [26:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1560s), the division into two possibilities supplies no reason to assign them both probability $1/2$. The set of outcomes with intelligent life is contained in the set with any life. Editorial clarification: the probability inequality is strict if the difference has positive probability.

<a id="lec01.block007"></a>

## lec01.block007 · The multiplication rule

**[00:28:27](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1707s)–00:34:54** · Successive choices and branching

**Textbook.** 1.4.1 Multiplication rule.

### Transcript

**[00:28:27](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1707s) · Blitzstein.** So I said that calculus is a prerequisite. Counting is not really a prerequisite. So I'm trying to make this as self-contained as possible. We start with counting.

**[00:28:40](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1720s) · Blitzstein.** [unclear in audio] basic principles of counting.

**[00:28:51](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1731s) · Blitzstein.** Because if we don't know how to count, then we would never be able to compute the numerator and the denominator there. So there are a couple of principles that we need.

**[00:29:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1740s) · Blitzstein.** The first one, I don't really know if it has a standard name, but I just call it the multiplication rule. And it says it's a pretty simple principle, but it underlies most of what we'll need for counting, except for one other counting method that we'll get to next time.

**[00:29:31](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1771s) · Blitzstein.** [unclear in audio] then we'll see examples of how to use this. So if we have an experiment, [unclear in audio] I'm going to say this kind of abstractly, because this is a general principle, and then we'll see examples of how to use this. So if we have an experiment with, let's say, n1 possible outcomes. comes. So we do some experiment and there are n sub 1 possible outcomes.

**[00:30:01](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1801s) · Blitzstein.** And then we do a second experiment, such that for each outcome of the first experiment, then there are n2 possible outcomes for the second experiment.

**[00:30:16](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1816s) · Blitzstein.** [unclear in audio] I'll just abbreviate experiment to expt. There are n2 possible outcomes for the second experiment. That should be n2 here for second experiment, et cetera. Do as many experiments as you want. So I'll just put dot dot dot. Let's say we're going to do r experiments and there are n sub

**[00:30:42](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1842s) · Blitzstein.** r. And so for each, no matter what happened with the previous r minus 1 experiments, there are n sub r possible outcomes for the r th experiment.

**[00:30:57](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1857s) · Blitzstein.** OK, I'm almost done stating this. There are n sub r outcomes possible for the arthic experiment. Then the conclusion, so we sort of have all these separate experiments that we're doing sequentially, one after the other. [unclear in audio] Then overall, there are n1 times n2 times nr over all possible outcomes.

**[00:31:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1886s) · Blitzstein.** [unclear in audio] the combined experiment. The combined experiment consists of doing all these smaller experiments, one after the other. Overall possible experiment outcomes. Formally you can prove this using induction, but I would prefer that you understand why this is true just by thinking about it, thinking about examples. Okay?

**[00:31:55](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1915s) · Blitzstein.** And the way I like to visualize it is just by drawing a simple tree diagram. So I promised someone while we were waiting outside that I'd mention ice cream today. I like to talk about ice cream examples with counting for reasons that I might mention. Ice cream example, this is a very, very simple example. But once you understand this example completely, then all this stuff I wrote here becomes obvious.

**[00:32:25](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1945s) · Blitzstein.** Simple experiment. You go and get ice cream. And suppose you have different options. You suppose just for simplicity that there are only three flavors, chocolate, vanilla, and strawberry. And suppose that there are two different types of cone. And so you go in, you choose which type of cone you want, and which type of which flavor you want. That's it. OK, that's the experiment. So that experiment consists of two parts, right?

**[00:32:52](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1972s) · Blitzstein.** The first experiment is you choose which type of cone you want, and the second experiment is you choose which flavor you want, right? Very, very simple. So I would just depict it like this, where let's say at the first branch, you choose either C for cake cone or W for waffle cone.

**[00:33:11](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1991s) · Blitzstein.** And then once you've chosen which type of cone you want, then you can either choose chocolate, vanilla, or strawberry, CVS. That was not a sponsor today, but maybe I'll get sponsorship later. Chocolate, vanilla, strawberry, there we go. That's the tree diagram. Once you understand this tree, all this abstract stuff should become obvious. How many possibilities are there? Well, obviously, there's six. One, two, three, four, five, six. Why is it six? Six equals two times three.

**[00:33:43](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2023s) · Blitzstein.** Now notice also that six equals three times two. We could have, you know, they're not going to force you to first choose a cone and then choose the flavor. You could choose a flavor first and then choose the cone and they should be able to handle that, right? So you can draw that tree for yourself. It could have split

**[00:34:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2040s) · Blitzstein.** ways, and then two ways. There's still six outcomes. That is all this is saying, right? So you can imagine a massive tree where it branches, right, many times, millions of branches. But if you understand the simple little tree, then you'll see where that's coming from. Okay? So, you know, you all know about exponential growth. Six is still a pretty small number. But if you imagine that there are many branches that [unclear in audio] can [unclear in audio] know, [unclear in audio] can see that there's a [unclear in audio] of [unclear in audio] And each time it keeps branching different ways.

**[00:34:29](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2069s) · Blitzstein.** And you multiply like two times two times two many times, it's going to grow exponentially fast. Like $2^{10}=1024$. So if we had 10 choices, and each choice we'd only choose between two things, there's still over 1,000 possibilities. So these grow very, very, very fast. And that's why it's hopeless to try to just list them out, except for the very simplest problems. OK. So that's the

### Chalkboard and formulas

[32:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=1920s). There are $n_1$ possible outcomes for the first stage and $n_j$ continuations at stage $j$ for each permissible earlier history. This gives
$$
n_1n_2\cdots n_r
$$
overall outcomes. [33:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2010s)–[34:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2070s). The ice-cream tree has two initial branches for cake cone and waffle cone, each with three terminal choices for chocolate, vanilla or strawberry. The two orders of organizing the choices give $2\cdot3=3\cdot2=6$.

<a id="lec01.block008"></a>

## lec01.block008 · Set up the full-house problem

**[00:34:54](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2094s)–00:36:00** · Equiprobable five-card hands

**Textbook.** 1.4.2 Adjusting for overcounting; 1.4.20 Full house in poker.

### Transcript

**[00:34:53](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2093s) · Blitzstein.** multiplication rule. Let's do one quick example. Find the probability

**[00:34:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2099s) · Blitzstein.** probability of a full house in poker. I'll tell you what that is. I'm assuming you know what a deck of cards is, but not assuming you know the term full house with a five card hand. So standard deck of cards has 52 cards. And you get five cards. And by assuming that the cards are completely shuffled so that all sets of five cards are equally [unclear in audio] That's the assumption.

**[00:35:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2130s) · Blitzstein.** Then I have to tell you what full house is. I'm going to use the naive definition of probability. I want to know what's the number of possible hands. That's $\binom{52}{5}$. I think most of you have seen this. Sometimes people write this as 52 c5 combinations and things. This is a preferable notation. I'll remind you what it is in case you haven't seen it, but hopefully most of you have seen that before.

### Chalkboard and formulas

[35:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2130s)–[36:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2160s). The problem on the board is the probability of a full house in a five-card hand. The denominator is $\binom{52}{5}$. The count of favorable hands is completed after the explanation of binomial coefficients.

<a id="lec01.block009"></a>

## lec01.block009 · Binomial coefficients and uniform overcounting

**[00:36:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2160s)–00:38:50** · Unordered selections without replacement

**Textbook.** 1.4.2 Adjusting for overcounting.

### Transcript

**[00:36:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2160s) · Blitzstein.** So that's what we'll be seeing a lot of these in this course. This is called a binomial coefficient. And it's pronounced $\binom{n}{k}$ and written like that. And it's defined as $\frac{n!}{(n-k)!\,k!}$. And I'm assuming you've seen factorials before, but if not, definitely [unclear in audio] should make it [unclear in audio] make sure you know what factorials are.

**[00:36:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2190s) · Blitzstein.** This is, we'll also define this as 0 if k is greater than n. What this quantity is supposed to represent is the number of way, if you have n people, how many ways can you choose k out of the n people? So choose a subset of size k where order doesn't matter. So I'll say number of subsets of size k where order doesn't matter of a

**[00:37:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2220s) · Blitzstein.** group of n people or n objects. So if k is greater than n, it has to be defined as zero because you can't choose, if you have 10 people, you can't choose 11 of them. It's impossible. [unclear in audio] So if k is less than or equal to n, it's equal to this. And let me just quickly tell you the reason why.

**[00:37:27](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2247s) · Blitzstein.** [unclear in audio] we choose, we need to make some choices, right? This follows almost immediately from the multiplication rule. So I want to just quickly justify this. Let's choose the first person. So we have n people, and we want to select k of them. Pick the first person. They're n choices, right? Because you can pick anyone. Now, and then the next person could be anyone except the one you already chose. So it's going to be n minus 1.

**[00:37:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2276s) · Blitzstein.** And then the next one, there's n minus 2. And it goes all the way like that until it goes down to $n-k+1$, because if k is 1, I want to stop at n. If k is 2, I want to stop at n minus 1. So that would be the answer if we were picking people in a specific order. But these k people I just selected, I could have chosen them in any order. So I have to divide this by $k!$ because I've over [unclear in audio] by that factor.

**[00:38:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2306s) · Blitzstein.** factor. And that's actually the same thing as $n!$ over n minus $k!$. $k!$, because if you write out these factorials, all the stuff is going to cancel, and this is what's left, right? If you imagine, this is n times n minus 1, n minus 2, all the way down to 1. This one, you know, the same thing starting at n minus k. Cancel stuff, this is what's left. Okay, so that's where this thing comes

### Chalkboard and formulas

[37:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2250s) and [38:30](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2310s). A size-$k$ subset is counted once for each of its $k!$ orders. For $0\le k\le n$,
$$
\binom nk
=\frac{n(n-1)\cdots(n-k+1)}{k!}
=\frac{n!}{(n-k)!\,k!}.
$$
The board also specifies $\binom nk=0$ for $k>n$. The intermediate product is empty and equals $1$ when $k=0$.

<a id="lec01.block010"></a>

## lec01.block010 · Finish the full-house count

**[00:38:50](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2330s)–00:41:34** · Decomposition by ranks and suits

**Textbook.** 1.4.2 Adjusting for overcounting; 1.4.20 Full house in poker.

### Transcript

**[00:38:50](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2330s) · Blitzstein.** from. All right, now coming back to this full house problem. Now full house is defined as having three three cards of one rank and two of another. For example, three sevens and two tens. That's called a full house. So if we use the naive definition, which is justified if we assume that the cards are completely shuffled, the denominator is $\binom{52}{5}$ because I'm just

**[00:39:17](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2357s) · Blitzstein.** choosing 5 cards out of 52 with all possibilities equally likely. Now let's get the numerator.

**[00:39:24](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2364s) · Blitzstein.** [unclear in audio] the numerator, so I'll just say for full house then I'm just going to write as an example three sevens and two tens. It really helps to just have some concrete example in mind, some numbers to think about. Okay? So we want, you know, what's the probability? Well, first of all, I need to choose what do I have three of? I wrote down sevens here, but that could have been anything, right? So there are 13 possibilities.

**[00:39:54](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2394s) · Blitzstein.** Or you could say $\binom{13}{1}$. Now I'm multiplying because I'm using the multiplication rule. So in my mind, I'm imagining I'm not going to draw the whole tree because I'd have to draw 13 branches. But I'm imagining that at the first branching, I'm choosing any rank, H2, 3, 4, whatever. Now in my mind, I'm imagining I chose 7. So I'm focusing on the 7 branch, and then it's branching further. I have 13 choices, and I have 7s. And I need 3 7s.

**[00:40:22](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2422s) · Blitzstein.** Well, there are 4 7s in a deck of cards, And I need to choose three out of the four, so I'm going to multiply by four, choose three. Then I need to choose what the other one is, so I wrote tens here, but could have been anything. There's 12 possibilities, cuz it could be anything except sevens in that case. And then we need two of those, so four, choose two, and that's it. Now there are other ways to write the answer, okay? But I recommend thinking about it this way, thinking in terms of the tree.

**[00:40:52](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2452s) · Blitzstein.** it's a more structured way to do it, you're less likely to make a mistake. If you have some other method you like for doing these problems, you can try to do it and then compute and see if it's the same. But it helps to think in terms of the tree, think in terms of the multiplication rule.

**[00:41:08](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2468s) · Blitzstein.** Okay, that's the probability of a full house. And so, and choose K is what's called a binomial coefficient, but it's also an example of choice, right? out of n where order doesn't matter. So I wanted to quickly talk about what happens if order matters,

### Chalkboard and formulas

[40:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2400s)–[41:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2460s). The board illustrates the hand with three sevens and two tens, then fills in the numerator one factor at a time:
$$
P(\text{full house})=\frac{13\binom43\,12\binom42}{\binom{52}{5}}.
$$
The factors choose the triple's rank and suits, then a different rank and two suits for the pair. Every full house specifies these two ranks in their distinct roles.

<a id="lec01.block011"></a>

## lec01.block011 · The sampling table

**[00:41:34](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2494s)–00:46:28** · Order and replacement as modeling choices

**Textbook.** 1.4.1 Multiplication rule; 1.4.2 Adjusting for overcounting.

### Transcript

**[00:41:34](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2494s) · Blitzstein.** that kind of thing. So what we're doing is sampling. So I call this the sampling table.

**[00:41:44](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2504s) · Blitzstein.** And so it's going to be a 2 by 2 table, and we'll try to fill it in.

**[00:41:56](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2516s) · Blitzstein.** So sampling means we have some population of items or people or anything, and we're drawing a sample. So we're choosing k objects out of n, and we want to know how many ways are there

**[00:42:11](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2531s) · Blitzstein.** to do it. And there are two possibilities. Either we do it, I'm going to draw a 2 by 2 table. Either

**[00:42:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2546s) · Blitzstein.** [unclear in audio] we sample with replacement. Replacement means, for example, imagine we were conducting a survey and we pick a person and ask them a bunch of questions and then we kind of put them back. With replacement we mean we're allowed to pick the same person again. Without replacement would mean then the next person we make has to be someone different. So there's two different applications. Sometimes a replacement is relevant and sometimes not replacement.

**[00:42:54](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2574s) · Blitzstein.** So sampling with or without replacement. Okay. And then the other

**[00:42:59](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2579s) · Blitzstein.** possibility, do we care about order or not? So I'll say order matters or order doesn't matter. And I want to fill in this table. [unclear in audio] Does everyone understand the setup of the problem? We have n objects or n people [unclear in audio] are going to pick k of them. In this case, this is with replacement. So we pick one, put it back. Pick one, put it back.

**[00:43:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2606s) · Blitzstein.** [unclear in audio] until we have k of them. And order matters, meaning if I pick Fred and then I pick John, that would count differently as a different possibility of picking John and then Fred. So in this case, it's immediate. How many possibilities there are is just $n^k$. I don't need to do any calculation for that. That's just immediate from the multiplication rule, because n choices each time. So that's it.

**[00:43:54](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2634s) · Blitzstein.** Now this corner here, that's what we just did. Pick, pick,

**[00:44:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2640s) · Blitzstein.** people without replacement. Order doesn't matter. That's $\binom{n}{k}$. Is the number of ways to do that. Now, let's think about this one. Order matters, and we pick without replacement. Again, it's immediate from the multiplication rule. So you don't have to memorize. I don't want you to memorize this table. I want you to understand why this is immediate. This is immediate. This is immediate.

**[00:44:26](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2666s) · Blitzstein.** I didn't write it yet, but it's n times n minus 1, blah, blah, blah, all the way down to $n-k+1$.

**[00:44:40](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2680s) · Blitzstein.** Because there's n choices for the first person. And then since I'm not replacing that person, then there's n minus 1 choices and so on till we get to $n-k+1$. Now this is closely connected to this as we just showed on that board. Or if you take this thing and divide by $k!$, you'll get this. OK, and you should think about why that makes sense. OK, so these three boxes were all very easy to fill in. Right? So hopefully this one will be easy. Actually, it's not.

**[00:45:11](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2711s) · Blitzstein.** You can try to figure this one out for yourself. And I think it's good practice to try to think about it. But it's very, very difficult, at least compared to these three. Order of magnitude more difficult. It turns out that the answer is $\binom{n+k-1}{k}$. And for practice, you may want to try to choose some very small values of n and k and verify that this is correct in a small example.

**[00:45:41](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2741s) · Blitzstein.** And if you enjoy solving these kinds of things, you can think about why this is true. We will prove this next time. So these three should be obvious to you once you understand the multiplication rule. This one is much more subtle but useful. So for now, you know, you should know this result, but we'll

**[00:46:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2760s) · Blitzstein.** prove it next time. So this basically summarizes most of what we need for counting. This is all you need for counting almost everything for the homework. At this point, you can do most of the homework. There are a couple of little things we'll get to on Wednesday. Normally, I'll cover everything you need by Monday. In case you have a holiday, there's a couple of loose ends. Most of the homework you can do already. So you should start already. Okay, so have a good weekend.

### Chalkboard and formulas

[44:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2640s)–[46:00](https://www.youtube.com/watch?v=KbB0FjPg0mw&t=2760s). The board distinguishes order and replacement. The upper-right entry is written down and left for the next lecture to justify.

| Choose $k$ from $n$ types | Order matters | Order doesn't matter |
|---|---:|---:|
| With replacement | $n^k$ | $\binom{n+k-1}{k}$ |
| Without replacement | $n(n-1)\cdots(n-k+1)$ | $\binom nk$ |

Without replacement the displayed counts apply for $k\le n$ and the count is zero for $k>n$.

## Quality and coverage

**Source and verification.** The local recording was `Lecture 1_ Probability and Counting _ Statistics 110[480x360]_[get-from.net].mp4` (2788.93 seconds). The English audio was processed locally with faster-whisper `base.en` in 47 windows. Selected windows were checked with `small.en` and the board was checked using 30-second contact sheets and selected close checks. The timecodes refer to the local recording. The checked audio windows start at 01:00, 23:00, 25:00, 33:00, 40:00.

47 source windows decoded across 00:46:28. The recognition output contained about 7,244 words before editorial cleanup.

- Machine-assisted transcription with selective verification. Individual words and overlapping speech can remain inaccurate.
- Board reviewed through sampled frames. Occlusion, off-camera writing and faint handwriting limit recovery.
- Speaker attribution is selective. Not all audience utterances can be isolated.
- Book references identify the nearest topic in the second edition. Video and book can use different examples or order.
