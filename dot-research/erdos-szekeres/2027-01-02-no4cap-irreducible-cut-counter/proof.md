# Actual canonical split-irreducible stock with tight-DAG cut exceeding two

The earlier one-step tight-DAG retiming theorem gives a legal D decrease with mass loss<=1 whenever its weighted vertex cut is <=2. Its unrestricted applicability had already been disproved by an actual stock with cut2.5. We tested whether it might hold after canonical low-cost split normalization, yielding a general split-or-cut dichotomy. This stronger hypothesis is also false.

Start with the earlier actual integer GP stock x=0,...,11, y=(9652,6227,1740,-103,-4521,-3566,-7535,-3352,7476,-1575,2680,7194), t=(5,5,4,1,2,4,1,1,1,1,2,2), canonical D=5. The exact actual sign-table split operation from the prior package, with gap interpreted among the sorted old slopes at each selected current point, permits the following three consecutive low-cost splits:
    current p=3,g=0;
    current p=9,g=12;
    current p=11,g=12.
Each is a strict safe infinitesimal direction, hence admits an actual realization by sufficiently small displacement, and all three maintain canonical D=5. Final costs are (5,5,4,2,2,2,4,1,1,2,2,2,2,2,2), canonical E=(0,1,1,2,2,2,3,4,4,5,6,5,6,6,7). Exhaustively checking every safe gap at both remaining cost-one points gives no split preserving D even with full label reoptimization.

Construct the tight constraint DAG with source floors E_i=u_i, directed tight pair edges E_j=S_i+H_ij−1, sink ties S_i+v_i=D, and split-vertex capacity 2^(-t_i). Exact integer maxflow/mincut scaled by32 is72, i.e. 2.25>2. Thus this is an actual canonical split-irreducible counterexample to the universal split-or-unit-retime-cut strategy. The symbolic sequence is guaranteed actually realizable, not an arbitrary signotope.

Its mass is W=55/16=3.4375<D+1. Its regular row masses are (5/16,5/16,5/16,1/2,1), so every prefix is paid; it is not a counterexample to the weighted inequality or to a weaker hypothesis restricted to minimal-D all-prefix-positive stocks.

A separate random greedy search across 4,907 actual initial stocks, 19,628 legal initial tables found 3,870 split-irreducible terminal stocks, all cut<=2. This empirical prevalence did not establish universality; the targeted former mincut counterexample above refutes it. The replay verifies the actual base coordinates, the three legal strict split gaps, canonical D, exhaustive blocked terminal cost-one directions, and exact maxflow.
