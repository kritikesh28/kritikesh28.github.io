# FMS.07.03 Linear and nonlinear programming: finding the best plan under limits
> A dairy wants to make the most profit from a fixed amount of milk, labour and truck space. A hospital wants the cheapest diet that still meets every nutrient need. Both are programming problems, where "programming" means planning, not computer code. Linear and nonlinear programming find the best choice among endless possibilities, and they quietly run airlines, refineries, power grids and investment funds. How does a mathematician search a huge space of plans without trying them all?

## How is a plan turned into a linear program?

**Short answer:** A **linear program** (LP) has **decision variables** (how much of each thing to do), a straight-line **objective** to maximise or minimise, and **constraints** written as linear inequalities. The Soviet mathematician **Leonid Kantorovich** used such models for plywood production in **1939**, and **George Dantzig** invented the **simplex method** in **1947**, which made large LPs practical.

### What are decision variables and constraints?

- **Decision variables**: the unknown amounts, such as litres of milk turned into curd, paneer or ghee.
- **Objective**: the quantity to optimise, such as total profit, written as a sum like 20x + 35y.
- **Constraints**: limits such as "milk used is at most 1,000 litres" or "paneer needs at most 8 hours of labour".

### What is a feasible region?

Every plan that obeys all constraints is **feasible**. With two variables, each constraint cuts the plane with a straight line, and the plans that survive form a **polygon** with flat sides and sharp corners. In more dimensions it becomes a **polyhedron**. A key fact: if a best plan exists, at least one **corner** (vertex) of this region is best.

### How does the simplex method work?

The simplex method starts at one corner and walks along an edge to a neighbouring corner that improves the objective, again and again, until no neighbour is better. That corner is optimal. In practice it needs few steps, although **Klee and Minty** showed in **1972** that special examples can force an exponential number of steps.

**Did you know?** In **1945** economist **George Stigler** searched for the cheapest diet meeting nutrient needs and guessed about **$40 a year** (in 1939 prices). When the problem was solved with simplex in **1947**, the exact answer was only slightly cheaper, but the hand calculation reportedly took about **120 person-days** with desk calculators.

