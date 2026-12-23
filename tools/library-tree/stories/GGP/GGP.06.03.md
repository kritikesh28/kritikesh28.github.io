# GGP.06.03 Spatial interaction models: how geographers predict flows between places
> A Victorian geographer who noticed in 1885 that most migrants move only short distances, an American who wrote a "law of retail gravitation" in 1931, a British mathematician who in 1967 rebuilt the gravity model from the statistics of entropy, a Dutch economist who used it to explain world trade and later won the first Nobel Prize in economics, and railway ticket data showing that about 9 million Indians moved between states for work each year in the early 2010s: spatial interaction models are the mathematical tools geographers use to predict how many people, goods, phone calls or shoppers will flow from one place to another. Where did the idea of a gravity model for human movement come from, how did later models make it more realistic, and where are spatial interaction models used today?

## Where did the idea of a gravity model for human movement come from?

**Short answer:** Since the nineteenth century, scholars have noticed that flows between two places tend to grow with their size and shrink with the distance between them, much like Newton's law of gravity. The geographer **Ernst Georg Ravenstein** set out his "laws of migration" in 1885, **William J. Reilly** proposed a **law of retail gravitation** in 1931, and **George Kingsley Zipf** showed in 1946 that travel between cities rose roughly with the product of their populations divided by distance. The sociologist **Samuel Stouffer** offered a rival idea in 1940: what matters is not distance itself but the number of **intervening opportunities** along the way.

### What are the basic parts of a spatial interaction model?

- **Origins**: places that produce flows, measured by population, jobs or output.
- **Destinations**: places that attract flows, measured by jobs, shops or market size.
- **Friction of distance**: the cost, time or effort of moving between them, which reduces flows.

### What did the early gravity laws say?

Ravenstein, working with British census returns, observed that most migrants travel short distances, that those who go further usually head for great centres of commerce and industry, and that each main current of migration produces a smaller counter-current. In the 1850s the American economist Henry Carey had already compared human society to a physical system in which people are drawn to large centres. Reilly applied the idea to shopping in 1931, proposing that two cities attract retail trade from a town between them in direct proportion to their populations and in inverse proportion to the square of their distances from that town; in 1949 **Paul Converse** used this to calculate a **breaking point** where a shopper is equally likely to go either way. Zipf, studying bus, railway and airline journeys in the United States, found that movements between pairs of cities followed his **P1 P2 / D** rule. In 1956 the geographer **Edward Ullman** summed up why interaction happens at all with three conditions: **complementarity** between places, the absence of **intervening opportunities**, and **transferability**, meaning that the cost of moving is bearable.

### What is the theory of intervening opportunities?

Stouffer argued in 1940 that the number of people moving a given distance is proportional to the number of opportunities at that distance and inversely proportional to the number of opportunities closer to home, so a job or house in a nearby town can capture a migrant who might otherwise have gone further. Studying migration within Cleveland, Ohio, he showed that this idea fitted the data at least as well as plain distance. Intervening opportunities explain patterns that pure gravity models miss, such as why a large city surrounded by many other cities may draw fewer long-distance migrants than an isolated city of the same size. The idea influenced trip distribution methods in transport planning in the 1950s and 1960s and returned in modern physics-inspired models of mobility, which combine it with large datasets from mobile phones, social media and travel cards. Together, gravity and intervening opportunities remain the two classic ways of thinking about how distance and competition between destinations shape flows.

**Did you know?** Ravenstein, a German-born geographer who worked in London, presented his laws of migration to the Statistical Society in 1885 and 1889, and his papers are still among the most cited works on migration.

