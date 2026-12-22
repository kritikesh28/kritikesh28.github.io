# GGP.01.03 Map projections: flattening the round Earth
> A Flemish mapmaker who in 1569 drew a world map that let sailors steer by straight lines but made Greenland look as big as Africa, a German historian who in 1973 called that map unfair to the global South, Boston schools that swapped their classroom maps in 2017, and a mathematician who proved in 1827 that no flat map can ever show a sphere without distortion: map projections are the mathematical methods for turning the curved surface of the Earth into a flat map. Every projection must stretch or squash something, so choosing one means deciding what to keep true, such as shapes, areas, distances or directions. Why must every flat map distort the Earth, what do conformal and equal-area projections preserve, and how do mapmakers choose the right projection?

## Why must every flat map distort the Earth?

**Short answer:** You cannot flatten an orange peel without tearing or stretching it, and the same is true of the Earth. In 1827, the German mathematician **Carl Friedrich Gauss** proved that a sphere's surface cannot be laid flat without distortion. Map projections handle this by projecting the globe onto a shape that can be unrolled flat, a **developable surface**: a **cylinder**, a **cone** or a **plane**. Each family keeps distortion low in some places and lets it grow elsewhere.

### What are the three main families of projections?

- **Cylindrical**: the globe is wrapped in a cylinder, good near the equator, such as the Mercator.
- **Conic**: a cone touches the globe along a line of latitude, good for mid-latitude countries.
- **Azimuthal or planar**: a flat plane touches the globe at one point, good around the poles.

### How do developable surfaces work?

A **developable surface** is one that can be unrolled flat without stretching, like a paper tube or a party hat. Mapmakers imagine light shining from inside a transparent globe and casting its outlines onto such a surface, or, more often, they use mathematical formulas that convert each latitude and longitude into x and y coordinates. Where the surface touches the globe, along a line or at a point, the map has no distortion; this is called the **standard line** or **standard point**. Distortion increases with distance from it, so a cylinder touching the equator gives an accurate tropics but stretched polar regions, while a cone touching the globe at two latitudes, called a **secant** cone, spreads accuracy across a band of mid-latitudes, which is why conic projections suit countries such as India or the United States that stretch more east-west than north-south.

### How can we see distortion on a map?

In the nineteenth century, the French mathematician **Nicolas Auguste Tissot** devised a clever tool, now called **Tissot's indicatrix**: imagine drawing identical small circles all over a globe, then projecting them onto the map. Where the circles stay circles but change size, the projection preserves shapes but distorts area; where they become ellipses of the same area, it preserves area but distorts shapes; and where they become larger, flattened ellipses, both are distorted. On a Mercator map the circles grow enormous toward the poles, while on equal-area maps they stretch into long ovals. Modern GIS software can compute distortion at every point, helping mapmakers judge whether a projection suits a particular area and purpose.

**Did you know?** Gauss called his result the Theorema Egregium, Latin for "remarkable theorem", and it also explains why bending a slice of pizza along its crust keeps it from flopping.