**Sources:** [Linear programming (Wikipedia)](https://en.wikipedia.org/wiki/Linear_programming) · [Simplex algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Simplex_algorithm) · [Leonid Kantorovich (Wikipedia)](https://en.wikipedia.org/wiki/Leonid_Kantorovich) · [George Dantzig (Wikipedia)](https://en.wikipedia.org/wiki/George_Dantzig) · [Stigler diet (Wikipedia)](https://en.wikipedia.org/wiki/Stigler_diet) · [Klee–Minty cube (Wikipedia)](https://en.wikipedia.org/wiki/Klee%E2%80%93Minty_cube)

**Next:** Every linear program has a hidden twin problem that puts a price on each scarce resource. What is this "dual", and why do managers love it?

?? Where does a linear program always have an optimal solution, if one exists? || At the centre of the region || *At a corner of the feasible region || Outside the constraints || The simplex method walks from corner to corner for this reason.

## What do duality and shadow prices tell us?

**Short answer:** Every linear program (the **primal**) has a **dual** program whose variables are prices for each constraint. The best values of both are equal, a result called **strong duality**. Each dual value, or **shadow price**, says how much the objective would improve if one more unit of that resource were available, which makes duality the basis of **sensitivity analysis**.

### Where did duality come from?

- **1947**: when Dantzig described linear programming to **John von Neumann**, von Neumann immediately guessed the dual, linking it to his theory of zero-sum games.
- **1951**: **Gale, Kuhn and Tucker** published a formal proof of the duality theorem.
- **1975**: **Kantorovich** and **Tjalling Koopmans** shared the Nobel Prize in Economics for optimal allocation of resources; Dantzig, to many people's surprise, was not included.

### What is a shadow price?

Suppose the dairy's milk constraint has a shadow price of ₹12 per litre. Then one extra litre of milk would raise the best profit by about ₹12, so buying milk for less than that is worthwhile. A constraint that is not fully used has a shadow price of **zero**: more of a resource you already have spare adds nothing.

### What is sensitivity analysis?

Data are never exact. Sensitivity analysis asks how far a price, cost or limit can change before the best plan changes. Solvers report these ranges, so a manager learns which numbers matter and which can be rough guesses.

**Did you know?** In **1979 Leonid Khachiyan** proved that linear programs can be solved in polynomial time with the **ellipsoid method**, and in **1984 Narendra Karmarkar**, an Indian-born mathematician working at Bell Labs, introduced a fast **interior-point method** that moves through the inside of the region instead of along its edges.

**Sources:** [Dual linear program (Wikipedia)](https://en.wikipedia.org/wiki/Dual_linear_program) · [Shadow price (Wikipedia)](https://en.wikipedia.org/wiki/Shadow_price) · [Sensitivity analysis (Wikipedia)](https://en.wikipedia.org/wiki/Sensitivity_analysis) · [Ellipsoid method (Wikipedia)](https://en.wikipedia.org/wiki/Ellipsoid_method) · [Karmarkar's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Karmarkar%27s_algorithm) · [Tjalling Koopmans (Wikipedia)](https://en.wikipedia.org/wiki/Tjalling_Koopmans)

**Next:** Real costs are often curved, not straight: risk grows faster than size, and engines waste more fuel at high speed. How do mathematicians optimise when the lines bend?

?? What does a shadow price measure? || The cost of a computer || *The gain from one more unit of a resource || The number of constraints || It comes from the dual linear program.

## How does nonlinear and convex optimisation work?

**Short answer:** In **nonlinear programming** the objective or constraints are curved. The hard part is that a method may get stuck in a **local** best that is not the true **global** best. **Convex** problems avoid this trap: any local best is the global best. The **Karush–Kuhn–Tucker (KKT) conditions** describe what must be true at an optimum, and they power modern solvers.

### What makes a problem convex?

- **Convex set**: the straight line between any two feasible points stays inside the region, like a ball but not a crescent.
- **Convex function**: shaped like a bowl, so the line between two points on its graph lies above the curve.
- **Payoff**: minimising a convex function over a convex set has no false valleys, and efficient algorithms solve even very large problems reliably.

### What are the KKT conditions?

They extend Lagrange's method of multipliers to inequality limits. At an optimum, the slope of the objective must be balanced by a weighted combination of the slopes of the active constraints, with non-negative weights, and a constraint that is not tight gets weight zero (**complementary slackness**). **William Karush** wrote them in his **1939** master's thesis, and **Harold Kuhn and Albert Tucker** published them independently in **1951**.

### Where is nonlinear optimisation used?

**Harry Markowitz**'s **1952** portfolio theory chooses investments that balance expected return against risk measured by variance, a quadratic program; he shared the **1990** Nobel Prize in Economics. Engineers use convex optimisation to design antennas, filters and control systems, and machine learning trains models by minimising loss functions.

**Did you know?** Karush's thesis went largely unnoticed for decades, which is why the conditions were long called just the "Kuhn–Tucker conditions"; Karush's name was added only after historians pointed out his earlier work.

**Sources:** [Nonlinear programming (Wikipedia)](https://en.wikipedia.org/wiki/Nonlinear_programming) · [Convex optimization (Wikipedia)](https://en.wikipedia.org/wiki/Convex_optimization) · [Karush–Kuhn–Tucker conditions (Wikipedia)](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions) · [William Karush (Wikipedia)](https://en.wikipedia.org/wiki/William_Karush) · [Modern portfolio theory (Wikipedia)](https://en.wikipedia.org/wiki/Modern_portfolio_theory) · [Convex Optimization, Boyd and Vandenberghe (Stanford)](https://web.stanford.edu/~boyd/cvxbook/)

**Next:** Optimising a plan is one thing, but customers arrive at random: at bank counters, toll plazas and call centres. How does queueing theory predict how long people will wait?

?? Why are convex problems easier to solve? || They have no constraints || *Every local best is also the global best || They are always linear || A bowl-shaped function has no false valleys.
