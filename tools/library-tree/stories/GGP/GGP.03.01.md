# GGP.03.01 Spatial data quality: how good is the map in your hands?
> A farm in rural Kansas that for years received police visits, angry strangers and accusations because a database placed hundreds of millions of internet addresses at its doorstep, an army commander in 2010 who pointed to an online map to justify sending troops onto a disputed river island, and volunteers whose free world map turned out to be within a few metres of an official national survey: spatial data quality is about how closely a dataset matches the real world and how fit it is for a particular use. Every map and GIS layer contains errors; what matters is knowing how big they are and whether they matter for the task. What makes spatial data good or bad, what happens when it is wrong, and how is quality measured and communicated?

## What makes spatial data good or bad?

**Short answer:** Spatial data quality has several separate elements. **Positional accuracy** asks whether things are in the right place. **Attribute** or **thematic accuracy** asks whether their descriptions are correct. **Temporal quality** asks whether the data are up to date. **Completeness** asks whether anything is missing or extra. **Logical consistency** asks whether the data obey their own rules. **Lineage** records where the data came from and how they were made. International standards such as **ISO 19157** define these elements so that producers and users speak the same language.

### What are the core elements of quality?

- **Accuracy**: closeness to the true position, value or class in the real world.
- **Completeness**: whether all the features that should be there are present, and no extra ones.
- **Consistency and lineage**: internal rules obeyed, and a clear record of sources and processing.

### What is the difference between accuracy, precision and resolution?

These words are often confused. **Accuracy** describes how close a measurement is to the truth, while **precision** describes how finely it is recorded or how consistently it repeats; a GPS reading written to eight decimal places looks precise, but if the receiver was off by twenty metres it is not accurate. **Resolution** is the smallest detail a dataset can show, such as a satellite image with 10-metre pixels or a map at a scale of 1:50,000, on which a narrow lane may simply disappear. Accuracy is also judged against the dataset's own specification: a national road map intended for 1:250,000 is not wrong because it misses village paths, but using it to plan a village drainage scheme would be a mistake that geographers call **use error**, applying data to a purpose it was never designed for.

### Why do time and consistency matter?

Places change, so data that were accurate when collected can become wrong. A database recording a two-lane road that was widened to four lanes contains a temporal error even if every coordinate is perfect, which is why users check the **currency** of data, meaning how recently they were updated. **Logical consistency** concerns the internal rules of a dataset: district polygons should not overlap, roads should connect at junctions, rivers should flow downhill, and a district name should actually belong to the state recorded next to it. Such errors can be detected automatically by GIS software that checks **topology**, the rules of how features connect and share boundaries, even without visiting the field.

**Did you know?** Two maps of the same place can both be accurate and still disagree, because each was made for a different scale, date and purpose.

