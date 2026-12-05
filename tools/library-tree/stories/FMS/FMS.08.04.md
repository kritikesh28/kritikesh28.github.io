# FMS.08.04 Multivariate analysis: finding patterns among many measurements
> A student has marks in six subjects, a city has dozens of indicators, a satellite image records light in many colour bands, and a single blood test reports twenty values. Looking at one variable at a time misses how they move together. Multivariate analysis studies many variables at once, compressing them, grouping them and finding the few hidden factors behind them. One of its key ideas was invented in Kolkata. How do statisticians see patterns in data with many dimensions?

## How do we summarise many variables at once?

**Short answer:** Multivariate data are usually stored as a table, one row per person or object and one column per variable. The key summary is the **covariance** or **correlation matrix**, which shows how every pair of variables moves together. **Principal component analysis** (PCA), begun by **Karl Pearson** in **1901** and developed by **Harold Hotelling** in **1933**, squeezes many correlated variables into a few new ones that keep most of the information. In **1936** **P. C. Mahalanobis** defined a distance that measures how unusual a point is, taking correlations into account.

### What are the building blocks?

- **Data matrix**: rows for cases, such as students, and columns for variables, such as marks in each subject.
- **Covariance and correlation**: numbers showing whether two variables rise and fall together, and how strongly.
- **Dimension reduction**: replacing many variables with a few combinations that capture most of the variation.

### What does principal component analysis do?

PCA finds the direction in which the data are most spread out, then the next one at right angles, and so on. The first component of school marks might be "overall ability", with all subjects weighted positively; the second might contrast science with languages. Often two or three components explain most of the variation, so the data can be plotted and understood.

### What is the Mahalanobis distance?

Ordinary distance treats every variable alike. The Mahalanobis distance scales by spread and correlation: being tall *and* heavy is less unusual than being tall and very light. It is used to spot outliers, detect fraud and classify cases.

**Did you know?** P. C. Mahalanobis founded the **Indian Statistical Institute** in Kolkata in **1931**, and India celebrates his birthday, **29 June**, as **National Statistics Day**.

