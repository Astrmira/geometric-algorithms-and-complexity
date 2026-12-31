# A3: B+2M is sharp even for arbitrary plane covers within the fixed-side endpoint group

This strengthens the preceding one-row Delaunay-specific obstruction. It proves the maximum useful edge bound B+2M in the **local fixed-side/face-group vertex model** cannot be decreased to B+κ M for any κ<2 by replacing Delaunay with an arbitrary plane graph on exactly that group. It is not a lower bound on a full-stock all-demand optimal repair; extra stock vertices or different group definitions may help. Nor does a maximum-edge obstruction force the same factor in a total weighted charge, since the forced long edge here serves both sources.

## Actual two-source physical family

For 0<e≤1/10 put δ=e², η=e³/4, Y=3/(2e)+e. In cyclic order take eight actual planar sites

    i=(-1,e), a=(0,0), u=(δ,−η), u'=(1−δ,−η),
    b=(1,0), j=(2,e), t_i=(1,Y), t_j=(0,Y).

They form a strict convex polygon. The lower-chain slopes increase strictly from −e to −e/4 to 0 to e/4 to e; the upper chain from j to t_i to t_j to i has strict turns and the turns joining chains are strict as well (Y>e). A uniform integer scaling for rational e produces true integer stock controls.

Fix the chord ab, of length B=1. The incoming pair i-u and j-u' both cross the open chord ab, with contacts respectively in (0,δ) and (1−δ,1) along it. The incoming pair is noncrossing, and their common length is

    M=sqrt((1+δ)²+(e+η)²) →1.

The chord ab is admissible for the **whole eight-site stock**. Its lower open arc is {u,u'}, its upper open arc {i,j,t_i,t_j}. For a lower target u or u', a near endpoint a or b is closer than every upper source. For a target i, endpoint a is closer than either lower site; for j, endpoint b by symmetry. For target t_i, endpoint b is closer than both lower sites; for t_j, endpoint a by reflection (the explicit distance-score checks follow below). All comparisons are strict.

Assign actual ordered row i→t_i to incoming helper u and j→t_j to u'. The group of marked sources and fixed side endpoints is Q={i,a,b,j}. We will show the long edge ij is necessary in any plane graph on Q serving both assigned rows, including this graph in the fixed-side face.

## The true row incidences

Use equivalent score f_x=t_i·x−||x||²/2, larger means closer to target t_i. The relevant exact scores are

    f_i=e²/2,
    f_a=0,
    f_b=1/2,
    f_u=5e²/8−3e⁴/4−e⁶/32,
    f_j=3/2+e²/2.

On 0<e≤1/10, f_u>f_i: the difference e²/8−3e⁴/4−e⁶/32 is strictly positive. Both lower-site scores are below f_b (for u' the exact expression is 1/2−δ²/2−Yη−η²/2). Hence the marked row is actually served by its incoming i-u. Within Q, helper a fails while b and j each strictly improve i.

The entire stock is symmetric under x↦1−x, swapping i,j; a,b; u,u'; t_i,t_j. Therefore the second row is actually served by j-u', and within Q helper b fails while a and i strictly improve j.

## Sharpness for every local plane graph

If a graph on Q omits ij, the first row has exactly one remaining possible improving helper, b at source i, and the second exactly one, a at j. This forces both diagonals i-b and j-a, which properly cross in the strict quadrilateral with cyclic order i,a,b,j. Thus no plane graph omitting ij can serve both marks.

Conversely ij itself serves both marks and is compatible with the fixed chord ab (they are opposite polygon sides). Therefore the exact minimum maximum edge length of a local plane repair is

    |ij|=3.

As e→0, M→1 and B=1, hence this required edge tends to B+2M in ratio. For any fixed κ<2, eventually 3>B+κ M. This is a stronger insertion obstacle than the one-source example where b alone could serve and only Delaunay selected a bad long edge. Here even arbitrary plane local optimization forces the long choice.

The scope is important: this only restricts new local helpers to Q, as the main fixed-side/face-group step does. The original full stock contains t_i,t_j,u,u', and no impossibility result for arbitrary global plane graphs on all eight sites follows. Furthermore ij is one shared physical edge, so the proof is not a total-cost lower bound per source or per whole residual input.

## Exact controls

The integer replay takes e=1/N and scales by 4N³, so all eight coordinates are exact integers. It checks every increasing cyclic triple, both incoming proper crossings and their noncrossing, all opposite-arc admissibility rows for ab, the true original mark incidences and the precise local helper tables by squared Euclidean distances. It enumerates every subset of the six possible local Q edges with ab retained, checks proper crossings and both marks, and verifies that every feasible plane pattern contains ij. It also checks the asymptotic obstruction for explicit κ values by squaring the positive quantities. The analytic limiting family proves sharpness for all κ<2, not only those replayed.

Replay: 12 actual integer-scaled banks, 672 strict cyclic triples, 192 true cross-arc admission rows, 768 local subsets, 288 local plane subsets with fixed side, 144 feasible plane subsets all forced to contain ij, 43 explicit κ tests, 1,003 exact assertions. No unexamined local subset remains in those banks.
