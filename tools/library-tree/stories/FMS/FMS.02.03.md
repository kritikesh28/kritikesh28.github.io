# FMS.02.03 Harmonic analysis: breaking the world into waves
> A violin note, a heartbeat on an ECG, the light from a star and a photo on your phone can all be broken into simple waves. Harmonic analysis studies how to take things apart into waves and put them back together. It began with a French mathematician trying to understand how heat spreads, and it now runs inside music apps, mobile networks, MRI scanners and image compression. How did one bold idea about waves change science and technology?

## How did harmonic analysis begin?

**Short answer:** **Pythagoras**'s followers noticed that pleasing musical notes come from strings whose lengths are in simple ratios. In **1807 Joseph Fourier** claimed that any temperature pattern along a rod could be written as a sum of **sine and cosine waves**, and he published his theory of heat in **1822**. Many leading mathematicians doubted the claim. In **1829 Peter Gustav Lejeune Dirichlet** proved that it works for a wide class of functions, and the search to understand exactly when it works shaped modern analysis.

### What is a Fourier series?

- It writes a repeating signal as a sum of sine and cosine waves with whole-number multiples of a base frequency.
- Each wave has its own **amplitude** (strength), showing how much of that frequency the signal contains.
- A square wave, for example, is built from odd harmonics with steadily shrinking strengths.

### Why was Fourier's idea controversial?

**Joseph-Louis Lagrange** and others thought smooth waves could not add up to shapes with sharp corners or jumps. Fourier was largely right, but the details were subtle, and settling them led to new ideas about functions, convergence and integration.

### What is the Gibbs phenomenon?

Near a jump, a Fourier sum always overshoots by about **9%** of the jump, no matter how many waves you add. It was explained by **J. Willard Gibbs** in **1899** and can show up as "ringing" around sharp edges in compressed images and audio.

**Did you know?** Fourier travelled with **Napoleon's expedition to Egypt** in **1798** and helped launch the scientific study of ancient Egypt before turning to the mathematics of heat.

**Sources:** [Harmonic analysis (Wikipedia)](https://en.wikipedia.org/wiki/Harmonic_analysis) · [Fourier series (Wikipedia)](https://en.wikipedia.org/wiki/Fourier_series) · [Joseph Fourier (Wikipedia)](https://en.wikipedia.org/wiki/Joseph_Fourier) · [Dirichlet conditions (Wikipedia)](https://en.wikipedia.org/wiki/Dirichlet_conditions) · [Gibbs phenomenon (Wikipedia)](https://en.wikipedia.org/wiki/Gibbs_phenomenon)

**Next:** Not every signal repeats. How does the Fourier transform handle any signal, and how did a fast algorithm make it practical for computers?

?? Who claimed in 1807 that any temperature pattern can be written as a sum of waves? || Pythagoras || *Joseph Fourier || Dirichlet || He published his theory of heat in 1822.

## How did the Fourier transform change technology?

**Short answer:** The **Fourier transform** extends Fourier series to signals that do not repeat, turning a signal in time into a spectrum of **frequencies**. In **1965 James Cooley** and **John Tukey** published the **Fast Fourier Transform (FFT)**, which cut the work from about n² steps to about n log n, making digital signal processing practical. (Gauss had found a similar trick around **1805** but never published it.) In **1974 Nasir Ahmed** and colleagues introduced the **discrete cosine transform**, which became the heart of **JPEG** images.

### Where is the Fourier transform used?

- **Audio:** MP3 and other formats keep the frequencies our ears notice and drop the rest.
- **Images:** JPEG compresses photos by storing the strongest cosine patterns in each small block.
- **Medicine:** **MRI** scanners collect frequency data and use a Fourier transform to build the image.

### Why was the FFT such a big deal?

For a signal with a million samples, the old method needs around a trillion operations; the FFT needs about twenty million. This speed-up made digital phones, Wi-Fi, radar and spectrum analysis possible in real time.

### Is there an uncertainty principle for signals?

Yes. A signal cannot be both very short in time and very narrow in frequency. A brief click contains many frequencies, while a pure tone must last a long time. This is the same mathematics behind Heisenberg's uncertainty principle.

**Did you know?** Mobile networks such as 4G and 5G use **OFDM**, which splits data across many closely spaced frequencies and relies on the FFT inside every phone.

**Sources:** [Fourier transform (Wikipedia)](https://en.wikipedia.org/wiki/Fourier_transform) · [Fast Fourier transform (Wikipedia)](https://en.wikipedia.org/wiki/Fast_Fourier_transform) · [Discrete cosine transform (Wikipedia)](https://en.wikipedia.org/wiki/Discrete_cosine_transform) · [Magnetic resonance imaging (Wikipedia)](https://en.wikipedia.org/wiki/Magnetic_resonance_imaging) · [Orthogonal frequency-division multiplexing (Wikipedia)](https://en.wikipedia.org/wiki/Orthogonal_frequency-division_multiplexing)

**Next:** Sine waves go on forever, which is awkward for sudden events. What are wavelets, and where is harmonic analysis heading today?

?? What did Cooley and Tukey publish in 1965? || The first MRI scanner || *The Fast Fourier Transform || The JPEG standard || It made digital signal processing practical.

## Where is harmonic analysis heading?

**Short answer:** In the **1980s**, **Yves Meyer**, **Ingrid Daubechies** (who in **1988** built smooth wavelets of limited extent) and others developed **wavelets**, short wave-like pieces that capture both **when** and **at what frequency** something happens. Wavelets are used in **JPEG 2000**, the FBI's fingerprint compression and data analysis. Harmonic analysis also reaches deep theory: in **1966 Lennart Carleson** proved that the Fourier series of any square-integrable function converges almost everywhere, a result honoured with the **2006 Abel Prize**.

### What makes wavelets different?

- Fourier waves stretch forever; wavelets are **localised** in time.
- They can zoom in on sharp events, like a heartbeat spike or an edge in an image.
- They compress images with fewer "ringing" artefacts than block-based methods.

### Who was Harish-Chandra?

Born in **Kanpur** in **1923**, **Harish-Chandra** built harmonic analysis on **symmetry groups** (Lie groups), a vast generalisation of Fourier analysis. His work, done mostly at the Institute for Advanced Study in Princeton, underlies parts of modern number theory and physics. The **Harish-Chandra Research Institute** in **Prayagraj** is named after him.

### Where else does it appear?

It connects to number theory, as in the study of primes using waves, to **compressed sensing** (around **2006**), which reconstructs images from far fewer measurements, and to modern data science.

**Did you know?** **Yves Meyer** received the **2017 Abel Prize** for his role in developing wavelet theory.

**Sources:** [Wavelet (Wikipedia)](https://en.wikipedia.org/wiki/Wavelet) · [Ingrid Daubechies (Wikipedia)](https://en.wikipedia.org/wiki/Ingrid_Daubechies) · [Carleson's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Carleson%27s_theorem) · [Harish-Chandra (Wikipedia)](https://en.wikipedia.org/wiki/Harish-Chandra) · [Compressed sensing (Wikipedia)](https://en.wikipedia.org/wiki/Compressed_sensing)

**Next:** To make Fourier's ideas exact, mathematicians had to ask a basic question: what does it mean to measure the size of a set? How did measure theory rebuild the idea of length, area and probability?

?? What can wavelets capture that pure sine waves cannot? || Only colour || *Both when and at what frequency something happens || Only very low notes || They are localised in time.
