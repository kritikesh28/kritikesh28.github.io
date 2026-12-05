# FMS.06.01 Computability and recursion theory: what can a computer never do?
> Every app, game and AI model runs on algorithms, step-by-step recipes for calculation. But are there problems that no algorithm could ever solve, however fast the computer and however long it runs? In 1936, before electronic computers existed, a 24-year-old named Alan Turing proved that there are. Computability theory studies exactly where the limits of calculation lie. How can anyone prove that something is impossible for every computer, forever?

## What is an algorithm, and who defined computation?

**Short answer:** The word **algorithm** comes from the name of **Muhammad ibn Musa al-Khwarizmi**, the Baghdad scholar whose book on calculation with Hindu numerals (around **825 CE**) spread these methods to Europe. In **1928 David Hilbert** asked whether a mechanical method could decide the truth of any mathematical statement, the **Entscheidungsproblem**. In **1936 Alonzo Church** and **Alan Turing** independently answered no, after giving precise definitions of what "computable" means.

### What are the basic ideas?

- An **algorithm** is a finite list of exact instructions that can be followed mechanically.
- A **Turing machine** is an imaginary device that reads and writes symbols on an endless tape, following simple rules; it can do anything a modern computer can.
- The **halting problem** asks whether a given program will ever finish running on a given input.

### What did Turing's 1936 paper show?

In *On Computable Numbers*, Turing described his machines, showed that one **universal machine** could imitate any other (the idea behind every stored-program computer), and proved that no machine can solve the halting problem for all programs.

### Why can't the halting problem be solved?

Suppose a program H could always predict halting. Build a new program that asks H about itself and then does the opposite of what H predicts. Whatever H says about this program is wrong, so H cannot exist. This self-reference trick is called a **diagonal argument**.

**Did you know?** Turing was only **24** when he wrote *On Computable Numbers*, and his "universal machine" was imagined about a decade before the first stored-program electronic computers ran.

**Sources:** [Computability theory (Wikipedia)](https://en.wikipedia.org/wiki/Computability_theory) · [Algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Algorithm) · [Entscheidungsproblem (Wikipedia)](https://en.wikipedia.org/wiki/Entscheidungsproblem) · [Turing machine (Wikipedia)](https://en.wikipedia.org/wiki/Turing_machine) · [Halting problem (Wikipedia)](https://en.wikipedia.org/wiki/Halting_problem)

**Next:** Turing machines were not the only definition of computation. Why do all reasonable definitions agree, and which famous problem of Hilbert turned out to be unsolvable?

?? What did Turing prove no machine can do, in 1936? || Add large numbers || *Solve the halting problem for all programs || Play chess || He used a self-reference (diagonal) argument.

## What is recursion theory?

**Short answer:** In the **1930s Kurt Gödel**, **Stephen Kleene** and others defined **recursive functions**, built up from simple functions by repeating steps. Church's **lambda calculus**, Turing machines and recursive functions all turned out to compute exactly the same things, which led to the **Church–Turing thesis**: anything that can be computed by a mechanical method can be computed by a Turing machine. Recursion theory then classified unsolvable problems by **how unsolvable** they are.

### Which models of computation were proposed?

- **Recursive functions** (Gödel, Kleene): functions built from zero, adding one and repetition.
- **Lambda calculus** (Church): computation as the substitution of functions into functions.
- **Turing machines** and later **register machines**, all proved equivalent.

### What happened to Hilbert's tenth problem?

In **1900** Hilbert asked for a method to decide whether any whole-number equation (a **Diophantine equation**) has a solution. Building on work by **Martin Davis**, **Hilary Putnam** and **Julia Robinson**, **Yuri Matiyasevich** proved in **1970** that no such algorithm can exist.

### Are some problems "more unsolvable" than others?

Yes. In **1944 Emil Post** asked whether there are unsolvable problems strictly easier than the halting problem. **Richard Friedberg** and **Albert Muchnik** independently showed in **1956–57** that there are, revealing a rich structure of **degrees of unsolvability**.

**Did you know?** The **busy beaver** numbers grow faster than anything computable. In **2024** an online collaboration of mostly amateur researchers proved, with computer-checked proofs, that the fifth busy beaver number is **47,176,870**.

**Sources:** [Church–Turing thesis (Wikipedia)](https://en.wikipedia.org/wiki/Church%E2%80%93Turing_thesis) · [Lambda calculus (Wikipedia)](https://en.wikipedia.org/wiki/Lambda_calculus) · [Hilbert's tenth problem (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert%27s_tenth_problem) · [Turing degree (Wikipedia)](https://en.wikipedia.org/wiki/Turing_degree) · [Busy beaver (Wikipedia)](https://en.wikipedia.org/wiki/Busy_beaver)

**Next:** These limits are not just theory. What do they mean for programming languages, antivirus software and the computers we use every day?

?? Who proved in 1970 that Hilbert's tenth problem has no algorithmic solution? || Alan Turing || *Yuri Matiyasevich || Emil Post || He built on work by Davis, Putnam and Robinson.

## Why does computability matter today?

**Short answer:** Computability theory explains what software can and cannot guarantee. **Rice's theorem** (**1951**) shows that no program can decide every interesting property of other programs, so perfect bug-checkers and perfect virus detectors are impossible. Church's lambda calculus inspired **Lisp** (**1958**) and modern **functional programming**. Computability also led to **complexity theory**, which asks not just whether a problem is solvable but how fast.

### Where does computability shape computing?

- **Programming languages**: features such as functions-as-values come straight from lambda calculus.
- **Software safety**: tools check limited properties, because checking everything is provably impossible.
- **Complexity theory**: the P versus NP problem grew out of asking how efficiently problems can be solved.

### What does Rice's theorem mean in practice?

No tool can examine every possible program and always decide correctly whether it is malicious, will crash, or matches its specification. Real tools therefore make approximations, sometimes missing a problem or raising a false alarm.

### How did Turing's work become the computer?

**John von Neumann** and others built stored-program computers in the **late 1940s** on the same universal idea Turing described. Today the highest honour in computer science, the **Turing Award**, given since **1966**, carries his name.

**Did you know?** Since **June 2021**, Alan Turing's portrait has appeared on the Bank of England's **£50** note, alongside a table and formula from his 1936 paper.

**Sources:** [Rice's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Rice%27s_theorem) · [Lisp (programming language) (Wikipedia)](https://en.wikipedia.org/wiki/Lisp_(programming_language)) · [Functional programming (Wikipedia)](https://en.wikipedia.org/wiki/Functional_programming) · [Computational complexity theory (Wikipedia)](https://en.wikipedia.org/wiki/Computational_complexity_theory) · [Turing Award (Wikipedia)](https://en.wikipedia.org/wiki/Turing_Award)

**Next:** Turing's work answered a question about mathematical proof. What exactly is a formal proof, and how did Gödel show that some truths can never be proved?

?? What does Rice's theorem (1951) show is impossible? || Writing any program || *A program that decides every interesting property of all programs || Building a computer || So perfect virus detectors cannot exist.
