# Equal staircase dual-bank cap obstruction (all lengths, all p,q)

## Statement and exact scope

Work with a finite general-position real planar point set, ordered by strictly increasing x. A cup/cap is a chain of strictly increasing/decreasing consecutive slopes, and its length here counts edges. Every outgoing edge has ranks (U,C): longest cup/cap starting with that edge. Suppose U<=p and C<=q throughout. A point's outgoing Young ideal O is the union of the integer rectangles [1,U]×[1,C] of its outgoing edges, written as q nonincreasing row widths. These ideal labels are injective. Write a middle ideal D=(d_1,...,d_q) with d_q=0 and d_1<=p-1. Let W(D)=(p,d_1+1,...,d_{q-1}+1), and for 0<=j<=q let A_j(D) be the first j widths of W(D) followed by the last q-j widths of D. Thus A_0=D, A_q=W. The row-canonical path descends from A_q to A_0. For its consecutive pair A_j→A_{j-1}, the ideal difference is confined to row j, and the true first-edge U lies in [d_j+1,d_{j-1}+1], with upper bound p for j=1. In particular the sequence is a cap if the requisite actual points exist. By transposition the column-canonical path from W(D) to D is a p-edge cup if its requisite actual points exist. A full column bank (all width<=p-1, height=q ideals actual) guarantees this cup for every actual double D,W(D).

Fix integers p,q>=2, an active consecutive coordinate window [a,b]⊆[1,q-1], r=b-a+1>=1. Let D_0,...,D_r be valid middle ideals, identical outside the window. Starting from D_0, D_i changes just coordinate j=a+i-1 from l_j to h_j, with h_j>l_j. Assume the exact equal staircase conditions

    h_{j+1}=l_j+1   (a<=j<b).

Set u=b+1=a+r, ℓ=a-1 and B_i=A_u(D_i), F_i=A_ℓ(D_i). Require all these 2(r+1) labels to be actual points of the same stock. For each extreme i=0,r require the actual row-canonical labels A_j(D_i) for j outside the open window (ℓ,u), including both D_i and W(D_i). Finally require a p-edge cup W(D_i)→D_i for both extremes (sufficient: full column bank). No occupancy assumption on other sites, intermediate canonical paths, or missing-middle labels is needed.

**Theorem.** Under these hypotheses there is a q-edge cap between W(D_i) and D_i for at least one extreme i=0 or r. Consequently the stock contains a convex (p+q)-gon. In a no-convex-(p+q) stock the entire equal staircase is impossible when the indicated boundary labels and cups are actual.

This is arbitrary-r, not a fixed 3-hole enumeration. The earlier three-adjacent ascending equal-connector residual is its r=3 case, whenever the outer canonical labels are actually available (e.g. the corresponding minimal three-hole same-cut incidence path has no other canonical vacancy on either extreme). It also applies to longer consecutive ascending all-equal paths with these exact availability conditions. It does not assert that all mixed-sign, repeated-cut, or arbitrary multi-hole incidence components reduce to such a staircase; a missing boundary label must not be silently inserted. The changes are in increasing coordinate index and increase the corresponding widths; simply reversing the list preserves the same chain, but no unproved rank-reflection symmetry for general decreasing or mixed changes is invoked.

## Proof

**Rank separation (used at actual labels only).** On an edge i→j the cell (U_ij,C_ij) lies in O_i but not O_j: otherwise a continuation from j whose two ranks are at least those on i→j has either increasing or decreasing first turn, contradicting the corresponding maximal rank. Thus for any two actual distinct strictly nested ideals X⊃Y, the X label precedes Y in x-order, and its edge rank cell belongs to X\Y. On successive edges of an actual cup, U strictly decreases (each step can extend a maximal continuation by one). On a cap C strictly decreases. Therefore for two consecutive actual edges whose possible U intervals are weakly nondecreasing, a cup turn is impossible and, by general position, the turn is a strict cap. This is the only turn rule needed below.

Write d_j for the common width outside [a,b]. Thus d_q=0. For a=1 use p as the formal preceding width+1, not as an actual extra coordinate. Because the D_i remain valid, h_a<=d_{a-1} if a>1, otherwise h_a<=p-1; and l_b>=d_{b+1}.

