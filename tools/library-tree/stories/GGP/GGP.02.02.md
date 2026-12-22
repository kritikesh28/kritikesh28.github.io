# GGP.02.02 Geodetic datums: measuring the true shape of the Earth
> A British surveyor who in 1802 began measuring India triangle by triangle with a half-tonne theodolite, a peak first called Peak XV whose height was announced in 1856 as 29,002 feet, a stretch of ocean south of India where sea level sits more than a hundred metres lower than the planet's smooth average shape, and a whole continent that had to update its official coordinates by 1.8 metres because it keeps drifting: geodetic datums are the reference models that tie coordinates to the real, lumpy and moving Earth. Every latitude, longitude and height on a map is measured from one. What is a geodetic datum and why does the Earth's shape matter, how was India measured, and why do datums keep changing?

## What is a geodetic datum, and why does the Earth's shape matter?

**Short answer:** The Earth is not a perfect sphere. Its spin makes it bulge at the equator, so it is better modelled as a slightly flattened sphere called an **ellipsoid**. A **geodetic datum** fixes such an ellipsoid in a precise position relative to the Earth, so that latitudes and longitudes can be measured on it. Heights are measured from a different surface, the **geoid**, which follows global mean sea level and is shaped by gravity. The world's most widely used datum today is **WGS 84**, the system behind GPS.

### What are the three surfaces geodesists use?

- **The topographic surface**: the real ground, with mountains, valleys and ocean floors.
- **The geoid**: a lumpy surface of equal gravity potential, close to mean sea level.
- **The ellipsoid**: a smooth mathematical shape used to calculate latitude and longitude.

### How flattened is the Earth?

The idea that the Earth bulges at the equator goes back to Isaac Newton, and French expeditions to Lapland and Peru in the 1730s confirmed it by showing that a degree of latitude is longer near the poles than near the equator. The **WGS 84** ellipsoid has an equatorial radius of 6,378,137 metres and is flattened by about one part in 298, so the polar radius is roughly 21 kilometres shorter. For centuries, different countries chose different ellipsoids that best fitted their own territory, and anchored them to a starting point on the ground, creating local datums that worked well at home but did not match each other. Modern **geocentric** datums such as WGS 84 are instead centred on the Earth's centre of mass, which satellites orbit, so they fit the whole planet reasonably well.

### Why do the geoid and the ellipsoid differ?

Because mass is unevenly spread inside the Earth, gravity varies slightly from place to place, and the geoid rises and falls by up to about a hundred metres above or below the ellipsoid. The deepest dip lies in the **Indian Ocean Geoid Low**, south of India, where the geoid sits more than a hundred metres below the ellipsoid; researchers at the Indian Institute of Science have linked it to hot, less dense material deep in the mantle. These undulations matter because a GPS receiver measures height above the ellipsoid, while engineers, flood planners and mountaineers need height above mean sea level. To convert between the two, surveyors use a **geoid model**, a detailed map of geoid heights built from gravity measurements on land, at sea and from satellites.

**Did you know?** Water flows downhill relative to the geoid, not the ellipsoid, which is why canals and drainage are designed using heights above mean sea level.

