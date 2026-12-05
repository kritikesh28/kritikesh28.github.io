# CHE.03.01 Atomistic simulation: chemistry inside a computer
> Atoms are far too small and fast to watch one by one, so chemists build them inside computers instead. An atomistic simulation tracks every atom of a liquid, a crystal or a protein and calculates how they push, pull and move. It began on a room-sized machine at Los Alamos and now helps design batteries, medicines and new materials. How did chemistry learn to run experiments in silicon?

## How did chemists first simulate atoms?

**Short answer:** In **1953 Nicholas Metropolis**, **Arianna** and **Marshall Rosenbluth**, and **Augusta** and **Edward Teller** used the **MANIAC** computer at **Los Alamos** to simulate a simple fluid of particles. Their trick, now called the **Metropolis Monte Carlo** method, tried random small moves of the particles and accepted or rejected each one using a rule based on energy and temperature. It became one of the most influential algorithms of the twentieth century. In **1957 Berni Alder** and **Thomas Wainwright** ran a different kind of simulation, **molecular dynamics**, which follows particles in time using Newton's laws.

### Why simulate instead of experiment?

- Experiments show averages over billions of billions of molecules; a simulation shows **each atom**.
- Some conditions, like the centre of a planet or a split second inside an explosion, are hard or dangerous to create in a lab.
- Simulations let scientists test ideas cheaply before costly experiments.

### What is the Monte Carlo idea?

Named after the casino in Monaco, it uses **random numbers** to explore possibilities. Instead of following every collision, the computer samples many likely arrangements of atoms and averages their properties, such as pressure or energy. With enough samples, the average matches what a real material would show.

### What did the early machines look like?

MANIAC filled a room, used thousands of vacuum tubes and had less memory than a modern greeting card that plays music. The 1953 runs handled only a few hundred particles in two dimensions, yet they already reproduced the behaviour of a simple fluid.

**Did you know?** Arianna Rosenbluth wrote the code for the famous 1953 simulation. Her key role was long overlooked; she is now recognised as one of the first people to program a computer simulation of matter.

**Sources:** [Metropolis–Hastings algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm) · [Monte Carlo method (Britannica)](https://www.britannica.com/science/Monte-Carlo-method) · [Arianna W. Rosenbluth (Wikipedia)](https://en.wikipedia.org/wiki/Arianna_W._Rosenbluth) · [MANIAC I (Wikipedia)](https://en.wikipedia.org/wiki/MANIAC_I)

**Next:** A simulation is only as good as its description of how atoms attract and repel. What are force fields, and how did the 2013 Nobel Prize reward them?

?? Which method, introduced in 1953 at Los Alamos, samples random moves of particles? || Molecular dynamics || *Metropolis Monte Carlo || Hartree–Fock || It accepts or rejects random moves using energy and temperature.

## What are force fields, and why did they win a Nobel Prize?

**Short answer:** A **force field** is a set of simple formulas that gives the energy of a group of atoms from their positions: springs for bonds, hinges for angles, and attraction and repulsion between atoms that are not bonded. In **1924 John Lennard-Jones** proposed a widely used formula for how two neutral atoms attract at a distance and repel up close. From the **1960s–70s**, **Shneior Lifson**, **Arieh Warshel**, **Michael Levitt** and **Martin Karplus** built force fields for real molecules. In **1976 Warshel and Levitt** combined quantum mechanics for the reacting part of an enzyme with a force field for the rest, the **QM/MM** method. Karplus, Levitt and Warshel shared the **2013 Nobel Prize in Chemistry**.

### What goes into a force field?

- **Bond stretching** and **angle bending**, treated like springs.
- **Twisting** around bonds (torsions).
- **Van der Waals** forces and **electrostatic** attraction between charged atoms.
- Parameters fitted to experiments and to quantum calculations.

### Which force fields are used most?

Families such as **AMBER**, **CHARMM**, **GROMOS** and **OPLS** are widely used for proteins, DNA and drugs. Each comes with software that can simulate millions of atoms.

### Why combine quantum and classical methods?

Force fields cannot break or form bonds. Quantum methods can, but they are too slow for a whole protein. QM/MM uses quantum physics only where the chemistry happens, such as an enzyme's active site, and cheap classical physics everywhere else.

**Did you know?** The Nobel committee in 2013 said these methods brought chemical experiments into **cyberspace**: today, theory and computer models often guide chemists before they enter the lab.

**Sources:** [Nobel Prize in Chemistry 2013 (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/2013/summary/) · [Force field (chemistry) (Wikipedia)](https://en.wikipedia.org/wiki/Force_field_(chemistry)) · [Lennard-Jones potential (Wikipedia)](https://en.wikipedia.org/wiki/Lennard-Jones_potential) · [QM/MM (Wikipedia)](https://en.wikipedia.org/wiki/QM/MM)

**Next:** Hand-written formulas have limits. How are machine learning and supercomputers now changing atomistic simulation?

?? Which three scientists shared the 2013 Chemistry Nobel for multiscale models? || Kohn, Pople and Hoffmann || *Karplus, Levitt and Warshel || Alder, Wainwright and Rahman || They combined quantum and classical physics to model complex chemical systems.

## How are AI and supercomputers changing atomistic simulation?

**Short answer:** In **2007 Jörg Behler** and **Michele Parrinello** showed that a **neural network**, trained on accurate quantum calculations, could predict the energy of atoms almost as well as quantum mechanics but thousands of times faster. These **machine-learning potentials** now simulate water, metals and batteries. In **2023 Google DeepMind** reported that its **GNoME** model predicted about **2.2 million** new crystal structures, of which about **380,000** were judged most stable. In **2025** Meta and partners released **OMol25**, reported as more than **100 million** quantum calculations for training such models.

### What does a machine-learning potential learn?

- It is shown many small groups of atoms with their quantum-calculated energies and forces.
- It learns how energy depends on each atom's surroundings.
- It then predicts energies for new arrangements at a fraction of the cost.

### What can simulations design today?

Researchers use them to screen **battery electrolytes**, **catalysts** for clean fuels, **solar materials** and **drug molecules**. Thousands of candidates can be tested on a computer, and only the best are made in the lab. Claims of "new materials" still need laboratory confirmation; some predicted crystals have been questioned by other chemists.

### What is India doing?

India's **PARAM** supercomputers began in **1991** at **C-DAC, Pune**. Under the **National Supercomputing Mission** (started **2015**), many PARAM systems now run at IITs, IISc and other institutes, and Indian groups use them for materials and drug simulations.

**Did you know?** One pioneer of simulating liquids, **Aneesur Rahman**, was born in **Hyderabad** in **1927**; his 1964 simulation of liquid argon is a classic of the field.

**Sources:** [Millions of new materials discovered with deep learning (Google DeepMind)](https://deepmind.google/discover/blog/millions-of-new-materials-discovered-with-deep-learning/) · [Scaling deep learning for materials discovery (Nature)](https://www.nature.com/articles/s41586-023-06735-9) · [OMol25 dataset (arXiv)](https://arxiv.org/abs/2505.08762) · [PARAM (Wikipedia)](https://en.wikipedia.org/wiki/PARAM) · [National Supercomputing Mission (Wikipedia)](https://en.wikipedia.org/wiki/National_Supercomputing_Mission)

**Next:** Most of these AI models learn from one kind of quantum calculation above all others. What is density functional theory, and why is it the workhorse of computational chemistry?

?? What did Behler and Parrinello show in 2007? || Monte Carlo works for proteins || *Neural networks can predict atomic energies trained on quantum data || DFT is always exact || Machine-learning potentials are fast and close to quantum accuracy.
