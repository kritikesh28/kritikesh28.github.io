# GGP.07.03 Photogrammetry: turning photographs into maps and 3D models
> A French army officer who from 1861 used photographs to survey the land and is often called the father of photogrammetry, a German architect who measured buildings from photographs and named the method in 1867, an Indian satellite launched in 2005 with two cameras looking forward and backward to map the whole country in three dimensions, and drones that by mid-2026 had flown over more than 3.3 lakh Indian villages to map every house: photogrammetry is the science of making measurements from photographs, turning overlapping images taken from the ground, the air or space into accurate maps, elevation models and 3D models. Where did photogrammetry come from, how do overlapping images become accurate maps and elevation models, and how have drones and computer vision changed photogrammetry?

## Where did photogrammetry come from?

**Short answer:** Photogrammetry began soon after the invention of photography. The French officer **Aimé Laussedat** started using photographs for topographic surveys in 1861, building on earlier drawings made with optical instruments, and the German architect **Albrecht Meydenbauer**, who measured buildings from photographs, introduced the word **photogrammetry** in 1867. The idea of measuring depth from two photographs taken from different positions, as our two eyes do, led to **stereo photogrammetry**, and from the First World War onwards **aerial photographs** and precise **stereoplotters** became the main way to make topographic maps for most of the twentieth century.

### What did early photogrammetry need?

- **Cameras with known geometry**: lenses and focal lengths that could be measured precisely.
- **Overlapping views**: photographs of the same scene taken from different positions.
- **Ground control**: surveyed points whose true positions were known, to fix the photographs to the map.

### How did photogrammetry begin on the ground?

Laussedat, an officer and later a professor in Paris, first experimented with perspective drawings made using a **camera lucida**, then turned to photographs, using a method he called **metrophotography**, in which views taken from two known stations allowed the positions of distant points to be calculated by intersecting lines of sight, much like a plane table survey. A 2020 study by the French scientist Laurent Polidori noted that Laussedat's main contribution was in instruments, and that he did not take up stereoscopy or aerial photography, even though both were available. In Germany, Meydenbauer, who had nearly fallen from a cathedral while measuring it by hand, used photographs to record historic buildings, and the term "Die Photogrammetrie" first appeared in an unsigned article in a Berlin architects' weekly in December 1867, a word Meydenbauer is credited with forming together with the geographer Otto Kersten. He went on to found an institute that photographed thousands of monuments, an early archive for heritage conservation.

### How did aerial photogrammetry become the main way to map?

The photographer **Nadar** took the first aerial photograph, from a balloon above Paris, in 1858, but systematic aerial photography began with reconnaissance in the First World War, when aircraft carried cameras that took overlapping vertical photographs of enemy lines. In the 1920s and 1930s firms such as Zeiss and Wild built **analogue stereoplotters**, large optical and mechanical instruments in which an operator viewed a pair of overlapping photographs in 3D and traced contours and features directly onto a map. National mapping agencies, including the Survey of India, used aerial photogrammetry to produce topographic maps, and by the middle of the twentieth century most new topographic maps in the world were made this way. Computers then brought **analytical plotters** in the 1970s and fully **digital photogrammetry** in the 1990s, in which software matches images, measures points and builds elevation models automatically.

**Did you know?** Meydenbauer is said to have turned to photographs after a near fall while measuring the facade of Wetzlar Cathedral by hand in 1858, reasoning that a camera could do the dangerous work instead.

