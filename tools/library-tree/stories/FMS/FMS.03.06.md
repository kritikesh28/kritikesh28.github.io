# FMS.03.06 Numerical analysis: getting reliable answers from computers
> Most equations that describe weather, bridges, aircraft or the economy cannot be solved exactly with pen and paper. Numerical analysis designs step-by-step methods (algorithms) that compute approximate answers, and it studies how large the errors are and whether they can grow out of control. It began with Babylonian scribes calculating square roots and today runs on the world's fastest supercomputers. How do we trust a number that a computer gives us?

## How old is the art of calculating approximate answers?

**Short answer:** A Babylonian clay tablet known as **YBC 7289**, written around **1800–1600 BCE**, gives the square root of 2 correct to about **six decimal places**. In **499 CE Aryabhata** gave π as about **3.1416**. **Isaac Newton** (around **1669**) and **Joseph Raphson** (**1690**) described a fast method for finding roots of equations, and **Carl Friedrich Gauss** used careful calculation to rediscover the lost dwarf planet **Ceres** in **1801**.

### What are the classic numerical methods?

- **Newton's method** improves a guess again and again; each step roughly doubles the number of correct digits.
- **Gaussian elimination** solves many linear equations at once, a method already found in the Chinese *Nine Chapters* about 2,000 years ago.
- **Interpolation** fills in values between known points, the way old astronomers and log tables did.

### Why are approximate answers good enough?

An engineer needs a bridge strong enough with a safety margin, not the exact stress to infinite digits. What matters is knowing **how big the error is** and making sure it stays below what matters in practice.

### Who did the calculating before computers?

People did. Large teams of human "computers", often women, worked out tables for navigation, artillery and astronomy by hand. In **1922 Lewis Fry Richardson** imagined forecasting weather with 64,000 people calculating in a giant hall.

**Did you know?** The Babylonians wrote numbers in **base 60**, which is why we still have 60 minutes in an hour and 360 degrees in a circle.

**Sources:** [Numerical analysis (Wikipedia)](https://en.wikipedia.org/wiki/Numerical_analysis) · [YBC 7289 (Wikipedia)](https://en.wikipedia.org/wiki/YBC_7289) · [Newton's method (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_method) · [Gaussian elimination (Wikipedia)](https://en.wikipedia.org/wiki/Gaussian_elimination) · [Lewis Fry Richardson (Wikipedia)](https://en.wikipedia.org/wiki/Lewis_Fry_Richardson)

**Next:** Then electronic computers arrived and could do millions of steps. What new dangers came with them, and how did small rounding errors cause real disasters?

?? Roughly how old is the Babylonian tablet YBC 7289 with its value of √2? || About 500 years || *About 3,600–3,800 years || About 1,000 years || It dates to around 1800–1600 BCE.

## How did computers change numerical analysis?

**Short answer:** The **ENIAC** computer (**1945–46**) could do thousands of operations a second, and in **1947 John von Neumann** and **Herman Goldstine** published a study of rounding errors in solving large systems of equations, often called the birth of modern numerical analysis. In **1946 Stanisław Ulam** proposed the **Monte Carlo method**, using random numbers to estimate answers. The **IEEE 754** standard of **1985**, led by **William Kahan**, made computer arithmetic behave the same on different machines.

### What new problems came with computers?

- Computers store numbers with limited digits, so every step adds a tiny **rounding error**.
- Some problems are **ill-conditioned**: a tiny change in the input causes a huge change in the answer.
- Some methods are **unstable**, letting small errors grow with each step.

### What went wrong in 1991 and 1996?

On **25 February 1991** a **Patriot** missile battery in Dhahran, Saudi Arabia, failed to stop an incoming Scud missile; 28 American soldiers died. Its clock had stored 1/10 of a second with a tiny rounding error, which grew to about **0.34 seconds** after 100 hours of running. On **4 June 1996** the first **Ariane 5** rocket was destroyed about 37 seconds after launch when a large number did not fit into a 16-bit integer.

### How did weather forecasting change?

In **1950** a team led by **Jule Charney** and von Neumann ran the first computer weather forecast on ENIAC. Today forecasts solve the equations of the atmosphere on grids with millions of points.

**Did you know?** Ulam got the Monte Carlo idea in **1946** while recovering from an illness and playing **solitaire**: he wondered whether it was easier to estimate his chance of winning by playing many games than by exact counting.

**Sources:** [ENIAC (Wikipedia)](https://en.wikipedia.org/wiki/ENIAC) · [Monte Carlo method (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_method) · [IEEE 754 (Wikipedia)](https://en.wikipedia.org/wiki/IEEE_754) · [MIM-104 Patriot, failure at Dhahran (Wikipedia)](https://en.wikipedia.org/wiki/MIM-104_Patriot#Failure_at_Dhahran) · [Ariane flight V88 (Wikipedia)](https://en.wikipedia.org/wiki/Ariane_flight_V88)

**Next:** Today numerical methods power supercomputers that simulate climates, cars and the human heart. Where does India stand in this race?

?? What caused the Patriot missile failure of 1991? || A virus || *A rounding error that grew over 100 hours || A broken radar || The clock error reached about 0.34 seconds.

## Where is numerical analysis today?

**Short answer:** The **finite element method**, from **Richard Courant** (**1943**) and engineers in the 1950s–60s, splits complex shapes into small pieces and is now used to design cars, aircraft and buildings. **Supercomputers** solve huge numerical problems: **Frontier** in the USA became the first officially recognised **exascale** machine (a billion billion operations a second) in **2022**. India built **PARAM 8000** at **C-DAC** in **1991** and launched the **National Supercomputing Mission** in **2015**.

### What does numerical analysis power today?

- **Weather and climate** models, including India's monsoon forecasts.
- **Crash tests** and aircraft design done on computers before real prototypes.
- **Machine learning**, which runs on huge matrix calculations, often in reduced precision.

### Why did India build its own supercomputer?

In the late 1980s India could not easily import a powerful supercomputer from the USA. **C-DAC**, set up in Pune in **1988** under **Vijay Bhatkar**, built PARAM 8000 by connecting many processors in parallel.

### Which Indian supercomputers forecast the weather?

**Pratyush** at the **Indian Institute of Tropical Meteorology**, Pune, and **Mihir** at the **National Centre for Medium Range Weather Forecasting**, Noida, were installed in **2018** to run weather and climate models.

**Did you know?** Modern AI chips often calculate with only **16 or even 8 bits** per number, far less precise than ordinary computing, and numerical analysts work out when that is safe.

**Sources:** [Finite element method (Wikipedia)](https://en.wikipedia.org/wiki/Finite_element_method) · [Frontier (supercomputer) (Wikipedia)](https://en.wikipedia.org/wiki/Frontier_(supercomputer)) · [PARAM (Wikipedia)](https://en.wikipedia.org/wiki/PARAM) · [National Supercomputing Mission (Wikipedia)](https://en.wikipedia.org/wiki/National_Supercomputing_Mission) · [Pratyush and Mihir (Wikipedia)](https://en.wikipedia.org/wiki/Pratyush_and_Mihir)

**Next:** Computers can also search for the best answer among millions of choices. How does optimisation find the cheapest route, the best timetable or the right settings for an AI model?

?? Which Indian organisation built the PARAM 8000 supercomputer in 1991? || ISRO || *C-DAC || DRDO || C-DAC was set up in Pune in 1988.
