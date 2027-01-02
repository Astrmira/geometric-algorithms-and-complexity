# Full real one-hole strong occupancy for p=2: the bottom fence contradiction

This proves a stronger geometric statement than the earlier entire sole-boundary count/raw Hall closure, in the actual small-rank ordinary ETV case p=2. It does not claim the analogous result for p≥3 or arbitrary multiple holes.

## Theorem

Let a finite planar GP x-ordered stock have exact maximum cup and cap lengths p=2,q≥2 in edges, and no convex polygon on q+2 vertices. Encode each outgoing rank type by (a,b), the heights of its second and first columns. Suppose the unique full-height-only column z=(0,q) is actual, and the row boundary is complete except one type A=(a,b), 1≤a≤b<q.

Then at most ONE interior middle type is doubled (both inner E_t=(0,t) and outer W_t=(t+1,q) actual). Thus d≤1, with no placement, rank-saturation, endpoint-uniqueness or missing-middle assumption.

The proof uses the exact endpoint-rank decline and same-cut/interior exchange lemmas, restated at the required points. Its new ingredient is the bottom fence, where a forced cap prefix ends on a width-two, second-column-height-one row and the final edge cannot coexist with an earlier inner label.

## 1. Rank rules and endpoint decline

For i<j, the exact first-edge cup/cap ranks (U,C) belong to D_i minus D_j. Proper inclusion of ideals therefore forces x-order (larger earlier). Consecutive nondecreasing U forces a cap turn, and consecutive nondecreasing C forces cup. With p=2, any edge of rank U=1 has every subsequent turn cap, and any edge of rank U=2 has every preceding turn cap. These follow immediately because a cup turn would require strict drop in U, with only ranks 1,2 available.

All q-cap starters lie strictly before all q-cap enders. If an end X preceded a start Y, their connecting edge with U=1 could prepend to the maximal cap starting Y, or with U=2 could append to the maximal cap ending X, contradicting q. If a point X were both end and start, take its predecessor a in the incoming q-cap and successor b in the outgoing one. When U(a,b)=1, prepend a to the outgoing chain with X removed; this is a q-cap from a to its final point c. Either a,X,c is a two-edge cup and gives forbidden convex q+2, or it extends the original incoming maximal cap. With U(a,b)=2 use the incoming chain with X removed and append b instead, symmetric argument. This is the cap-transposed Balko–Valtr shared-endpoint lemma (also Baek, arXiv:2206.04260, Lemma 5.1).

Given the actual z=(0,q), any later G satisfies U(z,G)=1 and C(z,G)=b_G+1, where b_G is its own outgoing cap height. Indeed all turns after z→G are cap, so any max cap starting G can be prepended exactly. For W_t actual, inclusion places W_t before z, and the rank difference of W_t−z is col2 rows≤t+1, giving U(W_t,z)=2 and C(W_t,z)≤t+1. Any endpoint G of a q-cap from W_t follows z by strict separation. If b_G≥t, then C(W_t,z)≤t+1≤C(z,G) forces a two-edge cup W_t,z,G, contrary to the maximal cap with its same endpoints. Therefore every q-cap endpoint of W_t has b_G≤t−1. In particular W_0 is impossible with z.

We recall also a general same-point consequence of maximality: a maximal q-cap endpoint cannot start a maximal p-cup. Compare the last edge of the cap with the first edge of that cup; either the turn extends the cap by one or prepends to the cup by one. Here p=2, so every q-cap endpoint has outgoing cup width≤1.

## 2. Self-contained reduction to the unique bottom case

A row hole A=(a,b) can obstruct exactly the canonical row spines of E_b and E_(a−1). Indeed the spine at cut i of E_t has type (i,t) if i≤t, (t+1,t+1) if i=t+1, and (t+1,i) if i>t+1. Reading from outer W_t to inner E_t gives q edges; vertical height-decreasing steps have U=1, horizontal col2-height-decreasing steps U=2, and the single diagonal step has U=1 or 2 between those ranges. Thus if all intermediate row types are actual the spine is a cap. Its two-edge column cup goes via z: W_t→z has C≤t+1 and z→E_t has C=t+1. No convex q+2 therefore forces every double to support the missing A, proving the assertion.

If a=1, E0 cannot be doubled by W0 absence. From now assume a≥2 and suppose both possible doubles are actual. Put
s=a−1, t=b,
F=E_s, T=W_s=(a,q), E=E_t, Z=W_t=(b+1,q).
For clarity R_(r,h) denotes the actual row-boundary type (r,h). When a displayed height equals q and has positive col2 width, that vertex is the corresponding outer type rather than a row label; when the col2 height is zero, it is an inner/column type.

