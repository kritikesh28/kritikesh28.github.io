# GGP.02.01 Coordinate reference systems: giving every place on Earth an address
> Twenty-five nations meeting in Washington in 1884 to choose a single line from which to count longitude, a satellite navigation system whose zero line sits about a hundred metres east of the famous brass strip at Greenwich, a world grid of sixty zones each six degrees wide, and a new Indian digital address that pins a home to a square about four metres across: coordinate reference systems are the agreed frameworks that turn any place on Earth into a set of numbers. Without them, a GPS reading, a satellite image and a village map could never be laid on top of one another. How do latitude and longitude locate every place, what is the difference between geographic and projected coordinate systems, and what happens when coordinate systems are mixed up?

## How do latitude and longitude locate every place?

**Short answer:** **Latitude** measures how far north or south a place lies from the **equator**, from 0 degrees at the equator to 90 degrees at each pole. **Longitude** measures how far east or west it lies from the **prime meridian**, from 0 to 180 degrees. Together they form a grid of imaginary lines, called the **graticule**, that gives every point a unique pair of numbers. The equator is fixed by the Earth's spin, but the prime meridian is a human choice: in 1884 most nations agreed to count longitude from **Greenwich** in London.

### What are the key parts of the grid?

- **Parallels**: lines of equal latitude, circles running east-west around the globe.
- **Meridians**: lines of equal longitude, half-circles running from pole to pole.
- **Degrees, minutes and seconds**: each degree splits into 60 minutes and each minute into 60 seconds, or into decimal degrees.

### Why did the world choose Greenwich?

Ancient geographers such as Ptolemy already described places by something like latitude and longitude, but finding longitude at sea remained a deadly problem until the eighteenth century, when accurate marine clocks, called chronometers, let sailors compare local time with the time at a home port. By the nineteenth century, different countries counted longitude from Paris, Cadiz, Washington and elsewhere, which confused shipping and railways. In 1884, delegates from twenty-five countries met at the **International Meridian Conference** in Washington and voted to adopt the meridian through the Royal Observatory at Greenwich as the world's zero, partly because most of the world's sea charts already used it. France abstained and kept using the Paris meridian on some maps for decades afterwards.

### Is the Greenwich line really zero today?

Not quite. The line marked at Greenwich runs through an astronomical telescope set up in 1851, but modern satellite positioning defines longitude using the Earth's centre of mass and a global reference frame, not the direction of local gravity at one observatory. Because the local vertical at Greenwich is slightly tilted by the pull of nearby rock and the shape of the Earth, the zero line used by GPS lies about 102 metres east of the famous brass strip, so visitors holding a phone on the line see a longitude that is not exactly zero. In India, **Indian Standard Time** is set by the meridian at **82.5 degrees east**, which passes near Mirzapur in Uttar Pradesh, five and a half hours ahead of Greenwich.

**Did you know?** One degree of latitude is always about 111 kilometres, but one degree of longitude shrinks from about 111 kilometres at the equator to zero at the poles, where all meridians meet.

