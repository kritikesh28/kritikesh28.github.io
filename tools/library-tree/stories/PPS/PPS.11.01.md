# PPS.11.01 Equilibrium statistical mechanics: from atoms to temperature
> A glass of water holds about 10²⁵ molecules, each moving and colliding billions of times a second. No one could ever track them all. Yet the water has a steady temperature, pressure and density that can be measured with simple instruments. Statistical mechanics explains how: by using probability to connect the hidden world of atoms to the everyday properties of matter. How do countless random motions add up to the calm, predictable world of thermodynamics?

## How did Boltzmann connect atoms to entropy?

**Short answer:** In the **1870s Ludwig Boltzmann** in Austria argued that the properties of a gas come from the statistics of its molecules. A given state we can see, such as "gas at 25 °C filling a box", can be produced by an enormous number of hidden arrangements of molecules, called **microstates**. Boltzmann showed that **entropy** measures this number: **S = k log W**, where **W** counts the microstates and **k** is now called **Boltzmann's constant**. In **1902** the American **Josiah Willard Gibbs** gave the field its general form in his book *Elementary Principles in Statistical Mechanics*.

### What is a microstate?

Think of tossing **100 coins**. There is only one way to get all heads, but about **10²⁹** ways to get exactly 50 heads and 50 tails. A "macrostate" like "half heads" corresponds to many microstates, so it is overwhelmingly more likely. For a gas with trillions of trillions of molecules, the most likely macrostate becomes practically certain, and that is **equilibrium**.

### What is Boltzmann's constant?

- It links temperature to energy: at temperature T, typical molecular energies are about **kT**.
- Since the **2019** redefinition of the SI units, it is fixed exactly at **1.380649 × 10⁻²³ joules per kelvin**.
- The kelvin itself is now defined through this constant, not through the properties of water.

### What are Gibbs's ensembles?

Gibbs imagined a huge collection of copies of a system, an **ensemble**, each in a different microstate. The **microcanonical** ensemble has fixed energy; the **canonical** ensemble is in contact with a heat bath at fixed temperature; the **grand canonical** ensemble can also exchange particles. Choosing the right ensemble makes calculations practical.

**Did you know?** Boltzmann's formula **S = k log W** is carved on his tombstone in Vienna's Zentralfriedhof, though he never wrote it in exactly that form; **Max Planck** did, in **1900**.