**Sources:** [Data quality and uncertainty, GIS book chapter 12 (University of Edinburgh)](https://www.geos.ed.ac.uk/%7Egisteac/gis_book_abridged/files/ch12.pdf) · [Data quality, illustrated glossary (Statistics Canada)](https://www150.statcan.gc.ca/n1/pub/92-195-x/2021001/other-autre/qua-eng.htm) · [Spatial data quality metadata (United States Forest Service)](https://www.fs.usda.gov/r6/icbemp/spatial/fgdc/data_quality/data_quality.html) · [Spatial data quality components, standards and metadata (Servigne and others, CNRS LIRIS)](https://perso.liris.cnrs.fr/sylvie.servigne/12_Servigne-EN-vSS.pdf) · [Elements of spatial data quality (Guptill and Morrison, Elsevier)](https://shop.elsevier.com/books/elements-of-spatial-data-quality/guptill/978-0-08-042432-3)

**Next:** Errors in maps are not just academic: they can send police to the wrong house or soldiers across a border. What happens when spatial data are wrong?

?? What does the lineage element of spatial data quality describe? || How accurate the positions are || *Where the data came from and how they were processed || Whether features overlap || Lineage records sources and processing steps.

## What happens when spatial data are wrong?

**Short answer:** Bad spatial data can cause real harm. A default location in an internet address database sent strangers, police and officials to a farm in Kansas for years. A boundary error in an online map was cited by Nicaragua in 2010 during a border dispute with Costa Rica. Satellite navigation errors have sent drivers into rivers and lorries into tiny lanes. These cases show why users must understand the quality and limits of the data they rely on.

### What kinds of harm can bad data cause?

- **Safety**: emergency services sent to the wrong address lose precious minutes.
- **Disputes**: wrong boundaries can inflame conflicts over land and territory.
- **Money and trust**: errors cost businesses, and people stop trusting maps that fail them.

### How did a mapping default haunt a Kansas farm?

Companies that link internet addresses to physical locations sometimes cannot tell where an address is, except that it is somewhere in the United States. For years, one such company used a default point near the geographic centre of the country for these addresses, and that point happened to fall on a farm near the town of Potwin in Kansas. As a result, hundreds of millions of internet addresses appeared to be located at the farmhouse, and when someone used one of them for fraud, threats or other wrongdoing, investigators and angry members of the public turned up at the door. In 2016, the family living there sued the company, which changed its default to the middle of a lake. The case became a classic lesson in **false precision**: a point on a map that looked exact really meant "somewhere in this country".

### How did a map error become an international incident?

In late 2010, Nicaraguan troops set up camp on a small island in the San Juan River delta claimed by Costa Rica, and a Nicaraguan commander reportedly pointed to an online map that showed the boundary in the wrong place. Google acknowledged that its border line in the area was inaccurate by up to a few kilometres and corrected it, explaining that it had relied on data from a third party. The dispute itself was rooted in old treaties and later went to the International Court of Justice, so the map did not cause it, but the episode showed how much authority people now give to digital maps. It is a reminder that boundaries, especially disputed ones, should be taken from authoritative sources, not from whatever appears on a screen.

**Did you know?** Many satellite navigation mishaps come not from GPS itself but from outdated road data, such as a ferry route drawn as a road or a bridge that has closed.

**Sources:** [Kansas family sues mapping company (Time)](https://time.com/4446838/kansas-family-sues-maxmind-mapping-company) · [How an internet mapping glitch turned this Kansas farm into digital hell (The Week)](https://theweek.com/articles/624040/how-internet-mapping-glitch-turned-kansas-farm-into-digital-hell) · [Regarding the boundary between Costa Rica and Nicaragua (Google Maps official blog)](https://maps.googleblog.com/2010/11/regarding-boundary-between-costa-rica.html) · [Nicaragua cites Google Earth to justify invading Costa Rica (Foreign Policy)](https://foreignpolicy.com/2010/11/05/nicaragua-cites-google-earth-to-justify-invading-costa-rica/) · [Using Google Maps: what you see may or may not exist (IEEE Spectrum)](https://spectrum.ieee.org/using-google-maps-what-you-see-may-or-may-not-exist)

**Next:** If every dataset contains errors, users need a way to know how large they are before trusting the data. How is spatial data quality measured and communicated?

?? Why did hundreds of millions of internet addresses appear to be at a Kansas farm? || The farm hosted a data centre || *A database used a default point there for addresses known only to be in the US || Hackers targeted the farm || It was a classic case of false precision.

## How is spatial data quality measured and communicated?

**Short answer:** Quality is measured by comparing a dataset with a more accurate **reference**, such as field surveys with high-grade GNSS, and summarising the differences with statistics like the **root mean square error (RMSE)**. Completeness is checked by counting missing and extra features, and consistency by automatic rule checks. The results are recorded in **metadata**, structured information about the data, following standards such as ISO 19115 or India's **NSDI metadata standard**, so that users can judge fitness for their purpose.

### What tools do quality checkers use?

- **Reference comparisons**: checking sample points against more accurate surveys.
- **Statistics**: RMSE and error percentages summarising how far off the data are.
- **Metadata**: a data label stating sources, dates, accuracy and limits.

### How good is volunteered map data?

Since 2004, millions of volunteers have built **OpenStreetMap**, a free, editable map of the world, raising the question of whether amateur data can be trusted. In a widely cited 2010 study, the British geographer **Mordechai (Muki) Haklay** compared OpenStreetMap roads in England with data from Ordnance Survey, the national mapping agency, and found that the positions of major roads were on average within about six metres, good enough for many uses. But completeness varied: wealthier urban areas were mapped in great detail, while poorer and rural areas had gaps. Later studies in many countries, including India, found similar patterns, and humanitarian mapping projects now deliberately target under-mapped places. The lesson is that quality depends on place and purpose, and must be measured rather than assumed.

### Why does metadata matter?

**Metadata** is often described as data about data: it records who made a dataset, when, from which sources, with what coordinate system, at what scale and with what known accuracy and limitations. Without it, a user cannot tell whether a layer of village boundaries is from a 1970s paper map or a recent drone survey, or whether its coordinates are on WGS 84 or an old Indian datum. In the United States, the Federal Geographic Data Committee published a metadata standard in the 1990s, and the international **ISO 19115** standard followed; India's **National Spatial Data Infrastructure** has published its own metadata standard so that government geospatial data can be found, compared and shared. Good metadata turns data from a mystery into a resource that others can trust and reuse.

**Did you know?** OpenStreetMap was started in 2004 by Steve Coast, then a student in London, partly because official map data in Britain were expensive to use.

**Sources:** [How good is volunteered geographical information? A comparative study of OpenStreetMap and Ordnance Survey (Haklay, Environment and Planning B, SAGE)](https://journals.sagepub.com/doi/10.1068/b35097) · [Comparison of the accuracy of OpenStreetMap for Ireland with Google Maps and Bing Maps (Ciepluch and others, Maynooth University)](https://mural.maynoothuniversity.ie/id/eprint/2476/1/Accuracy2010-Ciepluch-Submitted.pdf) · [NSDI metadata standard version 2.0 (National Spatial Data Infrastructure, India)](https://ssdi.jk.gov.in/profiles/dkan/themes/nuboot_radix/templates/page/homepage/NSDI%20Metadata%20Standard%20Version-2.0.pdf) · [FGDC technical guidance on metadata (Federal Geographic Data Committee)](https://www.fgdc.gov/metadata/technical-guidance/metadata/fgdc-technical-guidance-datagov-geoplatform-ngda.pdf) · [Geospatial metadata (Wikipedia)](https://en.wikipedia.org/wiki/Geospatial_metadata)

**Next:** Once data are collected and checked, they must be stored so that millions of features can be searched in a fraction of a second. How do spatial databases store and search geographic data?

?? Which statistic is commonly used to summarise positional error against a reference? || Median income || *Root mean square error (RMSE) || Population density || RMSE summarises the size of differences from the reference.
