# GGP.03.04 GIS software and workflows: from mainframes to notebooks and the cloud
> A British-born geographer working for the Canadian government in the 1960s who coined the phrase "geographic information system", a Harvard laboratory where students first drew maps on computer printers, a husband and wife who founded a small consultancy in California in 1969 that grew into the world's biggest GIS company, and a volunteer who in 2002 started a free desktop program now used in classrooms and government offices across India: GIS software is the toolkit that turns geographic data into maps and answers. Its history runs from room-sized mainframes to laptops, phones, code notebooks and cloud platforms. How did GIS software begin, what are today's main tools, and how do modern GIS workflows make analysis repeatable and shareable?

## How did GIS software begin?

**Short answer:** GIS was born in the 1960s, when computers first became powerful enough to store and analyse maps. In 1963, **Roger Tomlinson** began a national land inventory system for the Canadian government and coined the term "geographic information system", earning the title "father of GIS". In 1965, **Howard Fisher** founded the Harvard Laboratory for Computer Graphics and Spatial Analysis, which trained many pioneers. In 1969, **Jack and Laura Dangermond** founded the company that became **Esri**, whose ARC/INFO software of 1982 brought GIS to many organisations.

### What were the key milestones?

- **1960s**: Canada's land inventory system and Harvard's laboratory create the first GIS ideas and tools.
- **1980s**: commercial desktop and workstation GIS, and the open-source GRASS GIS, spread to agencies and universities.
- **2000s onward**: free web maps, open-source desktop GIS and cloud platforms bring GIS to everyone.

### What problem did the first GIS solve?

In the early 1960s, Canada wanted to inventory its vast land, its soils, forests, farming potential, wildlife and recreation, to plan its rural development. Mapping this by hand would have required thousands of people measuring areas on paper maps for years. Tomlinson proposed storing the maps in a computer so that areas could be measured and layers combined automatically, and the resulting **Canada Geographic Information System** introduced ideas still used today, such as separating map geometry from attribute tables and scanning maps into digital form. At Harvard, researchers built programs such as SYMAP that printed maps using typewriter characters, and later ODYSSEY, an influential early vector GIS. These projects established that maps could be treated as data, which opened the door to analysis on a scale no paper method could match.

### How did GIS spread beyond specialists?

Through the 1970s and 1980s, GIS ran on expensive minicomputers and workstations used mainly by governments, the military, utilities and universities. Esri released **ARC/INFO** in 1982, and the United States Army Corps of Engineers developed **GRASS GIS**, which later became free, open-source software. Desktop programs in the 1990s made GIS available on ordinary office computers. The launch of free online maps and virtual globes in the mid-2000s showed hundreds of millions of people what digital maps could do, and smartphones with GNSS turned everyone into a potential data collector. Today GIS skills are taught in schools and used in fields from public health and agriculture to retail and journalism.

**Did you know?** Tomlinson estimated that measuring Canada's land inventory by hand would have needed hundreds of skilled workers for years, a cost that the computer system was designed to avoid.

