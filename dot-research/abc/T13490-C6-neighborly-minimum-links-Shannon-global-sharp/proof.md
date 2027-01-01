# C6 — sharp universal N lower bound for minimal-link faces of even neighborly polytopes via Shannon simplicial chambers

## 1. Main theorem (closes the previously stated abundance conjecture)

Let P be an actual GP m-neighborly convex polytope of even dimension d=2m≥4 with N≥d+3 vertices. Let s(P) be the number of m-label faces R whose link is the boundary of a simplex on m+1 other labels A. Equivalently these are the minimally linked middle faces, or by the earlier repair bijection the saturated missing (m+1)-sets A with exactly m single-deletion repair labels R. Then

  s(P) ≥ N.

This is sharp: cyclic C(2m,N) has exactly N such faces, as shown in the preceding abundance packet using its alternating contiguous chains in the cyclic order. This removes all restrictions on the vertex surplus N-d-1 in the prior conjecture. It does not prove that every individual vertex lies in ≥m such faces (that stronger local conjecture remains separate), or an unrestricted facet independence bound.

More precisely, there is a label-preserving bijection between these minimal-link faces (with their unique missing (m+1)-sets) and the simplicial PROJECTIVE chambers of the real hyperplane arrangement given by the full global Gale transform. The sign structure of every simplicial chamber is forced by neighborliness. This is the key new transfer; Shannon's classical arrangement theorem supplies the count.

## 2. Global Gale transform and its balance

Set ell=N-d-1≥2. Let the N rows g_i∈R^ell be a real Gale transform of the original affine-coordinate matrix, as in c6-global-gale-deletion-boolean-hulls. Any ell Gale rows are linearly independent. All smaller subsets therefore are independent as well. The hyperplanes H_i={z:g_i·z=0} give a real essential central simple arrangement, or an arrangement of N projective hyperplanes in RP^(ell-1). Essentiality follows from the spanning property; simplicity follows from independence of every ell rows.

Each nonzero z in the intersection of any ell-1 of these hyperplanes has exactly those ell-1 zero coordinates and exactly d+2=2m+2 nonzero coordinates in the actual affine dependency Gz. Its positive and negative index sets are both nonempty, and their convex hulls meet because the affine dependence has coefficient sum zero. A side of at most m labels would be an actual exposed face of the neighborly P, impossible since its convex hull meets that of disjoint labels. The two sign sides therefore both have exactly m+1 labels. In particular every such cocircuit is perfectly balanced. This proof uses actual affinely GP neighborly geometry, no nonrealizable oriented-matroid hypotheses.

## 3. Perfect balance forces all simplicial chambers to be shallowest chambers

A spherical full chamber has one sign vector tau∈{+1,-1}^N, and its closed pointed full-dimensional cone is

  D_tau={z:tau_i g_i·z≥0 for every i}.

Its dual cone is Q_tau=pos{tau_i g_i:i∈[N]}. The cone is full-dimensional and pointed on both sides because the arrangement is essential and the chamber has a strict interior. Simpliciality of the full chamber cone is equivalent to that of its dual cone; equivalently each has exactly ell extreme rays or ell facets. This is also exactly simpliciality of its projective cell, because a positive affine chart slices a pointed simplicial ell-cone to an (ell-1)-simplex.

Suppose a chamber is simplicial. Let E be the ell labels generating the independent extreme rays of Q_tau. Equivalently these are precisely the ell hyperplane labels that bound the chamber facets. Even after sign reorientation the Gale row GP remains in force. Every other signed row tau_k g_k belongs to the strict interior of Q_tau: otherwise it is a nonextreme vector in a proper face spanned by at most ell-1 of the E rays, contradicting independence of at most ell rows. It cannot reuse an extreme ray either, since ell≥2 and pairs are independent. Thus every signed nonfacet row is a strictly positive combination of the E rays.

For each i∈E choose the extreme generator z_i of the simplicial dual D_tau, scaled so its pairing with tau_i g_i is 1 and with every tau_e g_e, e∈E minus i, is zero. These ell-1 zero rows are independent, and because every nonfacet signed row is a strict positive combination of the E rays, its pairing with z_i is strictly positive. Hence the original Gz_i has zero coordinates on E minus i, and its 2m+2 nonzeros are exactly: coordinate i of sign tau_i, and ALL 2m+1 nonfacet labels with their original chamber signs tau_k. The signs on the latter labels are the same for every i.