**Sources:** [The Origin of the Term Photogrammetry (International Society for Photogrammetry and Remote Sensing)](https://www.isprs.org/society/history/Grimm-The-Origin-of-the-Term-Photogrammetry.pdf) · [On Laussedat's Contribution to the Emergence of Photogrammetry (ISPRS Archives)](https://isprs-archives.copernicus.org/articles/XLIII-B2-2020/893/2020/) · [Photogrammetry (Britannica)](https://www.britannica.com/science/photogrammetry) · [Nadar (Britannica)](https://www.britannica.com/biography/Nadar) · [Aimé Laussedat (Wikipedia)](https://en.wikipedia.org/wiki/Aim%C3%A9_Laussedat)

**Next:** Turning pairs of photographs into precise maps requires careful geometry and a great deal of calculation. How do overlapping images become accurate maps and elevation models?

?? Which French officer, often called the father of photogrammetry, began using photographs for topographic surveys in 1861? || Albrecht Meydenbauer || *Aimé Laussedat || Nadar || He called his method metrophotography and focused mainly on instruments.

## How do overlapping images become accurate maps and elevation models?

**Short answer:** In an aerial survey, an aircraft flies in parallel strips and takes photographs that overlap by about **60 percent** along each strip and **20 to 30 percent** between strips, so that every point on the ground appears in at least two images. Because the same point appears in slightly different positions, an effect called **parallax**, its height can be calculated. Photogrammetrists determine each camera's **interior orientation**, its lens and image geometry, and **exterior orientation**, its position and tilt, using **ground control points** and a calculation called **bundle adjustment**. The results are **orthophotos**, true-to-scale image maps, and **digital elevation models**. India's **Cartosat-1** satellite applied the same principle from space in 2005.

### What are the main steps of a photogrammetric survey?

- **Planning and capture**: flying overlapping strips at a chosen height, which sets the image detail.
- **Orientation and triangulation**: fixing every image's position and tilt with ground control and bundle adjustment.
- **Products**: elevation models, orthophotos, contour lines and 3D vector maps of roads, buildings and rivers.

### How does aerial triangulation work?

Each photograph is a **central projection**: a ray of light runs from every ground point, through the centre of the lens, to the image. The **collinearity equations** describe this straight-line relationship, so if the camera's position and angles are known, every image point defines a ray in space, and the intersection of rays from two or more photographs gives the point's position in three dimensions. In **aerial triangulation**, photogrammetrists measure **tie points** that appear in several overlapping images and a smaller number of **ground control points** surveyed on the ground, then solve for all the camera positions and all the point coordinates at once in a large least squares calculation called **bundle adjustment**, so named because it adjusts the bundles of rays from every image until they fit together. Modern aircraft carry **GNSS** receivers and inertial sensors that measure camera positions directly, reducing the need for ground control. Once orientation is known, software matches every pixel between images to build a dense **digital surface model**, and removes the effects of relief and tilt to make an **orthophoto** in which distances can be measured as on a map.

### How did Cartosat-1 map India in three dimensions?

ISRO's **Cartosat-1**, launched on 5 May 2005, carried two panchromatic cameras with a resolution of 2.5 metres, one tilted 26 degrees forward and the other 5 degrees backward, so it photographed each strip of ground twice within about a minute from different angles, giving **along-track stereo** pairs. Using about 2,800 ground control points across the country, the National Remote Sensing Centre processed these pairs into **CartoDEM**, a national digital elevation model, and released a version with a 30 metre grid free of charge through the **Bhuvan** portal. Cartosat data were also used to prepare large-scale urban base maps for 152 towns and to plan irrigation projects. Later satellites in the Cartosat series, with resolutions finer than a metre, have continued to supply stereo images for mapping cities, roads and terrain.

**Did you know?** Because Cartosat-1's forward and backward cameras photographed the same ground about a minute apart, both images saw almost the same light and clouds, which made automatic matching of the stereo pairs much easier.

**Sources:** [Cartosat-1 Completes a Decade in Orbit (ISRO)](https://www.isro.gov.in/ISRO_EN/Cartosat_1_Completes_a_Decade_in_orbit.html) · [Recent Advances in Cartosat-1 Data Processing (ISPRS)](https://www.isprs.org/proceedings/XXXVI/1-W51/paper/Srivastava_etal.pdf) · [Cartosat-1 DEM Version 1 (Open Government Data Platform India)](https://www.data.gov.in/resource/cartosat-1dem-version-1) · [IRS-P5 CartoSat-1 (eoPortal)](https://eoportal.org/satellite-missions/irs-p5) · [Bundle adjustment (Wikipedia)](https://en.wikipedia.org/wiki/Bundle_adjustment)

**Next:** For most of its history photogrammetry needed expensive aircraft, special cameras and trained operators. How have drones and computer vision changed photogrammetry?

?? About how much do aerial photographs usually overlap along each flight strip? || About 10 percent || *About 60 percent || About 95 percent || The overlap lets every ground point appear in at least two images, so its height can be calculated.

## How have drones and computer vision changed photogrammetry?

**Short answer:** Since about 2010, a computer vision method called **structure from motion**, or **SfM**, combined with cheap digital cameras and small **drones**, has made photogrammetry fast and affordable. SfM software finds thousands of matching features in many overlapping photographs taken from different positions, works out the camera positions automatically, and builds a dense 3D **point cloud**, as a widely cited 2012 paper by **Matt Westoby** and colleagues showed for landforms. Drones now map construction sites, mines, farms, landslides and heritage buildings, and India's **SVAMITVA** scheme, launched in April 2020, used drones to map the inhabited areas of more than 3.3 lakh villages by mid-2026.

### What can drone photogrammetry produce?

- **Orthomosaics**: seamless, true-to-scale image maps with detail of a few centimetres.
- **3D models and point clouds**: surfaces of buildings, quarries, glaciers, cliffs and monuments.
- **Volumes and changes**: stockpile volumes, earthworks, erosion and landslide movement over time.

### How does structure from motion work?

Traditional photogrammetry needed calibrated cameras, carefully planned flights and known camera positions. Structure from motion, developed in computer vision, instead uses algorithms such as **SIFT** to detect distinctive features, like corners and textures, in every photograph and match them across many images taken from different angles. From these matches the software solves for the camera positions, orientations and lens properties, together with a sparse set of 3D points, using bundle adjustment, and then **multi-view stereo** methods fill in millions of points to make a dense model. Westoby and colleagues showed in 2012 that a consumer camera and SfM software could produce models of landforms such as moraines and cliffs with accuracy comparable to laser scanning at a fraction of the cost. A few ground control points are still needed to give the model real-world coordinates and scale, and accuracy depends on image overlap, texture, lighting and camera quality, but the method has spread across geomorphology, archaeology, forestry, engineering and even planetary science.

### How is drone mapping used in India?

The **SVAMITVA** scheme, short for Survey of Villages Abadi and Mapping with Improvised Technology in Village Areas, was launched by the Ministry of Panchayati Raj on 24 April 2020, National Panchayati Raj Day, with the Survey of India flying drones over the **abadi**, or inhabited, areas of villages to map each property and issue legal **property cards** to owners. According to a reply in the Lok Sabha in July 2026, drone flying had been completed in about 3.31 lakh villages and about 3.24 crore property cards had been prepared, and an impact study reported more bank loans against property cards and higher local tax revenue for village councils. Officials have said the drone maps, at a scale of about 1:500, can also help plan drainage, roads and solar panels. Beyond villages, drones are used in India for mine surveys, highway and railway projects, urban mapping under liberalised geospatial rules issued in 2021, crop assessment and documenting heritage sites in 3D.

**Did you know?** Photogrammetry also maps other worlds: scientists use stereo pairs from cameras orbiting Mars, such as HiRISE, to build elevation models of craters, dunes and possible landing sites.

**Sources:** [Structure-from-Motion Photogrammetry: A Low-Cost, Effective Tool for Geoscience Applications (Geomorphology, via Northumbria University)](https://researchportal.northumbria.ac.uk/en/publications/structure-from-motion-photogrammetry-a-low-cost-effective-tool-fo/) · [SVAMITVA Scheme Progress, Lok Sabha Reply (Press Information Bureau)](https://pib.gov.in/PressReleasePage.aspx?PRID=2287265) · [Swamitva Drone Data Likely to Improve Civic Amenities in Rural Areas (Business Standard)](https://www.business-standard.com/india-news/swamitva-drone-data-likely-to-improve-civic-amenities-in-rural-areas-126011800399_1.html) · [HiRISE Digital Terrain Models (University of Arizona)](https://www.uahirise.org/dtm/) · [Structure from motion (Wikipedia)](https://en.wikipedia.org/wiki/Structure_from_motion)

**Next:** Photographs and satellite images rarely arrive ready to use: they must be corrected, enhanced and combined before analysis. How are satellite images processed into useful information?

?? In which year did India launch the SVAMITVA scheme to map village properties with drones? || 2015 || *2020 || 2024 || It was launched on National Panchayati Raj Day, 24 April 2020.