**Sources:** [Multivariate statistics (Wikipedia)](https://en.wikipedia.org/wiki/Multivariate_statistics) · [Principal component analysis (Wikipedia)](https://en.wikipedia.org/wiki/Principal_component_analysis) · [Covariance matrix (Wikipedia)](https://en.wikipedia.org/wiki/Covariance_matrix) · [Mahalanobis distance (Wikipedia)](https://en.wikipedia.org/wiki/Mahalanobis_distance) · [Prasanta Chandra Mahalanobis (Wikipedia)](https://en.wikipedia.org/wiki/Prasanta_Chandra_Mahalanobis) · [Indian Statistical Institute (Wikipedia)](https://en.wikipedia.org/wiki/Indian_Statistical_Institute)

**Next:** Sometimes many measurements reflect a few hidden causes, and sometimes cases fall into natural groups. How do factor analysis, clustering and classification find them?

?? Which Indian statistician defined a distance measure in 1936 and founded the Indian Statistical Institute? || C. R. Rao || *P. C. Mahalanobis || S. N. Bose || His birthday is National Statistics Day.

## How are hidden factors and groups found?

**Short answer:** **Factor analysis**, introduced by psychologist **Charles Spearman** in **1904**, explains many correlated measurements by a few unseen **factors**; he noticed that children good at one school subject tended to be good at others and proposed a general ability, "g". **Cluster analysis** sorts cases into groups of similar ones without being told the groups. **Discriminant analysis**, introduced by **Ronald Fisher** in **1936**, learns a rule to assign new cases to known groups.

### What are the main methods?

- **Factor analysis**: models each measurement as a mix of a few hidden factors plus noise, used in psychology, marketing and social surveys.
- **Cluster analysis**: groups similar cases, such as customers with similar buying habits or districts with similar development.
- **Discriminant analysis**: finds the combination of variables that best separates known groups, then classifies new cases.

### How does k-means clustering work?

Choose a number of groups, k, and place k centres. Assign each point to its nearest centre, move each centre to the average of its points, and repeat until nothing changes. The idea, described by **Stuart Lloyd** in **1957** and named **k-means** by **James MacQueen** in **1967**, is simple and fast, though the result depends on the starting centres.

### How did Fisher separate flowers?

Fisher used measurements of petals and sepals of three kinds of iris to find the straight-line combination that best told the species apart. His **linear discriminant** was an early classification method and the ancestor of many machine-learning tools.

**Did you know?** Fisher's **iris dataset** of **150** flowers, measured by botanist **Edgar Anderson**, is still one of the most used examples in statistics and machine-learning courses, almost ninety years later.

**Sources:** [Factor analysis (Wikipedia)](https://en.wikipedia.org/wiki/Factor_analysis) · [Charles Spearman (Wikipedia)](https://en.wikipedia.org/wiki/Charles_Spearman) · [Cluster analysis (Wikipedia)](https://en.wikipedia.org/wiki/Cluster_analysis) · [K-means clustering (Wikipedia)](https://en.wikipedia.org/wiki/K-means_clustering) · [Linear discriminant analysis (Wikipedia)](https://en.wikipedia.org/wiki/Linear_discriminant_analysis) · [Iris flower data set (Wikipedia)](https://en.wikipedia.org/wiki/Iris_flower_data_set)

**Next:** Modern data can have thousands of variables but only a few hundred cases. What strange things happen in high dimensions, and where is multivariate analysis used today?

?? What does cluster analysis do? || Tests one variable at a time || *Groups similar cases without being told the groups || Predicts the weather || k-means is a popular clustering method.

## Where is multivariate analysis used today?

**Short answer:** Multivariate methods analyse **satellite images** with many colour bands, **gene-expression** data with thousands of genes, **market research** surveys, **climate** records from many stations and **quality control** with many measurements. When variables outnumber cases, the **curse of dimensionality**, a phrase coined by **Richard Bellman** in **1957**, makes old methods unstable, so statisticians add **regularisation** and new tools.

### Where is it used?

- **Remote sensing**: satellites such as ISRO's Resourcesat record several spectral bands, and multivariate methods classify crops, forests and water.
- **Genomics**: PCA and clustering of gene activity separate types of cancer and trace population ancestry.
- **Social and economic indices**: many indicators are combined into composite scores to compare states or districts.

### What is the curse of dimensionality?

In high dimensions, space is mostly empty: points become far apart and nearly equally distant from one another, so "nearest neighbours" lose meaning. Covariance matrices with more variables than cases cannot even be inverted. Methods such as **shrinkage**, **sparse PCA** and **penalised regression** tame these problems.

### How does PCA reveal ancestry?

When genetic variants from thousands of people are put through PCA, the first two components often arrange people roughly like a map of where their ancestors lived. Studies of Indian populations used such methods to describe ancestral components in modern groups.

**Did you know?** Another great Indian statistician, **C. R. Rao**, made fundamental contributions to multivariate analysis and estimation theory; in **2023**, at the age of 102, he received the **International Prize in Statistics**.

**Sources:** [Curse of dimensionality (Wikipedia)](https://en.wikipedia.org/wiki/Curse_of_dimensionality) · [Multispectral imaging (Wikipedia)](https://en.wikipedia.org/wiki/Multispectral_imaging) · [Human genetic clustering (Wikipedia)](https://en.wikipedia.org/wiki/Human_genetic_clustering) · [Regularization (Wikipedia)](https://en.wikipedia.org/wiki/Regularization_(mathematics)) · [C. R. Rao (Wikipedia)](https://en.wikipedia.org/wiki/C._R._Rao)

**Next:** Behind every statistical method lies the mathematics of chance itself. How did probability grow from gamblers' questions into a rigorous theory with just three axioms?

?? Who coined the phrase "curse of dimensionality"? || Karl Pearson || *Richard Bellman || Ronald Fisher || He coined it in 1957.
