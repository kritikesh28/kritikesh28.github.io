# ASC.06.03 Numerical stellar models: a star inside a computer
> We cannot cut a star open, and most stars live for millions to billions of years. Yet astronomers can tell you the temperature at the Sun's centre, how long it will shine and what it will become. They do it with stellar models: a handful of equations solved by computer, shell by shell, from the core to the surface. How do these models work, and how do we know they are right?

## What equations describe a star?

**Short answer:** A star is a ball of gas held together by gravity and supported by pressure. Stellar models solve four main equations for each layer: **hydrostatic equilibrium** (pressure balances gravity), **mass continuity** (how mass adds up outwards), **energy generation** (nuclear fusion in the core) and **energy transport** (by radiation or by convection). These need extra "ingredients": the **equation of state**, **opacity** (how hard it is for light to escape) and **nuclear reaction rates**. **Arthur Eddington**'s *The Internal Constitution of the Stars* (**1926**) laid much of the foundation.

### What is hydrostatic equilibrium?

At every depth, the weight of the layers above must be held up by the pressure below. If gravity wins, the star contracts and heats up; if pressure wins, it expands and cools. This balance is why stars are stable for most of their lives and why the Sun's core reaches about **15 million °C**.

### How does energy get out?

In the Sun's inner **70%** (by radius), energy moves by **radiation**: photons are absorbed and re-emitted countless times, taking more than **100,000 years** to cross. In the outer layers the gas **convects**, boiling like a pot. Convection is often handled by **mixing-length theory**, a simple recipe introduced by **Erika Böhm-Vitense** in **1958**.

### Which Indian scientists shaped this field?

- **Meghnad Saha**'s **ionisation equation** (**1920**) explained how temperature controls a star's spectrum, letting astronomers read stellar temperatures.
- **Subrahmanyan Chandrasekhar** showed in **1930** that white dwarfs cannot exceed about **1.4 solar masses**, the **Chandrasekhar limit**, and wrote classic books on stellar structure; he shared the **1983 Nobel Prize in Physics**.

**Did you know?** Before computers, stellar models were calculated by hand or with mechanical calculators, and a single model could take a team **weeks**. Today a laptop can compute a star's whole life in minutes.