**Sources:** [Classifying projection methods (Penn State University, The Nature of Geographic Information)](https://courses.ems.psu.edu/natureofgeoinfo/web/node/1907) · [The three main families of map projections (MathWorks)](https://www.mathworks.com/help/map/the-three-main-families-of-map-projections.html) · [Projection types (Esri ArcGIS help)](https://resources.arcgis.com/en/help/main/10.2/003r/003r0000000r000000.htm) · [Characteristics of projections (Penn State University, GEOG 486)](https://courses.ems.psu.edu/geog486/book/export/html/855) · [Theorema Egregium (Wikipedia)](https://en.wikipedia.org/wiki/Theorema_Egregium)

**Next:** Since no map can keep everything true, the most famous projections each sacrifice one property to keep another. What do conformal and equal-area projections preserve?

?? Which developable surface is best suited to countries that stretch east-west in the mid-latitudes? || A plane || *A cone || A cube || A secant cone spreads accuracy across a band of latitudes.

## What do conformal and equal-area projections preserve?

**Short answer:** **Conformal** projections keep local **shapes and angles** correct, so small features look right and compass directions are true, but they distort size, often hugely. The **Mercator** projection of 1569 is the most famous. **Equal-area** projections keep every region's **area** in correct proportion, so they are fair for comparing sizes, but they distort shapes. The **Gall-Peters** projection, promoted in the 1970s, and the **Equal Earth** projection of 2018 are well-known equal-area maps.

### What is the trade-off between conformal and equal-area maps?

- **Conformal maps**: true shapes and angles locally, good for navigation and street maps.
- **Equal-area maps**: true relative sizes, good for maps of population, forests or farmland.
- **Neither can be both**: no map can preserve shape and area at the same time.

### Why did Mercator's map dominate for centuries?

In 1569, the Flemish cartographer **Gerardus Mercator** published a world map designed for sailors. On it, any line of constant compass bearing, called a **rhumb line**, appears as a straight line, so a navigator could draw a straight course and follow a single compass direction. To achieve this, Mercator spaced the lines of latitude farther and farther apart toward the poles, which keeps shapes locally correct but enlarges areas enormously at high latitudes. As a result, Greenland looks about as large as Africa, although Africa is roughly fourteen times bigger, and Europe and North America look larger than they are compared with the tropics. Because it was so useful for navigation, the Mercator projection filled classroom walls for centuries, and a variant called **Web Mercator** still underlies most online street maps, where its preservation of shapes at local scales is an advantage.

### What was the Peters controversy, and what replaced it?

In 1973, the German historian **Arno Peters** promoted an equal-area projection, almost identical to one published by the Scottish clergyman James Gall in 1855, arguing that the Mercator map exaggerated the importance of Europe and North America and shrank the countries of Africa, Asia and Latin America. The **Gall-Peters** map was adopted by many aid and church organisations, and in 2017 the public schools of **Boston** in the United States began using it in classrooms. Many cartographers agreed with Peters about Mercator's flaws but criticised his map for distorting shapes badly, stretching tropical continents into long, thin forms. In 2018, three cartographers, Bojan Šavrič, Tom Patterson and Bernhard Jenny, designed the **Equal Earth** projection, which keeps areas correct while giving continents more familiar shapes; NASA and others have since used it for world maps.

**Did you know?** On a Mercator map the North and South Poles can never be shown, because they would lie infinitely far from the equator.

**Sources:** [Mercator publishes his world map (EBSCO Research Starters)](https://www.ebsco.com/research-starters/history/mercator-publishes-his-world-map) · [Gerard Mercator (St John's College, Cambridge)](https://www.joh.cam.ac.uk/node/3223) · [Why Boston schools switched to the Peters map (Atlas Obscura)](https://atlasobscura.com/articles/mercator-peters-boston-map) · [Mercator vs Peters, the battle of projections (Stanfords)](https://blog.stanfords.co.uk/blog/2017/03/20/mercator-vs-peters-the-battle-of-projections/) · [Equal Earth (Esri ArcUser)](https://www.esri.com/about/newsroom/arcuser/equal-earth/)

**Next:** Shapes and areas are not the only things a map can keep true: some projections preserve distances or directions from a chosen point, and others try to balance everything. How do mapmakers choose the right projection?

?? Why does Greenland look as large as Africa on a Mercator map? || Greenland is really that large || *Mercator enlarges areas more and more toward the poles || Africa is drawn too small by mistake || Africa is actually about fourteen times larger.

## How do mapmakers choose the right projection?

**Short answer:** The right projection depends on the map's **purpose**, the **area** it covers and its **scale**. **Equidistant** projections keep distances true from one or two points or along certain lines, and **azimuthal** projections keep directions true from a centre point, useful for air routes and radio. For world maps, **compromise** projections such as the **Robinson** and **Winkel tripel** balance several distortions. National mapping agencies, including the **Survey of India**, choose projections suited to their country's shape and needs, while GPS-era maps often use the global **UTM** system on the WGS 84 datum.

### Which projection suits which purpose?

- **Equidistant**: true distances from a centre, for flight ranges or travel times.
- **Compromise**: balanced distortion for general world maps and atlases.
- **Conformal or equal-area by region**: conic for mid-latitude countries, azimuthal for polar regions.

### What are equidistant and azimuthal projections used for?

No projection keeps all distances true, but an **equidistant** projection keeps distances correct along certain lines. The **azimuthal equidistant** projection, centred on a chosen point, shows every place at its true distance and direction from that centre, making it ideal for showing flight ranges from an airport, the reach of a radio transmitter, or the distance of earthquakes from a seismic station. The emblem of the **United Nations** uses an azimuthal equidistant map centred on the North Pole. Such maps distort shapes badly far from the centre, so the outer continents look stretched. The simple **equirectangular** projection, in which latitude and longitude form a square grid, keeps distances true along meridians and is widely used for storing global data, though it distorts both shapes and areas.

### Which projections do atlases and India use?

For general world maps, cartographers often prefer **compromise** projections that are neither conformal nor equal-area but keep all distortions moderate. The American geographer **Arthur Robinson** designed the **Robinson** projection in 1963, and the National Geographic Society used it for world maps from 1988 until 1998, when it switched to the **Winkel tripel**, which has even lower overall distortion. For India, historical Survey of India topographic sheets were drawn on the **polyconic** projection, which works well for small areas, while India-wide maps have often used the **Lambert conformal conic** projection, suited to a country stretching across mid-latitudes. Since the National Map Policy of 2005, the Survey's Open Series Maps use the **Universal Transverse Mercator** system on the **WGS 84** datum, matching GPS.

**Did you know?** The shortest flight path between two cities, called a great circle, looks curved on most world maps, which is why flights from Delhi to North America often pass over the Arctic.

**Sources:** [Survey of India mapping documentation, chapter 11 (Survey of India)](https://surveyofindia.gov.in/documents/soichapter-xi.pdf) · [Map projections, FOSS4G workshop (Indian Institute of Science)](https://wgbis.ces.iisc.ac.in/energy/stc/foss4g-aug2015/pdf/02-Bharath-IISc-Map-Projections.pdf) · [Robinson projection (Esri ArcGIS Pro help)](https://pro.arcgis.com/en/pro-app/3.5/help/mapping/properties/robinson.htm) · [WGS 84 / India NSF LCC coordinate system (EPSG.io)](https://epsg.io/7755) · [Winkel tripel projection (Wikipedia)](https://en.wikipedia.org/wiki/Winkel_tripel_projection)

**Next:** Once the base map is set, it can be filled with data, from census figures to rainfall, to reveal patterns across places. How do thematic maps show patterns in data?

?? Which compromise projection did National Geographic adopt for world maps in 1998? || Mercator || *Winkel tripel || Gall-Peters || It replaced the Robinson projection used from 1988.
