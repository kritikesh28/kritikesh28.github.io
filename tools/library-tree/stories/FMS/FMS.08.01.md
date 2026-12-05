# FMS.08.01 Bayesian statistics: updating beliefs with evidence
> A doctor suspects an illness before any test; the test result then makes her more or less sure. A search team guesses where a lost aircraft may be, then narrows the search as each area turns up empty. Bayesian statistics turns this everyday habit of updating beliefs into exact mathematics. It starts from a rule written by an English minister in the 1700s, and today it powers spam filters, drug trials, election models and searches at sea. How should evidence change what we believe?

## What is Bayes' rule, and how does it update beliefs?

**Short answer:** **Thomas Bayes**, a Presbyterian minister, worked out a rule for reversing probabilities; his friend **Richard Price** published it in **1763**, two years after Bayes died. **Pierre-Simon Laplace** found the same idea independently in **1774** and used it widely. In Bayesian statistics, a **prior** belief is combined with the **likelihood** of the data to give a **posterior** belief: posterior ∝ prior × likelihood.

### What are prior distributions?

- **Informative priors**: carry real knowledge, such as results of earlier studies of the same drug.
- **Weakly informative priors**: rule out absurd values, such as a person 5 metres tall, but let the data speak.
- **Uninformative or reference priors**: try to say as little as possible, so that the result rests almost wholly on the data.

### What is a likelihood function?

The likelihood asks: if the unknown quantity had this value, how probable would the data we actually saw be? For a coin that landed heads 7 times in 10, the likelihood is highest near a heads chance of 0.7 and very low near 0.1. It is the bridge through which data enter the analysis, and it is also central to non-Bayesian statistics.

### What does a posterior distribution tell us?

The posterior is the updated belief about every possible value. Suppose a disease affects **1 in 100** people, and a test catches 90 per cent of cases but wrongly flags 9 per cent of healthy people. Bayes' rule shows that a positive result means only about a **9 per cent** chance of disease, because healthy people far outnumber sick ones. Posteriors are summarised by a best estimate and a **credible interval**, such as "95 per cent probability the value lies between 2 and 5".

**Did you know?** At Bletchley Park in the Second World War, **Alan Turing** used Bayesian reasoning to weigh evidence when breaking German Enigma settings, measuring evidence in a unit he called the **ban**.

