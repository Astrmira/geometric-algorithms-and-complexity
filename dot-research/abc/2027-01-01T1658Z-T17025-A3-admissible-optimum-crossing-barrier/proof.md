# A3 — a strict convex stock whose unique free length optimum buys only admissible chords, yet crosses

This is a genuine counterexample to strengthening the new all-chord-admissible/rim-navigation exact length theorem to merely requiring that all compulsory edges are rim edges and **all edges purchased by some unrestricted optimal graph are individually admissible**. It does not contradict the all-chord-admissible theorem or the universal ellipse/curvature thresholds.

Use the following seven actual integer sites in cyclic order (zero-based indices):

    (-877,982), (-956,-478), (-820,-904), (227,-398), (897,-58),
    (855,754), (-81,903).

Exact integer determinants show strict convexity, and the 21 unordered squared distances are all distinct. The compulsory nearest-other edge union is

    F={06,12,34,45},

all rim sides. Recall the old admissibility test: for every pair of opposite open-arc labels s,t cut by chord ab, at least one endpoint of ab must be strictly closer to t than s. Checking all actual ordered cross-arc pairs shows the only inadmissible chords are

    {02,14,24}.

After F is paid, reduce the actual unpaid rows' possible-optional-edge supports by discarding duplicate and superset supports. The exact inclusion-minimal row-support family is

    {01,16}; {23,24}; {13,23}; {46,56};
    {05,56}; {03,35,36}; {01,02,03}; {13,14,15,16}.

Every optional graph paying these and only these needs pays every true original ordered row; the support reduction is ordinary exact monotone covering, with all incidences independently checked from integer squared lengths.

Enumerate all 2^17 = 131072 subsets of the nonmandatory edges. There are exactly 30080 satisfying all actual row supports. Among those, exactly 39 also form a plane graph together with F, as checked by every actual pair crossing predicate (strict convexity permits cyclic alternation as an independent exact crossing test).

The unique exact unrestricted optimal optional edge set is

    U_+={03,16,23,56};

the unique exact plane optimum is

    C_+={01,13,23,35,56}.

Both actually pay all 42 ordered rows; the latter is genuinely plane, while 03 and 16 properly cross in the former. Crucially no chord of U_+ nor F belongs to the inadmissible set; every purchased edge is individually admissible. Thus the true failure is a simultaneous compatibility/length economy obstruction, not simply choosing an inadmissible chord.

For reproducibility the exact residual cost interval certificate at scale M=10^12 is as follows (bounds on M times each actual sum of Euclidean lengths):

    U_+ : [5512774043228508, 5512774043228512]
    every other feasible free candidate has lower bound ≥6070538555313382.
    C_+ : [6070538555313382, 6070538555313387]
    every other feasible plane candidate has lower bound ≥6095444784802427.

Each edge with squared length d is bounded by (floor sqrt(d M²), ceil sqrt(d M²)), determined by integer square root; sums preserve these outward bounds. The exhaustive sorted lower bounds have strict gaps beyond the winning upper bounds, proving uniqueness of both exact true radical costs. Their residual ratio is about 1.10117674, rigorously bracketed by the rational values in control.json. In particular C>U. No claim that seven is the minimum possible count for this particular admissible-graph obstruction is made.

This rules out a tempting simplification of the general A3 length problem: eliminating individually inadmissible bought edges (even if that can be done cheaply) does not automatically eliminate all crossing economy. The unrestricted optimum here already eliminates every such edge and all its compulsory nearest edges lie on the rim. The new stronger all-stock-admissibility hypothesis is substantively different, not merely a convenient proof premise.
