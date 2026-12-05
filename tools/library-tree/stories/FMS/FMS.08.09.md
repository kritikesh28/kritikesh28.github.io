# FMS.08.09 Time-series analysis: understanding data that move through time
> Monsoon rainfall year after year, onion prices week after week, electricity demand hour by hour, a patient's heartbeat second by second: these are time series, measurements taken in order through time. Each value is linked to the ones before it, so ordinary statistics, which assumes independent observations, is not enough. Time-series analysis finds trends, seasons and cycles, and forecasts what comes next. One of its founders was a British scientist trying to forecast India's monsoon. How do we predict the future from the past?

## What makes time-series data special?

**Short answer:** In a time series, today's value usually depends on yesterday's, a property called **autocorrelation**. In **1927** **George Udny Yule** fitted the first **autoregressive** model to sunspot numbers, and in **1931** **Gilbert Walker**, former head of India's meteorological department, extended it. Analysts first look for **trend**, **seasonality** and **stationarity** before building a model.

### What are stationarity and autocorrelation?

- **Trend**: a long-run rise or fall, such as steadily growing electricity use.
- **Stationarity**: a series whose average and spread do not change over time; many models need it, so trends are often removed by taking differences.
- **Autocorrelation**: the correlation between a series and its own past values, such as this month's sales and last month's.

### How is seasonality handled?

Many series repeat a pattern each year or week: rainfall peaks in July and August, retail sales jump around Diwali, and traffic peaks on weekday mornings. Analysts estimate the seasonal pattern and remove it, giving a **seasonally adjusted** series that shows the underlying trend more clearly.

### Why did India matter to early time series?

Walker spent years searching old weather records for signals that could forecast the monsoon. His work produced the **Yule–Walker equations** for autoregressive models, still taught today, and he discovered the **Southern Oscillation**, a see-saw of air pressure across the Pacific.

**Did you know?** Walker's Southern Oscillation was later linked to **El Niño**, and the combined **El Niño–Southern Oscillation** is now a key factor in forecasting India's monsoon.

