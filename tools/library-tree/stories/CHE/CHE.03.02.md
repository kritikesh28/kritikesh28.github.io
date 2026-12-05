# CHE.03.02 Density functional theory: the workhorse of quantum chemistry
> To know how a molecule behaves, you need to know where its electrons are. Solving the full quantum equations for many electrons is hopelessly hard, but in 1964 two physicists proved a shortcut: everything can be worked out from the electron density alone. Density functional theory, or DFT, now runs on supercomputers worldwide every day. How did this shortcut become one of the most used ideas in all of science?

## Where did density functional theory come from?

**Short answer:** In **1927 Llewellyn Thomas** and **Enrico Fermi** tried to describe atoms using only the **electron density**, how thickly electrons fill each point in space, rather than tracking every electron. Their model was rough. In **1964 Pierre Hohenberg** and **Walter Kohn** proved that the ground-state density in principle determines **everything** about a system. In **1965 Kohn** and **Lu Jeu Sham** gave a practical recipe, the **Kohn–Sham equations**. Kohn shared the **1998 Nobel Prize in Chemistry** with **John Pople**.

### Why is the density such a big simplification?

- A wavefunction for N electrons depends on **3N** coordinates; for 100 electrons that is 300 dimensions.
- The density depends on just **three**: x, y and z.
- So DFT can handle hundreds or thousands of atoms where older methods managed only a few.

### What is the Kohn–Sham trick?

Kohn and Sham imagined a set of fake, non-interacting electrons arranged to have exactly the same density as the real ones. Those fake electrons are easy to calculate. All the hard physics of electrons avoiding one another is pushed into one term, the **exchange-correlation** energy.

### What is the catch?

Nobody knows the exact formula for the exchange-correlation energy. DFT is exact in theory, but in practice it depends on approximations, called **functionals**, and choosing one is part of the craft.

**Did you know?** Walter Kohn fled Austria as a teenager in **1939** on a children's rescue train to Britain; he went on to win a Nobel Prize in **Chemistry** though he was trained as a physicist.

**Sources:** [Density functional theory (Wikipedia)](https://en.wikipedia.org/wiki/Density_functional_theory) · [Nobel Prize in Chemistry 1998 (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1998/summary/) · [Walter Kohn (Britannica)](https://www.britannica.com/biography/Walter-Kohn) · [Thomas–Fermi model (Wikipedia)](https://en.wikipedia.org/wiki/Thomas%E2%80%93Fermi_model)

**Next:** If the key formula is unknown, how do chemists choose an approximation? What is "Jacob's ladder", and why is B3LYP so famous?

?? What did Hohenberg and Kohn prove in 1964? || Electrons never interact || *The electron density determines all ground-state properties || Atoms are made of quarks || It is the foundation of density functional theory.

## How do chemists choose a functional?

**Short answer:** Approximate functionals grew in steps. The **local density approximation (LDA)**, from the **1960s–80s**, treats each point like a uniform electron gas. **Generalised gradient approximations (GGA)**, such as **PBE** (**1996**, John Perdew, Kieron Burke and Matthias Ernzerhof), also use how fast the density changes. In **1993 Axel Becke** mixed in some exact exchange, creating **hybrid** functionals; **B3LYP**, built on his idea, became the most used in chemistry. In **2001 Perdew** described these levels as **Jacob's ladder**, climbing from simple and fast to accurate and costly.

### What are the rungs of Jacob's ladder?

- **LDA**: density only.
- **GGA**: density plus its gradient.
- **Meta-GGA**: adds the kinetic energy density (for example SCAN, 2015).
- **Hybrids**: add exact exchange.
- **Double hybrids**: add a piece of more advanced theory.

### Why do chemists and physicists favour different functionals?

Physicists simulating metals and crystals often use **PBE**, which is fast and reliable for solids. Chemists studying molecules often prefer hybrids like B3LYP, which give better reaction energies and molecular shapes.

### How famous are these papers?

Papers on DFT are among the most cited scientific papers ever. In a **2014** Nature survey of the top 100 papers of all time, Becke's 1993 paper and the Lee–Yang–Parr paper of 1988 both ranked in the **top ten**.

**Did you know?** Standard DFT misses the weak "sticky" forces between molecules. **Stefan Grimme's** add-on **dispersion corrections** (from **2004**) fixed much of this and are now used almost by default.

**Sources:** [Hybrid functional (Wikipedia)](https://en.wikipedia.org/wiki/Hybrid_functional) · [Local-density approximation (Wikipedia)](https://en.wikipedia.org/wiki/Local-density_approximation) · [The top 100 papers (Nature)](https://www.nature.com/news/the-top-100-papers-1.16224) · [Jacob's ladder of DFT (Wikipedia: DFT)](https://en.wikipedia.org/wiki/Density_functional_theory#Approximations_(exchange%E2%80%93correlation_functionals))

**Next:** With a good functional in hand, what can DFT actually do for batteries, medicines and new materials, and where does it still fail?

?? Who introduced hybrid functionals in 1993? || Walter Kohn || *Axel Becke || Enrico Fermi || Becke mixed exact exchange into DFT, leading to B3LYP.

## What can DFT do today, and where does it fail?

**Short answer:** DFT is used in many tens of thousands of research papers each year. It predicts molecular shapes, reaction energies, colours and the properties of crystals. Since **2011** the **Materials Project**, started at Lawrence Berkeley National Laboratory, has used DFT to calculate properties of more than 100,000 materials and shares them freely online. DFT also supplies the training data for new AI models of atoms. Yet it struggles with some problems, such as accurate **band gaps** of semiconductors and molecules with strongly interacting electrons.

### Where is DFT used?

- **Batteries**: finding electrode materials that store more lithium or sodium.
- **Catalysis**: understanding how metals speed up reactions, for example making ammonia.
- **Drugs**: checking how a molecule's electrons make it react.
- **Planetary science**: predicting how iron behaves deep inside the Earth.

### What is the band-gap problem?

Common functionals underestimate the energy needed to free an electron in a semiconductor, sometimes by half. Hybrid functionals and more advanced methods reduce the error but cost more computer time.

### Where are Indian scientists active?

Groups at **IISc Bengaluru**, **JNCASR**, the IITs and **IISERs** use DFT to design catalysts, battery materials and 2D materials such as graphene-like sheets, often running on India's **PARAM** supercomputers.

**Did you know?** DFT calculations are so common that they use a large share of time on many national supercomputers, alongside climate and weather models.

**Sources:** [Materials Project (Wikipedia)](https://en.wikipedia.org/wiki/Materials_Project) · [Band gap (Wikipedia)](https://en.wikipedia.org/wiki/Band_gap) · [Density functional theory (Wikipedia)](https://en.wikipedia.org/wiki/Density_functional_theory) · [JNCASR (Wikipedia)](https://en.wikipedia.org/wiki/Jawaharlal_Nehru_Centre_for_Advanced_Scientific_Research)

**Next:** DFT gives the forces on atoms in a frozen moment. How do chemists turn those forces into a movie of molecules moving, the method called molecular dynamics?

?? Since which year has the Materials Project shared DFT data on materials? || 1965 || *2011 || 1998 || It is run from Lawrence Berkeley National Laboratory.
