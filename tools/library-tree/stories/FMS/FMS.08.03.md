# FMS.08.03 Experimental design: planning experiments that give clear answers
> Does a new fertiliser really raise yields, or was it just a good monsoon in that field? Does a vaccine prevent disease, or were the volunteers simply healthier? A badly planned experiment can waste years and still leave the question open. Experimental design is the art of arranging an experiment in advance so that its results are fair, efficient and convincing. It was born in an English agricultural station a century ago and now shapes medical trials, factories and the websites we use every day. How do you plan an experiment that cannot fool you?

## How did experimental design begin?

**Short answer:** In **1919** the statistician **Ronald A. Fisher** joined **Rothamsted Experimental Station** in England, which had decades of crop records that were hard to interpret. He worked out how to lay out field trials so that soil differences would not mislead, and set out the principles in *The Design of Experiments* (**1935**). His three pillars, **randomisation**, **replication** and **blocking**, are still the base of every good experiment.

### What are Fisher's three principles?

- **Randomisation**: let chance decide which plot or person gets which treatment, so hidden differences cannot favour one side.
- **Replication**: repeat each treatment on many plots or people, so chance variation can be measured and averaged out.
- **Blocking**: group similar units, such as plots on the same soil, and compare treatments within each group to remove known differences.

### What was the lady tasting tea?

A colleague, **Muriel Bristol**, claimed she could tell whether milk or tea had been poured first. Fisher designed a test: eight cups, four of each kind, in random order. There are **70** ways to choose four cups out of eight, so guessing all correctly by luck has a chance of 1 in 70. This simple design introduced the idea of a **null hypothesis** and an exact test.

### Why does randomisation matter so much?

If a farmer puts the new fertiliser on the best plots, any gain might come from the soil. Randomising removes such bias, conscious or not, and also makes the mathematics of probability valid for judging whether a difference is real or chance.

**Did you know?** By most accounts, Muriel Bristol identified all eight cups correctly; the story became the opening example in Fisher's 1935 book.