**Sources:** [Time series (Wikipedia)](https://en.wikipedia.org/wiki/Time_series) · [Stationary process (Wikipedia)](https://en.wikipedia.org/wiki/Stationary_process) · [Autocorrelation (Wikipedia)](https://en.wikipedia.org/wiki/Autocorrelation) · [Seasonal adjustment (Wikipedia)](https://en.wikipedia.org/wiki/Seasonal_adjustment) · [Gilbert Walker (Wikipedia)](https://en.wikipedia.org/wiki/Gilbert_Walker_(physicist)) · [El Niño–Southern Oscillation (Wikipedia)](https://en.wikipedia.org/wiki/El_Ni%C3%B1o%E2%80%93Southern_Oscillation)

**Next:** Once a series is made stationary, how do statisticians model it? What are AR, MA and ARIMA models, and how can we tell whether a forecast is any good?

?? What is autocorrelation? || Correlation between two different countries || *Correlation of a series with its own past values || A seasonal adjustment || Yule fitted the first autoregressive model in 1927.

## How are time series modelled and forecasts judged?

**Short answer:** The workhorse models are **autoregressive** (AR), **moving average** (MA) and their combination **ARIMA**, which also handles trends by differencing. In **1970** **George Box** and **Gwilym Jenkins** set out a step-by-step method to identify, fit and check these models. A forecast is judged by comparing it with what actually happened, on data the model did not see, and against simple benchmarks.

### What are AR, MA and ARIMA models?

- **AR (autoregressive)**: today's value is a weighted sum of recent past values plus a random shock.
- **MA (moving average)**: today's value depends on recent random shocks, such as a sudden supply disruption whose effect fades over a few weeks.
- **ARIMA**: combines AR and MA after **differencing** the series ("I" for integrated) to remove trends.

### What is the Box–Jenkins method?

First, plot the series and its autocorrelations to choose a model type. Second, estimate the model's coefficients. Third, check the leftover errors: if they still show patterns, revise the model. The cycle repeats until the errors look like pure noise.

### How are forecasts evaluated?

Common measures are the **mean absolute error** and the **root mean squared error**. Forecasts should be tested **out of sample**, on later data held back from fitting, and compared with a naive forecast such as "tomorrow equals today" or "same as last year". A complex model that cannot beat the naive one is not worth using.

**Did you know?** In the **M-competitions** started by **Spyros Makridakis** in **1982**, forecasters tested many methods on thousands of real series; again and again, simple methods and combinations of forecasts did as well as or better than complicated ones.

**Sources:** [Autoregressive integrated moving average (Wikipedia)](https://en.wikipedia.org/wiki/Autoregressive_integrated_moving_average) · [Autoregressive model (Wikipedia)](https://en.wikipedia.org/wiki/Autoregressive_model) · [Box–Jenkins method (Wikipedia)](https://en.wikipedia.org/wiki/Box%E2%80%93Jenkins_method) · [Forecasting (Wikipedia)](https://en.wikipedia.org/wiki/Forecasting) · [Makridakis Competitions (Wikipedia)](https://en.wikipedia.org/wiki/Makridakis_Competitions)

**Next:** Some series hide their true state behind noisy measurements, and some, like share prices, have calm and stormy spells. How do state-space and volatility models handle them?

?? Who set out a step-by-step method for ARIMA models in 1970? || Yule and Walker || *Box and Jenkins || Engle and Granger || It cycles through identify, fit and check.

## How are hidden states and changing volatility modelled?

**Short answer:** **State-space models** treat what we observe as a noisy view of a hidden state that evolves over time; the **Kalman filter** (**Rudolf Kálmán**, **1960**) updates the best estimate of that state as each new measurement arrives. **Volatility models** describe series whose variability changes: **ARCH** (**Robert Engle**, **1982**) and **GARCH** (**Tim Bollerslev**, **1986**) let today's uncertainty depend on recent shocks. Engle shared the **2003** Nobel Prize in Economics with **Clive Granger**.

### What are state-space models?

- **Hidden state**: the true quantity we care about, such as a spacecraft's position or the underlying rate of inflation.
- **Observations**: noisy measurements of that state, such as radar readings or monthly price data.
- **Kalman filter**: alternately **predicts** the next state and **updates** the prediction when a new measurement arrives, weighing each by its reliability.

### What are volatility models?

Financial returns show **volatility clustering**: big moves tend to follow big moves, and calm follows calm. ARCH and GARCH models capture this, so banks and regulators can estimate the risk of large losses and price options more realistically.

### Where is time-series analysis used?

Weather services combine statistical and physical models to forecast the monsoon; central banks such as the **Reserve Bank of India** forecast inflation; grid operators forecast electricity demand hour by hour; and hospitals forecast bed demand. Each relies on the ideas in this story: trend, season, autocorrelation and honest forecast checking.

**Did you know?** The Kalman filter helped guide the **Apollo** spacecraft to the Moon, combining noisy sensor readings into reliable estimates of position and speed, and it now runs inside GPS receivers, including those in smartphones.

**Sources:** [State-space representation (Wikipedia)](https://en.wikipedia.org/wiki/State-space_representation) · [Kalman filter (Wikipedia)](https://en.wikipedia.org/wiki/Kalman_filter) · [Autoregressive conditional heteroskedasticity (Wikipedia)](https://en.wikipedia.org/wiki/Autoregressive_conditional_heteroskedasticity) · [Volatility clustering (Wikipedia)](https://en.wikipedia.org/wiki/Volatility_clustering) · [Nobel Prize in Economics 2003 (NobelPrize.org)](https://www.nobelprize.org/prizes/economic-sciences/2003/summary/)

**Next:** That completes our journey through mathematics and statistics. Next the library turns to life itself: how do living cells capture and spend energy, the science of bioenergetics?

?? What does the Kalman filter do? || Removes seasonality || *Updates estimates of a hidden state as new measurements arrive || Tests sample size || It helped guide Apollo to the Moon.
