# Unicyclic missing-MST residual: lower bound three

The exact eight-site counterexample to the factor-two envelope admits a natural rhombus degeneration. It proves that the supremum of (C−WT)/(U−WT) is **at least 3** even for generic, unique-nearest stocks with a unique unrestricted length optimum of cycle rank one missing exactly one complete MST edge. This does not establish an upper bound three; the earlier proven general-unicyclic upper κ=(10+2√19)/3 remains.

## Geometry
For sufficiently small positive e let r=√3, and take the following eight sites in order:

    p0=(e+e²,−r−3e²/4),  p1=(e,−r),  p2=(1,0),
    p3=(−e+e³,r),        p4=(−e+e³−e²,r+3e²/4+e³),
    p5=(−1,0),           p6=(1000,1000),
    p7=(−1000,−1000+e³).

At e=0 the four core macro points are the vertices of two equilateral triangles sharing the horizontal segment p2p5. Distances between the two triangles' apexes are 2√3. The paired displacements near the two opposite apexes allow the crossing detours to serve the remote anchor rows, while a plane graph must replace each by two actual edges.

Use the same A3 exact strict site navigation and straight-line plane requirements, W0 forced-nearest weight, WT complete MST weight, U minimum length among all navigating graphs, C minimum length among plane navigating graphs.

For all sufficiently small positive e, every pair distance is distinct and all triples noncollinear. The 28 edge distances in increasing order are

    01,34,12,35,02,45,25,23,15,05,24,13,03,14,04,
    36,17,46,07,57,26,27,56,06,47,37,16,67.

All signs here are eventual strict signs; the complete leading-coefficient certificate below checks them, rather than assuming the symmetry of the degenerate limit.

The mandatory nearest edges are M={01,12,17,34,35,36}, and sorted Kruskal uniquely yields T=M+25. All mandatory edges occur in any navigating graph by the row (nearest(t),t). Let GU=M+05+24 and GC=M+02+15+23+45.

The actual remaining ten directed rows after paying M are:

    (0,6): {02,03,04,05,06}
    (2,3): {23,24,25}
    (2,4): {23,24,25}
    (2,5): {23,24,25}
    (2,6): {23,24,26}
    (4,7): {04,14,24,45,47}
    (5,0): {05,15,25}
    (5,1): {05,15,25}
    (5,2): {05,15,25}
    (5,7): {05,15,57}.

The finite sign control compares every original row against exactly these sets and confirms every other row has an M witness. All nonmandatory anchor edges converge to lengths >1000, while the total added length in the displayed plane candidate tends to 8. Consequently no optimum for either problem includes one of these long optional anchor edges for sufficiently small e. The eligible unforced core set is

    A={02,03,04,05,13,14,15,23,24,25,45}.

After restricting to A, the minimal four row supports are {02,03,04,05}, {23,24}, {04,14,24,45}, {05,15}. Every remaining row contains one of these. The last and second rows require two distinct optional edges. With exactly two edges, the first forces 05 among the fourth row's options, and then the third forces 24 among the second row's options. Every optional core edge has limiting length at least 2; the pair 05+24 has length limit 4. Thus every graph buying three or more optional edges is strictly more costly for sufficiently small e. The unique length optimum is GU. It has a six-cycle 0–1–2–4–3–5–0 and two pendant bridges 17,36, hence β=1, and crosses 05 with 12, and 24 with 35.

Of the 11 A edges, precisely 03,04,05,14,24 meet a distinct forced edge properly. Removing them from the minimal supports leaves four distinct singleton requirements 02,23,45,15. These four edges together with M are plane and navigate every actual row (all crossing signs checked exactly). They form GC, the unique plane optimum by positivity of lengths, and preserve both bridges of GU.

## Limit sharp lower
Every one of 05,24,25,02,15,23,45 has length tending to 2. Cancelling M gives

    U−WT=|05|+|24|−|25| → 2,
    C−WT=|02|+|15|+|23|+|45|−|25| → 6.

Their ratio therefore tends to 3. The lower bound applies to the actual optimum at every sufficiently small positive parameter, not to a candidate graph of arbitrary length. It also applies to bridge-preserving plane replacements. The previous conjecture's bound 2 is not a close miss: its natural counterexample family asymptotically gains a whole factor 1.5. The older W0-subtracted ratio tends to 2 and remains consistent with that different sharp theorem.

## Independent exact checks
The self-contained verifier represents polynomials in e with coefficients a+b√3, a,b rational. The sign of each nonzero polynomial for all sufficiently small positive e is the sign of its lowest-degree nonzero coefficient. For opposite signs a,b, that coefficient's exact sign is determined by comparing a² and 3b². Thus finitely many native rational assertions certify eventual simultaneous strict distance order, all 56 triple orientations, every original navigation row, every relevant crossing sign, and all stated limiting lengths. The replay includes the 27 adjacent distance differences and 56 oriented-triple first coefficients. It checks all 2^11 core subsets as a second control: 1,060 navigating, 3 plane, exactly one navigating subset with at most two optional edges.

The same sign catalogue is independently checked on seven actual integer coordinate stocks with k=10,20,50,100,1000,10000,100000. Replace e=1/k, √3 by floor(k²√3)/k² and multiply by 4k³. The integer stock has the same distance order and all triple signs in each of those cases, and integer square-root intervals certify all seven ratios >2; raw rational interval endpoints are stored as strings. These finite rational experiments are not the reason the algebraic eventual family is proved.
