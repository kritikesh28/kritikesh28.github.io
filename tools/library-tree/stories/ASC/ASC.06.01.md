# ASC.06.01 Computational cosmology: building universes inside computers
> No one can rerun the Big Bang or watch a galaxy form over billions of years. But we can write the laws of physics into a computer, sprinkle in the tiny ripples seen in the cosmic microwave background, and press "play". The virtual universes that grow look remarkably like the real one. How do these simulations work, and what have they taught us?

## How did astronomers first simulate the universe?

**Short answer:** **Computational cosmology** uses computers to follow how matter clumps under gravity, from the smooth early universe to today's galaxies. The idea is older than electronic computers: in **1941** Swedish astronomer **Erik Holmberg** modelled two colliding galaxies with **light bulbs**, using light intensity in place of gravity. In the **1960s and 1970s**, digital **N-body** simulations followed a few hundred to a few thousand particles. By the **1980s** simulations showed that **cold dark matter** naturally builds a **cosmic web** like the one galaxy surveys were revealing.

### What is an N-body simulation?

The universe's matter is represented by **N** particles, each feeling the gravity of all the others. The computer calculates the forces, moves every particle a small step, and repeats, millions of times. Adding up every pair directly takes a number of calculations that grows with **N²**, so clever shortcuts were needed:

- **Particle-mesh** methods spread mass onto a grid and solve gravity with fast Fourier transforms.
- **Tree codes**, such as the **Barnes–Hut** method (**1986**), treat distant groups of particles as one lump.
- Hybrids such as **TreePM** combine both and are used in codes like **GADGET**.

### What did early simulations show?

In **1985**, **Marc Davis**, **George Efstathiou**, **Carlos Frenk** and **Simon White** (often called "DEFW") showed that a universe dominated by **cold dark matter** produces filaments, sheets and clusters matching the observed galaxy distribution, while **hot** dark matter (fast-moving particles such as neutrinos) does not. This helped make cold dark matter the standard model.

### Where do the starting conditions come from?

Simulations begin when the universe was a few million years old, with tiny density ripples whose statistics are measured from the **cosmic microwave background**. The **Zel'dovich approximation** (**1970**), from Soviet physicist **Yakov Zel'dovich**, gives a simple way to set the first particle motions; it also predicted flattened "**pancakes**" of matter, the seeds of the cosmic web.

**Did you know?** Holmberg's light-bulb "computer" used **37 bulbs** per galaxy, and his measurements already hinted that close encounters could produce tidal tails, decades before computers showed them in detail.

