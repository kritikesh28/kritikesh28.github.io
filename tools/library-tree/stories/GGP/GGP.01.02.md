# GGP.01.02 Geospatial storytelling: how maps tell stories
> A London doctor who in 1854 marked cholera deaths on a street map of Soho and pointed to a single water pump, a French engineer whose 1869 chart of Napoleon's march on Moscow shows an army melting away in a single shrinking band, and a professor in Baltimore whose online map of a new virus, launched in January 2020, was viewed billions of times: geospatial storytelling uses maps, combined with words, images and data, to explain what happened where, and why it matters. From printed classics to scrolling web stories and live dashboards, it has become one of the most powerful ways to communicate about places. How have maps told stories in the past, how do digital story maps work, and what are the power and responsibilities of map dashboards?

## How have maps told stories in the past?

**Short answer:** Long before computers, some maps were designed not just to locate places but to make an argument. In 1854, **John Snow** mapped cholera deaths around a water pump in London's Soho to show that the disease spread through water. In 1869, **Charles Minard** drew Napoleon's invasion of Russia as a band whose width showed the size of the army, combining place, time, temperature and loss in one image. Such maps turned data into stories that readers could grasp at a glance.

### What makes a map tell a story?

- **A clear question**: the map is built to show one idea, such as where a disease came from.
- **Data in place**: events, numbers or movements placed on the map where they happened.
- **Guided reading**: titles, notes and design that lead the reader to the main point.

### How did John Snow's map support a new idea?

In the mid-nineteenth century, most doctors believed cholera spread through bad air, or miasma. The London physician **John Snow** suspected it spread through contaminated water. When a severe outbreak struck Soho in late August 1854, killing hundreds of people in a few weeks, Snow investigated house by house and found that most victims had drawn water from a pump on **Broad Street**. He persuaded local officials to remove the pump's handle in early September, and the outbreak, already declining, came to an end. In a later edition of his book on cholera, he published a map marking each death with a small bar at its address, revealing a cluster around the pump. Snow's map is now celebrated as a founding moment of both **epidemiology** and spatial analysis, though his idea was accepted only years later.

### Why is Minard's map of Napoleon's march so admired?

In 1869, the retired French civil engineer **Charles Joseph Minard** published a graphic of Napoleon's disastrous Russian campaign of 1812. A thick tan band starts at the Polish border with about 422,000 soldiers and narrows as it moves toward Moscow, its width always proportional to the number of men still marching; a thin black band traces the retreat, shrinking to about 10,000 by the end. Beneath it, a line chart links the retreat to the freezing temperatures of the Russian winter, and dates and river crossings are marked along the way. In 1983, the American statistician **Edward Tufte** wrote that it "may well be the best statistical graphic ever drawn", because it shows six kinds of information, including size, location, direction, temperature and time, in one clear picture.

**Did you know?** A replica of the Broad Street pump, without a handle, stands today in London's Soho near the site of the original, beside a pub named after John Snow.