**Sources:** [Bayesian statistics (Wikipedia)](https://en.wikipedia.org/wiki/Bayesian_statistics) · [Bayes' theorem (Wikipedia)](https://en.wikipedia.org/wiki/Bayes%27_theorem) · [Thomas Bayes (Wikipedia)](https://en.wikipedia.org/wiki/Thomas_Bayes) · [Prior probability (Wikipedia)](https://en.wikipedia.org/wiki/Prior_probability) · [Likelihood function (Wikipedia)](https://en.wikipedia.org/wiki/Likelihood_function) · [Credible interval (Wikipedia)](https://en.wikipedia.org/wiki/Credible_interval)

**Next:** Bayes' rule is simple to write but often impossible to compute by hand. How did clever formulas, and later random simulation, make Bayesian statistics practical?

?? In Bayesian statistics, what is combined with the prior to give the posterior? || The p-value || *The likelihood of the data || The sample size alone || Posterior ∝ prior × likelihood.

## How are Bayesian answers actually computed?

**Short answer:** For some pairs of prior and likelihood, called **conjugate models**, the posterior has the same simple form as the prior, so it can be updated with a formula. For most real models it cannot, and for decades Bayesian methods were hard to use. Around **1990**, **Markov chain Monte Carlo** (MCMC), which draws thousands of random samples from the posterior, made almost any model computable and changed statistics.

### What are conjugate models?

- **Beta–binomial**: a beta prior on a success rate plus yes/no data gives a beta posterior; just add successes and failures to the prior's counts.
- **Normal–normal**: a normal prior on a mean plus normally distributed measurements gives a normal posterior.
- **Gamma–Poisson**: a gamma prior on a rate plus counts, such as accidents per month, gives a gamma posterior.

### How does Markov chain Monte Carlo work?

MCMC builds a random walk that wanders through possible parameter values, spending time in each region in proportion to its posterior probability. After a warm-up, the visited values act as a sample from the posterior. The **Metropolis algorithm** (**1953**), extended by **Hastings** (**1970**), and **Gibbs sampling** (**1984**) are its classic forms; **Hamiltonian Monte Carlo** uses ideas from physics to move faster.

### Why was 1990 a turning point?

In **1990 Alan Gelfand** and **Adrian Smith** showed statisticians that Gibbs sampling could fit a wide range of everyday models. Software followed: **BUGS** in the 1990s and **Stan** from **2012** let researchers write a model in a few lines and get posterior samples automatically. Bayesian methods spread into medicine, ecology, astronomy and social science.

**Did you know?** In a beta–binomial model, a prior of Beta(1, 1) means "any success rate is equally likely"; after 7 successes and 3 failures, the posterior is simply Beta(8, 4).

**Sources:** [Conjugate prior (Wikipedia)](https://en.wikipedia.org/wiki/Conjugate_prior) · [Markov chain Monte Carlo (Wikipedia)](https://en.wikipedia.org/wiki/Markov_chain_Monte_Carlo) · [Gibbs sampling (Wikipedia)](https://en.wikipedia.org/wiki/Gibbs_sampling) · [Hamiltonian Monte Carlo (Wikipedia)](https://en.wikipedia.org/wiki/Hamiltonian_Monte_Carlo) · [Stan (software) (Wikipedia)](https://en.wikipedia.org/wiki/Stan_(software))

**Next:** A model can be computed perfectly and still be wrong. How do Bayesians check their models, and where has Bayesian thinking found lost submarines and aircraft?

?? What made Bayesian statistics practical for complex models around 1990? || Conjugate formulas || *Markov chain Monte Carlo sampling || Pocket calculators || Gelfand and Smith showed Gibbs sampling fits many models.

## How are Bayesian models checked and used?

**Short answer:** **Posterior predictive checking** simulates new data from the fitted model and compares them with the real data: if they look different, the model is missing something. Bayesian methods now guide **clinical trials**, **spam filters**, **election forecasts**, **A/B tests** and **search and rescue**. Long debates with **frequentist** statisticians, who treat probability as long-run frequency, have softened, and many statisticians now use both.

### What is posterior predictive checking?

- **Simulate**: draw parameter values from the posterior and generate fake datasets from the model.
- **Compare**: plot or summarise the fake data next to the real data, for example the number of zeros or the largest value.
- **Revise**: if the real data look unusual among the fakes, change the model, perhaps adding a missing variable.

### How did Bayesian search find a lost aircraft?

Air France Flight **447** vanished over the Atlantic in **2009**. After two years of failed searches, analysts in **2011** built a Bayesian map combining the last known position, drift data and the areas already searched, giving low weight to places searched well. The wreckage was found within about a week of the renewed search, near the top of the updated map.

### Why did Bayesians and frequentists argue?

Frequentists objected that priors make results subjective; Bayesians replied that every analysis makes assumptions and priors at least state them openly. Today the choice is often practical: Bayesian methods shine when there are few data, many levels or prior knowledge, while frequentist tools remain simple and widely understood.

**Did you know?** In **1968** the US Navy used a similar Bayesian search to find the wrecked submarine **USS Scorpion**, combining experts' guesses about what had happened, each turned into probabilities on a map of the sea floor.

**Sources:** [Posterior predictive distribution (Wikipedia)](https://en.wikipedia.org/wiki/Posterior_predictive_distribution) · [Bayesian search theory (Wikipedia)](https://en.wikipedia.org/wiki/Bayesian_search_theory) · [Air France Flight 447 (Wikipedia)](https://en.wikipedia.org/wiki/Air_France_Flight_447) · [Frequentist inference (Wikipedia)](https://en.wikipedia.org/wiki/Frequentist_inference) · [Naive Bayes spam filtering (Wikipedia)](https://en.wikipedia.org/wiki/Naive_Bayes_spam_filtering)

**Next:** Statistics can show that two things move together, but does one cause the other? How do statisticians tell correlation from causation?

?? What does posterior predictive checking compare? || Two different priors || *Data simulated from the model with the real data || Bayesian and frequentist answers || If the real data look unusual, the model needs revising.
