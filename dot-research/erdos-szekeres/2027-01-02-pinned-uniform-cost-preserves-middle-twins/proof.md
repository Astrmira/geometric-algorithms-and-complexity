# Exact positive-integer cost uniformization of the pinned path dual, preserving anchors and middle twin classes

Status: PROVED. This strengthens the earlier unpinned dual-uniform clone packet by keeping both anchors exact, preserving all pinned optima (including the empty path) and the one-sided middle order up to explicit antichain twin replication. It is a reduction, not a proof of the remaining weighted/ordinary ES conjecture.

## 1. Statement

Let P be any finite actual GP point stock with two extreme anchors a,b, all other points having strictly intermediate and distinct x coordinates. By affine normalization may assume a=(0,0), b=(1,0) without changing chain orientation. Points may lie on either side of ab (GP excludes an interior point on ab). Give each interior point i a positive integer fee t_i, and let T=max_i t_i (if no interior labels, retain the stock unchanged with any chosen T>=1). Denote U_ij,C_ij the maximum numbers of increasing-slope cup/decreasing-slope cap edges between actual x-ordered endpoints, H=U+C. Define S_P(J)=sum over consecutive edges in (a,J,b) of (H_ij-1), minus one, and G_P(t)=max_J[S_P(J)-sum_{i in J}t_i], including empty J with S=H_ab-2.

