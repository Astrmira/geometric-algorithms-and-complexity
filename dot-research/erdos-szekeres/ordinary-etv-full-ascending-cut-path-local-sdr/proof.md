# Complete ascending path local vacancy SDR: arbitrary increasing cuts and all overlaps

## Exact scope and theorem

In the ordinary full-column ETV rank model let p,q>=2, the actual planar stock be in general position with no cup of p+1 edges, no cap of q+1 edges, and no convex (p+q)-gon. Ranks count edges. Each point carries its outgoing q-row Young ideal, all distinct. For a middle ideal D of width<=p-1,height<=q-1 write W(D)=(p,d_1+1,...,d_{q-1}+1), and A_j(D)=first j rows of W(D), last q-j rows of D, including A_q=W,A_0=D. A double has both D,W(D) actual. The complete column bank guarantees the actual p-cup from W(D) to D, so a q-cap between them is forbidden.

The local vacancy graph has doubles on the left and missing row labels and missing middle types on the right. A double is adjacent to its canonical row holes; to missing middle G lying between it and another double sharing a hole; and to any missing middle G differing from its inner ideal in exactly two coordinates at which it has canonical holes. A missing middle is one with neither its inner nor outer label actual.

Let D_0,...,D_r be r+1 actual doubles, r>=1, with distinct cuts

    1 <= j_1 < ... < j_r <= q-1.

D_i is obtained from D_{i-1} by increasing just coordinate j_i from its original width l_{j_i} to h_{j_i}>l_{j_i}. All other coordinates are fixed along the path unless later raised. The r row holes H_i=A_{j_i}(D_{i-1})=A_{j_i}(D_i) are distinct and are exactly the canonical row holes supported by this family: D_i has just incident holes H_i,H_{i+1} when these exist, and no additional canonical holes (including outside the path). The actual stock may have other row holes, but impose the following explicit no-outside obstruction condition for the two-coordinate chains below: no strict intermediate of such a chain supports any outside row hole. This is automatic if the r path holes are all the row holes of the stock. Without it we do not infer external boundary availability from membership in the path.

**Theorem.** These r+1 doubles have an SDR in the stated local vacancy graph. More strongly, for every adjacent pair of changes at cuts j<k such that either k>=j+2, or k=j+1 and h_k<l_j+1, there is a genuine missing-middle neighbor of the intervening central double. The resources obtained for different such gaps are necessarily distinct. At least one such gap is required for any actual path satisfying the canonical incidence conditions. In the complementary no-gap regime (all cuts consecutive and all h_{j+1}>=l_j+1), no such physical path exists, independently of missing-middle resources or exterior holes unrelated to its canonical labels.

This removes the earlier non-overlap restriction and allows arbitrary overlaps, interspersed equality blocks, and nonconsecutive increasing cuts. It proves the SDR for the family itself; if multiple independent components share a resource, no global matching is automatically asserted. In particular a minimal Hall-deficient family having this increasing-cut/increasing-width path incidence and no outside chain obstruction is impossible. It does NOT cover decreasing/mixed width changes, arbitrary orders of cuts, repeated cuts, or general incidence trees. The physical hypotheses on actual row-boundary labels are retained throughout.

## 1. Rank and hybrid facts

We use only these standard facts from the preceding packets. On an actual edge X→Y its first-edge rank cell (U,C) is in X\Y, so strictly nested ideal labels are in their actual order. Consecutive U intervals weakly nondecreasing along actual edges force a strict cap (a cup requires U strict decrease). A canonical edge A_j(D)→A_{j-1}(D) has U in [d_j+1,W(D)_j].

If A_j(X)=A_k(Y) with j=k, X,Y agree off that coordinate; if j<k then X>Y with strict differences exactly on [j,k]. Indeed equality of the mixed rows gives X_s=Y_{s-1}+1 for s=j+1,...,k, and monotonicity yields X_i>Y_i also at i=j and all through k; outside the interval the coordinates agree. Hence ideals sharing a row hole are totally ordered, and distinct-cut sharing requires strict difference at the participating cut itself.

For F=E plus one cell in row v, the actual hybrid row path consisting of E's canonical prefix through A_v(E) followed by F's suffix starting at A_{v-1}(F), whenever all these labels are actual, is a q-cap from W(E) to F. The joining U strip is [E_v+2,W(E)_v]; F's validity ensures nonempty, and the two adjacent canonical U ranges fit. Transposition supplies the true p-cup between these same endpoints via the complete column bank. Thus such a hybrid with both endpoints actual is forbidden. This does not require that the underlying E or F individually be a double.

## 2. Vacancy gaps: distinct genuine middle resources

Let j=j_i<k=j_{i+1}, E=D_{i-1}, D=D_i, F=D_{i+1}. Under either vacancy-gap condition in the theorem form the explicit unit-cell chain E=G_0,...,G_s=F by first raising row k (all the way), then raising row j. If k>=j+2 the changed coordinates have independent unchanged neighbors, so validity follows from E,F. If k=j+1 and h_k<l_j+1, then h_k<=l_j, and raising row k first preserves monotonicity; the remaining raising of row j is valid as before. Every strict intermediate G has G_j<h_j and G_k>l_k, hence is incomparable to D, and differs from D in exactly those two coordinates.

