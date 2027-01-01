# A shifted-inertia spherical convex-section model for finite p-VR thickenings

## Exact theorem

Let X be any finite metric on n≥1 original labels, let 1≤p<∞ and h=r^p>0. Write D_ij=d(i,j)^p and the shifted quadratic matrix
  A=D−h 11^T.
Let q be its number of strictly negative eigenvalues counted with multiplicity (q≥1 because its diagonal entries are −h). Then the original strict p-VR metric thickening has homotopy type of a compact semialgebraic spherical section
  S^{q−1} ∩ K
where K is an explicitly constructed compact convex set in R^q containing zero, given as a second-order-cone projection below. In particular its homotopy dimension is at most q−1.

If q≤3, the actual thickening is homotopy equivalent to some simplicial subcomplex of the full simplex on the original n labels, giving a new affirmative subcase of the printed finite-metric Q8. This shifted-inertia bound differs from the earlier centered-Gram positive-inertia≤2 theorem. No general result for q≥4 is asserted.

## 1. Strict threshold and compact core

Weights x∈Δ^{n−1} are probability measures, and the strict condition is x^T A x<0. The function x↦x^T A x on the compact simplex is semialgebraic. By semialgebraic triviality (Hardt), there is an interval (−ε_0,0) on which its level map is semialgebraically trivial. Choose 0<ε<min(ε_0,h). The strict sublevel S strongly deformation retracts onto
  S_ε={x≥0, ∑x_i=1, x^T A x≤−ε}:
keep points of level≤−ε fixed and slide levels in (−ε,0) down to −ε through the trivialization. Continuity at −ε is within the trivializing open interval; the upper endpoint 0 is not part of S. In particular all Dirac labels, each of level −h, are fixed. This gives a compact semialgebraic core without making any claim about exact closed level zero.

## 2. Direction projection with convex fibers

By the spectral theorem factor
  A=B^T B−C^T C,
where B and C have respectively the positive and negative inertia ranks (zero directions ignored), and C has q rows. For any x∈S_ε,
  ||Cx||²≥||Bx||²+ε,
so the map π(x)=Cx/||Cx||∈S^{q−1} is well-defined continuous and semialgebraic.

For a fixed direction v in its image, its fiber is exactly
  {x∈Δ: Cx=λv, λ=v·Cx, ||(Bx,√ε)||≤λ}.
Here λ≥√ε>0 is automatic, and the norm expression is the ordinary Euclidean norm on the augmented vector. The constraint Cx=(v·Cx)v is linear, and the norm-of-affine-function ≤linear-function constraint defines a convex closed set. Hence every nonempty fiber is compact convex and contractible.

The map is a proper surjection onto its compact semialgebraic image. Both domain and image are triangulable compact spaces (thus locally contractible and of CW type), every fiber is nonempty compact convex, and the proper mapping theorem for homotopy (Smale, *A Vietoris mapping theorem for homotopy*, Proc. AMS 8 (1957)) yields a weak equivalence, therefore a homotopy equivalence by Whitehead. Equivalently one may use the standard proper cell-like map result on compact semialgebraic ANRs. No statement that arbitrary noncompact convex-fiber projections are equivalences is needed.

## 3. Exact convex spherical section

Normalize y=x/||Cx||. Then y≥0, Cy=v, ∑y_i=1/||Cx||, and
  ||(By, √ε∑y_i)||≤1.
Conversely if y≥0, Cy=v has unit norm, and the norm inequality holds, then ∑y_i>0; x=y/∑y_i lies in Δ, satisfies x^T Ax≤−ε, and π(x)=v. Therefore the image is exactly
  S^{q−1}∩K_ε, where
  K_ε = {Cy : y≥0, ||(By,√ε∑y_i)||≤1}.
The set of such y is convex (linear positivity and norm sublevel), closed, and bounded because √ε∑y_i≤1. Its image K_ε is a compact convex semialgebraic set containing zero. This proves the structural theorem, with a concrete second-order-cone representation and exact spherical restriction.

Since the spherical section is a compact semialgebraic subset of S^{q−1}, it is triangulable of dimension at most q−1. Thus this is an upper bound on homotopy dimension of the actual p-VR space, not just semialgebraic ambient dimension.

## 4. Same-label simplicial models for q≤3

For q=1, the image is a subset of S⁰, so each component contractible. For q=2, a compact semialgebraic subset of S¹ is a finite union of points and closed intervals unless it is all S¹; hence graph homotopy type.

For q=3, if the image is all S², the actual thickening has type S². Otherwise triangulate S² compatibly with the compact semialgebraic spherical section; it is a proper finite subcomplex. Whenever triangles remain, some triangle has a free edge, because absence of any such edge forces every included triangle to include its adjacent triangle across each edge, propagating over the connected dual graph of a triangulated sphere to the entire sphere, impossible for a proper subcomplex. Repeating elementary collapses leaves a finite graph. Hence each component in the proper-subset case is a wedge of finitely many circles.

For the graph cases we use the independently established arbitrary-finite-metric bound in the prior T16220 positive-inertia-two proof packet (see original edge-index lemma there):
  b1(component)≤binom(n_i−1,2),
where n_i is the number of Dirac labels in that component. It follows by stratified quadratic Morse theory, every index-one tangent critical point must be an edge midpoint (Lorentz two-sheet sign argument), and each effective such handle accounts for one original edge. Every component has at least one original label, directly because for every μ a label i with (Dμ)_i≤Q(μ) gives an energy-nonincreasing path to its Dirac. The compact-core homotopy fixes all labels, so this bound applies to the corresponding graph components. A tree on those n_i labels plus exactly b1 extra distinct edges gives a same-label graph of the required homotopy type. Disjoint unions across components preserve all original labels.

If q=3 and the image is all S², the original strict space is connected and n≥4. Indeed for n≤3 its compact core is a semialgebraic subset of a simplex in R² and cannot have nonzero H2 (triangulate in a compactification of the plane, or use Alexander duality). Choose the boundary of a tetrahedron on four original labels, and attach any remaining original labels as leaves of a tree to one tetrahedron vertex. This is a same-original-label simplicial subcomplex of homotopy type S².

Thus all q≤3 cases resolve existence of a same-label simplicial model, not necessarily the maximal wholly-contained simplex subcomplex and not necessarily a functorial choice over scales.

## 5. External relation and scope

Adams–Mémoli–Moy–Wang, *The persistent topology of optimal transport based metric thickenings*, AGT 24:1 (2024), arXiv:2109.15061, §9 Question8 (PDF p.48) asks whether finite arbitrary metric p-VR thickening is always homotopy equivalent to a simplicial subcomplex of the complete simplex on the original labels. The homogeneous shifted-inertia direction projection provides a higher-sphere general structural model and a new affirmative low-inertia range. It uses the inertia of A=D−h11^T, which may change with h; it is not the earlier centered Gram inertia. For q≥4 proper spherical convex sections can have higher-dimensional topology and this proof does not yield a same-label model. Nor does it establish exact closed critical thresholds (the normalization could be undefined on zero vectors there). No priority claim is made.
