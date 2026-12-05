# BIO.02.05 Systems biology modelling: life as a network of parts
> A cell is not a bag of separate molecules. Genes switch each other on and off, enzymes pass products along chains, and signals loop back to control their own sources. Systems biology studies how these parts work together, and it uses mathematical and computer models to predict what a whole system will do. How did this way of thinking begin, which kinds of models do scientists build, and what are they used for?

## What is systems biology?

**Short answer:** Systems biology looks at **networks** of genes, proteins and metabolites rather than single parts, and asks how behaviour such as rhythms, switches and robustness emerges from their connections. Its roots go back to **Ludwig von Bertalanffy's** general systems theory and to the **1952** **Hodgkin–Huxley** model of the nerve impulse, written as equations. The term spread around **2000**, when genome-scale data and computers made whole-network studies possible.

### What kinds of networks do biologists study?

- **Gene regulatory networks**: which genes control which other genes.
- **Metabolic networks**: the chemical reactions linking nutrients and products.
- **Signalling networks**: chains of proteins that pass messages from the cell surface inward.

### What are network motifs?

Some small wiring patterns appear far more often than chance would predict. **Uri Alon** and colleagues showed in **2002** that motifs such as the **feed-forward loop** recur in bacteria and yeast, each performing a typical job like filtering out brief, noisy signals.

### Why is feedback so important?

**Negative feedback**, where a product slows its own production, keeps levels steady, much like a thermostat. **Positive feedback** can create on-off switches, so a cell commits firmly to a decision such as dividing or specialising.

**Did you know?** The Hodgkin–Huxley equations, worked out partly with a hand-operated calculator, earned Alan Hodgkin and Andrew Huxley a share of the **1963** Nobel Prize in Physiology or Medicine.

**Sources:** [Systems biology (Wikipedia)](https://en.wikipedia.org/wiki/Systems_biology) · [Hodgkin–Huxley model (Wikipedia)](https://en.wikipedia.org/wiki/Hodgkin%E2%80%93Huxley_model) · [Gene regulatory network (Wikipedia)](https://en.wikipedia.org/wiki/Gene_regulatory_network) · [Network motif (Wikipedia)](https://en.wikipedia.org/wiki/Network_motif) · [Ludwig von Bertalanffy (Wikipedia)](https://en.wikipedia.org/wiki/Ludwig_von_Bertalanffy)

**Next:** Knowing the wiring is one thing; predicting behaviour needs maths. Which kinds of models do systems biologists build?

?? Which 1952 model described the nerve impulse with equations? || The Lotka–Volterra model || *The Hodgkin–Huxley model || The Bohr model || It won a share of the 1963 Nobel Prize.

## Which kinds of models do systems biologists use?

**Short answer:** **Differential equation** models describe how amounts of molecules change over time and suit small, well-studied systems. **Boolean** models simplify each gene to "on" or "off" and suit large, poorly measured networks. **Stochastic** models add chance, important when only a few molecules are present. In **2000** two famous synthetic circuits, the **repressilator** (Michael Elowitz and Stanislas Leibler) and a **genetic toggle switch** (Timothy Gardner, Charles Cantor and James Collins), showed that models can guide the building of new behaviours in living cells.

### What are the main model types?

- **Deterministic (ODE) models**: smooth equations, precise when rates are known.
- **Logical or Boolean models**: rough but able to handle hundreds of genes.
- **Stochastic and agent-based models**: capture randomness and individual cells.

### How are models checked?

A model is fitted to experimental data, then used to make a **new prediction**, such as what happens if a gene is removed. If a fresh experiment agrees, confidence grows; if not, the model is revised. Shared standards such as **SBML** (Systems Biology Markup Language, from about **2003**) let models be swapped between programs.

### Why do cells add noise?

Genes are often read in bursts, so identical cells in the same dish can hold very different amounts of a protein. This **noise** can be harmful, but bacteria sometimes use it so that a few cells survive antibiotics while their twins do not.

**Did you know?** The repressilator makes bacteria **blink**: three genes repress each other in a ring, so a glowing reporter protein rises and falls over hours.

**Sources:** [Mathematical and theoretical biology (Wikipedia)](https://en.wikipedia.org/wiki/Mathematical_and_theoretical_biology) · [Repressilator (Wikipedia)](https://en.wikipedia.org/wiki/Repressilator) · [Synthetic biology (Wikipedia)](https://en.wikipedia.org/wiki/Synthetic_biology) · [SBML (Wikipedia)](https://en.wikipedia.org/wiki/SBML) · [Cellular noise (Wikipedia)](https://en.wikipedia.org/wiki/Cellular_noise)

**Next:** Can models be scaled up to whole cells and used to design drugs or fix diseases?

?? What does the repressilator, built in 2000, make bacteria do? || Swim faster || *Blink as three genes repress each other in a ring || Resist all viruses || It was built by Elowitz and Leibler.

## How are systems models used in practice?

**Short answer:** **Genome-scale metabolic models** list every known reaction in an organism and, using **flux balance analysis**, predict growth and the effect of deleting genes; they help engineer microbes that make fuels and medicines. In **2012** a team led by **Markus Covert** published the first **whole-cell model**, of the tiny bacterium *Mycoplasma genitalium*, covering all of its roughly 500 genes. Drug makers use **quantitative systems pharmacology** models to predict doses and side effects before trials.

### Where are these models applied?

- **Biotechnology**: designing yeast and bacteria to make products such as insulin or biofuels.
- **Medicine**: modelling how tumours respond to drug combinations.
- **Public health**: modelling how infections spread inside the body and between people.

### What limits the models?

Many reaction rates are unknown, data are noisy, and cells differ from each other. A model with too many adjustable numbers can fit almost anything without explaining anything, so modellers prefer the simplest model that still predicts well.

### What is happening in India?

Indian groups, for example at the **Indian Institute of Technology Madras** and the **Indian Institute of Science**, build metabolic and network models of pathogens such as *Mycobacterium tuberculosis* to search for drug targets, and of microbes useful in industry.

**Did you know?** Running the 2012 whole-cell model for one division of the bacterium took about **10 hours** on a computer, longer than the real bacterium's cell cycle of roughly 9 hours.

**Sources:** [Metabolic network modelling (Wikipedia)](https://en.wikipedia.org/wiki/Metabolic_network_modelling) · [Flux balance analysis (Wikipedia)](https://en.wikipedia.org/wiki/Flux_balance_analysis) · [Mycoplasma genitalium (Wikipedia)](https://en.wikipedia.org/wiki/Mycoplasma_genitalium) · [Quantitative systems pharmacology (Wikipedia)](https://en.wikipedia.org/wiki/Quantitative_systems_pharmacology) · [Systems biology (Wikipedia)](https://en.wikipedia.org/wiki/Systems_biology)

**Next:** Models live inside cells, so it is time to look at the cell itself. How do cells stick together, and what is the material between them?

?? Which organism was the subject of the first whole-cell model in 2012? || Escherichia coli || *Mycoplasma genitalium || Baker's yeast || It has only about 500 genes.