No strict G supports either of D's incident holes (incomparability). For any other path cut c, pick the endpoint of that path edge whose c-coordinate is G_c (high endpoint if earlier than j, low endpoint if later than k). Distinct-cut sharing would require a strict difference in coordinate c, impossible. Same-cut sharing would require agreement off c; instead the earlier endpoint still has row k=l_k<G_k, or the later endpoint already has row j=h_j>G_j. So no path hole is supported. The explicit no-outside chain condition ensures no other hole is supported either. Thus every strict G has its entire canonical intermediate row path actual.

If none of these G is a genuine missing middle, each has exactly one actual preimage (neither absent both nor both present: a double with no hole is impossible). For the first strict G, E→G adds a cell in row k, and E's prefix through A_k(E) avoids E's incident holes at j and its preceding cut (both <k); G's suffix is complete. The one-cell hybrid forces G outer-only. For the last strict G, G→F adds a cell in row j, and F's suffix below j avoids F's incident holes at k and its following cut; G's prefix is complete. The hybrid forces G inner-only. Consecutive strict intermediates likewise cannot pass from outer-only to inner-only, since both their intermediate spines are complete. Thus at least one strict G is truly missing (also if the first and last strict intermediate coincide). It is adjacent to central D in the local vacancy graph by the two-coordinate/two-hole rule, not merely an arbitrary unused type. No fictitious preimage is used.

For vacancy gaps at different adjacent cut pairs, their strict intermediate sets are disjoint: if the earlier pair's first cut is j, each of its G keeps coordinate j strictly below h_j, while every strict G at a later gap already has coordinate j=h_j (it changes neither that coordinate nor an earlier one). This proves the distinct resource assertion. If there is a vacancy gap at central index i with resource G, match D_i to G, D_k for k<i to H_{k+1}, D_k for k>i to H_k. This exactly uses all r distinct holes once plus G; all are genuine graph incidences. Thus one vacancy gap is enough to prove the desired family SDR.

It remains to show the complementary regime impossible.

## 3. Equal-block banks with missing endpoint tolerance

Assume no vacancy gap. Then cuts are consecutive; write their full window [a,b], r=b-a+1, and every adjacent h_{j+1}>=l_j+1. Partition this cut sequence into maximal equality blocks, where inside a block h_{j+1}=l_j+1 and between consecutive blocks the overlap is strict h_{j+1}>l_j+1.

