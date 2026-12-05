# FMS.01.03 Linear algebra: the mathematics behind search engines and AI
> When you search the web, watch a 3D animated film or talk to an AI chatbot, computers are multiplying huge grids of numbers called matrices, billions of times a second. Linear algebra is the study of these grids, of vectors, and of "straight-line" transformations that stretch, rotate and project space. It started with ancient methods for solving several equations at once and became perhaps the most useful branch of mathematics in the modern world. How did solving equations turn into the engine of computing?

## How did linear algebra begin?

**Short answer:** The Chinese classic *The Nine Chapters on the Mathematical Art*, compiled roughly **2,000 years ago**, solved systems of equations by arranging numbers in a grid and eliminating unknowns, much like today's **Gaussian elimination**. **Seki Takakazu** in Japan (**1683**) and **Gottfried Leibniz** in Germany (**1693**) independently invented **determinants**. In **1850 James Joseph Sylvester** coined the word **matrix**, and in **1858 Arthur Cayley** showed how to add and multiply matrices as objects in their own right.

### What are matrices and determinants?

- A **matrix** is a rectangular grid of numbers, like a table with rows and columns.
- A system of equations can be written as one matrix equation, **Ax = b**.
- The **determinant** is a single number from a square matrix; if it is zero, the system has no unique solution.

### What are linear transformations?

A **linear transformation** moves every point of space in a way that keeps straight lines straight and the origin fixed: stretching, rotating, reflecting or shearing. Every such transformation can be written as a matrix, and doing two transformations in a row equals **multiplying** their matrices.

### Why is Gaussian elimination still important?

Named after **Carl Friedrich Gauss**, who used it in the early **1800s** to compute the orbit of an asteroid, the method subtracts multiples of equations to remove unknowns one by one. Computers still use refined versions to solve systems with millions of unknowns.

**Did you know?** The determinant of a 2 × 2 matrix tells you how much a transformation scales area; a negative value means the shape has been flipped over like a mirror image.

**Sources:** [The Nine Chapters on the Mathematical Art (Wikipedia)](https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art) · [Determinant (Wikipedia)](https://en.wikipedia.org/wiki/Determinant) · [Matrix (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Matrix_(mathematics)) · [Linear map (Wikipedia)](https://en.wikipedia.org/wiki/Linear_map) · [Gaussian elimination (Wikipedia)](https://en.wikipedia.org/wiki/Gaussian_elimination)

**Next:** Matrices act on vectors, but what exactly is a vector, and what are the special directions a matrix only stretches? What are vector spaces and eigenvalues?

?? Who coined the word "matrix" in 1850? || Arthur Cayley || *James Joseph Sylvester || Seki Takakazu || Cayley later showed how to multiply matrices.

## What are vector spaces and eigenvalues?

**Short answer:** In **1844 Hermann Grassmann** imagined spaces of any number of dimensions, though few understood him at first. In **1888 Giuseppe Peano** gave the modern rules (axioms) for a **vector space**. **Inner products**, like the dot product, add ideas of length and angle. An **eigenvector** of a matrix is a direction the matrix only stretches, never turns; the stretch factor is its **eigenvalue**. The German word "eigen", meaning "own", was popularised by **David Hilbert** around **1904**.

### What makes a vector space?

- **Vectors** can be added together and scaled by numbers, following simple rules.
- Arrows in a plane, lists of numbers, and even functions or sound signals can all be vectors.
- The **dimension** is the number of independent directions needed to describe every vector.

### What are inner products for?

An **inner product** turns two vectors into a single number that measures how much they point the same way. It defines **length**, **angle** and **perpendicularity** (orthogonality), and lets us find the "closest" solution when an exact one does not exist, the basis of **least squares** fitting.

### Why do eigenvalues and eigenvectors matter?

They reveal a matrix's natural behaviour. Engineers use them to find a bridge's natural **vibration** frequencies; in quantum mechanics, measured energies are eigenvalues. Google's original **PageRank** algorithm (**1998**) ranked web pages using the main eigenvector of a giant matrix of links.

**Did you know?** The collapse of the **Tacoma Narrows Bridge** in **1940** is often used to teach vibration modes, which engineers analyse with eigenvalues, though the real cause was wind-driven fluttering.

**Sources:** [Vector space (Wikipedia)](https://en.wikipedia.org/wiki/Vector_space) · [Inner product space (Wikipedia)](https://en.wikipedia.org/wiki/Inner_product_space) · [Eigenvalues and eigenvectors (Wikipedia)](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors) · [PageRank (Wikipedia)](https://en.wikipedia.org/wiki/PageRank) · [Hermann Grassmann (Wikipedia)](https://en.wikipedia.org/wiki/Hermann_Grassmann)

**Next:** Linear algebra is now everywhere in technology. How do films, phones and artificial intelligence depend on matrices?

?? What is an eigenvector of a matrix? || A vector the matrix deletes || *A direction the matrix only stretches, never turns || The largest number in the matrix || The stretch factor is called the eigenvalue.

## How does linear algebra power modern technology?

**Short answer:** Every 3D game and animated film moves and lights its scenes using **matrix** transformations, which graphics cards (**GPUs**) perform in parallel. **Singular value decomposition** (SVD) compresses images and drives recommendation systems. Above all, **neural networks**, the basis of modern AI, are mostly long chains of matrix multiplications; training a large language model involves an enormous number of them. Faster matrix methods, even found with AI's help in **2022** by DeepMind's **AlphaTensor**, are an active research area.

### Where is linear algebra used?

- **Graphics and games:** rotating, scaling and projecting 3D worlds onto a flat screen.
- **Data science:** finding patterns in big tables with methods like **principal component analysis**.
- **Engineering:** simulating structures, circuits and airflow with huge systems of equations.

### Why are GPUs so good at AI?

A matrix multiplication is made of many small, independent multiplications and additions. GPUs, first designed for games, have thousands of simple cores that do these in parallel, which made training deep neural networks practical from around **2012**.

### How is linear algebra taught in India?

Matrices and determinants are part of the Class 12 mathematics syllabus, and linear algebra is a core course in engineering and science degrees. Free courses on **NPTEL** and **SWAYAM** from IITs and IISc bring it to learners across the country.

**Did you know?** Multiplying two n × n matrices the schoolbook way takes about n³ steps; in **1969 Volker Strassen** surprised everyone by finding a faster method, and the search for the fastest one is still open.

**Sources:** [Transformation matrix (Wikipedia)](https://en.wikipedia.org/wiki/Transformation_matrix) · [Singular value decomposition (Wikipedia)](https://en.wikipedia.org/wiki/Singular_value_decomposition) · [Principal component analysis (Wikipedia)](https://en.wikipedia.org/wiki/Principal_component_analysis) · [Strassen algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Strassen_algorithm) · [NPTEL (Wikipedia)](https://en.wikipedia.org/wiki/National_Programme_on_Technology_Enhanced_Learning)

**Next:** From grids of numbers we turn to numbers themselves. Why have prime numbers fascinated people from Euclid to Ramanujan, and how do they protect your bank account?

?? Why are GPUs well suited to training AI? || They have the most memory || *They do many small matrix calculations in parallel || They avoid all multiplication || They were first designed for games.
