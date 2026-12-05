# FMS.04.03 Cryptography foundations: the mathematics of secrets
> Every time you pay through UPI, send a WhatsApp message or log in to a bank, mathematics keeps your secrets safe from strangers. Cryptography is the science of writing messages that only the intended reader can understand, and of proving who you are without giving away your password. It began with generals and lovers swapping letters and became a branch of number theory. How can a secret be shared in public?

## How did secret writing begin?

**Short answer:** **Julius Caesar** (1st century BCE) is said to have shifted each letter of his messages three places along the alphabet. India's *Kama Sutra* lists **mlecchita vikalpa**, the art of secret writing, among the **64 arts**. Around the **9th century** the Arab scholar **Al-Kindi** wrote the first known description of **frequency analysis**, which breaks simple ciphers by counting letters. In the **1930s and 1940s** Polish mathematicians led by **Marian Rejewski** and then **Alan Turing** and colleagues at **Bletchley Park** broke the German **Enigma** machine.

### What are the classic kinds of cipher?

- **Substitution**: each letter is replaced by another, as in the Caesar cipher.
- **Transposition**: the letters stay the same but their order is scrambled.
- **Polyalphabetic** ciphers, like the **Vigenère** cipher (16th century), change the substitution letter by letter using a keyword.

### How does frequency analysis work?

In English text, **E** is the most common letter. If a coded message's most common symbol is **X**, X probably stands for E. Matching such patterns breaks any simple substitution cipher, which is why ciphers had to become more complex.

### Why was breaking Enigma so important?

Enigma had a huge number of possible settings, changed daily. Rejewski first reconstructed it mathematically in **1932**. Turing's **Bombe** machines then searched settings at speed, and the intelligence obtained is widely believed to have shortened the Second World War.

**Did you know?** The word *cryptography* comes from the Greek *kryptós*, "hidden", and *graphein*, "to write".

**Sources:** [History of cryptography (Wikipedia)](https://en.wikipedia.org/wiki/History_of_cryptography) · [Caesar cipher (Wikipedia)](https://en.wikipedia.org/wiki/Caesar_cipher) · [Frequency analysis (Wikipedia)](https://en.wikipedia.org/wiki/Frequency_analysis) · [Vigenère cipher (Wikipedia)](https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher) · [Cryptanalysis of the Enigma (Wikipedia)](https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma)

**Next:** After the war, cryptography turned into pure mathematics. How did prime numbers make it possible for two strangers to agree a secret key in public?

?? Who first described frequency analysis, around the 9th century? || Julius Caesar || *Al-Kindi || Alan Turing || It breaks simple substitution ciphers by counting letters.

## How did mathematics make modern cryptography?

**Short answer:** In **1949 Claude Shannon** proved that the **one-time pad**, a random key as long as the message and never reused, is perfectly secure. In **1976 Whitfield Diffie** and **Martin Hellman** published **public-key** exchange, letting two strangers agree a secret over an open line. In **1977 Ron Rivest**, **Adi Shamir** and **Leonard Adleman** created **RSA**, whose security rests on how hard it is to **factor** the product of two huge primes. **Clifford Cocks** at Britain's GCHQ had found the same idea in **1973**, but it stayed secret until **1997**.

### What are the building blocks?

- **Symmetric ciphers** use one shared key to lock and unlock, like **AES** (adopted in **2001**).
- **Public-key** systems use a public lock and a private key, like RSA.
- **Hash functions** turn any data into a short fingerprint that is hard to fake.

### Why does RSA depend on prime numbers?

Multiplying two primes of hundreds of digits takes a computer a moment, but no known ordinary method can split the result back into those primes in any reasonable time. RSA publishes the product and keeps the primes private.

### What is a digital signature?

Using a private key, a person can sign a message so that anyone with the matching public key can check it really came from them and was not changed. Digital signatures protect software updates, e-mails and documents such as **DigiLocker** certificates.

**Did you know?** Diffie and Hellman received the **2015 Turing Award**, the "Nobel Prize of computing", almost 40 years after their paper.

**Sources:** [One-time pad (Wikipedia)](https://en.wikipedia.org/wiki/One-time_pad) · [Diffie–Hellman key exchange (Wikipedia)](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange) · [RSA (cryptosystem) (Wikipedia)](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) · [Clifford Cocks (Wikipedia)](https://en.wikipedia.org/wiki/Clifford_Cocks) · [Digital signature (Wikipedia)](https://en.wikipedia.org/wiki/Digital_signature)

**Next:** Quantum computers may one day break RSA. How are mathematicians preparing, and what did three researchers at IIT Kanpur prove about prime numbers?

?? The security of RSA depends on the difficulty of what? || Adding large numbers || *Factoring the product of two huge primes || Sorting lists || Multiplying primes is easy, splitting the product is hard.

## Where is cryptography going?

**Short answer:** In **2002 Manindra Agrawal**, **Neeraj Kayal** and **Nitin Saxena** of **IIT Kanpur** proved that a number can be tested for being prime quickly and with certainty, the famous result "**PRIMES is in P**". In **1994 Peter Shor** showed that a large **quantum computer** could break RSA, so in **August 2024** the US standards body **NIST** published its first **post-quantum** encryption standards. India is testing **quantum key distribution**: in **2022** DRDO and IIT Delhi sent quantum-secured keys between **Prayagraj** and **Vindhyachal**, more than **100 km** apart.

### What new ideas are shaping cryptography?

- **Elliptic-curve cryptography** (proposed in **1985**) gives strong security with shorter keys, ideal for phones.
- **Zero-knowledge proofs** let you prove you know a secret without revealing it.
- **Lattice-based** schemes are believed to resist quantum computers.

### Why was the AKS test famous?

For centuries mathematicians searched for a method that tests primality quickly, for every number, without luck or unproved assumptions. Agrawal, Kayal and Saxena found one with simple mathematics; Kayal and Saxena were undergraduate students when the work began. They received the **Gödel Prize** in **2006**.

### How does cryptography protect UPI?

Each UPI payment is protected by encryption between your phone, the app and the bank, by your PIN, and by device binding that ties your account to your phone's SIM. These layers rest on the same public-key and symmetric methods described above.

**Did you know?** The word "post-quantum" does not mean the methods use quantum physics: they are ordinary mathematics chosen because quantum computers are not expected to break them.

**Sources:** [AKS primality test (Wikipedia)](https://en.wikipedia.org/wiki/AKS_primality_test) · [Shor's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Shor%27s_algorithm) · [Post-quantum cryptography (Wikipedia)](https://en.wikipedia.org/wiki/Post-quantum_cryptography) · [DRDO quantum key distribution test (Tribune, 2022)](https://www.tribuneindia.com/news/nation/drdo-successfully-tests-quantum-key-distribution-tech-between-2-cities-100-km-apart-372441) · [Zero-knowledge proof (Wikipedia)](https://en.wikipedia.org/wiki/Zero-knowledge_proof)

**Next:** Many practical problems ask for the best arrangement among a finite but enormous number of choices. How does discrete optimisation pack trucks, route deliveries and schedule trains?

?? Where did Agrawal, Kayal and Saxena prove "PRIMES is in P" in 2002? || IISc Bengaluru || *IIT Kanpur || TIFR Mumbai || They won the Gödel Prize in 2006.