Define B=R_(a,b+1) (equal to T if b=q−1) and C=R_(a−1,b). Both are actual. B strictly contains C, so B→C exists and its rank is in one of exactly two cells: U=1,C=b+1 (remove the extra bottom col1 cell), or U=2,C=a (remove the extra col2 cell).

**LOW case.** If U=1, build a cap from T to F as follows. Descend height at fixed col2 height a from T to B, in q−b−1 edges, all U=1. Take B→C, U=1. Descend height at fixed col2 height a−1 from C to R_(a−1,a−1), in b−(a−1) edges, all U=1. Then decrease col2 height along height a−1 from there to F, in a−1 edges, all U=2. The entire path avoids A and every intermediate label is actual. Its length is
(q−b−1)+1+(b−a+1)+(a−1)=q.
It shares endpoints with the column two-cup T,z,F, contradiction. This eliminates LOW for every b≤q−1 and all a≥2, including a=b.

**HIGH case when b≤q−2.** Here U(B,C)=2. Descend height at fixed col2 height b+1 from Z to R_(b+1,b+1), in q−b−1 edges, all U=1. Decrease col2 height at fixed height b+1 down to B=R_(a,b+1), in b+1−a edges, all U=2. Cross B→C (U=2), then decrease col2 height along height b to E in a−1 edges, all U=2. Again every intermediate is actual because b+1<q, and all avoid A. The total is q−b−1+b+1−a+1+a−1=q. The column cup Z,z,E gives the forbidden polygon. If a=b=q−1 instead, the analogous path uses the single edge Z→T (both outer, col2 height difference one, U=2), then B=T→C (U=2), then the horizontal a−1= q−2 edges to E. This also gives q and is impossible.

Thus the only case left is A=(a,q−1), 2≤a≤q−2, with U(T,C)=2, C=a. Set P_(q−1)=R_(a+1,q−1). We also establish the needed crossed order directly. If P_(q−1) preceded T, then P_(q−1)→T would have U=2 (difference only the extra col2 row a+1, despite T having full height). Follow the top row cap from Z down along R_(q−1,q−1), R_(q−2,q−1), ..., R_(a+1,q−1)=P_(q−1), all steps U=2 except possibly the first from Z where either U is safe. Insert the two edges P_(q−1)→T→C (both U=2) instead of the missing A, then continue the top row horizontally to E. This is exactly q edges with all cap turns, and the column cup contradicts it. Hence T precedes P_(q−1).

For q=2 or q=3 there is no a in [2,q−2], already completing those small cases. The bottom proof below requires only the order T<P_(q−1) just proved and the sole-row-hole inventory; it does not require an additional assumed order between lower row labels or any intermediate inner/outer occupancy.

## 3. Bottom fence: force a maximal-cap endpoint below F

Let P_b=R_(a+1,b) for a+1≤b≤q−1. All are actual (none is A). The actual edge T→P_(q−1) has rank U=1,C=q: their difference is solely the leftmost-column cell in the last row (T is earlier by the residual order). Each edge P_b→P_(b−1) for b>a+1 has rank U=1,C=b, because it removes only the bottom col1 cell while keeping col2 height a+1 fixed.

Consequently there is an actual cap from T down P_(q−1),...,P_(a+1) of length q−a−1 edges, every U=1.

Let Q=R_(a,a), an actual row type. P_(a+1) properly contains Q, and the edge from P_(a+1) to Q removes only row a+1 (both columns), hence C=a+1 and U is 1 or 2.

If this edge had U=1, we could append it and the following canonical a-edge cap from Q to F:
Q=R_(a,a) → R_(a−1,a−1) → R_(a−2,a−1) → ... → R_(1,a−1) → F.
The first edge removes the entire last row (U=1 or 2); all subsequent edges remove col2 cells and have U=2. All intermediates are actual lower rows, never the top hole A. Thus the cap joins are valid, and the total from T to F is (q−a−1)+1+a=q. But T=W_(a−1), and F has height a−1; this violates the endpoint decline (every q-cap endpoint from T must have height≤a−2).

Therefore the edge P_(a+1)→Q has U=2,C=a+1. Append that edge instead, then the horizontal cap
Q=R_(a,a) → R_(a−1,a) → ... → R_(1,a)=R.
There are a−1 horizontal edges, all U=2. All labels are actual: a<q−1, so none is the sole hole. The resulting cap from T to R has exactly q−1 edges, and its last edge has U=2 (a≥2).

