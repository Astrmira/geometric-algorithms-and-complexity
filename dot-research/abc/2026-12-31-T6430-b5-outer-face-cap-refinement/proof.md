# Outer-face refinement of the general relative-rim finite cap

## Statement

In the original actual signed plane disk model with all m distinct old roots on one prescribed rim (arbitrary demand graph H, arbitrary fixed direct old-wire permissions D), if an instance is feasible, it admits an actual SAME marked-order realization with no direct old-old wires and at most

               m(m−2) actual paid pairs for m>=3,

at most one for m=2 and zero for m<=1. This improves the deliberately generous 3m² cap of the previous general relative-rim compression proof. The new numerical argument uses the OUTER FACE of the final reduced folded signed comparison graph and also accounts for old direct arcs that are subsequently converted to actual pairs. It is a general signed-nonbipartite fixed-rim upper, not a claimed sharp leading coefficient, nor a free-placement bound (relies on every old terminal being incident to that same outer face of its connected component). The algebraic signed-site reductions and relative-boundary surgeries are exactly the already proved prior cap theorem; the new argument starts after those reductions, with no new quotient assumption.

This smaller finite cap can replace 3m² in the previously proved convex-square-cell local finite table enumeration and global maximum-cell-size parameter algorithm. Its dependence is still enormous and no unrestricted polynomial exact-price claim is made.

## 1. Outer face budget in each reduced component

Work with one connected reduced folded comparison component with l old sites, h hidden sites, at least three physical vertices. Ignore artificial rim edges in the site count. As in general cap, every hidden literal has indegree and outdegree >=2, physical graph is simple, literal graph is a DAG, each hidden-hidden arc strictly grows its old predecessor set, and every productive literal cannot reach its opposite. A break is a face corner whose two incident wire signs at the site agree, counted by occurrence. Every face has >=2 breaks and every triangle >=3 (0 breaks directed cycle, 1 break mate reach, triangle with exactly 2 breaks redundant direct comparator). Hidden site v has even sign-alternation count a(v)>=2.

Let L be the length (number of dart occurrences) of this component's unbounded face, and s_0 its number of breaks. Every one of its l marked old sites is incident with that actual exterior face, even if several connected components share the exterior region or a face walk repeats corners: each old root has its outward disk sector leading directly to the unbounded side of this component. Since all old incident darts use the ordinary single pole sign, its outward face corner is a break. Thus

                          L >= l,   s_0 >= l.

This counts at least one distinct outward corner occurrence for each old root; repeated visits only help. It does not identify different connected components' exterior contours, and ignores other components when counting each component's own Euler identity.

As in the earlier compression bound,

      sum_f (s(f)−2) + sum_hidden (a(v)−2) = 2l−4 .

Let T_in count triangular INNER faces, excluding the unbounded face even if it is triangular. Its own outer contribution is s_0−2, every other term nonnegative, and each inner triangle contributes at least one. Hence

      T_in <= 2l−4−(s_0−2) <= l−2,
      sum_hidden (a(v)−2) <= l−2.

This means the cost of splitting a folded hidden site with a(v)=2j into j real matching pairs has total extra cost at most (l−2)/2 above its one-pair-per-site count. The ordinary inner faces not triangular have length at least four, since the reduced physical graph is simple and a connected component of >=3 vertices cannot have an isolated two-dart face (immediate reversal at both ends of its only edge would make both endpoints degree one). Repeated bridge traversals only increase lengths.

Let e,f be physical edge count/total face count for this component. Then

      2e >= L + 3T_in + 4(f−1−T_in),
      2e <= 4(l+h)−4−L+T_in   (Euler f=e−(l+h)+2).

Therefore the physical degree excess satisfies the stronger outer-face budget

      sum_hidden (deg(v)−4) + sum_old deg(v)
         = 2e−4h
         <= 4l−4−L+T_in
         <= 4l−6.

This is the genuine relative-rim improvement over the free-position 6l−12 estimate; it is uniform even with old terminals of degree one or repeated outer corners.

## 2. Charge direct conversions only after excluding their zero-hidden paths

In the reduced folded component let d be its number of actual direct old-old comparators. These may be introduced by reduction and need not be allowed in the final permission set, so convert all of them at the end.

Pair as many incoming and outgoing arcs as possible at each hidden sign of the acyclic signed literal graph. As in the general cap, every physical hidden site has two signs with swapped in/outdegrees, both >=2, so the absolute imbalance of either sign <=deg(v)−4. Each direct old terminal has only pure source and sink logical signs. The directed path decomposition therefore has total number of directed paths

     P <= sum_hidden(deg−4)+sum_old deg <= 4l−6.

Each actual direct old-old comparator gives precisely TWO distinct directed paths with ZERO hidden signs: the two complementary old-source→old-sink arcs. Old logical sources and sinks have no incoming/outgoing continuation respectively, so these direct arcs cannot be part of a longer path. There are no other zero-hidden paths. Thus the number of paths containing at least one hidden sign is at most 4l−6−2d.

