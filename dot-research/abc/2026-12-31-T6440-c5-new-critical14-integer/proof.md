# A new genuine fourteen-point critical stock

This is a literal integer-coordinate physical stock of fourteen distinct R^3 points with 144 strict ordinary Euclidean three-point ball traces and **no safe five-subset**. It is a new critical prefix in the investigative sequence of real eleven-, twelve-, thirteen- and fourteen-point stocks. The unrestricted H(16,3) remains unresolved; this fourteen-site result does not settle the free sixteen-case.

The construction began with one of the true fourteen-site partial first-order completions obtained from the alternative virtual-corner eleven-site geometry. Its exact actual stock had 145 true three-traces and five safe five-subsets. After scaling/rationalizing coordinates, an exploratory geometric search moved all fourteen sites on an integer coordinate lattice. To avoid falsely detecting new traces at nearly degenerate configurations, determinants used a long-double cancellation filter with arbitrary-precision GMP fallback. The candidate at search step 26083 had no remaining safe five. Crucially neither the numeric objective, search procedure, nor filter is needed for the mathematical claim: the resulting integer coordinates `points.json` are independently checked from scratch by the solver-free exact rational proof below. That final proof is authoritative even if a different machine does not reproduce the exploratory search trajectory.

`verify.py` independently computes the complete ordinary three-trace catalogue using two distinct methods. The first uses compatible extreme rays of the homogeneous score cone (four-contact minors, including the negative-quadratic coefficient sign constraint) and accumulates strictness of every required sign. It constructs a true rational center and a positive squared radius for each accepted triple, and explicitly verifies every squared distance of each true ball against all fourteen physical labels. The second uses all support-minimal signed row circuits and the strict Gordan alternative to classify all candidate triple labels independently. All 144 accepted masks are identical between the two methods. Both a complete four-point-affine-minor check and a complete five-point-paraboloid-lift-minor check confirm the final stock is genuinely in general position, unlike the earlier exactly collinear virtual-boundary precursor. These checks are exact integer/rational predicates.

To certify no safe five only the affirmative traces are needed: for every one of the 2002 five-subsets of fourteen, the checker records a contained true triple and its physical witness is among the 144 exact ordinary balls. The replay also includes the complete catalogue and its independent controls. Exact summary:

- 14 distinct integer-coordinate physical labels;
- 144 strict ordinary ball three-traces;
- 0 safe five-subsets among all C(14,5)=2002;
- 20475 exact raw score comparisons in the ray enumeration;
- 5005 support-minimal signed row circuits independently enumerated;
- 2016 direct actual squared-distance comparisons for the 144 physical ball witnesses;
- all C(14,4) ordinary affine minors and all C(14,5) ordinary lifted minors nonzero.

Since the finite worst-case omission guarantee at size fourteen is already at least four, this stock is an additional actual critical example compatible with the already known H(14,3)=10, not a new unrestricted value at size fourteen. Its practical interest in the present research is that it is a new explicit physical seed for subsequent simultaneous enlargement and geometry optimization. No statement that it admits a fifteen- or sixteen-site completion follows from the fourteen-site certificate alone.

Replay with the unchanged earlier standard-library exact helpers `core.py` and `circuits.py`:

    python verify.py > replay.json

The output contains all physical witness centers/radii, trace labels and every five-set covering triple. All computations in the proof replay are exact and do not invoke the exploratory optimizer or any approximate arithmetic.
