# Sharp LP Integrality Gaps for Euclidean Navigable Graphs

Run these commands from the directory containing this file with Python 3.10 or later and assertions enabled. All programs use only the standard library.

~~~sh
python -B seven_sites.py
python -B interval_core.py
python -B tangent_blocks.py
~~~

* **seven_sites.py** checks all ordered source-target pairs and the absence of tied distances from any one site in Section 1. At each source it gives a cover and an equal number of disjoint requirements. For undirected edges it finds the forced edges, verifies the remaining rows, and checks an integral and a fractional cover against the summed lower bound. It also separates repeated lengths on disjoint pairs with the extra coordinate of Section 5 and compares every candidate set.
* **interval_core.py** builds a two-word table with one binary digit per word. It checks all 16 switch assignments and 256 purchase sets for each assignment. It then places two tables in opposite directions of a single block and compares squared distances from the origin and two equal-norm sources. This example uses fixed rational scales with strict signs.
* **tangent_blocks.py** checks the class sizes for all two-direction multiplicities with at most 24 groups. It uses two blocks of dimensions three and five with unequal radii and a repeated local direction. The labels in this example use small dyadic rectangles. They supply a simple five-coefficient test to isolate the placement argument of Section 4. The program checks strict comparisons after rounding, including light queries, and separately enumerates the choices of labels on three small tables.

The small examples check individual steps. The asymptotic claims and the existence of large tables are proved in the paper.
