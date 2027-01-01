# Flow-polytope sign decomposition and exact integral link homology of arbitrary coupled chains

## Theorem (general diagonal circulation cone)

Let G be any finite directed multigraph with a directed cycle. For each arc e there is a real variable x_e. Let C_G={x: the vector (x_e²) is a nonnegative circulation on G}; its transverse radial link L_G is obtained by adding Σ_e x_e²=1. Let P_G={t≥0: t is a circulation, Σ_e t_e=1}. Write E for the full arc set, and for J⊆E let A_J be the simplicial complex of S⊆J for which the directed subgraph with arc set (E\J)∪S is ACYCLIC, using the void complex if already E\J has a directed cycle. All reduced groups over Z, with augmented conventions H̃_{−1}({∅})=Z and the void complex having zero groups.

Then
  H̃_q(L_G;Z) ≅ ⊕_{∅≠J⊆E} H̃^{|J|−q−2}(A_J;Z).
This is an exact integral chain decomposition plus combinatorial Alexander duality, not a heuristic from Euler characteristics. It also applies to arbitrary diagonal signed incidence equations when coefficients can be scaled to an ordinary circulation matrix. No claim every such abstract cone has an actual sphere realization.

## Proof by sign-cell chains

Coordinate squaring gives L_G as quotient of P_G×{±1}^E, where the sign for e is forgotten exactly on face {t_e=0}. The map by signed square roots is a continuous bijection from this compact quotient to the link and hence a homeomorphism. Since every face of P_G is cut out by some coordinate zero equalities (the only inequalities are coordinate nonnegativities), for each nonempty face F write S(F)={e:t_e>0 on relint F}. The inverse image of relint F has one cell per sign assignment on S(F). Each cell closure is an embedded copy of F; its boundary attachments restrict signs on smaller faces, so this is a finite regular CW complex even if P_G not simple and some coordinate faces redundant.

Orient each copy of F by the same orientation of the corresponding polytope face, independent of sign. Its cellular chains are
  C_q(L_G)=⊕_{dim F=q} ⊗_{e∈S(F)} Z⟨+,−⟩.
For a face inclusion G⊂F of codimension1, the boundary restriction forgets the sign coordinates in S(F)\S(G), mapping either + or − to 1 there, with the polytope incidence sign. Make the unimodular independent change of basis e⁰=+, e¹=−−+. The forgetful map now sends e⁰→1, e¹→0. Tensor decomposition labels each basis vector by J⊆S(F) (coordinates in difference basis e¹). The boundary preserves J when nonzero. Consequently the cellular complex is a direct sum, over J⊆E, of the relative chain complex
  C_*(P_G,P_J), where P_J=⋃_{e∈J}{t_e=0}.
Indeed a face F survives relative quotient precisely when no e∈J is identically zero on it, equivalently J⊆S(F). A face contained in the union of coordinate faces is contained in one of them: its relative interior cannot lie in a finite union of its proper faces.

For J=∅, the summand is H_*(P_G)=Z in degree0. For J≠∅, the relative groups H_q(P_G,P_J) identify with H̃_{q−1}(P_J) by contractibility and augmented conventions. The coordinate-face cover of P_J has all nonempty finite intersections convex polytope faces, hence its nerve is homotopy equivalent by the finite nerve theorem for subcomplexes (equivalently apply barycentric subdivision and the standard homotopy-colimit nerve proof). The nerve K[J] has I⊆J as a face iff P_G can set t_e=0 for all e∈I. A nonzero nonnegative circulation on a finite digraph exists exactly when the digraph contains a directed cycle: one direction put equal positive weights on a cycle, the other follow positive incoming-to-outgoing edges repeatedly, which balance ensures. Hence K[J]={I⊆J: E\I contains a directed cycle}. This is exactly the simplicial Alexander dual of A_J on ground set J: I∈(A_J)^* iff J\I∉A_J, equivalently (E\J)∪(J\I)=E\I contains a cycle. For clarity, combinatorial Alexander duality in this finite setting follows directly by complementing oriented simplices: the relative simplicial chains of full simplex Δ^J modulo K[J], basis faces I not in K, correspond to augmented cochains of A_J on complementary faces J\I, with boundary corresponding to cochain coboundary up to the standard complementary ordering sign. Therefore H̃_{q−1}(K[J]) ≅ H̃^{|J|−q−2}(A_J). This also handles empty nerve/void by augmented chain convention. Taking direct sums proves the stated theorem.

