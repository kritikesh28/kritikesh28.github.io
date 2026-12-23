# GGP.07.02 Lidar and radar remote sensing: seeing through forests, clouds and darkness
> Archaeologists who in 2012 flew a laser scanner over the jungle near Angkor and found the streets of a lost medieval city beneath the trees, a NASA laser on the International Space Station that measures the height of the world's forests, a joint Indian and American radar satellite launched in July 2025 that maps almost all of Earth's land and ice twice every 12 days, and radar images showing that the Himalayan town of Joshimath sank by about 5.4 centimetres in just 12 days in early 2023: lidar and radar are **active** remote sensing methods that send out their own pulses of light or microwaves and measure what comes back, so they can map the height of the ground and trees, see through clouds and work by night. How does lidar map the ground and forests in three dimensions, how does radar see through clouds and darkness, and how can radar measure ground movements of a few millimetres?

## How does lidar map the ground and forests in three dimensions?

**Short answer:** **Lidar**, short for light detection and ranging, fires rapid pulses of laser light at the ground and times how long each pulse takes to return. Since light travels at a known speed, each echo gives a precise distance, and with satellite positioning and motion sensors on the aircraft every echo becomes a point with known coordinates, building a dense **point cloud**. Because some light slips through gaps in leaves, lidar records several **returns** from each pulse, from the treetop down to the ground, so it can map both the **bare earth** beneath forests and the height and structure of the trees. In space, NASA's **ICESat-2** and **GEDI** missions, both launched in 2018, carry lidars that measure ice sheets and forests.

### What can lidar measure?

- **Terrain**: digital terrain models of the bare ground, even under forest cover.
- **Surfaces and structures**: digital surface models of buildings, power lines, bridges and roads.
- **Vegetation**: canopy height, layers and the amount of wood and carbon in forests.

### How does airborne lidar work?

An airborne laser scanner, mounted on an aeroplane, helicopter or drone, sweeps its beam from side to side while the aircraft flies in overlapping strips, firing hundreds of thousands of pulses every second. A **GNSS** receiver records the aircraft's position and an **inertial measurement unit** records its tilt, so each return can be placed accurately on the ground, often to within about 10 centimetres in height. Software sorts the points into classes such as ground, vegetation, buildings and water, and subtracting the **digital terrain model** of the ground from the **digital surface model** of the tops of objects gives the height of trees and buildings. Lidar is now used to map flood plains and coasts, plan roads and railways, inspect power lines, measure stockpiles in mines and estimate forest carbon, and the United States Geological Survey's **3D Elevation Program** aims to cover the whole country with high-quality lidar. Some systems use green light that passes through clear water to map shallow sea floors and river beds.

### How has lidar changed archaeology and Earth science?

In 2012 a team led by archaeologist **Damian Evans** flew an airborne lidar over the forests of Cambodia, and their 2013 paper in the Proceedings of the National Academy of Sciences revealed the street grid, ponds and temples of **Mahendraparvata**, an early capital of the Khmer Empire on the Phnom Kulen plateau, as well as a vast urban landscape around **Angkor** hidden beneath the trees. Similar surveys have revealed thousands of Maya structures in Central America. From space, NASA's **ICESat-2**, launched in September 2018, fires 10,000 green laser pulses a second to measure changes in the height of ice sheets, sea ice, forests and lakes, while **GEDI**, installed on the **International Space Station** in December 2018, was designed to measure the height and vertical structure of forests across the tropics and temperate zones. Together with radar and optical images, these measurements help scientists estimate how much carbon the world's forests store and how fast ice is being lost.

**Did you know?** Lidar can reveal ancient roads and fields beneath a dense forest because even a small fraction of laser pulses slipping through gaps in the leaves is enough to map the ground below.