**Sources:** [Statistical mechanics (Britannica)](https://www.britannica.com/science/statistical-mechanics) · [Ludwig Boltzmann (Britannica)](https://www.britannica.com/biography/Ludwig-Boltzmann) · [Boltzmann constant (Wikipedia)](https://en.wikipedia.org/wiki/Boltzmann_constant) · [Statistical ensemble (Wikipedia)](https://en.wikipedia.org/wiki/Ensemble_(mathematical_physics)) · [J. Willard Gibbs (Britannica)](https://www.britannica.com/biography/J-Willard-Gibbs)

**Next:** Knowing that equilibrium is the most probable state is a start. How do physicists actually calculate energies, pressures and heat capacities, and what is the famous "partition function"?

?? What does W stand for in Boltzmann's S = k log W? || The weight of the gas || *The number of microstates matching what we observe || The work done || Entropy grows with the number of hidden arrangements.

## What is the Boltzmann distribution, and why does it matter?

**Short answer:** In a system at temperature T, the chance of finding a molecule in a state with energy E falls off as **e^(−E/kT)**, the **Boltzmann factor**. High-energy states are rare at low temperatures and more common as it heats up. Adding these factors over all states gives the **partition function**, **Z**, from which every thermodynamic property, energy, pressure, entropy and heat capacity, can be calculated. It is the master key of equilibrium statistical mechanics.

### Where do we see the Boltzmann factor?

- **Air thins with height**: the density of the atmosphere falls roughly exponentially, halving about every **5.5 km**.
- **Chemical reactions speed up with heat**: the **Arrhenius equation** (1889) uses the Boltzmann factor for the energy barrier, which is why food spoils faster outside the fridge.
- **Semiconductors**: the number of electrons that can carry current in silicon rises steeply with temperature.

### What is the equipartition theorem?

Classical statistical mechanics predicts that each independent way a molecule can store energy, moving, spinning or vibrating, gets on average **½kT**. This explains why gases like helium and nitrogen have different heat capacities. Its failures at low temperatures, where vibrations "freeze out", were early clues for quantum theory.

### How do we decide whether ice melts?

A system at fixed temperature does not simply seek the lowest energy; it minimises its **free energy**, F = E − TS, a balance of energy and entropy. Ice has lower energy, liquid water has higher entropy. Above **0 °C** at normal pressure, the entropy term wins and the ice melts.

**Did you know?** Maxwell and Boltzmann's distribution of molecular speeds means that, at room temperature, a typical nitrogen molecule in your room is moving at about **500 m/s**, faster than a passenger jet.

**Sources:** [Boltzmann distribution (Wikipedia)](https://en.wikipedia.org/wiki/Boltzmann_distribution) · [Partition function (Wikipedia)](https://en.wikipedia.org/wiki/Partition_function_(statistical_mechanics)) · [Equipartition theorem (Wikipedia)](https://en.wikipedia.org/wiki/Equipartition_theorem) · [Arrhenius equation (Britannica)](https://www.britannica.com/science/Arrhenius-equation) · [Free energy (Britannica)](https://www.britannica.com/science/free-energy)

**Next:** Statistical mechanics is easy for gases whose molecules barely interact, but hard when particles strongly influence each other. How do physicists handle interacting systems, from magnets to proteins and even artificial intelligence?

?? What does a system at fixed temperature minimise? || Its energy alone || *Its free energy, which balances energy and entropy || Its volume || This is why ice melts above 0 °C at normal pressure.

## How does statistical mechanics handle interacting particles?

**Short answer:** When particles affect one another, as atomic magnets do in iron, the partition function becomes extremely hard to compute. Physicists use **simplified models**, such as the **Ising model** of tiny magnets on a grid, exact solutions where possible (**Lars Onsager** solved the two-dimensional Ising model in **1944**), approximations such as **mean-field theory**, and **computer simulation**. The **Metropolis Monte Carlo** method of **1953** and **molecular dynamics** let computers sample millions of microstates. These tools now reach far beyond physics.

### Why was Onsager's solution so important?

- It was the first exact proof that a simple model with only local interactions can show a sharp **phase transition**.
- It gave precise "critical exponents" that differed from mean-field predictions.
- It inspired the later **renormalisation group** theory of critical phenomena, which won **Kenneth Wilson** the **1982 Nobel Prize**.

### How does it help biology and chemistry?

Simulations based on statistical mechanics model **protein folding**, drug binding and how DNA melts. They help design new materials and catalysts. Indian groups, at **IISc Bengaluru**, **JNCASR** and **TIFR Hyderabad**, use such methods to study water, glasses and biomolecules.

### What does it have to do with artificial intelligence?

In **1982 John Hopfield** built a neural network whose memory works like the energy landscape of a magnet. **Geoffrey Hinton** then developed the **Boltzmann machine**, which learns using the Boltzmann distribution. The two received the **2024 Nobel Prize in Physics** for foundational work enabling machine learning with artificial neural networks.

**Did you know?** The Ising model was proposed by **Wilhelm Lenz** in **1920** and given to his student **Ernst Ising**, who solved only the one-dimensional case and wrongly concluded it showed no phase transition in any dimension.

**Sources:** [Ising model (Britannica)](https://www.britannica.com/science/Ising-model) · [Lars Onsager (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1968/onsager/facts/) · [Monte Carlo method (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_method) · [Nobel Prize in Physics 2024 (Nobel Prize)](https://www.nobelprize.org/prizes/physics/2024/summary/) · [Boltzmann machine (Wikipedia)](https://en.wikipedia.org/wiki/Boltzmann_machine)

**Next:** Equilibrium is where systems end up, but real life is about getting there: heat flowing, milk mixing into tea, time running only forwards. What is irreversible thermodynamics, and why does time have an arrow?

?? Who solved the two-dimensional Ising model exactly in 1944? || Ernst Ising || *Lars Onsager || Ludwig Boltzmann || It proved a simple local model can show a sharp phase transition.
