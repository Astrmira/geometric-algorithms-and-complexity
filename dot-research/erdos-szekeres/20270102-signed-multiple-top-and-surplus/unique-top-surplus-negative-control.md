# Exact physical negative control to a broad component-surplus conjecture

The sufficient component condition in unique-top-b-component-surplus-substitution.md is valid, but the illustrative stronger claim that every saturated height-chain B-component has surplus >= bad+1 is false without further hypotheses. The following actual integer ten-point planar stock was constructed as a negative control and independently verified by the root.

Use the common x coordinates

    [0,1,2,10,1000,1001,1020,1021,1200,1201]

and the actual integer y coordinates

    [0,2,3,2000600000,2000400000,2000000000,
     2000800000,2000200000,2000820000,4].

Index labels 0 through 9. The root's independent exact orientation/rank check reports no three collinear, ordinary cup edge maximum 2, negative-only cup edge maximum 1, rotated edge maximum b=3, and actual maximum convex cardinality K=5. The true outgoing Bheights are

    [3,3,3,2,2,2,1,1,0,0].

The actual full incoming ordinary ideals (first and second column heights) are

    [(0,0),(1,0),(2,0),(1,1),(2,1),(3,1),
     (2,2),(3,2),(3,3),(4,0)].

Its sole top is label 9, and the saturated first-plus-height chain D is {0,3,4,5}. The actual nonfirst B-port/source incidence graph on these labels has all six and only the edges

    {1,2} x {3,4,5}.

All three right labels 3,4,5 are mixed Bports. Their actual C successor sets respectively are

    {4,5,7,9}, {5,7,9}, {9}.

The component therefore has surplus 3-2=1 and bad=2 (mixed ports with a C successor other than the unique top 9), contradicting surplus>=bad+1 as a blanket geometric assertion. All coordinates and labels above are explicit actual geometry, not a rank relaxation.

The restriction matters: this stock has Q empty (no K-only ports adjacent to C-out K-cap sources), and the ordinary first-plus-height deletion already hits the requisite maximal chains. It is not a counterexample to the remaining saturated unhit-cap pattern with Q nonempty, to the sufficient component budget theorem, or to the original sharp signed-sector count (its size is exactly binomial(5,2)=10). The point of this negative control is to prevent treating the one-sided component surplus inequality as generally true without using the genuine remaining assumptions. The root's separate exact replay is the verification basis here; no solver-derived abstract pattern is substituted for these points.
