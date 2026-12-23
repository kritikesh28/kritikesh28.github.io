# ESS.02.04 Climate modelling: building a virtual Earth to see the future
> A 1967 paper by Syukuro Manabe and Richard Wetherald that first calculated realistically how doubling carbon dioxide would warm the air, a 2021 Nobel Prize in Physics shared by Manabe and the German oceanographer Klaus Hasselmann for modelling Earth's climate, a 2019 study finding that climate models published since the 1970s had correctly projected the warming that followed, India's first Earth system model built at Pune, and NASA datasets that sharpen global projections to about 25 kilometres: climate modelling is the use of mathematical and computer models, from simple energy balances to vast Earth system models, to understand how the climate works and to project how it may change. What are climate models and how do they work, how are regional climate projections made, and how do scientists test models and handle uncertainty?

## What are climate models and how do they work?

**Short answer:** A **climate model** represents the climate system with equations based on physical laws, such as the conservation of energy, mass and momentum, solved for the atmosphere, oceans, land and ice. Models range from simple **energy balance models**, which balance incoming sunlight against outgoing heat, to **global climate models**, also called general circulation models, which divide the planet into a three-dimensional grid of boxes and calculate winds, temperatures, moisture and currents step by step through time. Modern **Earth system models** add the carbon cycle, vegetation, aerosols and atmospheric chemistry, and their results are compared in the international **Coupled Model Intercomparison Project**.

### What kinds of climate models are there?

- **Energy balance models**: simple models of the planet's overall energy budget, often a single equation.
- **Global climate and Earth system models**: three-dimensional models of the whole climate system.
- **Regional climate models**: high-resolution models of one region, driven by global models at their edges.

### How do energy balance models work?

The simplest **energy balance model** treats Earth as a single point and asks what temperature makes outgoing infrared radiation equal to the sunlight absorbed, which gives about minus 18 °C without a greenhouse effect and shows clearly why greenhouse gases warm the surface. In 1969 the Soviet climatologist **Mikhail Budyko** and the American **William Sellers** independently built one-dimensional energy balance models that varied with latitude and included the **ice-albedo feedback**, and found that if sunlight dropped enough, ice could spread to cover the whole planet, an early hint of the **snowball Earth** idea. Because they run in seconds, energy balance models and simple **climate emulators** remain useful for teaching, for exploring feedbacks and for quickly estimating the warming produced by thousands of emission scenarios in integrated assessment models. Their weakness is that they cannot show where rain falls, how winds and currents change or how extremes behave, which requires far more detailed models.

### How do global climate models work?

A **global climate model** divides the atmosphere and ocean into millions of grid boxes, typically about 100 kilometres across with dozens of vertical layers, and uses supercomputers to solve the equations of fluid motion, thermodynamics and radiation for each box, in time steps of minutes, over decades or centuries. Processes smaller than a grid box, such as clouds, thunderstorms and turbulence, are represented by approximations called **parameterisations**, which are a major source of differences between models. In 1967 **Syukuro Manabe** and **Richard Wetherald** published a model showing that doubling carbon dioxide would warm the surface by about 2 °C, and in 1969 Manabe and **Kirk Bryan** coupled an atmosphere model to an ocean model for the first time; Manabe shared the 2021 Nobel Prize in Physics with **Klaus Hasselmann**, who showed how to link weather and climate and to detect human fingerprints in climate change. Today dozens of modelling centres, including India's Indian Institute of Tropical Meteorology in Pune with its **IITM Earth System Model**, run coordinated experiments for the Coupled Model Intercomparison Project, whose sixth phase underpinned the IPCC's Sixth Assessment Report.

**Did you know?** The 2021 Nobel Prize in Physics was the first ever given for climate science, honouring Syukuro Manabe and Klaus Hasselmann for modelling Earth's climate.

