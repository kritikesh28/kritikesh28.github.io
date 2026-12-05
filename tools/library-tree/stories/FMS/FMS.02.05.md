# FMS.02.05 Real analysis: making calculus rigorous
> Calculus lets us compute speeds, areas and growth, and it changed science in the 1600s. But for almost 200 years nobody could say exactly what its key ideas, such as "infinitely small" quantities, really meant. Real analysis is the careful mathematics that finally put calculus on solid ground, using limits, sequences and precise definitions. Along the way, Indian astronomers in Kerala found infinite series centuries before Europe. How did mathematicians turn a powerful but shaky method into rigorous truth?

## Why did calculus need fixing?

**Short answer:** In the **1660s to 1680s Isaac Newton** and **Gottfried Leibniz** invented calculus, using "infinitely small" quantities. It worked brilliantly but was logically unclear; in **1734** Bishop **George Berkeley** mocked these quantities as "ghosts of departed quantities". In **1821 Augustin-Louis Cauchy** began to base calculus on **limits** in his *Cours d'analyse*, and in the **1860s Karl Weierstrass** gave the exact **ε–δ** (epsilon–delta) definitions still taught today.

### What are sequences and convergence?

- A **sequence** is an endless list of numbers, like 1, 1/2, 1/3, 1/4 and so on.
- It **converges** to a limit if its terms get and stay as close as you like to that number; this one converges to 0.
- **Cauchy sequences**, whose terms get closer to each other, let mathematicians build the real numbers without "holes".

### What are limits and continuity?

A function has a **limit** L at a point if its values can be made as close to L as we like by staying close enough to the point. Weierstrass wrote this precisely with ε (how close to L) and δ (how close to the point). A function is **continuous** if its limit equals its actual value, so its graph has no jumps or breaks.

### Why was precision so important?

Without exact definitions, mathematicians made errors: Cauchy himself once "proved" a false theorem about limits of continuous functions. Careful definitions made it possible to tell true results from plausible-looking mistakes.

**Did you know?** In **1872** Weierstrass shocked mathematicians with a function that is continuous everywhere but has a **slope nowhere**, a curve made entirely of zigzags at every scale.

**Sources:** [Real analysis (Wikipedia)](https://en.wikipedia.org/wiki/Real_analysis) · [The Analyst (Wikipedia)](https://en.wikipedia.org/wiki/The_Analyst) · [Cours d'analyse (Wikipedia)](https://en.wikipedia.org/wiki/Cours_d%27analyse) · [(ε, δ)-definition of limit (Wikipedia)](https://en.wikipedia.org/wiki/(%CE%B5,_%CE%B4)-definition_of_limit) · [Weierstrass function (Wikipedia)](https://en.wikipedia.org/wiki/Weierstrass_function)

**Next:** With limits in place, mathematicians could define slopes and areas exactly. How does real analysis treat differentiation and integration?

?? Who gave the exact ε–δ definitions of limits in the 1860s? || Isaac Newton || *Karl Weierstrass || George Berkeley || Cauchy had begun basing calculus on limits in 1821.

## How does real analysis define slopes and areas?

**Short answer:** The **derivative** is the limit of slopes of ever shorter chords; it measures instantaneous rate of change. The **mean value theorem**, sharpened by **Cauchy**, links a function's average change to its slope at some point. The **integral** was made precise by **Riemann** in **1854** and extended by **Lebesgue** in **1902**. The **fundamental theorem of calculus** shows that differentiation and integration undo each other.

### What does differentiation tell us?

- The derivative gives speed from position, growth rate from population, and marginal cost from total cost.
- A function can be continuous without being differentiable, as a sharp corner shows.
- At a maximum or minimum of a smooth function, the derivative is zero, the basis of optimisation.

### How do Riemann and Lebesgue integration differ?

**Riemann integration** adds the areas of thin vertical strips and works well for continuous functions. **Lebesgue integration** groups points by their values and measures those groups, handling much wilder functions and behaving better with limits. For everyday functions, both give the same answer.

### Why is the fundamental theorem so important?

It means we can find areas by reversing differentiation instead of adding up infinitely many strips. This turned difficult area and volume problems into routine calculations in physics and engineering.

**Did you know?** The **Kerala school** astronomer **Madhava of Sangamagrama**, around **1400**, found infinite series for π, sine and cosine, nearly 250 years before similar series appeared in Europe.

**Sources:** [Derivative (Wikipedia)](https://en.wikipedia.org/wiki/Derivative) · [Mean value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Mean_value_theorem) · [Riemann integral (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_integral) · [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus) · [Madhava of Sangamagrama (Wikipedia)](https://en.wikipedia.org/wiki/Madhava_of_Sangamagrama)

**Next:** Infinite series and distances between functions open a wider world. What are series of functions and metric spaces, and why do they matter beyond calculus?

?? What does the fundamental theorem of calculus show? || All functions are continuous || *Differentiation and integration undo each other || Every series converges || It lets us find areas by reversing differentiation.

## What are series of functions and metric spaces?

**Short answer:** A **series of functions**, such as a power series or Fourier series, adds infinitely many functions together. Mathematicians learned that it matters **how** such a series converges: **uniform convergence**, made clear by Weierstrass and others in the mid-1800s, keeps continuity and allows integration term by term. In **1906 Maurice Fréchet** introduced **metric spaces**, where any set with a sensible notion of distance can be studied with the tools of analysis.

### What are series of functions?

- **Power series** like the one for eˣ write functions as infinite polynomials.
- **Pointwise** convergence checks each point separately; **uniform** convergence requires all points to settle at the same rate.
- Without uniform convergence, a sum of continuous functions can fail to be continuous.

### What are metric-space foundations?

A **metric** is any distance rule that is never negative, is symmetric, and obeys the **triangle inequality**. Ordinary space, sets of functions, strings of letters and even networks can be metric spaces. Ideas like convergence, continuity, **completeness** and **compactness** then work everywhere.

### Where is real analysis taught and used?

It is a core course in BSc and MSc mathematics across India and the gateway to research in analysis, probability and economics. Numerical methods, machine learning and physics all rely on its guarantees that approximations really converge.

**Did you know?** The **Banach fixed-point theorem** (1922) on complete metric spaces guarantees that certain repeated calculations always settle on a single answer, which is why many computer algorithms are sure to work.

**Sources:** [Series (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Series_(mathematics)) · [Uniform convergence (Wikipedia)](https://en.wikipedia.org/wiki/Uniform_convergence) · [Metric space (Wikipedia)](https://en.wikipedia.org/wiki/Metric_space) · [Maurice Fréchet (Wikipedia)](https://en.wikipedia.org/wiki/Maurice_Fr%C3%A9chet) · [Banach fixed-point theorem (Wikipedia)](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)

**Next:** Calculus finds the best point on a curve. But what if we want the best curve, the best shape or the best path? How does variational analysis answer such questions?

?? Who introduced metric spaces in 1906? || Karl Weierstrass || *Maurice Fréchet || Bernhard Riemann || Any set with a sensible notion of distance can be a metric space.
