# A3 — a true theta-block length optimum with residual ratio tending to three

This is an exact lower bound for the previously open first genuinely vertex-biconnected multicycle subclass, not a repeated pair of cactus gadgets. It extends the earlier eight-site rhombus lower-three degeneration by a microscopic second cycle sharing a path of the macroscopic cycle. It proves the supremum of (C−W(T))/(U−W(T)) over stocks with an unrestricted length optimum having one theta block (cycle rank two) is at least three. It does not prove the corresponding upper bound, does not refute a uniform factor three for theta blocks, and does not change the sharp cactus theorem.

## 1. Actual family and parameters

Let r=√3 and ε>0 sufficiently small. For ten sites p_i=m_i+ε d_i, use exact macro points:

    m_0=m_1=(0,−r);
    m_2=(1,0);
    m_3=m_4=m_8=m_9=(0,r);
    m_5=(−1,0);
    m_6=(1000,1000);
    m_7=(−1000,−1000).

Their displacement vectors in the same order are

    d_0=(1000,150), d_1=(1064,107), d_2=(−96,−18),
    d_3=(−1123,−5), d_4=(−1091,−33), d_5=(−146,−195),
    d_6=(0,0), d_7=(0,1), d_8=(−1090,−28), d_9=(−1134,−4).

These are genuine real straight-site coordinates. The eventual exact polynomial sign checks in verify.py certify all 45 unordered distances distinct and all 120 triples noncollinear for sufficiently small ε>0. The strict distance order is

    48,39,38,34,89,49,01,02,12,45,59,58,35,25,05,15,24,28,
    23,29,04,08,03,09,14,18,13,19,68,46,36,69,07,17,57,
    26,27,56,16,06,79,37,47,78,67.

The notation ij means unordered edge {i,j}. All comparisons here are eventual strict comparisons, not inequalities inferred from the degenerate zero-parameter stock.

Consequently the mandatory nearest-edge set (unique nearest for every vertex) and the complete MST T are

    M={01,02,07,39,45,48,68},
    T=M+{38,25}.

As usual every strict navigating graph must contain M, by the ordered target row from a nearest neighbor to its unique-nearest target. Optional anchor edges not in M have limiting lengths above 1000. A displayed navigating plane solution below adds optional length tending to 8, so no optimum of either the free or plane objective can include an optional anchor edge for sufficiently small ε.

## 2. Exact remaining navigation rows

After paying M, only the following 21 ordered rows remain uncovered (full sets before omitting long optional anchor edges):

    (1,6): {12,13,14,15,16,18,19}
    (2,3),(2,4),(2,5),(2,8),(2,9): {23,24,25,28,29}
    (2,6): {23,24,26,28,29}
    (3,0),(3,1),(3,2): {03,13,23,34,35,38}
    (3,4),(3,8): {34,38}
    (3,6): {34,36,38}
    (5,0),(5,1),(5,2): {05,15,25}
    (5,7): {05,15,57}
    (8,3),(8,9): {38,89}
    (9,5): {49,59}
    (9,7): {09,19,29,59,79}.

The exact sign verifier enumerates every original row and checks these literal supports, including every other row having a witness edge in M. After removing optional anchors, retain inclusion-minimal row supports; they are precisely the seven sets

    {34,38}; {05,15}; {38,89}; {49,59};
    {23,24,28,29}; {09,19,29,59}; {12,13,14,15,18,19}.     (1)

There are 23 optional eligible core edges (all remaining non-anchor nonmandatory edges).

## 3. Unique unrestricted length optimum has a genuine theta block

The second and fifth supports in (1) force at least two optional edges connecting distinct macro points. Every such edge has limiting length at least 2; the explicit choice 15+29 has limiting total length 4. The microscopic top-cluster edges have lengths O(ε). Any graph buying three optional cross-macro edges is strictly more expensive than the displayed optimum for sufficiently small ε.

With exactly two cross-macro edges, they must come from {05,15} and {23,24,28,29}; the final support in (1) forces 15, and the sixth support forces 29. Both have limiting length 2. The fourth support then forces the microscopic edge 49 (59 would be a third cross-macro edge). To satisfy the first and third supports, one can buy 38 alone, or both 34 and 89. The exact displacement squared lengths are ||d_3−d_8||²=1618 and ||d_3−d_4||²=1808, so 38 is strictly shorter than 34 alone, hence strictly cheaper than the alternative pair. Buying any unnecessary additional positive-length microscopic edges cannot help. Thus the unique unconstrained minimum is

    G_U=M+{15,29,38,49}.

The two pendant bridges are 07 and 68. The remaining core graph on eight vertices {0,1,2,3,4,5,8,9} is a genuine theta graph with branch vertices 4 and 9 and three internally disjoint paths

    4–9,
    4–8–3–9,
    4–5–1–0–2–9.

It has a single nontrivial vertex-biconnected block of cycle rank two, not two blocks merely sharing an articulation. The optimum proofs depend on actual global rows, not only a hypothetical given graph.

## 4. Unique plane length optimum

After excluding every optional core edge that properly crosses an actual mandatory edge, the permitted set is

    {04,05,08,12,24,25,28,34,35,38,49,58,59,89}.

All these segment crossing tests are exact eventual orientation tests. Restricting (1) to this set gives

    {34,38}; {05}; {38,89}; {49,59};
    {24,28}; {59}; {12}.

Thus every plane navigator must contain 05,59,12 and at least one of 24,28, four distinct optional cross-macro edges. The eventual distance order gives |24|<|28|. Among microscopic choices buy 38 by the same strict argument as before. The set

    G_C=M+{05,12,24,38,59}

is actually plane (all pair crossing signs checked) and satisfies all actual navigation rows. For any feasible plane graph the preceding necessary rows force at least this total cost, with strict inequality if 28 replaces 24, if 34+89 replaces 38, or if additional edges are bought. Thus this is the unique plane length optimum for sufficiently small ε>0. No inference from pairwise independent choices substitutes for checking simultaneous planarity.

## 5. Sharp-order lower three

Cancel the common mandatory costs and the common microscopic edge 38 from U,C and T where present:

    U−W(T) = |15|+|29|+|49|−|25| → 2+2+0−2=2;
    C−W(T) = |05|+|12|+|24|+|59|−|25| → 8−2=6.

Hence the actual ratio tends to 3. The second cycle is microscopic in length but lies in the same actual theta block, sharing a whole path with the macroscopic cycle. This confirms that even in a genuine vertex-biconnected two-cycle block the factor cannot drop below three. No example above three is claimed from the exploratory numerical search, and the sharp upper for theta or general multicycle blocks remains open.

The denominator here is the complete MST length W(T) from the recent A3 sequence, not just the forced-nearest W0. The graph is ordinary strict per-target site navigation, independent of any other line.

## 6. Exact reproducible controls

The verifier represents all coordinate differences and squared distances as polynomials in ε with exact rational Q(√3) coefficients. Sign of a nonzero polynomial for sufficiently small positive ε is the sign of its lowest nonzero coefficient, and the sign of mixed radical coefficient a+b√3 is checked by exact rational a² versus 3b². It verifies all signs, distances, rows, mandatory and complete tree, optional-edge crossing restrictions, plane candidate and the exact theta paths. It also creates large integer coordinate approximations at several ε=1/K scales by using floor(K²√3)/K² for √3 and multiplying coordinates by K². In each actual integer stock it checks all ranks/orientations against the eventual signs and independently enumerates all hitting-set branches for the actual free and plane row systems, comparing candidate lengths by outward rational integer-square-root intervals. Thus finite actual controls are independent of the symbolic eventual argument.
