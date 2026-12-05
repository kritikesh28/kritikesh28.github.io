# FMS.02.01 Complex analysis: calculus with imaginary numbers
> For centuries, the square root of −1 was treated as nonsense, a number that "could not exist". Yet when mathematicians dared to use it, they found a world of astonishing beauty, where one formula ties together the five most important numbers in mathematics. Complex analysis, the calculus of these numbers, now helps design aeroplane wings, run electrical grids and describe quantum particles. How did an "impossible" number become one of the most useful tools in science?

## How did "imaginary" numbers come to be accepted?

**Short answer:** In **1545 Gerolamo Cardano** met square roots of negative numbers while solving cubic equations and called them "useless". In **1572 Rafael Bombelli** showed how to calculate with them to get real answers. **René Descartes** called them "imaginary" in **1637**, a name that stuck. **Leonhard Euler** introduced the symbol **i** for √−1 and found the formula e^(iθ) = cos θ + i sin θ. Around **1800**, **Caspar Wessel**, **Jean-Robert Argand** and **Carl Friedrich Gauss** pictured complex numbers as points on a **plane**, which finally made them feel real.

### What is a complex number?

- A complex number has the form **a + bi**, where a and b are real numbers and i² = −1.
- It can be drawn as a point on the **complex plane**: a across, b up.
- Multiplying by i **rotates** a point by 90 degrees, which links complex numbers to turning and waves.

### Why does Euler's identity amaze people?

Putting θ = π into Euler's formula gives **e^(iπ) + 1 = 0**. This single line connects five fundamental numbers: 0, 1, π, e and i. In surveys of mathematicians it is often voted the most beautiful equation.

### Why did complex numbers solve a real problem?

Cardano's cubic formula sometimes gave the correct real answer only after passing through square roots of negatives. Bombelli showed that these "imaginary" steps cancel out, proving that imaginary numbers were a necessary tool, not a mistake.

**Did you know?** Gauss proved in his **1799** doctoral thesis that every polynomial equation has a solution among the complex numbers, a result called the **fundamental theorem of algebra**.

**Sources:** [Complex number (Wikipedia)](https://en.wikipedia.org/wiki/Complex_number) · [Rafael Bombelli (Wikipedia)](https://en.wikipedia.org/wiki/Rafael_Bombelli) · [Euler's identity (Wikipedia)](https://en.wikipedia.org/wiki/Euler%27s_identity) · [Complex plane (Wikipedia)](https://en.wikipedia.org/wiki/Complex_plane) · [Fundamental theorem of algebra (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra)

**Next:** Once complex numbers were accepted, mathematicians asked what calculus looks like with them. Why do "complex differentiable" functions behave so perfectly?

?? Who introduced the symbol i for the square root of −1? || Cardano || *Euler || Descartes || Descartes gave the name "imaginary"; Euler gave the symbol.

## What makes calculus with complex numbers so special?

**Short answer:** In the **1820s Augustin-Louis Cauchy** built the calculus of complex functions and proved his famous **integral theorem**. In **1851 Bernhard Riemann's** doctoral thesis showed how to picture these functions geometrically. A function that can be differentiated in the complex sense, called **analytic** or **holomorphic**, is incredibly rigid: once it is differentiable once, it can be differentiated infinitely often, and its values in a tiny region decide its values everywhere.

### What are the key ideas?

- **Cauchy–Riemann equations:** two conditions a function must meet to be complex differentiable.
- **Cauchy's integral formula:** a function's value inside a loop is fixed by its values on the loop.
- **Residues:** a shortcut for calculating integrals that is hard to do with real methods alone.

### What are conformal maps?

Analytic functions **preserve angles**: tiny squares are turned and stretched but stay square-shaped. Such **conformal maps** transform hard shapes into easy ones, which is how engineers once calculated the airflow around aeroplane wings using the **Zhukovsky transform** (about **1910**).

### Why is this rigidity surprising?

For real functions, being smooth once says little about the rest; a real function can be differentiable once but not twice. For complex functions, one derivative guarantees all of them. This "magic" is why complex methods often solve real problems more easily than real methods do.

**Did you know?** Cauchy published so much, nearly **800** papers, that the French Academy of Sciences reportedly limited the length of papers in its journal partly because of him.

**Sources:** [Complex analysis (Wikipedia)](https://en.wikipedia.org/wiki/Complex_analysis) · [Cauchy's integral theorem (Wikipedia)](https://en.wikipedia.org/wiki/Cauchy%27s_integral_theorem) · [Holomorphic function (Wikipedia)](https://en.wikipedia.org/wiki/Holomorphic_function) · [Conformal map (Wikipedia)](https://en.wikipedia.org/wiki/Conformal_map) · [Joukowsky transform (Wikipedia)](https://en.wikipedia.org/wiki/Joukowsky_transform)

**Next:** Complex analysis is not only beautiful. Where do engineers and physicists use it every day, and how did it produce the famous Mandelbrot set?

?? What do conformal maps preserve? || Lengths || *Angles || Areas || Tiny squares stay square-shaped, though turned and stretched.

## Where is complex analysis used today?

**Short answer:** Electrical engineers describe **alternating current** with complex numbers (writing j instead of i), which turns hard wave calculations into simple algebra. Physicists write **quantum mechanics** in complex numbers, since wavefunctions are complex. Signal processing, control systems and fluid dynamics rely on complex methods. In **1980 Benoit Mandelbrot** used computers to draw the **Mandelbrot set**, a complex-number pattern of endless detail that made fractals famous.

### Where do complex numbers show up?

- **Power grids:** voltages and currents as rotating complex "phasors".
- **Control engineering:** the stability of aircraft autopilots and robots is read from complex "poles".
- **Signals:** the Fourier transform, which breaks a signal into frequencies, uses complex exponentials.

### What is the Mandelbrot set?

Take a complex number c, start with z = 0, and repeat z → z² + c. If z stays bounded, c is in the set. The boundary is a **fractal**: zooming in reveals new detail forever, including tiny copies of the whole shape.

### What open problems remain?

The **Riemann Hypothesis** is about the zeros of a complex function, the zeta function. Other open questions ask about the exact geometry of the Mandelbrot set's boundary. Complex analysis also underlies **string theory** and modern number theory.

**Did you know?** Indian engineering students meet complex numbers first in Class 11 mathematics and then constantly in circuit analysis, where j is used because i already means current.

**Sources:** [Phasor (Wikipedia)](https://en.wikipedia.org/wiki/Phasor) · [Mathematical formulation of quantum mechanics (Wikipedia)](https://en.wikipedia.org/wiki/Mathematical_formulation_of_quantum_mechanics) · [Mandelbrot set (Wikipedia)](https://en.wikipedia.org/wiki/Mandelbrot_set) · [Pole–zero plot (Wikipedia)](https://en.wikipedia.org/wiki/Pole%E2%80%93zero_plot) · [Riemann hypothesis (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_hypothesis)

**Next:** What if the "points" of a space were whole functions instead of numbers? How did functional analysis give quantum mechanics its mathematical home?

?? What rule defines the Mandelbrot set? || z → 2z || *Repeat z → z² + c and see whether z stays bounded || Add 1 forever || Its boundary is a fractal with endless detail.
