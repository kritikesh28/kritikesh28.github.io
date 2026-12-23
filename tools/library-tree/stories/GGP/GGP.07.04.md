# GGP.07.04 Satellite image processing: from raw pixels to useful information
> Two American researchers who in 1976 noticed crop pixels tracing the shape of a tasselled cap as fields grew and ripened, a 2012 algorithm that finds clouds and their shadows in Landsat images automatically, the opening of the Landsat archive in 2008 that turned a few thousand paid scene sales a year into more than 160 million free downloads, and a 2013 world forest map built from more than 650,000 Landsat scenes on cloud computers: satellite image processing is the set of methods that turn the raw numbers recorded by a satellite into corrected, enhanced and combined images from which people can measure the Earth. How are raw satellite images corrected before use, how are images enhanced and transformed to reveal what matters, and how has cloud computing changed the processing of satellite images?

## How are raw satellite images corrected before use?

**Short answer:** A satellite sensor records each pixel as a **digital number**, a measure of brightness that is affected by the sensor, the sun's angle, the atmosphere, the terrain and the satellite's motion. Before analysis, images go through **radiometric calibration**, which converts digital numbers into physical **radiance** and then **reflectance**; **atmospheric correction**, which removes the haze and scattering of the air to estimate **surface reflectance**; **geometric correction**, which places every pixel in its true position on a map; and **cloud masking**, which flags clouds and their shadows. Agencies now supply many images already processed in this way as **analysis ready data**, such as the United States Geological Survey's Landsat **Collection 2**.

### What distorts a raw satellite image?

- **The sensor and the sun**: detector differences, sensor ageing and the sun's changing angle.
- **The atmosphere**: haze, water vapour, smoke and clouds that scatter and absorb light.
- **Geometry**: the Earth's curvature and rotation, terrain relief and the satellite's tilt and motion.

### How do radiometric and atmospheric corrections work?

Every sensor is calibrated before launch and monitored in orbit, using onboard lamps, views of the sun or moon and stable desert sites, so that its digital numbers can be converted into **radiance**, the energy reaching the sensor. Dividing by the energy arriving from the sun, after allowing for the sun's angle and the Earth's distance from it, gives **top-of-atmosphere reflectance**, which makes images from different days and seasons more comparable. But light also passes twice through the atmosphere, which scatters blue light strongly and adds haze, so **atmospheric correction** uses physical models of scattering and absorption, information on aerosols and water vapour, and sometimes dark objects such as deep water, to estimate **surface reflectance**, the fraction of light reflected by the ground itself. Since 2020 the United States Geological Survey's Landsat Collection 2 has offered global surface reflectance and surface temperature products, and Europe's **Sentinel-2** satellites, launched from 2015, supply surface reflectance in 13 spectral bands at resolutions of 10 to 60 metres. Consistent surface reflectance is essential for comparing images over decades and for combining data from different satellites.

### How are images placed on the map and cleaned of clouds?

**Geometric correction** removes distortions caused by the satellite's position and tilt, the Earth's rotation and curvature and the relief of the land, using precise orbit data, **ground control points** and a digital elevation model to produce **orthorectified** images in which every pixel sits in its correct map position, so images from different dates line up exactly. Clouds are a constant problem, since at any moment roughly two-thirds of the Earth is covered by cloud, and in monsoon India many optical images are unusable for months. The **Fmask** algorithm, published by **Zhe Zhu** and **Curtis Woodcock** in 2012, uses the brightness, temperature and spectral properties of clouds, then matches each cloud with its shadow using the sun's angle and the cloud's estimated height, and it was adopted to produce cloud masks for Landsat data. Analysts then combine the cloud-free parts of many images into **composites**, such as the greenest or median value for each pixel over a season, to build seamless maps of large regions.

**Did you know?** Because blue light scatters most in the atmosphere, uncorrected satellite images often look hazy and bluish, the same effect that makes the sky blue.

