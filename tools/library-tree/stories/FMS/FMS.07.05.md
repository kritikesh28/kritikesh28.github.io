# FMS.07.05 Simulation and stochastic systems: computing with chance
> Some systems are too tangled for any neat formula: a monsoon, a crowded railway junction, a spreading virus, a stock market. Instead of solving them exactly, scientists build a model in a computer, feed it random numbers, run it thousands of times and study what usually happens. This is simulation, and the random processes it imitates are called stochastic systems. The idea grew from a card game, a nuclear weapons laboratory and one of the first electronic computers. How can randomness give reliable answers?

## What is the Monte Carlo method?

**Short answer:** The **Monte Carlo method** estimates a quantity by repeating a random experiment many times and averaging the results. In **1946** the mathematician **Stanisław Ulam**, recovering from illness, wondered about the chance of winning a game of solitaire and realised that playing many random games would be easier than calculating. With **John von Neumann** and **Nicholas Metropolis** at Los Alamos he used it for neutron calculations, run on the **ENIAC** computer in **1948**.

### How does a Monte Carlo simulation work?

- **Build a model**: write down the rules of the system, including the parts that happen by chance.
- **Draw random numbers**: let the computer play out one possible history using those chances.
- **Repeat and average**: run thousands or millions of histories; the average and spread of the results estimate the answer and its uncertainty.

### Can randomness really calculate something exact?

Yes. In **1777** the **Comte de Buffon** showed that if you drop a needle on a floor of parallel lines, the chance it crosses a line involves **π**. Dropping many needles and counting crossings gives an estimate of π. The error shrinks slowly, roughly with the square root of the number of trials, but it always shrinks.

### Where do computers get random numbers?

Most simulations use **pseudo-random numbers**: long sequences produced by a formula that look random and pass statistical tests. A popular generator, the **Mersenne Twister** (**1997**), repeats only after more than 10^6001 numbers. For security, computers instead gather true randomness from physical noise.

**Did you know?** The name "Monte Carlo" was suggested by Metropolis as a code name, after the famous casino in Monaco where Ulam's uncle liked to gamble; in **1955** the RAND Corporation even published a whole book, *A Million Random Digits*.

