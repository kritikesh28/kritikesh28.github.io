# AMS.05.03 Macromolecular dynamics: proteins in motion
> The structures in textbooks look still, like sculptures. Real proteins are never still. Their atoms vibrate trillions of times a second, loops flap, side chains swing and whole domains open and close as the protein works. Some proteins have no fixed shape at all. Macromolecular dynamics is the study of these motions. How fast do proteins move, how can such motion be measured, and how do computers simulate it?

## Why do proteins move?

**Short answer:** Proteins sit in warm water and are constantly jostled by heat, so every part of them moves. Their motions span huge timescales: bonds vibrate in **femtoseconds**, side chains and loops move in nanoseconds to microseconds, and large domain movements and folding take milliseconds to seconds or longer. These motions are not noise; enzymes, pumps and receptors rely on them to work.

### What are the timescales of protein motion?

- **Femtoseconds to picoseconds**: bond stretching and atomic vibrations, a million-billionth to a trillionth of a second.
- **Nanoseconds to microseconds**: side chains rotating, loops flexing and small molecules binding.
- **Milliseconds and longer**: domains hinging, enzymes turning over, and proteins folding or unfolding.

### Lock and key, or induced fit?

In **1894**, Emil Fischer compared an enzyme and its substrate to a **lock and key**, two rigid shapes that match. In **1958**, Daniel Koshland proposed **induced fit**: the enzyme changes shape when the substrate binds, closing around it like a hand around a ball. Many enzymes, such as hexokinase, which clamps shut around glucose, show such movements. A related idea, conformational selection, says the protein already flickers between shapes and the partner picks one.

### What are intrinsically disordered proteins?

Some proteins, or long parts of them, have no stable folded shape and behave like flexible strings. These **intrinsically disordered** regions are common in signalling and gene-regulating proteins, where flexibility lets one protein bind many partners. Estimates suggest that roughly 30 to 40 percent of the amino acids in the proteins of animals, plants and fungi lie in disordered regions. Some disordered proteins fold only when they meet their partner.

**Did you know?** At body temperature, a typical protein jiggles so much that its atoms shift by fractions of an ångström every trillionth of a second, yet the overall fold stays intact.

