# FMS.08.06 Statistical computing: how machines changed statistics
> A modern census, a vaccine trial or an election survey produces far more numbers than any team of clerks could add up by hand. Statistical computing is the field that designs the machines, software and algorithms for analysing data, and it has changed what statistics can do: today a laptop fits models that once needed months of calculation. Its story runs from punched cards to a free language named after two first names. How did computers become statisticians' most important instrument?

## How did machines first help with statistics?

**Short answer:** For the **1890 US census**, **Herman Hollerith** built electric **tabulating machines** that read holes punched in cards; the basic count was finished far faster than the hand-counted 1880 census, which had taken most of a decade. His company later became part of **IBM**. In India, the **Indian Statistical Institute** installed the country's first electronic computer, the **HEC-2M**, in **1956**, and with Jadavpur University built the indigenous **ISIJU-1** in **1966**.

### What does statistical computing involve?

- **Data storage and management**: recording, cleaning and organising large datasets so they can be analysed correctly.
- **Calculation**: fast, accurate algorithms for averages, regressions, simulations and model fitting.
- **Visualisation**: graphs and charts that reveal patterns and errors humans would miss in tables.

### How did punched cards work?

Each card stood for one person, and holes in fixed positions recorded facts such as age, sex or birthplace. Electric pins passed through the holes to close circuits, and dials counted them. Sorting machines grouped cards, so cross-tables such as "women aged 20 to 29 in each state" could be produced mechanically.

### Why did India need computers so early?

Mahalanobis's **National Sample Survey**, begun in **1950**, collected huge amounts of data on household spending, farming and employment for India's Five-Year Plans. Processing it pushed the Indian Statistical Institute to acquire and build computers years before most universities.

**Did you know?** Hollerith's punched-card idea was partly inspired by train conductors who punched tickets to record a passenger's appearance, so that tickets could not be passed on to someone else.

**Sources:** [Computational statistics (Wikipedia)](https://en.wikipedia.org/wiki/Computational_statistics) · [Herman Hollerith (Wikipedia)](https://en.wikipedia.org/wiki/Herman_Hollerith) · [Tabulating machine (Wikipedia)](https://en.wikipedia.org/wiki/Tabulating_machine) · [ISIJU (Wikipedia)](https://en.wikipedia.org/wiki/ISIJU) · [National Sample Survey (Wikipedia)](https://en.wikipedia.org/wiki/National_Sample_Survey_Office)

**Next:** Machines alone were not enough: statisticians needed languages to talk to them. How did S, R and Python put powerful analysis on everyone's computer?

?? What did Herman Hollerith build for the 1890 US census? || A mechanical calculator for taxes || *Electric tabulating machines reading punched cards || The first electronic computer || His company later became part of IBM.

## Which software made modern statistics possible?

**Short answer:** Early packages such as **SAS** (begun **1966**) and **SPSS** (**1968**) let researchers run standard analyses with short commands. At **Bell Labs**, **John Chambers** and colleagues created the **S** language in **1976** for interactive data analysis. In **1993** **Ross Ihaka** and **Robert Gentleman** in New Zealand began **R**, a free version of S. Python libraries such as **NumPy** and **pandas** (**2008**) made Python a second home for data analysis.

### What do statistical languages offer?

- **Interactivity**: type a command and see a result or graph at once, instead of submitting jobs and waiting.
- **Packages**: thousands of add-ons written by researchers, so new methods are available soon after they are published.
- **Reproducibility**: a script records every step, so anyone can rerun the analysis and check it.

### Why did R spread so widely?

R is free and open source, runs on every common computer and has a huge library: its central archive, CRAN, holds more than **20,000** packages. Students, universities in developing countries and companies could use the same tools as leading researchers, and many new statistical methods appear first as R packages.

### What did Python add?

Python is a general programming language, so analysts can collect data from the web, clean it, fit models and build applications in one place. **NumPy** gave it fast arrays, **pandas** gave it data tables, and libraries such as **scikit-learn** linked statistics with machine learning.

**Did you know?** The name **R** is a small joke: it is the letter before S, and also the first letter of its creators' first names, **R**oss and **R**obert. S itself received the ACM Software System Award in **1998**.

**Sources:** [R (programming language) (Wikipedia)](https://en.wikipedia.org/wiki/R_(programming_language)) · [S (programming language) (Wikipedia)](https://en.wikipedia.org/wiki/S_(programming_language)) · [SAS (software) (Wikipedia)](https://en.wikipedia.org/wiki/SAS_(software)) · [Pandas (software) (Wikipedia)](https://en.wikipedia.org/wiki/Pandas_(software)) · [CRAN (The R Project)](https://cran.r-project.org/)

**Next:** Fast computers also changed how statisticians think about uncertainty. How can a dataset "pull itself up by its bootstraps", and which algorithms run inside modern analyses?

?? Who began the free R language in 1993? || John Chambers || *Ross Ihaka and Robert Gentleman || Herman Hollerith || R is a free version of the S language.

## Which computing ideas changed statistical thinking?

**Short answer:** Cheap computing allowed methods that replace difficult formulas with repeated calculation. The **bootstrap** (**Bradley Efron**, **1979**) estimates uncertainty by resampling the data itself. The **EM algorithm** (**1977**) fits models with missing or hidden data. **Cross-validation** tests models on data they have not seen. Today, statisticians also worry about **numerical accuracy**, **big data** spread across many machines and **reproducible research**.

### Which algorithms do statisticians rely on?

- **Bootstrap**: draw many new samples, with replacement, from the original data and see how much an estimate varies across them.
- **EM algorithm**: alternately guess the missing information and refit the model, climbing steadily to a good answer.
- **Cross-validation**: split data into parts, train on some and test on the rest, to judge how a model will do on new data.

### Why is the bootstrap so useful?

Formulas for uncertainty exist only for simple estimates, such as a mean. For a median, a ratio or a complicated model, the bootstrap simply repeats the analysis on thousands of resampled datasets and reads off the spread. It turned hard mathematics into a computing task anyone can do.

### What is reproducible research?

Results should be checkable. Notebooks such as **Jupyter** (from **2014**) and R Markdown mix code, results and explanation in one document, and sharing data and code lets others rerun an analysis. Many journals and funders now ask for this, after several published findings could not be reproduced.

**Did you know?** Efron chose the name "bootstrap" from the old phrase about pulling oneself up by one's own bootstraps, because the method seems to get information about uncertainty from the data alone; he was later honoured with the **International Prize in Statistics**.

**Sources:** [Bootstrapping (statistics) (Wikipedia)](https://en.wikipedia.org/wiki/Bootstrapping_(statistics)) · [Expectation–maximization algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Expectation%E2%80%93maximization_algorithm) · [Cross-validation (statistics) (Wikipedia)](https://en.wikipedia.org/wiki/Cross-validation_(statistics)) · [Reproducibility (Wikipedia)](https://en.wikipedia.org/wiki/Reproducibility) · [Project Jupyter (Wikipedia)](https://en.wikipedia.org/wiki/Project_Jupyter) · [Bradley Efron (Wikipedia)](https://en.wikipedia.org/wiki/Bradley_Efron)

**Next:** When computing met statistics on a large scale, a new field grew: learning from data to predict. How does statistical learning work, and how is it related to machine learning?

?? What does the bootstrap method do? || Starts a computer || *Resamples the data to estimate uncertainty || Removes missing data || Bradley Efron introduced it in 1979.