**Sources:** [John Snow site (UCLA Fielding School of Public Health)](https://epi-snow.ph.ucla.edu/) · [John Snow: cholera and the Broad Street pump (London Museum)](https://www.londonmuseum.org.uk/collections/london-stories/john-snow-cholera-broad-street-pump/) · [Mapping disease: John Snow and cholera (Royal College of Surgeons of England)](https://rcseng.ac.uk/library-and-publications/library/blog/mapping-disease-john-snow-and-cholera/) · [Charles Minard's cartography and infographics (National Geographic)](https://www.nationalgeographic.com/culture/article/charles-minard-cartography-infographics-history) · [Charles Joseph Minard (Linda Hall Library)](https://www.lindahall.org/about/news/scientist-of-the-day/charles-joseph-minard)

**Next:** Today, maps can move, zoom and change as readers scroll, letting stories unfold step by step on a screen. How do digital story maps work?

?? What did John Snow's 1854 map show cholera deaths clustered around? || A hospital || *A water pump on Broad Street || A railway station || It supported his idea that cholera spread through water.

## How do digital story maps work?

**Short answer:** A **story map** combines interactive maps with text, photographs, video and charts in a sequence that guides readers through a narrative. Many use **scrollytelling**, where the map zooms, pans or changes layers as the reader scrolls down the page. Tools such as Esri's **ArcGIS StoryMaps** and open-source libraries let journalists, scientists, teachers and governments build such stories without writing much code. Good story maps follow the rules of both storytelling and cartography: a clear message, a logical order and simple, readable maps.

### What are the building blocks of a story map?

- **Maps and layers**: interactive or static maps that change at each step.
- **Narrative text and media**: short passages, photos, videos and charts that explain each scene.
- **Sequence**: a guided order, often driven by scrolling, from introduction to conclusion.

### How do newsrooms and scientists use scrollytelling?

From the early 2010s, news organisations began publishing long online stories in which maps changed as readers scrolled, showing, for example, the path of a cyclone, the spread of a wildfire or the shrinking of a glacier over decades. Scientists and agencies adopted the same approach to explain complex findings to the public: a story might start with a satellite view of a river basin, zoom into a dam, then overlay rainfall data and flood maps to show how a disaster unfolded. Because each step shows only one idea, readers can follow complex spatial stories without being overwhelmed. Designers keep text short, use consistent colours and symbols from step to step, and make sure the story still works on small phone screens, where most readers now see it.

### What tools are used to build story maps?

Esri, the company behind the widely used ArcGIS mapping software, introduced **Story Map** templates in the early 2010s and launched the newer **ArcGIS StoryMaps** in 2019, which lets users combine maps, text and media in a web page by dragging and dropping elements. Story maps are used by schools, museums, governments and non-profit groups, for example to explain conservation projects or local history. Open-source alternatives, such as web mapping libraries that respond to scrolling, give developers more control. In India, the space agency ISRO's **Bhuvan** geoportal, launched in 2009, provides satellite imagery and thematic maps that are used in planning and in public information projects, and many state governments publish map-based stories and dashboards about water, forests and development schemes.

**Did you know?** Minard's map has been redrawn hundreds of times as a test case for new mapping and visualisation software.

**Sources:** [What is ArcGIS StoryMaps? (Esri Developers)](https://developers.arcgis.com/documentation/app-builders/no-code/arcgis-storymaps/introduction-to-arcgis-storymaps/) · [Esri's storytelling solutions, an overview (ArcGIS Blog)](https://www.esri.com/arcgis-blog/products/arcgis-storymaps/constituent-engagement/esris-storytelling-solutions-an-overview) · [What is ArcGIS StoryMaps? (United Nations Geospatial portal help)](https://geoportal.un.org/arcgis/portalhelp/en/storymaps/get-started/what-is-arcgis-storymaps.htm) · [The map that changed medicine (ArcGIS StoryMaps)](https://storymaps.arcgis.com/stories/2163224d2392487c98c0defeb465dc48) · [Mapping time: Minard's map of Napoleon's Russian campaign (Esri Press)](https://esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/mapping-time-illustrated-minards-map-napoleons-russian-campaign-1812.pdf)

**Next:** Some map stories never end: they update every day as new data arrive, and millions rely on them in a crisis. What are the power and responsibilities of map dashboards?

?? What is scrollytelling? || Printing maps on scrolls || *Stories where maps and graphics change as the reader scrolls || A kind of map projection || Each step shows one idea as the reader moves down the page.

## What are the power and responsibilities of map dashboards?

**Short answer:** A **dashboard** is a live web page that combines maps, charts and numbers, updated as new data arrive. During the COVID-19 pandemic, the **Johns Hopkins University** dashboard, launched in January 2020, became one of the world's most viewed sources of information, showing how maps can inform governments and the public in real time. But maps and dashboards can also mislead through poor data, careless colours or misleading comparisons, so their makers carry a responsibility to be accurate, transparent and fair.

### What makes a trustworthy map dashboard?

- **Reliable, documented data**: clear sources, update times and notes on gaps.
- **Fair comparisons**: rates per population rather than raw counts when comparing places.
- **Honest design**: colours, class breaks and scales that do not exaggerate or hide patterns.

### How did the Johns Hopkins COVID-19 map work?

In January 2020, as a new coronavirus spread from Wuhan in China, the engineering professor **Lauren Gardner** and her graduate student Ensheng Dong at Johns Hopkins University in Baltimore built an online map tracking confirmed cases by country and region. Launched on 22 January, it gathered data from health agencies, news reports and official websites, at first entered largely by hand and later through automated systems, and showed cases as red circles sized by number. Within weeks it was being viewed millions of times a day, and it was used by journalists, governments and researchers worldwide; it was eventually viewed billions of times. In 2022, Gardner received a Lasker Award for public service for the dashboard. It ended its daily updates in March 2023.

### How can maps mislead, and how can storytellers avoid it?

Maps carry authority, so their flaws can spread quickly. A map of total COVID-19 cases, for example, will highlight places with large populations or more testing rather than places with the greatest risk, unless it shows **rates** per person. Large but thinly populated areas dominate maps shaded by region, even if few people live there. Choices of colour, class breaks and map projection can make differences look dramatic or trivial, and leaving out uncertainty can make estimates seem exact. Responsible geospatial storytellers explain their data sources, show uncertainty, use fair comparisons, choose colours carefully and consider how people in the places mapped might be affected, especially when mapping sensitive topics such as disease, poverty or crime.

**Did you know?** The Johns Hopkins COVID-19 dashboard began as a side project run largely by a doctoral student, and its underlying data were shared openly for researchers worldwide.

**Sources:** [Behind the Johns Hopkins University coronavirus dashboard (Nature Index)](https://www.nature.com/nature-index/news/behind-the-johns-hopkins-university-coronavirus-dashboard) · [The coronavirus tracker map and Lauren Gardner (Johns Hopkins Magazine)](https://hub.jhu.edu/magazine/2020/summer/coronavirus-tracker-map-lauren-gardner) · [Mapping COVID-19: millions rely on online tracker of cases worldwide (NPR)](https://www.npr.org/2020/04/13/833073670/mapping-covid-19-millions-rely-on-online-tracker-of-cases-worldwide) · [Johns Hopkins Covid dashboard: a PhD project viewed 2.5 billion times (Times Higher Education)](https://www.timeshighereducation.com/node/725860) · [Creator of Johns Hopkins COVID tracker wins top US science award (Al Jazeera)](https://www.aljazeera.com/amp/news/2022/9/29/creator-of-johns-hopkins-covid-tracker-wins-top-us-science-award)

**Next:** Every map, from a story map to a dashboard, starts by flattening the round Earth onto a flat screen or page, and that cannot be done without distortion. How do map projections work, and why do they distort the world?

?? Why should maps comparing places often show rates per person rather than total counts? || Totals are always wrong || *Totals mainly highlight places with large populations || Rates are easier to colour || Fair comparisons avoid misleading readers.
