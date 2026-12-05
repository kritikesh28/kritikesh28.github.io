# PPS.04.01 Electronic structure of materials: why copper conducts and glass does not
> Copper carries electricity easily, glass blocks it, and silicon sits in between, which is why it powers every computer chip. The difference lies in how electrons behave inside the regular arrangement of atoms in a solid. The theory of electronic structure, built on quantum mechanics, explains this and now lets scientists design new materials on a computer before making them. How do electrons move through solids?

## Why do some materials conduct electricity and others not?

**Short answer:** In **1900 Paul Drude** imagined metals as a "gas" of free electrons bouncing among fixed ions, explaining why metals conduct electricity and heat. The model needed quantum mechanics to work properly: **Arnold Sommerfeld** (**1927**) treated the electrons as quantum particles, and **Felix Bloch** (**1928**) showed how electron waves travel through a perfectly repeating crystal. This led to **band theory** (**Alan Wilson**, **1931**): electrons can only have energies in certain **bands**, separated by forbidden **band gaps**. Whether a band is full or partly empty decides whether a solid is a **metal**, **semiconductor** or **insulator**.

### What are energy bands?

A single atom has sharp energy levels. When billions of atoms join in a crystal, each level spreads into a nearly continuous **band** of energies, like many guitar strings tuned slightly differently. Between bands there may be gaps where no electron states exist. Electrons fill the lowest states first, up to an energy called the **Fermi level**.

### What decides metal, semiconductor or insulator?

- In a **metal**, the highest occupied band is only partly full, so electrons can easily move into nearby empty states and carry current.
- In an **insulator** such as diamond or glass, the highest band is full and the next band lies far above, across a gap of several electron-volts.
- In a **semiconductor** such as silicon (gap about **1.1 eV**), the gap is small enough that heat, light or added impurities can lift some electrons across.

### Why does a metal's resistance rise with temperature?

In a perfect crystal at absolute zero, Bloch's electron waves would flow without scattering. Real resistance comes from **vibrating atoms** (more at higher temperature) and **impurities**. That is why copper wires heat up and lose more energy when hot, and why the purest metals conduct best when very cold.

**Did you know?** Electrons in copper drift along a wire surprisingly slowly, often less than a millimetre per second, yet a light turns on almost instantly because the electric signal travels along the wire near the speed of light.