**Sources:** [The Nobel Prize in Physics 2021, Press Release (Nobel Prize Outreach)](https://nobelprize.org/prizes/physics/2021/press-release/) · [The Nobel Prize in Physics 2021: Physics for Climate and Other Complex Phenomena (Royal Swedish Academy of Sciences)](https://www.kva.se/en/news/nobelpriset-i-fysik-2021-2/) · [The IITM Earth System Model (arXiv)](https://arxiv.org/pdf/2101.03410) · [Climate Modelling (Centre for Climate Change Research, Indian Institute of Tropical Meteorology)](https://cccr.tropmet.res.in/climate-modeling.php) · [Climate model (Wikipedia)](https://en.wikipedia.org/wiki/Climate_model)

**Next:** Global models see the planet in boxes about 100 kilometres wide, too coarse for a single valley or city. How are regional climate projections made?

?? Which two scientists shared the 2021 Nobel Prize in Physics for climate modelling, along with Giorgio Parisi? || James Hansen and Michael Mann || *Syukuro Manabe and Klaus Hasselmann || Svante Arrhenius and John Tyndall || Manabe pioneered coupled climate models, and Hasselmann linked weather and climate.

## How are regional climate projections made?

**Short answer:** Because global models are too coarse to capture mountains, coastlines and local rainfall, scientists use **downscaling** to produce detailed regional projections. **Dynamical downscaling** runs a **regional climate model** at resolutions of about 10 to 50 kilometres over one region, using a global model's output at its boundaries, while **statistical downscaling** uses relationships between large-scale and local climate observed in the past. Since all models have systematic errors, or **biases**, such as being too wet or too cold in some places, their output is usually **bias-corrected** against observations before it is used for planning. The **CORDEX** programme, launched by the World Climate Research Programme in 2009, coordinates regional modelling for every continent, including South Asia.

### How do scientists get local detail from global models?

- **Regional climate models**: high-resolution physical models nested inside global models.
- **Statistical downscaling**: equations linking large-scale patterns to local weather records.
- **Bias correction**: adjusting model output so that its statistics match observed climate.

### How do regional climate models work?

A **regional climate model** uses the same kinds of equations as a global model but on a finer grid covering only part of the world, such as South Asia, with the winds, temperatures and moisture at its edges supplied by a global model or by a reanalysis of past weather. The finer grid represents the Himalaya, the Western Ghats and coastlines much better, and so produces more realistic patterns of monsoon rainfall, heavy downpours and temperature in mountains and valleys. The **Coordinated Regional Climate Downscaling Experiment**, or CORDEX, organises groups of modelling centres to downscale the same global models over agreed regions, and its South Asia branch has been coordinated by the Indian Institute of Tropical Meteorology in Pune. Regional models are expensive to run and inherit any errors from the global model driving them, so scientists use several combinations of global and regional models to judge how robust a projected change is.

### What are bias correction and statistical downscaling?

**Bias correction** compares a model's simulation of a past period with observations and adjusts its future output accordingly, for example by shifting temperatures by a fixed amount or, in **quantile mapping**, matching the whole distribution so that the model's rare hot days and heavy rain days line up with observed ones. **Statistical downscaling** goes further, using relationships between large-scale variables, such as pressure patterns and humidity, and local weather at stations, to estimate local climate from global model output. NASA's **NEX-GDDP-CMIP6** dataset, for example, combines bias correction and spatial disaggregation to provide daily temperature and rainfall projections from dozens of global models on a grid of about 25 kilometres for the whole world, widely used to study heat, crops and water. These methods are cheap and practical, but they assume that past relationships will hold in a changed climate and can hide differences in physics between models, so scientists recommend using them with care and comparing several methods.

**Did you know?** NASA's NEX-GDDP-CMIP6 dataset provides downscaled daily climate projections at about 25 kilometres for the entire globe from dozens of climate models.

**Sources:** [NASA Earth Exchange Global Daily Downscaled Projections (NASA Center for Climate Simulation)](https://www.nccs.nasa.gov/services/data-collections/land-based-products/nex-gddp-cmip6) · [NASA Global Daily Downscaled Projections, CMIP6 (Scientific Data)](https://www.nature.com/articles/s41597-022-01393-4) · [Earth System Model Development Version 2 (Indian Institute of Tropical Meteorology)](https://cccr.tropmet.res.in/esm/model-esmv2.php) · [NEX-GDDP-CMIP6 Technical Note (NASA)](https://www.nccs.nasa.gov/sites/default/files/NEX-GDDP-CMIP6-Tech_Note_4.pdf) · [NEX-GDDP Dataset Guide (Purdue University Rosen Center for Advanced Computing)](https://docs.rcac.purdue.edu/datasets/meteorological/NEXGDDP)

**Next:** If different models give different answers, how much should we trust them? How do scientists test models and handle uncertainty?

?? What is running a high-resolution regional model inside a global model called? || Statistical downscaling || *Dynamical downscaling || Quantile mapping || Statistical downscaling instead uses observed relationships between large-scale and local climate.

## How do scientists test models and handle uncertainty?

**Short answer:** Scientists test models by checking how well they reproduce the observed climate, past changes such as the twentieth-century warming and the cooling after volcanic eruptions, and ancient climates, and a 2019 study by **Zeke Hausfather** and colleagues found that 17 models published since the 1970s had all projected warming correctly, with 14 matching closely once differences in emissions were accounted for. Projections carry three main kinds of uncertainty: **internal variability**, **model uncertainty** and **scenario uncertainty**. To measure them, scientists run **ensembles**: many runs of one model with slightly different starting conditions, runs of many different models, and runs under different emission scenarios.

### What are the three main sources of uncertainty?

- **Internal variability**: natural ups and downs, such as El Niño, that dominate the next decade or two.
- **Model uncertainty**: differences between models in how they represent clouds and other processes.
- **Scenario uncertainty**: unknown future emissions, which dominate by the end of the century.

### How are ensembles used?

An **initial-condition ensemble**, or large ensemble, runs one model dozens of times with tiny changes in its starting state, like the flap of a butterfly's wings, so that each member follows a different but equally plausible path of natural variability while sharing the same forced climate change; comparing members shows how much of a trend, such as a wet or dry decade, could be due to chance. **Multi-model ensembles**, such as those of the Coupled Model Intercomparison Project, compare models built by different teams to reveal model uncertainty, and **scenario ensembles** run the models under several Shared Socioeconomic Pathways to show how outcomes depend on emissions. Climate scientists **Ed Hawkins** and **Rowan Sutton** showed in 2009 that for global temperature, internal variability matters most in the next decade or two, model differences matter over the middle of the century, and the emissions scenario becomes the biggest factor by 2100. Ensembles therefore turn a single uncertain forecast into a range of possible futures with probabilities, which planners can use to prepare for both likely and worst-case outcomes.

### How are models evaluated, and how reliable are they?

Model evaluation compares simulations with observations of temperature, rainfall, sea ice, ocean heat and many other variables, tests whether models reproduce phenomena such as the monsoon and El Niño, and checks their response to known events, such as the cooling of about 0.5 °C after the eruption of Mount Pinatubo in 1991, which models predicted in advance. Hausfather and colleagues' study of 17 past projections from 1970 to 2007, published in 2020 in Geophysical Research Letters, found that the earliest models, though crude, had projected the warming that followed remarkably well. But models also have known weaknesses: they disagree on how clouds respond to warming, simulate regional rainfall less reliably than temperature, and some of the latest generation run "hot", with climate sensitivities above 5 °C that appear inconsistent with other evidence. For this reason the IPCC's Sixth Assessment Report combined model results with observations, past climates and physical understanding, rather than simply averaging models, to produce its best estimates and ranges.

**Did you know?** When Mount Pinatubo erupted in 1991, a NASA climate model predicted the global cooling of about half a degree that followed, before it was observed.

**Sources:** [Historical Climate Models Accurately Projected Global Warming (MIT Climate Portal)](https://climate.mit.edu/posts/historical-climate-models-accurately-projected-global-warming) · [Study Confirms Climate Models Are Getting Future Warming Projections Right (NASA)](https://science.nasa.gov/earth/climate-change/study-confirms-climate-models-are-getting-future-warming-projections-right/) · [Early Climate Modelers Got Global Warming Right, New Report Finds (University of California, Berkeley)](https://news.berkeley.edu/2019/12/04/early-climate-modelers-got-global-warming-right-new-report-finds/) · [Evaluating the Performance of Past Climate Model Projections, abstract (NASA Goddard Institute for Space Studies)](https://www.giss.nasa.gov/pubs/abs/ha08910q.html) · [IPCC AR6 Working Group I Headline Statements (Intergovernmental Panel on Climate Change)](https://ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Headline_Statements.pdf)

**Next:** Models are tested against the past, and Earth's deep past holds natural climate experiments far bigger than anything in the instrumental record. How do scientists read ancient climates from ice, rocks and sediments?

?? Which kind of ensemble runs one model many times with tiny changes in its starting conditions? || A scenario ensemble || *An initial-condition ensemble || A multi-model ensemble || It shows how much natural variability alone can shape a trend.
