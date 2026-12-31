# Sharper A3 lower family: residual tax tends to cycle rank itself

For every integer m≥1 there exist rational GP unique-nearest stocks n=2m+3 with unique unrestricted optimum of cycle rank β_*=m+1, such that
(C−W_0)/(U−W_0) → m+1 = β_*
as positive ε→0. This strengthens the earlier one-interior lower leading coefficient 1/(2+√793/10)≈0.2076 to coefficient 1 in β. We do not assert this improved family has exactly one interior point; it concerns the original arbitrary-stock A3 and cycle-rank tax. The old one-interior lower remains useful for that stronger geometric restriction.

## 1. Construction with all far exits already nearest-forced
Fix m. For m≥2 put r_i=1+i(i−1)/(m(m−1)), i=1,...,m, so increasing from1 to2 with strictly increasing gaps; for m=1 set r_1=1. Let T_i=10·3^(i−1), α=1/10, γ=1/(4T_m), f(r)=αr+γr². Set K_i=1−2T_iγ ∈[1/2,1), A_i=T_iα−K_i r_i. For sufficiently small positive rational ε choose
a=(0,0), b=(0,1), d=(2ε,3ε²/2),
c_i=(−r_i ε, f(r_i)ε²),
t_i=(A_i ε,T_i).
All distinct. Local L={a,d,c_i}; top targets T={t_i}.

The unique-nearest forced set F consists precisely of:
- local ordered chain c_m,...,c_1,a,d;
- ab;
- far vertically ordered chain b,t_1,...,t_m.
For local points, x gaps dominate; consecutive c_i gap strictly increases (if m≥2), so each c_{i+1} nearest previous c_i. If m=2 c_1-to-a and c_2 have same x-gap ε, its y-gap to a is f(1)ε² while to c_2 is (α+3γ)ε²>f(1)ε², so strict a wins. For m>2, c_1 may nearest c_2, but a's closest is c_1 because x-distance ε vs d's2ε and other larger r. d closest a, since its x gap2ε vs c_i at least3ε. These facts give exactly local chain. For b, squared excess to c(r) over |ba|²=1 is ε²[(1−2γ)r²−2αr]+O(ε^4)>0 for r≥1 (γ≤1/40). d excess =ε²+9ε^4/4>0. All t_i far. Thus b nearest a UNIQUE; in particular db is not forced. For t_1 (height10), b at height1 is strictly nearest by limiting vertical distances (9 vs10 to locals, at least20 to next top). For t_i, i≥2, previous height gap (2/3)T_i smaller than distance to all earlier and to all later (next gap2T_i); strict vertical gap dominates x perturbation. Thus F exact and it is a spanning tree with n−1 edges. All nearest comparisons strict for fixed m and sufficiently small ε.

## 2. Exact crucial response orders
For top target t_i, relative squared distance of c(r) versus a is
|c(r)t_i|²−|at_i|² = ε²[(1−2T_iγ)r²+(2A_i−2T_iα)r]+O_m(ε^4)
                     = ε² K_i[(r−r_i)²−r_i²]+O_m(ε^4).
Since K_i≥1/2 and r_i>0, c_i uniquely closest among a and c_j toward its matching t_i, with strict finite leading-coefficient margin against every other. For d the leading coefficient is
4−4A_i−3T_i = 4+4K_i r_i−(17/5)T_i ≤12−34=−22,
strictly smaller than all the above c minimum coefficients (≥−4). Thus d uniquely closest LOCAL site to every top target. For matching row c_i→t_i its only LOCAL strictly improving helper is d.

Distances along local chain strictly improve when moving toward any local target in x order (leading x-gap squares; y differences higher order). Toward b, c distance excess coefficient (1−2γ)r²−2αr is strictly increasing for r≥1, so c_i chain toward a improves; d→a improves toward b by nearest comparison. Top chain's preceding step strictly improves toward any local target or b (vertical gap), step along top chain toward any other top target also improves. At t_1 row to any outside local target, neighbor b strictly improves (distance≈1 vs10). At b, step a improves toward every local target (O(ε) vs≈1), and t_1 improves toward every top target (smaller vertical distance). All these strict comparisons persist for fixed finite m as ε sufficiently small.