Moreover any productive hidden sign has a nonempty old predecessor source set P(v) and nonempty old successor old set Q(v); these old-label sets are DISJOINT, because any common old label would have a positive→negative self-reach via this sign. Therefore |P(v)| <= l−1 (nonempty successor set). The reduction ensured strict growth of P(v) along every successive hidden-hidden arc in the literal DAG. A path through hidden signs thus has at most l−1 hidden-literal occurrences, improving the loose l estimate. Each of the two signs of every hidden site must occur at least twice over the directed paths because both its in/outdegrees >=2, so each physical hidden site contributes >=4 occurrences in total. Counting only hidden-containing paths yields

                   4h <= (4l−6−2d)(l−1).

This inequality already charges the presence of direct old edges in the pathway budget; we cannot simply add an uncharged planar direct-wire term after optimizing hidden sizes.

After performing the actual local alternating-block split at every hidden site, the number of real pairs is <=h+(l−2)/2. Replace EVERY remaining direct old-old comparator by one actual matching pair on its old embedded wire (three-edge old--pole--mate--old path); no direct permissions needed. This adds exactly d pairs and preserves all old marks and exact inequality projection. For l>=3 the full paid count is therefore

     t <= (4l−6−2d)(l−1)/4 + (l−2)/2 + d
       = l²−2l+1/2 + (3−l)d/2
       <= l²−2l+1/2.

The left is integer, hence <=l(l−2). The estimate holds no matter how many already permitted direct wires could have been retained instead. Notice the coefficient (3−l)/2 is nonpositive precisely on the l>=3 scope. This is why accounting for zero-hidden paths is useful.

For a reduced connected component with no hidden sites and l>=3, the same argument can be applied with h=0 and splitting cost zero, or directly note its simple all-outer-rim old graph has <=2l−3 edges (for l=3 this is three, for l>=4 <=l(l−2)). Components with l=2 have no surviving hidden site in the reduced graph: if a connected productive component had a hidden site then it has at least three physical sites, and the earlier unrefined plane Euler budget 6l−12=0 contradicts nonzero old degrees (all hidden degrees >=4), or directly the older reduced small-component case applies. Thus at most the one direct old pair needs one matched pair. l<=1 components have no demanded distinct pair and cost zero.

Summing over connected components completes the claimed global cap. Formally let the nontrivial active components have old sizes l_i>=2 and total s<=m; let k be the number of two-old components. Their costs sum to <=sum_i l_i(l_i−2)+k. If there is only one two-old component and otherwise isolated roots, price <=1, which is <=m(m−2) for m>=3. Otherwise if at least two active components, the identity sum_i l_i(l_i−2)=s(s−2)−2sum_{i<j}l_i l_j and l_i>=2 make the last discrepancy >=k; if one active component of size>=3 the assertion is immediate. Since s(s−2) is increasing for s>=2, price <=m(m−2) for m>=3; all-isolated cost zero. For m=2 the isolated edge bound one is exact.

All inequalities count actual folded site identities and then actual split/converted pairs; no additional graph-realization or old permutation assumption has entered. The prior relative-rim surgery ensures outside incidence used here is retained, and sign-block splitting/direct replacement occur in small actual embedded neighborhoods.

## 3. Physical native outer-boundary verification

The independent native companion repeats the prior full signed-site compression on the SAME 608 actual marked disk stocks (600 random + eight explicit alternating equality-rings with up to nine sign blocks). Beyond its previous checks, for each reduced component with hidden sites it identifies the actual unbounded face by the unique outward corner at every old root, using the saved artificial marked rim's two darts—not by guessing the largest face or a simple boundary. Specifically remove artificial rim darts from the comparison-only rotations; at each old root take the last-to-first interior fan through its original outside wedge. The face walk traversing that exact corner is the exterior face of the component. All old roots' designated corners must belong to the SAME exterior face walk of that component even if it repeats vertices. It measures its length and breaks by occurrences, checks L>=l,s_0>=l, T_in<=l−2, the degree bound 4l−6, and explicitly counts d old-only comparison paths as 2d zero-hidden directed paths. The strict old-source set growth and productive sign-mate exclusion are checked separately; the new numerical hidden-site/extra-split/converted-direct bound is asserted componentwise. Finally the actual reconstructed no-direct physical network is checked against the improved global m(m−2) cap as well as exact old reachability, rim rotation and independent complete truth tables.

The complete run has 75 such outer-bound components, total measured outer-face walk length 852, outer breaks 625, inner triangular faces 35, 178 zero-hidden directed paths in these measured components, total summed refined component cap 2,221. It retains the same actual compression statistics as before (1,591 output matched pairs over all 608 stocks, 37 extra sign-block split pairs, 1,477 direct wires converted, 683 actual old-root anchored merges, 1,940 full rim rotations). All 14,306 exact old pairs/full-row checks agree, and every instance satisfies the stronger analytic bound. The alternative equality-first contraction priority was not needed for this additional face-count control; the prior two-priority compression proof already established its soundness. No cap, no incomplete output.

This is an incremental sharper marked-order count on the prior general compression. It credits the original monograph's algebraic reductions and plane break identity. It does NOT claim m(m−2) is a tight optimal coefficient for arbitrary H, or infer such a bound for arbitrary free-position old terminals without a common exterior old face.
