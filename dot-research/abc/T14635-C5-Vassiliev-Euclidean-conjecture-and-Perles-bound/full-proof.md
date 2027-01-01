# A configuration-space characteristic-class lower bound for Perles' strict neighborly embeddings

## Statement and external scope

Let r≥2 and k≥1. Suppose f:R^k→R^P is a **strictly r-neighborly topological embedding**: each set of r distinct points is the *entire* contact set of a supporting affine hyperplane of the embedded manifold, with strict inequality at every other point. In contrast to the generally neighborly finite-stock question solved separately, this condition holds for every tuple and excludes all additional contacts in the whole manifold.

Write α₂(r) for the number of ones in the binary expansion of r and
   b(k)=2^{ceil(log₂(k+1))}−k−1.
Then the following necessary bound holds:
   P ≥ r(k+1)+b(k)(r−α₂(r)).                            (1)
Independently of the deeper cited configuration-space computation, the proof below also yields
   P ≥ r(k+1)+b(k) floor(r/2).                           (2)
The latter is proved with an explicit product of projective spaces and standard projective bundle cohomology. The larger bound (1) invokes a published nonvanishing theorem.

For k even, b(k)≥1, so the basic bound P≥r(k+1) is never tight. For k=2^a, b(k)=k−1, and (1) becomes
   P ≥ 2kr−(k−1)α₂(r).
For example, r=2 gives P≥7,13,25 in intrinsic dimensions 2,4,8 respectively, compared with the basic bounds 6,10,18 and the known general upper bounds 8,16,32. This is a necessary lower improvement, not an equality claim for these cases or a full resolution of the strict problem.

Primary external problem: Micha Perles' 1982 question, as formulated in Gil Kalai and Avi Wigderson, Neighborly Embedded Manifolds, Discrete Comput. Geom. 40 (2008), 319–324, DOI 10.1007/s00454-008-9065-y, https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf. PDF p2 Problem 1, lines 33–47: minimize the ambient dimension of strict neighborly manifolds; the accompanying weighted convex-combination injection gives P≥r(k+1). PDF p3, lines 71–74, Theorem 2 gives P≤2r(r−1)k and highlights closing the gap. The new transfer below uses the canonical permutation bundle and topological secant differences, not a claim that strict neighborly embeddings are skew or stable under perturbation. This note does not claim priority without further literature review.

## 1. Strictness yields an injective weighted configuration map into a punctured convex boundary

Restrict the domain to a bounded open ball B⊂R^k whose closure is in the original domain. Let K be the convex hull of f(cl B), in its actual affine span R^p (p≤P). This is a compact convex body with nonempty relative interior. Its boundary is homeomorphic to S^{p−1} by radial projection from a relative interior point. All supporting forms below are restricted to this span; the strict inequality at every other point makes each nontrivial.

Strict supports for exactly r points imply strict supports for every nonempty subset S of at most r points: if |S|<r, choose two disjoint auxiliary sets of size r−|S| outside S, take nonnegative forms whose zero sets in the manifold are the two padded r-sets, and add them. The sum has precisely S as its zero set and is positive elsewhere. Thus all selected sets of ≤r image points are affinely independent. Indeed an affine dependence with a Radon partition into two nonempty parts would allow convex combinations of disjoint selected subsets to be equal, contradicting the form exposing one part alone.

Let
   W=(Conf_r(B) × int Δ^{r−1})/S_r,
where Conf_r(B) is the ordered space of r distinct points, the open simplex consists of positive weights summing to one, and permutations act simultaneously on labels and weights. W is a smooth manifold of dimension m=rk+r−1=r(k+1)−1; its smooth structure comes solely from the parameter domain and weight variables, not from f.

The map
   G([x_1,…,x_r;t_1,…,t_r]) = ∑ t_i f(x_i)
is continuous into ∂K: use the form exposing exactly the chosen r points, which vanishes on the mixture. It is injective. If two positive mixtures coincide, the form exposing the first selected set vanishes at the second combination, so by strict positivity all labels in the second set must lie in the first. Both sets have size r and are equal. Affine independence then gives identical weights after permutation.

For any chosen x₀∈B, f(x₀) belongs to ∂K and is not in the image of G, by the form exposing exactly the singleton. Choose the homeomorphism of ∂K with S^{p−1} and stereographically project from this omitted singleton. We obtain a continuous injective map J:W→R^{p−1}; no differentiability, local flatness, or properness of J is required. The elementary dimension inequality already implies p−1≥m. We now strengthen it via an odd map on the tangent spheres of the first manifold.

## 2. A continuous injection induces a topological projectivized-tangent obstruction

Equip Conf_r(B)×int Δ^{r−1} with the permutation-invariant Euclidean tangent metric, which descends to W. A unit tangent vector to W can be represented by coordinate increments v=(δx_i,δt_i), with ∑δt_i=0. For each configuration choose the continuous, positive, permutation-invariant number ε smaller than one quarter of all pairwise point separations, all distances of the points to ∂B, and all weights. Adding or subtracting εv in the ordered coordinates stays in the same configuration domain: unit increments have absolute norms ≤1, weight sums stay one, and the r site neighborhoods about the original points are disjoint.

For a given tangent vector v, the two perturbed weighted unordered configurations w_+(v) and w_−(v) are different. An equality under permutation would match sites only within their disjoint original neighborhoods, forcing the permutation to be the identity; then all site and weight increments would vanish, contrary to unit length. These constructions descend continuously to the unit sphere bundle S(TW), and w_+(-v)=w_−(v). Consequently
   Φ(v)=(J(w_+(v))−J(w_−(v)))/||J(w_+(v))−J(w_−(v))||
