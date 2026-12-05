# FMS.02.04 Measure theory: how to measure almost anything
> How long is a line, how big is an area, how likely is an event? These seem like simple questions until you meet strange sets, such as dust made of infinitely many points with total length zero. Measure theory, created around 1900, gave a precise answer to what "size" means. It fixed the problems in Fourier's work, rebuilt integration and became the foundation of modern probability, which today prices financial options and trains AI. How did mathematicians learn to measure the unmeasurable?

## Why did mathematicians need a new idea of size?

**Short answer:** **Archimedes**, around **250 BCE**, found areas by filling shapes with ever smaller pieces. **Bernhard Riemann** made integration precise in **1854** by adding up thin rectangles. But Riemann's method failed for very jumpy functions that appeared in Fourier series. In **1898 Émile Borel** proposed measuring sets by covering them with intervals, and in his **1902** thesis **Henri Lebesgue** built a new **measure** and **integral** that worked far more generally.

### What problems did the old methods have?

- Riemann's integral could not handle functions that jump about wildly, such as one that is 1 on fractions and 0 elsewhere.
- Limits of integrable functions were not always integrable, which broke many proofs.
- There was no clear rule for the "size" of strange sets of points.

### What is the Cantor set?

In **1883 Georg Cantor** described a set made by repeatedly removing the middle third of a line segment. What remains has **infinitely many** points, as many as the whole line, yet its total length is **zero**. Such sets showed that "size" needed careful definition.

### How does Lebesgue's idea work?

Riemann chops the horizontal axis and adds up rectangles. Lebesgue instead groups points by their **values**, measures how big each group is, and adds up. It is like counting a pile of coins by sorting them into ₹1, ₹2 and ₹5 piles first.

**Did you know?** In **1893** the famous mathematician **Charles Hermite** wrote that he turned away "with fright and horror" from functions without derivatives; Lebesgue's generation turned such monsters into ordinary tools.

**Sources:** [Measure (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Measure_(mathematics)) · [Riemann integral (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_integral) · [Lebesgue integration (Wikipedia)](https://en.wikipedia.org/wiki/Lebesgue_integration) · [Cantor set (Wikipedia)](https://en.wikipedia.org/wiki/Cantor_set) · [Henri Lebesgue (Wikipedia)](https://en.wikipedia.org/wiki/Henri_Lebesgue)

**Next:** Can every set be measured? What strange results appear when we try, including a paradox that seems to double a ball?

?? Who built the new measure and integral in his 1902 thesis? || Bernhard Riemann || *Henri Lebesgue || Georg Cantor || It worked far more generally than Riemann's integral.

## Can every set be measured?

**Short answer:** No. In **1905 Giuseppe Vitali** showed that, if we accept the **axiom of choice**, some sets of points on a line cannot be given any sensible length. To avoid contradictions, measure theory works with a carefully chosen family of **measurable sets**, called a **σ-algebra**. The most startling example of what goes wrong without this care is the **Banach–Tarski paradox** of **1924**.

### What makes a set "measurable"?

- A measure gives each allowed set a size that is zero or positive.
- The size of separate pieces adds up to the size of their union, even for infinitely many pieces in a row.
- The family of allowed sets must be closed under complements and countable unions.

### What is the Banach–Tarski paradox?

**Stefan Banach** and **Alfred Tarski** proved that a solid ball can be cut into a **few** pieces (five suffice) and reassembled, using only rotations and moves, into **two** balls the same size as the original. It is not a physical trick: the pieces are non-measurable sets so strange that they have no volume at all.

### Why does this matter?

It shows that our intuition about size breaks down for wild sets. Measure theory draws a safe boundary: inside it, length, area, volume and probability behave as expected, and all ordinary sets used in science lie inside.

**Did you know?** In **1947 Raphael Robinson** proved that five pieces are the fewest possible for doubling a ball this way.

**Sources:** [Vitali set (Wikipedia)](https://en.wikipedia.org/wiki/Vitali_set) · [Sigma-algebra (Wikipedia)](https://en.wikipedia.org/wiki/%CE%A3-algebra) · [Banach–Tarski paradox (Wikipedia)](https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox) · [Axiom of choice (Wikipedia)](https://en.wikipedia.org/wiki/Axiom_of_choice)

**Next:** Measure theory's biggest success was in a field about chance. How did it become the foundation of probability, and who in India helped extend it?

?? What does the Banach–Tarski paradox claim? || A ball cannot be cut || *A ball can be cut into a few pieces and reassembled into two balls of the same size || Every set has a length || The pieces are non-measurable sets with no volume.

## How did measure theory become the basis of probability?

**Short answer:** In **1933 Andrey Kolmogorov** showed that probability is a measure: the chance of an event is the "size" of a set of possible outcomes, with total size 1. His axioms turned probability into rigorous mathematics. Today measure-theoretic probability underlies **statistics**, **stochastic processes**, **financial mathematics** and the theory of machine learning. The Chennai-born mathematician **S. R. Srinivasa Varadhan** won the **2007 Abel Prize** for his theory of **large deviations**, which measures how likely rare events are.

### What did Kolmogorov's axioms say?

- Every event has a probability between 0 and 1.
- The probability that something happens is 1.
- For events that cannot happen together, probabilities add up, even for infinitely many such events.

### What are large deviations?

They describe how unlikely it is for an average to be far from what is expected, for example a fair coin giving 70% heads in 1,000 tosses. Varadhan's theory gives precise answers, and it is used in insurance, communications and statistical physics.

### Where else is measure theory used?

**Ergodic theory** studies long-run averages of moving systems, from gas molecules to planetary orbits. In finance, models of share prices use measure-theoretic tools, such as changing the probability measure to price options fairly.

**Did you know?** Varadhan studied at **Presidency College, Chennai**, and the **Indian Statistical Institute, Kolkata**, before moving to New York University; he also received the Padma Bhushan in **2008**.

**Sources:** [Probability axioms (Wikipedia)](https://en.wikipedia.org/wiki/Probability_axioms) · [Andrey Kolmogorov (Wikipedia)](https://en.wikipedia.org/wiki/Andrey_Kolmogorov) · [S. R. Srinivasa Varadhan (Wikipedia)](https://en.wikipedia.org/wiki/S._R._Srinivasa_Varadhan) · [Large deviations theory (Wikipedia)](https://en.wikipedia.org/wiki/Large_deviations_theory) · [Ergodic theory (Wikipedia)](https://en.wikipedia.org/wiki/Ergodic_theory)

**Next:** All of this rests on a careful understanding of limits, continuity and calculus. How did mathematicians make calculus rigorous, from Madhava's series to Weierstrass's ε and δ?

?? Who showed in 1933 that probability is a kind of measure? || Henri Lebesgue || *Andrey Kolmogorov || S. R. S. Varadhan || His axioms made probability rigorous mathematics.