**Sources:** [Landsat Collection 2 (US Geological Survey)](https://www.usgs.gov/landsat-missions/landsat-collection-2) · [Object-Based Cloud and Cloud Shadow Detection in Landsat Imagery (Remote Sensing of Environment, via University of Connecticut)](https://gerslab.cahnr.uconn.edu/wp-content/uploads/sites/2514/2021/06/Object-based-cloud-and-cloud-shadow-detection-in-Landsat-imagery.pdf) · [Sentinel-2 (European Space Agency)](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2) · [Bhoonidhi Earth Observation Data Hub (National Remote Sensing Centre)](https://bhoonidhi.nrsc.gov.in/) · [Orthophoto (Wikipedia)](https://en.wikipedia.org/wiki/Orthophoto)

**Next:** Once images are corrected, analysts still need to bring out the features they care about, from crops to floods. How are images enhanced and transformed to reveal what matters?

?? Which step estimates the reflectance of the ground by removing the effects of haze and scattering in the air? || Geometric correction || *Atmospheric correction || Cloud masking || It turns top-of-atmosphere reflectance into surface reflectance using models of the atmosphere.

## How are images enhanced and transformed to reveal what matters?

**Short answer:** **Image enhancement** makes features easier to see, by **stretching contrast**, combining bands into **colour composites**, sharpening detail with **pan-sharpening** and smoothing or sharpening with **spatial filters**. **Image transformations** compress the information in many bands into a few meaningful ones, such as **principal components** or the **tasselled cap** devised by **R. J. Kauth** and **G. S. Thomas** in 1976, and **change detection** compares images over time to find where the land has changed. In a standard **false colour composite**, healthy vegetation appears bright red because plants reflect strongly in the near-infrared.

### Which enhancements do analysts use most?

- **Contrast stretching**: spreading pixel values across the full range of brightness so details stand out.
- **Colour composites**: assigning three bands to red, green and blue, in natural or false colour.
- **Pan-sharpening and filtering**: merging a sharp panchromatic band with colour bands, and smoothing or enhancing edges.

### Why do false colour images show plants in red?

A natural colour composite puts the red, green and blue bands in their own colours, so the image looks as our eyes would see it. A **standard false colour composite** instead shows the **near-infrared** band as red, the red band as green and the green band as blue. Because healthy leaves absorb red light for photosynthesis but reflect near-infrared strongly, vegetation appears in shades of bright red, while water, which absorbs near-infrared, looks dark blue or black, and bare soil and cities look grey, brown or cyan. This combination, used since the early Landsat years and in colour infrared aerial photographs before that, makes it easy to tell forests from crops, healthy fields from stressed ones and flooded areas from dry land. **Pan-sharpening** merges the sharp black-and-white **panchromatic** band, such as the 15 metre band on Landsat 8 and 9, with the coarser 30 metre colour bands to give a sharper colour image, while **spatial filters** smooth noise or highlight edges such as roads, rivers and geological faults.

### How do transformations and change detection work?

Neighbouring bands are often highly correlated, so **principal component analysis** rotates the data to produce new, uncorrelated bands in which the first few components hold most of the information. Kauth and Thomas, studying Landsat images of farmland, noticed that as crops grew and ripened, pixels traced a shape in spectral space that looked like a **tasselled cap**, and they defined fixed combinations of bands, now called **brightness**, **greenness** and **wetness**, that summarise soil, vegetation and moisture. **Change detection** finds where land cover has changed, by subtracting or comparing images from two dates, by comparing two classified maps, or by analysing long **time series** of images to detect sudden changes such as deforestation or floods and gradual changes such as forest regrowth or urban spread. Time series methods developed since about 2010 use every available cloud-free Landsat image of a pixel, sometimes hundreds over several decades, to model its seasonal pattern and flag when it breaks from that pattern.

**Did you know?** The tasselled cap got its name because, when plotted, the spread of crop pixels over a growing season looked like a knitted cap with a tassel on top.

**Sources:** [The Tasselled Cap: A Graphic Description of the Spectral-Temporal Development of Agricultural Crops as Seen by Landsat (Purdue University LARS Symposium)](https://docs.lib.purdue.edu/lars_symp/159) · [How to Interpret a False-Color Satellite Image (NASA Earth Observatory)](https://earthobservatory.nasa.gov/features/FalseColor) · [What Are the Band Designations for the Landsat Satellites? (US Geological Survey)](https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites) · [Remote sensing (Britannica)](https://www.britannica.com/technology/remote-sensing) · [Tasseled cap transformation (Wikipedia)](https://en.wikipedia.org/wiki/Tasseled_cap_transformation)

**Next:** Processing thousands of images over decades once required supercomputers, but now much of it happens in the cloud. How has cloud computing changed the processing of satellite images?

?? In a standard false colour composite, what colour does healthy vegetation appear? || Green || *Bright red || Dark blue || The near-infrared band, which leaves reflect strongly, is shown as red.

## How has cloud computing changed the processing of satellite images?

**Short answer:** Two changes transformed satellite image processing in the 2010s: **free and open data** and **cloud computing**. The United States Geological Survey made the whole **Landsat archive** free in 2008, and Europe's **Copernicus** programme made Sentinel data free from 2014. Platforms such as **Google Earth Engine**, described in a 2017 paper by **Noel Gorelick** and colleagues, let anyone analyse petabytes of images on remote servers without downloading them, while **data cubes** organise images as ready-to-analyse stacks through time. In India, the National Remote Sensing Centre shares data through the **Bhuvan** and **Bhoonidhi** portals.

### What has open, cloud-based processing made possible?

- **Global maps**: forest change, surface water, cropland and settlements mapped for the whole planet.
- **Long time series**: decades of images analysed pixel by pixel to track change.
- **Wider access**: students, governments and small organisations can work with satellite data at little cost.

### How did free Landsat data change science?

Before 2008 Landsat scenes cost hundreds to thousands of dollars each, and sales of Landsat 7 images peaked at about 19,000 scenes a year. After the United States Geological Survey announced in April 2008 that the archive would be free, downloads soared: more than 86,000 scenes were downloaded in the first year, a million by August 2009, and more than 160 million by the mid-2020s. Researchers could now use every image of a place rather than one or two carefully chosen ones, which made long time series and continental and global mapping possible. In 2013 a team led by **Matthew Hansen** used Google Earth Engine to process 654,178 Landsat scenes into the first high-resolution global map of forest loss and gain from 2000 to 2012, published in the journal Science, and the **Global Forest Watch** platform has updated such maps every year since. Europe's free Sentinel data, with their finer detail and more frequent visits, added to this flood of open imagery.

### How do platforms such as Earth Engine and Bhuvan work?

**Google Earth Engine**, launched around 2010, stores a vast catalogue of satellite images, climate data and maps on Google's servers and lets users write short programs in JavaScript or Python that run in parallel across many computers, so a task such as making a cloud-free national composite can take minutes instead of weeks. Other platforms include **Microsoft Planetary Computer**, **Amazon Web Services** open data, Europe's **Copernicus Data Space Ecosystem** and the **Open Data Cube**, used by **Digital Earth Australia** and **Digital Earth Africa**, which organise images into analysis ready stacks. In India, ISRO's **Bhuvan** geoportal provides maps, thematic layers and free satellite data, and the **Bhoonidhi** portal of the National Remote Sensing Centre serves images from Indian satellites such as Resourcesat and Cartosat, many of them free, supporting work in agriculture, water, forests, disasters and planning. Critics note that dependence on a few large companies' platforms raises questions about long-term access, data sovereignty and transparency, so many agencies also invest in their own processing systems.

**Did you know?** The 2013 global forest map used 654,178 Landsat scenes, a job that, according to Google, would have taken a single computer about 15 years but was completed in a few days on Earth Engine.

**Sources:** [Fifteen Years of Open Data Allows Advancements in Landsat Use and Research (US Geological Survey)](https://www.usgs.gov/landsat-missions/news/fifteen-years-open-data-allows-advancements-landsat-use-and-research) · [Google Earth Engine: Planetary-Scale Geospatial Analysis for Everyone (Remote Sensing of Environment, via Google Research)](https://research.google/pubs/google-earth-engine-planetary-scale-geospatial-analysis-for-everyone/) · [Open Data Cube](https://www.opendatacube.org/) · [Bhuvan Geoportal (ISRO National Remote Sensing Centre)](https://bhuvan.nrsc.gov.in/) · [Google Earth Engine (Wikipedia)](https://en.wikipedia.org/wiki/Google_Earth_Engine)

**Next:** Behind every satellite image lies a simple fact: different materials reflect different wavelengths of light in characteristic ways. What are spectral signatures, and how do indices such as NDVI measure vegetation, water and cities?

?? In which year did the United States Geological Survey make the Landsat archive free? || 1972 || *2008 || 2015 || Downloads rose from a few thousand paid scenes a year to more than 160 million free downloads.
