# BIO.02.04 Omics data analysis: reading all the molecules at once
> For most of the twentieth century, biologists studied one gene or one protein at a time. Today a single experiment can measure every gene's activity, thousands of proteins and hundreds of small molecules together. These "omics" methods produce mountains of numbers, and making sense of them needs statistics, computing and careful thinking. What are the omics, how are their data analysed, and what pitfalls do scientists watch for?

## What are the "omics"?

**Short answer:** The suffix **-omics** means studying a whole set of molecules at once. **Genomics** reads all the DNA, **transcriptomics** measures all the RNA messages being made, **proteomics** catalogues proteins and **metabolomics** measures small molecules such as sugars and amino acids. The word "genomics" was coined in **1986** by the geneticist **Thomas Roderick**, and the other terms followed in the **1990s** as new machines made whole-set measurements possible.

### What does each omics layer tell us?

- **Genome**: the stored instructions, mostly the same in every cell of a body.
- **Transcriptome**: which instructions a cell is reading right now, which differs between liver, brain and skin.
- **Proteome and metabolome**: the working machines and the chemical traffic they produce.

### How are these molecules measured?

DNA and RNA are read by **sequencing** machines; RNA counting by sequencing is called **RNA-seq**, widely used since about **2008**. Proteins and metabolites are usually identified by **mass spectrometry**, which weighs molecules very precisely, often after separating them by chromatography.

### Why combine several layers?

A gene may be read heavily without much protein being made, or a protein may be present but inactive. **Multi-omics** studies combine layers to see the full chain from gene to function, for example in cancer research.

**Did you know?** Before RNA-seq, scientists used **microarrays**, glass slides dotted with thousands of DNA probes that glowed when matching RNA stuck to them; the first gene-expression microarray study was published in **1995**.

**Sources:** [Omics (Wikipedia)](https://en.wikipedia.org/wiki/Omics) · [Transcriptomics technologies (Wikipedia)](https://en.wikipedia.org/wiki/Transcriptomics_technologies) · [Proteomics (Wikipedia)](https://en.wikipedia.org/wiki/Proteomics) · [Metabolomics (Wikipedia)](https://en.wikipedia.org/wiki/Metabolomics) · [RNA-Seq (Wikipedia)](https://en.wikipedia.org/wiki/RNA-Seq)

**Next:** An RNA-seq experiment produces millions of reads per sample. How do scientists turn these into a list of genes that truly change?

?? Which technique measures all the RNA messages in a sample by sequencing? || X-ray crystallography || *RNA-seq || Gel filtration || It has been widely used since about 2008.

## How are omics data analysed?

**Short answer:** Analysis runs as a **pipeline**: raw reads are checked for quality, mapped to a reference genome and counted per gene; counts are then **normalised** so samples of different sizes can be compared. Statistical tests then look for genes that differ between groups, such as healthy and diseased tissue. Because tens of thousands of genes are tested at once, scientists correct for **multiple testing**, often with the **false discovery rate** method of **Yoav Benjamini** and **Yosef Hochberg** (**1995**).

### What are the main steps?

- **Quality control**: removing bad reads and spotting failed samples.
- **Alignment and counting**: matching reads to genes and adding them up.
- **Differential analysis**: finding genes whose activity changes between conditions.

### Why is multiple testing a problem?

If 20,000 genes are each tested at a 5 percent chance of a false alarm, about **1,000** genes would look "significant" by luck alone. Controlling the false discovery rate keeps the expected share of false hits among the reported genes small.

### How are the results interpreted?

A list of hundreds of changed genes is hard to read, so scientists test whether certain pathways or Gene Ontology terms are over-represented. Pictures help too: **heatmaps**, **volcano plots** and **principal component analysis** plots show patterns at a glance.

**Did you know?** The Benjamini–Hochberg paper on the false discovery rate became one of the most cited statistics papers ever, largely because of genomics.

**Sources:** [Gene expression profiling (Wikipedia)](https://en.wikipedia.org/wiki/Gene_expression_profiling) · [False discovery rate (Wikipedia)](https://en.wikipedia.org/wiki/False_discovery_rate) · [Multiple comparisons problem (Wikipedia)](https://en.wikipedia.org/wiki/Multiple_comparisons_problem) · [Gene set enrichment analysis (Wikipedia)](https://en.wikipedia.org/wiki/Gene_set_enrichment_analysis) · [Volcano plot (statistics) (Wikipedia)](https://en.wikipedia.org/wiki/Volcano_plot_(statistics))

**Next:** Most omics studies grind up whole tissues, mixing many cell types. What happens when scientists measure one cell at a time?

?? Why do omics studies correct for multiple testing? || To save computer memory || *Because testing thousands of genes produces many false hits by chance || To make graphs colourful || A common correction is the false discovery rate.

## What new frontiers are omics opening?

**Short answer:** **Single-cell** methods, which became widespread after about **2015**, measure RNA in thousands of individual cells, revealing cell types that bulk studies blur together. **Spatial** methods keep track of where in a tissue each measurement comes from. The **Human Cell Atlas**, launched in **2016**, aims to map every cell type in the human body, and omics data increasingly feed **precision medicine**, which tailors care to a patient's molecular profile.

### What can single-cell data reveal?

- **New cell types**: rare cells, such as the ionocytes found in airways in **2018**.
- **Development**: how cells change step by step as an embryo grows.
- **Disease**: which cells in a tumour resist treatment.

### What are the main pitfalls?

**Batch effects** arise when samples processed on different days or machines differ for technical reasons, and can be mistaken for biology. Small sample sizes, poor study design and hidden mixing of cell types also mislead, so careful planning matters as much as clever software.

### How is India using omics?

Indian institutes run omics studies on cancers common in India, on tuberculosis and on crops such as rice and chickpea. National programmes such as GenomeIndia and the Indian Biological Data Centre support the data sharing that such studies need.

**Did you know?** A single modern sequencing run can produce **billions** of reads, enough to fill thousands of gigabytes, which is why many biology labs now employ programmers alongside bench scientists.

**Sources:** [Single-cell transcriptomics (Wikipedia)](https://en.wikipedia.org/wiki/Single-cell_transcriptomics) · [Spatial transcriptomics (Wikipedia)](https://en.wikipedia.org/wiki/Spatial_transcriptomics) · [Human Cell Atlas (Wikipedia)](https://en.wikipedia.org/wiki/Human_Cell_Atlas) · [Batch effect (Wikipedia)](https://en.wikipedia.org/wiki/Batch_effect) · [Precision medicine (Wikipedia)](https://en.wikipedia.org/wiki/Precision_medicine)

**Next:** Lists of molecules are not the whole story: cells are networks of interacting parts. How do scientists build mathematical models of whole biological systems?

?? What does the Human Cell Atlas, launched in 2016, aim to do? || Count all the stars || *Map every cell type in the human body || List every human gene name || It relies heavily on single-cell methods.
