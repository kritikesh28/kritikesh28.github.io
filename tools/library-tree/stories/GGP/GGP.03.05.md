# GGP.03.05 Spatial statistics: telling real patterns from chance
> An Australian statistician who in 1950 devised a single number to measure whether neighbouring places resemble each other, health officials who receive hundreds of reports a year of suspected cancer clusters and find that most vanish under careful analysis, a cowboy joke about painting a target around bullet holes, and three British geographers who in 1996 showed that the same relationship can be strong in one region and absent in another: spatial statistics are the methods for analysing data whose location matters. They ask whether things cluster, where the hotspots are, and how relationships vary across space, while guarding against seeing patterns that are not really there. What is spatial autocorrelation, how do we find hotspots without fooling ourselves, and how do models capture relationships that change from place to place?

## What is spatial autocorrelation, and how is it measured?

**Short answer:** **Spatial autocorrelation** means that values at nearby locations are related: high values sit near high values and low near low, as with house prices, rainfall or disease rates. It reflects Waldo Tobler's first law of geography, that near things are more related than distant things. The best-known measure, **Moran's I**, introduced by the Australian statistician **Patrick Moran** in 1950, summarises whether a map is more clustered, more dispersed or more random than chance would produce.

### What kinds of spatial pattern are there?

- **Clustered**: similar values group together, giving positive autocorrelation.
- **Dispersed**: neighbours tend to differ, like a chessboard, giving negative autocorrelation.
- **Random**: no relationship between a value and its neighbours.

### How does Moran's I work?

To compute Moran's I, an analyst first defines who counts as a **neighbour**, for example districts that share a border or points within a set distance, and records this in a table of **spatial weights**. The statistic then compares each place's deviation from the overall average with the deviations of its neighbours: if places above average tend to sit beside other places above average, the value is positive, approaching +1 for strong clustering; if they sit beside places below average, it is negative. Because any map shows some pattern by chance, the result is compared with what would be expected if the same values were shuffled randomly across the map, giving a **z-score** and a **p-value** that indicate whether the observed pattern is unlikely to be random. A related measure, Geary's C, published in 1954, focuses more on differences between immediate neighbours.

### Why does spatial autocorrelation matter?

Most classical statistics assume that observations are independent, like separate coin tosses. Geographic data usually break that assumption, because neighbouring districts share climate, markets, culture and policies. Ignoring this can make results look more certain than they are, since a hundred clustered observations carry less independent information than a hundred scattered ones. Recognising spatial autocorrelation therefore protects against overconfident conclusions, and it is also interesting in its own right: it can reveal how a disease spreads, how prosperity diffuses from cities, or how crops respond to regional rainfall. Choosing the neighbour definition is itself a judgement, and results can change with different weights, a reminder of the modifiable areal unit problem met in mapping.

**Did you know?** Moran's I takes values roughly between -1 and +1, and a value near zero suggests that the map looks about as random as a shuffled one.

