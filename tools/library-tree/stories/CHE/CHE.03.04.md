# CHE.03.04 Quantum chemistry: explaining the chemical bond
> Why do two hydrogen atoms stick together while two helium atoms do not? Why is benzene so stable, and why are some reactions fast and others impossible? For centuries chemists could describe bonds but not explain them. Quantum mechanics, born in the 1920s, finally gave the answer, and quantum chemistry turned that answer into numbers a computer can calculate. How did chemists learn to compute molecules from first principles?

## How did quantum mechanics explain the chemical bond?

**Short answer:** In **1926 Erwin Schrödinger** published his wave equation for electrons. Just a year later, in **1927**, **Walter Heitler** and **Fritz London** used it to explain the bond in the **hydrogen molecule**: two electrons shared between two nuclei lower the energy. **Linus Pauling** built this into **valence bond theory** and the idea of **resonance**, summed up in his **1939** book *The Nature of the Chemical Bond* (Nobel **1954**). At the same time **Robert Mulliken** and **Friedrich Hund** developed **molecular orbital theory**, in which electrons spread over the whole molecule (Mulliken's Nobel, **1966**).

### What is the difference between the two theories?

- **Valence bond**: bonds are pairs of electrons shared between two atoms, close to chemists' line drawings.
- **Molecular orbital**: electrons occupy orbitals that belong to the whole molecule.
- Both are approximations to the same physics; molecular orbitals proved easier to compute.

### What did Hückel explain?

In **1931 Erich Hückel** used a simple orbital model to explain why rings with **6, 10 or 14** shared electrons, like **benzene**, are especially stable. This **4n + 2 rule** of aromaticity is still taught in every organic chemistry course.

### Why is oxygen magnetic?

Simple line drawings show oxygen with all electrons paired. Molecular orbital theory predicts two **unpaired electrons**, which make liquid oxygen stick to a magnet, exactly as experiments show.

**Did you know?** Paul Dirac wrote in **1929** that the laws needed for "the whole of chemistry" were now known, and the only difficulty was that the equations were too complicated to solve. Quantum chemistry has spent nearly a century tackling that difficulty.

**Sources:** [Quantum chemistry (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_chemistry) · [Linus Pauling (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1954/pauling/facts/) · [Robert S. Mulliken (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1966/mulliken/facts/) · [Hückel's rule (Wikipedia)](https://en.wikipedia.org/wiki/H%C3%BCckel%27s_rule) · [Heitler–London theory (Wikipedia: Valence bond theory)](https://en.wikipedia.org/wiki/Valence_bond_theory)

**Next:** Explaining a bond in hydrogen is easy compared with a drug molecule of 50 atoms. How did chemists turn quantum theory into computer programs?

?? Who first explained the bond in the hydrogen molecule in 1927? || Pauling and Mulliken || *Heitler and London || Hartree and Fock || They showed shared electrons lower the energy of two hydrogen atoms.

## How did quantum chemistry become computational?

**Short answer:** In **1928 Douglas Hartree** and in **1930 Vladimir Fock** developed the **Hartree–Fock** method, in which each electron moves in the average field of all the others. In **1951 Clemens Roothaan** rewrote it in a form suited to computers, and in **1950 Frank Boys** proposed **Gaussian functions** to make the hardest integrals fast. In **1970 John Pople** and co-workers released the program **Gaussian 70**, letting ordinary chemists run quantum calculations; Pople shared the **1998 Nobel Prize in Chemistry** with Walter Kohn.

### What is a basis set?

Orbitals are built from a set of simpler mathematical functions, like building a curve from Lego pieces. More pieces give a more accurate shape but take more computer time. Names such as **6-31G*** and **cc-pVTZ** describe these sets.

### What does Hartree–Fock miss?

It ignores how electrons dodge one another moment to moment, called **electron correlation**. The missing energy is small, but chemistry often depends on small energy differences, so better methods were needed.

### What is coupled cluster theory?

Introduced to chemistry by **Jiří Čížek** in **1966**, it adds correlation in a systematic way. In **1989 Krishnan Raghavachari**, **Gary Trucks**, **John Pople** and **Martin Head-Gordon** introduced **CCSD(T)**, now called the "**gold standard**" of quantum chemistry for many molecules. In Kolkata, **Debashis Mukherjee**, long at IACS, became known worldwide for extending coupled cluster theory to difficult molecules with several important electron arrangements.

**Did you know?** **Kenichi Fukui** and **Roald Hoffmann** shared the **1981** Nobel Prize for using orbitals to predict which reactions are allowed, showing that quantum chemistry could guide real lab work.

**Sources:** [Hartree–Fock method (Wikipedia)](https://en.wikipedia.org/wiki/Hartree%E2%80%93Fock_method) · [Nobel Prize in Chemistry 1998 (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1998/summary/) · [Coupled cluster (Wikipedia)](https://en.wikipedia.org/wiki/Coupled_cluster) · [Basis set (chemistry) (Wikipedia)](https://en.wikipedia.org/wiki/Basis_set_(chemistry)) · [Debashis Mukherjee (Wikipedia)](https://en.wikipedia.org/wiki/Debashis_Mukherjee)

**Next:** Gold-standard methods become slow very fast as molecules grow. Can clever algorithms, AI and quantum computers break that wall?

?? Which method is often called the "gold standard" of quantum chemistry? || Hückel theory || *CCSD(T) || Thomas–Fermi model || It adds electron correlation systematically and was introduced in 1989.

## What is the future of quantum chemistry?

**Short answer:** Accurate methods slow down steeply as molecules grow: doubling the size can make CCSD(T) about **128 times** slower. Since the **2010s**, "local" methods such as **DLPNO-CCSD(T)** from **Frank Neese's** group have brought near gold-standard accuracy to molecules of hundreds of atoms. In **2020**, neural-network wavefunctions such as **FermiNet** (Google DeepMind) and **PauliNet** began solving the Schrödinger equation directly. **Quantum computers** may one day handle molecules that defeat classical computers; the **variational quantum eigensolver**, proposed in **2014**, is one early approach.

### Why might quantum computers help chemistry?

- Electrons follow quantum rules, so a quantum computer can in principle mimic them naturally.
- Molecules like the iron–sulphur cluster that fixes nitrogen in bacteria are too complex for exact classical methods.
- So far, quantum computers have only simulated small molecules; experts disagree on when they will beat classical methods for useful chemistry.

### How is quantum chemistry used every day?

It predicts **reaction paths**, the colours of dyes, how drugs bind, and the spectra used to identify molecules in space. Programs such as **Gaussian**, **ORCA**, **Q-Chem** and **NWChem** are used by tens of thousands of researchers.

### What is India's role?

India's **National Quantum Mission**, approved in **2023** with a reported budget of about **₹6,000 crore**, aims to build quantum computers, and quantum chemistry is one expected use. Indian theoretical chemists at IISc, IACS, IITs and TIFR continue to develop new methods.

**Did you know?** The program **ORCA** is free for academic users, which helped make high-level quantum chemistry available to students in many countries, including India.

**Sources:** [ORCA (quantum chemistry program) (Wikipedia)](https://en.wikipedia.org/wiki/ORCA_(quantum_chemistry_program)) · [Variational quantum eigensolver (Wikipedia)](https://en.wikipedia.org/wiki/Variational_quantum_eigensolver) · [FermiNet paper (arXiv)](https://arxiv.org/abs/1909.02487) · [National Quantum Mission (Wikipedia)](https://en.wikipedia.org/wiki/National_Quantum_Mission) · [Quantum computational chemistry (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_computational_chemistry)

**Next:** Computers can now predict which reactions work. But can chemistry also be made cleaner, wasting fewer atoms and less energy? How did green chemistry begin, and what is atom economy?

?? Which national programme, approved in 2023, aims to build quantum computers in India? || PARAM || *National Quantum Mission || Gaganyaan || Quantum chemistry is one of its expected uses.
