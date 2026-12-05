# FMS.03.07 Optimisation: finding the best possible choice
> Which route uses the least fuel? How should a factory mix ingredients to make the most profit? Which settings make an AI model most accurate? Optimisation is the mathematics of making the best choice under limits. It began with ancient puzzles about shortest paths, grew into a tool that helped win a world war, and now trains every large AI model. How do mathematicians search for the best among millions of possibilities?

## How did people first think about "the best" choice?

**Short answer:** Around **60 CE Heron of Alexandria** showed that light reflecting from a mirror takes the **shortest path**. In **1662 Pierre de Fermat** proposed that light travels along the path of **least time**. With calculus, **Newton** and **Leibniz** showed that maxima and minima occur where the slope is zero, and in **1788 Joseph-Louis Lagrange** introduced **multipliers** to find the best answer when there are constraints.

### What are the basic ideas of optimisation?

- An **objective**: the quantity to make as large or as small as possible, such as cost or profit.
- **Variables**: the choices we can make, such as how many units to produce.
- **Constraints**: the limits, such as budget, time or raw material.

### What is Queen Dido's problem?

According to legend, Queen **Dido** of Carthage was offered as much land as an ox-hide could enclose. She cut it into thin strips and laid them in a **semicircle** along the coast, enclosing the largest possible area. This "isoperimetric problem" is one of the oldest optimisation questions.

### Why do bees build hexagons?

In **36 BCE** the Roman scholar **Varro** suggested that hexagonal honeycomb uses the least wax. The **mathematician Thomas Hales** proved in **1999** that hexagons are the most efficient way to divide a flat surface into equal areas.

**Did you know?** Nature loves optimisation: a **soap film** stretched on a wire frame forms the surface of least area, which is why soap bubbles are round.

**Sources:** [Mathematical optimization (Wikipedia)](https://en.wikipedia.org/wiki/Mathematical_optimization) · [Fermat's principle (Wikipedia)](https://en.wikipedia.org/wiki/Fermat%27s_principle) · [Lagrange multiplier (Wikipedia)](https://en.wikipedia.org/wiki/Lagrange_multiplier) · [Isoperimetric inequality (Wikipedia)](https://en.wikipedia.org/wiki/Isoperimetric_inequality) · [Honeycomb conjecture (Wikipedia)](https://en.wikipedia.org/wiki/Honeycomb_conjecture)

**Next:** In the 20th century, governments and armies needed to plan with thousands of variables. How did linear programming turn optimisation into a powerful practical tool?

?? Who introduced multipliers for optimising with constraints in 1788? || Fermat || *Lagrange || Heron || They are still called Lagrange multipliers.

## How did linear programming change the world?

**Short answer:** In **1939** the Soviet mathematician **Leonid Kantorovich** showed how to plan production in a plywood factory with linear equations. In **1947 George Dantzig**, working for the US Air Force, invented the **simplex method** to solve such "linear programs" with many variables. Kantorovich and **Tjalling Koopmans** shared the **1975** Nobel Prize in Economics for this work. In **1984** the Indian mathematician **Narendra Karmarkar** at Bell Labs published a much faster **interior-point method**.

### Where is linear programming used?

- **Airlines** use it to assign crews and aircraft to thousands of flights.
- **Oil refineries** and **factories** use it to choose the most profitable mix of products.
- **Diet problems**: finding the cheapest food mix that meets nutrition needs was one of its first tests.

### Is the simplex method fast?

In practice it is usually very fast, but in **1972** mathematicians showed rare cases where it takes extremely long. In **1979 Leonid Khachiyan** proved that linear programs can always be solved in reasonable (polynomial) time, and Karmarkar's method made this practical.

### What did Narendra Karmarkar achieve?

Instead of walking along the edges of the shape of possible answers, as simplex does, Karmarkar's method cuts through the **inside**. His **1984** algorithm made headlines and started a whole field of interior-point methods.

**Did you know?** As a student in **1939**, Dantzig arrived late to a class, copied two problems from the blackboard thinking they were **homework**, and solved them. They were actually famous **unsolved problems** in statistics.

**Sources:** [Linear programming (Wikipedia)](https://en.wikipedia.org/wiki/Linear_programming) · [Simplex algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Simplex_algorithm) · [Leonid Kantorovich (Wikipedia)](https://en.wikipedia.org/wiki/Leonid_Kantorovich) · [George Dantzig (Wikipedia)](https://en.wikipedia.org/wiki/George_Dantzig) · [Karmarkar's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Karmarkar%27s_algorithm)

**Next:** Today optimisation is the hidden engine behind artificial intelligence. How does "gradient descent" teach a computer, and what problems are still too hard?

?? Who invented the simplex method in 1947? || Leonid Kantorovich || *George Dantzig || Narendra Karmarkar || He was working for the US Air Force.

## How does optimisation power AI and modern life?

**Short answer:** Training a neural network means finding millions or billions of settings that make its errors as small as possible. This uses **gradient descent**, an idea **Augustin-Louis Cauchy** described in **1847**: take small steps downhill. **Stochastic gradient descent** (SGD) and variants such as **Adam** (**2014**) train today's AI models. **Convex optimisation**, where every valley leads to the same bottom, is well understood; many real problems are **non-convex** and much harder.

### What kinds of optimisation exist today?

- **Convex optimisation**, used in signal processing, finance and control.
- **Integer optimisation**, where answers must be whole numbers, such as how many trains to run.
- **Heuristics** such as genetic algorithms and simulated annealing, which find good (not always best) answers.

### What is gradient descent?

Imagine standing on a foggy hill and wanting to reach the valley. You feel which way is steepest downhill and take a small step that way, again and again. Gradient descent does exactly this with mathematical slopes.

### How does India use optimisation?

**Indian Railways** plans timetables and freight routes for thousands of trains. **Power grid operators** schedule electricity from coal, solar and wind plants at the lowest cost, and delivery apps find quick routes through crowded cities.

**Did you know?** The **travelling salesman problem**, finding the shortest tour through many cities, has been solved exactly for a tour of about **85,900 points** (in **2006**), yet no fast method is known that always works.

**Sources:** [Gradient descent (Wikipedia)](https://en.wikipedia.org/wiki/Gradient_descent) · [Stochastic gradient descent (Wikipedia)](https://en.wikipedia.org/wiki/Stochastic_gradient_descent) · [Convex optimization (Wikipedia)](https://en.wikipedia.org/wiki/Convex_optimization) · [Integer programming (Wikipedia)](https://en.wikipedia.org/wiki/Integer_programming) · [Travelling salesman problem (Wikipedia)](https://en.wikipedia.org/wiki/Travelling_salesman_problem)

**Next:** Every message sent by phone or from a space probe can be damaged by noise. How does coding theory add clever extra bits so mistakes can be found and fixed?

?? Who first described gradient descent, in 1847? || Isaac Newton || *Augustin-Louis Cauchy || George Dantzig || The idea is to take small steps downhill.