**Sources:** [The Laws of Migration (Journal of the Statistical Society of London)](https://doi.org/10.2307/2979181) · [Samuel Stouffer (Encyclopedia.com)](https://www.encyclopedia.com/people/social-sciences-and-law/sociology-biographies/samuel-stouffer) · [Human Mobility: Models and Applications (arXiv)](https://arxiv.org/abs/1710.00004) · [Human migration (Britannica)](https://www.britannica.com/topic/human-migration) · [Reilly's law of retail gravitation (Wikipedia)](https://en.wikipedia.org/wiki/Reilly%27s_law_of_retail_gravitation)

**Next:** The early gravity laws were borrowed from physics, and critics asked why people should behave like planets. How did later models make spatial interaction more realistic?

?? Who proposed a "law of retail gravitation" in 1931 to explain which city shoppers would choose? || Ernst Georg Ravenstein || *William J. Reilly || Samuel Stouffer || Reilly said trade is drawn in proportion to population and in inverse proportion to the square of distance.

## How did later models make spatial interaction more realistic?

**Short answer:** In 1967 the British mathematician and geographer **Alan Wilson** showed that gravity-type models can be derived without any appeal to physics, by finding the **most probable pattern of trips** that fits known totals, a method called **entropy maximisation**. In 1971 he set out a **family of spatial interaction models**, unconstrained, production-constrained, attraction-constrained and doubly constrained, depending on which totals are known. **David Huff** turned retail gravity into a **probability** that a shopper chooses each store in 1963 and 1964, and later models added competition between nearby destinations and parameter-free laws of mobility.

### Which members of the spatial interaction family are used?

- **Production-constrained**: known departures from each origin, used to predict where shoppers spend.
- **Attraction-constrained**: known arrivals at each destination, used to place homes around job centres.
- **Doubly constrained**: both totals known, used for commuting trips between home and work.

### How did entropy maximisation change the gravity model?

Wilson, then working on transport studies in Britain, asked a simple question: given how many trips start in each zone, how many end in each zone and the total amount of travel cost, which pattern of individual trips can happen in the largest number of ways? Using the statistical idea of **entropy**, borrowed from physics and information theory, he showed that the answer has the form of a gravity model, with flows declining exponentially with cost and with **balancing factors** that make the totals add up. This gave the gravity model a firm statistical basis, explained why the distance term should take certain forms, and linked spatial interaction to theories of choice in economics. The **doubly constrained model** became a standard step in four-stage transport models around the world, while the production-constrained **retail model** was used to predict how new shopping centres would draw spending away from old ones. Wilson's work also inspired models of how whole urban systems evolve when shops and services respond to the flows they attract.

### How do the Huff and later models work?

Huff, at the University of California, Los Angeles, proposed that the probability that a consumer in one area visits a particular store equals that store's **attractiveness**, often measured by floor area, divided by travel distance raised to a power, as a share of the same value for all competing stores. Unlike Reilly's law, which drew a single line between two cities, the **Huff model** gives every store a share of every neighbourhood, and it is still built into commercial geographic information systems used to plan shops, banks, hospitals and petrol pumps. In 1983 **A. Stewart Fotheringham** added a **competing destinations** term, recognising that a store or city surrounded by many similar destinations behaves differently from an isolated one. In 2012 **Filippo Simini** and colleagues proposed the **radiation model**, a parameter-free law that predicts commuting and migration from the populations of origin and destination and the population living closer to the origin than the destination, a modern version of Stouffer's intervening opportunities.

**Did you know?** The radiation model of 2012 needs no fitted parameters at all: it predicts flows using only population data, and its authors tested it against commuting, phone calls and freight in the United States.

**Sources:** [A Family of Spatial Interaction Models, and Associated Developments (Environment and Planning A)](https://journals.sagepub.com/doi/10.1068/a030001) · [Defining and Estimating a Trading Area (Journal of Marketing)](https://doi.org/10.2307/1249154) · [A New Set of Spatial-Interaction Models: The Theory of Competing Destinations (Environment and Planning A)](https://ideas.repec.org/a/sae/envira/v15y1983i1p15-36.html) · [A Universal Model for Mobility and Migration Patterns (Nature)](https://www.nature.com/articles/nature10856) · [Market Area Analysis for Retail and Service Locations with MCI (The R Journal)](https://journal.r-project.org/articles/RJ-2017-020/)

**Next:** With a firm statistical basis, spatial interaction models spread from geography to economics, epidemiology and business. Where are spatial interaction models used today?

?? Who derived the gravity model from entropy maximisation in 1967? || David Huff || *Alan Wilson || George Kingsley Zipf || He found the most probable pattern of trips that fits known totals.

## Where are spatial interaction models used today?

**Short answer:** Spatial interaction models are used to forecast **traffic and commuting**, choose sites for **shops, hospitals and schools**, estimate **migration**, track the spread of **epidemics** through travel, and explain **international trade**. The Dutch economist **Jan Tinbergen**, who shared the first Nobel Prize in economics in 1969, applied the gravity model to trade between countries in 1962, and it has since become, in the words of a 2016 guide published by the World Trade Organization and UNCTAD, one of the most successful tools for trade policy analysis. In India the **Economic Survey 2016 to 17** used a gravity model with railway ticket data to study migration between states.

### Where are spatial interaction models applied?

- **Transport and land use**: trip distribution in city and regional transport models.
- **Business and services**: catchment areas and sales forecasts for stores, banks and clinics.
- **Trade, migration and health**: flows of goods, people and infectious diseases between places.

### How is the gravity model used to study trade?

Tinbergen's 1962 study found that trade between two countries rises with the size of their economies and falls with the distance between them, and later work added shared borders, common language, colonial ties, trade agreements and tariffs. For decades economists debated why such a simple equation worked so well, until theorists showed that it follows from standard models of trade. In 2003 **James Anderson** and **Eric van Wincoop** introduced **multilateral resistance**, the idea that trade between two countries depends on their barriers with all other partners too, and used it to show that an earlier estimate that Canadian provinces traded about 22 times more with each other than with American states greatly exaggerated the effect of the border. Today the **structural gravity model** is used to estimate the effects of trade agreements, sanctions, tariffs and even pandemics on world trade, with large datasets covering almost every pair of countries.

### How has India used spatial interaction models?

The **Economic Survey 2016 to 17**, prepared by the Ministry of Finance, used data from unreserved railway tickets for 2011 to 2012 through 2015 to 2016 to estimate that about 9 million people moved between states each year, mainly for work, far more than older census-based estimates suggested. Its gravity model found that a 1 percent increase in distance reduced net migration between states by about 1.7 percent, that sharing a border raised flows, and that language did not appear to be a major barrier. Uttar Pradesh and Bihar together accounted for about half of all net out-migrants, while the Delhi region, Maharashtra, Goa and Tamil Nadu were major destinations. Beyond migration, Indian planners use spatial interaction models in transport studies for metro and bus networks, in locating health facilities and schools, and in market studies for retail chains, while researchers use mobile phone and travel data to trace movement during festivals, floods and disease outbreaks.

**Did you know?** Tinbergen shared the first Nobel Memorial Prize in Economic Sciences in 1969 with the Norwegian economist Ragnar Frisch, for building dynamic models of how economies work.

**Sources:** [An Advanced Guide to Trade Policy Analysis: The Structural Gravity Model (World Trade Organization)](https://www.wto.org/english/res_e/publications_e/advancedguide2016_e.htm) · [Gravity with Gravitas: A Solution to the Border Puzzle (American Economic Review)](https://doi.org/10.1257/000282803321455214) · [India on the Move and Churning: New Evidence (Economic Survey, Ministry of Finance)](https://www.indiabudget.gov.in/budget2017-2018/es2016-17/echap12.pdf) · [Jan Tinbergen: Facts (Nobel Prize)](https://www.nobelprize.org/prizes/economic-sciences/1969/tinbergen/facts/) · [Gravity model of trade (Wikipedia)](https://en.wikipedia.org/wiki/Gravity_model_of_trade)

**Next:** Predicting flows is only the first step: planners must then decide where homes, jobs, roads and parks should go. How do urban and regional planners shape cities and regions?

?? Which economist applied the gravity model to trade between countries in 1962? || Alan Wilson || *Jan Tinbergen || Ragnar Frisch || He found that trade rises with economic size and falls with distance.
