# PPS.03.06 Rigid-body dynamics: the physics of spinning things
> A spinning top refuses to fall over, a figure skater spins faster by pulling in their arms, a spin bowler makes the ball dip and turn, and a spacecraft turns in empty space without firing a rocket. All of these are rigid bodies: objects that keep their shape while they move and rotate. Rigid-body dynamics explains their surprising behaviour. How do spinning things work?

## How do rigid bodies move and rotate?

**Short answer:** A **rigid body** is an idealised object whose shape does not change. Its motion combines **translation** (its centre of mass moving) and **rotation** about that centre. For rotation, **torque** plays the role of force, **moment of inertia** plays the role of mass, and **angular momentum** plays the role of momentum. In **1765 Leonhard Euler** published the equations that govern a rotating body. A key law is **conservation of angular momentum**: with no outside torque, a body's angular momentum stays the same.

### What is moment of inertia?

It measures how hard it is to change an object's rotation, and it depends on how far mass lies from the axis. A wheel with mass in its rim is harder to spin up than a solid disc of the same mass. That is why flywheels have heavy rims, and why a long pole helps a tightrope walker balance: its large moment of inertia slows any tipping.

### Why does a skater spin faster with arms pulled in?

Angular momentum equals moment of inertia × spin rate. When skaters pull in their arms, their moment of inertia drops, so their spin rate must rise to keep angular momentum constant. The same law explains why collapsing stars spin up into fast **pulsars**, and why planets move faster when closer to the Sun (**Kepler's second law**).

### What is torque?

Torque is a turning effect: force × distance from the pivot. That is why door handles are placed far from the hinges and why a long spanner loosens a tight nut more easily. **Archimedes** stated the law of the lever in the **3rd century BCE**: "Give me a place to stand, and I will move the Earth."

**Did you know?** A cat dropped upside down can twist itself to land on its feet without any outside torque, by bending its body and rotating its front and back halves in opposite directions.

**Sources:** [Rigid body (Britannica)](https://www.britannica.com/science/rigid-body) · [Moment of inertia (Britannica)](https://www.britannica.com/science/moment-of-inertia) · [Angular momentum (Britannica)](https://www.britannica.com/science/angular-momentum) · [Euler's equations (Wikipedia)](https://en.wikipedia.org/wiki/Euler%27s_equations_(rigid_body_dynamics)) · [Falling cat problem (Wikipedia)](https://en.wikipedia.org/wiki/Falling_cat_problem)

**Next:** A spinning top seems to defy gravity, slowly circling instead of falling. What is precession, how do gyroscopes keep direction, and why does the Earth's axis wobble?

?? Why does a skater spin faster when pulling the arms in? || The muscles push harder || *The moment of inertia drops, so the spin rate rises to conserve angular momentum || Air resistance falls to zero || Angular momentum = moment of inertia × spin rate.

## Why do tops and gyroscopes behave so strangely?

**Short answer:** When gravity tries to tip a spinning top, the torque changes the direction of its angular momentum rather than toppling it, so the top's axis slowly circles: **precession**. A **gyroscope**, a fast-spinning wheel in a frame, resists changes to its orientation; **Léon Foucault** named it in **1852** while using one to show Earth's rotation. The Earth itself precesses like a top, its axis tracing a circle about every **26,000 years**, an effect first noticed by **Hipparchus** around **130 BCE**.

### How does precession work?

Gravity pulls down on the top's centre of mass, creating a sideways torque. Because the top already has large angular momentum along its spin axis, this torque pushes the axis sideways instead of down. The faster the spin, the slower the precession. As friction slows the top, precession speeds up and wobbling (**nutation**) grows until it finally falls.

### How are gyroscopes used?

- A **gyrocompass**, developed by **Hermann Anschütz-Kaempfe** around **1906**, points to true north using Earth's rotation, not magnetism, and guides ships.
- Aircraft instruments use gyroscopes to show attitude and heading.
- Modern phones contain tiny vibrating **MEMS gyroscopes** that sense rotation for screen orientation and gaming.

### Why does Earth's axis precess?

Earth bulges at the equator. The Sun's and Moon's gravity pulls on this bulge, trying to straighten Earth's tilt, and the spinning Earth precesses in response. Over about 26,000 years, the pole star changes: **Polaris** is near the pole now, but in about 12,000 years **Vega** will be. Ancient Indian astronomers knew of a related slow shift of the equinoxes, called **ayanamsa** in Indian astronomy.

**Did you know?** In **1985** cosmonaut **Vladimir Dzhanibekov** saw a spinning wing nut in orbit flip over every few seconds. This **tennis racket theorem** shows that rotation about an object's intermediate axis is unstable, as you can see by tossing a book or phone in the air.

**Sources:** [Precession (Britannica)](https://www.britannica.com/science/precession) · [Gyroscope (Britannica)](https://www.britannica.com/technology/gyroscope) · [Gyrocompass (Britannica)](https://www.britannica.com/technology/gyrocompass) · [Axial precession (Wikipedia)](https://en.wikipedia.org/wiki/Axial_precession) · [Tennis racket theorem (Wikipedia)](https://en.wikipedia.org/wiki/Tennis_racket_theorem)

**Next:** These ideas steer spacecraft, cars and robots every day. How do satellites turn without rockets, and how does physics help a spin bowler fool a batsman?

?? Roughly how long does Earth's axis take to complete one precession cycle? || 1 year || 365 years || *About 26,000 years || The pole star slowly changes over this cycle.

## How is rigid-body dynamics used in technology and sport?

**Short answer:** Spacecraft turn using **reaction wheels**: spinning a wheel one way rotates the spacecraft the other way, conserving angular momentum without using fuel. Cars use rigid-body models in **electronic stability control** to prevent skids. Robots, video game physics engines and animated films all simulate rigid bodies. In sport, the spin and seam of a cricket ball combine rigid-body rotation with airflow to make it swing, dip and turn.

### How do satellites point without rockets?

ISRO's satellites, Hubble and JWST use sets of reaction wheels or **momentum wheels** to aim instruments precisely. Over time, small outside torques build up, so wheels must be "unloaded" with thrusters or magnetic torquers. Failures matter: NASA's **Kepler** telescope lost two of its four wheels by **2013**, and engineers rescued it as the **K2** mission by balancing it against sunlight pressure.

### How did Chandrayaan-3's lander turn?

Before landing on **23 August 2023**, the **Vikram** lander had to rotate from flying almost horizontally to standing upright above the surface, using its thrusters and onboard sensors to control its attitude. Precise rigid-body dynamics and control software made the soft landing possible.

### How does spin help in cricket?

- A **spin bowler** gives the ball a fast rotation; when it lands, friction with the pitch turns its spin into sideways movement.
- In the air, spin creates the **Magnus effect**, making the ball **drift** or **dip**.
- A ball's **seam** angle and rough versus shiny sides affect swing through airflow, combining rigid-body motion with fluid mechanics.

### Where else is it used?

Car engineers study how vehicles roll in sharp turns, robot designers compute joint torques, and film studios use physics engines to make collapsing buildings and bouncing objects look real. Bicycles stay upright partly because of steering geometry and partly because of gyroscopic and rigid-body effects, a problem physicists still study.

**Did you know?** The **ISS** uses large **control moment gyroscopes**, each with a wheel of about **100 kg** spinning at about **6,600 rpm**, to hold its orientation without wasting fuel.

**Sources:** [Reaction wheel (Wikipedia)](https://en.wikipedia.org/wiki/Reaction_wheel) · [Kepler and K2 (NASA)](https://science.nasa.gov/mission/kepler/) · [Chandrayaan-3 (ISRO)](https://www.isro.gov.in/Chandrayaan3_Details.html) · [Physics of cricket ball swing (Wikipedia)](https://en.wikipedia.org/wiki/Swing_bowling) · [Control moment gyroscope (Wikipedia)](https://en.wikipedia.org/wiki/Control_moment_gyroscope)

**Next:** Mechanics explains motion. But why are some materials metals and others insulators, and how do electrons inside solids create magnets, chips and superconductors? Our journey continues into condensed matter physics.

?? How do reaction wheels turn a spacecraft? || By pushing against air || *Spinning a wheel one way rotates the spacecraft the other way, conserving angular momentum || By firing a rocket each time || No fuel is needed for each turn.
