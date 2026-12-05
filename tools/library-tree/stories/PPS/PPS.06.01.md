# PPS.06.01 Dynamical systems: the mathematics of change
> A swinging pendulum, a beating heart, the planets around the Sun, a spreading epidemic and fish populations in a lake all change over time according to rules. Dynamical systems theory studies such rules and asks big questions: will the system settle down, repeat itself, or behave unpredictably? Its ideas link physics, biology, engineering, economics and climate science. How do scientists describe and predict anything that changes?

## What is a dynamical system?

**Short answer:** A **dynamical system** is any system whose **state**, described by a few numbers such as position and speed, changes over time by a fixed rule, usually a **differential equation**. **Isaac Newton**'s laws (**1687**) made the planets the first great example. In **1814 Pierre-Simon Laplace** imagined an intellect that, knowing every position and force, could predict the entire future. In the **1880s–90s Henri Poincaré** created a new, geometric way of studying such systems and found that even three gravitating bodies can behave in ways no formula captures.

### What is a state space?

Instead of tracking a pendulum's motion as a wiggly line in time, we can plot its **angle** against its **speed**. Each moment becomes a point, and the motion traces a curve in this **state space** (or **phase space**). A frictionless pendulum traces a closed loop; a pendulum with friction spirals into a resting point. Seeing the whole picture at once reveals the system's long-term fate without solving every equation.

### What did Poincaré discover?

While studying the **three-body problem** for a prize offered by King Oscar II of Sweden in **1889**, Poincaré found that some orbits tangle in impossibly complex ways. This was the first glimpse of what later became **chaos**. His methods founded **topology**-based thinking about motion, which still guides the field.

### What kinds of long-term behaviour exist?

- **Fixed points**: the system settles to rest, like a ball at the bottom of a bowl.
- **Limit cycles**: it repeats a loop forever, like a heartbeat or a ticking clock.
- **Quasi-periodic motion**: several rhythms combine without exactly repeating.
- **Strange attractors**: chaotic motion that never repeats yet stays in a bounded region.

**Did you know?** In **1665 Christiaan Huygens**, ill in bed, noticed that two pendulum clocks hanging on the same beam swung in perfect opposite step; this was the first recorded observation of **synchronisation**.

