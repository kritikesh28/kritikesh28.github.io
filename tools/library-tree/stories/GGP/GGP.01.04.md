# GGP.01.04 Thematic mapping: turning data into pictures of places
> A French engineer who in 1826 shaded the regions of France from light to dark to show where children went to school, a Prussian explorer who in 1817 joined places of equal temperature with curving lines, a world map that swells India and shrinks Canada when countries are sized by population, and an Indian organisation in Kolkata founded to draw the nation's atlas: thematic maps show the pattern of one subject, such as population, rainfall, literacy or disease, across space. Unlike general reference maps, which show roads, rivers and borders, they are built to answer the question "where is there more or less of this?". What kinds of thematic maps are there, how do mapmakers turn numbers into colours and symbols without misleading, and how do thematic maps shape decisions?

## What kinds of thematic maps are there?

**Short answer:** Thematic maps come in a handful of classic types, each suited to a different kind of data. **Choropleth** maps shade whole areas such as states or districts. **Proportional symbol** maps scale circles to quantities at places. **Dot density** maps scatter dots to show distribution. **Isopleth** or isoline maps join points of equal value with lines. **Cartograms** resize areas by a variable. Choosing the right type depends on whether the data are counts or rates, and on whether the phenomenon is tied to areas, points or a continuous surface.

### What are the main types?

- **Choropleth**: areas shaded by a rate, such as literacy rate by district.
- **Proportional symbol**: circles sized by a total, such as city populations.
- **Isopleth**: lines of equal value over a smooth surface, such as temperature or rainfall.

### Where did choropleth and isoline maps begin?

In 1826, the French mathematician and engineer **Charles Dupin** published a map of France in which each département was shaded from white to black according to the level of schooling, the darker areas having fewer children in school. It is generally regarded as the first **choropleth** map, and it revealed a striking divide between the better-schooled north and the less-schooled south of France, a pattern that sparked debate about education policy. A few years earlier, in 1817, the Prussian naturalist **Alexander von Humboldt** drew lines connecting places with the same average temperature, which he called **isotherms**. His diagram showed that temperature does not follow lines of latitude neatly, and isolines have since become standard for mapping temperature, rainfall, air pressure, elevation and pollution.

### How do dot density maps and cartograms work?

A **dot density** map places one dot for a fixed number of people or things, for example one dot for every thousand farmers, so that clusters and empty areas stand out at a glance. Dot maps famously helped the London doctor John Snow link cholera deaths to a water pump in 1854. A **cartogram** goes further by deliberately distorting the map: each country or region is resized according to a value such as population, wealth or carbon emissions, while keeping its rough shape and position. The **Worldmapper** project, led by geographers including Danny Dorling and the physicist Mark Newman, has produced hundreds of world cartograms; on its population map, India and China swell enormously while Canada, Russia and Australia shrink, giving a vivid picture of where people actually live.

**Did you know?** Dupin called his creation a "carte figurative", a figurative map, because it showed an idea, the spread of schooling, rather than physical features.

