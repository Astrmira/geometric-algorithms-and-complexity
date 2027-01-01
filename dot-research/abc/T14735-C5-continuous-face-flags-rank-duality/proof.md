# Continuous barycentric subdivision, compact flag spaces and rank-selected Alexander duality

## Theorem
Let K⊂R^d be a full-dimensional compact convex body, d≥1, for which every dimensional closed-face space F_i(K), 0≤i<d, is Hausdorff compact (all faces, not only exposed ones). Let R={0,…,d−1}. For each nonempty T⊂R let Flag_T(K) be the space of strictly increasing chains of faces with dimensions exactly T, with the product Hausdorff topology. Define f_T=χ(Flag_T(K)) and f_∅=1.

Then:
- The topological realization of the entire continuous proper-face poset is canonically homeomorphic to ∂K via convex combinations of intrinsic face centroids. Each point has a unique strictly nested chain with positive weights (zero weights omitted).
- Every rank-selected realization X_S, S⊂R, and every Flag_T(K) is homeomorphic to a compact Euclidean neighborhood retract, so ordinary Euler characteristics are finite.
- For each S, the complement ∂K\X_S strongly deformation retracts onto X_{R\S}. Thus there is rank-selected Alexander duality
    H̃_i(X_S;F₂) ≅ H̃^{d−2−i}(X_{R\S};F₂)
  for nonempty proper cases, with standard augmented conventions at empty/full subspaces.
- The continuous flag Euler and complement-symmetry identities are
    χ(X_S) = ∑_{∅≠T⊂S}(−1)^{|T|−1} f_T,
    h_S = h_{R\S},  where h_S=∑_{T⊂S}(−1)^{|S|−|T|} f_T.

In particular the ordinary barycentric rank-selection Alexander duality and its flag h-vector symmetry extend to this continuous convex-face category. This is a complement-symmetry Dehn–Sommerville-type law, not a claim of all generalized relations for finite Eulerian posets (local face intervals can behave differently). It goes beyond the preceding continuous face Euler theorem.

Dependencies: T14725, which proved same-dimensional centroid continuity, uniqueness of relative-interior minimal faces, and automatic compact face-space finiteness/tameness. The construction below also only needs the centroid continuity and face-space compactness parts of that proof. Related literature on topological face posets is Živaljević, A Glimpse into Continuous Combinatorics of Posets, Polytopes, and Matroids, arXiv:1603.08175, DOI 10.1007/s10958-020-04910-1, especially Definition 2.1 and §4; no novelty priority or exhaustive prior-art claim is made.

## 1. Topological chain realization

Each Flag_T(K) is compact: it is the closed subset of the compact product of its dimensional face spaces specified by containment relations (containment is closed under Hausdorff convergence). Use the standard simplex Δ_T of nonnegative weights indexed by T summing to one. Form the finite disjoint union
   C = disjoint union_{∅≠T⊂R} Flag_T(K) × Δ_T.
It is compact. Impose the equivalence relation identifying data exactly when their positive-weight subchains and positive weights agree (zero-weight ranks are dropped). This is the topological order-complex realization of the continuous face poset in finite rank. Its quotient is compact.

Let c(A) be the intrinsic centroid of each face, continuous in its fixed-dimensional face space and lying in its relative interior, as proved in the preceding packet. The map
   Ψ((A_i),(λ_i))=∑_{i∈T} λ_i c(A_i)
is continuous on C, invariant under the equivalence, and takes values in the largest positive-weight proper face, hence in ∂K. It descends to the quotient.

We prove it is bijective. For any positive chain representation, let A be the largest face and λ>0 its weight. Its convex combination lies in relint A: a positive convex combination with an interior point of A and any point in A remains in relint A. Thus A is exactly the unique minimal face of the represented point. If λ=1, the point is c(A). If λ<1, the normalized sum of the lower-chain terms lies in relint of their largest proper subface B, hence on the relative boundary of A; call this sum y. The represented point is (1−λ)y+λ c(A). For any x∈relint A not equal to its center, the ray from c(A) through x meets the relative boundary of A at a unique endpoint y, which also uniquely determines the coefficient λ. Recursing on y strictly lowers dimension. The recursion terminates either at a center or at a zero-dimensional face, and uniquely recovers the full positive chain representation. In the case x=c(A), there cannot be a representation with λ<1, since its lower point y is on the boundary and differs from the center. Every proper-boundary point starts such a finite recursion, giving surjectivity. Therefore Ψ is a continuous bijection from a compact quotient to the Hausdorff space ∂K, and hence a homeomorphism (this also proves the quotient is Hausdorff).

For each i∈R, define the rank weight λ_i(x) on ∂K using the unique representation, set zero for omitted ranks. This is continuous: on every piece of C it is just a simplex coordinate or zero, and it is invariant under the equivalence.

## 2. Rank selections and flag-section neighborhood retracts

For S⊂R define
   X_S={x∈∂K : λ_i(x)=0 for all i∉S}.
This is compact, and is exactly the realization of all allowed positive chains. X_empty=empty. Set U_S={x∈∂K : a_S(x)=∑_{i∈S}λ_i(x)>0}. On U_S keep the same chain, replace each weight in S by λ_i/a_S, and put all other weights zero. This is a continuous retraction U_S→X_S. For rigor, on the preimages of this open set in each compact flag-simplex chart the formulas are continuous and invariant under the quotient; restrictions of quotient maps to saturated open sets remain quotient. Linear interpolation between the original and the renormalized coordinates within the same chain gives a strong deformation retraction, since the allowed total stays positive throughout.

The boundary sphere of a convex body is itself an ambient Euclidean neighborhood retract via radial projection from an interior point. The preimage of U_S under this retraction is open in R^d; composing with the rank retraction shows that every nonempty X_S is an ambient Euclidean neighborhood retract.

