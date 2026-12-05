# FMS.04.01 Coding theory: sending messages that survive noise
> Every phone call, Wi-Fi signal, QR code and photo from a space probe travels through noise that can flip a 0 into a 1. Coding theory is the mathematics of adding clever extra information so that errors can be detected and even corrected automatically. It grew from one frustrated engineer's weekend in 1947 and one brilliant paper in 1948. How can a message fix itself?

## How did coding theory begin?

**Short answer:** In **1948 Claude Shannon** at Bell Labs published *A Mathematical Theory of Communication*, proving that every noisy channel has a maximum rate, its **capacity**, below which messages can be sent with as few errors as we like. In **1950 Richard Hamming** published the first practical **error-correcting codes**, which can find and fix a single wrong bit. Simple **check digits**, like those on books and identity numbers, use the same idea on a small scale.

### What are the basic ideas?

- **Redundancy**: add extra symbols computed from the message, so damage can be noticed.
- A **parity bit** records whether the number of 1s is even or odd, catching any single error.
- **Hamming distance** counts how many places two code words differ; the further apart code words are, the more errors can be corrected.

### Why did Hamming invent his codes?

In **1947** Hamming used a Bell Labs relay computer that ran his jobs over weekends. When it detected an error it simply stopped, and he found Monday mornings wasted. He asked: if the machine can detect an error, why can't it locate and correct it? His answer became the **Hamming code**.

### What exactly did Shannon prove?

Shannon showed that clever coding can beat noise without slowing to a crawl, as long as we stay below capacity. But his proof did not say how to build such codes. Finding codes that come close to his limit took about **45 years**.

**Did you know?** The last digit of a 12-digit **Aadhaar** number is a check digit computed with the **Verhoeff algorithm**, which catches every single mistyped digit and every swap of two neighbouring digits.

**Sources:** [Coding theory (Wikipedia)](https://en.wikipedia.org/wiki/Coding_theory) · [A Mathematical Theory of Communication (Wikipedia)](https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication) · [Hamming code (Wikipedia)](https://en.wikipedia.org/wiki/Hamming_code) · [Hamming distance (Wikipedia)](https://en.wikipedia.org/wiki/Hamming_distance) · [Verhoeff algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Verhoeff_algorithm)

**Next:** Codes soon left the laboratory. How do they let a scratched CD play, a torn QR code scan and a spacecraft send pictures from beyond the planets?

?? Who proved in 1948 that every noisy channel has a maximum reliable rate? || Richard Hamming || *Claude Shannon || Alan Turing || This rate is called the channel capacity.

## Where do error-correcting codes work in everyday life?

**Short answer:** In **1960 Irving Reed** and **Gustave Solomon** described **Reed–Solomon codes**, which work on whole blocks of symbols and are excellent against bursts of damage. They went into **compact discs** (from **1982**), DVDs, Blu-ray discs, **QR codes** (invented by Denso Wave in Japan in **1994**) and deep-space links. NASA's **Mariner** probes to Mars around **1969–1972** used a **Reed–Muller** code to send the first close-up pictures of another planet.

### Where are codes hidden around us?

- **QR codes and barcodes** on shop products, payments and train tickets.
- **Storage**: hard disks, SSDs, memory cards and RAM chips with ECC.
- **Communication**: mobile networks, Wi-Fi, satellite TV and undersea cables.

### How can a damaged QR code still scan?

A QR code stores its message with Reed–Solomon extra symbols. At the highest correction level, the reader can rebuild the message even if about **30%** of the code is dirty, torn or covered, which is why some QR codes have a logo in the middle.

### How do space probes talk to Earth?

Their radio signals arrive extremely faint and noisy. The **Voyager** probes, launched in **1977**, used a combination of codes that let NASA rebuild clear images of Jupiter, Saturn, Uranus and Neptune from extremely faint signals, using only the power of a modest light bulb on board.

**Did you know?** A CD can correct a scratch that wipes out about **3,500 bits in a row**, roughly 2.4 millimetres along the track, because its data is spread out and protected by two layers of Reed–Solomon codes.

**Sources:** [Reed–Solomon error correction (Wikipedia)](https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction) · [QR code (Wikipedia)](https://en.wikipedia.org/wiki/QR_code) · [Reed–Muller code (Wikipedia)](https://en.wikipedia.org/wiki/Reed%E2%80%93Muller_code) · [Cross-interleaved Reed–Solomon coding (Wikipedia)](https://en.wikipedia.org/wiki/Cross-interleaved_Reed%E2%80%93Solomon_coding) · [Voyager program (Wikipedia)](https://en.wikipedia.org/wiki/Voyager_program)

**Next:** For decades, codes stayed far from Shannon's limit. Which breakthroughs finally reached it, and how are codes protecting the fragile computers of the quantum future?

?? Roughly how much of a QR code can be damaged at its highest correction level? || About 5% || *About 30% || About 75% || It uses Reed–Solomon codes.

## How close are today's codes to perfection?

**Short answer:** In **1993 Claude Berrou**, **Alain Glavieux** and **Punya Thitimajshima** announced **turbo codes**, the first practical codes to come close to Shannon's limit. **Low-density parity-check (LDPC) codes**, invented by **Robert Gallager** in **1960** and rediscovered in the 1990s, now carry data in Wi-Fi and **5G**. **Polar codes**, introduced by **Erdal Arıkan** in **2009**, were chosen for 5G control signals. **Madhu Sudan**, born in Chennai, received the **2002 Nevanlinna Prize** partly for his work on decoding codes beyond earlier limits.

### Which codes run our networks today?

- **Turbo codes** in 3G and 4G mobile networks and many space missions.
- **LDPC codes** in Wi-Fi, digital TV and 5G data channels.
- **Polar codes** in 5G control channels, the first codes proven to reach capacity in theory.

### What is quantum error correction?

Quantum bits are disturbed by the tiniest heat or noise. In **1995 Peter Shor** showed that quantum information can also be protected by spreading it over many qubits. In **2024** Google reported a chip whose errors went **down** as it used more qubits for protection, a key milestone.

### What is list decoding?

Normal decoding gives up when there are too many errors. In **1997 Madhu Sudan** showed that Reed–Solomon codes can still produce a short **list** of possible messages, one of which is correct, even with many more errors.

**Did you know?** Gallager's LDPC codes were mostly **forgotten for about 30 years**, because the computers of the 1960s were too slow to decode them.

**Sources:** [Turbo code (Wikipedia)](https://en.wikipedia.org/wiki/Turbo_code) · [Low-density parity-check code (Wikipedia)](https://en.wikipedia.org/wiki/Low-density_parity-check_code) · [Polar code (Wikipedia)](https://en.wikipedia.org/wiki/Polar_code_(coding_theory)) · [Quantum error correction (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_error_correction) · [Madhu Sudan (Wikipedia)](https://en.wikipedia.org/wiki/Madhu_Sudan)

**Next:** Behind every code lies the art of counting arrangements. How did ancient Indian poets, Pascal and Ramanujan build combinatorics, the mathematics of counting?

?? Which codes, invented in 1960, were forgotten and later used in Wi-Fi and 5G? || Hamming codes || *LDPC codes || Turbo codes || Robert Gallager invented them.
