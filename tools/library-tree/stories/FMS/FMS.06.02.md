# FMS.06.02 Formal proof and proof theory: making reasoning exact
> A mathematical proof is supposed to leave no room for doubt. But what exactly counts as a proof? Can every true statement be proved? Can a computer check a proof that no human can read in a lifetime? Proof theory turns reasoning itself into a mathematical object, with symbols, axioms and rules. It produced one of the most famous results of the 20th century, Gödel's incompleteness theorems, and now powers software that checks mathematics and computer chips. How can logic examine itself?

## Where did the study of reasoning begin?

**Short answer:** Around **350 BCE Aristotle** analysed **syllogisms**, patterns of valid argument such as "All humans are mortal; Socrates is a human; so Socrates is mortal". In India, the **Nyaya** school, from the *Nyaya Sutras* of **Gautama** (roughly the early centuries BCE–CE), developed a five-step model of inference. In **1854 George Boole** turned logic into algebra, and in **1879 Gottlob Frege** published the *Begriffsschrift*, the first fully formal language for logic with quantifiers such as "for all" and "there exists".

### What is a formal proof?

- **Axioms**: starting statements accepted without proof.
- **Rules of inference**: exact rules for deriving new statements, such as "from A, and if A then B, conclude B".
- A **formal proof** is a finite list of statements, each an axiom or following from earlier ones by a rule.

### How did the Nyaya school reason?

Its five-membered argument states the claim, the reason, an example with a general rule, the application to the case, and the conclusion: "The hill has fire; because it has smoke; wherever there is smoke there is fire, as in a kitchen; the hill has smoke; therefore the hill has fire."

### What did Frege achieve?

Frege created a symbolic language in which every step of reasoning could be written down and checked, without relying on intuition. He then tried to build all of arithmetic from logic alone.

**Did you know?** In **1902**, as the second volume of Frege's great work was going to press, **Bertrand Russell** wrote to him describing a paradox that broke his system. Frege added an appendix admitting that the foundation had collapsed.

**Sources:** [Proof theory (Wikipedia)](https://en.wikipedia.org/wiki/Proof_theory) · [Syllogism (Wikipedia)](https://en.wikipedia.org/wiki/Syllogism) · [Nyaya (Wikipedia)](https://en.wikipedia.org/wiki/Nyaya) · [Begriffsschrift (Wikipedia)](https://en.wikipedia.org/wiki/Begriffsschrift) · [Russell's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Russell%27s_paradox)

**Next:** After Russell's paradox, mathematicians wanted to prove once and for all that mathematics is safe from contradictions. Why did a 25-year-old from Vienna show that this dream cannot fully succeed?

?? Who published the Begriffsschrift, the first fully formal logic, in 1879? || George Boole || *Gottlob Frege || Bertrand Russell || It introduced quantifiers like "for all".

## What did Hilbert and Gödel discover about proof?

**Short answer:** In the **1920s David Hilbert** proposed a programme: write all mathematics in a formal system and prove, by simple finite reasoning, that it can never produce a contradiction. In **1931** the 25-year-old **Kurt Gödel** published his **incompleteness theorems**, showing that this cannot be done in full. In **1936 Gerhard Gentzen** nevertheless proved arithmetic consistent using a carefully limited extra principle, founding modern proof theory.

### What do Gödel's theorems say?

- **First theorem**: any consistent formal system strong enough for basic arithmetic contains true statements it cannot prove.
- **Second theorem**: such a system cannot prove its own consistency.
- The proof works by building a statement that, in effect, says "I am not provable".

### What did Hilbert hope for?

Hilbert famously declared "We must know, we will know" in **1930**. He wanted mathematics to be complete, consistent and decidable. Gödel showed it cannot be complete, and Church and Turing showed it is not decidable.

### What did Gentzen contribute?

Gentzen invented **natural deduction** and the **sequent calculus** (**1934–35**), clear ways of writing proofs that are still taught. His consistency proof showed exactly which extra principle, a form of induction beyond ordinary counting, is needed.

**Did you know?** In Whitehead and Russell's *Principia Mathematica* (**1910–13**), the proof that **1 + 1 = 2** is completed only in the second volume, with the dry remark that the proposition "is occasionally useful".

**Sources:** [Hilbert's program (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert%27s_program) · [Gödel's incompleteness theorems (Wikipedia)](https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems) · [Gerhard Gentzen (Wikipedia)](https://en.wikipedia.org/wiki/Gerhard_Gentzen) · [Natural deduction (Wikipedia)](https://en.wikipedia.org/wiki/Natural_deduction) · [Principia Mathematica (Wikipedia)](https://en.wikipedia.org/wiki/Principia_Mathematica)

**Next:** Formal proofs are too long for people to write by hand. How are computers now checking deep theorems and even helping to find proofs?

?? What does Gödel's first incompleteness theorem (1931) say? || Every true statement can be proved || *Some true statements cannot be proved in a consistent system for arithmetic || Mathematics contains contradictions || He was 25 when he published it.

## How do computers check proofs today?

**Short answer:** In **1967 Nicolaas de Bruijn** created **Automath**, an early computer language for checking proofs. Modern **proof assistants** such as **Coq** (now **Rocq**), **Isabelle** and **Lean** have verified the four colour theorem (**2005**), the Kepler conjecture (**2014**) and new research mathematics. Since **2024**, AI systems that combine language models with proof assistants have reached medal-level scores on International Mathematical Olympiad problems.

### Which tools check proofs?

- **Coq/Rocq** (from **1989**), used to verify the four colour theorem and a C compiler.
- **Isabelle**, used for the Flyspeck proof of the Kepler conjecture and for operating-system checks.
- **Lean** (from **2013**), with a large shared library of formal mathematics called **mathlib**.

### How is AI changing proofs?

In **2024** Google DeepMind's AlphaProof and AlphaGeometry 2 together solved four of six Olympiad problems at silver-medal level, with AlphaProof's proofs checked by Lean. In **2025** AI systems were reported to reach gold-medal level. Researchers hope such tools will help mathematicians check long arguments and explore new ideas.

### Why verify software and chips?

A bug in a chip or in flight software can be extremely costly. Proof assistants have verified the **seL4** operating-system kernel (**2009**) and the **CompCert** compiler, proving that they behave exactly as specified.

**Did you know?** In **2020** Fields medallist **Peter Scholze** challenged the Lean community to check a difficult theorem of his; a key part was verified within about **six months**, strengthening his own confidence in the proof.

**Sources:** [Proof assistant (Wikipedia)](https://en.wikipedia.org/wiki/Proof_assistant) · [Automath (Wikipedia)](https://en.wikipedia.org/wiki/Automath) · [Lean (proof assistant) (Wikipedia)](https://en.wikipedia.org/wiki/Lean_(proof_assistant)) · [AI solves IMO problems at silver-medal level (Google DeepMind, 2024)](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/) · [L4 microkernel family (Wikipedia)](https://en.wikipedia.org/wiki/L4_microkernel_family)

**Next:** Proof theory looks at the rules; model theory looks at the worlds where statements are true. How does model theory connect truth, infinity and even databases?

?? Which proof assistant hosts the shared library called mathlib? || Coq || *Lean || Automath || Lean was started in 2013.