By the perfect balance of Section 2, every one of these cocircuits has exactly m+1 positive and m+1 negative labels. This is possible only if all the facet-label signs tau_i, i∈E, are identical. Indeed the positive count among nonfacet labels is fixed, and adding coordinate i must bring it to m+1 for every i. Reorient the whole chamber sign vector by the global antipodal operation if necessary so that tau_i=+1 on E. Then among the 2m+1 nonfacet labels exactly m have positive sign and m+1 have negative sign. Write R for the m positive nonfacet labels and A for the m+1 negative labels.

Thus all positive labels are E union R and all negative labels are A. The complete original unoriented hemisphere cone pos{g_i:i∉A} is exactly Q_tau: all ell extreme generators E occur with positive sign and generate Q_tau; the remaining positive rays R are strict interior. A is a nonface by strict positive Gale criterion: an interior chamber vector has strictly positive values at all outside labels, giving a positive projected relation. The cone Q_A is simplicial with precisely m interior outside labels, so R(A)=R by the previous global Gale theorem. The missing set size m+1 is minimal by neighborliness and its anchor count is maximal m, so A is saturated.

This is the important distinction from counting arbitrary arrangement chambers. EVERY simplicial projective cell is forced to have all its facet hyperplanes on the same original sign side; no simplicial middle-sign level is possible. The canonical orientation chooses the side containing E as positive, and since ell≥2 the minority side A has size m+1 < N/2. The antipodal chambers therefore give exactly one A,R pair, not two.

## 4. Conversely every saturated missing face yields one simplicial projective chamber

Fix a missing (m+1)-set A with exactly m repair labels R. Its global Q_A=pos{g_i:i∉A} is pointed full-dimensional and its nonextreme retained rays are exactly R. Therefore it has (N-(m+1))-m=ell independent extreme rays E and is simplicial. Its dual D_A={z:g_i·z≥0 for all i∉A} is also simplicial with nonempty interior.

Every z in the interior of D_A has strictly positive evaluations at all i∉A. For any a∈A one must have g_a·z<0: if it were positive, the same z would be a strict positive Gale witness for the proper subset A minus a, contrary to neighborliness. If it were zero, a sufficiently small perturbation still in the open interior of D_A could make it positive, because g_a is nonzero. This would give the same contradiction. Thus the entire interior of D_A is a SINGLE strict arrangement tope, with negative labels exactly A, and D_A is its closure. All removed A hyperplanes can at most touch that closure but do not cut the interior or add chamber facets. The dual cone is simplicial, hence the tope is simplicial.

This proves both directions are exact inverses: the projective chamber's canonical E,R,A signs and the saturated nonface's cone determine each other. Since N≥2m+3, the canonical minority side has strictly fewer labels than the other side. There is no double counting by antipodal symmetry or by a second different A yielding the same projective chamber. The global Boolean interval of this A has |A∪R|=2m+1=d+1 and its cone is simplicial, consistently with the saturated stratum of the earlier global partition.

## 5. Relation to actual minimal links (review of geometric bijection)

For completeness, the earlier exact nonface repair/link theorem reads as follows. Let A be a saturated missing (m+1)-set with repair anchor R of m labels. Each positive projected circuit is exactly R together with one outside label w not in A∪R; this follows from saturation and the unique negative cone sector. Since P is neighborly, the original affine dependence on A union R union {w} has opposite sign parts exactly A and R union {w} (all have size m+1). Therefore R union {w} is not a face. The m-set R is a face by neighborliness, and all possible vertices of its (m-1)-dimensional spherical link must lie in A. A simplicial (m-1)-sphere has at least m+1 vertices; hence it has exactly all A and is the boundary of the simplex on A. This proves saturated A→actual minimal-link R without any appeal to a purely abstract circuit stock.

Conversely, let actual face R have link boundary on A of m+1 labels. K=A∪R is an affine basis of d+1 vertices. For every a∈A, K minus a is an actual supporting facet. Therefore each other label w outside K has strictly positive affine barycentric coefficients at every a∈A. At least one coefficient at R is negative by convex extremality and GP. In fact all coefficients at R are negative: otherwise the unique affine dependence on K plus w has one sign side consisting of w plus fewer than m anchor labels, hence of size≤m, contradicting neighborliness. These strict signs are exactly the saturated affine chamber: after projection along aff(A), every outside w lies in the strict negative cone generated by the m independent projected anchors R. Thus the positive circuits are precisely R∪{w} for each w outside K. There are at least two such outside labels since N≥d+3, so their common intersection is exactly R. A is therefore a missing (m+1)-set, saturated, and the labels A and R determine each other uniquely. This also explains why the theorem does not include N=d+2, where the sole circuit instead has m+1 common labels.

