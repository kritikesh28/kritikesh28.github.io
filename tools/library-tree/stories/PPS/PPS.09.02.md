# PPS.09.02 Quantum information: computing and communicating with qubits
> An ordinary computer stores information in bits that are either 0 or 1. A quantum computer uses qubits, which can be in superpositions of 0 and 1 and can be entangled with one another. For certain problems, such as simulating molecules or breaking some codes, this could give enormous speedups. Quantum physics also allows communication that reveals any eavesdropper. What is quantum information, and how close are quantum computers to being useful?

## What is a qubit, and why might quantum computers be powerful?

**Short answer:** A **qubit** is a two-level quantum system, such as a photon's polarisation, an electron's spin or a tiny superconducting circuit. It can be in a superposition of 0 and 1, and many qubits can be entangled, so describing **n** qubits needs **2ⁿ** numbers. In **1981–82 Richard Feynman** suggested that quantum computers could simulate nature efficiently. In **1994 Peter Shor** found a quantum algorithm that could factor large numbers exponentially faster than any known classical method, threatening widely used encryption.

### What can quantum computers do faster?

- **Shor's algorithm** (**1994**) factors numbers, which could break RSA encryption on a large enough machine.
- **Grover's algorithm** (**1996**) searches unsorted data with quadratically fewer steps.
- **Quantum simulation** models molecules and materials, useful for drugs, batteries and catalysts.

For many everyday tasks, such as word processing, quantum computers offer no advantage.

### What is quantum interference in computing?

A quantum algorithm arranges the paths of computation so that wrong answers cancel and right answers reinforce, like waves. Measuring at the end then gives the right answer with high probability. Designing such interference is why quantum algorithms are rare and hard to invent.

### Can a qubit be copied?

No. The **no-cloning theorem** (**1982**) shows that an unknown quantum state cannot be copied perfectly. This makes quantum information fragile, but it also makes eavesdropping detectable, the key to quantum cryptography.

**Did you know?** In **2024** the US standards body **NIST** published the first **post-quantum cryptography** standards, new codes designed to resist future quantum computers, and organisations worldwide have begun switching to them.

