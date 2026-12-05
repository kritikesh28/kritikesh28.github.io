# FMS.06.04 Set theory: collections, infinity and the foundations of mathematics
> A set is just a collection of things: the players in a team, the even numbers, the points on a line. Yet from this simple idea mathematicians built the foundations of almost all mathematics, and discovered that some infinities are bigger than others. Set theory also produced paradoxes that shook mathematics, and questions that can never be settled from the usual rules. How can one infinity be larger than another?

## How did Cantor discover different sizes of infinity?

**Short answer:** Ancient **Jain** thinkers already distinguished between countable, uncountable and infinite numbers in their texts. In **1874 Georg Cantor** proved that the **real numbers** cannot be listed one by one, so there are "more" of them than whole numbers, even though both sets are infinite. In **1891** he gave his famous **diagonal argument** and showed that for every set there is a larger one, so there is an endless ladder of infinities.

### What are the basic ideas?

- A **set** is a collection of distinct objects, called its **elements**.
- Two sets have the **same size** if their elements can be paired one-to-one with nothing left over.
- A set is **countable** if it can be paired with the whole numbers 1, 2, 3, …; otherwise it is **uncountable**.

### What is Hilbert's hotel?

Imagine a hotel with infinitely many rooms, all full. A new guest arrives: move every guest from room n to room n + 1, and room 1 is free. Even infinitely many new guests can be fitted. **David Hilbert** used this story in a **1924** lecture to show how strange infinite sets are.

### How did Jain mathematics think about infinity?

Texts of the Jain tradition sorted numbers into **enumerable**, **innumerable** and **infinite**, and further divided infinities into kinds, centuries before Europe treated infinity mathematically. Their reasons were philosophical and cosmological, but the idea of different infinities is striking.

**Did you know?** Cantor's ideas were bitterly opposed by some contemporaries, but in **1926** Hilbert declared: "No one shall expel us from the paradise that Cantor has created."

**Sources:** [Set theory (Wikipedia)](https://en.wikipedia.org/wiki/Set_theory) · [Georg Cantor (Wikipedia)](https://en.wikipedia.org/wiki/Georg_Cantor) · [Cantor's diagonal argument (Wikipedia)](https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument) · [Hilbert's paradox of the Grand Hotel (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert%27s_paradox_of_the_Grand_Hotel) · [Jaina mathematics (MacTutor, St Andrews)](https://mathshistory.st-andrews.ac.uk/HistTopics/Jaina_mathematics/)

**Next:** Cantor's free use of sets soon led to contradictions. How did a paradox about a barber force mathematicians to write careful rules for sets?

?? What did Cantor prove about the real numbers in 1874? || They are finite || *They cannot be listed one by one (they are uncountable) || They equal the whole numbers in size || His later diagonal argument made this famous.

## How did paradoxes lead to axioms for sets?

**Short answer:** In **1901 Bertrand Russell** found a paradox: the set of all sets that do not contain themselves both must and must not contain itself. To escape such traps, **Ernst Zermelo** proposed **axioms** for sets in **1908**, improved by **Abraham Fraenkel** and others in the **1920s**. The result, **ZFC** (Zermelo–Fraenkel with the **axiom of choice**), is today the standard foundation in which almost all mathematics can be written.

### What do the ZFC axioms say?

- **Extensionality**: two sets are equal if they have the same elements.
- **Infinity**: there is an infinite set, such as the set of whole numbers.
- **Choice**: from any collection of non-empty sets, one element can be chosen from each.

### What is the barber paradox?

A town's barber shaves exactly those who do not shave themselves. Does he shave himself? If yes, he should not; if no, he should. Russell used this story to explain his paradox: some collections cannot be sets without causing contradictions.

### Why was the axiom of choice controversial?

Zermelo used it in **1904** to prove that every set can be well ordered. It seems obvious for finite collections, but for infinite ones it gives strange results, such as the **Banach–Tarski paradox** (**1924**), where a ball is cut into pieces and reassembled into two balls of the same size.

**Did you know?** In ZFC everything, even the number 3, can be built from the **empty set**: 0 is {}, 1 is {0}, 2 is {0, 1} and 3 is {0, 1, 2}.

**Sources:** [Russell's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Russell%27s_paradox) · [Zermelo–Fraenkel set theory (Wikipedia)](https://en.wikipedia.org/wiki/Zermelo%E2%80%93Fraenkel_set_theory) · [Axiom of choice (Wikipedia)](https://en.wikipedia.org/wiki/Axiom_of_choice) · [Barber paradox (Wikipedia)](https://en.wikipedia.org/wiki/Barber_paradox) · [Banach–Tarski paradox (Wikipedia)](https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox)

**Next:** Even with careful axioms, some questions remain open. Is there an infinity between the whole numbers and the real numbers, and why can that question never be answered from ZFC?

?? Which axiom of set theory leads to the Banach–Tarski paradox? || Extensionality || *The axiom of choice || The axiom of infinity || Zermelo used it in 1904.

## What questions can set theory never settle?

**Short answer:** In **1878** Cantor proposed the **continuum hypothesis**: no set is larger than the whole numbers but smaller than the real numbers. Hilbert put it first on his famous list of problems in **1900**. In **1940 Kurt Gödel** showed it cannot be disproved from ZFC, and in **1963 Paul Cohen** invented **forcing** to show it cannot be proved either, winning a **Fields Medal** in **1966**. It is **independent** of the standard axioms.

### What do set theorists study now?

- **Independence**: which statements ZFC can neither prove nor disprove.
- **Forcing**: a method for building new models of set theory where chosen statements are true or false.
- **Large cardinals**: enormous infinities whose existence would settle many open questions.

### How does forcing work?

Starting from a model of set theory, Cohen showed how to carefully add new sets, like adding new numbers to a number system, so that the axioms stay true but the continuum hypothesis becomes false. Forcing is now a standard tool used thousands of times.

### Will the continuum hypothesis ever be decided?

Some set theorists, such as **Hugh Woodin**, search for new natural axioms that would decide it; others think there may be many equally valid "universes" of sets. The debate touches philosophy as much as mathematics.

**Did you know?** Paul Cohen trained as an analyst, not a logician, and his Fields Medal is often described as the only one ever awarded for work in mathematical logic.

**Sources:** [Continuum hypothesis (Wikipedia)](https://en.wikipedia.org/wiki/Continuum_hypothesis) · [Forcing (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Forcing_(mathematics)) · [Paul Cohen (Wikipedia)](https://en.wikipedia.org/wiki/Paul_Cohen) · [Large cardinal (Wikipedia)](https://en.wikipedia.org/wiki/Large_cardinal) · [Independence (mathematical logic) (Wikipedia)](https://en.wikipedia.org/wiki/Independence_(mathematical_logic))

**Next:** Russell had another escape from the paradox: give every object a type. How did type theory grow into the foundation of programming languages and proof assistants?

?? Who invented forcing in 1963 to show the continuum hypothesis cannot be proved? || Kurt Gödel || *Paul Cohen || Georg Cantor || He won a Fields Medal in 1966.