**Sources:** [N-body simulation (Wikipedia)](https://en.wikipedia.org/wiki/N-body_simulation) · [Barnes–Hut simulation (Wikipedia)](https://en.wikipedia.org/wiki/Barnes%E2%80%93Hut_simulation) · [Cold dark matter (Britannica)](https://www.britannica.com/science/cold-dark-matter) · [Zel'dovich approximation (Wikipedia)](https://en.wikipedia.org/wiki/Zeldovich_pancake) · [Erik Holmberg (Wikipedia)](https://en.wikipedia.org/wiki/Erik_Holmberg)

**Next:** Gravity alone builds the skeleton. How did simulations grow to billions and then trillions of particles, and what are the famous ones?

?? What did Erik Holmberg use in 1941 to model colliding galaxies? || A slide rule || *Light bulbs || Punched cards || The brightness of the bulbs stood in for gravity.

## What are the great cosmological simulations?

**Short answer:** As supercomputers grew, simulations went from thousands to **trillions** of particles. The **Millennium Simulation** (**2005**) followed about **10 billion** particles across a cube more than **2 billion light-years** wide. Projects such as **Illustris** (**2014**), **EAGLE** (**2015**) and **IllustrisTNG** (**2018**) added gas, stars and black holes, producing realistic galaxies. In **2024**, a run on the US exascale supercomputer **Frontier** was reported as the largest astrophysical simulation of the universe so far.

### What did the Millennium Simulation achieve?

Led by **Volker Springel** and the **Virgo Consortium**, it traced the growth of about **20 million** galaxies using "semi-analytic" recipes painted onto dark-matter clumps. Its images of a glowing cosmic web became famous, and thousands of research papers used its public data.

### How do simulations include gas and stars?

Gas is harder than dark matter because it has pressure and forms shocks. Methods include **smoothed particle hydrodynamics** (SPH, invented in **1977**), **adaptive mesh refinement**, which adds finer grid cells where needed, and **moving-mesh** codes such as **AREPO**. Processes too small to resolve, such as individual stars forming or exploding, are added as **subgrid** recipes. **Feedback** from supernovae and black holes proved essential: without it, simulated galaxies grow far too many stars.

### What problems did simulations reveal?

- The **cusp–core problem:** simulations predict sharply peaked dark-matter density in galaxy centres, while many small galaxies seem to have flat cores.
- The **missing satellites** problem: simulations predicted many more small satellite galaxies than were known, though many faint ones have since been found.
- Better feedback recipes have eased both, showing how normal matter can reshape dark matter.

**Did you know?** Japan's **Uchuu** simulation (**2021**) followed about **2.1 trillion** particles, and its data were reported at about **3 petabytes**, so its team offers the data through online tools rather than downloads.

**Sources:** [Millennium Simulation (MPA)](https://wwwmpa.mpa-garching.mpg.de/galform/virgo/millennium/) · [IllustrisTNG project](https://www.tng-project.org/) · [EAGLE simulations](https://icc.dur.ac.uk/Eagle/) · [Frontier cosmology simulation (ORNL, 2024)](https://www.ornl.gov/news/record-breaking-run-frontier-sets-new-bar-simulating-universe-exascale-era) · [Uchuu simulation (Skies & Universes)](https://skiesanduniverses.org/Simulations/Uchuu/)

**Next:** Simulations are not just pictures; they are tools for testing ideas. How are they used to decode galaxy surveys, test dark energy and train machine learning?

?? About how many particles did the 2005 Millennium Simulation follow? || 10 thousand || 10 million || *10 billion || It traced the growth of about 20 million galaxies in a huge cube.

## How do simulations help test cosmology today?

**Short answer:** Modern surveys such as **DESI**, **Euclid** and **Rubin** map hundreds of millions of galaxies, and simulations are needed to interpret them. Cosmologists build **mock catalogues**, fake skies with the same telescope limits, to test analysis methods and estimate errors. They run suites of simulations with different amounts of dark matter, dark energy and neutrino mass, then use **emulators** and **machine learning** to compare them quickly with real data.

### What is a mock catalogue?

A mock catalogue places simulated galaxies in a virtual sky exactly as a survey would see them, including dust, faint limits and gaps. Running the analysis on thousands of mocks shows whether a method could be fooled. DESI used large mock suites, such as **AbacusSummit**, before announcing its **2024–2025** hints of evolving dark energy.

### How does machine learning help?

Each large simulation can cost millions of processor-hours. **Emulators** learn to predict simulation results for new cosmological parameters in seconds. Projects such as **CAMELS** (**2021**) ran thousands of small simulations to train neural networks that infer cosmological parameters directly from maps, and to test how sensitive results are to uncertain feedback physics.

### What does India contribute?

Indian cosmologists at institutions such as **IUCAA** (Pune), **NCRA-TIFR**, **RRI** and the **Harish-Chandra Research Institute** run simulations of the **epoch of reionisation** for radio telescopes like the **GMRT** and the future **SKA**, which India helps build. The **National Supercomputing Mission** has installed **PARAM** machines at research centres across the country.

### What are the limits?

Simulations are only as good as their physics and resolution. Subgrid recipes are tuned, so different codes can disagree about galaxy sizes or black-hole growth. Researchers compare codes in "**code comparison projects**" and test predictions against new observations, such as early massive galaxies seen by JWST.

**Did you know?** Some simulations are run "**constrained**" to reproduce our own neighbourhood, so the virtual Milky Way, Andromeda and Virgo Cluster sit roughly where the real ones are.

**Sources:** [AbacusSummit (project docs)](https://abacussummit.readthedocs.io/) · [CAMELS project](https://www.camel-simulations.org/) · [DESI results (DESI)](https://www.desi.lbl.gov/) · [National Supercomputing Mission (India)](https://nsmindia.in/) · [SKA India (NCRA)](https://www.ncra.tifr.res.in/)

**Next:** Galaxies are filled with magnetised, electrically charged gas. How do astrophysicists model plasma and magnetic fields, from solar flares to jets from black holes?

?? What is a mock catalogue? || A list of fake telescopes || *A simulated sky made to look exactly as a real survey would see it || A catalogue of failed theories || Mocks let scientists test analysis methods and errors before using real data.