**Sources:** [Dynamical system (Britannica)](https://www.britannica.com/science/dynamical-system) · [Phase space (Wikipedia)](https://en.wikipedia.org/wiki/Phase_space) · [Henri Poincaré (Britannica)](https://www.britannica.com/biography/Henri-Poincare) · [Three-body problem (Britannica)](https://www.britannica.com/science/three-body-problem) · [Laplace's demon (Wikipedia)](https://en.wikipedia.org/wiki/Laplace%27s_demon)

**Next:** If a system sits at rest, will a small push send it back or knock it away? How do scientists study stability, and why do some systems suddenly switch behaviour at tipping points?

?? What does a state-space plot of a pendulum show? || Its colour over time || *Its angle against its speed, revealing its long-term motion || Its weight || A frictionless pendulum traces a closed loop.

## How do we know whether a system is stable?

**Short answer:** A state is **stable** if small disturbances die away and **unstable** if they grow. In **1892** Russian mathematician **Aleksandr Lyapunov** gave general methods to test stability, still used to design aircraft, robots and power grids. When a control setting such as temperature or flow rate changes slowly, a system can suddenly change its behaviour at a **bifurcation**, for example a steady flame starting to flicker or a calm river beginning to swirl. In nature and society, such sudden shifts are often called **tipping points**.

### What is a bifurcation?

Imagine slowly bending a ruler by pushing its ends together. At first it stays straight; past a critical force it suddenly buckles left or right. That is a bifurcation: one stable state becomes unstable and new ones appear. In a **Hopf bifurcation**, a resting state gives way to steady oscillation, which explains how some electronic circuits, chemical reactions and nerve cells suddenly start pulsing.

### What are tipping points in climate?

Scientists study whether parts of the Earth system, such as the **Greenland ice sheet**, the **Amazon rainforest** or the **Atlantic overturning circulation**, could cross thresholds beyond which change becomes self-sustaining. Dynamical systems models help estimate warning signs, such as a system recovering more slowly from small shocks before a tipping point. The exact thresholds remain uncertain and actively researched.

### How do engineers use stability?

- **Control theory** adds feedback so that unstable systems, like a rocket balancing on its thrust, stay upright.
- Power-grid operators analyse stability so that one failure does not cascade into a blackout, such as the **July 2012** grid failure that affected hundreds of millions of people in northern and eastern India.
- Bridge designers check for oscillations that could grow, as happened to the **Tacoma Narrows Bridge** in **1940**.

**Did you know?** The **Van der Pol oscillator**, an equation found in **1927** while studying radio valves, also describes the rhythm of a beating heart, and inspired early electronic pacemaker models.

**Sources:** [Lyapunov stability (Wikipedia)](https://en.wikipedia.org/wiki/Lyapunov_stability) · [Bifurcation theory (Wikipedia)](https://en.wikipedia.org/wiki/Bifurcation_theory) · [Tipping points in the climate system (Wikipedia)](https://en.wikipedia.org/wiki/Tipping_points_in_the_climate_system) · [2012 India blackouts (Wikipedia)](https://en.wikipedia.org/wiki/2012_India_blackouts) · [Van der Pol oscillator (Wikipedia)](https://en.wikipedia.org/wiki/Van_der_Pol_oscillator)

**Next:** Dynamical systems are not only about machines. Predators and prey, epidemics and fireflies flashing together all follow similar equations. What do these models teach us about life and society?

?? What is a bifurcation? || A rocket launch || *A sudden change in a system's behaviour when a setting crosses a critical value || A type of fraction || A buckling ruler is a simple example.

## How do dynamical systems describe life and society?

**Short answer:** In the **1920s Alfred Lotka** and **Vito Volterra** independently wrote equations in which predator and prey numbers rise and fall in endless cycles, matching fish-catch data from the Adriatic Sea. In **1927 William Kermack** and **Anderson McKendrick** built the **SIR model** of epidemics, dividing people into susceptible, infected and recovered groups; versions of it guided responses to COVID-19. Models of **coupled oscillators**, developed by **Arthur Winfree** and **Yoshiki Kuramoto** in the **1960s–70s**, explain how fireflies, heart cells and even audiences clapping fall into step.

### What did the SIR model reveal?

It showed that an epidemic grows only if each infected person infects, on average, more than one other, the famous **R** number. Once enough people are immune, the epidemic declines, the idea behind **herd immunity**. During COVID-19, India's government-supported "**SUTRA**" model and many academic models used extensions of SIR, though their forecasts varied and were debated.

### How do coupled oscillators synchronise?

- Each oscillator has its own natural rhythm.
- A weak influence from neighbours nudges each one towards the group's rhythm.
- Above a critical coupling strength, a large fraction suddenly locks together.

This explains the **synchronous fireflies** of Southeast Asia and parts of India and the USA, the pacemaker cells of the heart, and the wobble of London's **Millennium Bridge** in **2000** when walkers fell into step.

### Where else are these ideas used?

Economists model business cycles, ecologists study fisheries collapses, neuroscientists model brain rhythms, and astronomers check whether the Solar System is stable over billions of years. The **KAM theorem** (**1954–1963**, by **Kolmogorov**, **Arnold** and **Moser**) showed that many orderly orbits survive small disturbances, explaining why planetary systems can last.

**Did you know?** Computer simulations suggest the Solar System is chaotic over very long times: there is a small chance, about **1%** in some studies, that Mercury's orbit could become unstable within the next five billion years.

**Sources:** [Lotka–Volterra equations (Wikipedia)](https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations) · [Compartmental models in epidemiology (Wikipedia)](https://en.wikipedia.org/wiki/Compartmental_models_in_epidemiology) · [Kuramoto model (Wikipedia)](https://en.wikipedia.org/wiki/Kuramoto_model) · [Kolmogorov–Arnold–Moser theorem (Wikipedia)](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold%E2%80%93Moser_theorem) · [Stability of the Solar System (Wikipedia)](https://en.wikipedia.org/wiki/Stability_of_the_Solar_System)

**Next:** Dynamical systems rely on calculus, matrices, series and probability. Where did physicists' mathematical toolkit come from, from Kerala's infinite series to Fourier and Ramanujan?

?? In the SIR model, what decides whether an epidemic grows? || The weather || *Whether each infected person infects more than one other on average (R above 1) || The number of hospitals || Herd immunity brings R below 1.