**Sources:** [Monte Carlo method (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_method) · [Stanislaw Ulam (Wikipedia)](https://en.wikipedia.org/wiki/Stanis%C5%82aw_Ulam) · [Buffon's needle problem (Wikipedia)](https://en.wikipedia.org/wiki/Buffon%27s_needle_problem) · [Mersenne Twister (Wikipedia)](https://en.wikipedia.org/wiki/Mersenne_Twister) · [A Million Random Digits with 100,000 Normal Deviates (Wikipedia)](https://en.wikipedia.org/wiki/A_Million_Random_Digits_with_100,000_Normal_Deviates)

**Next:** To simulate a system we need a mathematical picture of how it changes by chance over time. What are Markov chains and random walks, and how do simulators move from one event to the next?

?? Which game made Stanisław Ulam think of the Monte Carlo method in 1946? || Chess || *Solitaire || Cricket || He realised playing many random games was easier than calculating.

## How do we model systems that change by chance?

**Short answer:** A **stochastic process** is a quantity that changes over time with an element of chance, such as a queue length, a share price or the number of infected people. The most important kind is the **Markov chain**, introduced by **Andrey Markov** in **1906**, where the next step depends only on the present state, not on the whole past. Computer **discrete-event simulation**, developed from the **1960s**, jumps from one event to the next, such as an arrival or a departure.

### What are the main kinds of stochastic processes?

- **Markov chains**: a system hops between states with fixed probabilities, like weather moving between sunny, cloudy and rainy days.
- **Random walks**: each step goes up or down by chance, a model for diffusing particles and, roughly, prices.
- **Brownian motion**: the continuous limit of a random walk; **Louis Bachelier** used it for prices in **1900** and **Albert Einstein** for jiggling pollen grains in **1905**.

### How did Markov test his idea?

In **1913** Markov counted vowels and consonants in the first **20,000 letters** of Pushkin's verse novel *Eugene Onegin*. He showed that whether a letter is a vowel depends strongly on the letter before it, and that a simple chain of probabilities described the text well, an early ancestor of today's language models.

### What is discrete-event simulation?

Instead of moving time forward in tiny equal steps, the simulator keeps a list of upcoming events, such as "train 12 arrives at 10:42", jumps to the earliest one, updates the system and schedules new events. Languages like **GPSS** (**1961**) and **SIMULA** made it easy to model factories, ports and railway yards.

**Did you know?** **SIMULA**, created in Norway by **Ole-Johan Dahl** and **Kristen Nygaard** for simulations, introduced **objects and classes**, the ideas behind object-oriented languages such as Java and Python.

**Sources:** [Stochastic process (Wikipedia)](https://en.wikipedia.org/wiki/Stochastic_process) · [Markov chain (Wikipedia)](https://en.wikipedia.org/wiki/Markov_chain) · [Brownian motion (Wikipedia)](https://en.wikipedia.org/wiki/Brownian_motion) · [Discrete-event simulation (Wikipedia)](https://en.wikipedia.org/wiki/Discrete-event_simulation) · [Simula (Wikipedia)](https://en.wikipedia.org/wiki/Simula)

**Next:** Simulation now forecasts weather, prices risk, tests new hospitals before they are built and plans for epidemics. How are such big simulations used, and how do we know when to trust them?

?? In a Markov chain, what does the next step depend on? || The entire past || *Only the present state || Nothing at all || Markov tested the idea on letters of Eugene Onegin.

## Where is simulation used, and when can we trust it?

**Short answer:** Simulation runs **weather and climate forecasts**, **epidemic models**, **financial risk** estimates, **traffic and railway planning**, and **digital twins** of factories and cities. Forecasters run **ensembles**, many simulations with slightly different starting conditions, to show how uncertain a prediction is. A simulation is only as good as its model, so analysts **verify** the code, **validate** results against real data and report uncertainty honestly.

### Where is simulation used?

- **Weather**: India's weather services run ensemble prediction systems that give probabilities of heavy rain, not just one forecast.
- **Finance**: banks simulate thousands of market scenarios to estimate possible losses.
- **Health**: during COVID-19, simulation models explored how lockdowns, testing and vaccination might change the course of infections.

### How do ensembles show uncertainty?

Weather is chaotic: tiny errors in today's measurements grow over days. Running perhaps **20 to 50** forecasts from slightly different starting points shows whether they agree. If most members bring heavy rain to a district, forecasters can issue confident warnings; if they disagree, the uncertainty itself is valuable information.

### How do we know a simulation is right?

**Verification** asks whether the code does what the model says. **Validation** asks whether the model matches reality, for example by checking that a simulated hospital reproduces last year's waiting times. Analysts also use **variance reduction** tricks to get accurate averages with fewer runs, and report confidence intervals, not single numbers.

**Did you know?** The **Metropolis algorithm** of **1953**, from the same Los Alamos group, lets simulations sample from very complicated probability distributions; extended by **Hastings** in **1970**, it now powers Bayesian statistics.

**Sources:** [Ensemble forecasting (Wikipedia)](https://en.wikipedia.org/wiki/Ensemble_forecasting) · [Verification and validation of computer simulation models (Wikipedia)](https://en.wikipedia.org/wiki/Verification_and_validation_of_computer_simulation_models) · [Variance reduction (Wikipedia)](https://en.wikipedia.org/wiki/Variance_reduction) · [Digital twin (Wikipedia)](https://en.wikipedia.org/wiki/Digital_twin) · [Metropolis–Hastings algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm)

**Next:** Simulation leads straight into statistics. How should we update our beliefs as new data arrive, and why did an 18th-century minister's rule become the heart of Bayesian statistics?

?? Why do weather forecasters run ensembles of many simulations? || To save computer time || *To show how uncertain the forecast is || To make the maps colourful || Weather is chaotic, so small errors grow.