**Sources:** [What is the prime meridian and why is it in Greenwich? (Royal Museums Greenwich)](https://www.rmg.co.uk/stories/topics/what-prime-meridian-and-why-it-greenwich) · [Why the prime meridian is not where you think (timeanddate.com)](https://www.timeanddate.com/geography/prime-meridian-wrong.html) · [Why the Greenwich meridian moved (Journal of Geodesy, Springer)](https://link.springer.com/article/10.1007%2Fs00190-015-0844-y) · [How Greenwich became the world's zero point (History UK)](https://www.history.co.uk/articles/how-greenwich-became-the-worlds-zero-point) · [International Meridian Conference (Wikipedia)](https://en.wikipedia.org/wiki/International_Meridian_Conference)

**Next:** Latitude and longitude are measured in degrees on a curved surface, but maps and engineers usually need distances in metres on a flat grid. What is the difference between geographic and projected coordinate systems?

?? Where did the 1884 International Meridian Conference set the world's zero of longitude? || Paris || *Greenwich || Washington || Most of the world's sea charts already used Greenwich.

## What is the difference between geographic and projected coordinate systems?

**Short answer:** A **geographic coordinate system** locates places in **degrees** of latitude and longitude on a model of the curved Earth. A **projected coordinate system** flattens that model using a map projection and gives positions as **x and y distances**, usually in metres, on a flat grid. Projected systems make it easy to measure lengths and areas, but each works well only for a limited region. The most widely used is the **Universal Transverse Mercator (UTM)** system, which divides the world into 60 zones, and computers track thousands of such systems using numeric **EPSG codes**.

### What does each kind of system offer?

- **Geographic**: one system for the whole globe, but degrees are awkward for measuring distance.
- **Projected**: simple metric distances and areas, but accurate only within a zone or region.
- **Both need a datum**: the model of the Earth's shape that the numbers are tied to.

### How does the UTM grid work?

The **Universal Transverse Mercator** system was developed by the United States Army in the 1940s. It slices the Earth into **60 zones**, each six degrees of longitude wide, numbered eastward from 180 degrees west, and covers the globe from 80 degrees south to 84 degrees north; polar areas use a separate polar grid. Within each zone, a **transverse Mercator** projection, a Mercator wrapped around a cylinder touching a meridian instead of the equator, keeps distortion very small. Positions are given as an **easting** and a **northing** in metres; to avoid negative numbers, the central meridian of each zone is given a false easting of 500,000 metres. Mainland India spans six zones, from zone 42 in the west to zone 47 in the far northeast, so a map covering the whole country cannot stay within a single UTM zone.

### What are EPSG codes?

With thousands of datums and projections in use around the world, software needs a precise way to name each one. In the 1980s, a group of oil and gas surveyors called the **European Petroleum Survey Group** began compiling a database of geodetic parameters, and today the **EPSG Geodetic Parameter Dataset** is maintained by the International Association of Oil and Gas Producers. Each coordinate reference system has a numeric code: **EPSG:4326** is latitude and longitude on WGS 84, the system used by GPS, and **EPSG:3857** is the Web Mercator projection used by most online street maps. GIS programs read these codes to convert data between systems automatically, a process called **reprojection** or coordinate transformation.

**Did you know?** UTM zones are not all equal: near Norway, zone 32 was widened so that the whole of south-western Norway could sit in one zone, and zones are adjusted around Svalbard too.

**Sources:** [The UTM grid and transverse Mercator projection (Penn State University, The Nature of Geographic Information)](https://courses.ems.psu.edu/natureofgeoinfo/web/node/1695) · [What does UTM mean, and is it more accurate than latitude and longitude? (U.S. Geological Survey)](https://www.usgs.gov/faqs/what-does-term-utm-mean-utm-better-or-more-accurate-latitudelongitude?page=1) · [UTM zones (MapTools)](https://maptools.com/learn/utm-zones) · [The EPSG Geodetic Parameter Dataset (IOGP)](https://epsg.org/) · [History of the EPSG dataset (IOGP)](https://epsg.org/history.html)

**Next:** When data in different coordinate systems are combined carelessly, roads miss bridges and boundaries drift by hundreds of metres, and new digital address grids promise simpler ways to name places. What happens when coordinate systems are mixed up?

?? How wide is each zone of the Universal Transverse Mercator system? || One degree of longitude || *Six degrees of longitude || Fifteen degrees of longitude || UTM divides the world into 60 zones of six degrees each.

## What happens when coordinate systems are mixed up?

**Short answer:** If two datasets use different coordinate systems or datums and nobody converts them, features that should line up appear shifted, sometimes by a few metres and sometimes by hundreds of metres or more. Such errors have misplaced wells, boundaries and pipelines. Modern GIS software reprojects data on the fly, but only if each dataset is correctly labelled. Meanwhile, new **grid address** systems, such as India's **DIGIPIN**, turn coordinates into short codes that ordinary people can use.

### What are the common pitfalls?

- **Missing labels**: data with no stated coordinate system cannot be converted correctly.
- **Swapped axes**: some systems list latitude first and others longitude first.
- **Wrong datum**: identical coordinates on two datums can point to places far apart.

### Why do coordinate mix-ups matter?

A pair of numbers means nothing unless we know which coordinate reference system it belongs to. The same latitude and longitude on an old national datum and on WGS 84 can describe points separated by tens or even hundreds of metres, and a projected easting in one UTM zone describes an entirely different place in the neighbouring zone. The oil and gas industry, whose engineers drill wells kilometres below the surface, learned this through costly mistakes, which is why its guidance notes insist that every coordinate be stored together with the name or code of its system. Even the order of coordinates can trip people up: the official definition of EPSG:4326 lists latitude before longitude, while many web formats write longitude first, so a careless swap can drop a point in Mumbai somewhere in the ocean or in another continent altogether.

### What are digital address grids like DIGIPIN?

Latitude and longitude are precise but hard to remember, so several systems convert them into short codes. In 2025, **India Post** launched **DIGIPIN**, an open national addressing grid developed with IIT Hyderabad and the National Remote Sensing Centre of ISRO, which divides India into a hierarchy of cells and gives each square of roughly four metres by four metres a ten-character code. Unlike the six-digit PIN code, which covers a whole postal area, a DIGIPIN points to a specific doorstep, which can help deliveries, emergency services and people living in places without formal street addresses. Similar ideas include Google's open **Plus Codes** and the commercial **what3words** service, which names three-metre squares with three dictionary words.

**Did you know?** India Post has published the DIGIPIN algorithm as open source code, so anyone can calculate a DIGIPIN from latitude and longitude without an internet connection.

**Sources:** [DIGIPIN, digital postal index number (India Post)](https://www.indiapost.gov.in/digipin) · [DIGIPIN open source code (India Post on GitHub)](https://github.com/INDIAPOST-gov/digipin) · [India Post DIGIPIN and PIN code explained (Business Standard)](https://www.business-standard.com/india-news/india-post-digipin-pincode-explained-125061000618_1.html) · [Geomatics guidance note 7, part 1: using the EPSG dataset (IOGP)](https://www.iogp.org/bookstore/wp-content/uploads/sites/2/woocommerce_uploads/2017/01/373-07-1.pdf) · [EPSG guidance notes (IOGP)](https://epsg.org/guidance-notes.html)

**Next:** Every coordinate system rests on a datum, a precise model of the Earth's size and shape tied to real points on the ground. What are geodetic datums, and why does the shape of the Earth matter for maps?

?? Roughly how large is the square that a DIGIPIN code identifies? || About 4 kilometres across || *About 4 metres across || The size of a PIN code area || DIGIPIN gives each roughly 4 m by 4 m cell a 10-character code.
