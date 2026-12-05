# FMS.08.07 Statistical learning: teaching computers to predict from data
> A bank wants to know which loan applicants will repay, a doctor wants software that spots disease in an eye scan, and a farmer wants an early estimate of this season's yield. All three need rules learned from past examples rather than written by hand. Statistical learning is the part of statistics that builds such prediction rules and checks how well they work on new cases. It shares its roots with machine learning and artificial intelligence. How can a computer learn from examples without simply memorising them?

## What does it mean to learn from data?

**Short answer:** Statistical learning builds a rule that predicts an **output** from **inputs** using past examples. Its oldest tool is **regression**: **Adrien-Marie Legendre** published least squares in **1805** and **Gauss** developed it, and **Francis Galton** coined "regression" in **1886**. The central challenge is to learn patterns that hold for **new** data, avoiding **overfitting**, where a model memorises noise in its training examples.

### What are the main kinds of learning?

- **Supervised learning**: examples come with the right answers, such as house prices or "spam/not spam", and the model learns to predict them.
- **Unsupervised learning**: there are no answers; the model finds structure, such as clusters of customers.
- **Evaluation**: a model is judged on **test data** it never saw, not on the data it was trained on.

### What is overfitting?

A very flexible model can pass through every training point, including random noise, like a student who memorises past papers word for word. It then predicts badly on new cases. Simpler models, more data, and penalties for complexity all help, and **cross-validation** shows when a model has gone too far.

### What is the bias–variance trade-off?

A model that is too simple misses real patterns (**bias**); one that is too complex changes wildly with each new sample (**variance**). The best predictions come from a balance between the two, which is why the "right" level of complexity depends on how much data we have.

**Did you know?** Galton coined "regression" after noticing that very tall parents tended to have children shorter than themselves, and very short parents taller children; heights "regressed" toward the average.

