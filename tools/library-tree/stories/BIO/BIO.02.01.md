# BIO.02.01 Biological databases and ontologies: the libraries of life's data
> Every day, laboratories around the world produce billions of letters of DNA sequence, thousands of protein structures and countless measurements of genes at work. Without shared, well-organised databases, this flood would be useless. Biological databases store the data, and ontologies give everyone the same words to describe it, so that a computer in Bengaluru and one in Boston understand a gene in the same way. How did biology build its libraries, and how do scientists search them?

## How did biological databases begin?

**Short answer:** In **1965** the American scientist **Margaret Dayhoff** published the *Atlas of Protein Sequence and Structure*, a printed collection of every protein sequence then known, and is often called the founder of bioinformatics. As DNA sequencing grew, public databases followed: the **EMBL** Data Library in Europe (**1980**), **GenBank** in the United States (**1982**) and the **DNA Data Bank of Japan** (**1986**). They share data every day through the **International Nucleotide Sequence Database Collaboration**.

### What kinds of biological databases are there?

- **Sequence databases**: DNA, RNA and protein sequences, such as GenBank and UniProt.
- **Structure databases**: 3D shapes of proteins and nucleic acids, such as the Protein Data Bank.
- **Literature and knowledge bases**: research papers and curated facts, such as PubMed, which went online free in **1996**.

### Why must the databases share data?

A scientist who deposits a sequence in Japan expects it to be found by a colleague searching in the United States or India. The three main sequence banks exchange new entries daily, so all hold the same public record, and most journals require sequences to be deposited before a paper is published.

### How big have they become?

Sequence archives now hold data measured in **petabytes**, covering hundreds of thousands of species. The growth has been so fast that storage and search methods must constantly be redesigned.

**Did you know?** Margaret Dayhoff introduced the **one-letter codes** for amino acids, such as A for alanine and W for tryptophan, to save space on punched cards; scientists still use them every day.

**Sources:** [Biological database (Wikipedia)](https://en.wikipedia.org/wiki/Biological_database) · [Margaret Oakley Dayhoff (Wikipedia)](https://en.wikipedia.org/wiki/Margaret_Oakley_Dayhoff) · [GenBank (Wikipedia)](https://en.wikipedia.org/wiki/GenBank) · [International Nucleotide Sequence Database Collaboration (Wikipedia)](https://en.wikipedia.org/wiki/International_Nucleotide_Sequence_Database_Collaboration) · [PubMed (Wikipedia)](https://en.wikipedia.org/wiki/PubMed)

**Next:** Data are only useful if everyone describes them the same way. What are ontologies, and how did the Gene Ontology give biology a common language?

?? Who published the Atlas of Protein Sequence and Structure in 1965? || Rosalind Franklin || *Margaret Dayhoff || Barbara McClintock || She is often called the founder of bioinformatics.

## What are ontologies, and why does biology need them?

**Short answer:** An **ontology** is a controlled vocabulary in which every term has a definition and clear links to other terms, such as "is a type of" or "is part of". Different labs once used different names for the same gene function, making comparisons hard. In **2000** researchers working on fly, yeast and mouse launched the **Gene Ontology**, which now describes gene functions across thousands of species with tens of thousands of defined terms.

### What does the Gene Ontology describe?

- **Molecular function**: what a gene product does at the molecular level, such as "binds DNA" or "breaks down glucose".
- **Biological process**: the larger programme it takes part in, such as "cell division" or "immune response".
- **Cellular component**: where in the cell it acts, such as "mitochondrion" or "nucleus".

### How do identifiers help?

Every gene, protein and term gets a stable code, such as a GenBank accession number or a GO identifier. Names change and can be ambiguous, but codes stay fixed, so computers can link records across databases without confusion.

### What are the FAIR principles?

Published in **2016**, the FAIR principles say that scientific data should be **Findable**, **Accessible**, **Interoperable** and **Reusable**. Ontologies and identifiers are key to the "interoperable" part, letting data from different studies be combined.

**Did you know?** There are ontologies for almost everything in biology: anatomy, diseases, cell types, plant traits and even experimental methods, collected in libraries such as the OBO Foundry.

**Sources:** [Ontology (information science) (Wikipedia)](https://en.wikipedia.org/wiki/Ontology_(information_science)) · [Gene Ontology (Wikipedia)](https://en.wikipedia.org/wiki/Gene_Ontology) · [Accession number (bioinformatics) (Wikipedia)](https://en.wikipedia.org/wiki/Accession_number_(bioinformatics)) · [FAIR data (Wikipedia)](https://en.wikipedia.org/wiki/FAIR_data) · [OBO Foundry (Wikipedia)](https://en.wikipedia.org/wiki/OBO_Foundry)

**Next:** With databases this large, how do scientists find a matching sequence in seconds, and what is India building to store its own biological data?

?? Which ontology, launched in 2000, describes gene functions across species? || The Periodic Table || *The Gene Ontology || The Dewey Decimal System || It covers function, process and cellular component.

## How are biological databases searched, and what is India building?

**Short answer:** The most famous search tool is **BLAST** (Basic Local Alignment Search Tool), published in **1990** by **Stephen Altschul** and colleagues at the US National Center for Biotechnology Information. It finds sequences similar to a query in seconds by first looking for short exact matches and then extending them. India launched the **Indian Biological Data Centre** in Faridabad in **2022** to store the country's biological data, and the **GenomeIndia** project has sequenced about **10,000** genomes from Indian populations.

### Which resources do biologists use most?

- **BLAST**: finds similar DNA or protein sequences, hinting at a new gene's function.
- **UniProt**: a curated knowledge base of protein sequences and functions.
- **Ensembl and genome browsers**: show genes, variants and other features along chromosomes.

### Why does similarity search work?

Genes that share an ancestor keep similar sequences, so a new gene that closely resembles a known one probably does a similar job. BLAST also reports how likely a match is to occur by chance, helping scientists separate real relationships from coincidences.

### Why does India need its own genomic data?

Most genomes in international databases come from people of European descent. India's populations are highly diverse, so local data help find disease variants common here, choose better drug doses and design genetic tests that work for Indian patients.

**Did you know?** The **1990** BLAST paper became one of the most cited scientific papers of all time, a sign of how central sequence searching is to modern biology.

**Sources:** [BLAST (biotechnology) (Wikipedia)](https://en.wikipedia.org/wiki/BLAST_(biotechnology)) · [UniProt (Wikipedia)](https://en.wikipedia.org/wiki/UniProt) · [Ensembl genome database project (Wikipedia)](https://en.wikipedia.org/wiki/Ensembl_genome_database_project) · [Indian Biological Data Centre](https://ibdc.dbtindia.gov.in/) · [Genome India Project (Wikipedia)](https://en.wikipedia.org/wiki/Genome_India_Project)

**Next:** Before a genome can be stored, it must be pieced together from millions of short fragments. How is a genome assembled, and how are its genes found?

?? What does BLAST do? || Measures blood pressure || *Finds sequences similar to a query || Builds protein crystals || It was published in 1990.
