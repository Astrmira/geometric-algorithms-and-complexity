# One-interior core removal need not pay for every removed root

A negative result about an attempted proof method, not a counterexample to the original J≥n conjecture.

The preceding one-interior core-cut theorem localizes all duplicate pair-rank roots inside the rectangle B defined by the unique extra adjacent compatibility edge of banks1/2. Deleting B leaves a separated stock, so its count is at least the number of surviving roots. One tempting strengthening was that deleting the entire core always decreases K (the raw overlapping triple count) or J (the actual two-sided count) by at least |B|. Broad random testing initially found no failure, but a directed permutation search found the following counterexample, subsequently realized by true integer zero-sum scores and independently checked in general position.

The eleven roots, in label order 0,...,10 with coordinates (a,c,d), are:
[[-135,195,-60],[-123,13,110],[-96,-4,100],[-87,36,51],[-63,26,37],[-55,44,11],[86,-16,-70],[94,-97,3],[113,-108,-5],[125,4,-129],[136,-86,-50]]

The stage order permutations and full two arc banks of the replay are saved in expected.json. There is exactly one inner E1/E2 compatibility beyond the extreme star: g1=4, g2=2, P12=6=g1+g2. Its rectangle core is B={2,6,7,8,9,10}, of size six. The outside T={0,1,3,4,5}, of size five, is the genuinely separated stock obtained by the prior core theorem.

The exact raw counts are K(S)=13, K(T)=8, K(B)=7; the exact two-sided counts are respectively J(S)=13, J(T)=8, J(B)=7. Thus removing all six core roots costs only five boxes. In fact the raw pair pressure of the core is P01(B)+P20(B)−g0(B)=7, also greater than this deletion loss. Both the conjectural core-removal loss≥|B| and the stronger pressure loss inequality fail in this scope.

The stock has genuine coherent ordinary-color triangles, e.g. labels 2→9→0→2. Therefore this counterexample does not settle the narrower no-coherent one-interior problem. Both S and its complement satisfy the original J≥n count with substantial surplus. The earlier exact core localization and strict nesting theorems are unaffected. The standalone checker verifies all stage orders, no-three-collinear and zero-sum coordinates, exact critical banks, exact raw and two-sided counts after removal, one-interior compatibility, and the coherent triangle. Run node check.js.
