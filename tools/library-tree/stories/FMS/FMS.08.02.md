# FMS.08.02 Causal inference: telling cause from coincidence
> In summer, ice-cream sales and drownings both rise, yet ice cream does not drown anyone: hot weather drives both. Telling a true cause from a mere pattern is one of the hardest jobs in science, and getting it wrong can mean useless medicines or bad laws. Causal inference is the part of statistics that asks "what would have happened otherwise?" It has helped prove that smoking causes cancer, tracked cholera to a water pump and won a Nobel Prize in 2021. How can data reveal causes?

## Why is correlation not causation?

**Short answer:** Two things can move together because one causes the other, because a third factor (a **confounder**) drives both, because of chance, or because of how the data were collected. Causal inference defines a cause by **counterfactuals**: the effect of a treatment is the difference between what happens with it and what would have happened to the **same** people without it. This **potential outcomes** idea came from **Jerzy Neyman** in **1923** and was developed by **Donald Rubin** from **1974**.

### What are the parts of a causal question?

- **Treatment**: the thing whose effect we want, such as a drug, a school programme or a new road.
- **Outcome**: what we measure, such as recovery, exam scores or village incomes.
- **Confounders**: factors that affect both who gets the treatment and the outcome, such as age, wealth or weather.

### What is the fundamental problem?

We can never see both outcomes for the same person at the same time: a patient either takes the drug or does not. Every causal method is a way of filling in the missing "what if" using other people, other times or careful assumptions.

### Why does randomising solve it?

If a coin decides who gets the treatment, then on average the treated and untreated groups are alike in every way, measured or not, including confounders nobody thought of. Any difference in outcomes can then be credited to the treatment. This is why randomised trials are the gold standard.

**Did you know?** In **1973** the University of California, Berkeley, seemed to admit men at a higher rate than women, yet within most departments women did as well or better; women had applied more to competitive departments. This reversal is called **Simpson's paradox**.

**Sources:** [Causal inference (Wikipedia)](https://en.wikipedia.org/wiki/Causal_inference) · [Correlation does not imply causation (Wikipedia)](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation) · [Rubin causal model (Wikipedia)](https://en.wikipedia.org/wiki/Rubin_causal_model) · [Confounding (Wikipedia)](https://en.wikipedia.org/wiki/Confounding) · [Simpson's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Simpson%27s_paradox)

**Next:** We cannot randomly assign people to smoke for thirty years. So how did scientists prove smoking causes lung cancer, and how do causal diagrams help?

?? What is a confounder? || A measurement error || *A factor that affects both the treatment and the outcome || The treatment itself || Hot weather drives both ice-cream sales and drownings.

## How do we find causes without experiments?

**Short answer:** In **1950 Richard Doll** and **Austin Bradford Hill** compared lung-cancer patients with other hospital patients and found that heavy smoking was far more common among those with cancer. Their long **British Doctors Study**, started in **1951**, confirmed it. In **1965** Hill listed points for judging whether an association is causal. From the **1990s**, **Judea Pearl** gave causal reasoning a mathematical language of **diagrams** and the **do-operator**, earning the **2011 Turing Award**.

### What did Bradford Hill look for?

- **Strength and consistency**: a large effect, seen again and again in different places and studies.
- **Temporality and dose–response**: the cause comes before the effect, and more exposure brings more risk.
- **Plausibility and coherence**: the link fits what biology and other evidence already show.

### What are causal diagrams?

Pearl drew causes as arrows between variables, forming a **directed acyclic graph**. The diagram shows which variables must be adjusted for to remove confounding, and which must not be, such as a variable caused by both treatment and outcome. His **do-operator** separates "seeing" smokers get cancer from "doing", that is, making someone smoke.

### Why did some experts doubt the smoking link?

The great statistician **R. A. Fisher** argued that a hidden gene might cause both a liking for smoking and cancer. Researchers answered with dose–response, falling risk after quitting, and animal studies. The debate showed both the power and the limits of observational data.

**Did you know?** Doll and Hill's British Doctors Study followed about **40,000** doctors for around **50 years**; it found that lifelong smokers died on average about **10 years** earlier than non-smokers.

**Sources:** [British Doctors Study (Wikipedia)](https://en.wikipedia.org/wiki/British_Doctors_Study) · [Bradford Hill criteria (Wikipedia)](https://en.wikipedia.org/wiki/Bradford_Hill_criteria) · [Judea Pearl (Wikipedia)](https://en.wikipedia.org/wiki/Judea_Pearl) · [Causal graph (Wikipedia)](https://en.wikipedia.org/wiki/Causal_graph) · [Richard Doll (Wikipedia)](https://en.wikipedia.org/wiki/Richard_Doll)

**Next:** Sometimes nature or policy runs an experiment for us. What are natural experiments, and how did they win economists a Nobel Prize?

?? Who gave causal reasoning a language of diagrams and the do-operator? || R. A. Fisher || *Judea Pearl || Austin Bradford Hill || He won the 2011 Turing Award.

## What are natural experiments?

**Short answer:** A **natural experiment** happens when chance, geography or a rule splits people into groups almost as if by random assignment. In **1854** **John Snow** traced a London cholera outbreak to the **Broad Street pump** and compared households served by two water companies. Modern tools include **instrumental variables**, **difference-in-differences** and **regression discontinuity**. **David Card**, **Joshua Angrist** and **Guido Imbens** shared the **2021** Nobel Prize in Economics for such methods.

### What are the main natural-experiment tools?

- **Difference-in-differences**: compare how an outcome changed in a place that got a policy with the change in a similar place that did not.
- **Regression discontinuity**: compare people just above and just below a cut-off, such as a scholarship mark, who are otherwise alike.
- **Instrumental variables**: use something that shifts the treatment but affects the outcome only through it, such as distance to a college.

### How did Card study the minimum wage?

In **1992** New Jersey raised its minimum wage while neighbouring Pennsylvania did not. Card and Alan Krueger compared fast-food jobs on both sides of the border before and after, a difference-in-differences design. They found no clear drop in jobs, challenging a common belief and starting a long debate.

### How are these methods used in India?

Researchers have used cut-offs and phased rollouts of programmes, such as rural employment schemes introduced district by district, to estimate effects on wages and migration. Results depend on careful checks that the compared groups were really alike.

**Did you know?** After Snow persuaded officials to remove the handle of the Broad Street pump, the outbreak, which was already declining, ended; his map of deaths around the pump became one of the most famous charts in public health.

**Sources:** [Natural experiment (Wikipedia)](https://en.wikipedia.org/wiki/Natural_experiment) · [1854 Broad Street cholera outbreak (Wikipedia)](https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak) · [Difference in differences (Wikipedia)](https://en.wikipedia.org/wiki/Difference_in_differences) · [Regression discontinuity design (Wikipedia)](https://en.wikipedia.org/wiki/Regression_discontinuity_design) · [Instrumental variables estimation (Wikipedia)](https://en.wikipedia.org/wiki/Instrumental_variables_estimation) · [Nobel Prize in Economics 2021 (NobelPrize.org)](https://www.nobelprize.org/prizes/economic-sciences/2021/summary/)

**Next:** When we can run a real experiment, how should we design it? How did a cup of tea and a field of wheat teach the world to plan experiments?

?? What did John Snow trace the 1854 London cholera outbreak to? || Bad air || *The Broad Street water pump || Spoiled milk || He mapped deaths around the pump.