**Sources:** [GEDI Launched to International Space Station (NASA Earthdata)](https://www.earthdata.nasa.gov/news/gedi-launched-international-space-station) · [Uncovering Archaeological Landscapes at Angkor Using Lidar (Proceedings of the National Academy of Sciences, via HAL)](https://hal.archives-ouvertes.fr/hal-03026484) · [3D Elevation Program (US Geological Survey)](https://www.usgs.gov/3d-elevation-program) · [ICESat-2 (NASA Goddard Space Flight Center)](https://icesat-2.gsfc.nasa.gov/) · [Lidar (Wikipedia)](https://en.wikipedia.org/wiki/Lidar)

**Next:** Lasers cannot see through clouds, and much of the tropics and the monsoon world is cloudy for months. How does radar see through clouds and darkness?

?? Which NASA lidar, installed on the International Space Station in 2018, was designed to measure forest height and structure? || ICESat-2 || *GEDI || NISAR || GEDI maps the 3D structure of forests across the tropics and temperate zones.

## How does radar see through clouds and darkness?

**Short answer:** **Imaging radar** sends pulses of **microwaves** from the side of an aircraft or satellite and records the strength and timing of the echoes, called **backscatter**. Because microwaves pass through clouds, smoke and rain and radar supplies its own energy, it works day and night in any weather. **Synthetic aperture radar**, or **SAR**, uses the motion of the satellite to simulate a very long antenna, giving sharp images from space. Europe's **Sentinel-1** satellites have provided free C-band radar images since 2014, ISRO has flown **RISAT** and **EOS-04** radar satellites, and the NASA and ISRO **NISAR** satellite, launched on 30 July 2025, carries both L-band and S-band radars.

### What affects how radar images look?

- **Wavelength**: short X and C bands bounce off leaves, while longer L band reaches branches and the ground.
- **Surface roughness and shape**: smooth water looks dark, while buildings reflect strongly and look bright.
- **Moisture and polarisation**: wet soils and vegetation reflect more, and different polarisations reveal different structures.

### How does synthetic aperture radar work?

A radar's sharpness depends on the length of its antenna compared with its wavelength, and an antenna long enough to give fine detail from orbit would be kilometres long. SAR solves this by recording echoes from the same ground point over many positions as the satellite moves, then combining them with computer processing as if they had come from one giant antenna, an idea developed in the 1950s. The first civilian radar satellite, NASA's **Seasat**, flew in 1978, followed by Europe's ERS, Canada's RADARSAT, Japan's ALOS, and India's **RISAT-1** in 2012 and **EOS-04** in 2022. Radar images are used to map floods under monsoon clouds, track oil spills and ships, monitor rice paddies whose flooded fields give a distinctive signal, measure soil moisture, follow the movement of glaciers and sea ice, and detect deforestation in cloudy rainforests. Because radar images record geometry and roughness rather than colour, they look grainy and unfamiliar, so interpreting them takes training.

### What is NISAR and why does it matter?

**NISAR**, the NASA and ISRO Synthetic Aperture Radar mission, was launched on ISRO's **GSLV-F16** rocket from Sriharikota on 30 July 2025, the first satellite built jointly by the two agencies. NASA supplied the **L-band** radar, with a wavelength of about 25 centimetres, and ISRO the **S-band** radar, about 10 centimetres, both sharing a 12-metre mesh reflector, and together they image almost all of Earth's land and ice surfaces twice every 12 days. NISAR is designed to detect changes of less than a centimetre in the ground, ice and vegetation, supporting studies of earthquakes, volcanoes, landslides, glaciers, forests, crops and soil moisture. At a ceremony marking one year in orbit in August 2026, ISRO presented a national map of forest above-ground biomass and a map of active rabi crop cover made from its S-band data, while NASA highlighted L-band observations of ecosystems, ice and the solid Earth.

**Did you know?** Flooded rice paddies give radar a distinctive double bounce, as microwaves reflect off the water and then off the rice stems, which helps map rice crops even under monsoon clouds.

**Sources:** [ISRO and NASA Celebrate One Successful Year of NISAR Mission on Orbit (ISRO)](https://www.isro.gov.in/ISRO%5FEN/one_successful_year_of_NISAR.html) · [5 Things to Know About Powerful New U.S.-India Satellite NISAR (NASA Jet Propulsion Laboratory)](https://www.jpl.nasa.gov/news/5-things-to-know-about-powerful-new-us-india-satellite-nisar/) · [What is SAR? (NASA Earthdata)](https://www.earthdata.nasa.gov/learn/what-is-sar) · [Sentinel-1 (European Space Agency)](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1) · [Synthetic-aperture radar (Wikipedia)](https://en.wikipedia.org/wiki/Synthetic-aperture_radar)

**Next:** Radar records not only how strong an echo is but also the exact phase of the returning wave, which changes if the ground moves even slightly. How can radar measure ground movements of a few millimetres?

?? Which two radar bands does the NASA and ISRO NISAR satellite carry? || C band and X band || *L band and S band || Ka band and Ku band || NASA supplied the L-band radar and ISRO the S-band radar.

## How can radar measure ground movements of a few millimetres?

**Short answer:** **Interferometric SAR**, or **InSAR**, compares the **phase** of radar waves in two images of the same place taken from nearly the same position at different times. Any movement of the ground towards or away from the satellite shifts the phase, producing coloured fringes in an **interferogram**, each fringe marking a few centimetres of motion, and careful processing can detect millimetres. In 1993 **Didier Massonnet** and colleagues used it to map the ground shift caused by the 1992 Landers earthquake in California, and InSAR now tracks earthquakes, volcanoes, landslides, sinking cities and glaciers. In January 2023 ISRO's National Remote Sensing Centre used Sentinel-1 data to show that **Joshimath** had sunk by about 5.4 centimetres in 12 days.

### What can InSAR measure?

- **Elevation**: two images taken at the same time from slightly different positions give height maps.
- **Sudden movement**: ground shifts from earthquakes, volcanic eruptions and landslides.
- **Slow movement**: subsidence from groundwater pumping, mining or soft ground, and creeping slopes and glaciers.

### How did InSAR map the whole Earth's topography?

If two radar antennas view the ground at the same moment from slightly different positions, the phase difference depends on the height of the ground, just as two eyes see depth. In February 2000 the space shuttle **Endeavour** flew the **Shuttle Radar Topography Mission**, with one radar antenna in its cargo bay and a second at the end of a 60-metre mast, and in 11 days it mapped the elevation of about 80 percent of Earth's land surface, between about 60 degrees north and 56 degrees south. Its digital elevation model, released free of charge, became one of the most widely used datasets in geography, hydrology and engineering, including across India. Germany's **TanDEM-X** mission later flew two radar satellites in close formation to produce an even more detailed global elevation model. When the same technique is applied to images taken weeks or months apart, the change in phase reveals how much the ground has moved, after removing the effects of topography and the atmosphere.

### How is InSAR used to monitor hazards in India?

When cracks spread through homes and roads in the Himalayan town of **Joshimath** in Uttarakhand in late 2022 and early 2023, ISRO's National Remote Sensing Centre processed **Sentinel-1** radar images with differential InSAR and reported that the town had subsided by about 5.4 centimetres between 27 December 2022 and 8 January 2023, after slower sinking of about 9 centimetres between April and November 2022, and it compared the results with high-resolution **Cartosat-2S** images. Researchers have used InSAR to measure land subsidence from heavy groundwater pumping in parts of Delhi and the National Capital Region, slope movements along Himalayan highways and hydropower sites, and ground deformation in coal mining areas such as Jharia. Techniques such as **persistent scatterer InSAR**, which follow stable reflectors like buildings and rocks across dozens of images, can now track movements of a few millimetres a year, and NISAR's frequent L-band and S-band images are expected to make such monitoring routine across India.

**Did you know?** In the Landers interferogram published in 1993, each coloured fringe represented about 28 millimetres of ground motion towards or away from the ERS-1 satellite, half its radar wavelength.

**Sources:** [The Displacement Field of the Landers Earthquake Mapped by Radar Interferometry (Nature)](https://www.nature.com/articles/364138a0) · [Shuttle Radar Topography Mission (NASA Jet Propulsion Laboratory)](https://www2.jpl.nasa.gov/srtm/) · [In 12 Days, Joshimath Sank 5.4 cm, Reveals ISRO Report (Deccan Herald)](https://www.deccanherald.com/india/in-12-days-joshimath-sank-54-cm-reveals-isro-report-1180648.html) · [InSAR: Satellite-Based Technique Captures Overall Deformation Picture (US Geological Survey)](https://www.usgs.gov/programs/VHP/insar-satellite-based-technique-captures-overall-deformation-picture) · [Interferometric synthetic-aperture radar (Wikipedia)](https://en.wikipedia.org/wiki/Interferometric_synthetic-aperture_radar)

**Next:** Long before lasers and radar, mapmakers measured the land from overlapping photographs taken from the air. How does photogrammetry turn photographs into accurate maps and 3D models?

?? According to ISRO's analysis of Sentinel-1 radar images, about how much did Joshimath sink between 27 December 2022 and 8 January 2023? || About 0.5 centimetres || *About 5.4 centimetres || About 54 centimetres || Differential InSAR showed rapid sinking after slower subsidence of about 9 centimetres from April to November 2022.
