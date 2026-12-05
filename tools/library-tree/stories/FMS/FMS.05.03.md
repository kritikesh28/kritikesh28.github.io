# FMS.05.03 Discrete geometry: packing, tiling and counting shapes
> What is the best way to stack oranges? Which shapes can tile a floor with no gaps? How many corners, edges and faces can a solid have? Discrete geometry studies finite arrangements of points, lines, tiles and spheres. Its puzzles look simple enough for a child, yet some took centuries and supercomputers to solve. From Plato's perfect solids to the kolam drawn at an Indian doorstep, how does geometry arrange things one piece at a time?

## What are the classic problems of discrete geometry?

**Short answer:** Greek mathematicians knew that exactly **five** regular solids exist, the **Platonic solids**, proved in **Euclid's** *Elements* (around **300 BCE**). In **1611 Johannes Kepler** guessed that the familiar pyramid stack of oranges is the densest way to pack equal balls. In **1758 Leonhard Euler** found that for any simple solid, corners minus edges plus faces equals **2**. **Thomas Hales** proved Kepler's guess in **1998** using massive computer calculations.

### What does discrete geometry study?

- **Packing**: fitting as many shapes as possible into a space without overlaps.
- **Covering and tiling**: filling a surface completely with shapes, with no gaps.
- **Polytopes**: solids with flat faces, such as cubes and their higher-dimensional cousins.

### What is the Kepler conjecture?

Kepler wondered how to stack cannonballs most efficiently, a question first raised by **Thomas Harriot** for Sir Walter Raleigh. The pyramid stack fills about **74%** of space. Proving nothing beats it took **387 years**; a fully computer-checked version of Hales's proof, the **Flyspeck** project, was finished in **2014**.

### Why are there only five Platonic solids?

At each corner, at least three equal regular faces must meet, and their angles must add up to less than 360°. Only triangles (three, four or five at a corner), squares (three) and pentagons (three) fit, giving the tetrahedron, octahedron, icosahedron, cube and dodecahedron.

**Did you know?** Kepler wrote about sphere packing in a little essay called *On the Six-Cornered Snowflake*, a New Year's gift to his patron in **1611**.

**Sources:** [Discrete geometry (Wikipedia)](https://en.wikipedia.org/wiki/Discrete_geometry) · [Platonic solid (Wikipedia)](https://en.wikipedia.org/wiki/Platonic_solid) · [Kepler conjecture (Wikipedia)](https://en.wikipedia.org/wiki/Kepler_conjecture) · [Euler characteristic (Wikipedia)](https://en.wikipedia.org/wiki/Euler_characteristic) · [Thomas Hales (Wikipedia)](https://en.wikipedia.org/wiki/Thomas_Callister_Hales)

**Next:** Tiling a floor with squares is easy. But can tiles cover a floor forever without ever repeating? How did a retired hobbyist discover a single shape that does exactly that?

?? About what fraction of space does the pyramid stack of oranges fill? || About 52% || *About 74% || About 90% || Hales proved in 1998 that nothing beats it.

## Can tiles cover a floor without ever repeating?

**Short answer:** In **1974 Roger Penrose** found sets of two tiles that cover a plane but never form a repeating pattern. In **1982 Dan Shechtman** discovered **quasicrystals**, real materials with the same strange order, and received the **2011** Nobel Prize in Chemistry. In **2023 David Smith**, a retired print technician in England, and three mathematicians announced the "**hat**", the first single tile shape that covers the plane only non-periodically, an **aperiodic monotile**.

### What kinds of tilings exist?

- **Periodic** tilings repeat, like squares, triangles and hexagons on floors.
- **Aperiodic** tilings never repeat, like Penrose's kites and darts.
- **Islamic girih** patterns use a few decorated tile shapes to build intricate designs.

### How was the "hat" tile found?

Smith experimented with paper shapes as a hobby and noticed one, made of eight kite-shaped pieces, that seemed never to repeat. He contacted mathematicians, and together they proved it, using both computer checks and clever arguments. A later variant, the "**spectre**", works even without mirror images.

### What are quasicrystals?

Crystals were believed to need repeating atomic patterns. Shechtman saw a metal alloy with a **fivefold symmetry**, forbidden for ordinary crystals. Many scientists rejected his findings for years before Penrose-type tilings helped explain them.

**Did you know?** Tiles at the **Darb-i Imam** shrine in Isfahan, Iran, made in **1453**, show a nearly perfect Penrose-like pattern, made more than 500 years before Penrose, according to a **2007** study.

**Sources:** [Penrose tiling (Wikipedia)](https://en.wikipedia.org/wiki/Penrose_tiling) · [Quasicrystal (Wikipedia)](https://en.wikipedia.org/wiki/Quasicrystal) · [Einstein problem (Wikipedia)](https://en.wikipedia.org/wiki/Einstein_problem) · [Girih tiles (Wikipedia)](https://en.wikipedia.org/wiki/Girih_tiles) · [Dan Shechtman (Wikipedia)](https://en.wikipedia.org/wiki/Dan_Shechtman)

**Next:** Discrete geometry now works in 8 and 24 dimensions and inside every map app. How did Maryna Viazovska solve packing in eight dimensions, and what does a kolam have to do with mathematics?

?? What did David Smith and colleagues announce in 2023? || A new prime number || *A single tile that never repeats (the hat) || A proof of the Kepler conjecture || It is called an aperiodic monotile.

## Where is discrete geometry going?

**Short answer:** In **2016 Maryna Viazovska** proved the best way to pack spheres in **8 dimensions**, and with colleagues in **24 dimensions**, winning a **Fields Medal** in **2022**. **Computational geometry** gives algorithms for shapes, used in maps, games, robots and 3D printing. In India, the mathematician **Gift Siromoney** of Madras Christian College studied **kolam** patterns from the **1970s** using the mathematics of picture grammars.

### What does computational geometry do?

- **Voronoi diagrams** divide a map into zones nearest to each school, hospital or mobile tower.
- **Triangulation** splits surfaces into triangles for video games, films and engineering models.
- The **convex hull**, the tightest rubber band around points, helps robots and collision detection.

### Why are 8 and 24 dimensions special?

In those dimensions two extraordinarily symmetric arrangements exist, the **E8 lattice** and the **Leech lattice**. Viazovska found a special function that proved no arrangement could do better. These packings also give excellent **error-correcting codes**.

### What is the mathematics of kolam?

A **kolam** is drawn around a grid of dots, often in a single unbroken loop. Its rules can be written as a formal grammar, letting computers generate and classify designs. Researchers have also linked kolam patterns to graph theory and to the way loops weave through grids.

**Did you know?** In **1854 John Snow** mapped cholera deaths in London around water pumps, an early Voronoi-style analysis that traced an outbreak to the Broad Street pump.

**Sources:** [Maryna Viazovska (Wikipedia)](https://en.wikipedia.org/wiki/Maryna_Viazovska) · [Sphere packing (Wikipedia)](https://en.wikipedia.org/wiki/Sphere_packing) · [Voronoi diagram (Wikipedia)](https://en.wikipedia.org/wiki/Voronoi_diagram) · [Computational geometry (Wikipedia)](https://en.wikipedia.org/wiki/Computational_geometry) · [Kolam (Wikipedia)](https://en.wikipedia.org/wiki/Kolam)

**Next:** All these shapes rest on Euclid's rules. What happens if we change his fifth rule about parallel lines, and how did non-Euclidean geometry shake mathematics?

?? In which dimension did Maryna Viazovska solve sphere packing in 2016? || 3 || *8 || 12 || She also solved 24 dimensions with colleagues and won a Fields Medal in 2022.