**Sources:** [Stellar structure (Wikipedia)](https://en.wikipedia.org/wiki/Stellar_structure) · [Star: stellar structure (Britannica)](https://www.britannica.com/science/star-astronomy/Stellar-structure) · [Meghnad Saha (Britannica)](https://www.britannica.com/biography/Meghnad-Saha) · [Subrahmanyan Chandrasekhar (Nobel Prize)](https://www.nobelprize.org/prizes/physics/1983/chandrasekhar/biographical/) · [Mixing length model (Wikipedia)](https://en.wikipedia.org/wiki/Mixing_length_model)

**Next:** Equations are one thing; following a star through its whole life is another. How do computers evolve stars from birth to death, and how do they reveal the ages of star clusters?

?? Who derived the ionisation equation in 1920 that lets astronomers read stellar temperatures from spectra? || C. V. Raman || *Meghnad Saha || Homi Bhabha || Saha's equation links temperature to the ionisation of atoms in a star's atmosphere.

## How do computers follow a star's whole life?

**Short answer:** A stellar evolution code builds a model star, lets fusion change the chemical mix in its core over a short time step, then solves the structure equations again, and repeats thousands of times. The **Henyey method** (**1959–1964**) made this practical on early computers. Today's free code **MESA** (Modules for Experiments in Stellar Astrophysics, first released in **2011**) is used worldwide. Comparing model **tracks** with the **Hertzsprung–Russell diagram** of star clusters gives their **ages**.

### What did early computer models reveal?

**Martin Schwarzschild**'s book *Structure and Evolution of the Stars* (**1958**) summed up the first era. Models showed why stars swell into **red giants** when hydrogen runs out in the core, why they start burning helium, and how the most massive stars build up layers like an onion before collapsing.

### How do models date star clusters?

All stars in a cluster formed at about the same time. The most massive ones leave the **main sequence** first, so the point where the cluster's stars turn off (the **turn-off point**) acts as a clock. Fitting **isochrones**, model curves of equal age, gives ages of up to about **12–13 billion years** for the oldest globular clusters, a key check on the age of the universe.

### How are models checked against reality?

- **Eclipsing binaries** give precise masses and radii to test models.
- **Asteroseismology**, the study of star vibrations, measured by **Kepler** and **TESS**, reveals the inside of thousands of stars, including the cores of red giants.
- The Sun itself is measured by **helioseismology**, which pins down its internal sound speed to better than **1%**.

**Did you know?** MESA's code is open-source, so students anywhere, including in Indian universities, can simulate how a star like the Sun will end as a white dwarf in about **5 billion years**.

**Sources:** [MESA (official site)](https://docs.mesastar.org/) · [Stellar evolution (Britannica)](https://www.britannica.com/science/stellar-evolution) · [Stellar isochrone (Wikipedia)](https://en.wikipedia.org/wiki/Stellar_isochrone) · [Asteroseismology (Wikipedia)](https://en.wikipedia.org/wiki/Asteroseismology) · [Helioseismology (Wikipedia)](https://en.wikipedia.org/wiki/Helioseismology)

**Next:** Models of the Sun predicted how many neutrinos it should emit, but experiments found far fewer. How did this "solar neutrino problem" end up changing particle physics?

?? How do astronomers estimate the age of a star cluster from models? || By counting its planets || *From the turn-off point where its stars leave the main sequence || From its distance || More massive stars leave the main sequence sooner, so the turn-off acts as a clock.

## What did solar models teach physics, and what puzzles remain?

**Short answer:** In the **1960s**, **John Bahcall** used solar models to predict how many **neutrinos** the Sun's fusion should produce, and **Raymond Davis Jr.**'s detector in the **Homestake** mine found only about **one third**. This **solar neutrino problem** lasted decades, until the **Sudbury Neutrino Observatory** showed in **2001–2002** that neutrinos change type (**oscillate**) on the way to Earth. The solar model was right; particle physics needed updating. Puzzles remain, such as the **solar abundance problem** and modelling convection, rotation and magnetism in 3D.

### Why did the neutrino problem matter?

Either astronomers misunderstood the Sun, or physicists misunderstood neutrinos. Helioseismology confirmed the solar model's interior, and Sudbury and Japan's **Super-Kamiokande** proved neutrinos have mass. Davis and **Masatoshi Koshiba** shared the **2002 Nobel Prize**, and **Takaaki Kajita** and **Arthur McDonald** won in **2015**.

### What is the solar abundance problem?

New analyses of the Sun's spectrum around **2005–2009** lowered its estimated content of carbon, nitrogen and oxygen. Models using these values no longer matched helioseismology well. Later revisions in the **2020s** have narrowed but not fully closed the gap, so opacities and mixing are still being studied.

### What are the frontiers?

- **3D simulations** of convection, rotation and magnetic fields, replacing simple 1D recipes.
- Models of **massive stars**, **binary interactions** (most massive stars have companions) and **supernova** explosions.
- Predicting the stars that produced **gravitational-wave** sources and the first stars in the universe.

**Did you know?** Davis's detector was a tank of about **615 tonnes** of cleaning fluid (perchloroethylene) deep underground, and it captured only a few neutrino-produced argon atoms per week.

**Sources:** [Solar neutrino problem (Britannica)](https://www.britannica.com/science/solar-neutrino-problem) · [Nobel Prize in Physics 2002 (Nobel Prize)](https://www.nobelprize.org/prizes/physics/2002/summary/) · [Nobel Prize in Physics 2015 (Nobel Prize)](https://www.nobelprize.org/prizes/physics/2015/summary/) · [Sudbury Neutrino Observatory (Wikipedia)](https://en.wikipedia.org/wiki/Sudbury_Neutrino_Observatory) · [John Bahcall (Wikipedia)](https://en.wikipedia.org/wiki/John_N._Bahcall)

**Next:** When stars die as neutron stars and black holes, gravity becomes so strong that Newton's laws fail. How does Einstein's relativity shape the most extreme objects in the universe?

?? What finally solved the solar neutrino problem? || A cooler Sun than expected || *The discovery that neutrinos change type on the way to Earth || Faulty detectors || The Sudbury Neutrino Observatory showed in 2001–2002 that neutrinos oscillate.
