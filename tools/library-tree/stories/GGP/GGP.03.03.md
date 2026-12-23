# GGP.03.03 GIS analysis and modelling: asking questions of maps
> A Scottish landscape architect who in the 1960s laid transparent sheets of maps over one another to find where a highway would do the least harm, a Dutch computer scientist who in 1956 worked out the shortest route between cities in about twenty minutes while sitting at a café, a South African mining engineer whose methods for estimating gold in the ground now map rainfall and pollution, and researchers who found that in one hilly Indian district most people live more than an hour's walk from basic health care: GIS analysis is the set of techniques for combining, measuring and modelling geographic layers to answer questions about where. Its six workhorses are overlay and spatial joins, suitability modelling, buffers and proximity, networks, map algebra and interpolation. How do overlay and suitability models combine layers, how do map algebra and interpolation work with surfaces, and how do buffers and networks measure nearness and routes?

## How do overlay and suitability models combine layers?

**Short answer:** **Overlay** stacks two or more map layers of the same area to create new information, for example combining a flood zone layer with a land ownership layer to find which plots are at risk. A **spatial join** attaches attributes from one layer to another based on location, such as giving each school the name of the district it lies in. **Suitability modelling** combines many criteria, such as slope, soil, distance to roads and protected areas, often with weights, to rank where an activity fits best.

### What are the main overlay operations?

- **Intersect**: keeps only the areas where two layers overlap, with attributes from both.
- **Union**: combines all areas from both layers, splitting them where they cross.
- **Spatial join**: transfers attributes between layers by location, such as point in polygon.

### Who pioneered map overlay?

Long before computers, planners traced maps onto transparent sheets and laid them on a light table to see where conditions combined. The Scottish-born landscape architect **Ian McHarg**, teaching at the University of Pennsylvania, made this method famous in his 1969 book *Design with Nature*. To route a highway, he mapped factors such as historic sites, steep slopes, forests, wildlife habitats and property values on separate transparent sheets, shading each so that darker tones meant greater cost of building there. Stacked together, the lightest areas showed the route that would cause the least social and environmental damage. Early GIS developers turned this idea into computer operations, and overlay became one of the defining abilities of geographic information systems.

### How does suitability modelling work?

A suitability model turns a planning question, such as where to build a solar farm, a landfill or a new school, into a set of map criteria. Some criteria are **constraints** that rule land out completely, such as water bodies, forests or land within a set distance of homes; others are **factors** that make land more or less suitable, such as slope, sunshine or distance to roads and power lines. Each factor is rescaled to a common score, given a **weight** reflecting its importance, and combined in a **weighted overlay**; experts often set the weights using structured comparison methods such as the analytic hierarchy process. The result is a map ranking every location, which planners then check on the ground. Because the weights are judgements, honest studies test how much the result changes when weights change, a step called sensitivity analysis.

**Did you know?** McHarg's highway study was not just about nature: he deliberately included social values such as historic buildings and neighbourhoods as layers of cost.

