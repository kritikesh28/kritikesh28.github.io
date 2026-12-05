# FMS.04.04 Discrete optimisation: the best choice among countless options
> Which route should a delivery van take through 30 stops? Which patients should swap kidney donors so that the most people get a transplant? How should a chip's billions of parts be laid out? These problems ask for the best choice among a finite number of options, but the number is so huge that checking them one by one would take longer than the age of the Universe. Discrete optimisation is the mathematics of finding the best, or nearly best, answer anyway. How do we search a haystack too big to search?

## What makes discrete optimisation different?

**Short answer:** In **discrete optimisation** the choices come in separate steps: a city is visited or not, a worker gets a job or not, a truck carries 3 boxes, not 3.7. As early as **1781 Gaspard Monge** studied the cheapest way to move earth between sites. In **1955 Harold Kuhn** published the **Hungarian method** for assigning workers to jobs, building on work by the Hungarian mathematicians **Dénes Kőnig** and **Jenő Egerváry**. In **1954 George Dantzig**, **Ray Fulkerson** and **Selmer Johnson** solved a **travelling salesman** tour of **49** US cities, a landmark at the time.

### Which classic problems belong here?

- The **knapsack problem**: choose items of different value and weight to fill a bag of limited capacity.
- The **assignment problem**: match workers to jobs, or doctors to shifts, at the lowest total cost.
- The **travelling salesman problem**: find the shortest tour visiting every city once.

### Why can't computers just try every option?

The number of options explodes. A tour of just **20 cities** can be travelled in about **60 quadrillion** different ways. Adding cities multiplies this again and again, so even the fastest computers need clever mathematics instead of brute force.

### What is the Hungarian method?

It solves the assignment problem quickly by repeatedly adjusting the costs in a table until a perfect matching of zero-cost cells appears. Kuhn named it to honour the Hungarian mathematicians whose ideas it used; it was later found that **Carl Jacobi** had discovered a similar method in the 19th century.

**Did you know?** Monge's 1781 study of moving soil from cuttings to embankments is the origin of today's **optimal transport** theory, for which **Alessio Figalli** won a Fields Medal in **2018**.

**Sources:** [Combinatorial optimization (Wikipedia)](https://en.wikipedia.org/wiki/Combinatorial_optimization) · [Knapsack problem (Wikipedia)](https://en.wikipedia.org/wiki/Knapsack_problem) · [Hungarian algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Hungarian_algorithm) · [Travelling salesman problem (Wikipedia)](https://en.wikipedia.org/wiki/Travelling_salesman_problem) · [Transportation theory (Wikipedia)](https://en.wikipedia.org/wiki/Transportation_theory_(mathematics))

**Next:** Some of these problems seem hopelessly hard. Why do mathematicians believe that no fast method exists for them, and what prize awaits whoever proves it?

?? Who published the Hungarian method for the assignment problem in 1955? || George Dantzig || *Harold Kuhn || Gaspard Monge || He named it after the Hungarian mathematicians Kőnig and Egerváry.

## Why are some problems so hard to solve?

**Short answer:** In **1971 Stephen Cook** showed that one logic problem is "**NP-complete**": if it could be solved quickly, so could thousands of other problems. In **1972 Richard Karp** showed that **21** famous problems, including the travelling salesman problem and knapsack, are just as hard. Whether these problems have fast methods is the **P versus NP** question, one of the seven **Millennium Prize Problems** announced in **2000**, each with a **US$1 million** prize.

### How do solvers attack hard problems anyway?

- **Branch and bound**, introduced by **Ailsa Land** and **Alison Doig** in **1960**, splits the problem into smaller cases and discards cases that cannot beat the best answer found so far.
- **Cutting planes**, made systematic by **Ralph Gomory** in **1958**, add extra conditions that remove useless fractional answers.
- **Dynamic programming**, developed by **Richard Bellman** in the 1950s, builds big answers from saved answers to smaller pieces.

### What does P versus NP ask?

**P** is the class of problems a computer can solve quickly. **NP** is the class whose answers can be **checked** quickly once someone gives them. Checking a Sudoku solution is easy; finding one can be hard. Most experts believe P is not equal to NP, but nobody has proved it.

### Does "hard" mean impossible in practice?

No. Hard means no method is known that is fast for **every** case. Real-world problems are often much kinder, and modern solvers routinely handle problems with millions of variables for airlines, factories and power grids.

**Did you know?** Branch and bound, now inside almost every commercial optimisation solver, was invented by two women, **Ailsa Land** and **Alison Doig**, at the London School of Economics.

**Sources:** [NP-completeness (Wikipedia)](https://en.wikipedia.org/wiki/NP-completeness) · [Karp's 21 NP-complete problems (Wikipedia)](https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems) · [P versus NP problem (Wikipedia)](https://en.wikipedia.org/wiki/P_versus_NP_problem) · [Branch and bound (Wikipedia)](https://en.wikipedia.org/wiki/Branch_and_bound) · [Dynamic programming (Wikipedia)](https://en.wikipedia.org/wiki/Dynamic_programming)

**Next:** If perfect answers are out of reach, good-enough answers may still be guaranteed. How do approximation methods and modern solvers help deliver food, match kidney donors and plan trains?

?? Which question about fast algorithms is a Millennium Prize Problem? || The Riemann hypothesis || *P versus NP || Fermat's last theorem || Each Millennium problem carries a US$1 million prize.

## Where does discrete optimisation work today?

**Short answer:** Discrete optimisation plans **delivery routes**, **airline crews**, **train timetables**, **chip layouts** and **kidney exchanges**. When exact answers take too long, **approximation algorithms** give answers with a guaranteed quality: in **1976 Nicos Christofides** found a method whose travelling salesman tours are at most **1.5 times** the best possible length. **Metaheuristics** such as genetic algorithms, simulated annealing and tabu search give good answers quickly without such guarantees.

### Where is it used around us?

- **Food and parcel delivery** apps decide which rider takes which order along which route.
- **Kidney exchange** programmes find chains of donor swaps so more patients receive matching kidneys.
- **Chip design** places and wires billions of transistors with as little wire as possible.

### What is an approximation algorithm?

It is a fast method that may not find the best answer but is **proved** to come within a fixed factor of it. For many NP-hard problems this is the best we can hope for, and researchers compete to shrink the factor.

### How do kidney exchanges work?

A patient with a willing but incompatible donor can swap with another such pair, or join a longer chain. Choosing the best set of swaps is an **integer optimisation** problem. India has allowed **swap transplants** under its organ transplant law since **2011**, and hospitals have performed multi-pair swaps.

**Did you know?** In **2020** Anna Karlin, Nathan Klein and Shayan Oveis Gharan finally beat Christofides' 1.5 factor, after 44 years, by an amount so small, about **10⁻³⁶**, that the real importance was in breaking the barrier at all.

**Sources:** [Approximation algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Approximation_algorithm) · [Christofides algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Christofides_algorithm) · [Metaheuristic (Wikipedia)](https://en.wikipedia.org/wiki/Metaheuristic) · [Vehicle routing problem (Wikipedia)](https://en.wikipedia.org/wiki/Vehicle_routing_problem) · [Kidney paired donation (Wikipedia)](https://en.wikipedia.org/wiki/Kidney_paired_donation)

**Next:** Many of these problems live on networks of dots and lines. How did a walk across seven bridges in Königsberg start graph theory, the mathematics of connections?

?? What guarantee does Christofides' 1976 method give for travelling salesman tours? || Always the best tour || *At most 1.5 times the best length || At most twice the best length || It was improved only slightly in 2020.