is a well-defined continuous odd map S(TW)→S^{p−2}. This is the key step that avoids assuming a derivative or a smooth normal bundle for the original embedding.

Put E=TW (rank m), let P(E) be its real projective bundle, and let u=w₁(λ) where λ is the tautological line over P(E). The odd map descends to P(E)→RP^{p−2} and pulls the standard tautological line back to λ: the corresponding double covers are identified fiberwise by the equivariant map. Therefore
   u^{p−1}=0.

All following cohomology is over F₂. The projective bundle theorem gives a free H*(W)-module basis 1,u,…,u^{m−1}, with relation
   u^m+w₁(E)u^{m−1}+…+w_m(E)=0.
Let π_* extract the u^{m−1} coefficient in this free basis (equivalently mod-two fiber integration). The relation implies by recurrence
   π_*(u^{m−1+i}) = bar w_i(E),
where ∑bar w_i(E)=w(E)^{−1} is the total dual Stiefel–Whitney class: indeed π_*(u^{m−1})=1, lower powers have extracted coefficient zero, and repeated multiplication of the displayed relation gives exactly the convolution inverse recurrence with the w_j. Hence if bar w_i(E)≠0 then u^{m−1+i}≠0. Since u^{p−1}=0, this requires m−1+i<p−1, so
   p≥m+i+1=r(k+1)+i.                                    (3)
This applies to any nonzero dual class of E and to arbitrary continuous strict neighborly embeddings.

## 3. The permutation bundle

Let X=Conf_r(B)/S_r and ξ be its canonical rank-r real permutation representation bundle. Forgetting weights W→X is a bundle with a contractible open simplex fiber, and the uniform weight section is a fiberwise deformation retract (straight-line interpolation to uniform weights). Hence pullback identifies the cohomology of X with that of W.

In the ordered configuration parameterization, the site increments are k copies of the r-coordinate permutation representation. The independent weight increments are the sum-zero subrepresentation of R^r, whose direct sum with the trivial uniform line is R^r. Thus
   TW ⊕ R ≅ π^*((k+1)ξ)
as real bundles, and bar w_i(TW)=π^*bar w_i((k+1)ξ).

### Published stronger nonvanishing

Theorem 3.7 of Pavle V. Blagojević, Wolfgang Lück and Günter M. Ziegler, On Highly Regular Embeddings, Trans. Amer. Math. Soc. 368 (2016), DOI 10.1090/TRAN/6559, https://arxiv.org/pdf/1305.7483, PDF p13 lines 1049–1058, states the nonvanishing of the degree
   (2^{γ(k)}−k−1)(r−α₂(r))
dual Stiefel–Whitney class of (k+1) times the canonical permutation bundle over unordered configurations of R^k, where 2^{γ(k)} is the smallest power of 2 strictly larger than k. (Their variables d,ℓ correspond to our k,r.) This theorem is a computation about the bundle, independent of actual existence of a skew embedding. A ball B is diffeomorphic to R^k, so it applies to ξ above. Consequently the pullback dual class in degree b(k)(r−α₂(r)) is nonzero on W. Applying (3) proves (1).

The cited article uses a fiberwise linear monomorphism for smooth skew embeddings. Strict neighborliness does not imply this monomorphism, and we do not claim that it does. The preceding weak-regularity odd difference map is instead the bridge to that known class computation.

### Independent elementary projective-space nonvanishing

For completeness, a somewhat weaker estimate can be obtained without the configuration-space computation. Put s=floor(r/2). Choose s pairwise disjoint small closed k-balls within B, and one extra site outside them if r is odd. In each small ball put two antipodal sites about the fixed center at a fixed radius; their unordered directions form RP^{k−1}. Their product embeds into X, with the other site fixed if needed. Pulling the ordering cover back to this product decomposes the permutation bundle as
   ξ|_{(RP^{k−1})^s} ≅ (⊕_{j=1}^s γ_j) ⊕ R^{r−s},
since each swap acts by one sign line and one trivial line, and the extra fixed site is trivial. Here γ_j is the j-th tautological line, with w₁(γ_j)=x_j. The cohomology ring of this product is F₂[x_1,…,x_s]/(x_1^k,…,x_s^k).

The inverse class of (k+1)ξ on this product is
   ∏_{j=1}^s (1+x_j)^{−(k+1)}
 = ∏_{j=1}^s (1+x_j)^{b(k)},
because 2^{ceil(log₂(k+1))}≥k+1>k−1 and raising 1+x_j to that power produces 1 in the truncated mod-two ring. Furthermore 0≤b(k)<k. The coefficient of x_1^{b(k)}⋯x_s^{b(k)} is exactly one, and this monomial is nonzero. Thus the dual class of degree s b(k) is nonzero on W, reproducing (2) by (3).

For k even, a particularly elementary weaker observation suffices to obtain a strict improvement by one: W is nonorientable when r≥2 because the connected ordered configuration space in k≥2 dimensions times the weight simplex is oriented, and a transposition acts with orientation sign (−1)^k(−1)=−1. If p=r(k+1), invariance of domain would make J a homeomorphism onto an open subset of R^m, which is orientable. The characteristic-class argument includes this and more.

## Boundary of claims

This packet improves the basic dimension lower bound for the original Perles strict-contact question (subject to the cited established class computation for the sharper version). The general strict problem continues to have a gap to upper bounds; in particular r=2,k=2 remains 7≤P≤8 by this argument. The independently proved general C⁰ finite-stock neighborly formula is a different, weaker hypothesis. Exact ball-trace finite support counts and C5 H(16,3) are also not resolved by this strict-manifold obstruction.
