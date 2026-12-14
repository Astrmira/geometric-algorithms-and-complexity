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

## Replaying the Lean declarations

From the ancillary directory, with Python 3.10 or later, Git and Lean 4.36.0 (via elan or on PATH), run

~~~sh
cd lean/analysis
python -B replay.py
~~~

The manifests pin the external dependencies. The first run needs network access. The script fetches the cache for the Mathlib imports listed in `mathlib-imports.txt`, runs `lake build EpsNetsAnalysis`, then runs `lake env lean Checks.lean`. Pass `--no-cache` to skip the cache download. The local umbrella module imports only the dependencies of this paper's checks.

Compare the output with `lean-audit.txt` in the ancillary directory. Each `#print axioms` query must report dependencies drawn from `propext`, `Classical.choice` and `Quot.sound`. The script checks the names as well as the dependencies. The declarations below are relative to `EpsNets3D.Transversals`.

| Declaration | Mathematical scope |
| --- | --- |
| `Nav.edge_iff`, `Nav.Valid.sweep`, `Nav.Valid.kissing` | Strict improvement from the origin, a distance-ordered cover, and the bound on its cost by the kissing number. |
| `Shallow.shallow_half`, `Shallow.halfspaces` | Shallow halfspace counts on labelled lists and the weighted net bound. |
| `Nav.one_source_bound` | In Checks.lean, the explicit one-source estimate in Section 2 for d at least 4. The proof obtains an optimal fractional cover, normalizes its mass, applies the halfspace bound to inverted sites, and returns an integral neighbor set. |
| `Energy.small_value`, `Energy.three` | If W < d/(d−1) and d ≥ 2, the optimum at that source is at most d. In dimension three the strict cutoff is 3/2. |
| `Cluster.simultaneous`, `Cluster.limit` | A rational configuration with 82m+1 non-source sites, integral optimum 3 and LP optimum 28m/(22m−1). The gap tends to 33/14. |

The source itself is excluded from the finite index type in the Lean declarations. For the cluster example the total number of sites in the notation of the paper is 82m+2. The analytic graph rounding, simultaneous lower bounds and sharp asymptotics for the three models are proved in the text.