**Sources:** [Quantum computing (Britannica)](https://www.britannica.com/technology/quantum-computer) · [Qubit (Wikipedia)](https://en.wikipedia.org/wiki/Qubit) · [Shor's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Shor%27s_algorithm) · [No-cloning theorem (Wikipedia)](https://en.wikipedia.org/wiki/No-cloning_theorem) · [Post-quantum cryptography (NIST)](https://csrc.nist.gov/projects/post-quantum-cryptography)

**Next:** Qubits are easily disturbed by heat, vibration and stray fields. How are real quantum computers built, how do they fight errors, and what have they achieved so far?

?? Why could Shor's algorithm matter for security? || It makes passwords longer || *It could factor large numbers fast, breaking widely used encryption || It speeds up email || It needs a large, error-corrected quantum computer.

## How are quantum computers built?

**Short answer:** Leading designs use **superconducting circuits** cooled to about **0.01 kelvin** (Google, IBM), **trapped ions** held by electric fields (Quantinuum, IonQ), **neutral atoms** held by lasers, and **photons**. Because qubits lose their quantum state quickly, a process called **decoherence**, machines need **quantum error correction**, spreading one "logical" qubit across many physical ones. In **2019** Google reported that its **Sycamore** chip did a specialised task beyond practical reach of classical supercomputers. In **December 2024** its **Willow** chip showed errors falling as more qubits were added for error correction, a key milestone.

### Why is error correction so hard?

You cannot simply copy qubits to check them, and measuring them disturbs them. Peter Shor in **1995** and others found clever codes that detect errors indirectly. The most studied, the **surface code**, needs many physical qubits, possibly around a thousand, for each reliable logical qubit at useful error rates.

### What are the main qubit types?

- **Superconducting**: fast and made with chip technology, but must be kept extremely cold.
- **Trapped ions**: very accurate and long-lived, but slower to operate.
- **Neutral atoms**: easy to scale to hundreds of qubits with laser "tweezers".
- **Photonic**: work at room temperature for some parts and suit communication.

### What did the 2025 Nobel Prize recognise?

In the **1980s John Clarke**, **Michel Devoret** and **John Martinis** showed that a superconducting circuit could tunnel and absorb energy in discrete quantum steps, behaving like a giant artificial atom. This laid the groundwork for superconducting qubits; Martinis later led Google's quantum hardware team. They received the **2025 Nobel Prize in Physics**.

**Did you know?** Quantum computers based on superconductors sit inside "**dilution refrigerators**", tall gold-plated chandeliers of cables and plates that are colder than outer space.

**Sources:** [Quantum error correction (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_error_correction) · [Superconducting quantum computing (Wikipedia)](https://en.wikipedia.org/wiki/Superconducting_quantum_computing) · [Trapped-ion quantum computer (Wikipedia)](https://en.wikipedia.org/wiki/Trapped-ion_quantum_computer) · [Quantum supremacy (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_supremacy) · [Nobel Prize in Physics 2025 (Nobel Prize)](https://www.nobelprize.org/prizes/physics/2025/popular-information/)

**Next:** Quantum information is also changing secure communication and measurement. How does quantum key distribution work, what is quantum teleportation, and what is India building?

?? Why do quantum computers need error correction? || Qubits are too large || *Qubits lose their quantum state quickly through decoherence || Error correction makes them colder || Many physical qubits make one reliable logical qubit.

## How does quantum communication work, and what is India doing?

**Short answer:** In **1984 Charles Bennett** and **Gilles Brassard** invented **BB84**, a way to share a secret key using single photons; any eavesdropper disturbs the photons and is detected. **Quantum teleportation**, first shown by Zeilinger's group and others in **1997**, transfers a quantum state from one place to another using entanglement plus an ordinary message. India's **National Quantum Mission** (**2023**, about **₹6,003 crore**) aims to build quantum computers of **50–1,000** physical qubits, secure quantum communication over long distances, and quantum sensors. Indian start-up **QpiAI** reported a **25-qubit** superconducting computer in **2025**.

### How does BB84 detect spies?

- The sender encodes bits in photons using one of two randomly chosen polarisation settings.
- The receiver measures each photon in a randomly chosen setting; they later compare settings publicly, not bits.
- An eavesdropper who measures the photons inevitably introduces errors, which the two users notice and then discard the key.

### What is quantum teleportation?

It does not move matter. Two parties share an entangled pair; the sender combines the unknown state with their half, measures, and sends the result by ordinary means. The receiver then adjusts their half to recreate the original state. Because the classical message is needed, nothing travels faster than light.

### What has India demonstrated?

Indian teams have reported quantum key distribution between cities and over free-space links. **DRDO** and **IIT Delhi** reported entanglement-based free-space quantum communication over more than **1 km** in **June 2025**, and the **Raman Research Institute** and ISRO have run satellite-related experiments. The Mission's hubs at **IISc Bengaluru**, **IIT Madras**, **IIT Bombay** and **IIT Delhi** lead work on computing, communication, sensing and materials.

**Did you know?** The Chinese satellite **Micius**, launched in **2016**, enabled a quantum-secured video call between Beijing and Vienna in **2017**.

**Sources:** [BB84 (Wikipedia)](https://en.wikipedia.org/wiki/BB84) · [Quantum teleportation (Britannica)](https://www.britannica.com/science/quantum-teleportation) · [National Quantum Mission (Wikipedia)](https://en.wikipedia.org/wiki/National_Quantum_Mission) · [DRDO–IIT Delhi quantum link (PIB, 2025)](https://pib.gov.in/PressReleasePage.aspx?PRID=2136702) · [Micius satellite (Wikipedia)](https://en.wikipedia.org/wiki/Quantum_Experiments_at_Space_Scale)

**Next:** Everything in quantum technology depends on measurement, the one moment when quantum possibilities become a single result. What happens during a quantum measurement, and how do physicists measure without destroying?

?? How does BB84 reveal an eavesdropper? || It encrypts photons with passwords || *Measuring the photons introduces detectable errors || It sends very bright light || The users compare settings publicly and check error rates.
