# FMS.07.04 Queueing theory: the mathematics of waiting
> We spend a surprising part of life in lines: at railway ticket counters, toll plazas, hospital OPDs, bank branches and on hold to call centres. Data packets wait in queues inside every internet router too. Queueing theory studies how customers arrive, how long service takes and how long everyone waits, so that planners can decide how many counters, nurses or servers are enough. It began with telephone calls in Copenhagen more than a century ago. Why do lines suddenly get very long, and what can mathematics do about it?

## How did queueing theory begin?

**Short answer:** In **1909** the Danish engineer **Agner Krarup Erlang**, working for the Copenhagen Telephone Company, published a study of how many telephone lines an exchange needed when calls arrive at random. He modelled arrivals with the **Poisson distribution** and gave formulas for the chance that a caller finds every line busy. In **1953 David Kendall** introduced a short notation, such as **M/M/1**, that queueing theorists still use.

### What are the parts of a queue?

- **Arrival process**: how customers come, often at random times at an average rate.
- **Service process**: how long each customer takes, and how many servers or counters there are.
- **Queue discipline**: who goes next, such as first come first served, priority, or appointments.

### What does M/M/1 mean?

Kendall's notation lists arrivals / service / number of servers. **M** stands for "Markovian" or memoryless: arrivals follow a Poisson process and service times are exponential. So **M/M/1** is one counter with random arrivals and random service, and **M/M/c** has *c* counters, like a bank with several tellers sharing one line.

### Why did telephones need this?

Building a line for every possible call was far too costly, yet too few lines left callers stuck. Erlang's formulas told exchanges how many lines gave an acceptable chance of being blocked, a trade-off still used to plan mobile networks and call centres.

**Did you know?** The unit of telephone traffic is called the **erlang** in his honour: one erlang means one line kept busy all the time, and network planners still size systems in erlangs.

**Sources:** [Queueing theory (Wikipedia)](https://en.wikipedia.org/wiki/Queueing_theory) · [Agner Krarup Erlang (Wikipedia)](https://en.wikipedia.org/wiki/Agner_Krarup_Erlang) · [Kendall's notation (Wikipedia)](https://en.wikipedia.org/wiki/Kendall%27s_notation) · [Poisson point process (Wikipedia)](https://en.wikipedia.org/wiki/Poisson_point_process) · [Erlang (unit) (Wikipedia)](https://en.wikipedia.org/wiki/Erlang_(unit))

**Next:** A counter that is busy 90 per cent of the time sounds efficient, so why does the line become so long? What simple law connects queue length and waiting time?

?? Who founded queueing theory while studying telephone exchanges in 1909? || David Kendall || *Agner Krarup Erlang || John Little || The unit of telephone traffic is named after him.

## Why do lines explode when servers are busy?

**Short answer:** The key number is **utilisation**, the share of time servers are busy. As it nears **100 per cent**, waiting time does not grow slowly but **shoots up**: in a simple M/M/1 queue, the average wait is proportional to 1 / (1 − utilisation). **Little's law** (**1961**) adds a powerful rule: the average number in a system equals the arrival rate times the average time spent there.

### What does Little's law say?

- **Formula**: L = λW, where L is the average number of customers, λ the arrival rate and W the average time each spends.
- **Example**: if 60 patients arrive per hour and each spends half an hour in an OPD, about 30 are inside on average.
- **Power**: it holds for almost any queue, whatever the arrival pattern, service rule or number of servers.

### Why does a little spare capacity help so much?

In an M/M/1 queue at 80 per cent utilisation, the average wait is four times the service time; at 90 per cent it is nine times; at 95 per cent it is nineteen times. Randomness means busy spells pile up, and a counter running near full capacity never catches up. Planning for some idle time is what keeps lines short.

### Is one line better than many?

One shared line feeding several counters usually gives **shorter and fairer** waits than separate lines at each counter, because no counter sits idle while another has a crowd, and nobody is stuck behind one slow customer. This is why many banks, airports and passport offices use a single serpentine line or token numbers.

**Did you know?** **John Little** published the first proof of his law in **1961**, though people had used the idea before; it became one of the most widely used results in operations research, in factories as well as queues.

**Sources:** [Little's law (Wikipedia)](https://en.wikipedia.org/wiki/Little%27s_law) · [M/M/1 queue (Wikipedia)](https://en.wikipedia.org/wiki/M/M/1_queue) · [M/M/c queue (Wikipedia)](https://en.wikipedia.org/wiki/M/M/c_queue) · [John Little (academic) (Wikipedia)](https://en.wikipedia.org/wiki/John_Little_(academic)) · [Queue management system (Wikipedia)](https://en.wikipedia.org/wiki/Queue_management_system)

**Next:** Queueing models now plan call centres, hospitals, toll roads and the internet itself. How are networks of queues analysed, and what changed when India moved tolls to FASTag?

?? According to Little's law, if 60 people arrive per hour and each stays half an hour, how many are inside on average? || 120 || *30 || 2 || L = λW = 60 × 0.5.

## Where does queueing theory help today?

**Short answer:** Queueing models size **call centres** (the Erlang C formula), staff **hospital emergency rooms**, design **toll plazas** and **traffic signals**, and run the **internet**, where data packets wait in router buffers. In **1957 James Jackson** showed how to analyse **networks of queues**, and in the **1960s Leonard Kleinrock** used queueing theory to argue for **packet switching**, an idea behind the ARPANET and today's internet.

### Where is it used?

- **Call centres**: deciding how many agents to schedule each half hour to answer most calls within, say, 20 seconds.
- **Hospitals**: planning beds, doctors and triage so that serious cases are seen quickly.
- **Computing**: cloud servers, printers and routers all queue jobs and must balance speed against cost.

### How do networks of queues work?

A patient may queue at registration, then a doctor, then a laboratory, then a pharmacy. Jackson proved that, under certain random conditions, each station in such a network behaves like a separate simple queue, which makes large systems such as factories and computer networks much easier to study.

### How did FASTag change toll plazas?

Paying cash meant each vehicle took many seconds to serve, so long lines formed at busy plazas. Electronic **FASTag** tags, read by radio as vehicles pass, cut the service time sharply. They became **mandatory on Indian national highways in February 2021**, and authorities reported much shorter waiting times, a direct application of reducing service time to shorten queues.

**Did you know?** Kleinrock's lab at UCLA sent the first message over the ARPANET on **29 October 1969**; the system crashed after the letters "LO" of "LOGIN", so the first internet message was, by accident, "lo".

**Sources:** [Jackson network (Wikipedia)](https://en.wikipedia.org/wiki/Jackson_network) · [Erlang C formula (Wikipedia)](https://en.wikipedia.org/wiki/Erlang_(unit)#Erlang_C_formula) · [Leonard Kleinrock (Wikipedia)](https://en.wikipedia.org/wiki/Leonard_Kleinrock) · [FASTag (Wikipedia)](https://en.wikipedia.org/wiki/FASTag) · [Call centre (Wikipedia)](https://en.wikipedia.org/wiki/Call_centre)

**Next:** Many real systems are too complicated for neat formulas. How do scientists use random numbers and computers to simulate them instead, from atom bombs to monsoon forecasts?

?? What did James Jackson analyse in 1957? || Telephone traffic units || *Networks of queues || The simplex method || Each station can behave like a separate simple queue.