**Sources:** [Ellipsoids (Penn State University, The Nature of Geographic Information)](https://courses.ems.psu.edu/natureofgeoinfo/web/node/1684) · [The geoid, ellipsoid, spheroid and datum, and how they are related (Esri ArcGIS help)](https://resources.arcgis.com/en/help/main/10.2/003r/003r00000003000000.htm) · [Frequently asked questions: datums (NOAA National Geodetic Survey)](https://geodesy.noaa.gov/datums/faq.shtml) · [Seismologists search for the Indian Ocean's missing mass (Eos, American Geophysical Union)](https://eos.org/science-updates/seismologists-search-for-the-indian-oceans-missing-mass) · [The Indian Ocean geoid low and mantle plumes (Ghosh and others, Geophysical Research Letters, IISc)](https://ceas.iisc.ac.in/~aghosh/Ghosh_grl17.pdf)

**Next:** Long before satellites, surveyors had to measure the Earth's curve on foot, and one of the greatest such efforts took place across India. How was India measured?

?? Which surface follows global mean sea level and is shaped by gravity? || The ellipsoid || *The geoid || The graticule || Heights above sea level are measured from the geoid.

## How was India measured?

**Short answer:** In 1802, the British surveyor **William Lambton** began the **Great Trigonometrical Survey** of India near Madras, now Chennai, measuring a precise baseline and then building chains of triangles across the country. His successor **George Everest** extended a long north-south chain, the **Great Arc**, from the southern tip of India toward the Himalaya. From these measurements came the **Everest ellipsoid** of 1830 and the **Indian datum**, centred on a station at **Kalianpur** in present-day Madhya Pradesh, which served South Asian maps for well over a century.

### What made the survey possible?

- **Baselines**: carefully measured straight lines, the starting length of each triangle chain.
- **Triangulation**: measuring angles from hilltop to hilltop to calculate unknown distances.
- **Astronomical observations**: star sightings that fixed the latitude of key stations.

### How did the Great Arc reveal the Earth's shape?

Lambton's team measured angles with a giant theodolite weighing about half a tonne, carried by many porters and hoisted onto towers and temple tops to see over trees and haze. The **Great Arc** ran roughly along the meridian of 78 degrees east, for about 2,400 kilometres from near Kanyakumari toward the Himalayan foothills, and it took decades of work through heat, monsoons and malaria. Because a degree of latitude changes length as the Earth curves, comparing measured distances with star-based latitudes along the arc allowed Everest to calculate the size and flattening of the ellipsoid that best fitted India. The **Everest 1830** ellipsoid was more curved than the global average shape, reflecting how local datums were tuned to their own regions.

### How did the survey measure the world's highest peak?

As the triangle chains reached northern India, surveyors measured the angles to distant Himalayan peaks from stations on the plains. In 1852, computations by the Survey's chief computer, the Bengali mathematician **Radhanath Sikdar**, showed that a peak catalogued as **Peak XV** was higher than any other known mountain, and in 1856 its height was announced as 29,002 feet. The peak was later named after George Everest, though he had argued that local names should be used. Measuring a mountain's height depends on the vertical datum and on corrections for light bending in the air, and in 2020 Nepal and China jointly announced an official height of **8,848.86 metres**, using GNSS receivers carried to the summit and gravity measurements to model the geoid.

**Did you know?** Lambton died in 1823 while still at work on the survey, in a village in central India, more than twenty years after he began.

**Sources:** [Lambton's trigonometrical survey of India (EBSCO Research Starters)](https://www.ebsco.com/research-starters/history/lambtons-trigonometrical-survey-india) · [White paper on geodetic infrastructure (Survey of India)](https://surveyofindia.gov.in/webroot/UserFiles/files/White_paper_on_Geodetic_Infrastructure_15052024%281%29.pdf) · [New height of Mount Everest announced by China and Nepal (National Geographic)](https://www.nationalgeographic.com/science/article/new-height-of-mount-everest-announced-by-china-and-nepal) · [Everest gets a growth spurt as China and Nepal revise official elevation (NPR)](https://www.npr.org/2020/12/08/944152693/everest-gets-a-growth-spurt-as-china-nepal-revise-official-elevation-upward) · [Great Trigonometrical Survey (Wikipedia)](https://en.wikipedia.org/wiki/Great_Trigonometrical_Survey)

**Next:** Even the best datum does not stay right forever, because the ground itself is moving beneath our feet. Why do datums keep changing?

?? Who began the Great Trigonometrical Survey of India in 1802? || George Everest || *William Lambton || Radhanath Sikdar || Everest later succeeded Lambton and extended the Great Arc.

## Why do datums keep changing?

**Short answer:** Datums change for two main reasons. Better measurements, especially from satellites, reveal the Earth's shape more accurately, so old local datums are replaced by global ones. And the continents themselves move on **tectonic plates** by several centimetres a year, so fixed coordinates slowly drift away from the ground they describe. Countries therefore update their datums, as North America did from **NAD27** to **NAD83**, and as Australia did with **GDA2020**, and surveyors use **datum transformations** to convert old coordinates to new ones.

### What drives datum updates?

- **Better science**: satellite geodesy gives a more accurate global shape and centre.
- **Moving plates**: continents shift by a few centimetres every year.
- **Earthquakes**: large quakes can suddenly move the ground by metres.

### How do moving continents affect coordinates?

The Australian plate moves north-east by about seven centimetres a year, one of the fastest continental motions on Earth. Australia's previous datum, GDA94, was fixed to the positions of 1994, so by the late 2010s the continent had moved about 1.8 metres away from its official coordinates, a gap large enough to confuse driverless tractors, drones and other precise GPS uses. In 2017, Australia adopted the **Geocentric Datum of Australia 2020 (GDA2020)**, shifting official coordinates by about 1.8 metres, and it is also building a time-dependent reference frame that tracks the motion continuously. The Indian plate is also moving north-east by several centimetres a year as it pushes into Asia, which slowly raises the Himalaya and means that Indian coordinates on fixed datums also drift over time.

### How are old and new datums connected?

When the United States replaced the North American Datum of 1927, which was based on an ellipsoid fixed to a point in Kansas, with the geocentric NAD83, coordinates for the same point shifted by tens of metres in many places. Surveyors convert between datums using **datum transformations**: simple ones shift, rotate and scale coordinates using a few parameters, while more accurate ones use grids of local corrections that capture the distortions of old networks. Global science relies on the **International Terrestrial Reference Frame**, built from satellite positioning, laser ranging and radio telescopes, against which national datums and WGS 84 are aligned. For a map reader, the lesson is simple: always know the datum, because a coordinate without one is incomplete.

**Did you know?** The great Japanese earthquake of March 2011 moved parts of north-east Japan several metres eastward, forcing the country to recalculate the official coordinates of survey points across the region.

**Sources:** [Australia officially moves 1.8 metres north-east (Geoscience Australia)](https://www.ga.gov.au/news/news-archive/australia-officially-moves-1.8-metres-northeast) · [Geocentric Datum of Australia 2020 (Geoscience Australia)](https://www.ga.gov.au/scientific-topics/positioning-navigation/geodesy/datums-projections/gda2020) · [GDA2020 (Intergovernmental Committee on Surveying and Mapping)](https://icsm.gov.au/gda2020) · [Datum transformations (Penn State University, The Nature of Geographic Information)](https://courses.ems.psu.edu/natureofgeoinfo/web/node/1688) · [Australia on the move: how GPS keeps up with a continent in constant motion (The Conversation)](https://theconversation.edu.au/australia-on-the-move-how-gps-keeps-up-with-a-continent-in-constant-motion-71883)

**Next:** Today we rarely measure triangles from hilltops, because satellites circling 20,000 kilometres overhead can tell us where we are within centimetres. How do global navigation satellite systems like GPS and India's NavIC work?

?? Why did Australia need a new datum, GDA2020? || The continent shrank || *The continent drifted about 1.8 metres from its 1994 coordinates || Its old maps were lost || The Australian plate moves about 7 cm a year.
