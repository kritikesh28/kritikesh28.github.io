# AMS.05.02 Cryo-electron microscopy: photographing frozen molecules
> For decades, seeing a protein atom by atom meant first coaxing it to form a crystal, which many large or floppy molecules refuse to do. Cryo-electron microscopy, or cryo-EM, skips the crystal. It freezes molecules in a thin film of glassy ice, photographs hundreds of thousands of them with an electron beam and lets computers combine the pictures into a 3D model. How does it work, what was the "resolution revolution", and what can it now see inside cells?

## How does cryo-EM work?

**Short answer:** A drop of purified molecules is spread thin and plunged into liquid ethane, freezing it so fast that the water becomes **glass-like ice** instead of crystals. The frozen sample is imaged in an electron microscope at very low electron doses. Each image is noisy, so software finds and sorts thousands of individual particles seen from different angles and averages them into a **3D map**, into which an atomic model is built.

### What are the main steps of single-particle cryo-EM?

- **Vitrification**: the sample is frozen in a fraction of a millisecond into a film of glassy ice a few tens of nanometres thick.
- **Imaging**: thousands of low-dose movies are recorded, each containing many randomly oriented particles.
- **Reconstruction**: computers align, classify and average the particle images to build a 3D density map.

### Who developed cryo-EM?

Three scientists shared the **2017** Nobel Prize in Chemistry. **Jacques Dubochet** in the early **1980s** found how to freeze water so fast it forms glass, keeping molecules in their natural, hydrated state. **Joachim Frank** developed the image processing that combines thousands of 2D pictures into 3D. **Richard Henderson** showed in **1990** that electron microscopy could reveal a membrane protein, bacteriorhodopsin, in atomic detail.

### Why must the electron dose be so low?

Electrons that make the image also break chemical bonds, so a strong beam would burn the molecule before a sharp picture formed. Using a weak dose keeps damage low but leaves each picture very grainy, with the signal buried in noise. The solution is **averaging**: combining many identical particles boosts the signal while random noise cancels out. Modern datasets often include hundreds of thousands to millions of particles.

**Did you know?** The ice in a cryo-EM sample is kept below about minus 170 degrees Celsius, so it never crystallises during imaging.

