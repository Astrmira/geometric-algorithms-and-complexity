# Exact p-VR and intrinsic p-Čech filtrations of weighted categorical products

## Scope

Let X=∏_{i=1}^m X_i be a finite Cartesian product of nonempty alphabets, |X_i|=q_i, w_i>0, and fix 1≤p<∞. Use the actual metric

  d(x,y)=(∑_i w_i 1[x_i≠y_i])^{1/p}.

It is the 1/p snowflake of weighted Hamming, hence a metric. This is not ordinary Hamming fixed independently of p and then raised to the pth power. At p=2 it is realized by orthogonal Euclidean regular simplex factors (including rectangular binary cubes). Write T=r^p for energy threshold. Both strict and closed conventions below are exact.

The actual p-VR and intrinsic p-Čech probability thickenings have a common scale-compatible polytopal model on the original labels, and their full persistence barcodes admit the explicit formula in §3 over every field, indeed a filtered integral chain splitting. In particular this gives a scoped affirmative case of the finite same-vertex simplicial existence and exact homology questions Q8/Q9 in Adams–Mémoli–Moy–Wang §9 (2024), arXiv:2109.15061, not a general theorem for arbitrary finite metrics.

## 1. Exact product reduction

For any probability μ on X, let u_i be its i-th marginal and let M(μ)=⊗_i u_i be their independent product. This is continuous and idempotent. The straight-line homotopy μ→M(μ) preserves each marginal, hence preserves both energies exactly:

  E_VR(μ)=∫∫d(x,y)^p dμ(x)dμ(y)=∑_i w_i(1−∑_j u_{ij}²),

  E_Cech(μ)=min_{z∈X}∫d(x,z)^p dμ(x)=∑_i w_i(1−max_j u_{ij}).

For VR the coordinate pair of independent draws has law u_i⊗u_i. For intrinsic Čech, the best center can choose each coordinate independently. These identities prove a common strong deformation retraction to the product of marginal simplices Δ=∏_i Δ^{q_i−1}, restricted to the appropriate energy sublevel. The retraction commutes with threshold inclusions and with the natural VR→Čech inclusion (the latter follows from ∑u²≤max u).

The same marginal-product retraction is a known basic idea: Adams–Bush–Mirth, *Operations on Metric Thickenings*, arXiv:2101.10489, Proposition5.2/Corollary5.3 for max metric simplicial thickenings. The finite-p additive energy and exact cellular/barcode structure below are separate; no novelty claim is made for the marginal retraction itself.

## 2. Common polytopal face filtration

A product face F=∏_i Δ_{A_i} is determined by nonempty active symbol sets A_i⊂X_i, with a_i=|A_i|. Both energies attain exactly the same maximum

  M_F = ∑_i w_i(1−1/a_i)

at the center c_F, the product of the uniform marginals on these active sets. In each marginal, writing u_i=c_i+t v_i with ∑v_i=0 and t≥0, one has ∑u_i²=1/a_i+t²||v_i||² and max_j u_{ij}=1/a_i+t max_j v_{ij} within the face. Therefore both displayed energies are nonincreasing along every outward ray from c_F, strictly decreasing on a nontrivial ray.

Let L_T be the union of whole faces with M_F<T (strict) or M_F≤T (closed). It is a subcomplex because a proper subface has no larger M. At a face not in L_T, its center lies outside the feasible sublevel. Radial projection from this center onto the face boundary, along the ray through each feasible point, is continuous on the feasible portion, fixes its boundary points, and its straight interpolation only moves outward, hence never increases either energy. Such a radial projection and interpolation are well-defined on any positive-dimensional bad face; a zero-dimensional bad face has empty feasible portion. Process bad faces in descending dimension. At each dimension the retained space consists of already-good larger whole faces and portions of smaller faces, with no larger good face containing a bad subface. The radial homotopies agree on shared boundaries, and can be glued across this finite polytopal complex, fixing the good subcomplex pointwise. After all dimensions, every remaining feasible point belongs to L_T. Thus the inclusion L_T into either energy sublevel is a strong deformation equivalence.

Together with §1, the continuous common embedding of L_T through independent product probabilities gives actual homotopy equivalences to both original thickenings. These embeddings (not necessarily the particular chosen inverse deformations) commute with threshold inclusions and the VR→Čech inclusion, hence the corresponding filtrations have the same persistence.

