# PPS.03.03 Fluid mechanics: the science of flowing things
> Rivers, blood, monsoon winds, the air over a cricket ball and petrol in an engine are all fluids. Fluid mechanics explains why ships float, why planes fly, why smoke curls into chaotic swirls and why weather is hard to forecast. One of its central equations is so difficult that proving its basic properties carries a million-dollar prize. How do fluids behave?

## What happens to fluids at rest, and how is flow conserved?

**Short answer:** A **fluid** is any substance that flows: liquids and gases. In a fluid at rest, **pressure** increases with depth, and it pushes equally in all directions. **Archimedes** (about **250 BCE**) found that a submerged object is pushed up by a force equal to the weight of fluid it displaces. **Blaise Pascal** (**1650s**) showed that pressure applied to a confined fluid spreads everywhere, the basis of hydraulic machines. When fluids move, the **continuity equation** says that mass is conserved: what flows in must flow out or pile up.

### How does pressure change with depth?

Pressure in a liquid rises by its density × gravity × depth. In water, it increases by about **1 atmosphere every 10 m**. At the bottom of the Mariana Trench, nearly **11 km** down, it exceeds **1,000 atmospheres**. In **1643 Evangelista Torricelli** balanced the atmosphere's weight with a column of mercury about **76 cm** tall, inventing the **barometer** and showing that air has weight.

### Why do ships float?

By **Archimedes' principle**, a ship sinks until it has displaced water equal to its own weight. A steel ship floats because its hollow hull displaces a large volume of water. The legend says Archimedes realised this in his bath and ran through the streets shouting "**Eureka!**" ("I have found it!").

### What is the continuity equation?

For a liquid that cannot be compressed, the **flow rate** (area × speed) stays the same along a pipe. So where a pipe narrows, the fluid speeds up, which is why putting your thumb over a garden hose makes the water spray faster and farther. For gases, which can compress, the equation tracks changing density as well.

**Did you know?** Pascal demonstrated pressure dramatically, reportedly by bursting a barrel with water poured into a tall, thin tube fixed to its lid: a small amount of water, but a great height, created enormous pressure.

