# GGP.07.01 Image classification: how computers turn satellite images into land-cover maps
> Two researchers at the Stanford Research Institute who in 1965 described a way to let a computer sort data into natural clusters, the first Landsat satellite launched in 1972 whose images analysts sorted pixel by pixel into forest, water and farmland, Indian scientists who mapped the whole country into 54 land-use classes at a scale of 1:50,000, a 2022 global map trained on about 24,000 hand-labelled image tiles and updated every few days, and a 2011 paper titled "Death to Kappa": image classification is the process of assigning every pixel or patch of a satellite or aerial image to a class such as water, forest, cropland or built-up land, turning a grid of numbers into a map. How do computers classify satellite images, how are training data and image objects used to make reliable maps, and how do we know whether a land-cover map is accurate?

## How do computers classify satellite images?

**Short answer:** A satellite image is a grid of pixels, each holding the brightness measured in several bands of light, such as blue, green, red and near-infrared. Image classification groups those pixels into classes. In **supervised classification**, an analyst first labels examples of each class, and an algorithm such as **maximum likelihood**, **random forest**, **support vector machines** or a **deep neural network** learns to recognise them. In **unsupervised classification**, an algorithm such as **k-means** or **ISODATA** first groups pixels into natural spectral clusters, which the analyst then names. Both approaches have been used since the early Landsat years of the 1970s.

### What are the main steps in classifying an image?

- **Preparing the image**: correcting for the atmosphere, terrain and clouds, and choosing bands and dates.
- **Teaching or clustering**: labelling training samples or letting an algorithm find clusters.
- **Mapping and checking**: applying the classifier to every pixel and testing accuracy against reference data.

### How does supervised classification work?

In supervised classification the analyst collects **training samples**, areas known to be water, forest, crops, buildings or other classes, from field visits, high-resolution images or existing maps. The classic **maximum likelihood classifier**, widely used with Landsat data, assumes that each class has a bell-shaped spread of values in each band and assigns every pixel to the class it most probably belongs to. Since the 2000s, machine learning methods have taken over: a 2016 review in the ISPRS Journal of Photogrammetry and Remote Sensing found that **random forests**, which combine hundreds of decision trees, had become one of the most popular classifiers because they are accurate, fast and cope well with many input bands. **Support vector machines** draw the best boundaries between classes in multi-dimensional space, while **convolutional neural networks** learn to recognise patterns of shape and texture as well as colour, so they can pick out roads, buildings and fields from very high-resolution images. Supervised methods usually give the most accurate maps, but only when training samples are plentiful, correct and representative of every class.

### How does unsupervised clustering work?

Unsupervised methods do not need labelled examples at the start. **K-means clustering** places a chosen number of cluster centres in the space of band values, assigns each pixel to the nearest centre, moves the centres to the average of their pixels and repeats until they stop moving. **ISODATA**, described by Geoffrey Ball and David Hall at the Stanford Research Institute in 1965, adds rules to split clusters that are too spread out and merge clusters that are too close, so the number of clusters can change during the run. After clustering, the analyst looks at each cluster on the image and decides which land-cover class it represents, sometimes merging several clusters into one class, such as different shades of water or forest. Unsupervised methods are useful for exploring a new area, for regions with few ground data and as a first step before supervised classification, but the clusters do not always match the classes people need, since one class, such as cropland, may span many spectral clusters.

**Did you know?** The first Landsat satellite, launched by NASA in July 1972, sent back images in four bands, and classifying its pixels into land-cover classes was one of the first large uses of computers in geography.

