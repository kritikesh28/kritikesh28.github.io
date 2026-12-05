# FMS.02.06 Variational analysis: finding the best shape, path and choice
> Light travels along the quickest path, a soap film stretches into the smallest possible area, and a satellite engineer wants the trajectory that uses the least fuel. Each is a search for the best: not the best number, but the best curve, surface or plan. Variational analysis grew from the old "calculus of variations" into a modern theory of optimisation, including problems with sharp corners and hard limits. How did mathematicians learn to find the best of infinitely many possibilities?

## How did the search for "the best curve" begin?

**Short answer:** An ancient legend tells of **Queen Dido**, who was given as much land as an ox-hide could enclose and cut it into a thin strip to enclose the **largest area**: a semicircle against the coast. In **1696 Johann Bernoulli** challenged mathematicians to find the **brachistochrone**, the curve along which a bead slides fastest between two points; the answer is a **cycloid**. In the **1750s Leonhard Euler** and **Joseph-Louis Lagrange** created a general method, the **Euler–Lagrange equation**, founding the **calculus of variations**.

### What is a variational problem?

- It asks for a whole **function** or **curve** that makes some quantity as small or as large as possible.
- Examples: the shortest path on a surface, the fastest slide, the shape of a hanging chain (a **catenary**).
- The Euler–Lagrange equation turns the search into a differential equation the best curve must satisfy.

### Why is the brachistochrone surprising?

The straight line is the shortest path, but not the fastest. A curve that dips steeply first lets the bead gain speed early, so it arrives sooner, even though it travels farther.

### What is the principle of least action?

In the **1740s Pierre-Louis Maupertuis** and Euler proposed that nature acts "economically". In its modern form, the paths of particles and light make a quantity called the **action** stationary. Almost all of physics, from mechanics to quantum field theory, can be written this way.

**Did you know?** Newton solved Bernoulli's challenge overnight and sent it anonymously; Bernoulli is said to have recognised the author "as the lion by its claw".

**Sources:** [Calculus of variations (Wikipedia)](https://en.wikipedia.org/wiki/Calculus_of_variations) · [Isoperimetric inequality (Wikipedia)](https://en.wikipedia.org/wiki/Isoperimetric_inequality) · [Brachistochrone curve (Wikipedia)](https://en.wikipedia.org/wiki/Brachistochrone_curve) · [Euler–Lagrange equation (Wikipedia)](https://en.wikipedia.org/wiki/Euler%E2%80%93Lagrange_equation) · [Stationary-action principle (Wikipedia)](https://en.wikipedia.org/wiki/Stationary-action_principle)

**Next:** Does a best solution always exist, and what deep laws follow from variational thinking? How did Hilbert, Noether and soap bubbles shape the field?

?? What is the brachistochrone curve? || A straight line || *The curve along which a bead slides fastest between two points, a cycloid || A circle || The bead gains speed early by dipping steeply.

## Does a best solution always exist?

**Short answer:** Not always, so mathematicians had to prove existence carefully. In **1900 David Hilbert** listed problems on this theme among his famous 23, leading to the **direct method** of the calculus of variations, which builds best solutions as limits. In **1918 Emmy Noether** proved that every **symmetry** of a variational law gives a **conservation law**, such as energy or momentum. In **1930–31 Jesse Douglas** and **Tibor Radó** solved **Plateau's problem** on soap-film surfaces; Douglas received one of the first two **Fields Medals** in **1936**.

### What is the direct method?

- Take a sequence of candidate solutions that get better and better.
- Use compactness to find a limit of this sequence.
- Show the limit is still allowed and is at least as good: it is the best solution.

### What is Noether's theorem?

It links symmetry and conservation: if the laws of physics are the same today and tomorrow, energy is conserved; if they are the same here and there, momentum is conserved. Physicists regard it as one of the most important results in theoretical physics.

### What is Plateau's problem?

The Belgian physicist **Joseph Plateau** studied soap films in the 1800s and saw that they always form **minimal surfaces**, with the least area for a given wire frame. Proving such surfaces always exist took until the **1930s** and created new tools in geometry and analysis.

**Did you know?** The roof of the **Olympic Stadium in Munich** (**1972**) was designed partly by studying soap-film models of minimal surfaces.

**Sources:** [Hilbert's problems (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert%27s_problems) · [Direct method in the calculus of variations (Wikipedia)](https://en.wikipedia.org/wiki/Direct_method_in_the_calculus_of_variations) · [Noether's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Noether%27s_theorem) · [Plateau's problem (Wikipedia)](https://en.wikipedia.org/wiki/Plateau%27s_problem) · [Minimal surface (Wikipedia)](https://en.wikipedia.org/wiki/Minimal_surface)

**Next:** Real problems often have hard limits and sharp corners, like budgets and fuel caps. How does modern variational analysis handle them, and where is it used?

?? What did Noether's theorem link? || Primes and circles || *Symmetries and conservation laws || Soap and water || Time symmetry gives conservation of energy.

## How does modern variational analysis handle real-world limits?

**Short answer:** Modern **variational analysis**, summed up in the **1998** book *Variational Analysis* by **R. Tyrrell Rockafellar** and **Roger Wets**, extends calculus to functions with **corners**, **jumps** and **constraints**. It builds on **convex analysis** and **optimal control**, created by **Lev Pontryagin** and colleagues in **1956** with the **maximum principle**. It is used to plan spacecraft trajectories, design power grids, clean noisy images and train machine-learning models.

### What new tools does it use?

- **Subgradients** generalise slopes to functions with corners, such as absolute value.
- **Convexity** guarantees that any local best is also the global best.
- **Constraints** like "fuel ≤ 100 kg" are built in through multipliers named after Lagrange.

### What is optimal control?

It finds the best way to steer a system over time, such as a rocket's thrust, a drug dose or a car's speed. Space agencies, including **ISRO**, use trajectory optimisation to save fuel; Chandrayaan-3's slow, orbit-raising route to the Moon in **2023** is an example of fuel-saving planning.

### How does it clean images?

In **1992 Leonid Rudin**, **Stanley Osher** and **Emad Fatemi** introduced **total variation** denoising, which finds an image close to the noisy one but with as little "variation" as possible, keeping sharp edges while removing grain. Similar ideas appear in medical imaging and photo apps.

**Did you know?** Many machine-learning methods, from support vector machines to the LASSO in statistics, are variational problems that trade accuracy against simplicity.

**Sources:** [Variational analysis (Wikipedia)](https://en.wikipedia.org/wiki/Variational_analysis) · [Convex analysis (Wikipedia)](https://en.wikipedia.org/wiki/Convex_analysis) · [Pontryagin's maximum principle (Wikipedia)](https://en.wikipedia.org/wiki/Pontryagin%27s_maximum_principle) · [Total variation denoising (Wikipedia)](https://en.wikipedia.org/wiki/Total_variation_denoising) · [Chandrayaan-3 (Wikipedia)](https://en.wikipedia.org/wiki/Chandrayaan-3)

**Next:** Analysis gives the tools; applied mathematics puts them to work. How do differential equations model everything from epidemics to bridges?

?? What do subgradients generalise? || Prime numbers || *Slopes, to functions with corners || Soap films || They work for functions like absolute value.
