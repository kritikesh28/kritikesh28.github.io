# FMS.06.03 Model theory: the worlds where statements come true
> The sentence "every number has a next number" is true for the whole numbers but false for a clock face with twelve hours. Model theory studies this relationship between statements in a formal language and the mathematical worlds, called models, in which they are true. It began with puzzles about infinity, gave a rigorous meaning to Leibniz's infinitely small numbers, and is now used to solve problems in number theory and to design databases. What can a list of sentences tell us about every world that obeys it?

## What is model theory?

**Short answer:** Model theory studies **structures**, such as number systems, groups or graphs, and which sentences of logic are true in them. In **1915 Leopold Löwenheim** and in **1920 Thoralf Skolem** proved that theories describing infinite structures also have countable models. In **1929–30 Kurt Gödel** proved the **completeness theorem**: a statement follows logically from some axioms exactly when it is true in every model of them. In **1933 Alfred Tarski** gave the first precise mathematical definition of **truth** in a structure.

### What are the basic ideas?

- A formal **language** has symbols for objects, operations and relations, such as 0, + and <.
- A **structure** or **model** gives these symbols a meaning, for example the whole numbers with ordinary addition.
- A sentence is **satisfied** in a model if it is true there; a **theory** is a set of sentences.

### What does the completeness theorem say?

It links proof and truth. If a statement is true in every model of a set of axioms, then there is a formal proof of it from those axioms. So for first-order logic, "provable" and "true in all models" mean the same thing.

### What is Skolem's paradox?

Set theory proves that there are uncountably many real numbers. Yet by the Löwenheim–Skolem theorem, set theory itself has a countable model. The puzzle disappears once we see that "uncountable" means something slightly different inside and outside a model.

**Did you know?** Alfred Tarski, born in Warsaw, sailed to the USA for a conference in **August 1939**, just weeks before Germany invaded Poland. He could not return and built a famous school of logic at Berkeley.

**Sources:** [Model theory (Wikipedia)](https://en.wikipedia.org/wiki/Model_theory) · [Löwenheim–Skolem theorem (Wikipedia)](https://en.wikipedia.org/wiki/L%C3%B6wenheim%E2%80%93Skolem_theorem) · [Gödel's completeness theorem (Wikipedia)](https://en.wikipedia.org/wiki/G%C3%B6del%27s_completeness_theorem) · [Tarski's undefinability theorem (Wikipedia)](https://en.wikipedia.org/wiki/Tarski%27s_undefinability_theorem) · [Skolem's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Skolem%27s_paradox)

**Next:** If axioms can have unexpected models, could there be a number system with infinitely small numbers, just as Leibniz imagined? How did model theory build one?

?? What did Gödel's completeness theorem (1929–30) link? || Numbers and shapes || *Provability and truth in all models || Sets and functions || In first-order logic the two match exactly.

## What surprising models exist?

**Short answer:** The **compactness theorem** says that if every finite part of a theory has a model, the whole theory has one. Using it, **Abraham Robinson** in the **1960s** built **non-standard analysis**, a rigorous number system containing infinitely small and infinitely large numbers. In **1965 Michael Morley** proved a deep result about theories with exactly one model of each size, and from the **1970s Saharon Shelah** built a vast **classification theory** of all such theories.

### What are the key tools?

- **Compactness**: infinite sets of conditions can be satisfied if every finite part can.
- **Non-standard models**: unexpected models that obey the same sentences as familiar ones.
- **Categoricity**: when a theory has essentially only one model of a given size.

### How did Robinson bring back infinitesimals?

Leibniz and Newton reasoned with "infinitely small" quantities, but these were banished in the 1800s for lack of rigour. Robinson used compactness to construct the **hyperreal numbers**, where infinitesimals exist and calculus works with them exactly as Leibniz hoped.

### Who is Saharon Shelah?

The Israeli logician **Saharon Shelah** asked which theories can be fully classified and which are hopelessly complicated, and answered with a theory of "dividing lines". His results opened new links between logic, algebra and combinatorics.

**Did you know?** Saharon Shelah has written well over **1,000** research papers, making him one of the most prolific mathematicians in history.

**Sources:** [Compactness theorem (Wikipedia)](https://en.wikipedia.org/wiki/Compactness_theorem) · [Nonstandard analysis (Wikipedia)](https://en.wikipedia.org/wiki/Nonstandard_analysis) · [Abraham Robinson (Wikipedia)](https://en.wikipedia.org/wiki/Abraham_Robinson) · [Morley's categoricity theorem (Wikipedia)](https://en.wikipedia.org/wiki/Morley%27s_categoricity_theorem) · [Saharon Shelah (Wikipedia)](https://en.wikipedia.org/wiki/Saharon_Shelah)

**Next:** Model theory looked like logic for logicians. How did it start solving major problems in geometry and number theory, and why is it hiding inside every database?

?? Who built non-standard analysis with infinitely small numbers in the 1960s? || Kurt Gödel || *Abraham Robinson || Saharon Shelah || He used the compactness theorem.

## How is model theory used today?

**Short answer:** Model theory now solves problems in algebra, geometry and number theory. In **1996 Ehud Hrushovski** used it to prove a major conjecture in algebraic geometry. Methods of **o-minimality** led **Jonathan Pila**, **Ananth Shankar** and **Jacob Tsimerman** to announce a proof of the **André–Oort conjecture** in **2021**. In computing, **Edgar Codd's** relational model of databases (**1970**) rests on first-order logic, and every SQL query is a logical formula evaluated in a finite model.

### Where does model theory help?

- **Number theory and geometry**: counting special points on curves and spaces.
- **Databases**: queries are logical formulas, and tables are finite structures.
- **Computer verification**: tools search for models that break a design or confirm none exists.

### What is o-minimality?

It describes "tame" structures, where definable sets behave like finite unions of intervals and never wiggle infinitely. **Jonathan Pila** and **Alex Wilkie** proved in **2006** that such sets contain few rational points, a counting result that unlocked old conjectures.

### How does logic power databases?

Codd proposed storing data as tables (relations) and asking questions in a language based on logic. His idea became **SQL**, used in banking, railway reservations and almost every website. **Finite model theory** studies what such queries can and cannot express.

**Did you know?** Edgar Codd received the **1981 Turing Award** for the relational model, which still underlies most of the world's databases.

**Sources:** [Ehud Hrushovski (Wikipedia)](https://en.wikipedia.org/wiki/Ehud_Hrushovski) · [O-minimal theory (Wikipedia)](https://en.wikipedia.org/wiki/O-minimal_theory) · [André–Oort conjecture (Wikipedia)](https://en.wikipedia.org/wiki/Andr%C3%A9%E2%80%93Oort_conjecture) · [Relational model (Wikipedia)](https://en.wikipedia.org/wiki/Relational_model) · [Finite model theory (Wikipedia)](https://en.wikipedia.org/wiki/Finite_model_theory)

**Next:** All these models are built from sets. What are sets, how many sizes of infinity are there, and why can some questions about them never be settled?

?? Which kind of computing system rests on Codd's 1970 relational model? || Search engines || *Databases and SQL || Mobile networks || Every SQL query is a logical formula.
