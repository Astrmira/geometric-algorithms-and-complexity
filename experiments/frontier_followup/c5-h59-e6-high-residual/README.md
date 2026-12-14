# C5 H59: an e6 diamond join forces a sparse eight-site remainder

In the original Euclidean-three-space sixteen-site C5 problem, let H be the complement of the exact two-site trace graph. Assume H is K4-free with 59 edges and its maximum packing of disjoint diamonds is **two**. Fix two disjoint diamonds with exactly six join edges. Their eight-site remainder R then has between 11 and 13 edges. The lower bound is edge accounting; this packet excludes each of the three dense R14/R15/R16 possibilities by exact finite replay. It does not exclude sparse e6 or any e7 cases.

R is diamond-free by the maximum-packing assumption. Each remainder vertex hits each diamond at most twice by the inherited anchor cap. Write dA,dB for the two deficits from sixteen possible attachment edges. Deleting either diamond touches at least 23 edges, so each deficit is at most four. Total-edge accounting yields E(R)=11+dA+dB. The previous diamond-free residual argument gives E(R)≤16. Thus the only additional strata relevant here are 14,15,16.

The replay extends the previous e3/e4/e5 complete residual-first program with the five permitted deficit slots for e6, reaching exactly the same necessary geometric guards and no H60 equality restrictions. Enumerate each eligible R graph via both chart blocks with a densest first four-set, keep paired-anchor caps as applicable, and discard non-diamond-free residuals. Exact subset congestion bounds are inherited. Enumerate all possible 12-site one-diamond attachment arrays and use all pairs with the required exact sum of deficits, preserving all known R edges. Only the names of the two diamonds are exchangeable for dA≤dB. Add every six-edge join bitmap between the two anchors allowed by their true cap; no symmetry reduction is applied to this final join. Enforce all inherited K4/common-neighbor, forcing/saturation, reciprocal and four-deletion safeguards.

The dense strata had respectively 85, 3 and 1 exact residual charts, and 81,180,288; 215,509,248; and 678,150,144 exact compatible-deficit pairs before pair-safe checks. R14 needed 2,875,840 actual joined-chart tests; the other two were already rejected when combining anchor attachments. No locally safe full joined graph survives in any of the three strata. These are necessary-class graph exclusions only, not claims about coordinate realization or the overall H59 case.

    g++ -O3 -std=c++17 residual.cpp -o residual
    for E in 14 15 16; do ./residual 6 "$E" | diff - "6-$E.txt"; done
    python -B audit.py | diff - AUDIT.txt