There exists an actual GP replacement stock P' with THE SAME anchors a,b, with each interior point i replaced by a block B_i of exactly 2^(T-t_i) labels, all interior fees uniformly T, such that
   G_{P'}(T,...,T)=G_P(t),
   U'_{ab}=U_ab, C'_{ab}=C_ab,
   N'=sum_i 2^(T-t_i).
The signs of all blocks relative to ab equal the old point signs. For one-sided above-ab stocks the precise middle poset of P' is obtained from the old middle poset by replacing every vertex i by an antichain of that multiplicity (strict comparisons between distinct blocks are complete or empty exactly according to the corresponding old comparison). This is a true geometric clone stock, not an abstract duplication.

Consequently the pinned equal-weight inequality sum_i 2^(-t_i)<=G_P(t) for positive integer fees and any prescribed feasible G (in particular the still-open unrestricted G=2 branch) is exactly equivalent to the uniform integer-fee cardinality bound N<=2^T G. The one-sided equivalence may preserve any class of middle posets closed under antichain twin replication, for example compatible, no-isolation height two, arbitrary ordinal sums of antichains. The weighted theorem is not asserted proved by this reduction. The converse of the equivalence is simply the uniformly priced special case.

## 2. Strict physical placement with anchor groups singleton

Use the same small-cluster geometry as in the previous unpinned cost reduction. Apply a common sufficiently steep downward shear to the original stock, so every intercenter slope is strictly negative. The perturbed computation may be done in these coordinates; undo the common shear at the end. It preserves every x order, strict triple orientation and chain rank, and returns the two anchors to precisely their original coordinates.

For each interior i choose an actual GP local bank of the desired size; independently shear its slopes to be strictly positive in the downward-sheared coordinate frame. In sufficiently small copies about their corresponding sheared centers, all intergroup slopes (INCLUDING any edge incident to a or b) remain negative, all local slopes positive, all groups have disjoint x intervals in center order, and every triple from three distinct groups retains the original strict center orientation. This follows from finiteness and strict inequalities. A triple of two same-group points and an outside group is automatically noncollinear because the local slope is positive and the intergroup one negative. Triples in one group retain local GP. Treat anchors as singleton groups with no displacement and local ranks all zero. By placing interior blocks sufficiently small, their side sign relative to the sheared ab is their old sign. Undoing the common shear preserves that sign and fixes a,b at their original positions. Groups remain strictly between the anchors in x.

For above-ab one-sided stocks the old middle relation i<_{M}j is equivalent to the slope ij lying strictly between both endpoint right-anchor slopes and both left-anchor slopes (the defining R/M/L inequalities), or to the two strict anchor-triple orientation tests. For two clones in distinct groups these tests are unchanged because all involved old centers are distinct (the two anchors are singleton groups). Hence all cross-group M comparisons are inherited exactly, and cross-group non-M comparisons produce none. For two clones in one group, the local slope is positive and both sheared slopes from a are negative: thus it is strictly above both left rays; undo the shear and this is still the L case, not M. Equivalently the two anchored triangles are nested on that side. So there are no within-group M edges. This proves the antichain twin replacement claim exactly. For below-side-only clones, reflecting after unshear gives the symmetrical nested same-group relation, but the middle-poset statement is only needed here for above-ab.

## 3. Endpoint-rank identities, including unchanged anchors

Write U^i,C^i for the local bank ranks, u^i_s=max_{r<=s}U^i_rs its incoming cup rank, v^i_r=max_{s>=r}C^i_rs outgoing cap rank. For distinct group centers i<j and clone endpoints (i,r),(j,s), actual
  U'_{(i,r),(j,s)}=U_ij+u^j_s,
  C'_{(i,r),(j,s)}=C_ij+v^i_r.
Indeed an increasing-slope cup between distinct groups cannot use two points in any group except its terminal group: if it used an internal positive-slope edge in an earlier group, a subsequent cross edge is negative, contradicting increasing slopes. Its cross-center part projects to a genuine old cup because three-distinct-group orientations agree, and has at most U_ij edges; its last group contributes at most u^j_s. Conversely lift a maximal old cup with arbitrary intermediate representatives, taking for its final group the start of a longest local cup ending at (j,s), and then append that strictly positive local piece after its negative last cross slope. This attains the sum. For caps the analogous argument permits internal positive slopes only in the first group, achieving C_ij+v^i_r. This includes anchor groups without any caveat: local rank at either singleton anchor is zero, so in particular U'_{ab}=U_ab and C'_{ab}=C_ab. For same-group endpoints all intermediate x labels belong to that same group, so the two ranks are exactly local.

## 4. Pinned score decomposition and balanced banks

For any increasing paid interior clone sequence J', project each nonempty visited group block J'_i to a single old label i; these blocks are contiguous because group x intervals disjoint. Call the projected subsequence J. On a nonempty local subsequence K in bank B_i define
  L_i(K)=u^i_first+sum_{adjacent local selected r,s}(H^i_rs-1)+v^i_last.
The cross-group identities, summed over the written sequence including the true anchor edges, imply the exact pinned identity
  S_{P'}(J')=S_P(J)+sum_{i in J}L_i(J'_i).
Every crossing contributes the local outgoing cap of its departure group and the local incoming cup of its arrival group; within-group steps supply the local internal terms. The first and last paid blocks receive those contributions from their actual anchor connectors, NOT from any global u or v maximization. The subtraction of one is shared by the old pinned score, and each visited group supplies its own internal -1 per selected local edge. This is valid when only one group is visited. Empty J' and J have exactly equal scores H_ab-2 from the anchor identity.

Recall the explicit balanced low-cross recursive bank of depth d from the prior unpinned packet. It has exactly 2^d physical GP points, each with u^i_r+v^i_r=d: starting from a singleton, recursively join equal-depth left/right halves with all cross slopes smaller than both halves' internal slopes. Left leaves add one to outgoing cap, right add one to incoming cup, neither can add any other step across the low join. A steep local shear preserves all rank statements. In any nonempty local K, H^i_rs<=u^i_s+v^i_r implies
  L_i(K)<=sum_{r in K}(u^i_r+v^i_r)-(|K|-1)=d|K|-(|K|-1),
and every singleton attains d.

Choose each bank depth d_i=T-t_i. For nonempty K,
  L_i(K)-T|K| <= -t_i-(t_i+1)(|K|-1) <= -t_i,
with equality at any singleton. Anchor groups are not paid and are NOT given banks; they occur only as the fixed endpoint connectors.

Thus every clone written paid sequence has score-minus-cost no larger than its projected old paid path:
  S_{P'}(J')-T|J'| <= S_P(J)-sum_{i in J}t_i <= G_P(t).
Conversely lift any old maximizing sequence with one arbitrary clone per visited group. All local price contributions are exactly -t_i, so achieve its exact score. If the empty old path is optimal, the empty clone path achieves that score exactly as well. This proves the claimed equality G uniformly and all other conclusions.

## 5. Native controls

The replay uses two anchor groups as true singletons, undoes the common shear after the integer tiny-bank placement so normalized anchors agree after scale, checks actual signed sides and all three-distinct-center orientations, every within/cross rank identity and exact unchanged H_ab, every same-group and cross-group middle comparison, balanced bank singleton ranks, and full pinned score decompositions including empty and singleton paid sequences with both anchor connectors. Exact independent DP confirms equal G at uniform prices. It includes arbitrary same-side and mixed-side stocks, G2-feasible and non-G2 stocks, integer T=1 and higher, and heterogeneous fees. It is finite reproducibility for the structural all-size proof only.