**Sources:** [History of GIS (Esri)](https://esri.com/en-us/what-is-gis/history-of-gis) · [Roger Tomlinson, 1933 to 2014 (American Association of Geographers)](https://www.aag.org/memorial/roger-tomlinson-1933-2014/) · [Roger Tomlinson develops the first true operational GIS (History of Information)](https://www.historyofinformation.com/detail.php?id=3780) · [The unlikely history of the origins of modern maps (Smithsonian Magazine)](https://www.smithsonianmag.com/history/unlikely-history-origins-modern-maps-180951617/) · [Digital maps and GIS history (Utah Geospatial Resource Center)](https://gis.utah.gov/digital-maps-gis-history)

**Next:** Today's GIS users can choose among commercial suites, free open-source programs and online platforms, each with its strengths. What are today's main GIS tools?

?? Who coined the term geographic information system and is called the father of GIS? || Howard Fisher || *Roger Tomlinson || Jack Dangermond || Tomlinson began Canada's land inventory system in 1963.

## What are today's main GIS tools?

**Short answer:** GIS software falls into a few families. **Commercial desktop and enterprise suites**, led by Esri's **ArcGIS**, offer integrated tools, support and cloud services. **Free and open-source** programs, especially **QGIS**, **GRASS GIS** and libraries such as **GDAL** and **PostGIS**, provide powerful alternatives at no licence cost. **Web and cloud platforms**, such as ArcGIS Online and Google Earth Engine, let users analyse data in a browser. Many organisations mix all three.

### What are the main families of GIS tools?

- **Commercial suites**: ArcGIS and others, with support, training and integrated cloud services.
- **Open source**: QGIS, GRASS GIS, GDAL, PostGIS and GeoServer, free to use and change.
- **Cloud platforms**: browser-based mapping and analysis on huge data collections.

### How did open-source GIS grow?

Open-source GIS grew from a handful of volunteer projects into a mature ecosystem. **GRASS GIS** was developed by the United States Army Corps of Engineers from 1982 and later released to the public; **MapServer**, for publishing maps on the web, began in 1994; the **GDAL** library for reading and converting hundreds of raster and vector formats started in 1998 and now sits inside almost every GIS program, commercial ones included; and **PostGIS** arrived in 2001. In 2002, the American developer **Gary Sherman** began **QGIS**, originally called Quantum GIS, as a simple viewer for his own data; it reached version 1.0 in 2009 and is now a full-featured desktop GIS translated into dozens of languages, including Hindi. In 2006, many of these projects came together under the **Open Source Geospatial Foundation (OSGeo)**, which supports their development and organises the annual FOSS4G conference.

### Why do organisations choose one tool or another?

The choice depends on cost, skills, data and support. Commercial suites offer polished interfaces, training, technical support and tight integration across desktop, server, mobile and cloud, which large agencies and companies often value. Open-source tools cost nothing to install, can be inspected and modified, and avoid dependence on a single vendor, which makes them attractive to universities, non-profits, small businesses and governments in developing countries; in India, QGIS is widely used in teaching, research and many state government projects. Most professionals now work across both worlds, because file formats and web services follow shared standards from the Open Geospatial Consortium. Increasingly, the most important skill is not knowing one program but understanding the concepts behind them.

**Did you know?** QGIS releases are named after places, often the towns that hosted its developer meetings, such as Wroclaw, Pisa and Hannover.

**Sources:** [Open source GIS history (OSGeo wiki)](https://wiki.osgeo.org/wiki/Open_Source_GIS_History) · [Open source desktop GIS software (Penn State University, GEOG 489)](https://courses.ems.psu.edu/geog489/book/export/html/1747) · [Godfather of QGIS: Gary Sherman (xyHt)](https://xyht.com/spatial-itgis/godfather-of-qgis) · [Humble beginnings, world-changing applications: a history of open source GIS (The New Stack)](https://thenewstack.io/humble-beginnings-world-changing-applications-history-open-source-gis/) · [QGIS (Wikipedia)](https://en.wikipedia.org/wiki/QGIS)

**Next:** Clicking through menus works for one map, but research and government work need analyses that others can check and repeat. How do modern GIS workflows make analysis repeatable and shareable?

?? Who started QGIS in 2002? || Roger Tomlinson || *Gary Sherman || Danie Krige || QGIS began as a simple viewer for Sherman's own data.

## How do modern GIS workflows make analysis repeatable and shareable?

**Short answer:** Modern GIS work increasingly happens in **scripts** and **notebooks** rather than through menus alone. Languages such as **Python**, with libraries like GeoPandas and rasterio, and **R**, with packages like sf and terra, let analysts write down every step so that it can be rerun, checked and shared. Visual **model builders** chain tools without code. **Cloud platforms** run analyses over whole archives of satellite images, and **version control** tracks changes over time.

### What makes a GIS workflow reproducible?

- **Scripts or models**: every step recorded, not just remembered.
- **Documented data**: sources, versions and coordinate systems written down.
- **Shared code and environments**: others can rerun the analysis and get the same result.

### Why does reproducibility matter in GIS?

A map produced by dozens of manual clicks, such as clipping, buffering, joining and classifying, is hard to check and almost impossible to repeat exactly a year later when new data arrive. Data editors at economics and social science journals now publish guidance asking authors to provide the code, data and steps needed to regenerate their maps and figures, because errors in hidden steps can change conclusions. Writing analysis as a script makes each choice visible, from the coordinate system to the classification breaks, and lets reviewers rerun everything. Computational **notebooks**, which mix code, results and explanation in one document, have become popular for teaching and research, and researchers have studied how they can make geographic analysis more transparent while noting challenges such as large data and changing software versions.

### How is the cloud changing GIS?

Satellite archives now hold petabytes of imagery, far too much to download to a laptop. Cloud platforms such as **Google Earth Engine**, launched in 2010, store decades of Landsat, Sentinel and other data alongside computing power, so users can write a short script to map forest loss or crop health across a whole country in minutes. Commercial suites have moved online too, with Esri launching ArcGIS Online in 2012, and new **cloud-native formats** let programs read just the part of a huge file they need over the internet. In India, ISRO's Bhuvan and other portals provide imagery and services, and a growing community of analysts uses free tools and cloud platforms for agriculture, disaster and urban studies. The challenge now is less access to tools than the skills to use them wisely.

**Did you know?** Many GIS programs, including QGIS and ArcGIS, can record the steps you click through and turn them into a script, a handy bridge from menus to code.

**Sources:** [Guidance on reproducible GIS analysis (Social Science Data Editors)](https://social-science-data-editors.github.io/guidance/Guidance/guidance-reproducible-gis-analysis.html) · [The geospatial landscape (The Carpentries, Geospatial Python lesson)](https://carpentries-incubator.github.io/geospatial-python/04-geo-landscape.html) · [GIS and computational notebooks (arXiv)](https://arxiv.org/pdf/2101.00351) · [Spatial data science languages: commonalities and needs (arXiv)](https://arxiv.org/html/2503.16686v1) · [Reproducible research with spatial data, workshop slides (Dartmouth College)](https://rcweb.dartmouth.edu/homes/f002d69/workshops//slidedecks/ReproducibleResearchSpatialData20201018.pdf)

**Next:** Behind many GIS analyses lies a statistical question: is a pattern real or just chance? How do spatial statistics find clusters, hotspots and patterns in geographic data?

?? Which cloud platform, launched in 2010, lets users analyse decades of satellite imagery with short scripts? || QGIS || *Google Earth Engine || GRASS GIS || It stores Landsat, Sentinel and other archives alongside computing power.
