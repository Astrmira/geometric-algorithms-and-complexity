# Sharp Asymptotics for Strong Epsilon-Nets of Halfspaces and Balls

## Exact finite checks

Run these commands from the directory containing this file. Use Python 3.10 or later in the default mode with assertions enabled. All four programs use only the standard library. The random seeds select fixed finite examples.

```sh
python -B interval_switches.py
python -B interval_blocks.py
python -B check_laws.py
python -B permuted_paths.py
```

* **interval_switches.py** enumerates the query traces of small networks. It checks the suffix permutations, the strict unit-ball and ellipse tests, and the dynamic program under two choices of initial scores, including the negative of each optimal starting value. Its unit-ball examples use separate two-dimensional coordinate blocks for the components.
* **interval_blocks.py** enumerates the good, blocked and vacant states on three binary levels. It also checks dyadic coordinates after a renewal and the selection of two among four components on a trigonometric moment curve. The angles are given by rational points of the circle, so squared-distance tests are exact.
* **check_laws.py** independently enumerates weighted states to check the conditional predecessor probabilities. Its second calculation compares a two-word network with queries computed from the ellipse coefficients for all 16 switch assignments and 256 subsets per assignment.
* **permuted_paths.py** enumerates predecessors under random permutations for a small binary network, checks geometric traces and compares the increasing-path recurrence with direct search. It includes an additional check on a parabolic cylinder.

In the scripts digit zero is processed first. In the paper the same digit has index one. A positive score counts collected labels in the interval model and changes of label in the increasing-path model. All geometry checks use strict signs after clearing denominators. The finite examples illustrate the constructions and do not enter the asymptotic arguments.
