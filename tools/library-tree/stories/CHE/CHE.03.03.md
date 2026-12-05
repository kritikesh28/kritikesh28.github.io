# CHE.03.03 Molecular dynamics: movies of moving molecules
> A protein is never still. It wriggles, breathes and changes shape thousands of times a second, and these motions decide whether a drug sticks or slips away. Molecular dynamics, or MD, calculates the forces on every atom and moves them forward in tiny steps, making a movie no microscope can film. How did a 1950s experiment with billiard-ball atoms grow into a tool used to fight COVID-19?

## How did molecular dynamics begin?

**Short answer:** In **1957 Berni Alder** and **Thomas Wainwright** at the **Lawrence Livermore** laboratory simulated hard spheres, like tiny billiard balls, bouncing off one another, and showed that even such simple particles can freeze into a solid. In **1964 Aneesur Rahman**, working at **Argonne National Laboratory**, simulated **864 argon atoms** with realistic forces and matched experiments on liquid argon. In **1967 Loup Verlet** published a simple, stable way to step atoms forward in time that is still used. In **1971 Rahman** and **Frank Stillinger** simulated **liquid water**.

### What does MD actually calculate?

- The **force** on each atom from all its neighbours, using a force field or quantum mechanics.
- Newton's law **F = ma** to find each atom's acceleration.
- New positions after a tiny time step, usually about **1–2 femtoseconds** (a femtosecond is a millionth of a billionth of a second).

### Why must the time step be so small?

Hydrogen atoms vibrate in their bonds nearly **100 times every trillionth of a second**. If the step is too long, the simulation misses these motions and atoms crash together, so the calculation blows up.

### What made Rahman's work special?

His 1964 paper was the first MD simulation of a real substance with a continuous, realistic force between atoms. It showed that computers could predict measurable properties such as how fast atoms diffuse in a liquid.

**Did you know?** The **Aneesur Rahman Prize** of the American Physical Society, one of the top honours in computational physics, is named after the Hyderabad-born scientist.

**Sources:** [Molecular dynamics (Wikipedia)](https://en.wikipedia.org/wiki/Molecular_dynamics) · [Aneesur Rahman (Wikipedia)](https://en.wikipedia.org/wiki/Aneesur_Rahman) · [Verlet integration (Wikipedia)](https://en.wikipedia.org/wiki/Verlet_integration) · [Berni Alder (Wikipedia)](https://en.wikipedia.org/wiki/Berni_Alder)

**Next:** Simulating argon is one thing; simulating a protein with thousands of atoms in water is another. When did MD first reach the molecules of life?

?? How many argon atoms did Aneesur Rahman simulate in 1964? || 8 || *864 || 1 million || It was the first MD of a real liquid with realistic forces.

## How did MD reach proteins and drugs?

**Short answer:** In **1977 Andrew McCammon**, **Bruce Gelin** and **Martin Karplus** published the first MD simulation of a protein, the small **BPTI** protein, for about **9 picoseconds**. It showed that proteins are flexible, not rigid statues. Simulation programs such as **CHARMM** (1983), **AMBER**, **GROMACS** (from 1991) and **NAMD** made MD widely available. Today MD helps drug designers see how a medicine fits into its target and how long it stays bound.

### Why does protein motion matter?

- Many enzymes open and close like hands to grab their target.
- Hidden pockets can appear only briefly, offering new places for drugs to bind.
- Small changes in motion can explain why a mutation causes disease.

### How do simulations handle water and temperature?

Proteins are surrounded by thousands of water molecules, often included one by one. A **periodic box** repeats the system in all directions so there are no edges. **Thermostats** and **barostats** keep temperature and pressure near real conditions.

### Did MD help make real medicines?

Yes. In the early **2000s**, MD studies of the HIV enzyme **integrase** by McCammon's group revealed a hidden pocket, an insight that helped in developing **raltegravir**, an HIV drug approved in **2007**. MD is now a routine part of drug discovery in pharmaceutical companies, alongside experiments.

**Did you know?** The 1977 protein simulation covered less time than it takes light to cross a few millimetres, yet it took a large share of a powerful computer of that era.

**Sources:** [Martin Karplus (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/2013/karplus/facts/) · [GROMACS (Wikipedia)](https://en.wikipedia.org/wiki/GROMACS) · [CHARMM (Wikipedia)](https://en.wikipedia.org/wiki/CHARMM) · [Bovine pancreatic trypsin inhibitor (Wikipedia)](https://en.wikipedia.org/wiki/Bovine_pancreatic_trypsin_inhibitor)

**Next:** Proteins fold and drugs unbind over microseconds to seconds, far beyond those early picoseconds. How did special machines and millions of home computers stretch MD's reach?

?? What did the first protein MD simulation in 1977 show? || Proteins are rigid || *Proteins are flexible || Water has no effect || McCammon, Gelin and Karplus simulated BPTI for about 9 picoseconds.

## How far can molecular dynamics reach today?

**Short answer:** In **2008 D. E. Shaw Research** built **Anton**, a supercomputer designed only for MD; by **2010** it had simulated a small protein for about a **millisecond**, roughly a hundred million times longer than the 1977 run. **Folding@home**, started at **Stanford** in **2000**, links volunteers' home computers; in **2020**, while studying the coronavirus, it was reported to pass **one exaflop**, more raw power than any supercomputer then. Machine-learning force fields and enhanced-sampling methods now push MD to bigger systems and longer times.

### What did Folding@home find about the coronavirus?

Volunteers simulated the virus's **spike protein** and other proteins, revealing how the spike opens and finding hidden pockets that could be drug targets. Results were published and shared openly.

### What are enhanced-sampling methods?

Some events are so rare that even long simulations never see them. Methods such as **metadynamics** (proposed by **Alessandro Laio** and **Michele Parrinello** in **2002**) push the system over energy barriers so rare events happen sooner, then correct the results.

### What are MD's limits?

- Results depend on the quality of the force field.
- Ordinary force fields cannot break bonds.
- Even millisecond runs miss slow processes like some protein folding, which can take seconds.

**Did you know?** Indian groups, for example at **IISc**, **NCBS Bengaluru** and the **IITs**, use MD to study proteins of tuberculosis and malaria parasites as possible drug targets.

**Sources:** [Anton (computer) (Wikipedia)](https://en.wikipedia.org/wiki/Anton_(computer)) · [Folding@home (Wikipedia)](https://en.wikipedia.org/wiki/Folding@home) · [Metadynamics (Wikipedia)](https://en.wikipedia.org/wiki/Metadynamics) · [D. E. Shaw Research (Wikipedia)](https://en.wikipedia.org/wiki/D._E._Shaw_Research)

**Next:** All of these methods rest on one foundation: quantum mechanics applied to electrons in molecules. How did quantum chemistry begin, and how far has it come?

?? Which project was reported to pass one exaflop in 2020? || Anton || *Folding@home || MANIAC || Volunteers' home computers were studying the coronavirus.
