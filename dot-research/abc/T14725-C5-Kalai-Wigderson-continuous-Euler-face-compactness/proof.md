# Compact face spaces force tame continuous polytopes and the complete Kalai–Wigderson Euler relation

## Theorem

Let K be a full-dimensional compact convex body in R^d, d≥1. For k=0,…,d−1 let F_k(K) be the space of all nonempty closed k-dimensional faces of K (including non-exposed faces), topologized by the Hausdorff metric. Assume each F_k(K) is compact, allowing empty face spaces. Then:

1. Every face space F_k(K) is naturally homeomorphic to a compact Euclidean neighborhood retract and thus has finitely generated singular homology, vanishing above a finite degree. The same holds for every cumulative facial skeleton.
2. Every relative-interior layer is homeomorphic to the total space of the rank-k direction vector bundle over F_k(K). Its one-point compactification is the Thom space of this bundle (with the usual disjoint base point for an already compact layer). In particular K is face-lattice tame in the precise sense of Živaljević Definition 2.3.
3. The inclusions of cumulative facial skeletons are NDR pairs (hence cofibrations), and their relative cohomology over F₂ is the Thom cohomology of the corresponding direction bundle.
4. Consequently the ordinary finite Euler characteristic relation holds:
   ∑_{k=0}^{d−1} (−1)^k χ(F_k(K)) = χ(∂K)=1+(−1)^{d−1}.

This proves the full compact-face-space premise in Kalai–Wigderson Conjecture 6 and removes all extra tameness/finite-Euler assumptions. It also answers Živaljević Problem 2.4 for the entire class of convex bodies with compact dimensional face spaces; tameness is automatic in this class. It does not assert the suggested extension to noncompact face spaces, where small or degenerating faces may accumulate, and does not treat only exposed faces.

Primary: Gil Kalai and Avi Wigderson, Neighborly Embedded Manifolds, Discrete Comput. Geom. 40 (2008), 319–324, DOI 10.1007/s00454-008-9065-y, https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf, PDF p5 rendered lines 173–186 Conjecture 6: compact F_k(K), alternating face-space Euler sum equals sphere Euler. Rade T. Živaljević, A Glimpse into Continuous Combinatorics of Posets, Polytopes, and Matroids, arXiv:1603.08175, https://arxiv.org/pdf/1603.08175, §2 PDF pp2–5; published English J. Math. Sci. 248:6 (2020), 762–775, DOI 10.1007/s10958-020-04910-1. Definition 2.1 specifies closed convex faces and their Hausdorff topology. Definition 2.3, Problem 2.4, Conjecture 2.6 and Theorem 2.7 (PDF p4–5, lines 105–201) give the previous tame-case proof. The present proof establishes both of that paper's tameness conditions automatically, and separately ensures Euler characteristics and relative singular-cohomology quotient arguments are well-defined. No assumption of local contractibility or finite homology is made at the start. Candidate complete proof for independent audit; no priority or peer review claim.

## 1. Face and skeleton structure

Every point x∈K belongs to the relative interior of a unique minimal closed convex face A_x. Indeed start at K; if x is on its relative boundary, take a supporting hyperplane in the current affine span and descend to its proper exposed face within the current face. Faces of faces are faces of K. Dimension strictly decreases until x lies in relative interior. If x∈relint(A) and B is ANY face of K containing x, every y∈A can be placed on one end of a segment in A with x in its open interior, so y∈B; hence A⊂B. This proves minimality and uniqueness. All arguments use the face property, not exposure of A in the original K. A proper subface of a closed convex face of dimension k has strictly smaller dimension; any point of its relative boundary belongs to a lower-dimensional face of K by the same descent. In finite-dimensional compact convex geometry these faces are closed: if a relative interior point x of a face F is fixed and y lies in the closure of F, then y lies in aff(F) and x is interior to a segment from y∈K to a point of F, forcing y∈F. This also agrees with the explicit closed-face convention of the primary paper.

Define
   Σ_k = ⋃_{j=0}^k ⋃_{A∈F_j(K)} A,
   L_k = Σ_k \ Σ_{k−1},    Σ_{−1}=∅.