Consequently the projective chamber bijection is indeed with s(P), the count of actual minimum-link faces of the original polytope.

## 6. Shannon's theorem and sharpness

R. W. Shannon, "Simplicial cells in arrangements of hyperplanes," Geometriae Dedicata 8 (1979), 179–187, DOI 10.1007/BF00181486. Primary publisher record and theorem abstract: https://link.springer.com/article/10.1007/BF00181486 .

Shannon proves for any arrangement of n projective hyperplanes in P^k and any one hyperplane H, provided the arrangement is not a near pencil, at least n-k-1 simplicial k-cells have no facet in H, and at least k+1 simplicial k-cells have a facet in H. In particular the sum is at least n simplicial PROJECTIVE cells. Here k=ell-1, N>ell, and the arrangement is in full general position. It cannot be a near pencil: any ell of its normals are independent, whereas a near pencil has all but one hyperplane sharing a projective point. (The N-1 hyperplanes here include at least ell independent normals.) For ell=2 the arrangement in the projective line consists of N distinct points and its N interval chambers are all simplicial directly.

The chamber bijection therefore gives s(P)≥N, proving the former global abundance conjecture for all even dimensions and allowed N. Cyclic P has s(P)=N by the preceding exact cyclic-link classification, so the bound is sharp. This transfer uses Shannon's general arrangement result as a clearly cited classical input, not a claimed new lower bound for arbitrary arrangements.

The stronger incidence statement also transfers exactly: for each original vertex label v, if e_v counts saturated pairs with v∈E (the complement of A∪R), a_v those with v∈A, and r_v those with v∈R (minimum-link faces containing v), then

  e_v≥ell,        a_v+r_v≥N-ell=2m+1.

These follow from the two disjoint chamber categories in Shannon's theorem. In the equality case s(P)=N, immediately e_v=ell and a_v+r_v=2m+1 for every label v, because these sum to N. That is a new exact vertexwise condition on any minimizer of the global count. It does NOT alone imply r_v≥m: separating the two interior sign types would require a further argument. The earlier r_v≥2 local result stays valid (and proves r_v≥m when m=2); the general stronger conjecture remains open here.

This theorem concerns the exact local link count of actual neighborly polytopes. No inference about unrestricted C6 facet independence, non-neighborly polytopes, or nonrealizable oriented matroids is made.


## 7. Independent exact arrangement controls

check.js constructs the actual global Gale basis by integer Cramer determinants from the original affine-coordinate matrix. It enumerates every set of ell-1 Gale hyperplanes and computes its exact nonzero cocircuit sign vector using determinant signs; each has exactly m+1 positives and negatives. At each one-dimensional intersection line, perturbations near either directional ray realize every 2^(ell-1) completion of its zero signs, because those ell-1 normals are independent. The other signs remain constant under sufficiently small perturbation. Since every pointed chamber closure has an extreme ray defined by ell-1 independent hyperplanes, this enumerates ALL full chamber signs, with antipodal signs canonicalized once projectively. For each chamber, the distinct line labels recorded are exactly its extreme-ray lines, so its simplex status is independently characterized by exactly ell such lines. The union of its zero labels gives the actual hyperplane facet labels, and in every simplicial case all these facet labels have one original sign. The complete chamber-derived A,R labels are compared with the independently enumerated actual positive projected circuit intersections, and also with the complete actual minimal-link face catalog from P's supporting facets. Both Shannon incidence inequalities are checked separately.

24 actual GP neighborly banks in dimensions 4,6,8: 11 cyclic stocks plus 13 selected actual rational sphere stocks from a bounded deterministic search. (In the replay, the fixed accepted draw numbers are retained and expensive hull checks for the other draws are skipped; the same 22,218 PRNG draws reproduce the identical selected sites.) The source selection is not a universal prevalence claim; all selected sphere banks are independently checked for actual GP and neighborliness. 1,568 balanced cocircuits, 16,662 local sign completions, 1,720 complete projective chambers, 215 simplicial chambers, 215 independently exact saturated pairs, 215 actual minimal-link faces, 214 per-vertex incidence controls, and 617 simplicial cone extreme-direction controls. They all match exactly. A noncyclic rational 4-polytope on N=8 labels has s=9, so the checker is not solely an extremal cyclic test. For that stock the per-label differences a_v-r_v vary as [1,0,0,2,1,1,2,2]; hence the potentially tempting universal identity a_v-r_v=1 is actually false, though it holds for cyclic extremizers. No local r_v≥m conclusion is inferred from this.

Run deterministic Node BigInt checker and compare control.json. The full projective chamber enumeration is a small exact control, not needed for the analytic theorem.