For an exact nonempty rank set T, put Y_T={x∈X_T:λ_i(x)>0 for each i∈T}, an open subset of X_T. The chart
   Flag_T(K) × int Δ_T → Y_T
is a homeomorphism: positive chains give a continuous bijection, and any sequence of targets converging within Y_T has compact-section preimage subsequences in Flag_T×Δ_T whose limits have all weights positive, hence the unique preimage. (The compact inverse argument is identical to the preceding relative-interior closed-disk bundle proof.) At uniform weight λ_i=1/|T|, the flag space is identified with a compact subset of Y_T. Replacing weights by uniform weights in this exact layer gives a continuous retraction onto it. Composing with the neighborhood retraction of X_T restricted to the open preimage of Y_T shows that this flag-variable section is a compact Euclidean neighborhood retract too.

As in the preceding Euler theorem, any compact X⊂R^d retracting from an ambient open set has finitely generated singular homology and vanishing degrees above d: take a finite cubical complex between X and that open set and use the inclusion and retraction whose composite is the identity. Thus all X_S and Flag_T(K) have ordinary finite Euler characteristics, without an additional assumption about compact-space homology. Empty flag spaces contribute zero.

## 3. Rank-selected complement deformation and duality

The complement ∂K\X_S consists exactly of x with some positive weight outside S, hence equals U_{R\S}. Its retraction to X_{R\S} is the preceding coordinate renormalization. The boundary is a topological sphere S^{d−1}. For nonempty proper compact X_S, Alexander duality over F₂ applies (in particular X_S is a compact Euclidean neighborhood retract, hence locally contractible):
   H̃_i(X_S;F₂) ≅ H̃^{d−2−i}(∂K\X_S;F₂)
                ≅ H̃^{d−2−i}(X_{R\S};F₂).
Since all groups are finite, this gives the reduced Euler identity
   χ̃(X_S)=(-1)^d χ̃(X_{R\S}).
The parity d equals d−2. If either X_S is empty or the full boundary, the other is respectively the full boundary or empty and the same Euler identity holds with χ̃(empty)=−1 and χ̃(S^{d−1})=(-1)^{d−1}. These conventions include d=1.

## 4. Ordinary Euler additivity for rank flags

For each S and integer j∈[0,|S|], let
   Z_j = union_{T⊂S, |T|≤j} X_T.
Here Z_0 is empty, and these are finite unions of compact sets. Their successive layer Z_j\Z_{j−1} is the disjoint union of Y_T with |T|=j, T⊂S. We verify ordinary singular cohomology additivity, rather than presupposing a constructible decomposition.

For j≥2 use the compact bundles Flag_T×Δ_T for all |T|=j, with the simplex regarded as a closed (j−1)-disk by a fixed radial homeomorphism from its center (uniform weights); its boundary maps into Z_{j−1}. The relative-interior layers give the open disks, uniquely identified. As in the preceding face skeleton theorem, any sequence of such positive-weight points approaching the lower filtration has preimage subsequences in the compact disjoint union of these flag×simplex spaces, and every limit must lie on the simplex boundary. The radial norms therefore tend to one after any chosen subsequence. Fix the lower filtration and use the fiber radius homotopy from r to min(1,2r), with linear interpolation, on each exact layer. The compact-limit argument proves continuity across the lower set; u=min(1,2(1−r)) on the layer and u=0 on the lower set gives NDR axioms. Thus (Z_j,Z_{j−1}) is a good pair. If a layer is empty nothing changes; if the lower set is empty and the upper nonempty then j=1, treated below.

The quotient Z_j/Z_{j−1} is homeomorphic to the finite wedge, at one common basepoint, of the disk bundle / sphere bundle quotients of the trivial rank-(j−1) vector bundles over the compact flag spaces Flag_T. Indeed the obvious surjection from the compact disjoint flag×simplex bundles plus lower set, after collapsing all boundary fibers to the basepoint, is bijective by the unique positive chain representation and hence homeomorphic. Their Thom isomorphisms give
   H^q(Z_j,Z_{j−1};F₂) ≅ direct sum_{|T|=j,T⊂S} H^{q−(j−1)}(Flag_T;F₂).
The j=1 set is the finite disjoint compact union of the point-like barycentric sections c(A) for each one-element rank T⊂S; its Euler characteristic is the sum of f_T. The finite relative cohomology sequences (or the NDR downward neighborhood retractions) ensure finite cohomology of all filtration terms, so telescoping the alternating dimensions yields
   χ(X_S)=∑_{∅≠T⊂S} (-1)^{|T|−1} χ(Flag_T(K)).
Empty S gives zero on both sides.

With f_∅=1, define h_S=∑_{T⊂S}(-1)^{|S|−|T|}f_T. The preceding identity gives
   h_S=(-1)^{|S|−1} χ̃(X_S).
Here the formula also holds for S empty using χ̃(empty)=−1. Combining with the reduced Euler complement equality,
   h_S=(-1)^{|S|−1+d+|R\S|−1} h_{R\S}=h_{R\S},
because |R|=d and the exponent is 2d−2. This proves the continuous flag h symmetry.

## Distinctions
This is a compact-face analogue of a familiar rank-selection argument for ordinary finite polytopes, with the difficult step being the actual continuous-chain realization homeomorphism and the validity and finiteness of all topology operations. It does not assert that every interval of a continuous face poset is an ordinary Eulerian poset: e.g. a strictly convex body has only zero-dimensional proper faces, so some comparable intervals have no intermediate faces despite a large ambient dimension gap. Thus there may be additional corrections to general flag-vector relations beyond the complement-symmetry proved here. Noncompact face-space limits and exposed-only categories are not included.
