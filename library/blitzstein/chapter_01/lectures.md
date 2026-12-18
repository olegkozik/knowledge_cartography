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