For B_i=A_u(D_i), D_i's changed coordinate j=a+i-1 occurs as its width+1 in row j+1, and all other entries of B_i and B_{i-1} agree. Hence the actual edge B_i→B_{i-1} has rank row j+1 and U in

    [l_j+2,h_j+1].

For F_i=A_ℓ(D_i), the changed coordinate occurs unshifted in row j; thus F_i→F_{i-1} has rank row j and U in

    [l_j+1,h_j].

Both sequences B_r,...,B_0 and F_r,...,F_0 are strict inclusion descents. In each sequence the changing coordinate j decreases by one. By h_j=l_{j-1}+1 for j>a, the upper endpoint of the U interval of each preceding edge equals the lower endpoint of the next. Both actual sequences are therefore strict r-edge caps (a single edge when r=1).

**One connecting edge.** Compare B_0 to F_r row by row. Before row a and after row u they coincide. For a<j<u, B_0's row j is l_{j-1}+1=h_j=F_r's row j. At row a B_0 has width d_{a-1}+1 (p if a=1), F_r has width h_a. At row u B_0 has width l_b+1, F_r has d_u. Both differences are strictly positive. Thus B_0⊃F_r, and the connecting edge's actual rank is in exactly one of two disjoint strips:

* high row a, U in [h_a+1,d_{a-1}+1], upper bound p at a=1;
* low row u, U in [d_u+1,l_b+1], lower bound 1 at u=q.

If high, join B_r,...,B_0,F_r. The last upper-bank edge has U<=h_a+1, so this is a strict cap of r+1 edges from B_r to F_r. If low, join B_0,F_r,F_{r-1},...,F_0. Its initial connecting U<=l_b+1, so this too is a strict cap, from B_0 to F_0. Notice every edge is an actual edge between the same stock's points; the rank cell cannot choose a third strip. B_i cannot equal any F_j, because row a of every B_i exceeds row a of every F_j. Hence no repeated labels occur.

**Splice at the two physical boundaries.** In the high case splice the new path into the canonical row path for D_r; in the low case into that for D_0. Retain the prefix A_q,...,A_u and suffix A_ℓ,...,A_0 of the chosen extreme. These are actual by hypothesis. If u<q the last retained prefix edge has U<=d_u+1. In the high case the first upper-bank edge has U>=l_b+2>=d_u+2; in the low case the connecting edge has U>=d_u+1. Thus the prefix join is a strict cap. If ℓ>0 the first retained suffix edge has U>=d_ℓ+1=d_{a-1}+1. In the high case the connecting edge has U<=d_{a-1}+1; in the low case the last lower-bank edge has U<=h_a<=d_{a-1}. Thus the suffix join is also a strict cap. At u=q or ℓ=0 the corresponding join is absent; no hypothetical edge or label is used. Inclusion order makes every retained prefix point strictly earlier than the window and every suffix point strictly later, so no repetition occurs.

The resulting cap has (q-u)+(r+1)+ℓ=q edges, with endpoints W(D_i),D_i. The hypothesized p-edge cup between the same endpoints and this q-edge cap lie on opposite sides of their common chord and have disjoint internal vertices. Together they give p+q points in strict convex position. This proves the theorem.

## Exact independent controls

The symbolic checker enumerates all middle D_0, all possible starting coordinates a, lengths r and first raised width h_a in grids 2<=p,q<=8; the rest of the raised widths are set by the exact equality equations. It verifies both possible complete cap paths, inclusion, actual-rank-strip possibilities and nondecreasing U intervals at every join, including the two grid boundaries. This is finite corroboration of the general algebra, not its basis.

The physical controls use genuine integral full Pascal stocks generated by recursive separated slopes, in several deterministic low/high mixed modes, with every ideal in a p×q bank present. They recompute all true ranks and orientation signs with BigInt, identify the actual connecting strip rather than choosing it, check the resulting cap and the transposed canonical cup, and count the p+q distinct convex labels. Such a full Pascal stock deliberately has the forbidden convex polygon; it is a real control of the implication, NOT a no-convex stock satisfying its contradictory premises. The recursive stock generator is reused from the earlier full arbitrary-hole same-cut star replay; the staircase proof and branch/turn checks here are independent.

Run `node verify.js` and compare stdout against `results.json`. It is deterministic; no external library, solver, or floating-point geometric predicate is used.
