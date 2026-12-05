# FMS.08.05 Probability theory: the mathematics of chance
> Will it rain tomorrow? What are the odds of a six? How likely is it that two people in a class share a birthday? Probability gives numbers to uncertainty, and it underlies statistics, insurance, genetics, physics and artificial intelligence. It began with gamblers asking mathematicians for help, and it became a rigorous branch of mathematics only in 1933, when a Soviet mathematician wrote down three simple rules. How can something as slippery as chance obey exact laws?

## How did probability begin?

**Short answer:** The Italian doctor and gambler **Gerolamo Cardano** wrote the first study of games of chance in the **1560s**, though it was printed only in **1663**. In **1654** **Pascal** and **Fermat** solved problems about dividing stakes, and in **1657** **Christiaan Huygens** published the first printed book on probability. **Jacob Bernoulli**'s *Ars Conjectandi* (**1713**) proved the first **law of large numbers**: over many trials, the share of successes settles close to the true probability.

### What are the basic ideas?

- **Sample space**: the set of all possible outcomes, such as the six faces of a die.
- **Event**: a collection of outcomes, such as "an even number".
- **Probability**: a number from 0 (impossible) to 1 (certain); for a fair die, the chance of an even number is 3/6 = 1/2.

### What does the law of large numbers say?

Toss a fair coin ten times and you may get seven heads. Toss it ten thousand times and the share of heads will almost surely be very close to one half. Probability cannot predict a single toss, but it predicts long-run averages with great accuracy, which is why casinos and insurers make steady profits.

### Why did gamblers need mathematicians?

Players wanted to know which bets were fair and how to split money when a game stopped early. Answering them required counting outcomes carefully, the start of **combinatorics** in probability, and the idea of **expected value**, the average gain per play over many plays.

**Did you know?** Cardano's book was titled *Liber de ludo aleae*, "Book on Games of Chance"; it even included advice on how to spot cheating, as he was a lifelong gambler.

**Sources:** [History of probability (Wikipedia)](https://en.wikipedia.org/wiki/History_of_probability) · [Gerolamo Cardano (Wikipedia)](https://en.wikipedia.org/wiki/Gerolamo_Cardano) · [Christiaan Huygens (Wikipedia)](https://en.wikipedia.org/wiki/Christiaan_Huygens) · [Ars Conjectandi (Wikipedia)](https://en.wikipedia.org/wiki/Ars_Conjectandi) · [Law of large numbers (Wikipedia)](https://en.wikipedia.org/wiki/Law_of_large_numbers)

**Next:** For centuries probability rested on intuition about fair dice and coins. How did Kolmogorov give it a firm foundation, and why does the bell curve appear everywhere?

?? What did Jacob Bernoulli prove in Ars Conjectandi (1713)? || The bell curve || *The first law of large numbers || Bayes' theorem || Long-run shares settle near the true probability.

## How did probability become rigorous mathematics?

**Short answer:** In **1933** **Andrey Kolmogorov** built probability on **measure theory** with three axioms, ending debates about what probability "really" is and making it a full branch of mathematics. Key tools are **random variables**, **expected values** and **distributions**. The most famous distribution, the **normal** or bell curve, appeared in work by **Abraham de Moivre** in **1733** and **Carl Friedrich Gauss**, and the **central limit theorem** explains why it appears so often.

### What are Kolmogorov's axioms?

- **Non-negativity**: the probability of any event is zero or more.
- **Unit total**: the probability that something in the sample space happens is exactly 1.
- **Additivity**: for events that cannot happen together, the probability that one of them happens is the sum of their probabilities.

### What is a random variable?

A random variable attaches a number to each outcome, such as the total on two dice or tomorrow's rainfall. Its **distribution** lists how likely each value is, and its **expected value** is the long-run average. The **variance** measures how widely values spread around that average.

### Why is the bell curve everywhere?

The **central limit theorem**, developed by Laplace and proved in general form by **Aleksandr Lyapunov** in **1901**, says that the sum or average of many small independent effects is approximately normal, whatever each effect looks like. Heights, measurement errors and exam totals all add up many small influences, so they often look bell-shaped.

**Did you know?** In a **Galton board**, balls fall through rows of pins, bouncing left or right at random; they pile up at the bottom in the shape of a bell curve, a live demonstration of the central limit theorem invented by **Francis Galton** in the 1870s.

**Sources:** [Probability axioms (Wikipedia)](https://en.wikipedia.org/wiki/Probability_axioms) · [Andrey Kolmogorov (Wikipedia)](https://en.wikipedia.org/wiki/Andrey_Kolmogorov) · [Random variable (Wikipedia)](https://en.wikipedia.org/wiki/Random_variable) · [Normal distribution (Wikipedia)](https://en.wikipedia.org/wiki/Normal_distribution) · [Central limit theorem (Wikipedia)](https://en.wikipedia.org/wiki/Central_limit_theorem) · [Galton board (Wikipedia)](https://en.wikipedia.org/wiki/Galton_board)

**Next:** Probability often surprises even experts. Why do 23 people give better-than-even odds of a shared birthday, and why should you switch doors in a famous game show puzzle?

?? Who gave probability its modern axioms in 1933? || Blaise Pascal || *Andrey Kolmogorov || Carl Friedrich Gauss || He built probability on measure theory.

## Why does probability surprise us, and where is it used?

**Short answer:** Human intuition about chance is often wrong. The **birthday problem**, the **Monty Hall problem** and the **gambler's fallacy** show how easily we misjudge probabilities. Probability theory is now used in **insurance** and **finance**, **genetics**, **quantum physics**, **reliability engineering**, **cryptography** and **machine learning**, wherever uncertainty must be measured rather than guessed.

### Which puzzles fool our intuition?

- **Birthday problem**: in a group of just **23** people, the chance that two share a birthday is just over 50 per cent.
- **Monty Hall problem**: behind one of three doors is a car; after you pick, the host opens another door showing a goat; switching wins two times in three.
- **Gambler's fallacy**: after five reds in roulette, black is not "due"; each spin is independent.

### Why is the Monty Hall answer two-thirds?

Your first pick is right only one time in three. The host, who knows where the car is, always opens a goat door, so his action gives information. If you were wrong at first, which happens two times in three, switching wins. When **Marilyn vos Savant** explained this in **1990**, thousands of readers, including some mathematicians, wrote to say she was wrong; she was right.

### Where is probability used?

Insurers price policies from probabilities of death, illness or accidents. Geneticists use **Mendel**'s ratios to predict inheritance. Engineers compute the chance that a bridge, aircraft or power grid fails. Quantum mechanics itself predicts only probabilities for what a measurement will show.

**Did you know?** The birthday trick works because so many **pairs** are possible: 23 people form **253** different pairs, each a chance for a match.

**Sources:** [Birthday problem (Wikipedia)](https://en.wikipedia.org/wiki/Birthday_problem) · [Monty Hall problem (Wikipedia)](https://en.wikipedia.org/wiki/Monty_Hall_problem) · [Gambler's fallacy (Wikipedia)](https://en.wikipedia.org/wiki/Gambler%27s_fallacy) · [Actuarial science (Wikipedia)](https://en.wikipedia.org/wiki/Actuarial_science) · [Probability theory (Wikipedia)](https://en.wikipedia.org/wiki/Probability_theory)

**Next:** Modern statistics runs on computers, from census tabulating machines to R and Python. How did statistical computing grow, and what tricks let computers estimate uncertainty?

?? In a group of 23 people, what is roughly the chance that two share a birthday? || About 6 per cent || *Just over 50 per cent || Exactly 100 per cent || 23 people form 253 pairs.