**Sources:** [Cryogenic electron microscopy (Wikipedia)](https://en.wikipedia.org/wiki/Cryogenic_electron_microscopy) · [Jacques Dubochet (Wikipedia)](https://en.wikipedia.org/wiki/Jacques_Dubochet) · [Joachim Frank (Wikipedia)](https://en.wikipedia.org/wiki/Joachim_Frank) · [Richard Henderson (biologist) (Wikipedia)](https://en.wikipedia.org/wiki/Richard_Henderson_(biologist)) · [Single particle analysis (Wikipedia)](https://en.wikipedia.org/wiki/Single_particle_analysis)

**Next:** For years cryo-EM maps were so blurry that critics called it "blobology". What changed around 2013 to make atoms visible?

?? Why is the sample frozen so fast in cryo-EM? || To kill bacteria || *So water forms glassy ice instead of crystals || To make it magnetic || Ice crystals would damage the molecules and scatter electrons.

## What was the resolution revolution?

**Short answer:** Around **2012 to 2014**, new **direct electron detectors** replaced film and older cameras. They counted electrons faster and more accurately and recorded movies instead of single snapshots, so software could correct for the slight drifting of the sample during exposure. Combined with better image-processing programs, cryo-EM leapt from blurry shapes to maps showing individual amino-acid side chains.

### What made atomic detail possible?

- **Direct detectors**: cameras that sense each electron directly, with far less noise than film.
- **Motion correction**: recording movies lets software undo the drift and jiggle caused by the beam.
- **Statistical software**: programs such as RELION sort particles into classes, separating different shapes of the same molecule.

### What does resolution mean?

Resolution is the smallest distance at which two features can be told apart, measured in **ångströms** (one ten-billionth of a metre). At about 10 ångströms, only the outline of a protein is visible; at about **3 ångströms**, side chains of amino acids appear; below 2 ångströms, individual atoms begin to separate. In **2020**, two groups reported cryo-EM maps of the protein apoferritin at about **1.2 ångströms**, clear enough to see individual atoms.

### How did cryo-EM help against COVID-19?

In **February 2020**, a team at the University of Texas at Austin published a cryo-EM structure of the **SARS-CoV-2 spike protein**, the key that the virus uses to enter cells, only weeks after the virus genome was released. Structures like this showed how to lock the spike in its pre-fusion shape, a design used in several vaccines, and revealed where antibodies bind.

**Did you know?** The journal *Nature Methods* named single-particle cryo-EM its **Method of the Year for 2015**, as the resolution revolution was spreading through laboratories worldwide.

**Sources:** [Cryogenic electron microscopy (Wikipedia)](https://en.wikipedia.org/wiki/Cryogenic_electron_microscopy) · [Angstrom (Wikipedia)](https://en.wikipedia.org/wiki/Angstrom) · [Ferritin (Wikipedia)](https://en.wikipedia.org/wiki/Ferritin) · [Coronavirus spike protein (Wikipedia)](https://en.wikipedia.org/wiki/Coronavirus_spike_protein) · [Transmission electron microscopy (Wikipedia)](https://en.wikipedia.org/wiki/Transmission_electron_microscopy)

**Next:** Single-particle cryo-EM studies purified molecules. Can the same microscopes look at machines inside intact cells, and what are the method's limits?

?? About what resolution did cryo-EM maps of apoferritin reach in 2020? || 10 ångströms || *About 1.2 ångströms || 100 ångströms || That is clear enough to see individual atoms.

## Can cryo-EM see inside cells?

**Short answer:** Yes, through **cryo-electron tomography**. Instead of averaging many purified particles, it tilts one frozen piece of a cell in the beam, recording images from many angles, and reconstructs a 3D view of that region. It shows ribosomes, filaments and membranes in their natural surroundings. Thin slices are cut from frozen cells with a focused beam of ions so that electrons can pass through.

### How does cryo-electron tomography work?

- **Thinning**: a **focused ion beam** mills a frozen cell into a slice, called a lamella, about 100 to 200 nanometres thick.
- **Tilt series**: the slice is imaged while tilted step by step, typically across about 120 degrees.
- **Subtomogram averaging**: copies of the same machine found in the tomogram are averaged for sharper detail.

### Where is cryo-EM done in India?

Cryo-EM microscopes are expensive, often costing several million dollars, and need specially stable rooms. India has set up shared facilities, reportedly including at the **National Centre for Biological Sciences** and the **Indian Institute of Science** in Bengaluru and other institutes. Researchers have used them to study proteins from tuberculosis bacteria, viruses and human cells.

### What are the limits of cryo-EM?

Very small proteins, below roughly **50 kilodaltons**, give too little signal to align easily, although new tricks help. Flexible regions blur out when particles are averaged. Molecules can stick to the air-water surface of the sample film and become damaged or oriented one way. Collecting and processing data also needs large computer power. Cryo-EM, X-ray crystallography, NMR and AI predictions are therefore used together.

**Did you know?** A single cryo-EM data collection session can produce several terabytes of image data in a day.

**Sources:** [Cryogenic electron tomography (Wikipedia)](https://en.wikipedia.org/wiki/Cryogenic_electron_tomography) · [Focused ion beam (Wikipedia)](https://en.wikipedia.org/wiki/Focused_ion_beam) · [National Centre for Biological Sciences (Wikipedia)](https://en.wikipedia.org/wiki/National_Centre_for_Biological_Sciences) · [Indian Institute of Science (Wikipedia)](https://en.wikipedia.org/wiki/Indian_Institute_of_Science) · [Electron microscope (Wikipedia)](https://en.wikipedia.org/wiki/Electron_microscope)

**Next:** A frozen structure is a single snapshot, but real proteins flex, wiggle and change shape as they work. How do scientists measure and simulate these motions?

?? What tool cuts thin slices from frozen cells for cryo-electron tomography? || A steel knife || *A focused ion beam || A laser pointer || The slice, called a lamella, lets electrons pass through.