**Sources:** [Ian McHarg and Design with Nature (Penn State University)](https://oer.hax.psu.edu/rmw175/sites/geodz511/course-outline/modules/module-1-thinking-in-systems/ian-mcharg-and-design-with-nature) · [The graphic overlay method (University of Oklahoma)](https://www.ou.edu/class/webstudy/fehler/E3/go/introduction.html) · [Overlay (SAGE Encyclopedia of Human Geography)](https://sk.sagepub.com/ency/edvol/embed/humangeography/chpt/overlay) · [History of GIS (Missouri University of Science and Technology)](https://web.mst.edu/rogersda/gis/History%20of%20GIS.pdf) · [Design with Nature, fifty years on, by Fleming, Steiner and others (CityLab)](https://www.citylab.com/perspective/2019/06/landscape-architecture-design-with-nature-ian-mcharg-books/590029/?)

**Next:** Many geographic phenomena, such as elevation, rainfall and temperature, vary continuously rather than in neat polygons, and GIS treats them as grids of cells. How do map algebra and interpolation work with surfaces?

?? In a suitability model, what is a constraint? || A factor with a small weight || *A criterion that rules land out completely || A type of map projection || Constraints exclude land, while factors rank it.

## How do map algebra and interpolation work with surfaces?

**Short answer:** **Map algebra** treats raster layers, grids of cells each holding a value, like numbers in an equation: layers can be added, multiplied, compared or reclassified cell by cell to produce new layers. The American geographer **C. Dana Tomlin** organised these operations into local, focal, zonal and global types in the 1980s. **Spatial interpolation** creates continuous surfaces from scattered measurements, such as rain gauges, using methods like **inverse distance weighting** and **kriging**.

### What are the main types of map algebra operation?

- **Local**: each cell is computed from the same cell in other layers, such as rainfall minus evaporation.
- **Focal**: each cell is computed from its neighbours, such as slope or a smoothed average.
- **Zonal**: values are summarised within zones, such as average elevation per district.

### What can map algebra do?

Because every raster cell has a value, map algebra can answer many questions with simple formulas. A **local** operation might multiply a land cover layer by a rainfall layer to estimate runoff, or reclassify elevation into bands such as plains, hills and mountains. A **focal** operation calculates each cell's **slope** and **aspect** from the elevations of its neighbours, which is the basis for mapping landslide risk, solar potential and drainage. A **zonal** operation summarises one layer within the zones of another, such as total forest area in each watershed. Chained together, these steps become **cartographic models**, the raster equivalent of a recipe, and they underpin hydrology, ecology and climate studies. Tomlin's framework, set out in his 1990 book on geographic information systems and cartographic modelling, still shapes how raster tools are designed.

### How does interpolation fill the gaps between measurements?

Rainfall, temperature or groundwater levels are measured only at scattered stations, yet planners need values everywhere. Interpolation estimates the unknown values using the principle that nearby places tend to be more alike than distant ones, an idea the geographer Waldo Tobler called the first law of geography. **Inverse distance weighting** gives each nearby measurement a weight that shrinks with distance, simple and quick but blind to direction and clustering. **Kriging**, named after the South African mining engineer **Danie Krige** and formalised by the French mathematician Georges Matheron in the 1960s, first studies how similarity changes with distance using a **semivariogram**, then calculates optimal weights and an estimate of uncertainty at every location. It was developed to estimate gold grades in mines and is now used for soil, air pollution, disease and climate maps.

**Did you know?** Kriging not only predicts a value at each place but also says how uncertain that prediction is, so it can show where new measuring stations would help most.

**Sources:** [Map algebra (Penn State University, GEOG 586)](https://courses.ems.psu.edu/geog586/node/648) · [Map algebra, Intro to GIS and Spatial Analysis (Manuel Gimond, Colby College)](https://mgimond.github.io/Spatial/chp10_0.html) · [Kriging interpolation (Columbia University Mailman School of Public Health)](https://www.publichealth.columbia.edu/research/population-health-methods/kriging) · [Geostatistics (Simon Fraser University)](https://www.sfu.ca/geog/geog455spring04/group3/geostat.html) · [Map algebra (Wikipedia)](https://en.wikipedia.org/wiki/Map_algebra)

**Next:** Some of the most practical questions in GIS are about distance and travel: who lives near a factory, and how long does it take to reach a hospital? How do buffers and networks measure nearness and routes?

?? Which interpolation method, named after a South African mining engineer, also estimates uncertainty? || Inverse distance weighting || *Kriging || Map algebra || Kriging uses a semivariogram to set optimal weights.

## How do buffers and networks measure nearness and routes?

**Short answer:** A **buffer** is a zone drawn at a set distance around a feature, such as 500 metres around a school or 100 metres along a river, used to find what lies within reach or to protect sensitive areas. Straight-line distance can be misleading, so **network analysis** measures distance and time along real roads, paths or rivers. It finds **shortest routes**, the **closest facility** for each home, and **service areas**, the zones that can reach a place within a given time, using algorithms such as the one published by **Edsger Dijkstra** in 1959.

### What questions do proximity and network tools answer?

- **Buffers**: what lies within a given distance of a feature, such as homes near a highway.
- **Shortest path and closest facility**: the quickest route, or nearest hospital for each village.
- **Service areas**: everywhere reachable within, say, 30 minutes by road.

### How did Dijkstra find the shortest path?

In 1956, the young Dutch computer scientist **Edsger W. Dijkstra** wanted to demonstrate a new computer to a non-specialist audience and chose a problem everyone could understand: the shortest route between two Dutch cities. He later recalled designing the method in about twenty minutes while sitting at a café terrace in Amsterdam with his fiancée, without pencil and paper, and he published it in 1959. The algorithm starts at the origin and repeatedly settles the nearest unvisited place, updating the distances to its neighbours, until the destination is reached; because it always expands the closest point first, it is guaranteed to find the shortest path when all distances are positive. Variants of it, often sped up with clever shortcuts, run inside today's navigation apps, delivery planners and GIS network tools.

### Why does network distance matter for people?

Buffers drawn as circles can make services look closer than they are, because rivers, mountains and missing roads force long detours. A 2020 study of **Poonch district** in Jammu and Kashmir, a hilly border district, used the World Health Organization's AccessMod software to model travel time over terrain, roads and rivers. It found that, walking only, about 17 percent of people lived within one hour of basic ambulatory and immunisation care, and even with a private car around two-thirds of the population remained outside the one-hour and two-hour reach for every service package; straight-line buffers overstated access. Such analyses help governments decide where to place new health centres, ambulances and schools, and to compare options before spending money.

**Did you know?** Dijkstra said one reason his algorithm was so elegant was that he designed it without pencil and paper, which forced him to avoid unnecessary complications.

**Sources:** [A good brew: Dijkstra at the café (New York University, Dennis Shasha)](https://cs.nyu.edu/shasha/outofmind/dijkstracafe.html) · [The history of the shortest path algorithm (Cornell University, CS 2110)](https://courses.cs.cornell.edu/cs2110/2017sp/online/shortestPath/01shortestPathHistory.pdf) · [Routes: Edsger Dijkstra (Chalkdust Magazine, University College London)](https://chalkdustmagazine.com/biographies/routes-edsger-dijkstra/) · [Geographical accessibility and spatial coverage modelling of public health care in rural and remote India (Verma and Dash, PLOS ONE, via PubMed Central)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7577445/) · [Dijkstra's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)

**Next:** All these analyses run inside software, from desktop programs to cloud platforms and code notebooks. How have GIS software and workflows evolved, from the first systems to today's open-source and cloud tools?

?? Why can straight-line buffers overstate access to health care? || They use the wrong colours || *Real travel follows roads and terrain with detours || Buffers ignore population || Network and travel-time models capture rivers, slopes and roads.