The actual rank ideal of R=(1,a) contains cell (2,1) and no higher col2 cell. Thus there exists an outgoing edge R→G of exact rank **U=2,C=1**. Append it to the preceding cap: U=2 followed by U=2 forces cap, producing a genuine q-edge cap from T to G.

By endpoint decline b_G≤a−2. Since G is a q-cap endpoint, it cannot start a 2-cup, so its width is at most 1. Since U(R,G)=2, G must have at least one later point H (a 2-cup beginning R→G requires a second edge), so its outgoing height is positive. Consequently G is an actual inner E_s=(0,s) with 1≤s≤a−2. In particular if a=2 this is already impossible.

## 4. Exact final contradiction, all a≥3

The three actual points R,F,G are strictly ordered R<F<G: R=(1,a) contains F=(0,a−1), and F strictly contains G=(0,s) since s≤a−2.

The edge R→F cannot have U=2. Such an edge would append to our q−1 cap prefix ending R with last U=2, giving a q-cap from T=W_(a−1) to F of height a−1, again contrary to endpoint decline. Thus U(R,F)=1. This forces every subsequent turn after R→F to be cap, in particular R,F,G.

Let m(X,Y) denote the actual chord slope. The strict cap R,F,G implies
m(F,G) < m(R,G)
because m(R,G) is the strictly intermediate convex combination of the two consecutive chord slopes (positive x-interval lengths).

On the other hand R→G has exact C=1. Hence for EVERY later point H the triple R,G,H must be cup: a cap turn would give a cap of two edges beginning R→G, contradicting C=1. Such an H exists as noted above. Therefore
m(G,H) > m(R,G) > m(F,G).
This makes F,G,H a strict two-edge cup, impossible because F has width1 (maximum outgoing cup rank one).

This contradiction covers all a≥3, arbitrary q, arbitrary missing inner/outer types, and completes the full theorem. No argument that missing intermediate labels are automatically present is used.

The slope observation is also an independent general-rank transfer: whenever i<j<k, C(i,k)=1, and i,j,k is cap, every later edge k→h is a cup extension of j→k as well. Thus C(j,k)=1 and U(j,k)=U(i,k)=1+maximum outgoing cup rank of k. The p=2 proof uses precisely this at the final fence.

## 5. Exact finite corroboration

An independent finite rank CSP (separate verifier) exhausts all inclusion-linear orders of the last possible bottom-hole rank inventories for q=4 and the earlier stronger crossed-order residual for q=5 (including C_E before C_F from the archived exchange lemma). It allows every possible necessary rank/signotope domain, so rejection is stronger than merely failure to find straight-line coordinates. q4 was rejected even without using the new fence; q5 root propagation leaves only the analytically predicted inventory with E1 actual, E3 missing, at a=3. Adding the intermediate fence edge constraints (not the final slope contradiction) rejects every residual order at root propagation. In the deliberately root-only search, the field `timeout` means a candidate survived one propagation node and was not explored further, rather than a wall-clock failure. There are 132 such candidates in the one predicted inventory; all 534 orders of that inventory fail after the additional fence constraints.

The solver uses the necessary pair domains D_i minus D_j. For p=2 the possibilities satisfy U=1⇒C=b_j+1, and U=2⇒a_j+1≤C≤b_j+1 (any outgoing U2 cap from j can be prepended by an arbitrary incoming edge). Each triple allows cup only with strictly decreasing U, cap only with strictly decreasing C, and arc consistency enforces those restrictions. Every source's two maximal column heights must be attained by some outgoing edge; each edge of claimed rank greater than one must have a distinct attaining continuation for each such cup/cap rank. The four triple signs of an x-ordered quadruple can change at most once (from the ordering of the three adjacent chord slopes). Finally forced cup and cap paths at common endpoints, and forced maximal-cap endpoint/start nonseparation, reject impossible domains. These are all necessary for real geometry. At a completely fixed sign assignment the exact ranks are recomputed. The analytic proof does not rely on this finite relaxation. These computations are corroboration only: the preceding proof is full and arbitrary-q.

The small-rank result does not settle d≤h for arbitrary multiple row holes, where the vertical P-chain itself can encounter another missing row. It is stronger than the previously proved sole-boundary count (which allowed d=2 compensated by a missing middle).