**Sources:** [Design of experiments (Wikipedia)](https://en.wikipedia.org/wiki/Design_of_experiments) · [Ronald Fisher (Wikipedia)](https://en.wikipedia.org/wiki/Ronald_Fisher) · [Rothamsted Research (Wikipedia)](https://en.wikipedia.org/wiki/Rothamsted_Research) · [Lady tasting tea (Wikipedia)](https://en.wikipedia.org/wiki/Lady_tasting_tea) · [The Design of Experiments (Wikipedia)](https://en.wikipedia.org/wiki/The_Design_of_Experiments)

**Next:** The same ideas moved from wheat fields to hospitals. How did the randomised controlled trial become the gold standard of medicine?

?? What are Fisher's three principles of experimental design? || Speed, cost and size || *Randomisation, replication and blocking || Prior, likelihood and posterior || He set them out in The Design of Experiments (1935).

## How are clinical trials designed?

**Short answer:** In **1747** the Scottish naval surgeon **James Lind** gave six pairs of scurvy-stricken sailors different remedies and saw that those given oranges and lemons recovered fastest, an early controlled trial. The first modern **randomised controlled trial** (RCT) was the British Medical Research Council's **1948** trial of **streptomycin** for tuberculosis, designed with **Austin Bradford Hill**. Today new medicines pass through **phases** of trials before approval.

### What makes a trial fair?

- **Control group**: some participants get a placebo or the usual treatment, so the new one has something to beat.
- **Randomisation**: chance decides who is in which group, balancing age, illness severity and other factors.
- **Blinding**: patients, and often doctors, do not know who got what, so expectations cannot colour the results.

### What are the phases of a drug trial?

**Phase I** tests safety and dose in a small group, **Phase II** looks for signs that the drug works, and **Phase III** compares it with a control in thousands of people. **Phase IV** follows the drug after approval to catch rare side effects. India's **Covaxin**, for example, reported a Phase III trial with about **25,800** volunteers.

### How big must a trial be?

A **power calculation** decides the sample size in advance: big enough to detect a meaningful effect with high probability, but no bigger than needed, since every extra volunteer carries some risk and cost. Too small a trial may miss a real benefit.

**Did you know?** In the **1948** streptomycin trial, the treatment for each patient was decided by random numbers kept in sealed envelopes, so doctors could not choose which patients got the new drug.

**Sources:** [Randomized controlled trial (Wikipedia)](https://en.wikipedia.org/wiki/Randomized_controlled_trial) · [James Lind (Wikipedia)](https://en.wikipedia.org/wiki/James_Lind) · [Phases of clinical research (Wikipedia)](https://en.wikipedia.org/wiki/Phases_of_clinical_research) · [Blinded experiment (Wikipedia)](https://en.wikipedia.org/wiki/Blinded_experiment) · [Covaxin (Wikipedia)](https://en.wikipedia.org/wiki/Covaxin) · [Power of a test (Wikipedia)](https://en.wikipedia.org/wiki/Power_of_a_test)

**Next:** Factories, farms and websites often test many factors at once. How do factorial designs and online A/B tests work, and how did field experiments win a Nobel Prize?

?? What was the first modern randomised controlled trial (1948) testing? || Penicillin for wounds || *Streptomycin for tuberculosis || Citrus for scurvy || It was run by Britain's Medical Research Council.

## How are experiments designed in industry and society?

**Short answer:** **Factorial designs** test several factors together, such as temperature, pressure and time, and reveal how they interact. **Response surface methods** (**Box and Wilson, 1951**) and **Taguchi methods** help factories find the best settings with few runs. Online firms run thousands of **A/B tests**. **Abhijit Banerjee**, **Esther Duflo** and **Michael Kremer** shared the **2019** Nobel Prize in Economics for field experiments on fighting poverty.

### What designs test many factors at once?

- **Factorial designs**: try every combination of factor levels, so effects and interactions can both be estimated.
- **Fractional factorials**: run a carefully chosen fraction of combinations when there are too many to try all.
- **Latin squares**: arrange treatments so each appears once in every row and column, balancing two sources of variation, such as field rows and columns.

### What is an A/B test?

A website shows version A of a page to some randomly chosen visitors and version B to others, then compares how many click, sign up or buy. It is a randomised experiment at huge scale; large firms reportedly run many thousands each year to decide even small design changes.

### How did field experiments reach development economics?

From the **1990s**, researchers ran randomised trials in villages and schools, testing for example whether remedial tutors, deworming or small incentives improved learning and health. **J-PAL**, founded in **2003** at MIT, and partners have run many such studies in India, shaping programmes that reach millions of children.

**Did you know?** Fisher argued that testing one factor at a time is wasteful: a factorial design uses every run to learn about every factor at once, and can reveal that two changes help only when made together.

**Sources:** [Factorial experiment (Wikipedia)](https://en.wikipedia.org/wiki/Factorial_experiment) · [Response surface methodology (Wikipedia)](https://en.wikipedia.org/wiki/Response_surface_methodology) · [Taguchi methods (Wikipedia)](https://en.wikipedia.org/wiki/Taguchi_methods) · [A/B testing (Wikipedia)](https://en.wikipedia.org/wiki/A/B_testing) · [Abdul Latif Jameel Poverty Action Lab (Wikipedia)](https://en.wikipedia.org/wiki/Abdul_Latif_Jameel_Poverty_Action_Lab) · [Nobel Prize in Economics 2019 (NobelPrize.org)](https://www.nobelprize.org/prizes/economic-sciences/2019/summary/)

**Next:** Real data rarely come one variable at a time: a student has marks in many subjects, a city has dozens of indicators. How does multivariate analysis find the patterns hidden among many measurements?

?? Who shared the 2019 Nobel Prize in Economics for field experiments on poverty? || Card, Angrist and Imbens || *Banerjee, Duflo and Kremer || Fisher and Hill || Many of their studies were run in India.