**Sources:** [How spatial autocorrelation, global Moran's I, works (Esri ArcGIS Pro help)](https://pro.arcgis.com/en/pro-app/3.1/tool-reference/spatial-statistics/h-how-spatial-autocorrelation-moran-s-i-spatial-st.htm) · [Spatial autocorrelation, in Spatial Analysis: Methods and Practice (Cambridge University Press)](https://www.cambridge.org/core/books/abs/spatial-analysis-methods-and-practice/spatial-autocorrelation/F6A01B574C69076F28318445C33397E4) · [Local measures of spatial association (UCGIS GIS and Technology Body of Knowledge)](https://gistbok-ltb.ucgis.org/current/concept/AM-03-023) · [Spatial autocorrelation lecture notes (Portland State University)](https://web.pdx.edu/~jduh/courses/geog492w11/Week6b.pdf) · [Fast spatial autocorrelation (arXiv)](https://arxiv.org/pdf/2010.08676)

**Next:** A single number can tell us that a map is clustered, but not where the clusters are, and searching for them carries its own traps. How do we find hotspots without fooling ourselves?

?? What does a strongly positive Moran's I indicate? || Neighbouring values tend to differ || *Similar values cluster together || The data are perfectly random || Positive autocorrelation means high near high and low near low.

## How do we find hotspots without fooling ourselves?

**Short answer:** **Local** statistics break a map down place by place to show where clusters lie. The **Getis-Ord Gi** statistic, developed in the 1990s, identifies **hotspots** of high values and **cold spots** of low values, and Luc Anselin's **local indicators of spatial association (LISA)**, published in 1995, also find outliers, such as a low-value district surrounded by high ones. But because so many places are tested at once, some will look unusual by chance. Analysts must correct for multiple testing and beware the **Texas sharpshooter fallacy**, drawing a target around a cluster after seeing it.

### Which tools find clusters?

- **Getis-Ord Gi**: hotspots and cold spots where a place and its neighbours are unusually high or low.
- **LISA**: clusters plus outliers, high surrounded by low or low surrounded by high.
- **Kernel density**: a smooth surface showing where points, such as crimes, are concentrated.

### How are hotspot maps used?

Hotspot analysis has become a standard tool in public health, policing and ecology. Health departments map clusters of diseases such as tuberculosis, dengue or diabetes to target screening and prevention; police forces map crime hotspots to plan patrols; conservationists map biodiversity hotspots to prioritise protection. Researchers at Columbia University's public health school note that such methods work best when rates are calculated carefully, because small populations produce unstable rates, and when results are combined with local knowledge. A hotspot is a pointer to where to look more closely, not proof of a cause, and a cluster of cases near a factory or mobile tower does not by itself show that the site is responsible.

### Why do so many suspected clusters turn out to be chance?

In the United States, health agencies receive many reports each year of suspected cancer clusters, often from worried residents who notice several cases on one street. Guidelines from the Centers for Disease Control and Prevention explain that cancer is common and cases are unevenly scattered by chance, so apparent clusters are expected even when there is no shared cause; most investigations find no environmental link. The problem is captured by the **Texas sharpshooter fallacy**: a man fires at a barn wall and then paints a target around the tightest group of holes, claiming to be a marksman. Drawing the boundary of a study area after spotting a cluster has the same effect. Good practice defines the question and area in advance, accounts for the number of places tested, and checks whether a cluster persists over time before calling it real.

**Did you know?** The British geographer Stan Openshaw built a "geographical analysis machine" in the 1980s that scanned maps with thousands of overlapping circles to hunt for clusters, one of the first computer-intensive cluster searches.

**Sources:** [Hot spot spatial analysis (Columbia University Mailman School of Public Health)](https://www.publichealth.columbia.edu/research/population-health-methods/hot-spot-detection) · [Investigating suspected cancer clusters and responding to community concerns (Centers for Disease Control and Prevention, MMWR)](https://www.cdc.gov/mmwr/preview/mmwrhtml/rr6208a4.htm) · [Mapping and spatiotemporal methods for cancer cluster investigations (Centers for Disease Control and Prevention)](https://www.cdc.gov/cancer-environment/php/guidelines/mapping-spatiotemporal-methods.html) · [The Texas sharpshooter fallacy (The Fallacy Files)](https://fallacyfiles.org/texsharp.html) · [Texas sharpshooter fallacy (Wikipedia)](https://en.wikipedia.org/wiki/Texas_sharpshooter_fallacy)

**Next:** Beyond finding clusters, geographers want to explain them, and the factors that matter may differ from region to region. How do models capture relationships that change from place to place?

?? What is the Texas sharpshooter fallacy in spatial analysis? || Using too few colours on a map || *Drawing a study area around a cluster after seeing it || Measuring distance in miles || It makes chance clusters look meaningful.

## How do models capture relationships that change from place to place?

**Short answer:** Ordinary regression assumes one relationship applies everywhere, for example that each extra year of schooling raises income by the same amount in every district. **Spatial regression** models add terms for the influence of neighbouring places, and **geographically weighted regression (GWR)**, introduced in 1996 by **Chris Brunsdon**, **Stewart Fotheringham** and **Martin Charlton**, lets the relationship itself vary across the map. These tools reveal where a factor matters more or less, helping tailor policies to local conditions.

### What do spatial models add?

- **Spatial lag models**: a place's outcome depends partly on its neighbours' outcomes.
- **Spatial error models**: unmeasured regional factors are shared by neighbours.
- **GWR**: a separate local regression for each place, weighted towards nearby data.

### How does geographically weighted regression work?

Instead of fitting one regression for the whole study area, GWR fits a separate regression at each location, giving more weight to observations close by and less to those far away, using a moving window called a **kernel**. The result is a set of maps showing how each relationship varies: the link between rainfall and crop yield might be strong in rain-fed districts but weak where irrigation is common, or the link between education and health might differ between cities and villages. The authors described this as exploring **spatial non-stationarity**, the idea that processes are not the same everywhere. Later work developed **multiscale GWR**, which allows each factor to operate at its own spatial scale, and guidance on when local models are and are not appropriate.

### What are the cautions in using spatial models?

Local models are powerful but easy to over-interpret. With many local estimates, some will appear significant by chance, and patterns in GWR maps can reflect correlated variables or the choice of kernel size rather than real differences in processes. Researchers therefore recommend testing whether a local model really improves on a global one, checking for multicollinearity, and reporting how results change with bandwidth. A recent "route map" for GWR users stresses starting with a clear question rather than running models in search of patterns. Used carefully, spatial statistics help governments understand why outcomes differ across states and districts, and remind them that a national average can hide very different local stories.

**Did you know?** The idea that relationships can differ across a map is old in geography, but it became practical only when computers could run thousands of local regressions quickly.

**Sources:** [Geographically weighted regression: a method for exploring spatial nonstationarity (Brunsdon, Fotheringham and Charlton, University of St Andrews research portal)](https://research-portal.st-andrews.ac.uk/en/publications/geographically-weighted-regression-a-method-for-exploring-spatial/) · [Geographically weighted regression (SAGE Encyclopedia of Geographic Information Science)](https://sk.sagepub.com/ency/edvol/embed/geoinfoscience/chpt/geographically-weighted-regression-gwr) · [The GWR route map: a guide to the informed application of geographically weighted regression (University of Leeds, White Rose eprints)](https://eprints.whiterose.ac.uk/id/eprint/181024/6/The%20GWR%20route%20map%20a%20guide%20to%20the%20informed%20application%20of%20Geographically%20Weighted%20Regression.pdf) · [Geographically weighted regression, methods paper by Charlton and Fotheringham (Maynooth University)](https://mural.maynoothuniversity.ie/id/eprint/5872/1/MC_NCRM006.pdf) · [MGWR and GWR bibliography (Arizona State University, School of Geographical Sciences and Urban Planning)](https://sgsup.asu.edu/sites/default/files/2024-05/MGWR_GWR_Bibliography.pdf)

**Next:** Statistics describe patterns, but people give places meaning through language, religion, food and memory. How does cultural geography study the ways people shape and give meaning to places?

?? What does geographically weighted regression allow that ordinary regression does not? || More colours on the map || *Relationships that vary from place to place || Data without coordinates || GWR fits a local regression at each location.
