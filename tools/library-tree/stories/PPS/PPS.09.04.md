# PPS.09.04 Quantum states and operators: the language of the quantum world
> Every quantum system, from a single electron to a quantum computer, is described by a "state" and measured with "operators". These are mathematical objects: arrows in an abstract space and rules that act on them. Learning this language turns quantum strangeness into clear, calculable rules. What is a quantum state, and how do operators tell us what we can measure?

## What is a quantum state?

**Short answer:** A quantum state holds everything that can be known about a system. Mathematically it is a **state vector**, an arrow in an abstract space, written in **Paul Dirac's** "bra-ket" notation as |ψ⟩ (a "ket"). Dirac introduced the notation in **1939**, building on his 1930 book *The Principles of Quantum Mechanics*. In **1932 John von Neumann** gave the theory a rigorous base in his book *Mathematical Foundations of Quantum Mechanics*, where states live in a **Hilbert space**.

### What is a state vector?

A state vector lists how much of each possible outcome the system contains, using **complex numbers** called amplitudes. An electron's spin, for example, can be written as a mix of "up" and "down": |ψ⟩ = a|↑⟩ + b|↓⟩. The squares of the sizes of a and b give the chances of finding up or down, so they must add up to 1.

### How was spin discovered?

- In **1922 Otto Stern and Walther Gerlach** sent silver atoms through an uneven magnetic field in Frankfurt.
- Instead of a smear, the beam split into just **two spots**: the atoms' magnetism came in only two settings.
- In **1925 George Uhlenbeck and Samuel Goudsmit** explained this as electron **spin**, a built-in quantum property with two values, called spin-½.

### How can we picture a single qubit's state?

Any state of a two-level system, such as spin or a qubit, can be drawn as a point on the surface of a ball called the **Bloch sphere**, named after **Felix Bloch**. The north pole is "up", the south pole is "down", and every other point is a superposition. Quantum gates in a quantum computer are rotations of this ball.

**Did you know?** Dirac split the word "bracket" into "**bra**" ⟨φ| and "**ket**" |ψ⟩, so that putting them together, ⟨φ|ψ⟩, makes a complete "bra-ket". The playful notation is now used in every quantum physics textbook.

