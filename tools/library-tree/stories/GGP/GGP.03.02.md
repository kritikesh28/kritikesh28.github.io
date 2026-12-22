# GGP.03.02 Spatial databases: storing and searching the world
> A Berkeley computer scientist who in 1984 described a way of nesting boxes inside boxes so that a computer could find nearby things without checking everything, a small Canadian company that in 2001 released free software turning an ordinary database into a geographic one, a file format from the early 1990s that still cannot hold field names longer than ten characters, and Indian government portals serving maps of every village: spatial databases are databases that understand geography. They store points, lines and polygons, index them by location and answer questions such as "which hospitals lie within five kilometres of this village?" in a fraction of a second. What is a spatial database, how do spatial indexes make searches fast, and how do organisations organise and share geospatial data?

## What is a spatial database?

**Short answer:** A spatial database is an ordinary database extended with three things: **spatial data types**, such as points, lines and polygons, to store geometry; **spatial indexes** to find features by location quickly; and **spatial functions** to measure distances, areas and relationships such as "inside", "touches" or "intersects". Popular examples include **PostGIS**, an extension of the free PostgreSQL database, Oracle Spatial and SQL Server, along with lighter file-based systems such as SpatiaLite and GeoPackage.

### What does a spatial database add?

- **Geometry types**: points for wells, lines for roads, polygons for districts.
- **Spatial functions**: distance, area, buffer, intersection and containment.
- **Spatial indexes**: shortcuts that find features near a place without scanning everything.

### How do vector and raster data fit in?

Geographic data come in two main forms. **Vector** data represent discrete features as points, lines and polygons with attributes in a table, such as a polygon for each district with its name and population; this is what most spatial databases store natively. **Raster** data divide space into a grid of cells, each holding a value, such as elevation, rainfall or a satellite image's brightness; many spatial databases can now store rasters too, although large image collections are often kept in specialised file formats or cloud storage. Because both kinds share coordinates, a database can answer mixed questions, such as the average elevation inside each district polygon.

### What does a spatial query look like?

Spatial databases usually speak **SQL**, the standard language of databases, extended with functions that follow the **Simple Features** specification of the Open Geospatial Consortium; function names typically start with ST, for spatial type. A planner might ask the database to list every school within two kilometres of a proposed highway, count the households inside each flood zone, or find the nearest health centre for every village. The free extension **PostGIS** was first released in 2001 by Refractions Research, a small company in Canada, and has grown into one of the most widely used spatial databases in the world, powering government portals, delivery apps and research projects. Its success showed that open-source tools could match expensive commercial systems for serious geographic work.

**Did you know?** PostGIS began as a modest project to store and retrieve geometry; analysis functions were added in later versions as the community grew around it.

