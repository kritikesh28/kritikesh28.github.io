# BIO.02.02 Genome assembly and annotation: putting the book of life together
> No machine can read a whole chromosome from end to end in one go. Sequencers read short or long fragments, and computers must stitch millions of these pieces back into the right order, like rebuilding a shredded book. Once the text is assembled, scientists still have to find where the genes are and what they do. How did genome assembly begin, how does it work, and how are genes found in the finished sequence?

## How did scientists first read whole genomes?

**Short answer:** In **1977** **Frederick Sanger** and colleagues published the first complete DNA genome, the virus **phiX174**, using the chain-termination method that now bears his name. In **1995** a team at The Institute for Genomic Research sequenced *Haemophilus influenzae*, the first free-living organism, by breaking its genome into random pieces and assembling them by computer. The **Human Genome Project** (**1990–2003**) then produced a reference human sequence at a reported cost of about **2.7 billion US dollars**.

### What were the landmark genomes?

- **phiX174 (1977)**: a tiny virus with about 5,400 DNA letters.
- ***Haemophilus influenzae* (1995)**: about 1.8 million letters, the first bacterium.
- **Human (2001 draft, 2003 "finished")**: about 3 billion letters, though some hard regions stayed unread.

### What is shotgun sequencing?

The genome is broken into many random overlapping fragments, each fragment is read, and software finds the overlaps to rebuild the original order. Many critics in the early 1990s doubted it could work for large genomes, but it became the standard approach.

### How has the cost changed?

The first human genome cost billions; by the early 2020s a human genome could be sequenced for **a few hundred US dollars** according to company reports. This fall, faster than the famous fall in computer chip prices, turned genome sequencing into an everyday tool.

**Did you know?** Frederick Sanger won **two** Nobel Prizes in Chemistry, in **1958** for the structure of insulin and in **1980** for his DNA sequencing method.

**Sources:** [Sanger sequencing (Wikipedia)](https://en.wikipedia.org/wiki/Sanger_sequencing) · [Phi X 174 (Wikipedia)](https://en.wikipedia.org/wiki/Phi_X_174) · [Haemophilus influenzae (Wikipedia)](https://en.wikipedia.org/wiki/Haemophilus_influenzae) · [Human Genome Project (Wikipedia)](https://en.wikipedia.org/wiki/Human_Genome_Project) · [Shotgun sequencing (Wikipedia)](https://en.wikipedia.org/wiki/Shotgun_sequencing)

**Next:** Rebuilding a genome from millions of fragments is a giant puzzle. What clever ideas do computers use to solve it?

?? Which was the first free-living organism to have its genome sequenced, in 1995? || Escherichia coli || *Haemophilus influenzae || Baker's yeast || A team at The Institute for Genomic Research used whole-genome shotgun sequencing.

## How do computers assemble a genome?

**Short answer:** Assembly software looks for **overlaps** between reads and joins them into longer stretches called **contigs**, which are then ordered into **scaffolds**. Older programs used the **overlap-layout-consensus** method, comparing reads with each other. For the huge numbers of short reads produced after about **2005**, programs switched to **de Bruijn graphs**, which cut reads into short words and link words that follow each other.

### What makes assembly hard?

- **Repeats**: identical stretches appearing many times confuse the order of pieces.
- **Errors**: sequencers make mistakes that look like real differences.
- **Two copies**: humans carry one set of chromosomes from each parent, which differ slightly.

### Why did long reads change everything?

Newer machines from companies such as Pacific Biosciences and Oxford Nanopore read tens of thousands of letters, and sometimes far more, in one stretch. A long read can span a whole repeat, so the assembler knows exactly what lies on either side.

### What is a telomere-to-telomere genome?

In **2022** the **Telomere-to-Telomere (T2T) Consortium** published the first truly complete human genome sequence, filling the roughly **8 percent** left unread by the Human Genome Project, including the centromeres in the middle of chromosomes.

**Did you know?** The de Bruijn graph is named after the Dutch mathematician **Nicolaas Govert de Bruijn**, who studied such graphs in **1946**, long before anyone imagined using them on DNA.

**Sources:** [Sequence assembly (Wikipedia)](https://en.wikipedia.org/wiki/Sequence_assembly) · [De Bruijn graph (Wikipedia)](https://en.wikipedia.org/wiki/De_Bruijn_graph) · [Contig (Wikipedia)](https://en.wikipedia.org/wiki/Contig) · [Third-generation sequencing (Wikipedia)](https://en.wikipedia.org/wiki/Third-generation_sequencing) · [Telomere-to-Telomere Consortium (Wikipedia)](https://en.wikipedia.org/wiki/Telomere-to-Telomere_Consortium)

**Next:** An assembled genome is just a long string of letters. How do scientists find the genes hidden inside it and work out what they do?

?? What did the T2T Consortium publish in 2022? || The first virus genome || *The first truly complete human genome || The first plant genome || It filled about 8 percent left unread by the Human Genome Project.

## How are genes found in a genome?

**Short answer:** **Genome annotation** marks where genes, control regions and other features lie in a sequence and suggests what they do. Computers predict genes by looking for typical signals, such as start and stop codes, and by comparing with known genes and with RNA evidence from the cell. Annotation suggests that humans have only about **20,000** protein-coding genes, far fewer than the 100,000 once expected.

### What are the main steps of annotation?

- **Structural annotation**: finding genes, exons, introns and other features.
- **Functional annotation**: guessing what each gene does by comparison with databases.
- **Manual curation**: experts check and correct difficult cases.

### What did ENCODE find?

The **ENCODE** project, which published major results in **2012**, mapped regions of the human genome where proteins bind, chemical marks sit or RNA is made. It showed that much of the genome outside genes is active in some way, though how much of this activity truly matters is still debated.

### What has India contributed?

Indian scientists were part of the international team that published the **rice genome** in **2005**, sequencing part of chromosome 11. Indian groups have since assembled genomes of crops, animals and pathogens, and GenomeIndia is mapping human variation across the country.

**Did you know?** The tiny water flea *Daphnia pulex* was reported in **2011** to have about **31,000** genes, more than humans, a reminder that gene number does not measure complexity.

**Sources:** [Genome project (Wikipedia)](https://en.wikipedia.org/wiki/Genome_project) · [DNA annotation (Wikipedia)](https://en.wikipedia.org/wiki/DNA_annotation) · [Gene prediction (Wikipedia)](https://en.wikipedia.org/wiki/Gene_prediction) · [ENCODE (Wikipedia)](https://en.wikipedia.org/wiki/ENCODE) · [Oryza sativa (Wikipedia)](https://en.wikipedia.org/wiki/Oryza_sativa)

**Next:** Comparing genomes also reveals family history. How do scientists use DNA to draw the tree of life and trace how species are related?

?? About how many protein-coding genes do humans have? || About 2,000 || *About 20,000 || About 200,000 || This is far fewer than the 100,000 once expected.
