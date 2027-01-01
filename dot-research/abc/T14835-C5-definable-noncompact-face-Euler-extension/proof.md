# A canonical o-minimal Euler extension to arbitrary definable convex face spaces

## Theorem and external scope

Let K⊂R^d be a full-dimensional compact convex body definable in an o-minimal expansion of the real ordered field (in particular semialgebraic K is allowed). The dimensional closed-face spaces F_k(K) need not be Hausdorff compact. There is a canonical definable coding C_k(K) of all its k-dimensional faces, using a specified unique relative-interior point per face, and we define their definable Euler characteristic by
   χ_def(F_k(K)) := χ_def(C_k(K)),
where χ_def is the ordinary o-minimal/geometric Euler characteristic (the alternating sum of dimensions of open cells, often called the compact-support Euler characteristic in the semialgebraic category). This value is invariant under definable bijections, so it does not depend on choosing another definable one-representative-per-face coding.

Then the following exact extension holds with no face-space compactness assumption:
   ∑_{k=0}^{d−1} (−1)^k χ_def(F_k(K)) = 1+(−1)^{d−1}.        (1)
If a dimensional face space is Hausdorff compact, its definable Euler characteristic as above is exactly its ordinary topological Euler characteristic: the specified coding is then a homeomorphism to a compact definable subset of Euclidean space.

There is also a definable flag version. If f_T denotes the definable Euler characteristic of the chains having dimensions exactly the nonempty set T⊂{0,…,d−1}, then
   ∑_{∅≠T⊂{0,…,d−1}} (−1)^{|T|−1} f_T = 1+(−1)^{d−1}.      (2)
These formulas address a precise large class in the noncompact-face-space extension suggested immediately after Kalai–Wigderson Conjecture 6, DOI 10.1007/s00454-008-9065-y, 2008 PDF https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf, p5 lines 173–186. The complete ordinary compact-face-space case is in T14725. We do not assert that the definable Euler characteristic is the ordinary singular Euler characteristic of a noncompact Hausdorff face space, whose topology may differ from that of the representative points. We choose an explicit appropriate Euler characteristic for definable geometry; arbitrary nondefinable convex bodies are outside this extension.

## Definable preliminaries

We use only the standard o-minimal Euler-characteristic facts: finite cell decompositions, additivity over finite definable partitions, invariance under definable bijections, multiplicativity and definable Hardt triviality/Fubini. In particular a definable family with each fiber Euler characteristic c has total Euler characteristic c times that of its definable parameter space, by finite definable triviality partition. For compact definable Euclidean sets this equals the ordinary topological Euler characteristic by definable triangulation. These are standard consequences of cell decomposition/definable triviality (e.g. van den Dries, Tame Topology and O-Minimal Structures, Cambridge 1998). All codings and maps below are definable in the original o-minimal structure; no integration-generated centroid functions are required.

## 1. Minimal faces are a definable family

For x∈K, let A_x be the unique face whose relative interior contains x. As in the preceding compact theorem, this is the minimal face containing x. Its explicit membership formula is
   y∈A_x  iff  y=x or [y∈K and there are z∈K, 0<t<1 with x=ty+(1−t)z].
Indeed any such segment lies in K and has x in its open interior, so both ends are in every face containing x. Conversely if y∈A_x and y≠x, the relative-interior property gives a short opposite extension from x within A_x, making x an open-segment point between y and the extension. Consequently the family A_x is definable even for non-exposed faces; no choice of supporting hyperplane is needed.

The dimension k of its affine hull is definable by existence and nonexistence of linearly independent tuples of differences, and the parallel direction E_A=span(A−A) is also definable by a bounded number (at most d) of vector linear combinations. The strata L_k={x∈K : dim A_x=k} are definable and disjoint, and L_k is the union of relative interiors of all k-dimensional faces. The proper-boundary strata partition ∂K.

## 2. A continuous definable unique interior center in each dimensional face

Fix a radius bound B≥0 with ||x||≤B on K (e.g. choose any integer larger than its radius from the origin). For a face A of dimension k≥1 define for z∈A the relative inradius function
   r_A(z)=min_{u∈E_A, ||u||=1} (h_A(u)−u·z),
   h_A(u)=max_{y∈A} u·y.
This is exactly the largest radius of a closed k-ball about z in the affine hull of A that lies in A, by the support characterization of convex sets. Therefore it is nonnegative, positive precisely on relint A, and zero on the relative boundary. It is concave and continuous in z (as the infimum of affine functions with slopes of norm one), and
   r₀(A)=max_{z∈A} r_A(z)>0.
All these functions are definable on the parameterized face family by the compact maximum/minimum definitions, including the unit direction constraints.