**Sources:** [Introduction to PostGIS (PostGIS workshop, PostGIS project)](https://postgis.net/workshops/postgis-intro/introduction.html) · [Chapter 1, introduction (PostGIS manual)](https://postgis.net/docs/postgis_introduction.html) · [Spatial database (ITC, University of Twente, Living Textbook)](https://ltb.itc.utwente.nl/509/concept/89058) · [Some common open formats for spatial data (Penn State University, GEOG 585)](https://courses.ems.psu.edu/geog585/book/export/html/691) · [PostGIS (Wikipedia)](https://en.wikipedia.org/wiki/PostGIS)

**Next:** A city might have millions of buildings and roads, so checking each one for every question would be far too slow. How do spatial indexes make searches fast?

?? Which three things does a spatial database add to an ordinary database? || Colours, fonts and symbols || *Spatial data types, spatial indexes and spatial functions || Satellites, receivers and towers || These let it store, find and analyse geometry.

## How do spatial indexes make searches fast?

**Short answer:** A spatial index works like the index of a book. Instead of comparing every feature with a search area, the database wraps each feature in a simple **bounding box** and organises these boxes in a tree, so that whole groups far from the search area can be skipped at once. The most famous structure is the **R-tree**, described by the computer scientist **Antonin Guttman** in 1984. Other approaches include **quadtrees** and grid codes such as **geohashes**.

### What are the main kinds of spatial index?

- **R-trees**: nested rectangles grouping nearby features, used in many databases.
- **Quadtrees**: space split repeatedly into four squares where data are dense.
- **Grid codes**: cells labelled by short strings, so nearby places share a common prefix.

### How does an R-tree work?

Imagine finding all the shops inside a small square on a city map. Without an index, the database would test the exact shape of every shop in the city. An **R-tree** groups nearby features into rectangles, groups those rectangles into larger rectangles, and so on up to one box covering everything. To answer a query, the database starts at the top and descends only into boxes that overlap the search area, ignoring entire neighbourhoods at a stroke. Testing whether two rectangles overlap is very fast, so the database first uses the boxes to find a short list of **candidates**, and only then performs the slower exact geometric test on those few. Guttman's 1984 paper, presented at a major database conference, has become one of the most cited works in the field.

### What do indexes make possible?

Spatial indexes turn questions that would take minutes into ones that take milliseconds, which is what allows a ride-hailing app to match riders with nearby drivers, or a disaster agency to list every house inside a fast-changing flood outline. In PostGIS, spatial indexes are built using PostgreSQL's general index framework, and the documentation warns that forgetting to create one is among the most common reasons for slow queries. Very large or complex polygons, such as a country's coastline, can still be slow because their bounding boxes cover huge empty areas, so experts often split them into smaller pieces. Similar ideas power the spatial features of cloud data warehouses and the map tiles behind online maps.

**Did you know?** In a geohash, each extra character shrinks the cell, so a short code covers a large region while a long code pins down an area the size of a room.

**Sources:** [R-trees: a dynamic index structure for spatial searching (Guttman, ACM SIGMOD 1984, via University of Crete)](https://www.csd.uoc.gr/~hy460/pdf/p47-guttman.pdf) · [R-trees technical report (University of California, Berkeley)](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1983/205.html) · [Spatial indexing (PostGIS workshop, PostGIS project)](https://postgis.net/workshops/postgis-intro/indexing.html) · [How do I use spatial indexes? (PostGIS FAQ)](https://postgis.net/documentation/faq/spatial-indexes/) · [PostGIS performance: improve bounding boxes with decompose and subdivide (Crunchy Data)](https://www.crunchydata.com/blog/postgis-performance-improve-bounding-boxes-with-decompose-and-subdivide)

**Next:** Beyond a single database, governments and companies must decide how to organise, format and share geographic data among many users. How do organisations organise and share geospatial data?

?? Who described the R-tree spatial index in 1984? || Carl Friedrich Gauss || *Antonin Guttman || Edgar Codd || His R-tree groups features into nested bounding rectangles.

## How do organisations organise and share geospatial data?

**Short answer:** Organisations store geographic data in **geodatabases** and shared **file formats**, apply **topology rules** so that features fit together correctly, and publish data through **web services** and **geoportals**. Old formats such as the **shapefile**, introduced by Esri in the early 1990s, are giving way to open standards such as **GeoPackage**, adopted by the Open Geospatial Consortium in 2014. In India, portals such as ISRO's **Bhuvan** and the national data platform share maps and imagery with the public.

### What are the building blocks of a spatial data system?

- **Formats**: shapefiles, GeoPackage, GeoJSON and cloud-optimised files for storing data.
- **Topology rules**: shared borders, connected networks and no gaps or overlaps.
- **Services and portals**: web map services and catalogues for finding and using data.

### Why is the shapefile being replaced?

The **shapefile** became the common currency of GIS in the 1990s because it was simple and widely supported, but it has awkward limits. A single shapefile is actually several files that must travel together, each part is limited to about 2 gigabytes, attribute names can be no longer than ten characters, and it cannot store topology or mixed geometry types. **GeoPackage**, an open standard built on the lightweight SQLite database, stores many layers, rasters and styles in one file without these restrictions, and works well on phones and in the field without internet. Large organisations often use enterprise geodatabases on database servers, where many editors can work at once, topology rules are enforced and every change is tracked.

### How does India share geospatial data?

ISRO's National Remote Sensing Centre launched **Bhuvan** in 2009 as a geoportal offering satellite imagery, thematic maps and tools, and it now hosts many government applications, from monitoring rural housing to mapping groundwater. The Survey of India, NATMO and many ministries run their own portals, while the **National Spatial Data Infrastructure** aims to connect them through common standards and metadata. In 2021, new guidelines and then the **National Geospatial Policy 2022** removed the need for prior approval for most geospatial data collection by Indian entities, opening the field to companies and researchers. Analysts have noted that India's many portals still vary in ease of use, data formats and update frequency, so discovering and combining data remains a challenge that standards are meant to solve.

**Did you know?** The OGC encourages GeoPackage files to use the .gpkg extension, and many free tools such as QGIS now use it as their default format for saving new layers.

**Sources:** [GeoPackage standard (Open Geospatial Consortium)](https://www.ogc.org/standard/geopackage/) · [Switch from shapefile (switchfromshapefile.org)](https://switchfromshapefile.org/) · [The architecture of a geodatabase (Esri ArcGIS Pro documentation)](https://doc.esri.com/en/arcgis-pro/latest/help/data/geodatabases/overview/the-architecture-of-a-geodatabase.html) · [Bhuvan: transforming India's governance with geospatial insights (Open Geospatial Consortium)](https://www.ogc.org/blog-article/bhuvan-transforming-indias-governance-with-geospatial-insights/) · [State of India's geospatial portals (Takshashila Institution)](https://takshashila.org.in/content/publications/20251024-State-of-Indian-geospatial-portals.html)

**Next:** Storing data is only the beginning: the real power of GIS lies in combining layers to answer questions. How does GIS analysis work, from buffers and networks to overlays and suitability?

?? Which open standard, built on SQLite, is replacing the shapefile? || GeoJSON || *GeoPackage || KML || GeoPackage stores many layers in one file without shapefile limits.