**Sources:** [Random Forest in Remote Sensing: A Review of Applications and Future Directions (ISPRS Journal of Photogrammetry and Remote Sensing)](https://doi.org/10.1016/j.isprsjprs.2016.01.011) · [Remote sensing (Britannica)](https://www.britannica.com/technology/remote-sensing) · [Land Use/Land Cover 1:50,000 (National Remote Sensing Centre)](https://www.nrsc.gov.in/readmore_LULC_50000) · [Dynamic World, Near Real-Time Global 10 m Land Use Land Cover Mapping (Scientific Data)](https://www.nature.com/articles/s41597-022-01307-4) · [K-means clustering (Wikipedia)](https://en.wikipedia.org/wiki/K-means_clustering)

**Next:** A classifier is only as good as the examples it learns from and the units it classifies. How are training data and image objects used to make reliable maps?

?? Which kind of classification groups pixels into spectral clusters before any labelled samples are used? || Supervised classification || *Unsupervised classification || Accuracy assessment || Algorithms such as k-means and ISODATA find clusters, which the analyst then names.

## How are training data and image objects used to make reliable maps?

**Short answer:** Good maps need **training data** that are correct, numerous, spread across the whole area and every season, and kept separate from the data used to check accuracy. Errors in training labels pass straight into the map, as a 2020 review in Remote Sensing showed. For high-resolution images, where a single tree or roof covers many pixels, **object-based image analysis** first groups neighbouring pixels into meaningful **objects**, such as fields, buildings or patches of forest, and classifies those objects using their shape, texture and context as well as their colour. These ideas underpin global maps such as **ESA WorldCover** and **Dynamic World** and India's national land-use maps.

### What makes good training data design?

- **Representative**: samples cover every class, region, terrain and season that the map must show.
- **Accurate and timely**: labels are checked and match the date of the image.
- **Independent**: training samples are kept apart, in space, from the samples used to test the map.

### How does object-based image analysis work?

In the 1970s and 1980s most satellite pixels were 30 to 80 metres across, larger than many objects on the ground, so classifying pixels made sense. As sensors with pixels of a metre or less arrived around 2000, a single field or building came to cover hundreds of pixels, and pixel-by-pixel classifiers produced noisy "salt and pepper" maps. **Object-based image analysis**, also called **GEOBIA**, solves this by first **segmenting** the image into groups of similar, adjacent pixels at one or more scales, then describing each object by its average colour, texture, size, shape and relationships to its neighbours, such as "a bright rectangle next to a road" for a building. The geographer **Thomas Blaschke** argued in a widely cited 2010 review that object-based analysis had become a new paradigm in remote sensing, supported by commercial software from around 2000 and later by open-source tools. It is now widely used for mapping buildings, trees, crops and wetlands from aerial photographs, drone images and high-resolution satellites.

### How are global and Indian land-cover maps made?

The European Space Agency's **WorldCover** maps, released for 2020 and 2021, classify the whole world into 11 classes, from tree cover and cropland to built-up land and mangroves, at a resolution of 10 metres using both **Sentinel-1** radar and **Sentinel-2** optical images. **Dynamic World**, produced by Google and the World Resources Institute and described in 2022, uses a deep neural network trained on about 24,000 image tiles labelled by experts and non-experts to classify every new Sentinel-2 image into nine land-cover classes in near real time, so users can follow changes from 2015 onwards. In India, the **National Remote Sensing Centre** of ISRO mapped land use and land cover at a scale of 1:50,000 for 2005 to 2006, 2011 to 2012 and 2015 to 2016 using images from the **LISS-III** sensor on Indian Remote Sensing satellites, with a 54-class system interpreted on screen by trained analysts, and the maps are shared through the **Bhuvan** portal. Planners use such maps to track urban growth, forests, wetlands and farmland.

**Did you know?** Dynamic World processes a new Sentinel-2 image roughly every 15 seconds, so its global land-cover record keeps growing day and night.

**Sources:** [Object Based Image Analysis for Remote Sensing (ISPRS Journal of Photogrammetry and Remote Sensing)](https://doi.org/10.1016/j.isprsjprs.2009.06.004) · [Accounting for Training Data Error in Machine Learning Applied to Earth Observations (Remote Sensing)](https://research.utwente.nl/en/publications/accounting-for-training-data-error-in-machine-learning-applied-to/) · [ESA WorldCover 10m v200 (Google Earth Engine Data Catalog)](https://developers.google.com/earth-engine/datasets/catalog/ESA_WorldCover_v200) · [Dynamic World, Near Real-Time Global 10 m Land Use Land Cover Mapping (Scientific Data)](https://www.nature.com/articles/s41597-022-01307-4) · [Land Use/Land Cover 1:50,000 (National Remote Sensing Centre)](https://www.nrsc.gov.in/readmore_LULC_50000)

**Next:** Every land-cover map contains errors, and users need to know how many and where. How do we know whether a land-cover map is accurate?

?? How many land-cover classes does the ESA WorldCover map use? || 4 || *11 || 54 || Its classes run from tree cover and cropland to built-up land and mangroves, at 10 metre resolution.

## How do we know whether a land-cover map is accurate?

**Short answer:** Map makers check a classification against **reference data**, usually a random sample of locations whose true class is known from field visits or very high-resolution images, and summarise the agreement in a **confusion matrix**, also called an **error matrix**. From it they calculate **overall accuracy**, **user's accuracy** and **producer's accuracy** for each class. A widely cited 2014 paper by **Pontus Olofsson** and colleagues set out good practice for sampling, accuracy and **area estimation**, while Robert Pontius and Marco Millones argued in 2011 that the once-standard **kappa** statistic should be retired. A classifier that works well in one place or year may also fail in another, the problem of **domain adaptation**.

### What does a confusion matrix show?

- **Rows and columns**: the map class against the reference class for each sample location.
- **Diagonal**: samples where the map and the reference agree, giving overall accuracy.
- **Off-diagonal cells**: errors of **commission**, wrongly included, and **omission**, wrongly left out, for each class.

### How should accuracy be assessed and reported?

**User's accuracy** tells a map user how often a pixel labelled forest really is forest, while **producer's accuracy** tells the map maker how much of the real forest was mapped as forest; both matter, because a map can score well overall while badly missing a rare class such as wetlands. Olofsson and colleagues recommended a **probability sampling design**, such as stratified random sampling by map class, a clear **response design** for deciding the true class at each sample, and an analysis that reports accuracy with **confidence intervals**. They also showed that simply counting mapped pixels gives biased estimates of how much land is in each class or how much has changed, and that areas should instead be estimated from the reference sample, adjusted using the confusion matrix. Pontius and Millones showed that kappa, which compares agreement with what might be expected by chance, is hard to interpret and can mislead, and proposed reporting **quantity disagreement** and **allocation disagreement** instead.

### What are domain adaptation and transferability?

A classifier trained on images from one region, season, year or sensor, called the **source domain**, often performs worse on another, the **target domain**, because the same crop, forest or city looks different under other light, weather, soils, farming practices or building styles. This **dataset shift** is a major problem for national and global maps, which cannot collect training samples everywhere, and for monitoring over time as sensors age and are replaced. A 2016 review by **Devis Tuia**, **Claudio Persello** and **Lorenzo Bruzzone** grouped solutions into choosing features that stay stable across domains, adapting the data so the two domains look alike, adapting the classifier itself, and **active learning**, in which the computer asks for labels only for the most informative new samples. Deep learning has added methods that align features learned from different domains, and large models pre-trained on huge archives of images are now being tested for their ability to **transfer** to new places, such as smallholder farms in India and Africa, where labelled data are scarce.

**Did you know?** In their 2011 paper, Pontius and Millones gave their argument against kappa a memorable title: "Death to Kappa: birth of quantity disagreement and allocation disagreement for accuracy assessment".

**Sources:** [Good Practices for Estimating Area and Assessing Accuracy of Land Change (Remote Sensing of Environment)](https://doi.org/10.1016/j.rse.2014.02.015) · [Death to Kappa: Birth of Quantity Disagreement and Allocation Disagreement for Accuracy Assessment (International Journal of Remote Sensing)](https://doi.org/10.1080/01431161.2011.552923) · [Domain Adaptation for the Classification of Remote Sensing Data: An Overview of Recent Advances (EPFL Infoscience)](https://infoscience.epfl.ch/record/225237) · [Recent Advances in Domain Adaptation for the Classification of Remote Sensing Data (arXiv)](https://arxiv.org/abs/2104.07778) · [Confusion matrix (Wikipedia)](https://en.wikipedia.org/wiki/Confusion_matrix)

**Next:** Optical satellites see only what sunlight reveals, and clouds, darkness and forest canopies hide much of the ground. How do lidar and radar see through forests, clouds and darkness?

?? Which accuracy statistic did Pontius and Millones argue in 2011 should be retired? || Overall accuracy || *Kappa || User's accuracy || They proposed reporting quantity disagreement and allocation disagreement instead.