Now let c(A) be the unique maximizer over z∈A of
   r_A(z) − [r₀(A)/(2(1+B²))] ||z||².                    (3)
The strictly negative quadratic term makes this a strictly concave objective on A; continuity and compactness give existence and strict concavity gives uniqueness. At any point of maximal relative inradius its value is at least r₀(A)−r₀(A) B²/(2(1+B²))>0, whereas every relative boundary point has objective ≤0. So c(A)∈relint A. For a zero-dimensional face define c(A) to be its sole point.

The center is definable by the unique-maximizer quantifier. It is also continuous under Hausdorff convergence A_n→A within the same-dimensional face family, whether or not this family is compact overall. Indeed the directions E_{A_n} converge to E_A (approximated independent differences as in the preceding compact theorem). When z_n∈A_n converges to z∈A, the joint support functions converge and the unit-direction spheres converge via orthonormal local frames, so r_{A_n}(z_n)→r_A(z) by compact minimization. The maxima r₀(A_n)→r₀(A) follow by choosing near-maximizers and compact subsequences, and by approximating a maximizer in A with points in A_n. The same subsequence argument for the unique objective maximizer (3) proves c(A_n)→c(A).

Thus C_k={c(A_x):x∈L_k}⊂K is definable. Each face has exactly one representative, and two different faces cannot have the same representative since their relative interiors are disjoint. If F_k is Hausdorff compact, the map c:F_k→C_k is a continuous bijection from a compact space onto a Euclidean Hausdorff space and hence a homeomorphism. In this case C_k is compact definable and its geometric Euler characteristic is the ordinary topology Euler characteristic, agreeing exactly with the previous compact theorem.

For other definable codings of faces, the relation of coding equality is definable via equality of the face families A, so the transition to this unique representative coding is a definable bijection. Thus χ_def is independent of the chosen coding in the definable category, not a topological claim about arbitrary noncompact Hausdorff face spaces.

## 3. Euler integration over the relative-interior face layers

The definable map
   L_k → C_k,  x ↦ c(A_x)
is surjective and the fiber over c(A) is precisely relint A by uniqueness of the minimal face. The relative interior of any k-dimensional compact convex face is definably homeomorphic to the open unit k-ball: use any orthonormal frame of its fixed affine direction and radial rescaling from its chosen interior point; the radial endpoint is a definable maximum along a ray. Hence its geometric Euler characteristic is (−1)^k, including k=0 where it is one.

Definable Fubini/Hardt triviality gives
   χ_def(L_k)=(−1)^k χ_def(C_k).
The finite disjoint definable union of all L_k for k<d is ∂K. Additivity and the fact that ∂K is definably homeomorphic to S^{d−1} by radial projection from an interior point give (1). This argument is valid even when a sequence of relative face interiors tends to a point with a different minimal face, and no continuous global face projection is claimed.

## 4. Definable chains and the flag Euler extension

For nonempty T⊂{0,…,d−1}, define the flag parameter set as the product C_i for i∈T subject to the definable containment tests A_{c_i}⊂A_{c_j} for i<j. Thus f_T is well-defined. Consider its product with the open weight simplex of dimension |T|−1. The map to ∂K given by the positive weighted sum of these representatives is definable, and the disjoint union of these maps over all nonempty T is a bijection. Uniqueness and existence follow by the same purely geometric recursion as in the preceding continuous flag theorem, independent of compactness: the represented point lies in relative interior of its largest face; if not the center, its unique ray from that center to the relative boundary recovers the normalized lower-face combination and its highest weight; then descend dimension. Every point is reached and all positive subchains/weights are recovered uniquely. This argument does not require a quotient topology.

By invariance of χ_def under definable bijections, multiplication by the open simplex contributes factor (−1)^{|T|−1}, and finite additivity proves (2). When all dimensional face spaces are compact the flag parameter codings are homeomorphic to compact Hausdorff flag spaces and (2) agrees with the earlier singular-topology flag formula.

In the noncompact case no continuity of the full centroid/center-chain inverse across dimension changes is asserted. Consequently we do not extend the previous rank-selected homotopy complement / Alexander duality statement to this setting merely by a definable bijection. The rank Euler and flag Euler identities here are exact definable-category statements.

## Boundary of claims

This is one natural response to the 2008 paper's suggested extension beyond the compact-face-space setting: it is canonical in the o-minimal definable geometry of K, agrees with the ordinary topology Euler number in their original compact case, and allows genuine degenerating faces in definable examples. It does not assert that the ordinary singular Euler number of every noncompact Hausdorff face space has the same value, nor that arbitrary nondefinable compact convex bodies admit such an Euler integration. The result is separate from the full compact-topology theorem and from H(16,3).
