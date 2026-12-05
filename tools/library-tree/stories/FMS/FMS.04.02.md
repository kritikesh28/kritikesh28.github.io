# FMS.04.02 Combinatorics: the art of counting arrangements
> In how many ways can a cricket team pick its batting order? How many passwords of eight characters exist? Can a tournament be scheduled so that every pair of teams meets exactly once? Combinatorics is the mathematics of counting, arranging and choosing. Indian poets and physicians were among its first experts, and today it underpins computer science, genetics and data networks. How do mathematicians count things that are far too many to list?

## Where did combinatorics begin?

**Short answer:** Some of the oldest counting problems come from India. The physician's text **Sushruta Samhita** lists **63** combinations of six tastes. **Pingala's** *Chandaḥśāstra*, a work on Sanskrit metre from around the last centuries BCE, counted patterns of short and long syllables, and his commentator **Halayudha** (**10th century**) described the triangle of numbers now called **Pascal's triangle**. **Bhaskara II** gave rules for permutations and combinations in *Lilavati* (**1150**). In Europe, **Blaise Pascal** (**1654**) and **Gottfried Leibniz** (**1666**) developed the subject further.

### What are the basic counting tools?

- **Permutations** count ordered arrangements: 3 people can stand in a row in 3 × 2 × 1 = 6 ways.
- **Combinations** count choices where order does not matter, such as picking 11 players from a squad of 15.
- The **pigeonhole principle**: if 13 people are in a room, at least two share a birth month.

### What did Indian poets discover?

Counting the rhythms of verses led scholars like **Virahanka** (around the 7th century) and **Hemachandra** (around **1150**) to the sequence 1, 2, 3, 5, 8, 13, …, where each number is the sum of the two before. Europe knows it as the **Fibonacci sequence**, from Fibonacci's book of **1202**.

### Why is it called Pascal's triangle?

Pascal wrote a famous treatise on it in **1654** and used it for probability with **Pierre de Fermat**. But the triangle was known much earlier in India (as **Meru Prastara**), Persia and China, where **Yang Hui** drew it in **1261**.

**Did you know?** Sushruta's **63** tastes are exactly 2⁶ − 1: every way of choosing at least one of six tastes, an early example of counting subsets.

