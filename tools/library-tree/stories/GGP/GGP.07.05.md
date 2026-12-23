# GGP.07.05 Spectral signatures and indices: how light reveals vegetation, water and cities
> A team at Texas A&M University that in the early 1970s combined two Landsat bands into a simple ratio to follow the green wave of spring across the Great Plains, an Indian drought monitoring system that has used that ratio since 1990 to warn of failing kharif crops, a 2019 NASA-backed study finding that India's greening since 2000 came mostly from farmland, and an Indian hyperspectral satellite launched in 2018 that splits light into many narrow colours: spectral signatures are the characteristic patterns in which different materials reflect and absorb light across wavelengths, and spectral indices are simple formulas that turn those patterns into numbers measuring vegetation, water, built-up land, burned areas and snow. What are spectral signatures, how do indices such as NDVI turn reflected light into measurements, and how are spectral indices and hyperspectral data used in India and the world?

## What are spectral signatures?

**Short answer:** A **spectral signature** is a curve showing how much light a material reflects at each wavelength, from visible light through the **near-infrared** and **shortwave infrared**. Healthy vegetation absorbs blue and red light for photosynthesis, reflects a little green, and then reflects strongly in the near-infrared, with a steep rise called the **red edge**; water reflects little and absorbs almost all near-infrared light; dry soil reflects more as wavelength increases; and snow is very bright in visible light but dark in the shortwave infrared. Scientists collect these curves in **spectral libraries**, such as the US Geological Survey's library of thousands of minerals, plants and materials.

### What controls a material's spectral signature?

- **Pigments and chemistry**: chlorophyll, minerals, iron and clays absorb particular wavelengths.
- **Structure**: leaf cells, soil grains and snow crystals scatter light in characteristic ways.
- **Water content**: moisture lowers reflectance, especially in the shortwave infrared.

### Why does vegetation have such a distinctive signature?

Chlorophyll in leaves absorbs strongly in the blue and red parts of the spectrum, the light that powers photosynthesis, and reflects somewhat more green, which is why plants look green to us. At around 700 nanometres, just beyond red, reflectance rises sharply, the **red edge**, because the air spaces and cell walls inside a leaf's spongy layer scatter near-infrared light, and a healthy leaf may reflect half or more of the near-infrared light that reaches it. When plants are stressed by drought, disease or nutrient shortage, chlorophyll declines and the leaf's internal structure changes, so red reflectance rises, near-infrared reflectance falls and the red edge shifts towards shorter wavelengths, often before the change is visible to the eye. In the **shortwave infrared**, water in leaves absorbs light at around 1,450 and 1,940 nanometres, so these bands reveal how much moisture vegetation holds. These contrasts are why satellites from Landsat to Sentinel-2 carry red, near-infrared and shortwave infrared bands, and why Sentinel-2 added several narrow **red-edge** bands.

### How are spectral signatures of soil, water, rocks and snow used?

Clear, deep water reflects only a little blue and green light and almost nothing in the near-infrared, so it appears dark in infrared images, while muddy or algae-rich water reflects more in green and red, allowing scientists to map sediment and algal blooms. Bare soils usually reflect more light as wavelength increases, with darker curves when the soil is wet or rich in organic matter. Minerals have **absorption features** at particular wavelengths, such as clays and micas near 2,200 nanometres and iron oxides in the visible and near-infrared, so geologists use them to map rocks and ores from aircraft and satellites. Snow and ice are bright in visible light but absorb strongly in the shortwave infrared, unlike clouds, which helps separate snow from cloud. The US Geological Survey's **Spectral Library Version 7**, published in 2017, and NASA's **ECOSTRESS spectral library** provide laboratory and field measurements of thousands of materials against which image spectra can be compared.

**Did you know?** A healthy green leaf reflects much more near-infrared than green light, so if our eyes could see near-infrared, forests would look far brighter than grass-green.