## 3. Two actual feasible graphs and stable plane geometry
Unrestricted residual R_U={d b}∪{c_i d:1≤i≤m}; plane alternative R_C={d b}∪{c_i b:1≤i≤m}. With F both serve every ordered row:
- internal local target rows use local chain, local to b via chain toward a (d via a), b to local via a.
- all top-to-top and top-outside rows use top chain toward target or b, then appropriate b neighbor.
- to top, b enters t_1, d goes b, a moves d (d uniquely local closest), every c_i moves d in U or b in C (both improve).
Thus exact strict navigation.

Every c_i d properly crosses compulsory edge ab, since endpoints x<0 and x>0, both y strictly between0 and1, crossing at x0 inside that segment. On other hand R_C with F is plane. Local c-chain plus a lies on strictly convex lower curve y=−αε x+γx² for x≤0; each consecutive local c-edge (including c_1 a) has all other such local sites on strictly upper half-plane of its extended line, and b above all those lines (heights O_m(ε²)). Thus a fan segment c_i b cannot cross any local consecutive c-edge except sharing endpoint, nor a-d (nonnegative x side), ab (shares b), db (nonnegative x shares b), or another fan edge (shares b). db nonnegative x and ends at d,b, avoids other local edges. Top chain y strictly increasing from b through heights≥10, above all low edges except shared b, and its consecutive segments cannot properly cross or overlap nonincident top edges. Hence all pairs of nonincident plane alternative edges are strictly disjoint. Fan directions at common b distinct (b strictly high above every c-pair secant); top neighbors have opposite y directions, so no collinear overlap of adjacent segments. Any accidental collinear triple of unrelated stations can be eliminated by arbitrarily small generic rational coordinate perturbation preserving all strict row and nearest comparisons, original forbidden proper crossings and strict nonincident separations in plane alternative. All pair-distance ties removable similarly. Perturbation may be chosen tending to0 faster than ε, preserving limits.

## 4. Exact unique optimum comparison
Every navigating graph contains F, even if potentially crossing. Any d→top row needs an external improving neighbor (d unique closest local), so some db or d t_j. Its cheapest external edge db tends to length1, while all d-to-top lengths ≥10 in limit. Proposed U residual cost |db|+Σ|c_i d|→1. Thus for sufficiently small ε no optimum omits db. Once db fixed, each matching c_i→t_i row needs c_i d or an external c_i b or c_i t_j. The external edge has limiting length at least1; total cost of all short fan c_i d tends to0. Hence omitting even one fan edge makes any graph with db strictly more costly than proposed U. All proposed edges necessary in an optimum, G_U feasible, all lengths positive => U UNIQUE.

In plane graph, all c_i d forbidden by compulsory ab. Each c_i matching row therefore needs external edge, cheapest c_i b (limiting1 vs≥10 to top). d needs own external db or d t_j, cheapest db. These mandatory edges are distinct per source s∈{d,c_i}, as external endpoints never in that source set. Choosing cheapest independently gives G_C feasible and plane, all added edges forced into a unique optimum by strict price ordering/positive costs. Thus C UNIQUE as well. For fixed m all these price separations are strict for sufficiently small ε, and preserved by small generic rational perturbation.

Consequently F spanning tree n−1, R_U m+1 edges, unique optimum β_*=m+1. Exact residual ratio
(C−W0)/(U−W0) = (|db|+Σ|c_i b|)/(|db|+Σ|c_i d|)
→(1+m)/1=β_*.
This proves for every β≥2 the worst possible GP unique-NN residual ratio at exactly that β is at least β (supremum), not merely Ω(β) with small far-exit factor. Together with previously proved upper1+64β it establishes leading lower coefficient1; sharp upper coefficient not settled. At β=1 separate examples show a factor>1, so an exact universal factor β for all β would already fail.

## Independent exact controls
check.js uses integer-scaled polynomial coefficient predicates in ε, checking first nonzero sign, with m=1,2,3,4,5,8,16,32,64 (n up to131), all unique nearest orders, 46768 strict rows of both graphs,23384 nearest comparisons,5630 matching target-order comparisons,135 compulsory barrier crossings,25767 plane-pair tests, zero identically collinear triples in sampled polynomials. Huge T values represented by BigInt exactly; no floating assumptions. finite-check.js substitutes rational ε=1/K for m=1,2,3,4,5,8 and K=100,1000,10000, uses integer squared distances/orientations and exact integer square-root interval comparisons to certify total short fan cost less than any one competing external c edge, total U residual cheaper than any d-top edge, and per-plane-row b edge cheapest. Thus exact unique optimum inequalities checked at 18 finite banks, with displayed ratios approaching m+1; proof above supplies all-m limiting assertion. Full control.json and finite-control.json. 