Each incidence set {(A,x): A∈F_j(K), x∈A} is closed in the compact product F_j(K)×K by Hausdorff convergence. Thus each union in Σ_k is compact, and Σ_k is compact by finite union. Minimal-face uniqueness gives
   L_k = disjoint union_{A∈F_k(K)} relint(A).
In particular L_k is relatively open in Σ_k, and Σ_{d−1}=∂K while the full-dimensional face space F_d(K) consists of K alone. Every Σ_k for k≥0 is nonempty since K has extreme points (descend to a zero-dimensional minimal face by repeated maximization, if necessary).

## 2. Continuity of direction spaces and centroids

Fix k≥1 and A∈F_k(K); the same facts below hold for arbitrary k-dimensional compact convex sets. Let E_A be the k-dimensional vector space parallel to aff(A). If A_n→A in Hausdorff distance and all dimensions are k, choose k+1 affinely independent points in A and approximate them by points of A_n. Their k difference vectors remain independent for large n and span E_{A_n}. The orthogonal projector formula V(V^T V)^{−1}V^T shows that the direction subspaces E_{A_n} converge to E_A in the Grassmannian. Thus A↦E_A is continuous. The incidence family E_k={(A,v):A∈F_k(K),v∈E_A} is the pullback of the tautological k-plane bundle; it is a genuine vector bundle (e.g. project a fixed basis onto nearby directions and apply Gram–Schmidt for explicit local trivializations).

The affine offset b(A)=proj_{E_A^⊥}(a) for any a∈A is independent of a and continuous under Hausdorff convergence, by approximating one fixed a and using the continuous projectors. Choose locally continuous orthonormal frames of E_A, represented by linear isometries τ_A:R^k→E_A. In these frames the convex sets B_A=τ_A^{−1}(A−b(A)) are full-dimensional compact convex bodies varying continuously in Hausdorff distance. Their intrinsic-volume centroids vary continuously: outside a limit convex body's boundary, the indicators of the nearby bodies converge pointwise. Indeed their support functions converge uniformly, so a point with positive distance outside stays out, while a point with a small ball contained in the limit stays in. Convex full-dimensional bodies have Lebesgue-null boundaries (shrink toward an interior point and compare volumes), and all sets here lie in a uniformly bounded region. Dominated convergence of volumes and first moments proves continuity of centroids, whose denominators have positive limiting volume. The intrinsic centroid c(A)=b(A)+τ_A g(B_A) is independent of local frame, continuous, and lies in relint A: if on a proper supporting hyperplane, the integral of the corresponding nonnegative affine form over A would be strictly positive on its nonempty interior, impossible for its centroid to be on the zero plane.

For k=0 use E_A={0} and c(A)=the unique point of A.

## 3. Continuous radial homeomorphisms on all faces

For unit v∈E_A (k≥1) let ρ(A,v)>0 be the radial length from c(A) in direction v to the relative boundary of A. This is jointly continuous in its domain. In the preceding local frames, the centered convex bodies C_A vary continuously and contain the origin in their interiors. For a nearby sequence with limit C containing a small centered ball of radius b>0, uniform support-function convergence and h_C≥b give
   (1−ε)C ⊂ C_n ⊂ (1+ε)C
for all sufficiently large n, for any fixed ε>0. This controls their radial lengths uniformly at every fixed unit direction. The radial function of each fixed full-dimensional centered convex body is continuous on the sphere: the Minkowski gauge is subadditive and bounded by ||·||/b, so its difference at two arguments is at most ||difference||/b, and on unit vectors it has strictly positive lower bound; the radial function is its reciprocal. Combining these facts proves joint continuity across variable directions and shapes.

Let D(E_k) be the closed unit disk bundle, with S(E_k) its unit sphere bundle. It is compact because the base is compact and the direction incidence is closed in the product with a bounded ball. Define
   φ_k(A,v)= c(A)+ρ(A,v/||v||)v for v≠0,
   φ_k(A,0)= c(A).