For a block [j,k] of t=k-j+1 cuts, denote its t+1 successive doubles by E_0,...,E_t (a subpath of the D's). Define

    B_i=A_{k+1}(E_i),   F_i=A_{j-1}(E_i)    (0<=i<=t).

Important actual availability: all B_i for i<t and all F_i for i>0 are occupied. This follows from the incidence condition: their cuts are outside the corresponding double's incident holes. The two extremes B_t and F_0 may be absent only because of their next/previous outside path hole, respectively. At the full path's last block B_t is necessarily actual; at its first block F_0 necessarily actual. At grid edges k+1=q or j-1=0 the boundary point is the actual W or D. In particular B_0,F_t are always actual and distinct.

The arbitrary-length equal-staircase algebra (companion proof) shows B_t,...,B_0, if all included labels actual, is inclusion-descending with consecutive U intervals [l_m+2,h_m+1] for m=k,...,j. Similarly F_t,...,F_0 has consecutive intervals [l_m+1,h_m]. Both bank sequences and every retained subpath are caps, because of the adjacent equalities. The two actual connector endpoints B_0,F_t have strict inclusion B_0⊃F_t and differ only in row j and row k+1. Indeed every intermediate width is l_{m-1}+1=h_m. Let d denote their common fixed widths immediately outside the block. The connector's true rank is either

    HIGH: row j, U in [h_j+1,d_{j-1}+1] (upper p at j=1),
    LOW: row k+1, U in [d_{k+1}+1,l_k+1] (lower 1 at k+1=q).

The high and low strips are both nonempty and exhaustive by validity of the shapes. Assign the block direction H or L by this true single edge; no choices of proxy rank are made.

If H, the available truncated path B_{t-1},...,B_0,F_t is a cap of t edges. If the omitted B_t is actual we can also prepend it. If L, the available path B_0,F_t,...,F_1 is a cap of t edges. If F_0 is actual we can append it. This follows by the same endpoint interval joins as the companion equal staircase theorem.

For the first block direction L would give a full block-window cap from B_0 to F_0 at E_0=D_0. Its retained canonical outside prefix/suffix are actual (only that endpoint's incident hole is inside the block), and the low connector joins the prefix with U>=d_{k+1}+1 while the last bank U<=h_j fits the suffix's U lower bound d_{j-1}+1, when those outside edges exist. This gives a full q-cap, forbidden. The last block similarly cannot be H (use actual B_t and F_t and the high-connector splice at E_t=D_r). Thus the true sequence of block directions starts H and ends L. If only one block exists this is already impossible. Otherwise there is a pair of adjacent blocks whose directions are H followed by L as the cuts increase.

Singleton blocks deserve explicit mention. For [j,j], the connector is exactly R_j=A_{j+1}(E_0)→L_j=A_{j-1}(E_1). These are real despite adjacent path holes. LOW repairs the low endpoint if its other outside label is available; HIGH repairs the high endpoint. In particular the first true connector must be HIGH and last LOW when all blocks are singleton. The next section covers their three-edge collision as the t=s=1 case.

## 4. Strict-overlap collision of blocks: one actual global q-cap

Take adjacent blocks B=[j,k] with direction H and C=[k+1,ell] with direction L, lengths t=k-j+1 and s=ell-k, sharing the central double D (last of B, first of C). They are separated by strict overlap h_{k+1}>l_k+1.

Use the L block's **actual truncated** cap

    B_0^C → F_s^C → ... → F_1^C

of s edges, ending at F_1^C=A_k(D_next), where D_next is obtained from D by raising row k+1. Its last U<=l_{k+1}+1: for s>=2 this is the upper bound h_{k+2}=l_{k+1}+1 on the last lower-bank edge; for s=1 it is directly the LOW connector upper bound.

Use the H block's actual truncated cap

    B_{t-1}^B → ... → B_0^B → F_t^B

of t edges, starting at B_{t-1}^B=A_{k+1}(D_prev), where D_prev is D before the raise of row k. Its first U>=h_k+1: for t>=2 the upper-bank lower bound l_{k-1}+2=h_k+1; for t=1 the HIGH connector lower bound.

Compare the end of the first cap with the start of the second. A_k(D_next) and A_{k+1}(D_prev) agree everywhere except row k+1, with widths respectively h_{k+1} and l_k+1. Both are actual by the path incidence condition. Therefore strict overlap gives a real intervening edge in that order, with rank cell solely in row k+1 and

    U in [l_k+2,h_{k+1}].

Since base widths l_k>=l_{k+1}, the previous edge U<=l_{k+1}+1 is below its lower bound. Since the high widths h_k>=h_{k+1} (the actual D_next is a valid Ferrers ideal), its upper bound is below the next edge's U>=h_k+1. Thus both joins are strict cap turns. Concatenate the two truncated paths and this intervening edge; it has s+1+t edges. Its endpoints are exactly A_{ell+1}(D) and A_{j-1}(D). This is the entire canonical window covering both blocks. No unavailable B_t^B or F_0^C, namely the central D's adjacent holes, is inserted.

The canonical prefix above A_{ell+1}(D) and suffix below A_{j-1}(D) are actual, since D has only the two incident holes k,k+1, both inside the window. If the prefix exists its last U<=d_{ell+1}+1, while the first LOW connector U>=d_{ell+1}+1. If the suffix exists its first U>=d_{j-1}+1, while the final HIGH connector U<=d_{j-1}+1. At ell+1=q or j-1=0 the respective splice is absent. Every edge along this entire path follows strict ideal containment, so no repeated point or reversed x-index is possible. Its number of edges is

    (q-ell-1) + (s+1+t) + (j-1) = q,

because s+t=ell-j+1. This is a forbidden q-cap W(D)→D, since the full column bank supplies the actual p-cup between them. Contradiction.

This closes the no-gap regime for arbitrary interspersed strict overlaps and equalities. In the all-strict-overlap case the block directions are the individual actual hole-connector directions, so the proof is the direct adjacent H/L collision repair; in the all-equal case it reduces to the dual-bank leaf contradiction. No arbitrary choice of missing rank cells or inferred block endpoint occupancy is made. Together with Section 2 this proves the full increasing-cut/increasing-width path theorem.

## Reproducible controls

The checker enumerates 25 grids p,q=2..6, arbitrary strictly increasing cut subsequences, all valid raised widths, and every path length that fits. It checks the exact canonical hole incidence; every vacancy gap's explicit mixed chain, its no-path-hole support and pairwise disjointness from other gap chains; all hybrid strip inequalities and explicit matching choices. In no-gap cases it checks the two potential leaf cap paths and **every** adjacent equality-block H/L collision path, retaining only its designated true connector strips; all other edge-cell differences are checked as entire rank sets. It verifies the full q-edge count, no marked path hole on the proposed paths, exact endpoints, containment order, and all nondecreasing U bounds.

Independent physical controls use genuine integral full Pascal stocks in p=2..4,q=2..5 with deterministic mixed separated-slope construction. They compute true first-edge ranks and determinant signs by BigInt, use the actual rank to decide each block's direction, and select the forced leaf branch or actual adjacent H/L collision. Every selected q-cap and corresponding p-cup is checked, with exactly p+q distinct convex labels. These complete stocks deliberately allow the forbidden polygon: marking row holes in a control does not assert a deleted physical stock with preserved ranks. The theorem above is the real-stock implication under the exact occupancy and geometry hypotheses.

Run `node verify.js`; compare stdout to `results.json`. All finite controls are exact and deterministic.