**Sources:** [Thematic maps (Penn State University, GEOG 160)](https://courses.ems.psu.edu/geog160/node/1716) · [Types of thematic maps (Centers for Disease Control and Prevention)](https://www.cdc.gov/dhdsp/maps/gisx/resources/thematic-maps.html) · [The first choroplethic map (History of Information)](https://historyofinformation.com/detail.php?id=4632) · [Discover the new Worldmapper (Worldmapper)](https://archive.worldmapper.org/about.html) · [Thematic map (Wikipedia)](https://en.wikipedia.org/wiki/Thematic_map)

**Next:** Shading districts sounds simple, but the way numbers are grouped into colours can make the same data tell very different stories. How do mapmakers turn numbers into colours without misleading?

?? Which thematic map type resizes countries according to a value such as population? || Isopleth map || *Cartogram || Dot density map || Cartograms deliberately distort area to show a variable.

## How do mapmakers turn numbers into colours without misleading?

**Short answer:** Good thematic maps follow a few rules. Choropleth maps should show **rates or densities**, such as people per square kilometre, not raw totals, because large areas would otherwise look important just for being large. Data are grouped into a few **classes** using methods such as **equal interval**, **quantile** or **natural breaks**, and each method can change the pattern readers see. Colours should follow a logical **sequence**, light for low and dark for high, and mapmakers must remember that the **boundaries** chosen can themselves shape the result.

### What are the key rules of good thematic mapping?

- **Normalise the data**: map percentages or densities, not raw counts, on choropleths.
- **Choose classes carefully**: five to seven classes are usually enough for readers.
- **Use sensible colours**: sequential schemes for low to high, diverging schemes around a middle value.

### How do classification methods change the map?

Imagine mapping literacy rates for India's districts. An **equal interval** classification divides the range into classes of equal width, such as 40 to 50, 50 to 60 percent and so on, which is easy to read but may put most districts in one or two classes. A **quantile** classification puts the same number of districts in each class, so every colour appears equally often, but very different values can end up in the same class. The **natural breaks** method, developed by the American cartographer **George Jenks** in the 1960s, places class boundaries at gaps in the data, grouping similar values together. Because each method can make a region look better or worse, honest mapmakers choose deliberately, show the class ranges in the legend, and sometimes try several methods before publishing.

### What is the modifiable areal unit problem?

The same data can produce different patterns depending on the boundaries used to aggregate them, a puzzle geographers call the **modifiable areal unit problem**, studied in depth by the British geographer Stan Openshaw. Mapping disease rates by state may hide hotspots that become obvious at the district or village level, while redrawing boundaries at the same level can change which areas appear high or low. A related trap is the **ecological fallacy**, assuming that a pattern found for areas applies to every individual within them. Colour choices matter too: tools such as **ColorBrewer**, created by the cartographer Cynthia Brewer, offer tested colour schemes that print well and remain readable for people with colour vision deficiency.

**Did you know?** A choropleth map of total population would make Rajasthan, India's largest state by area, look far more dominant than a map of population density, where small states like Bihar stand out.

**Sources:** [Making choropleth maps (Penn State University, GEOG 486)](https://courses.ems.psu.edu/geog486/node/881) · [Data classification (Essentials of Geographic Information Systems, Saylor Academy)](https://saylordotorg.github.io/text_essentials-of-geographic-information-systems/s10-03-data-classification.html) · [Choropleth classification methods (data.europa.eu, Publications Office of the European Union)](https://data.europa.eu/apps/data-visualisation-guide/choropleth-classification-methods) · [Classification of data (SAGE Encyclopedia of Geographic Information Science)](https://sk.sagepub.com/ency/edvol/embed/geoinfoscience/chpt/classification-data) · [Data classification for choropleth maps (Esri StoryMaps)](https://storymaps.arcgis.com/stories/871fe556c40b4d40b7a465c6f135ac88)

**Next:** Thematic maps are not just pictures: governments, health workers and planners use them every day to decide where to build, spend and act. How do thematic maps shape decisions?

?? Why should a choropleth map usually show rates or densities rather than raw totals? || Raw totals are always wrong || *Large areas would otherwise look important just for being large || Rates are easier to colour || Normalising removes the effect of area size.

## How do thematic maps shape decisions?

**Short answer:** Thematic maps turn tables of statistics into patterns that people can grasp in seconds, which makes them powerful tools for **planning**, **public health**, **elections** and **disaster response**. In India, the **Census** and the **National Atlas and Thematic Mapping Organisation (NATMO)** in Kolkata publish thematic maps of population, literacy, agriculture and more. Because maps are persuasive, they can also mislead, so readers need to check the data, classes and boundaries behind them.

### Where are thematic maps used?

- **Public health**: mapping disease cases to target vaccination and clean water.
- **Planning and policy**: showing where schools, hospitals or roads are most needed.
- **Elections and the economy**: results, incomes and jobs by district or constituency.

### What does India's national atlas organisation do?

India's national thematic mapping agency began in **1956** as the National Atlas Organisation, founded under the geographer **Shiba Prasad Chatterjee**, and was later renamed the **National Atlas and Thematic Mapping Organisation (NATMO)**. Based in Kolkata and working under the Department of Science and Technology, it prepares the National Atlas of India and thematic maps on subjects such as population, agriculture, climate, tourism and transport. In recent years, NATMO has opened much of its spatial data through an online geoportal, called Manchitran, and has produced tactile maps for visually impaired readers. Alongside it, the **Census of India** publishes atlases showing district-level patterns of literacy, sex ratio and household amenities, which researchers and governments use to identify regions needing attention.

### How can thematic maps mislead, and how do we read them wisely?

Because a single map can carry great authority, choices hidden in its making can push readers toward a conclusion. Raw totals instead of rates, unusual class breaks, dramatic colours, or carefully chosen boundaries can exaggerate or hide a problem. The American geographer **Mark Monmonier**, in his book *How to Lie with Maps*, showed how even honest mapmakers must simplify, and how dishonest ones can exploit that need. Wise readers ask a few questions: what exactly is being measured, is it a total or a rate, how were the classes chosen, how large are the areas, and how current are the data. During the COVID-19 pandemic, dashboards of cases per person rather than total cases helped many people make fairer comparisons between places of very different sizes.

**Did you know?** NATMO has produced Braille atlases so that visually impaired students can feel the outlines of India's states and rivers with their fingertips.

**Sources:** [An introduction to NATMO (National Atlas and Thematic Mapping Organisation)](https://portal.natmo.gov.in/en/about/an-introduction.html) · [Prof. Shiba Prasad Chatterjee, our founder director (NATMO)](https://portal.natmo.gov.in/en/about/our-founder-director.html) · [NATMO helps liberalise geospatial data through geo-portal Manchitran (Department of Science and Technology)](https://dst.gov.in/natmo-pioneer-thematic-mapping-services-helps-liberalize-geospatial-data-through-geo-portal) · [NATMO makes spatial data accessible for visually impaired, virtual tourists (Department of Science and Technology)](https://dst.gov.in/natmo-makes-spatial-data-accessible-visually-impaired-virtual-tourists) · [India grows, Canada disappears: mapping countries by population (NPR)](https://www.npr.org/sections/goatsandsoda/2015/01/28/381971608/india-grows-russia-shrinks-mapping-countries-by-population)

**Next:** Every map, thematic or not, rests on a hidden framework that tells us exactly where each point on Earth lies. What are coordinate reference systems, and how do they locate every place on Earth?

?? Which Indian organisation, based in Kolkata, prepares the National Atlas of India? || Survey of India || *NATMO || ISRO || NATMO began in 1956 as the National Atlas Organisation.
