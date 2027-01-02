# Exact per-role terminal chain covers and a true joint compatibility counterexample

## Theorem: prescribed critical terminal copies admit a full F-chain decomposition

For one chosen role r on any finite pair-generic actual additive stock, use unit weights. Let F denote the partial order with input increasing and output decreasing. Ordinary chains are precisely antichains of F, because every pair of stage coordinates is strict. The unit critical matching has g labels, the maximum ordinary chain length. Fix the IN or OUT endpoint convention for all its arc labels, regarding each terminal as a separate copy.

There exists a partition of the roots into F-chains, each assigned one distinct critical arc, such that that arc's chosen terminal dominates every root of its assigned chain in F. There are exactly g nonempty chains. In fact the earlier exact endpoint transport on the full eligible rectangle gives: every F-antichain A has at least |A| terminal arc copies above at least one member of A.

Proof: construct a bipartite graph whose left side is every root and whose right side consists of every root and, disjointly, the terminal copy of each arc. From a left root x draw an edge to a root y on the right iff x< F y strictly, and to a terminal copy iff its terminal >= F x. For any nonempty left subset X, let A be its minimal elements. A is an F-antichain and X is contained in the upward closure U of A. Every root y in U minus A strictly dominates some member of A, and so is a right neighbor of X. The exact endpoint transport supplies at least |A| further distinct terminal-copy neighbors of X. Thus the total neighborhood has size >=|U|-|A|+|A|>=|X|. Hall gives a matching covering all left roots. The selected edges between actual roots form disjoint directed paths (no directed cycle under the strict partial order, and indegree and outdegree at most one). Each path ends with an edge to a different terminal copy. The terminal dominates the final root and hence every earlier root. This is the desired chain partition using at most g terminal copies. An ordinary chain of length g requires different F-chains, so exactly g copies and paths are used.

In particular assigning each root its terminal arc label in each of THREE independently chosen role chain covers gives an injective tuple of labels. Distinct roots are ordinarily comparable in exactly one role and cannot share that coordinate's F-chain. The tuple need not be an actual compatible triple.

## A genuinely stronger joint assignment is false

One could ask, for each of the eight fixed three-role terminal conventions, to choose the above chain covers jointly so every root tuple is an actual compatible slot. This would prove V>=n if any convention always worked. The following single stock refutes that route for ALL eight conventions, without refuting V>=n or the weaker all-terminal Hall conjecture.

Use actual (a,y) coordinates (scores (a,y-a,-y)):

    (67925,55585),(30686,97259),(3417,33821),
    (24528,26893),(79650,38289),(12897,34770),
    (29267,9140),(36269,78961),(18353,59753).

It has n=9, g=(3,3,4), and exactly 18 actual compatible triples. Number the arcs within each role by increasing input rank, and the slots by lexicographic arc-label triples as in expected.json. For each root its legal tuple list consists of all slots whose three specified terminal roots F-dominate that root (three independent tests). For a pair of distinct roots, the coordinate of their unique ordinary comparator role must be different, because an F-chain cannot contain that pair. This list CSP is EXACTLY the proposed joint assignment condition: a solution gives an F-chain partition from the inverse image of each role label, and conversely the proposed covers give a solution.

The exact finite certificate supplies a subset of only three or four roots for each convention for which the CSP is already impossible, with their full legal slot lists and comparator roles. In particular k=0,4 use roots 1,2,5,8; k=1,3,5,7 use 1,2,7,8; k=2,6 use 0,1,5. Here k's role bit 0=IN,1=OUT. The explicit table of all arc labels, 18 slots, eight cores, legal lists, and pair-role inequalities is expected.json. Enumerating the Cartesian product of the three/four finite core lists and applying its recorded pair tests confirms zero survivors. The standalone exact integer check recomputes all actual critical arcs by longest-chain DP and mixed differences, all compatible slots by score interval nonemptiness with sum zero, all core lists and comparator roles, and exact zero survivors by direct backtrack; it does not rely on the geometric theorem or a solver.

This is only a refutation of joint proper-comparator coloring with a fixed IN/OUT convention for each role, not individual role chain covers, not the all-terminal neighborhood Hall inequality, and certainly not the direct plane body lower bound (the actual body here has 18 cells, twice n). A direct proof may need coordinated coding with root-dependent endpoint choices or not preserve every ordinary-pair comparison in its assigned coordinate.
