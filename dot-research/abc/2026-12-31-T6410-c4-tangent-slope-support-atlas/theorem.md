# C4 eight-site stationary contact atlas: tangent-cone pencil gives 67 supports

The preceding exact interior KKT support atlas gave 71 possible positive-multiplier supports, in counts (8,2,7,23,13,7,11). Under precisely its nondegenerate hypotheses, a new geometric slope exclusion removes four more patterns. The remaining counts are **(8,2,7,22,12,6,10), total 67**. This does not classify all stationary points, ensure any remaining support is realizable, or give a new global contrast bound.

## 1. Exact tangent-sector ordering at a degree-two site

Use the same simultaneous principal-axis coordinates and positive endpoint coefficients 0<L<H. In a positive multiplier support, suppose site p has exactly two incident contacts, one at each endpoint. Their signed forces have opposite signs. Then stationarity implies the two outward gradients point in the same direction, so ∇E_H(p)=k∇E_L(p) with k>0. In translated coordinates z=q−p, ordinary normalized contact equations have quadratic parts X²+L Y² and X²+H Y². Since each constant value is zero at p and the two linear gradients are proportional, we have the **literal common-tangent pencil identity**

 E_H(p+z) − k E_L(p+z) = (1−k) z_X² +(H−kL) z_Y².       (1)

All contact ellipses are strictly empty except for their exactly four boundary sites, proved in the earlier interior support theorem using the forced rank-five lift. A low-only site q has E_L(q)=0,E_H(q)>0, whereas a high-only site r has E_H(r)=0,E_L(r)>0. Both exclusive sets are nonempty because the two contact four-sets are distinct. Thus the quadratic form on the right of (1) takes both signs. As H>L>0 and k>0, this forces **1<k<H/L**. Its two distinct real null lines have opposite finite nonzero slopes of common absolute value m0=sqrt((k−1)/(H−kL)).

Consequently every low-only contact chord from p is strictly steeper in absolute slope than every high-only contact chord. Every further common site lies exactly at the same intermediate absolute slope m0. Equivalently use the continuous projective slope statistic

 s(p,q) = (q_Y−p_Y)² / [(q_X−p_X)²+(q_Y−p_Y)²] ∈[0,1].

This includes all true horizontal and vertical ties without division by a coordinate. For the three disjoint incident site sets A=low-only, B=common excluding p, C=high-only, one must have s(C)<s(B)<s(A), with all s(B) equal; in the case B empty one still requires s(C)<s(A). If there are two shared chords, their slope signs must be opposite by the no-collinear-triple condition. The old triple-reflection restriction was only the equality at the two shared chords, not this ordering of all other chords.

## 2. Exact finite consistency test

Take the previous 71 supports and their exact rank-one sign convention. For each site of degree two, compute the signed force signs by the determinant cofactor formula from the prior packet. Apply (1) only when opposite force signs occur. The earlier same-metric tangent-nesting exclusion guarantees that those two contacts are at different metrics.

Every strict physical stock has an axis-coordinate order pair in the exact A0919 necessary rank-one divided-difference atlas. If an actual coordinate projection ties, choose an arbitrarily small perturbation of the original sites with pairwise distinct coordinate projections. The strict orientation signs and rank-one determinant signs are preserved, so a permitted strict rank pair is obtained. We use only the following **strict absolute slope implications that are still valid at the unperturbed stock**. For edges pq,pr meeting at p, if their slope signs in the perturbation are the same, then

 sign(s(p,r)−s(p,q)) =
 orientation(p,q,r) sign((q_X−p_X)(r_X−p_X)) sign(signed slope(p,q)),       (2)

evaluated on the perturbation. The right side is ±1. It is also a strict comparison on the original stock: a change of sign would violate continuity, and equality at the original stock is impossible under the given perturbation sign agreement. Indeed equality of nonzero finite absolute slopes with opposite actual signs would preserve opposite signs under all small perturbations, and with equal signs gives three collinear sites. Equality at 0 or 1 gives two horizontal or two vertical chords at p, also collinear. This proves the necessary condition even if some coordinate projections tie. No equalities or tangencies of the original stock are assumed to survive perturbation. The two shared non-axis chord signs remain opposite under such perturbation, as used before.

Represent all 28 real chord statistics by vertices. For each candidate axis rank pair, add every strict ordering from (2). Add every required strict low/common/high ordering from (1) simultaneously over all applicable sites; contract all required equalities of shared chord statistics. A loop or directed cycle in the contracted strict-order graph is impossible. This is entirely a finite rational/orientation-sign test, not a numerical optimizer. Reversing both axes preserves signed slope and orientation, and the A0919 rank-pair enumeration already includes both relative axis senses. A coordinate-axis exchange accompanied by endpoint exchange gives the other rank-one color convention, which was already quotiented in the earlier support theorem.

Applying the test to all candidate rank pairs gives the following exact counts; a support survives only if at least one rank pair is not contradicted.

|class|old positive-multiplier supports|candidate axis rank pairs|remaining|
|---:|---:|---:|---:|
|0|8|119|8|
|1|2|119|2|
|2|7|119|7|
|3|23|119|22|
|4|13|221|12|
|5|7|180|6|
|6|11|180|10|
|total|71|1057|67|

The eliminated zero-based indices (within the literal input support list) are class3 index2, class4 index0, class5 index1, class6 index2. Exact replay prints their tangent sites and low/common/high other labels, and all per-support surviving axis-order counts. The cycle check uses both bitset transitive closure and independent topological deletion on the equality-contracted graph. The entire full-eight-contact class4 support survives, as required by its independently verified strict local KKT root.

## 3. Real rational tangent controls

Use E_L=X²+Y²−1 and E_H=X²+2Y²+X−2, tangent at p=(1,0), with same outward normal and k=3/2. The common-tangent difference is (Y²−(X−1)²)/2. Rational line directions (−1,m) from p hit the low circle at t=2/(1+m²) and high ellipse at t=3/(1+2m²). Choosing |m|>1 for low-only, |m|<1 for high-only, and m=±1 for shared sites gives exact finite actual configurations with respectively one, two and three common sites (actual total 7,6,5); the checker ensures all triples are noncollinear and checks every required outsider power, literal quadratic identity and slope threshold. It also independently shows that adding a low-circle point with m=1/3 or a high-ellipse point with m=2 would violate the other's emptiness. Thus the sector inequality is a real geometric restriction and not merely a disguised chirotope table.

Run python3 replay.py with Python standard library. Its preceding atlas data are from the frozen c4_eight_interior_kkt_contact_support_atlas packet and A0919 rank-one order proof. The replay uses the actual previous 71 listed supports; no recomputation of the previous independent geometric proof is replaced. Scope remains nondegenerate interior positive KKT support, not boundary or collision strata.