# FMS.07.02 Integer and combinatorial optimisation: operations research at work
> During the Second World War, a group of scientists studying anti-submarine warfare found that simply changing the depth at which depth charges exploded made attacks far more effective. That was the birth of operations research, the science of better decisions for organisations. Many of its biggest problems ask yes-or-no questions: open this depot or not, put this crew on this flight or not. Integer and combinatorial optimisation is how operations researchers answer them. How do mathematicians turn messy real operations into problems a computer can solve?

## How did operations research begin?

**Short answer:** In **1940–41** the British physicist **Patrick Blackett** led a mixed team of scientists, nicknamed "**Blackett's circus**", to study radar, anti-aircraft fire and submarine hunting with data and mathematics. Their simple, data-based changes saved many ships and lives. After the war, **operations research** (OR) spread to industry, railways, airlines and government, and integer programming became one of its central tools.

### What does operations research do?

- **Model**: describe a real operation with variables, goals and limits.
- **Solve**: use mathematics and computers to find the best or a very good plan.
- **Implement and check**: put the plan into practice and see whether it really works better.

### What did Blackett's team discover?

Aircraft attacking U-boats set their depth charges to explode deep, assuming submarines would dive. Data showed most attacks hit submarines still near the surface. Setting the charges much shallower greatly raised the success rate, without any new weapon.

### Why were larger convoys safer?

The team noticed that losses depended on the number of escorts and the convoy's outer edge, which grows more slowly than the number of ships. So **larger convoys** lost a smaller fraction of ships, an insight that changed Atlantic shipping.

**Did you know?** Patrick Blackett went on to win the **1948 Nobel Prize in Physics** for his work on cosmic rays, and later advised India's government on science and defence.

**Sources:** [Operations research (Wikipedia)](https://en.wikipedia.org/wiki/Operations_research) · [Patrick Blackett (Wikipedia)](https://en.wikipedia.org/wiki/Patrick_Blackett) · [Operational Research in the Second World War (Wikipedia)](https://en.wikipedia.org/wiki/Operations_research#Second_World_War) · [Convoy (Wikipedia)](https://en.wikipedia.org/wiki/Convoy) · [Depth charge (Wikipedia)](https://en.wikipedia.org/wiki/Depth_charge)

**Next:** Real plans involve whole numbers: you cannot hire half a pilot or open 0.3 of a factory. How do analysts write yes-or-no decisions as equations?

?? Who led the wartime team nicknamed "Blackett's circus"? || Alan Turing || *Patrick Blackett || George Dantzig || He later won the 1948 Nobel Prize in Physics.

## How are real decisions written as integer programs?

**Short answer:** An **integer program** is an optimisation problem where some variables must be whole numbers, often just **0 or 1** for "no" or "yes". In **1958 Ralph Gomory** showed how to solve such problems exactly, and in **1961 Paul Gilmore** and Gomory solved the **cutting-stock problem** of paper and steel mills with **column generation**. Airlines, railways and hospitals now use integer programs to build crew rosters, timetables and schedules.

### How are decisions modelled with whole numbers?

- **Binary variables**: 1 if we open a depot, 0 if we do not.
- **Logical constraints**: "if we open depot A, we must hire a manager there" becomes a simple inequality.
- **Counting constraints**: every flight must have exactly one captain and one first officer.

### What is the cutting-stock problem?

A paper mill makes giant rolls and must cut them into narrower rolls that customers order. There are millions of possible cutting patterns. Gilmore and Gomory's method adds only the useful patterns one by one, finding plans that waste very little paper.

### How are airline crews scheduled?

Airlines first build legal sequences of flights, called **pairings**, that respect rest rules and return crews home. A huge **set-covering** program then picks the cheapest set of pairings that covers every flight exactly once. Small percentage savings can be worth crores of rupees a year.

**Did you know?** In crew scheduling, the number of possible pairings can run into the **billions**, so solvers generate only promising ones as they go, the same column-generation idea used for paper rolls.

**Sources:** [Integer programming (Wikipedia)](https://en.wikipedia.org/wiki/Integer_programming) · [Cutting stock problem (Wikipedia)](https://en.wikipedia.org/wiki/Cutting_stock_problem) · [Column generation (Wikipedia)](https://en.wikipedia.org/wiki/Column_generation) · [Crew scheduling (Wikipedia)](https://en.wikipedia.org/wiki/Crew_scheduling) · [Set cover problem (Wikipedia)](https://en.wikipedia.org/wiki/Set_cover_problem)

**Next:** Integer optimisation now runs behind the scenes of sports leagues, supply chains and power grids. Where is it used most, and how is it changing with AI?

?? Which problem of paper mills did Gilmore and Gomory solve in 1961? || The diet problem || *The cutting-stock problem || The travelling salesman problem || They used column generation.

## Where is combinatorial optimisation used today?

**Short answer:** Integer and combinatorial optimisation schedules **sports leagues**, designs **supply chains**, places **warehouses**, routes **delivery fleets** and plans **power generation**. Commercial and open-source solvers have become many thousands of times faster since the 1990s through better algorithms and computers. Since about **2020**, researchers have combined solvers with **machine learning**, which learns which branches or cuts to try first.

### Where is it used?

- **Sports**: football and cricket fixtures that balance travel, rest days and television slots.
- **Supply chains**: choosing factory, warehouse and store locations and how goods flow between them.
- **Electricity**: deciding which power plants to switch on each hour, the **unit commitment** problem.

### How do power grids use it?

Grid operators must match demand every few minutes while keeping costs low and respecting each plant's start-up time and minimum output. Integer programs decide which coal, gas, hydro and solar plants run, and India's national and regional load dispatch centres plan generation schedules this way.

### How is AI changing optimisation?

Machine-learning models can predict good decisions inside a solver, for example which variable to branch on, speeding up problems that recur daily, such as delivery routes. The solver still guarantees the final answer is valid.

**Did you know?** Since **1972** the **Franz Edelman Award** has honoured operations-research projects with real impact, and winners have reported savings or gains worth many hundreds of millions of dollars.

**Sources:** [Combinatorial optimization (Wikipedia)](https://en.wikipedia.org/wiki/Combinatorial_optimization) · [Unit commitment problem (Wikipedia)](https://en.wikipedia.org/wiki/Unit_commitment_problem_in_electrical_power_production) · [Supply chain optimization (Wikipedia)](https://en.wikipedia.org/wiki/Supply_chain_optimization) · [Sports scheduling (Wikipedia)](https://en.wikipedia.org/wiki/Sports_scheduling) · [Franz Edelman Award (Wikipedia)](https://en.wikipedia.org/wiki/Franz_Edelman_Award_for_Achievement_in_Advanced_Analytics,_Operations_Research_and_Management_Science)

**Next:** Many operations problems have smooth costs and limits. How do linear and nonlinear programming find the best plan, and what do "shadow prices" tell a manager?

?? What is the "unit commitment" problem about? || Hiring staff || *Deciding which power plants to run each hour || Packing parcels || Grid operators solve it to match demand at low cost.
