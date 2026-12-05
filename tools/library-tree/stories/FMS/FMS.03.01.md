# FMS.03.01 Applied differential equations: the language of change
> How fast does a cup of tea cool? How does a rumour, or a virus, spread through a city? How will tomorrow's monsoon clouds move? Each of these questions is about change, and the mathematics of change is written in differential equations. Since Newton, they have described falling apples, swinging bridges, beating hearts and the weather. Solving them, by hand or by supercomputer, is one of the most useful skills in science. How did equations about rates of change come to model the world?

## How did differential equations begin?

**Short answer:** In **1687 Isaac Newton's** *Principia* expressed the laws of motion in terms of rates of change, so that the path of a planet or a cannonball follows from an equation linking position, speed and force. Newton also stated a **law of cooling** (around **1701**). **Gottfried Leibniz**, the **Bernoulli** family and **Leonhard Euler** developed methods to solve such equations in the **1700s**. A **differential equation** relates an unknown function to its rates of change.

### What kinds of differential equations are there?

- **Ordinary differential equations (ODEs)** involve one variable, usually time, as in the motion of a pendulum.
- **Partial differential equations (PDEs)** involve several variables, such as time and position, as in heat spreading through a metal plate.
- **Linear** equations are easier to solve; **nonlinear** ones can produce surprising behaviour, including chaos.

### What is exponential growth and decay?

When a quantity changes at a rate proportional to its size, it grows or shrinks **exponentially**. This simple equation describes compound interest, the growth of bacteria, radioactive decay and the cooling of tea toward room temperature.

### Why are differential equations so widely used?

Most natural laws describe how things change from moment to moment, not where they will be in a year. Differential equations turn those local rules into long-term predictions, if we can solve them.

**Did you know?** Euler alone wrote so much on differential equations and other topics that his collected works, still being published, run to more than **80** volumes.

**Sources:** [Differential equation (Wikipedia)](https://en.wikipedia.org/wiki/Differential_equation) · [Philosophiæ Naturalis Principia Mathematica (Wikipedia)](https://en.wikipedia.org/wiki/Philosophi%C3%A6_Naturalis_Principia_Mathematica) · [Newton's law of cooling (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling) · [Exponential growth (Wikipedia)](https://en.wikipedia.org/wiki/Exponential_growth) · [Partial differential equation (Wikipedia)](https://en.wikipedia.org/wiki/Partial_differential_equation)

**Next:** Some differential equations have become famous for describing whole areas of nature. Which are the great equations of heat, waves, fluids and electricity, and what is chaos?

?? What does a differential equation relate? || Two prime numbers || *An unknown function and its rates of change || Only constants || Newton's laws of motion are an example.

## Which are the great equations of science?

**Short answer:** In **1747 Jean le Rond d'Alembert** wrote the **wave equation** for a vibrating string. **Joseph Fourier's heat equation** (published **1822**) describes how temperature spreads. The **Navier–Stokes equations** (**1822–1845**) describe flowing fluids, and in **1865 James Clerk Maxwell** wrote equations uniting electricity, magnetism and light. In **1963 Edward Lorenz** found that a simple weather model is **chaotic**: tiny changes in starting values lead to completely different results.

### Which equations describe which phenomena?

- **Wave equation:** sound, guitar strings, earthquakes and light.
- **Heat (diffusion) equation:** heat flow, spreading ink and even some financial models.
- **Navier–Stokes equations:** air over wings, blood in arteries and ocean currents.

### Why are the Navier–Stokes equations famous?

They are used every day to design cars and aircraft, yet nobody has proved that smooth solutions always exist in three dimensions. It is one of the **Clay Millennium Prize Problems**, with a **$1 million** reward.

### What is chaos?

Lorenz's equations showed that deterministic systems can be unpredictable in the long run. His talk title in **1972**, asking whether a butterfly flapping its wings in Brazil could set off a tornado in Texas, gave us the term **butterfly effect**. This is why weather forecasts lose accuracy after about a week or two.

**Did you know?** Lorenz discovered chaos by accident when he restarted a computer run using numbers rounded to three decimal places and got a completely different forecast.

**Sources:** [Wave equation (Wikipedia)](https://en.wikipedia.org/wiki/Wave_equation) · [Heat equation (Wikipedia)](https://en.wikipedia.org/wiki/Heat_equation) · [Navier–Stokes existence and smoothness (Wikipedia)](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness) · [Maxwell's equations (Wikipedia)](https://en.wikipedia.org/wiki/Maxwell%27s_equations) · [Butterfly effect (Wikipedia)](https://en.wikipedia.org/wiki/Butterfly_effect)

**Next:** Differential equations now help decide public health policy and forecast the monsoon. How are they used in epidemics and weather prediction today?

?? Which Millennium Prize problem concerns flowing fluids? || Riemann Hypothesis || *Navier–Stokes existence and smoothness || Fermat's Last Theorem || It carries a $1 million reward.

## How do differential equations guide decisions today?

**Short answer:** In **1927 William Kermack** and **Anderson McKendrick** created the **SIR model**, which splits a population into Susceptible, Infected and Recovered groups; its descendants were used worldwide during **COVID-19** to plan lockdowns, hospitals and vaccination. Weather forecasting began with **Lewis Fry Richardson's** hand calculation in **1922** and is now done by solving huge systems of PDEs on supercomputers. The **India Meteorological Department** and **IITM Pune** use such models to forecast the monsoon and cyclones.

### How does the SIR model work?

- Susceptible people become infected at a rate depending on contacts with infected people.
- Infected people recover (or are removed) at a steady rate.
- The **basic reproduction number R₀** tells whether an outbreak grows (R₀ > 1) or fades (R₀ < 1).

### How are weather forecasts made?

The atmosphere is divided into a 3D grid. At each point, equations for wind, temperature, pressure and moisture are solved step by step forward in time. Better computers allow finer grids, which is why cyclone track forecasts in India have improved greatly since the **1999 Odisha super cyclone**.

### How are such equations solved?

Most real-world differential equations have no neat formula, so they are solved **numerically**: by approximating rates of change with small steps. Methods like **Runge–Kutta** (around **1900**) remain standard in engineering software.

**Did you know?** Richardson's 1922 forecast took him about six weeks of hand calculation for a six-hour forecast, and it was badly wrong, yet his method is the basis of today's weather prediction.

**Sources:** [Compartmental models in epidemiology (Wikipedia)](https://en.wikipedia.org/wiki/Compartmental_models_in_epidemiology) · [Basic reproduction number (Wikipedia)](https://en.wikipedia.org/wiki/Basic_reproduction_number) · [Numerical weather prediction (Wikipedia)](https://en.wikipedia.org/wiki/Numerical_weather_prediction) · [India Meteorological Department (Wikipedia)](https://en.wikipedia.org/wiki/India_Meteorological_Department) · [Runge–Kutta methods (Wikipedia)](https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods)

**Next:** Living things grow, compete, spread and form patterns. How does mathematical biology use equations to explain populations, nerves and even a leopard's spots?

?? What does R₀ > 1 mean in the SIR model? || The outbreak fades || *The outbreak grows || Everyone has recovered || R₀ is the basic reproduction number.
