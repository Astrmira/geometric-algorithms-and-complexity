# Implementation corrigendum to the fixed20 sector insertion verifier

The earlier exact geometry proof and stock are unchanged. Root audit identified a potential undefined-behavior case in the C++ sort comparator: comparing the candidate label n with itself would access P0[n]. Corrected both cmpx and cmpy to return 0 immediately if i==j, guaranteeing irreflexivity/strict weak ordering. Added explicit assertions that fixed stock x and y projections separately contain no ties. All other code and classification predicates unchanged.

Recompiled independently in native C++17 with assertions on and reran entire arrangement audit. Exact same result:
230 lines, 21682 vertices, 87504 samples, 22301 cells = Euler target22301.
Counts (survivor,d1,first cup,swapped cup,χ): 0,15981,3631,1882,807.
ALL CELLS EXACT PASS.

The corrected source in this addendum is the authoritative verifier. The original proof/result need no mathematical change; preserve the old packet as historical source only.