**Sources:** [Bra–ket notation (Wikipedia)](https://en.wikipedia.org/wiki/Bra%E2%80%93ket_notation) · [Stern–Gerlach experiment (Wikipedia)](https://en.wikipedia.org/wiki/Stern%E2%80%93Gerlach_experiment) · [Spin (Britannica)](https://www.britannica.com/science/spin-atomic-physics) · [Bloch sphere (Wikipedia)](https://en.wikipedia.org/wiki/Bloch_sphere) · [P. A. M. Dirac (Britannica)](https://www.britannica.com/biography/P-A-M-Dirac)

**Next:** A state is an arrow, but what space does it point in, and how do we compare two arrows? What are Hilbert spaces and inner products?

?? What did the Stern–Gerlach experiment (1922) show? || That atoms are solid || *That atomic magnetism comes in only two settings, later explained as spin || That light is a wave || The beam split into two spots instead of a smear.

## What are Hilbert spaces and inner products?

**Short answer:** A **Hilbert space** is the stage on which quantum states live: a space of vectors, possibly with infinitely many directions, where lengths and angles are well defined. It is named after the German mathematician **David Hilbert**, whose work on infinite-dimensional spaces in the early **1900s** turned out, two decades later, to be exactly what quantum mechanics needed. The key tool for comparing states is the **inner product** ⟨φ|ψ⟩.

### What does the inner product tell us?

- ⟨φ|ψ⟩ measures how much state ψ "overlaps" with state φ, like the shadow of one arrow on another.
- Its squared size, |⟨φ|ψ⟩|², is the **probability** that a system in state ψ will be found in state φ: this is the **Born rule** in its cleanest form.
- If the inner product is zero, the states are **orthogonal**: perfectly distinguishable, like "up" and "down".

### How big can a Hilbert space be?

A single qubit needs a space with **2** directions. Two qubits need **4**, three need **8**, and n qubits need **2ⁿ**. Just **300 qubits** would need more directions than there are atoms in the observable universe (about 10⁸⁰). This explosive growth is why classical computers struggle to simulate quantum systems, and why quantum computers might do better.

### Why must states be normalised?

The total probability of all outcomes must be 1, so every state vector has length 1: ⟨ψ|ψ⟩ = 1. Only the direction of the arrow carries physical meaning; multiplying a state by an overall phase changes nothing we can measure.

### What about a particle moving in space?

For a particle that can be anywhere, the Hilbert space is infinite-dimensional: the state is a **wavefunction** ψ(x), and the inner product becomes an integral over all positions. This is the space Schrödinger's equation works in.

**Did you know?** When **Werner Heisenberg** built matrix mechanics in **1925**, he did not know what a matrix was; **Max Born** recognised the rules as matrix multiplication. Hilbert reportedly joked that physicists found the right equations only because they ignored his advice.

**Sources:** [Hilbert space (Britannica)](https://www.britannica.com/science/Hilbert-space) · [Hilbert space (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert_space) · [Inner product space (Wikipedia)](https://en.wikipedia.org/wiki/Inner_product_space) · [David Hilbert (Britannica)](https://www.britannica.com/biography/David-Hilbert) · [Matrix mechanics (Wikipedia)](https://en.wikipedia.org/wiki/Matrix_mechanics)

**Next:** States tell us what a system is like, but measurements need rules too. How do operators, eigenvalues and density matrices turn states into the numbers our instruments read?

?? How many directions does the Hilbert space of 10 qubits have? || 10 || 20 || *1,024 (2¹⁰) || The size doubles with every qubit added.

## How do operators, eigenvalues and density operators work?

**Short answer:** Every measurable quantity, such as energy, position or spin, is represented by an **operator**: a rule that turns one state vector into another. Measurable quantities use **Hermitian operators**, whose special states, the **eigenvectors**, stay pointing the same way when the operator acts, only stretched by a number, the **eigenvalue**. A measurement can only ever give one of these eigenvalues. For systems we do not know completely, physicists use **density operators**, introduced by **von Neumann** and **Lev Landau** in **1927**.

### What are eigenvalues and eigenvectors?

When an operator A acts on its eigenvector |a⟩, it gives back the same vector times a number: A|a⟩ = a|a⟩. For the energy operator (the **Hamiltonian**), the eigenvalues are the allowed energy levels; the sharp spectral lines of hydrogen are differences between these eigenvalues. Hermitian operators always have **real** eigenvalues, which is why they suit quantities we read on dials.

### What happens when operators do not commute?

- For ordinary numbers, a × b = b × a. For operators, the order can matter.
- Position and momentum obey [x, p] = iħ: they do not commute, and this is the mathematical root of **Heisenberg's uncertainty principle**.
- Quantities whose operators commute, such as energy and angular momentum in an atom, can be known sharply together.

### What is a density operator?

A **pure state** is a single state vector. But often we have a **mixed state**: a lab might prepare "up" half the time and "down" half the time without telling us which. The density operator ρ captures both kinds of uncertainty, quantum and ignorance, in one object. Its **von Neumann entropy** measures how mixed a state is, and it is central to quantum information and to thermodynamics.

### How does entanglement appear in this language?

Two systems are **entangled** when their joint state cannot be written as a simple product of separate states. Looking at just one half of an entangled pair, its density operator appears completely mixed, even though the whole is a pure state. Indian researchers at **IISER, RRI Bengaluru** and the **IITs** work on such entanglement measures under the National Quantum Mission.

**Did you know?** The Hamiltonian is named after the Irish mathematician **William Rowan Hamilton**, who reformulated mechanics in **1833**, almost a century before quantum theory used his idea as its central operator.

**Sources:** [Eigenvalues and eigenvectors (Wikipedia)](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors) · [Density matrix (Wikipedia)](https://en.wikipedia.org/wiki/Density_matrix) · [Canonical commutation relation (Wikipedia)](https://en.wikipedia.org/wiki/Canonical_commutation_relation) · [Quantum mechanics (Britannica)](https://www.britannica.com/science/quantum-mechanics-physics) · [Raman Research Institute](https://www.rri.res.in/)

**Next:** Density operators also describe huge collections of particles at a temperature. When billions of identical quantum particles crowd together, what new rules appear, from Bose and Einstein to Fermi and Dirac?

?? Why do measurable quantities use Hermitian operators? || They are easier to write || *Their eigenvalues are always real numbers, like dial readings || They always commute || A measurement can only give one of the eigenvalues.