## Exact chain specialization: all integral Betti degrees

Take the actual selected-ball incidence chain theorem of the previous packet. For k gadgets, there are 13k+1 variables; multiply alternating row equations by −1 to make the shared variable enter adjacent equations at opposite signs, and orient the common chain from vertex1 to vertexk. As shared ports in an interior gadget have opposite signs, all shared arcs point consistently along the chain. Add a root vertex *. The private variables are parallel bundles of arcs A_i:*→i and B_i:i→*, with multiplicities
  a_1=7, a_i=6 for i>1;
  b_k=7, b_i=6 for i<k.
The k−1 shared variables are individual arcs e_i:i→i+1. The equations are exactly circulation conservation at nodes i; root conservation redundant. Thus the arbitrary chain selected zero-layer link is L_G for this directed multigraph.

For each word w=(w₁,…,w_k)∈{A,B,C}^k let C mean both private bundles A_i and B_i. Define c(w)=#{i:w_i=C}, a(w)=1 if w₁ includes A else0, b(w)=1 if w_k includes B else0, τ(w)=#{i<k:w_i includes B and w_{i+1} includes A}. Then
  H̃_q(L_G;Z) is free abelian, with rank equal to the number of these words satisfying
  q=6k+5c(w)+a(w)+b(w)+τ(w)−1.
In particular **total reduced Betti number exactly 3^k**, top degree12k rank1, and every degree not represented by a word vanishes. The actual selected germ has free factor R^(4k+11), so local homology of the full selected realization germ shifts these degrees by 4k+12. For k≤3 this also holds for the actual COMPLETE Delaunay local realization germ by earlier dual exact full-hull proofs. For arbitrary larger k only selected incidence germ is proved.

### Parallel arcs can be compressed exactly

If a bundle of parallel arcs intersects J in a nonempty proper subset, then any e in that intersection is a cone vertex in K[J]: since another parallel arc is kept outside J, deleting e cannot alter the existence of any directed cycle. Thus that summand has no reduced homology. Only J that contains a whole bundle or none need be considered. For A_J with whole bundles selected, each bundle's vertices are parallel copies with interchangeable effect on cycles. If one copy is present in an acyclic extension, adding another cannot create a new directed cycle. All copies therefore have cone links on each other whenever they are vertices; alternatively, if one is a ghost (singleton forbidden) all are ghosts. Removing duplicates preserves homotopy type. The elementary justification for removal is that if link(v) is a cone on w, the star of v is attached to deletion(v) along this contractible subcomplex, so deletion is homotopy equivalent (or explicitly pair faces containing v without w with those also containing w). Repeating reduces the homology calculation to a single vertex per selected bundle, but |J| in the degree shift is still ORIGINAL number of arcs.

### Classification of acyclic extension complexes on directed chain

After compression, the only directed simple cycles are paths *→i→i+1→...→j→* for i≤j. Fix arbitrary J among the 2k private bundle types and k−1 edge types, with unselected types fixed present. A_J consists of optional type subsets whose joining fixed types is acyclic. If neither private type at some node is optional, their 2-cycle is fixed, so the complex is void and contributes no reduced cohomology. Therefore at every node the optional choices must be A-only, B-only, or both C.

Claim: A_J is homotopy equivalent to a sphere S^{c−1} (augmented S^(−1)={∅}) iff every chain edge e_i is optional exactly when B_i AND A_{i+1} are optional. Otherwise it is void or contractible. Here homotopy equivalence with empty sphere is interpreted through augmented complex, not an extra point. We prove by induction from left endpoint. If fixed arcs already form a cycle, A_J void. The base one-node case is immediate: A-only with B fixed (or vice versa) gives ghost single option and {∅}; both optional forms two isolated vertices =S⁰.

For length≥2 analyze first node; every cycle through B₁ has to use A₁, and every cycle using e₁ has to start through A₁.

* A₁ optional but B₁ fixed (word A): A₁ is ghost, since its addition creates a 2-cycle. In its absence e₁ can never create a cycle. If e₁ optional, e₁ is a cone vertex and complex contractible; this is exactly the forbidden status (B₁ not optional). If e₁ fixed, delete this irrelevant old first node and e₁, leaving precisely the remaining chain complex. No suspension.