**Sources:** [Statistical learning theory (Wikipedia)](https://en.wikipedia.org/wiki/Statistical_learning_theory) · [Regression analysis (Wikipedia)](https://en.wikipedia.org/wiki/Regression_analysis) · [Least squares (Wikipedia)](https://en.wikipedia.org/wiki/Least_squares) · [Overfitting (Wikipedia)](https://en.wikipedia.org/wiki/Overfitting) · [Bias–variance tradeoff (Wikipedia)](https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff) · [Regression toward the mean (Wikipedia)](https://en.wikipedia.org/wiki/Regression_toward_the_mean)

**Next:** Between straight-line regression and today's deep networks came a family of clever methods: trees, forests and margins. How do they work?

?? What is overfitting? || Using too little data on purpose || *A model memorising noise so it predicts new cases badly || Testing on new data || Cross-validation helps detect it.

## Which methods made statistical learning powerful?

**Short answer:** From the **1980s** statisticians and computer scientists built flexible prediction methods: **classification and regression trees** (**CART**, **1984**), **support vector machines** (**1995**), **boosting** (mid-**1990s**), the **lasso** (**1996**) and **random forests** (**2001**). The textbook *The Elements of Statistical Learning* (**2001**) by **Trevor Hastie**, **Robert Tibshirani** and **Jerome Friedman** gave the field its name and shape.

### What are the classic methods?

- **Trees and forests**: a tree asks yes/no questions ("income above ₹5 lakh?") to reach a prediction; a random forest averages hundreds of trees built on random samples.
- **Support vector machines**: find the boundary between classes with the widest possible margin, a method of **Corinna Cortes** and **Vladimir Vapnik**.
- **Regularisation**: methods such as the **lasso** shrink unimportant coefficients to zero, keeping models simple and readable.

### Why do many weak models beat one strong one?

**Boosting**, developed by **Yoav Freund** and **Robert Schapire**, trains a sequence of simple models, each focusing on the cases the previous ones got wrong, and combines them. Random forests average many noisy trees so that their errors cancel. Such **ensembles** often win prediction contests.

### What are the "two cultures"?

In **2001** **Leo Breiman**, creator of random forests, wrote that statisticians traditionally built models to **explain** how data arise, while machine learners focused on **predicting** accurately, whatever the model. He urged statisticians to embrace prediction too; today the two cultures have largely merged.

**Did you know?** Freund and Schapire's **AdaBoost** algorithm won the **2003 Gödel Prize**, one of computer science's top awards for theory.

**Sources:** [Decision tree learning (Wikipedia)](https://en.wikipedia.org/wiki/Decision_tree_learning) · [Random forest (Wikipedia)](https://en.wikipedia.org/wiki/Random_forest) · [Support vector machine (Wikipedia)](https://en.wikipedia.org/wiki/Support_vector_machine) · [Boosting (machine learning) (Wikipedia)](https://en.wikipedia.org/wiki/Boosting_(machine_learning)) · [Lasso (statistics) (Wikipedia)](https://en.wikipedia.org/wiki/Lasso_(statistics)) · [The Elements of Statistical Learning (Stanford)](https://hastie.su.domains/ElemStatLearn/)

**Next:** Neural networks, once a side branch, now drive image recognition and language models. How do they connect to statistics, and what care do these powerful tools need?

?? Which method averages hundreds of decision trees built on random samples? || The lasso || *Random forests || Linear regression || Leo Breiman introduced it in 2001.

## How do neural networks fit in, and what care do they need?

**Short answer:** A **neural network** stacks many simple units, each combining its inputs and passing the result on. **Frank Rosenblatt**'s **perceptron** (**1958**) was an early example; training deep networks became practical after **backpropagation** was popularised in **1986** and powerful GPUs arrived. In **2012** a deep network won the ImageNet image contest by a wide margin, starting the deep-learning boom. **John Hopfield** and **Geoffrey Hinton** received the **2024 Nobel Prize in Physics** for foundational work on neural networks.

### What must users of prediction models watch for?

- **Fairness**: models trained on biased past decisions can repeat that bias, for example in lending or hiring.
- **Explainability**: people affected by a decision may need to know why a model made it.
- **Shift**: a model trained on one population or time may fail when conditions change, such as a new disease variant.

### How is deep learning related to statistics?

Training a network minimises a loss, much as regression minimises squared errors, and ideas such as regularisation, cross-validation and uncertainty come straight from statistics. Deep networks differ mainly in their huge number of parameters and their ability to learn useful features from raw images, sound or text.

### Where is statistical learning used in India?

Reported uses include screening eye scans for **diabetic retinopathy** in partnership with Indian eye hospitals, forecasting crop yields from satellite data, detecting fraud in digital payments and predicting electricity demand. Each depends on good data and careful testing before deployment.

**Did you know?** The **2012** winning network, later called **AlexNet**, was trained on two consumer graphics cards; it cut the error rate in the ImageNet contest from about 26 per cent to about 15 per cent.

**Sources:** [Artificial neural network (Wikipedia)](https://en.wikipedia.org/wiki/Neural_network_(machine_learning)) · [Perceptron (Wikipedia)](https://en.wikipedia.org/wiki/Perceptron) · [Backpropagation (Wikipedia)](https://en.wikipedia.org/wiki/Backpropagation) · [AlexNet (Wikipedia)](https://en.wikipedia.org/wiki/AlexNet) · [Nobel Prize in Physics 2024 (NobelPrize.org)](https://www.nobelprize.org/prizes/physics/2024/summary/) · [Fairness (machine learning) (Wikipedia)](https://en.wikipedia.org/wiki/Fairness_(machine_learning))

**Next:** Prediction needs good data, and most data about people come from surveys. How can a sample of a few thousand households speak for 140 crore people?

?? Who shared the 2024 Nobel Prize in Physics for work on neural networks? || Vapnik and Cortes || *Hopfield and Hinton || Hastie and Tibshirani || It honoured foundational work on machine learning with networks.
