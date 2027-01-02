# Third-coordinate separation is necessary for the F-series superadditivity mechanism

The two-color common-interval join theorem requires strict coordinate range separation in **all three** scalar coordinates. Merely requiring disjoint a and c ranges in F_0 order (so every cross-block pair is F_0-comparable) does not ensure its J/V/K superadditivity conclusions. The following two stocks are actual zero-sum integer scores with all stage coordinates distinct and no three collinear in the score plane.

Unit absolute counterexample, two blocks:

    A = [(0,156,−156),(65,90,−155),(138,155,−293),(141,210,−351)],
    B = [(175,52,−227),(222,0,−222)].

All a in A are smaller and all c greater than in B, but the d ranges overlap. Unit local counts (J,V,K) are (8,9,10) and (2,2,2), with sums (10,11,12); the true full stock gives (9,10,11). Thus all three superadditivity inequalities fail, even with unit weights. The full J=9 is greater than n=6; no universal count counterexample is asserted.

A smaller weighted counterexample:

    A = [(0,328,−328),(62,162,−224),(139,244,−383)], weights [4,1,6],
    B = [(188,89,−277),(260,0,−260)], weights [2,0].

The two blocks have the same strict F_0 separation of their a,c ranges and overlapping d ranges. Only missing role 0 is weighted; both suppliers are true unit critical banks. Local (J,V,K) weights are (21,27,28) and (2,2,2), sums (23,29,30), versus full (22,27,28). Again the superadditive mechanisms fail, not the count/weighted count inequality (J=22≥13 total weight).

The exact native checker reconstructs every true unit supplier bank by mixed differences, evaluates each compatible opposite-pair rectangle using real physical and actual double-witness formulas and performs exact weighted longest-chain DP. It also computes the overlap-only count and exact integer noncollinearity. Run 'node native.js'. These counterexamples are distinct from the earlier valid two-color common-interval join theorem: here d ranges interleave and no uniform single supplying ordinary role comparison holds across the two whole blocks. They do not preclude other weaker composition or cover arguments.