A fixed pulling triangulation of the product polytope using its original product vertices restricts to a consistent triangulation of every face union L_T. Its vertices are exactly labels x∈X whenever the threshold admits any Diracs. It provides the Q8 same-original-vertex simplicial model. For a binary product with all w_i=1, M_F=(dim F)/2, so the common model is exactly the cubical skeleton indexed by dim F≤2T (closed) or dim F<2T (strict), with saturation at m.

## 3. Filtered integral chain splitting and barcode formula

Use oriented cellular chains over Z. A single q-symbol factor is a simplex. Every k-dimensional face enters at energy w k/(k+1). Choose a pivot vertex 0. The cellular chain complex splits integrally, filtered, into:

- one permanent degree-zero generator [0], birth zero;
- for k=1,...,q−1, one two-term pair for each k-subset S of the q−1 nonpivot labels. Its upper generator is the oriented k-simplex [0]*[S], and lower generator is its boundary ∂([0]*[S]), of degree k−1.

The lower generator has unique nonpivot face [S] with coefficient ±1, and all other terms contain the pivot. Thus, degree by degree, the pivots, the pivot-containing upper generators, and these lower boundary generators form a unimodular basis. All same-dimensional simplex cells have the same birth, so both basis changes respect the filtration. Each pair has lower birth B_i=w_i(k−1)/k, gap g_i=w_i/[k(k+1)] to its upper birth, and multiplicity binom(q_i−1,k). The differential sends the upper generator to the lower and vanishes on the lower.

Product polytope chains are the tensor product of the oriented factor complexes, with the signed tensor differential, and the filtration on a product cell is the sum of the factor births by §2. Tensor the integral splitting. For each selection of either a permanent generator or a pair type k_i in every factor, retain its multiplicity product. Let I be the factors in which a pair is chosen, D=∑_{i∈I}(k_i−1), B=∑_{i∈I} B_i. If I is empty there is one permanent degree-zero bar.

For a nonempty I, after an orientation sign change the corresponding block is an exterior chain module on the upper-direction generators e_i, with ∂e_i=1, empty monomial of degree D and birth B, and monomial e_J of degree D+|J| and birth B+∑_{j∈J}g_j. This is exactly the tensor differential, with fixed signs from lower-factor degrees absorbed into the generators.

Choose i_* with minimum gap g among I. Change exterior basis to e_{i_*} and u_j=e_j−e_{i_*}, j≠i_*. Since g_{i_*}≤g_j, both this integral transform and its inverse preserve the weighted filtration on all exterior monomials: replacing one e_j by e_{i_*} never increases weight, and repeated e_{i_*} vanish. The new basis monomial u_J has exact birth B+∑_{j∈J}g_j because it has its unique original coefficient 1 at e_J. The monomial e_{i_*}∧u_J has exact birth B+g_{i_*}+∑_{j∈J}g_j by the same triangular argument. The differential is zero on the u_j and sends each e_{i_*}∧u_J to u_J (up to orientation).

Consequently each J⊂I\{i_*} contributes one interval of homological degree D+|J| with finite endpoints

  birth = B+∑_{j∈J}g_j,
  death = birth+g_{i_*}.

Multiply by the product of multiplicities of the chosen pair types, and sum over all such choices. Closed energy convention gives intervals [birth,death), strict gives (birth,death] (permanent H0 begins at the corresponding zero endpoint). In distance parameter r replace each endpoint by its 1/p power. The integral chain splitting is explicit, so the formula holds over every field without torsion exceptions.

## 4. Independent finite controls

The companion audit.js independently enumerates oriented-cell incidence supports modulo 2 from all products of nonempty symbol subsets, orders by exact integer-scaled energy then dimension, and performs conventional filtered boundary column reduction. It does not use factor splitting in the boundary construction. A separate branch implements the closed formula above and compares all bar counts. Tested all products in dimensions 1–4 with alphabet sizes in {2,3}, four weight schedules (unit, increasing, dyadic, mixed), totaling 120 stocks, 44,440 cells and 22,280 bars. Every exact barcode matched, including repeated critical values. It uses integer arithmetic (small exact integers) and ordinary JavaScript sets for F2 reduction.

For two ternary unit-weight factors, the 49 product faces give:
- H0: 8 intervals [0,1/2), one permanent;
- H1: 6 [1/2,2/3) and 4 [1/2,1);
- H2: 5 [1,7/6);
- H3: 1 [7/6,4/3).

The control is finite exact replay, not a proof by numerical experiment. The proof in §§1–3 is all dimensions, weights, alphabet sizes, and finite p. The earlier negative-type offset theorem gives homotopy equivalences to offsets in wider metric classes but does not by itself give the specific product-face filtration or this exact barcode. No general Q8/Q9 or priority claim is made.
