# FMS.01.04 Number theory: the secret life of whole numbers
> The numbers 1, 2, 3 look simple, yet they hide some of the deepest puzzles ever posed. Which numbers are prime? Why can't some equations be solved in whole numbers? Questions a child can understand have defeated great minds for centuries. The mathematician Carl Friedrich Gauss called number theory "the queen of mathematics", and today it protects every online payment. From Euclid to Ramanujan to modern computers, how have people explored the hidden patterns of whole numbers?

## What did early mathematicians discover about whole numbers?

**Short answer:** Around **300 BCE**, **Euclid** proved that there are **infinitely many prime numbers**, and **Eratosthenes** devised a "sieve" for finding them. In **1640 Pierre de Fermat** stated his "little theorem" about powers and primes, and **Leonhard Euler** proved and extended it. In **1801**, the 24-year-old **Gauss** published *Disquisitiones Arithmeticae*, which organised the subject and introduced **modular arithmetic**, the "clock arithmetic" in which 10 + 5 = 3 on a 12-hour clock.

### What is elementary number theory?

- It studies **divisibility**, **prime numbers**, the **greatest common divisor** and **remainders**.
- Every whole number above 1 can be written as a product of primes in exactly one way: the **fundamental theorem of arithmetic**.
- Euclid's algorithm for the greatest common divisor, over 2,000 years old, is still used in computers.

### Why are there infinitely many primes?

Euclid's proof is famous for its simplicity: multiply any list of primes together and add 1. The result is not divisible by any prime on the list, so there must be a prime missing. Therefore no list can ever be complete.

### What is modular arithmetic used for?

It underlies calendars (which day of the week a date falls on), the check digits in ISBN and Aadhaar-style ID numbers that catch typing mistakes, and modern **cryptography**.

**Did you know?** When **G. H. Hardy** visited **Srinivasa Ramanujan** in hospital and called his taxi number, **1729**, dull, Ramanujan replied that it is the smallest number expressible as the sum of two cubes in two different ways.

**Sources:** [Number theory (Wikipedia)](https://en.wikipedia.org/wiki/Number_theory) · [Euclid's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Euclid%27s_theorem) · [Fermat's little theorem (Wikipedia)](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem) · [Disquisitiones Arithmeticae (Wikipedia)](https://en.wikipedia.org/wiki/Disquisitiones_Arithmeticae) · [1729 (number) (Wikipedia)](https://en.wikipedia.org/wiki/1729_(number))

**Next:** Some of the hardest questions ask for whole-number solutions to equations. What are Diophantine equations, and how did Fermat's Last Theorem take 358 years to prove?

?? Who first proved there are infinitely many primes? || Gauss || *Euclid || Fermat || Multiply the primes on any list and add 1: some prime is missing.

## What are Diophantine equations and algebraic number theory?

**Short answer:** **Diophantine equations**, named after **Diophantus**, ask for whole-number solutions. Indian mathematicians excelled here: **Brahmagupta** and **Bhaskara II** developed the **chakravala** method, and in about **1150** Bhaskara II solved x² − 61y² = 1, whose smallest solution has x = 1,766,319,049. In **1637 Fermat** wrote that xⁿ + yⁿ = zⁿ has no whole-number solutions for n above 2. Trying to prove it, **Ernst Kummer** and **Richard Dedekind** created **algebraic number theory**. **Andrew Wiles** finally proved it in **1994**, published in **1995**.

### What are Diophantine equations?

- They are equations where only **whole-number** answers count, such as x² + y² = z² (Pythagorean triples like 3, 4, 5).
- Some have infinitely many solutions, some none, and some only a few.
- In **1970 Yuri Matiyasevich** proved that no single method can decide every Diophantine equation, settling **Hilbert's tenth problem**.

### What is algebraic number theory?

It studies number systems larger than the whole numbers, such as numbers of the form a + b√−5. In some of these, factorisation into primes is **not unique**, which broke early "proofs" of Fermat's theorem. Dedekind's **ideals** repaired unique factorisation and became a key tool of modern algebra.

### How was Fermat's Last Theorem finally proved?

Wiles worked largely in secret for about **seven years**, linking Fermat's equation to **elliptic curves** and **modular forms**. A gap found in his first proof was fixed with **Richard Taylor**. Wiles received the **Abel Prize** in **2016**.

**Did you know?** Fermat wrote his claim in the margin of his copy of Diophantus, adding that he had a marvellous proof which the margin was too small to contain.

**Sources:** [Diophantine equation (Wikipedia)](https://en.wikipedia.org/wiki/Diophantine_equation) · [Chakravala method (Wikipedia)](https://en.wikipedia.org/wiki/Chakravala_method) · [Fermat's Last Theorem (Wikipedia)](https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem) · [Algebraic number theory (Wikipedia)](https://en.wikipedia.org/wiki/Algebraic_number_theory) · [Hilbert's tenth problem (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert%27s_tenth_problem)

**Next:** Primes look random, yet they follow hidden laws. How does analytic number theory use calculus to study primes, and what is the million-dollar Riemann Hypothesis?

?? Which Indian method solved equations like x² − 61y² = 1? || Sieve of Eratosthenes || *Chakravala method || Gaussian elimination || Bhaskara II solved this case in about 1150.

## How do mathematicians study the pattern of primes?

**Short answer:** **Analytic number theory** uses calculus and complex numbers to study primes. In **1859 Bernhard Riemann** linked the primes to a function now called the **zeta function**; his guess about where its zeros lie, the **Riemann Hypothesis**, is still unproved and carries a **$1 million** Clay Institute prize. In **1896 Jacques Hadamard** and **Charles de la Vallée Poussin** proved the **prime number theorem**: primes thin out roughly like 1 / ln n. **Ramanujan** and **Hardy** found a remarkably accurate formula for **partitions** in **1918**.

### What does analytic number theory study?

- How primes are **distributed**: about 1 in 21 numbers near a billion is prime.
- **Twin primes**, pairs like 11 and 13; in **2013 Yitang Zhang** proved there are infinitely many prime pairs less than 70 million apart, later cut to 246.
- **Partitions**: the number of ways to write a number as a sum, which grows astonishingly fast.

### How do primes protect online payments?

The **RSA** system (**1977**) relies on the fact that multiplying two large primes is easy, but factorising the product back is extremely hard. Variants and newer systems secure banking, UPI apps and messaging. Future **quantum computers** may break RSA, so cryptographers are moving to **post-quantum** methods.

### How big are the largest known primes?

The largest known primes are usually **Mersenne primes**, of the form 2ᵖ − 1. The record holder found in **October 2024**, 2^136,279,841 − 1, has over **41 million** digits; volunteers' computers in the GIMPS project search for more.

**Did you know?** Ramanujan, largely self-taught in Kumbakonam and Madras, filled notebooks with thousands of results; his birthday, **22 December**, is celebrated as **National Mathematics Day** in India.

**Sources:** [Analytic number theory (Wikipedia)](https://en.wikipedia.org/wiki/Analytic_number_theory) · [Riemann hypothesis (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_hypothesis) · [Prime number theorem (Wikipedia)](https://en.wikipedia.org/wiki/Prime_number_theorem) · [RSA (cryptosystem) (Wikipedia)](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) · [Largest known prime number (Wikipedia)](https://en.wikipedia.org/wiki/Largest_known_prime_number)

**Next:** From whole numbers we move to the continuous world of calculus. What happens when calculus meets the "imaginary" square root of −1, and why is complex analysis so beautiful?

?? What does the RSA system rely on? || Primes are rare || *Multiplying large primes is easy but factorising the product is very hard || All numbers are prime || It secures banking and messaging.