**Sources:** [USGS Spectral Library Version 7 (US Geological Survey)](https://pubs.usgs.gov/publication/ds1035) · [Measuring Vegetation: Normalized Difference Vegetation Index (NASA Earth Observatory)](https://earthobservatory.nasa.gov/features/MeasuringVegetation/measuring_vegetation_2.php) · [ECOSTRESS Spectral Library (NASA Jet Propulsion Laboratory)](https://speclib.jpl.nasa.gov/) · [AVIRIS: Airborne Visible/Infrared Imaging Spectrometer (NASA Jet Propulsion Laboratory)](https://aviris.jpl.nasa.gov/) · [Red edge (Wikipedia)](https://en.wikipedia.org/wiki/Red_edge)

**Next:** Comparing full curves is powerful but complex, so scientists often reduce them to a few telling numbers. How do indices such as NDVI turn reflected light into measurements?

?? What is the sharp rise in vegetation reflectance just beyond red light, at about 700 nanometres, called? || The blue shift || *The red edge || The water band || It is caused by the leaf's internal structure scattering near-infrared light.

## How do indices such as NDVI turn reflected light into measurements?

**Short answer:** A **spectral index** combines two or more bands in a formula that highlights one kind of surface. The best known, the **Normalized Difference Vegetation Index**, or **NDVI**, subtracts red reflectance from near-infrared reflectance and divides by their sum, giving values from minus 1 to plus 1, with dense green vegetation around 0.8 to 0.9, bare ground near zero and water usually negative. NDVI was introduced by **J. W. Rouse** and colleagues in the early 1970s using Landsat data and popularised by **Compton Tucker** in 1979. Other **normalized difference** indices measure water (**NDWI** and **MNDWI**), built-up land (**NDBI**), burned areas (**NBR**) and snow (**NDSI**).

### Which spectral indices are most widely used?

- **Vegetation**: NDVI, the Enhanced Vegetation Index and the Soil-Adjusted Vegetation Index.
- **Water and moisture**: NDWI using green and near-infrared, and MNDWI using green and shortwave infrared.
- **Built-up, fire and snow**: NDBI for cities, NBR for burn scars and NDSI for snow cover.

### How does NDVI work, and what are its limits?

Because healthy vegetation reflects strongly in the near-infrared and weakly in red, the difference between the two bands is large for green plants and small for soil, rock or water, and dividing by the sum makes the index less sensitive to changes in illumination, terrain shadows and the sun's angle. NDVI is closely related to how much green leaf area and photosynthetic activity a pixel contains, so long records from the AVHRR sensors since 1981, MODIS since 2000 and Landsat and Sentinel-2 are used to track crop growth, droughts, the length of growing seasons and long-term greening or browning. But NDVI has known limits: it **saturates** over dense forests, so it cannot tell a thick canopy from a very thick one; bare soil brightness affects it where plants are sparse; and haze and clouds lower its values. The **Soil-Adjusted Vegetation Index**, proposed by **Alfredo Huete** in 1988, adds a correction for soil, and the **Enhanced Vegetation Index**, developed for MODIS and described in 2002, uses the blue band to reduce atmospheric effects and stays sensitive over dense forests.

### How do indices map water, cities and fires?

In 1996 **Stuart McFeeters** proposed the **Normalized Difference Water Index**, comparing green and near-infrared bands, because water reflects green light but absorbs near-infrared, making open water stand out from soil and vegetation. In 2006 **Hanqiu Xu** published a **modified NDWI** using the shortwave infrared instead of near-infrared, which better separates water from built-up land, an important improvement for mapping lakes and rivers in cities. The **Normalized Difference Built-up Index**, proposed in 2003, uses the fact that built-up surfaces reflect more shortwave infrared than near-infrared, though it can confuse cities with bare soil. The **Normalized Burn Ratio** compares near-infrared and shortwave infrared to map fresh burn scars and their severity, and the **Normalized Difference Snow Index** separates snow from cloud using green and shortwave infrared. The US Geological Survey now provides several of these indices as ready-made products derived from Landsat surface reflectance.

**Did you know?** NDVI values near 0.9 mark the densest green vegetation, but even a thick tropical forest rarely goes higher because the index saturates.

**Sources:** [Measuring Vegetation (NASA Earth Observatory)](https://earthobservatory.nasa.gov/features/MeasuringVegetation) · [The Use of the Normalized Difference Water Index in the Delineation of Open Water Features (International Journal of Remote Sensing, via NASA ADS)](https://ui.adsabs.harvard.edu/abs/1996IJRS...17.1425M/abstract) · [Modification of Normalised Difference Water Index to Enhance Open Water Features in Remotely Sensed Imagery (International Journal of Remote Sensing, via Ingenta)](https://www.ingentaconnect.com/content/tandf/tres/2006/00000027/00000014/art00014) · [Landsat Surface Reflectance-Derived Spectral Indices (US Geological Survey)](https://www.usgs.gov/landsat-missions/landsat-surface-reflectance-derived-spectral-indices) · [Normalized difference vegetation index (Wikipedia)](https://en.wikipedia.org/wiki/Normalized_difference_vegetation_index)

**Next:** Indices become powerful when they are calculated every few days over whole countries and decades. How are spectral indices and hyperspectral data used in India and the world?

?? Which two bands does NDVI compare? || Blue and green || *Red and near-infrared || Green and shortwave infrared || NDVI equals near-infrared minus red, divided by near-infrared plus red.

## How are spectral indices and hyperspectral data used in India and the world?

**Short answer:** Spectral indices are used to monitor **drought**, forecast **crop production**, track **forest health**, map **floods and water bodies**, measure **urban growth** and study the global carbon cycle. India's **National Agricultural Drought Assessment and Monitoring System**, run by the National Remote Sensing Centre, has used NDVI and NDWI since 1990 to assess kharif drought district by district. A 2019 study led by **Chi Chen** found from NASA's MODIS data that China and India accounted for about a third of the world's greening since 2000, with 82 percent of India's greening coming from croplands. **Hyperspectral** sensors, such as ISRO's **HySIS** launched in 2018, record many narrow, contiguous bands, revealing details that indices miss.

### What do spectral indices help monitor?

- **Farms and food**: crop condition, sowing progress, drought and yield forecasts.
- **Forests and ecosystems**: greening and browning, forest fires and the length of growing seasons.
- **Water and cities**: surface water, floods, reservoir levels and the spread of built-up land.

### How does India use indices to watch crops and drought?

Begun towards the end of 1986 and made operational in 1990, India's drought monitoring system used daily NOAA AVHRR images and later Indian sensors such as AWiFS on **Resourcesat** to compare each district's NDVI and NDWI with normal years, issuing "watch", "alert" and "normal" assessments from June to August and declaring mild, moderate or severe agricultural drought in September and October, which state governments use in drought declarations and relief. The **Mahalanobis National Crop Forecast Centre**, set up in 2012 under the Ministry of Agriculture, uses satellite data and indices to forecast the area and production of major crops such as rice, wheat, cotton and mustard before harvest. Chen and colleagues' 2019 study, using MODIS data from 2000 to 2017, found that the world's green leaf area grew by about 5 percent, roughly the area of the Amazon rainforest, and that India's greening came mostly from **multiple cropping** made possible by irrigation and fertilisers, while China's came mainly from tree planting, raising questions about groundwater depletion and the sustainability of this green.

### What can hyperspectral sensors add?

Ordinary multispectral sensors record a handful of broad bands, while **hyperspectral** or **imaging spectroscopy** sensors record a continuous spectrum in hundreds of narrow bands for every pixel, so they can identify minerals, plant species, crop diseases, water quality and pollutants from their detailed spectral signatures. NASA's airborne **AVIRIS**, flying since the late 1980s, pioneered the technique, and its next-generation version was flown over India in a joint ISRO and NASA campaign in 2015 and 2016. ISRO launched its **HyperSpectral Imaging Satellite**, HySIS, on 29 November 2018 to study Earth's surface in the visible, near-infrared and shortwave infrared, and other hyperspectral satellites include Italy's **PRISMA**, launched in 2019, and Germany's **EnMAP**, launched in 2022. Handling the huge volumes of data and correcting them precisely remain challenges, but hyperspectral imaging, combined with machine learning, is opening new ways to monitor soils, crops, forests and the environment.

**Did you know?** According to the 2019 study, India and China together hold only about 9 percent of the world's vegetated land but accounted for about a third of its greening since 2000.

**Sources:** [Agricultural Drought Monitoring (National Remote Sensing Centre)](https://www.nrsc.gov.in/sites/default/files/pdf/ebooks/Chap_13_AgricultureDroughtMonitoring.pdf) · [China and India Lead the Way in Greening (NASA Earth Observatory)](https://science.nasa.gov/earth/earth-observatory/china-and-india-lead-the-way-in-greening-144540/) · [China and India Lead in Greening of the World through Land-Use Management (Nature Sustainability)](https://www.nature.com/articles/s41893-019-0220-7) · [PSLV-C43 HysIS Mission (ISRO)](https://www.isro.gov.in/ISRO_EN/PSLV_C43_HysIS_Mission.html) · [EnMAP Hyperspectral Satellite Mission (German Aerospace Center)](https://www.enmap.org/)

**Next:** Satellite indices are now a key tool for watching habitats and the species that depend on them, but deciding which places to protect is a science of its own. How do conservationists plan which places to protect?

?? According to the 2019 study using MODIS data, roughly what share of India's greening since 2000 came from croplands? || About 20 percent || *About 82 percent || About 100 percent || China's greening came mainly from forests, while India's came mostly from intensive multiple cropping.