**Sources:** [Protein dynamics (Wikipedia)](https://en.wikipedia.org/wiki/Protein_dynamics) · [Conformational change (Wikipedia)](https://en.wikipedia.org/wiki/Conformational_change) · [Daniel E. Koshland Jr. (Wikipedia)](https://en.wikipedia.org/wiki/Daniel_E._Koshland_Jr.) · [Hexokinase (Wikipedia)](https://en.wikipedia.org/wiki/Hexokinase) · [Intrinsically disordered proteins (Wikipedia)](https://en.wikipedia.org/wiki/Intrinsically_disordered_proteins)

**Next:** If structures are snapshots, how can scientists watch a protein actually move? What do magnets, glowing dyes and laser traps reveal?

?? Who proposed the induced fit model in 1958? || Emil Fischer || *Daniel Koshland || Linus Pauling || In induced fit, the enzyme changes shape when the substrate binds.

## How do scientists measure protein motion?

**Short answer:** Several methods watch proteins move. **NMR spectroscopy** studies proteins in solution and measures how flexible each part is. **Single-molecule** methods follow one protein at a time with light or tiny forces. **Time-resolved X-ray** methods use ultrafast flashes to take snapshots of a reaction as it happens. Each method sees a different window of timescales.

### Which methods reveal protein motion?

- **NMR spectroscopy**: magnetic signals from atomic nuclei report how fast each part of a protein moves; **Kurt Wüthrich** shared the **2002** Nobel Prize in Chemistry for using NMR to solve protein structures.
- **Hydrogen exchange**: flexible regions swap hydrogen for deuterium from heavy water faster, which mass spectrometry can detect.
- **Single-molecule FRET**: two dyes on one protein pass energy between them more or less depending on their distance, acting as a molecular ruler.

### How do laser traps watch motor proteins walk?

**Optical tweezers** use a focused laser beam to hold a tiny bead attached to a single protein. In **1993**, Karel Svoboda, Steven Block and colleagues used them to show that the motor protein **kinesin** walks along microtubule tracks in steps of about **8 nanometres**, one step per ATP. Similar traps have measured the forces of DNA-copying enzymes and the folding of single proteins.

### How do X-ray lasers film reactions?

**X-ray free-electron lasers** produce pulses lasting only femtoseconds, bright enough to record a diffraction pattern before the sample is destroyed. The first such hard X-ray laser, the Linac Coherent Light Source in California, began operating in **2009**. By starting a reaction with a flash of light and probing it at chosen delays, researchers have made "molecular movies" of light-sensing proteins changing shape.

**Did you know?** Optical tweezers were developed by **Arthur Ashkin**, who received a share of the **2018** Nobel Prize in Physics for the invention.

**Sources:** [Nuclear magnetic resonance spectroscopy of proteins (Wikipedia)](https://en.wikipedia.org/wiki/Nuclear_magnetic_resonance_spectroscopy_of_proteins) · [Kurt Wüthrich (Wikipedia)](https://en.wikipedia.org/wiki/Kurt_W%C3%BCthrich) · [Förster resonance energy transfer (Wikipedia)](https://en.wikipedia.org/wiki/F%C3%B6rster_resonance_energy_transfer) · [Optical tweezers (Wikipedia)](https://en.wikipedia.org/wiki/Optical_tweezers) · [Free-electron laser (Wikipedia)](https://en.wikipedia.org/wiki/Free-electron_laser)

**Next:** Experiments catch glimpses of motion, but computers can follow every atom. How do molecular dynamics simulations work, and why did they win a Nobel Prize?

?? About how long is each step of the kinesin motor along a microtubule? || 8 millimetres || *About 8 nanometres || 8 metres || One step is taken for each ATP used.

## How do computers simulate protein motion?

**Short answer:** In **molecular dynamics**, a computer treats each atom as a ball and each bond as a spring, calculates the forces between all atoms and moves them forward in tiny time steps of about a femtosecond. Repeating this billions of times produces a movie of the protein moving. **Martin Karplus**, **Michael Levitt** and **Arieh Warshel** shared the **2013** Nobel Prize in Chemistry for laying the foundations of such models.

### How have simulations grown?

- **1977**: the first molecular dynamics simulation of a protein, a small trypsin inhibitor, covered only about **9 picoseconds**.
- **2010**: the special-purpose supercomputer **Anton** simulated a small protein for a full **millisecond**.
- **2020**: the volunteer project **Folding@home** was reported to be the first computing network to pass an exaflop, studying the coronavirus.

### What are force fields?

A **force field** is the set of equations and numbers that describes how atoms attract and repel, how bonds stretch and how angles bend. It is tuned to match experiments and quantum calculations. Force fields are approximations, so results depend on their quality. For chemical reactions where bonds break, scientists combine quantum mechanics for the reacting atoms with simpler physics for the rest, the approach honoured by the 2013 Nobel Prize.

### Why does protein motion matter for medicine?

Drugs usually bind pockets on proteins, but some pockets appear only when the protein flexes. Simulations can reveal these **cryptic pockets**, giving new targets for drugs. They also help design **allosteric drugs**, which bind away from the active site and change the protein's shape. Studying motion explains why some mutations cause disease even when the static structure looks almost normal.

**Did you know?** Even with the fastest computers, simulating one second of motion for a single large protein in water remains far beyond reach, so scientists use clever shortcuts to sample rare events.

**Sources:** [Molecular dynamics (Wikipedia)](https://en.wikipedia.org/wiki/Molecular_dynamics) · [Martin Karplus (Wikipedia)](https://en.wikipedia.org/wiki/Martin_Karplus) · [Arieh Warshel (Wikipedia)](https://en.wikipedia.org/wiki/Arieh_Warshel) · [Anton (computer) (Wikipedia)](https://en.wikipedia.org/wiki/Anton_(computer)) · [Folding@home (Wikipedia)](https://en.wikipedia.org/wiki/Folding@home)

**Next:** The biggest motion of all is folding, when a floppy chain of amino acids finds its working shape in a split second. How do proteins fold, and what happens when they misfold?

?? What step size in time does a molecular dynamics simulation usually use? || About a second || *About a femtosecond || About a day || Tiny steps are needed to follow fast atomic vibrations.
