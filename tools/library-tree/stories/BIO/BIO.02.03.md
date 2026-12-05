# BIO.02.03 Molecular phylogenetics: reading family trees in DNA
> Charles Darwin sketched a branching tree of life in his notebook in 1837, but he had only bones, shapes and behaviour to go on. Today scientists compare DNA and protein sequences to work out who is related to whom, from bacteria to tigers to viruses. Molecular phylogenetics turns differences between sequences into family trees. How does it work, which methods do scientists use, and what has it revealed?

## How can DNA reveal family history?

**Short answer:** Mutations build up in DNA over generations, so two species that split long ago differ more than two that split recently. In the early **1960s** **Emile Zuckerkandl** and **Linus Pauling** proposed the **molecular clock**: if changes pile up at a roughly steady rate, the number of differences can estimate when two lineages separated. In **1977** **Carl Woese** compared ribosomal RNA and discovered the **Archaea**, showing that life has three great domains rather than two.

### What are the three domains of life?

- **Bacteria**: single cells without a nucleus, found almost everywhere.
- **Archaea**: also without a nucleus, but genetically very different from bacteria; many live in extreme places.
- **Eukarya**: cells with a nucleus, including plants, animals, fungi and protists.

### Why use ribosomal RNA?

Every living cell has ribosomes, and their RNA changes very slowly. This makes it a good "ruler" for comparing even very distant organisms, and the gene for the small ribosomal RNA (16S in bacteria) is still used to identify microbes.

### Is the molecular clock always steady?

No. Different genes and different lineages tick at different speeds, so modern methods use **relaxed clocks** that allow rates to vary and are calibrated with dated fossils.

**Did you know?** Molecular data showed that **whales** are close relatives of **hippopotamuses**, a link later supported by fossils of early whales with ankle bones like those of hippos.

**Sources:** [Molecular phylogenetics (Wikipedia)](https://en.wikipedia.org/wiki/Molecular_phylogenetics) · [Molecular clock (Wikipedia)](https://en.wikipedia.org/wiki/Molecular_clock) · [Carl Woese (Wikipedia)](https://en.wikipedia.org/wiki/Carl_Woese) · [Three-domain system (Wikipedia)](https://en.wikipedia.org/wiki/Three-domain_system) · [16S ribosomal RNA (Wikipedia)](https://en.wikipedia.org/wiki/16S_ribosomal_RNA)

**Next:** Comparing sequences gives a table of differences. How do computers turn that table into the best possible tree?

?? What did Carl Woese discover in 1977 by comparing ribosomal RNA? || The double helix || *The Archaea, a third domain of life || The first virus || His work showed that life has three domains.

## How are phylogenetic trees built?

**Short answer:** First the sequences are **aligned**, so that matching positions sit in the same column. Then a method picks the tree that best explains the differences. **Distance methods** such as **neighbour joining** (**Naruya Saitou** and **Masatoshi Nei**, **1987**) build trees quickly from a table of pairwise distances. **Maximum parsimony** chooses the tree needing the fewest changes, while **maximum likelihood**, made practical for DNA by **Joseph Felsenstein** in **1981**, chooses the tree that makes the data most probable under a model of evolution.

### What are the main methods?

- **Distance methods**: fast and simple, good for large data sets.
- **Maximum parsimony**: the fewest changes wins; easy to understand but can mislead when rates differ.
- **Model-based methods**: maximum likelihood and Bayesian inference, slower but usually more accurate.

### How do scientists know a branch is reliable?

In **1985** Felsenstein introduced the **bootstrap**: the data are resampled many times and a tree is built each time. If a branch appears in, say, 95 percent of the trees, it is strongly supported.

### What is Bayesian phylogenetics?

Bayesian methods, popularised by programs such as **MrBayes** (from **2001**) and BEAST, give the probability of each tree and can also estimate dates when combined with a molecular clock.

**Did you know?** The number of possible trees grows explosively: for just **20** species there are more than **10²¹** possible rooted trees, so programs search cleverly instead of checking every one.

**Sources:** [Computational phylogenetics (Wikipedia)](https://en.wikipedia.org/wiki/Computational_phylogenetics) · [Neighbor joining (Wikipedia)](https://en.wikipedia.org/wiki/Neighbor_joining) · [Maximum parsimony (phylogenetics) (Wikipedia)](https://en.wikipedia.org/wiki/Maximum_parsimony_(phylogenetics)) · [Joseph Felsenstein (Wikipedia)](https://en.wikipedia.org/wiki/Joseph_Felsenstein) · [MrBayes (Wikipedia)](https://en.wikipedia.org/wiki/MrBayes)

**Next:** Phylogenetic trees are not only about ancient history. How do they help track diseases and protect wildlife today?

?? What does the bootstrap measure in a phylogenetic tree? || The age of fossils || *How strongly the data support each branch || The size of each genome || Felsenstein introduced it in 1985.

## How are phylogenies used today?

**Short answer:** Phylogenies help trace outbreaks, identify species and plan conservation. During the **COVID-19** pandemic, platforms such as **Nextstrain** and the **GISAID** data-sharing initiative tracked millions of virus genomes, and trees showed how variants spread between countries. Earlier, a **2014** study used virus sequences to trace the origin of the HIV pandemic to **Kinshasa** around the **1920s**.

### Where else are phylogenies used?

- **Public health**: tracing food-borne outbreaks and hospital infections.
- **Conservation**: spotting hidden species and deciding which lineages are most distinct.
- **Forensics and trade**: DNA barcoding checks whether fish, meat or herbal products are what labels claim.

### What is DNA barcoding?

A short standard gene region, such as a part of the **COI** gene in animals, works like a product barcode. Matching it against a reference library identifies a species even from a scrap of tissue, an egg or a processed food.

### How has India used these tools?

The **INSACOG** consortium, formed in **2020**, sequenced SARS-CoV-2 genomes across Indian laboratories and used phylogenetic trees to follow variants such as Delta. Indian researchers also use DNA to study the ancestry of tigers, elephants and many crops.

**Did you know?** Phylogenetics has even been used in court: in a **1990s** case in the United States, a virus family tree was used as evidence that a woman's HIV infection came from one particular person's virus.

**Sources:** [Phylogenetics (Wikipedia)](https://en.wikipedia.org/wiki/Phylogenetics) · [Nextstrain (Wikipedia)](https://en.wikipedia.org/wiki/Nextstrain) · [GISAID (Wikipedia)](https://en.wikipedia.org/wiki/GISAID) · [DNA barcoding (Wikipedia)](https://en.wikipedia.org/wiki/DNA_barcoding) · [INSACOG (Wikipedia)](https://en.wikipedia.org/wiki/INSACOG)

**Next:** Genomes are only the start: cells also make RNA, proteins and metabolites in huge numbers. How do scientists analyse these "omics" data sets?

?? To which city did a 2014 study trace the origin of the HIV pandemic? || Nairobi || *Kinshasa || Cairo || The study dated it to around the 1920s.