**Sources:** [Band theory (Britannica)](https://www.britannica.com/science/band-theory) · [Drude model (Wikipedia)](https://en.wikipedia.org/wiki/Drude_model) · [Bloch's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Bloch%27s_theorem) · [Electronic band structure (Wikipedia)](https://en.wikipedia.org/wiki/Electronic_band_structure) · [Felix Bloch (Nobel Prize)](https://www.nobelprize.org/prizes/physics/1952/bloch/biographical/)

**Next:** Band theory needs to know exactly where atoms sit in a crystal. How did X-rays reveal crystal structures, and how do computers now calculate the electronic structure of new materials?

?? According to band theory, what makes a material a metal? || Its band gap is very large || *Its highest occupied band is only partly filled || It has no electrons || Partly filled bands let electrons move into empty states and carry current.

## How do we find crystal structures and calculate electrons in them?

**Short answer:** In **1912 Max von Laue** showed that crystals diffract **X-rays**, proving both that X-rays are waves and that atoms in crystals form regular lattices. **William Henry Bragg** and his son **William Lawrence Bragg** turned this into a method to determine crystal structures (**Nobel Prize 1915**). To calculate electron behaviour, **density functional theory** (DFT), founded by **Pierre Hohenberg**, **Walter Kohn** (**1964**) and **Lu Jeu Sham** (**1965**), replaced the impossibly complex many-electron problem with a manageable one. Kohn shared the **1998 Nobel Prize in Chemistry**, and DFT is now among the most used methods in science.

### What is Bragg's law?

X-rays reflected from parallel planes of atoms reinforce each other only at certain angles, when the extra path length is a whole number of wavelengths. Measuring these angles reveals the spacing between atomic planes. Lawrence Bragg was just **25** when he shared the Nobel Prize, still the youngest physics laureate. X-ray crystallography later revealed the structures of salt, diamond, DNA and proteins.

### Why is density functional theory so powerful?

A piece of material contains trillions of interacting electrons; solving their quantum equations directly is hopeless. Kohn and colleagues proved that the ground-state energy depends only on the **electron density**, a function of just three coordinates. Practical DFT calculations then predict crystal structures, bond strengths, band gaps and magnetic properties for materials with hundreds of atoms.

### How are computers discovering new materials?

- Databases such as the **Materials Project** (started **2011**) store DFT results for over a hundred thousand compounds.
- Researchers screen them for promising **battery**, **solar cell** and **catalyst** materials.
- Machine-learning models trained on DFT data now suggest new stable crystals at huge scale, though each prediction still needs testing in the lab.

**Did you know?** Indian chemist **C. N. R. Rao**, who worked on solid-state and materials chemistry for decades in Bengaluru, received the **Bharat Ratna** in **2014**, and the **JNCASR** institute he founded is a leading centre for materials research.

**Sources:** [X-ray diffraction (Britannica)](https://www.britannica.com/science/X-ray-diffraction) · [Bragg's law (Wikipedia)](https://en.wikipedia.org/wiki/Bragg%27s_law) · [Density functional theory (Wikipedia)](https://en.wikipedia.org/wiki/Density_functional_theory) · [Walter Kohn (Nobel Prize)](https://www.nobelprize.org/prizes/chemistry/1998/kohn/facts/) · [Materials Project](https://next-gen.materialsproject.org/)

**Next:** In 2004 two physicists peeled single layers of carbon from pencil graphite with sticky tape. Why did this material, graphene, behave so strangely, and what other exotic electronic states have been found since?

?? What did Max von Laue show in 1912? || That electrons are waves || *That crystals diffract X-rays, revealing their regular atomic lattices || That metals are magnetic || His discovery founded X-ray crystallography.

## What new electronic materials are physicists exploring?

**Short answer:** In **2004 Andre Geim** and **Konstantin Novoselov** in Manchester isolated **graphene**, a single layer of carbon atoms, using sticky tape (**Nobel Prize 2010**). Its electrons behave as if they had **no mass**, moving at about **1 million m/s**. Since then, physicists have found **topological insulators** (insulating inside but conducting on their surfaces), and in **2018** "**twisted bilayer graphene**", two sheets rotated by about **1.1°**, which can become superconducting. Techniques like **ARPES** let scientists photograph electron bands directly.

### Why is graphene special?

Graphene's carbon atoms form a honeycomb, and its bands touch at points called **Dirac cones**, where electrons act like light particles. It is about **200 times** stronger than steel by weight, nearly transparent and an excellent conductor of heat and electricity. Researchers are developing it for flexible electronics, sensors and composites, though large-scale production remains challenging.

### What are topological materials?

- In **topological insulators**, predicted around **2005–2007**, the interior is insulating but the edges or surfaces conduct electricity in special protected channels.
- These states are robust against defects because of their mathematical **topology**, a property that does not change under smooth deformations.
- The **2016 Nobel Prize in Physics** honoured **David Thouless**, **Duncan Haldane** and **Michael Kosterlitz** for the theory of topological phases.

### How can we see electron bands?

**Angle-resolved photoemission spectroscopy** (ARPES) shines ultraviolet light or X-rays on a crystal and measures the energy and direction of electrons knocked out, directly mapping the band structure. **Scanning tunnelling microscopes** reveal electron states atom by atom.

**Did you know?** The discovery of graphene began with "Friday night experiments", when Geim's group tried unusual ideas; peeling graphite with Scotch tape was one of them. Geim also won an **Ig Nobel Prize** in 2000 for levitating a frog with magnets, the only person to win both prizes.

**Sources:** [Graphene (Britannica)](https://www.britannica.com/science/graphene) · [Nobel Prize in Physics 2010 (Nobel Prize)](https://www.nobelprize.org/prizes/physics/2010/summary/) · [Topological insulator (Wikipedia)](https://en.wikipedia.org/wiki/Topological_insulator) · [Twisted bilayer graphene (Wikipedia)](https://en.wikipedia.org/wiki/Twisted_bilayer_graphene) · [ARPES (Wikipedia)](https://en.wikipedia.org/wiki/Angle-resolved_photoemission_spectroscopy)

**Next:** Electrons also carry a tiny magnetic arrow, their spin. How do billions of these arrows line up to make magnets, and how does magnetism store the world's data?

?? What did Geim and Novoselov use to isolate graphene in 2004? || A particle accelerator || *Sticky tape peeling layers from graphite || A laser || They won the 2010 Nobel Prize for experiments on this one-atom-thick carbon.
