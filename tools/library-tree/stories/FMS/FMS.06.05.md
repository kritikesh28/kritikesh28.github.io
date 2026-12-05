# FMS.06.05 Type theory: where proofs and programs meet
> You cannot add a number to a colour, or eat a Tuesday. Type theory turns this common sense into mathematics: every object has a type, and operations only work on the right types. Bertrand Russell invented types to escape a paradox, and today they sit inside almost every programming language, catching mistakes before a program runs. Even more surprisingly, type theory showed that proofs and computer programs are, in a precise sense, the same thing. How can a proof be a program?

## Why were types invented?

**Short answer:** To avoid his own paradox about sets that contain themselves, **Bertrand Russell** proposed a **theory of types** in **1908**: objects come in levels, and a collection can only contain things from a lower level. It became the logical basis of *Principia Mathematica* (**1910–13**). In **1940 Alonzo Church** combined types with his lambda calculus in a cleaner **simple type theory**, which still underlies several proof assistants.

### What is a type?

- A **type** is a kind of object: a whole number, a true-or-false value, a list of words.
- A **function** has a type too, such as "takes a number and gives a number".
- Type rules forbid nonsense like asking whether a set contains itself or adding a number to a word.

### Why did Russell need levels?

Russell's paradox arises when a set is allowed to talk about all sets, including itself. With types, sets of level 1 contain only individuals, sets of level 2 contain only level-1 sets, and so on, so self-reference is blocked.

### What did Church add?

Church's simple type theory attached a type to every lambda-calculus expression. Typed expressions always finish computing, and logic could be expressed inside the same system, making it a compact foundation for mathematics.

**Did you know?** In **1999** NASA lost its **Mars Climate Orbiter** because one team's software gave thrust in pound-force seconds while another expected newton-seconds, the kind of mismatch that type systems with units can catch.

**Sources:** [Type theory (Wikipedia)](https://en.wikipedia.org/wiki/Type_theory) · [History of type theory (Wikipedia)](https://en.wikipedia.org/wiki/History_of_type_theory) · [Simply typed lambda calculus (Wikipedia)](https://en.wikipedia.org/wiki/Simply_typed_lambda_calculus) · [Principia Mathematica (Wikipedia)](https://en.wikipedia.org/wiki/Principia_Mathematica) · [Mars Climate Orbiter (Wikipedia)](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)

**Next:** Logicians then noticed something astonishing: the rules for types look exactly like the rules for proofs. What is the Curry–Howard correspondence?

?? Who proposed a theory of types in 1908 to avoid a paradox? || Alonzo Church || *Bertrand Russell || Kurt Gödel || It became the basis of Principia Mathematica.

## How are proofs and programs the same?

**Short answer:** **Haskell Curry** (**1934**, **1958**) and **William Howard** (**1969**, published **1980**) observed the **Curry–Howard correspondence**: a statement is like a type, and a proof of it is like a program of that type. In the **1970s Per Martin-Löf** built **intuitionistic type theory**, where mathematics and programming share one language. In **1988 Thierry Coquand** and **Gérard Huet** created the **Calculus of Constructions**, the basis of the Coq proof assistant.

### What does Curry–Howard say?

- A **proposition** corresponds to a **type**.
- A **proof** corresponds to a **program** with that type.
- Checking a proof is the same as **type-checking** a program.

### What does this mean in practice?

A proof of "if A then B" is a function that turns any evidence for A into evidence for B. So a computer can check a proof simply by checking that the program has the right type, and some proofs can even be run as programs.

### What did Martin-Löf contribute?

The Swedish logician introduced **dependent types**, types that can depend on values, such as "lists of exactly 5 numbers". This lets types express precise mathematical statements, and it is the foundation of modern proof assistants such as **Agda**, **Coq/Rocq** and **Lean**.

**Did you know?** The programming language **Haskell** (**1990**) is named after Haskell Curry, and its family of languages carries the correspondence into everyday code.

**Sources:** [Curry–Howard correspondence (Wikipedia)](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence) · [Intuitionistic type theory (Wikipedia)](https://en.wikipedia.org/wiki/Intuitionistic_type_theory) · [Dependent type (Wikipedia)](https://en.wikipedia.org/wiki/Dependent_type) · [Calculus of constructions (Wikipedia)](https://en.wikipedia.org/wiki/Calculus_of_constructions) · [Haskell (Wikipedia)](https://en.wikipedia.org/wiki/Haskell)

**Next:** A Fields medallist, worried about errors in his own published work, set out to rebuild mathematics on type theory. What is homotopy type theory, and why do programmers love types?

?? In the Curry–Howard correspondence, what does a proof correspond to? || A number || *A program || A set || A proposition corresponds to a type.

## Where is type theory going?

**Short answer:** Around **2006–2013** Fields medallist **Vladimir Voevodsky** developed **univalent foundations**, connecting type theory with the geometry of shapes (homotopy theory). This led to **homotopy type theory** and a collaborative book in **2013**. Meanwhile, typed programming languages such as **TypeScript** (**2012**) and **Rust** (**2015**) use type systems to prevent whole classes of bugs, and the **Lean** proof assistant, built on dependent type theory, is used to check frontier mathematics.

### Where do types help today?

- **Programming**: type checkers catch errors such as passing text where a number is expected.
- **Memory safety**: Rust's types prevent many bugs that cause security holes.
- **Proof assistants**: Lean, Coq/Rocq and Agda check mathematics written as typed programs.

### Why did Voevodsky turn to type theory?

Voevodsky, who won a **Fields Medal** in **2002**, found a mistake in one of his own published papers years after it appeared. Worried that complex mathematics was becoming impossible to check by hand, he spent his last years building foundations designed for computer verification.

### What is homotopy type theory?

It treats types as **shapes** and proofs of equality as **paths** between points. This gives a new foundation for mathematics, different from set theory, in which equivalent structures can be treated as equal.

**Did you know?** The **Homotopy Type Theory** book was written in **2013** by about two dozen mathematicians working together online during a special year at the Institute for Advanced Study, and it is free to download.

**Sources:** [Homotopy type theory (Wikipedia)](https://en.wikipedia.org/wiki/Homotopy_type_theory) · [Univalent foundations (Wikipedia)](https://en.wikipedia.org/wiki/Univalent_foundations) · [Vladimir Voevodsky (Wikipedia)](https://en.wikipedia.org/wiki/Vladimir_Voevodsky) · [Type system (Wikipedia)](https://en.wikipedia.org/wiki/Type_system) · [Rust (programming language) (Wikipedia)](https://en.wikipedia.org/wiki/Rust_(programming_language))

**Next:** From pure logic we turn to decisions in the real world. How does decision analysis help people choose wisely when the future is uncertain?

?? Which Fields medallist developed univalent foundations? || Paul Cohen || *Vladimir Voevodsky || Per Martin-Löf || He won the Fields Medal in 2002.