**Sources:** [Combinatorics (Wikipedia)](https://en.wikipedia.org/wiki/Combinatorics) · [Pingala (Wikipedia)](https://en.wikipedia.org/wiki/Pingala) · [Pascal's triangle (Wikipedia)](https://en.wikipedia.org/wiki/Pascal%27s_triangle) · [Fibonacci sequence (Wikipedia)](https://en.wikipedia.org/wiki/Fibonacci_sequence) · [Lilavati (Wikipedia)](https://en.wikipedia.org/wiki/Lilavati)

**Next:** Counting soon met numbers too large to imagine. How did Ramanujan count partitions, and why must every large party contain a hidden pattern?

?? How many taste combinations does the Sushruta Samhita list? || 36 || *63 || 64 || It is 2⁶ − 1, from six basic tastes.

## How did combinatorics grow in the 20th century?

**Short answer:** In **1918 Srinivasa Ramanujan** and **G. H. Hardy** found an astonishingly accurate formula for **partitions**, the number of ways to write a number as a sum. In **1930 Frank Ramsey** proved that complete disorder is impossible: big enough systems always contain order. The Hungarian mathematician **Paul Erdős** introduced the **probabilistic method** in **1947** and wrote about **1,500** papers with hundreds of co-authors.

### Which big ideas shaped modern combinatorics?

- **Generating functions**: turning counting problems into algebra with infinite series.
- **Ramsey theory**: finding guaranteed patterns in large structures.
- The **probabilistic method**: proving something exists by showing a random choice works with positive chance.

### What are partitions?

The number 4 can be written as 4, 3+1, 2+2, 2+1+1 and 1+1+1+1, so it has **5** partitions. The numbers grow explosively: **200** has nearly **four trillion** partitions. Ramanujan also discovered surprising patterns, for example that the partition count of 5n + 4 is always divisible by 5.

### What is the party problem?

Among any **six** people, there are always three who all know each other or three who are all strangers. This is the smallest case of **Ramsey's theorem**. For larger versions the answers are still unknown: nobody knows the exact number for groups of five.

**Did you know?** A **Rubik's Cube** has about **43 quintillion** positions, yet in **2010** a team using Google's computers proved every one can be solved in **20 moves** or fewer.

**Sources:** [Partition function (Wikipedia)](https://en.wikipedia.org/wiki/Partition_function_(number_theory)) · [Ramsey's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Ramsey%27s_theorem) · [Paul Erdős (Wikipedia)](https://en.wikipedia.org/wiki/Paul_Erd%C5%91s) · [Probabilistic method (Wikipedia)](https://en.wikipedia.org/wiki/Probabilistic_method) · [Optimal solutions for the Rubik's Cube (Wikipedia)](https://en.wikipedia.org/wiki/Optimal_solutions_for_the_Rubik%27s_Cube)

**Next:** Combinatorics now designs experiments, schedules and networks. How did three mathematicians, two of them Indian, overturn a 177-year-old guess by Euler?

?? Among how many people must there be three mutual friends or three mutual strangers? || Four || *Six || Ten || It is the simplest case of Ramsey's theorem.

## Where is combinatorics used today?

**Short answer:** Combinatorics designs **experiments**, **tournament schedules**, **computer algorithms**, **error-correcting codes** and **communication networks**. In **1959** **R. C. Bose**, **S. S. Shrikhande** and **E. T. Parker** disproved a conjecture **Leonhard Euler** had made in **1782** about arranging officers in squares. Combinatorics has gained great prestige: **Timothy Gowers** (**1998**) and **June Huh** (**2022**) won **Fields Medals** largely for combinatorial work.

### Where does combinatorics help in practice?

- **Design of experiments**: testing fertilisers or medicines fairly across fields and patients.
- **Scheduling**: round-robin fixtures, exam timetables and airline crews.
- **Computing and biology**: counting algorithm steps and assembling DNA from fragments.

### Who were "Euler's spoilers"?

Euler guessed that certain **Latin squares**, grids where each symbol appears once per row and column, could not be paired for sizes 6, 10, 14 and so on. **Bose** and **Shrikhande**, both trained in India, with **Parker**, built such a pair of size **10** in **1959**. The *New York Times* reported it on its front page, and they became known as **Euler's spoilers**.

### What is still unsolved?

Exact Ramsey numbers for small groups, the best ways to pack spheres in many dimensions, and many counting problems in computer science remain open, keeping combinatorics one of the most active areas of research.

**Did you know?** In **2012** **Gary McGuire** and colleagues used about **7 million** computer hours to prove that a Sudoku puzzle with a unique answer needs at least **17** clues.

**Sources:** [Mutually orthogonal Latin squares (Wikipedia)](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares) · [Raj Chandra Bose (Wikipedia)](https://en.wikipedia.org/wiki/Raj_Chandra_Bose) · [Sharadchandra Shankar Shrikhande (Wikipedia)](https://en.wikipedia.org/wiki/Sharadchandra_Shankar_Shrikhande) · [June Huh (Wikipedia)](https://en.wikipedia.org/wiki/June_Huh) · [Mathematics of Sudoku (Wikipedia)](https://en.wikipedia.org/wiki/Mathematics_of_Sudoku)

**Next:** Counting how many keys a lock has is the first step of cryptography. How did secret writing grow from Caesar's shifted letters to the mathematics that protects UPI payments?

?? In 1959, Bose, Shrikhande and Parker disproved a conjecture made by whom? || Pascal || *Euler || Ramanujan || They were nicknamed Euler's spoilers.
