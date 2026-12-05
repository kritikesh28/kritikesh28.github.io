# FMS.03.03 Mathematical finance: pricing risk and time
> A fixed deposit grows, a share price jumps up and down, and an insurance company must pay claims it cannot predict one by one. Mathematical finance uses probability, calculus and statistics to understand money over time and under uncertainty. It began with merchants calculating interest, gained a famous formula that won a Nobel Prize, and has also seen spectacular failures when models were trusted too much. How did mathematics learn to put a price on risk?

## How did mathematics first enter finance?

**Short answer:** In **1202 Fibonacci's** *Liber Abaci* taught European merchants how to calculate interest and profit with Hindu–Arabic numerals. In **1683 Jacob Bernoulli**, studying compound interest, discovered the number **e** (about 2.718). In **1900 Louis Bachelier**, in his Paris thesis, modelled stock prices as a **random walk**, years before Einstein used similar mathematics for Brownian motion. In **1952 Harry Markowitz** showed how to build a **portfolio** that balances return and risk, earning a share of the **1990** Nobel Prize in Economics.

### What is compound interest?

- Interest earned is added to the principal, so the next interest is earned on a larger sum.
- At 8% a year, money roughly doubles in about **9 years** (the "rule of 72": 72 ÷ 8 = 9).
- Compounding more and more often approaches growth by the number **e**.

### What is a random walk?

Each day a price moves up or down by an unpredictable amount. Bachelier saw that, under this view, it is impossible to predict tomorrow's move from past moves, an early form of the **efficient market hypothesis** later developed by economists.

### What did Markowitz show?

Holding several shares whose prices do not move together reduces risk without necessarily lowering average return. This idea of **diversification**, "don't put all your eggs in one basket", became the basis of mutual funds and modern investing.

**Did you know?** Bachelier's thesis was largely ignored for over 50 years until economists rediscovered it in the **1950s**; he is now seen as the founder of mathematical finance.

**Sources:** [Mathematical finance (Wikipedia)](https://en.wikipedia.org/wiki/Mathematical_finance) · [Compound interest (Wikipedia)](https://en.wikipedia.org/wiki/Compound_interest) · [Louis Bachelier (Wikipedia)](https://en.wikipedia.org/wiki/Louis_Bachelier) · [Modern portfolio theory (Wikipedia)](https://en.wikipedia.org/wiki/Modern_portfolio_theory) · [Rule of 72 (Wikipedia)](https://en.wikipedia.org/wiki/Rule_of_72)

**Next:** How do you fairly price a contract whose value depends on an uncertain future price? What is the Black–Scholes formula, and why did it win a Nobel Prize?

?? Who modelled stock prices as a random walk in 1900? || Harry Markowitz || *Louis Bachelier || Jacob Bernoulli || His thesis was largely ignored for over 50 years.

## How did mathematicians learn to price options?

**Short answer:** An **option** gives the right, but not the obligation, to buy or sell something at a fixed price later. In **1944 Kiyosi Itô** in Japan created **stochastic calculus**, a calculus for random processes. Using it, **Fischer Black** and **Myron Scholes**, with **Robert Merton**, published the **Black–Scholes** formula in **1973**. Merton and Scholes received the **1997** Nobel Prize in Economics (Black had died in **1995**). The formula helped option markets grow enormously.

### What are the key ideas behind Black–Scholes?

- A share price is modelled as a random process with a trend and a level of randomness called **volatility**.
- By continuously adjusting a mix of shares and cash, one can copy the option's payoff (**hedging**).
- If two things have the same payoff, they must have the same price; otherwise there would be risk-free profit (**no arbitrage**).

### What is volatility?

It measures how strongly a price swings. Higher volatility makes options more valuable, because big moves become more likely. Traders often work backwards from option prices to find the "implied volatility" the market expects; India's **India VIX** index measures this for the Nifty.

### What went wrong at LTCM?

**Long-Term Capital Management**, a hedge fund whose partners included Merton and Scholes, used complex models and heavy borrowing. In **1998**, unexpected market moves after Russia's debt default caused huge losses, and the US Federal Reserve organised a rescue by banks to prevent wider damage.

**Did you know?** Itô was awarded the first **Gauss Prize** in **2006** for his stochastic calculus, which is now used in physics and biology as well as finance.

**Sources:** [Option (finance) (Wikipedia)](https://en.wikipedia.org/wiki/Option_(finance)) · [Itô calculus (Wikipedia)](https://en.wikipedia.org/wiki/It%C3%B4_calculus) · [Black–Scholes model (Wikipedia)](https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model) · [Long-Term Capital Management (Wikipedia)](https://en.wikipedia.org/wiki/Long-Term_Capital_Management) · [India VIX (Wikipedia)](https://en.wikipedia.org/wiki/India_VIX)

**Next:** Models are powerful but can mislead. What did the 2008 crisis teach about financial models, and what does mathematics say to India's millions of new traders?

?? Who created stochastic calculus in 1944? || Fischer Black || *Kiyosi Itô || Louis Bachelier || It made the Black–Scholes formula possible.

## What are the limits and lessons of financial models?

**Short answer:** Before the **2008** global financial crisis, banks used models that assumed housing defaults were only weakly linked. When house prices fell across the United States, losses arrived together, and models badly underestimated the risk. Since then, regulators demand **stress tests** and more capital. In India, equity derivatives trading started on the **NSE** in **2000** and has grown hugely. **SEBI** studies reported that about **91%** of individual traders in equity futures and options lost money in **2024–25**, and about **88%** in **2025–26**.

### What does mathematics say about risk?

- **Value at Risk (VaR)** estimates a loss that should be exceeded only rarely, but says little about how bad those rare losses are.
- Real price changes have **fat tails**: extreme moves happen far more often than a simple bell curve predicts.
- Every model rests on assumptions; when they break, the model's answers can be dangerously wrong.

### Why do most options traders lose money?

Options have a built-in time decay, and each trade carries costs such as brokerage, taxes and the bid–ask spread. Probability shows that, after costs, the average short-term trader is in a game with negative expected value, while a few large, well-equipped firms capture much of the profit.

### What is changing today?

**Algorithmic** and **high-frequency trading** now handle a large share of trades worldwide. Machine learning is used to detect fraud, assess credit and manage risk, while regulators study how these systems behave in a crisis.

**Did you know?** The statistician **George Box** wrote in **1976** that "all models are wrong", a reminder that financial models are simplified maps, not the territory.

**Sources:** [Financial crisis of 2007–2008 (Wikipedia)](https://en.wikipedia.org/wiki/2007%E2%80%932008_financial_crisis) · [Value at risk (Wikipedia)](https://en.wikipedia.org/wiki/Value_at_risk) · [Fat-tailed distribution (Wikipedia)](https://en.wikipedia.org/wiki/Fat-tailed_distribution) · [SEBI F&O study, FY26 (SEBI)](https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf) · [National Stock Exchange of India (Wikipedia)](https://en.wikipedia.org/wiki/National_Stock_Exchange_of_India)

**Next:** Every one of these fields builds models of the real world. What is the art of mathematical modelling, and how do we know when a model is good enough?

?? According to SEBI studies, roughly what share of individual F&O traders lost money in 2024–25? || About 10% || *About 91% || About 50% || The share was about 88% in 2025–26.
