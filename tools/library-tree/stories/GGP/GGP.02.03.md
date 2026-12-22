# GGP.02.03 Global navigation satellite systems: how satellites tell us where we are
> A war in the mountains of Kargil in 1999 during which India could not get the satellite positioning data it wanted for the conflict zone, atomic clocks orbiting about 20,000 kilometres overhead that would drift by kilometres a day if Einstein's theories were ignored, an Indian constellation that fell below the four satellites it needs and was restored by a launch from Sriharikota in October 2026, and a nationwide network of more than a thousand ground stations that lets surveyors fix positions to the centimetre: global navigation satellite systems, or GNSS, are the satellite networks that let a phone, a tractor or an aircraft work out its position and the exact time anywhere on Earth. How does satellite positioning work, which systems exist and what is India's NavIC, and how do we get from metres to centimetres?

## How does satellite positioning work?

**Short answer:** Each navigation satellite carries extremely precise **atomic clocks** and continuously broadcasts radio signals saying where it is and exactly when the signal left. A receiver measures how long each signal took to arrive, converts that time into a distance, and finds the one point that fits the distances to several satellites, a method called **trilateration**. Signals from at least **four satellites** are needed: three to fix the position in three dimensions and a fourth to correct the receiver's own cheap clock.

### What are the three parts of a GNSS?

- **Space segment**: the satellites, broadcasting their positions and time signals.
- **Control segment**: ground stations that track the satellites and update their orbits and clocks.
- **User segment**: every receiver, from phones and car navigators to survey instruments.

### Why does timing matter so much?

Radio signals travel at the speed of light, about 300,000 kilometres per second, so an error of just one millionth of a second in timing becomes an error of about 300 metres in distance. That is why each satellite carries atomic clocks and why the system is as much a global clock as a positioning tool; banks, power grids and mobile networks all rely on GNSS time. The satellites of the American **Global Positioning System (GPS)** orbit at about 20,200 kilometres, where weaker gravity makes clocks run faster and orbital speed makes them run slower, effects predicted by Einstein's theories of relativity. Together these make the satellite clocks gain about 38 microseconds a day relative to clocks on the ground, so engineers adjust them before launch; without that correction, positions would drift by roughly ten kilometres every day.

### How did GPS develop?

The United States Department of Defense began developing GPS in 1973 and launched the first experimental satellite in 1978; the system reached full operational capability in 1995. At first the military deliberately degraded the civilian signal, a policy called **Selective Availability**, which limited ordinary users to errors of around a hundred metres. When the policy was switched off in May 2000, civilian accuracy improved overnight, opening the way for car navigation, ride-hailing apps and location-based games. Today the GPS constellation has more than thirty operational satellites in six orbital planes, arranged so that at least four are visible from almost anywhere on Earth at any time, and a typical smartphone under open sky can locate itself to within about five metres.

**Did you know?** A GPS receiver does not send anything to the satellites: it only listens, which is why billions of devices can use the system at the same time without overloading it.