These formulas are continuous also at v=0, since all face lengths are at most the diameter of K. Fiberwise φ_k is a homeomorphism of the unit disk onto A, sending the open disk to relint A and its sphere to the relative boundary. For k=0 φ_0 is the identity on the point-face space.

The restriction to the open disk bundle is a homeomorphism onto L_k. It is a continuous bijection by the relative interior decomposition in step 1. To check inverse continuity, if x_n→x within L_k, lift x_n to unique (A_n,v_n) in the open disk bundle. Every subsequence has a convergent subsubsequence in compact D(E_k); its limit maps to x. A unit sphere limit would map into Σ_{k−1}, contrary to x∈L_k. Hence the limit is the unique open-bundle preimage of x, so the whole inverse sequence converges. This proves the claim. The open disk bundle is homeomorphic to the full vector bundle by the fiber radius transformation v↦v/(1−||v||). In particular condition (1) and the open-disk interpretation of condition (2) of Živaljević Definition 2.3 hold automatically.

For k≥1 with nonempty F_k(K), the quotient D(E_k)/S(E_k) is the one-point compactification of the open disk bundle (there is a nonempty sphere boundary). The quotient Σ_k/Σ_{k−1} is likewise the one-point compactification of L_k, because Σ_k is compact Hausdorff and Σ_{k−1} closed nonempty. These are homeomorphic via the previous identification; equivalently Σ_k/Σ_{k−1} is the Thom space of E_k. Empty layers give the one-point quotient and zero reduced cohomology. For k=0, L_0=Σ_0≅F_0(K), and the rank-zero Thom convention adds a disjoint base point. Thus the stated tameness is complete.

## 4. Uniformly continuous collar on a cumulative skeleton

The angular details of different faces do not cause a discontinuity at their lower-dimensional boundary strata, by the following compactness argument.

For x in L_k write (A,v) for its unique open-bundle preimage, r=||v||<1. If a sequence of such x tends to a point y in Σ_{k−1}, every limit of its preimages in compact D(E_k) must be on the sphere bundle, because an open-disk preimage would put y in L_k. Consequently r→1 along every such sequence.

For k≥1, define a homotopy H_t on Σ_k as follows. Fix every point of Σ_{k−1}. On L_k, keep its face A and direction v/r, and replace r by
   r_t = (1−t)r + t min(1,2r).
At r=0 keep the center fixed. This is continuous within the open face preimage coordinates; the radial vector multiplier is bounded by 2, so continuity also holds at the center. At any point of lower skeleton, a convergent sequence from the upper stratum has r→1 by the preceding observation; after taking a convergent preimage subsequence, its new disk vector tends to exactly the same boundary vector, uniformly for t∈[0,1]. Continuity of φ_k therefore gives continuity across the lower skeleton as well. The same compactness subsequence argument covers sequences in both strata and varying t.

Define u on Σ_k by u=0 on Σ_{k−1} and u=min(1,2(1−r)) on L_k. It is continuous across the boundary by r→1, vanishes exactly on Σ_{k−1}, and if u<1 then H_1 puts the point in Σ_{k−1}. Together with H_0=id and H_t fixing the lower skeleton, these are the standard neighborhood deformation retract pair (NDR pair) axioms. If a layer is empty the identity homotopy suffices. Thus each inclusion Σ_{k−1}⊂Σ_k is a cofibration.

In particular, the lower skeleton is a strong deformation retract of the relatively open outer-shell neighborhood
   U_k = Σ_{k−1} ∪ {x∈L_k : r>1/2}.
For x in the shell the radius only increases, so the homotopy stays in U_k. This explicit collar is the tool for proving finite Euler characteristics below.

## 5. Ordinary Euler characteristics are finite: actual Euclidean neighborhood retractions

There is no need to assume that a compact face space has finite Betti numbers. We prove it using the collars.

The boundary Σ_{d−1}=∂K retracts from the ambient open neighborhood R^d\{z} for any interior point z, by the usual continuous radial projection from z. Suppose inductively that Σ_k is a retract of an open subset O_k⊂R^d containing it, via R_k. Then R_k^{-1}(U_k) is an ambient open neighborhood of Σ_{k−1}, and the composition H_1∘R_k on it retracts onto Σ_{k−1}. Thus descending induction yields such ambient open neighborhood retractions for all cumulative skeletons.