**Sources:** [Fluid mechanics (Britannica)](https://www.britannica.com/science/fluid-mechanics) · [Archimedes' principle (Britannica)](https://www.britannica.com/science/Archimedes-principle) · [Pascal's principle (Britannica)](https://www.britannica.com/science/Pascals-principle) · [Barometer (Britannica)](https://www.britannica.com/technology/barometer) · [Continuity equation (Wikipedia)](https://en.wikipedia.org/wiki/Continuity_equation)

**Next:** Once fluids move, things get exciting. What equations describe flowing fluids, and why do some flows stay smooth while others turn wild?

?? According to Archimedes' principle, the upward force on a submerged object equals what? || Its own weight || *The weight of the fluid it displaces || The fluid's temperature || That is why a hollow steel ship can float.

## What equations describe moving fluids?

**Short answer:** In **1738 Daniel Bernoulli** showed that where a fluid flows faster, its pressure is lower, explaining effects from carburettors to curveballs. In **1757 Leonhard Euler** wrote equations for ideal, frictionless fluids. In the **1820s–1840s**, **Claude-Louis Navier** and **George Gabriel Stokes** added **viscosity**, producing the **Navier–Stokes equations**, which describe almost every flow, from blood to hurricanes. Whether a flow is smooth (**laminar**) or chaotic (**turbulent**) depends on the **Reynolds number**, named after **Osborne Reynolds**, who demonstrated the transition in **1883**.

### What does Bernoulli's principle explain?

- Air speeding over a curved surface creates lower pressure, part of how wings and sails generate lift.
- A spinning cricket or football ball curves because the air moves faster on one side (the **Magnus effect**).
- Instruments such as the **Venturi meter** and an aircraft's **pitot tube** measure flow speed from pressure differences.

### What are the Navier–Stokes equations?

They apply **Newton's second law** to every tiny parcel of fluid: its acceleration depends on pressure differences, viscous friction and forces such as gravity. Together with the continuity equation, they predict the motion of air and water in great detail. But they are **nonlinear**, so exact solutions exist only for simple cases. Whether smooth solutions always exist in three dimensions is unproven; it is one of the **Clay Mathematics Institute's Millennium Prize Problems**, with a **US$1 million** reward.

### What is the Reynolds number?

Reynolds injected dye into water flowing through glass pipes. At low speeds the dye made a neat straight line; at higher speeds it suddenly broke up and mixed. The **Reynolds number** (speed × size ÷ viscosity, using density) compares inertia with viscous friction. In pipes, flow is usually laminar below about **2,000** and turbulent above about **4,000**. Honey pouring from a spoon has a tiny Reynolds number; a river or the air around a bus has millions.

**Did you know?** Bacteria live in a world of very low Reynolds number, where water feels as thick as treacle would to us: if a bacterium stops swimming, it halts within less than the width of an atom.

**Sources:** [Bernoulli's theorem (Britannica)](https://www.britannica.com/science/Bernoullis-theorem) · [Navier–Stokes equation (Britannica)](https://www.britannica.com/science/Navier-Stokes-equation) · [Navier–Stokes existence and smoothness (Clay Mathematics Institute)](https://www.claymath.org/millennium/navier-stokes-equation/) · [Reynolds number (Britannica)](https://www.britannica.com/science/Reynolds-number) · [Magnus effect (Britannica)](https://www.britannica.com/science/Magnus-effect)

**Next:** Most of the drama in a flow happens in a thin layer right next to a surface, and in the swirling eddies of turbulence. How did boundary-layer theory make flight possible, and how do engineers model turbulence?

?? What does a high Reynolds number usually indicate? || Smooth laminar flow || *Turbulent flow, where inertia dominates viscosity || A fluid at rest || Low Reynolds numbers mean smooth flow; high ones mean turbulence.

## What are boundary layers and turbulence, and how are they modelled?

**Short answer:** In **1904 Ludwig Prandtl** showed that viscosity matters mainly in a thin **boundary layer** next to a surface, while the fluid outside behaves almost ideally. This split made aircraft design practical and explained **drag** and **flow separation**. **Turbulence**, the chaotic swirling of fluids, remains one of physics' great unsolved problems. **Andrey Kolmogorov**'s theory (**1941**) describes how energy cascades from big eddies to ever smaller ones. Engineers model turbulence with methods such as **RANS**, **large-eddy simulation** and, for small cases, **direct numerical simulation**.

### Why did boundary-layer theory matter?

Before Prandtl, theory predicted that an ideal fluid exerts no drag on a moving object (**d'Alembert's paradox**, **1752**), which was plainly wrong. Prandtl's thin viscous layer explained skin friction and showed that when the layer **separates** from a surface, a wake forms and drag jumps. On a wing tilted too far, separation causes a **stall**. Golf balls have dimples so that a turbulent boundary layer clings longer, reducing drag and helping them fly farther.

### What is the energy cascade?

The English scientist **Lewis Fry Richardson** summed it up in a rhyme in **1922**: "Big whorls have little whorls that feed on their velocity, and little whorls have lesser whorls and so on to viscosity." Kolmogorov turned this into a theory predicting how energy is shared among eddies of different sizes, confirmed in experiments and observations.

### How do engineers model turbulence?

- **Direct numerical simulation** resolves every eddy but is only affordable for small, simple flows.
- **Large-eddy simulation** resolves big eddies and models small ones.
- **RANS** models average out the turbulence entirely and are the workhorses of industry.

Computational fluid dynamics (**CFD**) using these methods designs aircraft, cars, wind turbines and power-plant cooling systems. In India, it helps design ISRO's rockets and models monsoon winds at the **IITM** in Pune.

### Where else does fluid mechanics matter?

Weather and climate models solve fluid equations for the whole atmosphere and ocean. Doctors use flow models to study blood flow through narrowed arteries. Engineers design dams, canals and urban drains, and predict floods.

**Did you know?** Turbulence is said to have puzzled even great physicists: a famous story, possibly apocryphal, has **Werner Heisenberg** saying he would ask God two questions, "Why relativity? And why turbulence?", expecting an answer only for the first.

**Sources:** [Boundary layer (Britannica)](https://www.britannica.com/science/boundary-layer) · [Ludwig Prandtl (Britannica)](https://www.britannica.com/biography/Ludwig-Prandtl) · [Turbulence (Britannica)](https://www.britannica.com/science/turbulence) · [Kolmogorov microscales (Wikipedia)](https://en.wikipedia.org/wiki/Kolmogorov_microscales) · [Computational fluid dynamics (Wikipedia)](https://en.wikipedia.org/wiki/Computational_fluid_dynamics)

**Next:** Solids and fluids are only part of the story. How do engineers decide whether a beam, shaft or bolt is strong enough, and how do materials respond to bending and twisting?

?? Why do golf balls have dimples? || For decoration || *A turbulent boundary layer clings longer, reducing drag || To make them heavier || The dimples delay flow separation, shrinking the wake behind the ball.