* A₁ fixed but B₁ optional (word B): B₁ is ghost. Distinguish e₁ and A₂. If e₁ fixed and A₂ optional, A₂ is completely redundant because fixed A₁ reaches node2 through fixed e₁. Any cycle created by A₂ would already exist via that route. Therefore A₂ cone (unless void). If e₁ optional and A₂ fixed, e₁ is redundant for the same reason reversed: any cycle using e₁ already possible via fixed A₂; so e₁ cone. These are precisely mismatch cases e₁ optional iff A₂ optional failing. If both e₁ and A₂ fixed, old A₁ pathway redundant, remove first node leaving remainder. If both optional, e₁ and A₂ are interchangeable sources to node2: a cycle using one may use the other instead, never requires both. If ghosts, e₁ can simply be deleted; otherwise link(e₁) cone on A₂, so delete e₁ by homotopy equivalence. After deletion, old A₁ no longer reaches node2, yielding exactly remainder. No suspension.

* Both A₁,B₁ optional (word C): if fixed rest is already cyclic, the whole complex void. Otherwise deletion of A₁ is contractible as B₁ is completely free (cannot complete cycle without A₁). The star of A₁, if A₁ an actual vertex, is a cone; its intersection with deletion is link(A₁). That link is the preceding case B with A₁ fixed and B₁ forbidden, i.e. the same acyclic extension conditions with ghost B₁ ignored. If A₁ ghost, deletion is the whole complex and contractible. If A₁ exists, the union of two contractible subcomplexes along the link is homotopy equivalent to suspension of link via the cofibration/homotopy-pushout description; if link={∅}, the union has two contractible components and gives S⁰. If link nonempty contractible, suspension contractible. Thus the same exact edge-status condition as B, but add one suspension. This contributes one to c.

These cases recursively test the local edge condition and expose exactly one suspension per C. If mismatch gives void or contractible at any stage, earlier cone/suspension cases do not create nonzero reduced homology from it. If no mismatch, end at base sphere, proving the claim. All homology is integral and torsion-free.

For good word w, |J| before compression equals 6(k+c)+a+b+τ, and its unique reduced cohomology generator is at degree c−1. The general flow theorem gives a unique corresponding link generator at q=|J|−c−1, giving stated formula. The good J are distinct because the private bundle selection itself encodes the word; all are nonempty. This proves exactly 3^k generators and no others.

## Closed polynomial and transfer matrix

The reduced Betti polynomial is
  Q_k(t) = t^(6k−1) (t,1+t^6) M(t)^(k−1) (1,t)^T,
  M(t) = [[1,1+t^5],[t,1+t^6]].
Indeed weight C by t^5, first A-bearing choice by t, last B-bearing choice by t, and transition from any B-bearing choice to A-bearing choice by t. States A and {B,C} aggregate because only B-bearing affects next transition, and terminal B and C are equivalent. Thus normalized R_k=t^(1−6k)Q_k satisfies R_{k+2}=(2+t^6)R_{k+1}−(1−t)R_k by characteristic polynomial of M. At t=1 gives Q_k(1)=3^k. Examples:
 k=1: 2 t^6+t^12.
 k=2: 3t^12+t^13+4t^18+t^24.
 k=3: 4t^18+4t^19+10t^24+2t^25+6t^30+t^36.
 k=4: 5t^24+10t^25+t^26+20t^30+12t^31+21t^36+3t^37+8t^42+t^48.
These exactly agree for k=1,2,3 with independent earlier topological pushouts, and directly enumerate finite chain acyclic complexes in native controls. The arbitrary-k theorem does not rely on those checks.

## Scope and cross-domain interpretation

The general flow-cone integral formula connects diagonal geometric stress quadrics to directed graph acyclicity complexes and combinatorial Alexander duality. Its special chain applies to real affine-GP selected-ball families, not only abstract cones. It establishes exponential growth in local Betti complexity even under this rigid one-dimensional coupling architecture, with precise distribution and no torsion. It does not prove universality for arbitrary directed graphs, arbitrary realizable coupled graphs, or that extra nonchosen cells are absent at all lengths. It does not imply a complexity-theoretic algorithm.