Similarly for each k with F_k nonempty, the center set X_k={c(A):A∈F_k(K)} is a compact subset of L_k homeomorphic to F_k(K): distinct faces have disjoint relative interiors, and continuous injection from a compact Hausdorff space is a homeomorphism onto its image. The homeomorphism of the open face bundle with L_k gives a continuous retraction from L_k to X_k by taking the zero vector in each fiber. Since L_k is relatively open in Σ_k, compose this retraction with R_k on the ambient open preimage R_k^{-1}(L_k). Thus X_k is also an actual Euclidean neighborhood retract. The k=0 case is the skeleton itself.

Now any compact subset X of R^d which retracts from an ambient open neighborhood O has finitely generated singular homology and all groups in degrees >d vanish. Indeed choose a sufficiently fine cubical mesh that every closed grid cube touching X lies in O (compactness gives positive distance to the closed complement; when O=R^d this is trivial). Their finite union P is a finite cubical complex with X⊂P⊂O. Inclusion X→P and restriction to P of the given retraction compose to the identity. In singular homology the groups of X are therefore direct summands of those of this finite-dimensional finite complex P, proving the assertion over integers as well as any field. This argument applies to each Σ_k and each X_k≅F_k(K), and does not require any general ANR/finite-CW theorem. Consequently their ordinary Euler characteristic, as the finite alternating sum of rational or mod-two Betti numbers, is well-defined. The two definitions agree by the universal coefficient theorem and finiteness (torsion terms in adjacent degrees cancel in the alternating sum). Empty spaces have Euler characteristic zero.

This closes the potential gap that compact Hausdorff face spaces could still have infinite homology.

## 6. Euler formula from the ordinary singular cohomology sequence

For k≥1 the NDR pair above is a good pair, so its singular relative cohomology over F₂ is the reduced cohomology of the quotient Σ_k/Σ_{k−1}. This quotient is the Thom space of the rank-k real bundle E_k by step 3. The mod-two Thom isomorphism gives
   H^j(Σ_k,Σ_{k−1};F₂) ≅ H^{j−k}(F_k(K);F₂)
for the nonempty layers, with the usual zero convention in negative degrees. All groups are finite-dimensional and vanish above a finite bound. The classical Thom theorem applies to this numerable vector bundle over the compact metrizable neighborhood-retract base (or by the usual local bundle triviality and Mayer–Vietoris proof); mod two eliminates any orientation obstruction.

The long exact sequence of a pair therefore gives, by the finite alternating dimension identity,
   χ(Σ_k)=χ(Σ_{k−1}) + (−1)^k χ(F_k(K)).
At k=0, χ(Σ_0)=χ(F_0(K)) directly. Telescoping to k=d−1 gives the conjectured formula because ∂K is homeomorphic to S^{d−1}. This proves it in the ordinary singular Euler-characteristic sense with no hidden finiteness or quotient regularity assumption, not merely a formal compact-support alternating sum.

## Boundary of the result and the primary paper's wild example

Our proof fundamentally uses fixed-dimensional face-space compactness (especially compactness of the disk preimages of sequences approaching lower strata). Compactness of K alone does not give this. The convex hull of a horizontal disk tangent to a vertical line and a vertical segment crossing the contact point, mentioned as a wild example in Živaljević Example 2.5, illustrates the distinction: lateral edges from the upper endpoint to nearby disk circle points can converge to the upper half of the vertical segment; that half is not a face because it contains a relative interior point of the entire vertical segment. Thus the fixed one-face stratum is not closed/compact there. No contradiction to the theorem results.

Exposed-face spaces alone are not used: boundary points of an exposed face can belong to a non-exposed face of the whole K, and the full face lattice is essential to the skeleton decomposition. Extending the formula to arbitrary noncompact dimensional face spaces, or finding a regularization preserving their homotopy type and exposing all faces, remains separate.

A focused literature check located the 2016/2020 tame-case theorem but no later unconditional compactness proof; this is not an exhaustive novelty or priority assertion.
