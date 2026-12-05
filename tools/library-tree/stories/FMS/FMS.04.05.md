# FMS.04.05 Graph theory: the mathematics of connections
> Road maps, friendships, the internet, molecules and electricity grids all share one simple shape: dots joined by lines. Mathematicians call this a graph. Graph theory studies how such networks are connected, how to colour them, how much can flow through them and how to find the shortest way across them. It began with a puzzle about seven bridges and now runs inside every map app. What can dots and lines tell us about the world?

## How did graph theory begin?

**Short answer:** In **1736 Leonhard Euler** proved that nobody could walk through the city of **Königsberg** crossing each of its seven bridges exactly once, and in doing so founded graph theory. In **1847 Gustav Kirchhoff** used graphs to analyse electrical circuits, and in **1857 Arthur Cayley** used **trees** to count chemical molecules. The word "graph" itself was introduced by **James Joseph Sylvester** in **1878**.

### What are paths, cycles and connectivity?

- A **path** is a route from dot to dot along lines; a **cycle** is a path that returns to its start.
- A graph is **connected** if every dot can be reached from every other.
- An **Euler path** uses every line exactly once; it exists only if at most two dots have an odd number of lines.

### What are trees and spanning trees?

A **tree** is a connected graph with no cycles, like a family tree. A **spanning tree** links all the dots of a network with the fewest lines. In **1926 Otakar Borůvka** found a method to build the cheapest one while planning an electricity network in Moravia; **Joseph Kruskal** (**1956**) and **Robert Prim** (**1957**) gave other famous methods.

### Why did Euler's bridges matter?

Euler realised that the shape and size of the land did not matter, only which areas were connected to which. This idea of ignoring distances and keeping only connections later grew into **topology** as well as graph theory.

**Did you know?** Königsberg is today **Kaliningrad** in Russia. Some of the seven bridges were destroyed in the Second World War, and with the bridges standing today an Euler path is reportedly possible.

**Sources:** [Graph theory (Wikipedia)](https://en.wikipedia.org/wiki/Graph_theory) · [Seven Bridges of Königsberg (Wikipedia)](https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg) · [Eulerian path (Wikipedia)](https://en.wikipedia.org/wiki/Eulerian_path) · [Spanning tree (Wikipedia)](https://en.wikipedia.org/wiki/Spanning_tree) · [Borůvka's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Bor%C5%AFvka%27s_algorithm)

**Next:** A schoolboy question about colouring a map took 124 years and a computer to answer. What is the four colour theorem, and which graphs can be drawn without crossings?

?? In which year did Euler solve the Königsberg bridges problem? || 1857 || *1736 || 1878 || This is usually counted as the birth of graph theory.

## How do we colour and draw graphs?

**Short answer:** In **1852 Francis Guthrie** noticed that four colours seemed enough to colour any map so that neighbouring regions differ. This **four colour theorem** was finally proved in **1976** by **Kenneth Appel** and **Wolfgang Haken**, with heavy help from a computer. In **1930 Kazimierz Kuratowski** showed exactly which graphs can be drawn on paper without crossing lines, the **planar graphs**.

### What is graph colouring?

- **Map colouring**: neighbouring countries or states get different colours.
- **Timetables**: exams sharing students must not be held at the same time, so they get different "colours" (time slots).
- **Mobile networks**: nearby towers that would interfere get different frequencies.

### What are planar graphs?

A **planar graph** can be drawn on a flat sheet with no lines crossing. Kuratowski proved that a graph is planar unless it hides one of two "forbidden" shapes: five dots all joined to each other, or the famous **three houses and three utilities** puzzle. Planarity matters for designing **circuit boards**, where wires must not cross.

### Why was the four colour proof controversial?

Appel and Haken reduced the problem to **1,936** special cases and let a computer check them for over **1,000 hours**. No human could check every step by hand, and many mathematicians asked whether this counted as a proof. In **2005 Georges Gonthier** verified the theorem fully with a computer proof assistant.

**Did you know?** For a flat map, **Euler's formula** says that dots minus lines plus faces always equals **2**, a fact that helps prove that five colours are always enough.

**Sources:** [Four color theorem (Wikipedia)](https://en.wikipedia.org/wiki/Four_color_theorem) · [Graph coloring (Wikipedia)](https://en.wikipedia.org/wiki/Graph_coloring) · [Planar graph (Wikipedia)](https://en.wikipedia.org/wiki/Planar_graph) · [Kuratowski's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Kuratowski%27s_theorem) · [Three utilities problem (Wikipedia)](https://en.wikipedia.org/wiki/Three_utilities_problem)

**Next:** Graphs also carry traffic, water and data. How much can flow through a network, and how did eigenvalues and Ramanujan's name enter the study of graphs?

?? Who proved the four colour theorem in 1976 with a computer? || Euler and Cayley || *Appel and Haken || Kuratowski and Sylvester || They reduced it to 1,936 cases.

## How do graphs power modern networks?

**Short answer:** In **1956 Lester Ford** and **Delbert Fulkerson** proved the **max-flow min-cut theorem**: the most that can flow through a network equals the capacity of its narrowest bottleneck. In **1956 Edsger Dijkstra** devised a quick method for **shortest paths**, an ancestor of today's map apps. **Spectral graph theory** studies graphs through the eigenvalues of matrices; Google's **PageRank** (**1998**) used this idea to rank web pages.

### What are network flows?

- A **flow network** has a source, a destination and lines with limited capacity, like pipes or roads.
- The **maximum flow** is the most that can be sent from source to destination.
- The **minimum cut** is the cheapest set of lines whose removal disconnects them; the two are always equal.

### What is spectral graph theory?

A graph can be written as a table of numbers, a matrix, and its **eigenvalues** reveal hidden shape: how well connected it is and where it naturally splits. **Ramanujan graphs**, named in **1988** after Srinivasa Ramanujan, are networks with the best possible such numbers and are used to build robust communication networks. In **2013 Adam Marcus**, **Daniel Spielman** and **Nikhil Srivastava** used related ideas to settle the decades-old **Kadison–Singer problem**.

### How does graph theory shape daily life?

Map apps treat road junctions as dots and roads as lines to find quick routes. Social networks, power grids, metro maps and disease contact tracing are all studied as graphs.

**Did you know?** The max-flow problem was first studied in a **1955** US Air Force report on the capacity of the Soviet **railway network**; the report was kept secret until **1999**.

**Sources:** [Max-flow min-cut theorem (Wikipedia)](https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem) · [Dijkstra's algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm) · [Spectral graph theory (Wikipedia)](https://en.wikipedia.org/wiki/Spectral_graph_theory) · [Ramanujan graph (Wikipedia)](https://en.wikipedia.org/wiki/Ramanujan_graph) · [Kadison–Singer problem (Wikipedia)](https://en.wikipedia.org/wiki/Kadison%E2%80%93Singer_problem)

**Next:** Graphs are made of dots and lines; geometry studies curves and surfaces. How does algebraic geometry turn equations into shapes, and why did it solve Fermat's last theorem?

?? What does the max-flow min-cut theorem say? || The longest path equals the shortest || *The maximum flow equals the capacity of the narrowest bottleneck || Every map needs four colours || Ford and Fulkerson proved it in 1956.