**Sources:** [GPS space segment (GPS.gov, United States government)](https://www.gps.gov/systems/gps/space) · [Global Positioning System overview (United States Naval Observatory)](https://www.cnmoc.usff.navy.mil/our-commands/united-states-naval-observatory/precise-time-department/global-positioning-system/global-positioning-system-overview) · [What is GPS? (NASA)](https://www.nasa.gov/?p=520245) · [Recognising place: how GPS has our lives (Plus Magazine, University of Cambridge)](https://plus.maths.org/content/recognising-place-gps-has-our-lives) · [GPS: how does it know where I am? (Santa Clara University)](https://scu.edu/illuminate/thought-leaders/phil-kesten/gps-how-does-it-know-where-i-am.html)

**Next:** GPS is only one of several satellite navigation systems, and India has built its own regional system to reduce dependence on others. Which systems exist, and what is NavIC?

?? Why does a receiver need signals from at least four satellites? || Three for position and one for speed || *Three to fix position in 3D and one to correct the receiver clock || Each satellite covers one quarter of the Earth || The fourth signal solves for the receiver's clock error.

## Which systems exist, and what is NavIC?

**Short answer:** Four global systems now operate: the American **GPS**, Russia's **GLONASS**, the European Union's **Galileo** and China's **BeiDou**. Japan and India run regional systems. India's **NavIC**, short for Navigation with Indian Constellation, covers India and a region up to about 1,500 kilometres beyond its borders, with a design accuracy better than 20 metres. Modern receivers combine several systems at once, which gives more satellites in view and better accuracy, especially in cities and mountains.

### What are the main systems?

- **Global systems**: GPS (United States), GLONASS (Russia), Galileo (European Union) and BeiDou (China).
- **Regional systems**: NavIC (India) and QZSS (Japan), focused on their own regions.
- **Augmentation systems**: such as India's GAGAN, which corrects GPS for aircraft.

### Why did India build NavIC?

India's push for its own system is often traced to the **Kargil conflict of 1999**, when the country could not obtain the satellite positioning data it wanted for the conflict zone and realised the risk of depending on a foreign system. In 2006 the government approved the **Indian Regional Navigation Satellite System (IRNSS)**, a constellation of seven satellites, three in geostationary orbit and four in inclined geosynchronous orbits, so that all of them stay over the Indian region. ISRO launched the first satellite, IRNSS-1A, in 2013 and completed the initial constellation by 2016, after which the system was renamed NavIC. Because its satellites stay high over India, NavIC offers good signal availability across the country, and some smartphone chipsets now support it alongside GPS.

### What troubles has NavIC faced?

NavIC has struggled to keep enough working satellites. Several early satellites suffered failures of their imported atomic clocks, and in 2025 the second-generation satellite NVS-02 could not reach its intended orbit because of a propulsion problem. After the atomic clock of IRNSS-1F failed in March 2026, only three satellites were providing navigation signals, one short of the four needed for standalone positioning, although timing services continued; the government said users faced no security gap because NavIC works alongside other systems. ISRO launched **NVS-03** from Sriharikota on 30 October 2026 to restore the minimum constellation, with NVS-04 and NVS-05 planned. Alongside NavIC, ISRO and the Airports Authority of India operate **GAGAN**, a satellite-based augmentation system certified in 2013 and 2015 that sends corrections and integrity information for GPS to aircraft over Indian airspace.

**Did you know?** NavIC broadcasts in the S band as well as the L5 band, a combination that helps receivers correct the delay that the ionosphere adds to signals.

**Sources:** [Satellite navigation services (ISRO)](https://www.isro.gov.in/SatelliteNavigationServices.html) · [Why ISRO's NVS-03 launch matters for India, from Kargil to smartphones (ThePrint)](https://theprint.in/science/why-isros-nvs-03-launch-matters-for-india-from-kargil-to-smartphones/3086780/) · [Only three satellites left active: Centre acknowledges NavIC standalone navigation gap (Business Today)](https://businesstoday.in/india/story/only-three-satellites-left-active-centre-acknowledges-navic-standalone-navigation-gap-546285-2026-07-30) · [ISRO's 100th mission satellite faces glitch after launch (Business Standard)](https://www.business-standard.com/india-news/isro-s-100th-mission-jinxed-satellite-faces-glitch-after-launch-to-orbit-nc-125020300640_1.html) · [Indian Regional Navigation Satellite System (Wikipedia)](https://en.wikipedia.org/wiki/Indian_Regional_Navigation_Satellite_System)

**Next:** A phone can find itself to within a few metres, but surveyors, farmers and engineers often need centimetres. How do we get from metres to centimetres?

?? Roughly how far beyond India's borders is NavIC designed to cover? || 150 kilometres || *1,500 kilometres || 15,000 kilometres || ISRO describes coverage up to about 1,500 km beyond the boundary.

## How do we get from metres to centimetres?

**Short answer:** Ordinary GNSS positions carry errors of several metres from the atmosphere, satellite clocks and orbits, and signals bouncing off buildings. **Differential** techniques remove most of these by comparing the receiver with a **reference station** at a precisely known point nearby. **Real-time kinematic (RTK)** positioning, which also tracks the phase of the radio wave, reaches **centimetre** accuracy. India's **Survey of India** now runs a national network of more than a thousand **Continuously Operating Reference Stations (CORS)** that provides such corrections.

### What are the main error sources?

- **The atmosphere**: the ionosphere and the moist lower air slow and bend signals.
- **Multipath**: signals bouncing off buildings, water or hillsides before reaching the antenna.
- **Interference**: jamming that drowns signals and spoofing that sends false ones.

### How do RTK and CORS work?

A reference station sits at a point whose coordinates are already known very precisely. Because it receives the same satellites through nearly the same atmosphere as a receiver a few kilometres away, any difference between its measured and known position reveals the shared errors, which it sends as corrections. **RTK** goes further by measuring the phase of the satellite carrier wave, whose wavelength is about 19 centimetres for GPS, allowing positions within one or two centimetres within seconds. Networks of permanent stations, called **CORS**, cover whole countries so users no longer need their own base. In October 2023, the Government of India launched the Survey of India's nationwide CORS network of more than 1,000 stations, offering real-time centimetre-level positioning for mapping villages, building highways and railways, guiding farm machinery and studying earthquakes and the ionosphere.

### Why are jamming and spoofing a growing concern?

Because GNSS signals arrive from 20,000 kilometres away, they are extremely weak by the time they reach Earth, and a small transmitter can drown them out, which is called **jamming**, or broadcast fake signals that trick receivers into calculating a wrong position, called **spoofing**. Since the early 2020s, airlines and aviation regulators such as the European Union Aviation Safety Agency have reported a sharp rise in GNSS interference around conflict zones, including the Baltic Sea and the Middle East, with pilots seeing false positions and having to fall back on other navigation aids. Engineers respond with receivers that track several constellations and frequencies, antennas that reject signals from the ground, and backup systems such as inertial sensors, which is one reason many countries want independent or regional systems like NavIC.

**Did you know?** RTK guidance lets tractors drive along the same rows year after year to within a few centimetres, reducing overlapping sprays of seed, fertiliser and pesticide.

**Sources:** [Launch of the nationwide CORS network by the Survey of India (Press Information Bureau, Government of India)](https://pib.gov.in/PressReleasePage.aspx?PRID=1967096) · [Note on RTK and CORS (Survey of India)](https://Surveyofindia.gov.in/webroot/UserFiles/files/Note%20on%20RTK%20and%20CORS.pdf) · [Global navigation satellite system outages and alterations (European Union Aviation Safety Agency)](https://www.easa.europa.eu/en/domains/air-operations/global-navigation-satellite-system-outages-and-alterations) · [GNSS spoofing and jamming in eastern Europe (Inside GNSS)](https://insidegnss.com/gnss-spoofing-and-jamming-in-eastern-europe/) · [CORS makes inroads into the private sector (Geospatial World)](https://geospatialworld.net/prime/business-and-industry-trends/cors-makes-inroads-into-private-sector/)

**Next:** Satellites are only one tool in the surveyor's kit, which also includes chains, theodolites, total stations and drones, and a clever mathematics for handling small errors. How do surveyors measure land, and how do they adjust their measurements?

?? What lets RTK positioning reach centimetre accuracy? || Using only one satellite || *Corrections from a nearby reference station and tracking the carrier wave phase || Turning off the receiver clock || The GPS carrier wavelength is about 19 cm.
