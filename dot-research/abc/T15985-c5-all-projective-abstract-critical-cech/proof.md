# Exact first critical closed ABSTRACT Čech homotopy of every compact projective space

Status: full analytic homotopy theorem, internal independent audit passed. Extends the separate real-projective endpoint proof to complex, quaternionic and octonionic spaces. This is not the finite/complete metric Čech topology: the latter has a finite-dimensional sphere-bundle model proved separately.

## Statement and normalization

Let P=FP^n, F=R,C,H, n≥1, or P=OP² (n=2,d=8). Put d=dim_R F; angular standard metric normalized to diameter π/2, true closed ball radius R. Let K_R be the ordinary abstract intrinsic Čech complex, all points as vertices and finite faces contained in an actual closed radius-R ball, with weak CW geometric realization. Let P¹ be any fixed projective line S^d embedded in P, and 𝔠=2^aleph0.

For all 0<R<π/4, K_R≃P. At first critical R=π/4 and n≥2,
       |K_R| ≃ (P/P¹) ∨ (wedge_𝔠 S^(d+1)) ∨ (wedge_𝔠 S^(2d)).       (1)
For n=1, there is just one line P itself and the answer is wedge_𝔠 S^(2d), the known-in-this-line abstract hemisphere theorem. For real n≥2 both sphere dimensions coincide at2, recovering (P/P¹)∨wedge_𝔠 S² from the independent Heim endpoint theorem. For OP² specifically P/P¹≅S¹⁶ from the 0,8,16-cell structure, so the answer is wedge_𝔠 S⁹ ∨ wedge_𝔠 S¹⁶ (the one extra S¹⁶ absorbed by continuum cardinality). Meanwhile its finite-support Wasserstein endpoint is 24-connected, with top degree68, illustrating a drastic distinction between abstract and metric constructions.

At radius exactly zero the abstract realization is a discrete set of points, whereas the metric thickening at zero is P.

External correspondence: Mark T. Heim, Metric thickenings and group actions, MSc thesis 2020, Question6.0.1 PDF p42/printed p35, https://api.mountainscholar.org/server/api/core/bitstreams/7d984ed2-45ec-4ff2-834d-afb9b41ba9ca/content , asks homotopy types of RP^n abstract Čech at larger scales. Formula (1) recovers the exact first closed endpoint (their radius=1/8 when great-circle length1); arbitrary larger radii still not answered. The same external question is Question 6.1 in Henry Adams, Mark Heim, and Chris Peterson, Metric thickenings and group actions, arXiv:1911.00732v2 (2020), PDF p15. No Rips or metric-all-radii claim.

## 1. Spectral geometry of witness sets and unique projective lines

Use primitive-idempotent coordinates in the simple Euclidean Jordan algebra J (Hermitian F-matrices in associative cases, Albert in octonionic case), as justified in the previous comprehensive packet
 T15950 (Jordan first-threshold theorem) .
Closed endpoint cap inequality for primitives p,u is <u,p>≥1/2 in trace inner product. For any nonempty face σ define its actual compact witness space
       W(σ)={u primitive: <u,p>≥1/2 for all p∈σ}.
It is semialgebraic, compact, nonempty. For a finite σ its support rank is the rank of the support idempotent of Σ_(p∈σ)p. This gives minimal Jordan face F_e containing σ, as proved there by zero cone pairings, and rank is nondecreasing under inclusion.

For σ of support rank≥3 the witness space W(σ) is contractible: full convex set of density witnesses τ on the positive cone of trace1 has unique principal primitive whenever feasible, because largest eigenvalue≤1/2 would force every support primitive into the rank≤2 spectral face of eigenvalue exactly1/2. Spectral upper inequality
       <τ,p>≤λmax<u,p>+(1−λmax)(1−<u,p>)
gives the principal primitive as a true witness. Mixing τ toward u is a retraction of the convex body onto W(σ), hence W(σ) contractible. All singleton witness spaces W({p}) are also contractible (quadratic projection toward p, below).

Any TWO distinct primitives p,q belong to exactly one rank2 face. Here is a short self-contained algebra check valid even in Albert. Set x=p+q∈K, α=<p,q>. Traces of powers are tr x=2, tr x²=2+2α and tr x³=2+6α (expand Jordan powers by bilinearity and use trace-form associativity <a∘b,c>=<a,b∘c>, p²=p, q²=q). The third elementary symmetric spectral coefficient via Newton identities is
      e₃(x)=((tr x)^3−3 tr x tr x²+2 tr x³)/6=0.
Nonnegative eigenvalues imply at most two positive eigenvalues. Rank1 is impossible for distinct p,q: in rank1 face both normalized primitives would coincide. Thus rank x=2, and its support e is the unique minimal rank2 face; any other rank2 face containing p,q contains that one and equals it by face chain rank. The same assertion for rank2 simple algebras is immediate if r=2 (only one such face). Hence every support-rank≤2 simplex of size≥2 lies in one unique projective line P_e={p primitive in F_e}; singleton p belongs to every line containing it.

For any such P_e, if σ⊂P_e has a genuine ambient witness u, then the rank-safe Jordan compressions
       C_e(q,u)=P(e+q(1−e))u / tr(P(e+q(1−e))u), 0≤q≤1
from the prior proof preserve primitiveness and all pairings >=1/2 with p∈σ. Indeed numerator pairs with p unchanged and denominator =<e,u>+q²<1−e,u>∈[1/2,1]. At q=0 witness lies in P_e. So ambient faces contained in P_e are exactly the intrinsic endpoint Čech complex of that actual line. Their witness spaces can all be compressed within their ambient W, uniformly and continuously as u and q vary for fixed e. For singleton W({p}) use e=p; compression retracts to p.

Bloch sphere relation P_e≅S^d, x=√2(p−e/2), gives cap dot threshold nonnegative. Hence the subcomplex K_e consisting of faces contained in P_e is the closed abstract hemisphere complex of S^d. By independently established theorem
 T15795 (abstract closed hemisphere theorem)
 it has homotopy type wedge of exactly continuum S^(2d).

## 2. The global witness-resolution space E is homotopy equivalent to P

Let K=K_(π/4) and define E as the topological realization of its witness diagram. Explicitly take one block W(σ)×Δ^σ for every nonempty simplex and glue its product faces through obvious inclusions W(σ)⊂W(τ) for τ⊂σ. Use the weak adjunction (compactly generated) topology. Setwise E consists of (u,b), where b is an abstract finitely supported barycentric combination with all support labels in the cap about u. The projections to P (u) and |K| (b) are continuous on each product block and hence continuous globally. On finite label subcomplexes this space is the compact closed incidence subspace of P×a finite simplicial complex, with exactly the usual product subspace topology: finite compact gluing maps continuously and bijectively to that Hausdorff incidence set. These finite spaces also control continuity of maps that use finitely many extra labels on each block.

For precision, E is the homotopy colimit of the diagram W over the reverse nonempty face poset of K with maps W(σ)→W(τ) when τ⊂σ. To see equivalence/actual standard model, barycentrically subdivide every Δ^σ: a chain σ₀⊂...⊂σ_k has maximal simplex σ_k, and on its relative interior barycentric support is exactly σ_k. The homotopy-colimit simplex over this descending chain has space W(σ_k)×Δ^k, with matching face maps, giving precisely the subdivided block construction. The usual realization of this poset diagram has no nontrivial degeneracies needed. All W are compact semialgebraic (finite CW type). We use standard basic homotopy-colimit facts: objectwise homotopy equivalences induce homotopy equivalence; homotopy colimits commute with homotopy pushouts, as follows by double realization of mapping cylinders; the homotopy colimit of the constant point diagram is the order complex. These facts apply to small set-indexed diagrams of compactly generated spaces of CW type; no locally finite or countable restriction on the abstract vertex set.

Projection E→P is a homotopy equivalence with explicit inverse independent of infinitely many labels. Because radius π/4>0, choose a fixed finite set of centers p₁,...,p_M whose strictly OPEN caps at that radius cover compact P, and continuous partition of unity φ_i supported within these caps. Section sends u to (u, b(u)=Σφ_i(u)p_i). Each center with positive weight is within the cap about u by metric symmetry, and section is continuous via finite incidence topology. For arbitrary (u,b) deform linearly b→(1−t)b+t b(u), preserving its witness u. This stays inside E and is continuous: on each original product block its image uses only its finitely many labels together with the fixed M labels, so the finite incidence chart proves continuity there, and weak gluing (or compactly generated adjunction with interval) proves global continuity. It fixes the section and gives strong deformation retraction onto P. In particular E≃P even though map u↦the abstract one-vertex point u is generally NOT continuous; the finite-label section was necessary.

The analogous proof works for E_e, the subspace restricted to simplices of K_e but still with all ambient witnesses. Compress every witness toward Peirce face e by §1, keeping b fixed. Uniform positivity for all support constraints and continuity on product blocks give deformation retraction onto the line-witness resolution, and the finite open-cap argument in that line identifies it with P_e. Moreover projection E_e→P becomes homotopic to the actual inclusion P_e→P under this equivalence. Let E_p=W({p}) over each singleton. It is contractible.

## 3. Collapse low-rank witness fibers via a homotopy pushout

Let K₂⊂K be the subcomplex of simplices of support rank≤2, and E₂ its witness resolution. For each face σ, define diagram W₂(σ)=W(σ) on rank≤2 and empty otherwise, and diagram I₂(σ)=point on rank≤2 and empty otherwise. Rank≤2 is downward closed, so these are legitimate diagrams over the reverse face poset, with natural transformations to W and the constant points respectively. The objectwise homotopy pushout of W←W₂→I₂ is objectwise equivalent to the strict pushout diagram W' equal to point on rank≤2 and equal to W(σ) otherwise. The natural map to W' is an objectwise equivalence: at rank≤2 one arrow was identity, and at all other objects the source of gluing is empty. Every W'(σ) is contractible by §1, so hocolim W'≃|K|. Taking homotopy colimits of the diagrams (which preserve this homotopy pushout) proves
           |K| ≃ hPushout(E ← E₂ → |K₂|).                 (2)
This avoids claiming the closed caps form an infinite good cover, and explicitly retains the low-rank exceptional witness topology until the correct pushout.

## 4. Decompose the low-rank spaces into line pieces, carefully gluing shared vertices

Index all projective lines e as a DISCRETE set. For distinct lines their common point sets have at most one point, by unique line through any two (§1); their simplex resolutions therefore meet either on one point fiber E_p or are disjoint. Every singleton belongs to some line, since any primitive extends to a frame and choose one other primitive. Define disjoint unions
         A=⊔_p E_p,          B=⊔_(e,p∈P_e) E_p,           C=⊔_e E_e.
The maps B→A forget e, B→C include point witness fibers in specified line resolution. Then E₂ is the actual pushout A←B→C. This is true setwise by the intersections just shown and topologically by the identical weak gluing of its product simplex blocks (continuous map out iff continuous on all such blocks). The same assertion for K₂ holds with
         A'=⊔_p {*},         B'=⊔_(e,p∈P_e){*},           C'=⊔_e |K_e|,
and the analogous maps.

Both these ordinary pushouts compute homotopy pushouts, because B→C and B'→C' are closed cofibrations. Here is an explicit NDR verification valid for uncountably many point fibers. On each line piece let M(b) be the maximum barycentric weight over its finitely supported b. It is continuous on weak simplices, between0 and1, and equals1 precisely at a vertex. The set of all point fibers (or all vertices in K_e) is closed, has disjoint coproduct topology since every block meets finitely many vertex fibers and gluing inside each fiber is the usual compact topology. On neighborhood M(b)>1/2 there is unique largest-weight vertex p₀. To get a genuine global NDR homotopy, choose a continuous cutoff θ(M) with θ=0 for M≤1/2, θ=1 for M≥3/4. When M>1/2 apply b↦(1−tθ(M))b+tθ(M)p₀; below use identity. This is continuous on each product block, across equality M=1/2 by θ→0 and finite-label topology, preserves witness u in E_e, fixes all point fibers, and at t=1 retracts the open neighborhood M>3/4 into those fibers. A suitable NDR function is min(1,4(1−M)), with zero locus exactly fibers and u<1 iff M>3/4. Thus the pair is a closed NDR pair, hence cofibration. The disjoint union over all e is the same property. K_e argument identical without witness coordinates. This proves the pushout claim.

Maps A→A', B→B' forget u and are homotopy equivalences (disjoint unions of contractible W({p})), and C→C' is witness projection, giving a commuting map of pushout diagrams. Therefore by invariance and pasting of homotopy pushouts
     |K₂| ≃ hPushout(A ← B → C')
           ≃ hPushout(E₂ ← C → C').
The maps from C and E₂ here agree up to the canonical pushout homotopies; can see by writing double mapping cylinders and pasting along the shared central object. Substitute in (2) and paste again:
       |K| ≃ hPushout(E ← C → C')
            ≃ hPushout(P ← ⊔_e P_e → ⊔_e |K_e|).           (3)
The left maps are actual projective-line inclusions up to the explicit homotopies of §2; right maps are maps from spheres S^d to the corresponding |K_e| after choosing the individual equivalences E_e≃P_e. No unverified global family continuous over a Grassmannian is used: this is the ABSTRACT complex, and the line indexing here is discrete because it is incidence gluing over distinct simplex label sets.

## 5. Evaluate the pushout

Each |K_e|≃wedge_𝔠 S^(2d) is (2d−1)-connected (d≥1), so each map P_e≅S^d→|K_e| in (3) is nullhomotopic. The disjoint-union map is homotopic to constants, choosing one nullhomotopy per line (no continuity condition across their discrete index). Thus (3) becomes P with a cone on every included projective line, and one |K_e| attached at each cone apex. Attaching those based connected CW complexes at different apex points is, up to homotopy, wedging all to a common basepoint: choose individual paths to the fixed basepoint in the connected cone space and homotope the discrete union of attaching-point maps. This is again a homotopy pushout, so no locally finite indexing assumption. Each line contributes a continuum wedge S^(2d).

For n=1 only one line P itself; coning its identity contracts the base, leaving exactly one |K_e|. For n≥2, all embedded lines have homotopic inclusion maps after parametrizations by one fixed S^d. Indeed the connected identity component of the relevant compact automorphism group acts transitively on lines: SO(n+1) in real case (transitive on 2-planes even if orientation of the 2-plane must be changed with complement), SU/Sp in complex/quaternionic, and compact connected F₄ on Albert rank2 idempotents by complementary primitive transitivity. Choose a group element sending fixed line to each line and a path of group elements from identity, thereby parametrizing and homotoping inclusions. Attach the first cone along P¹. Its inclusion is a closed smooth submanifold cofibration, so resulting homotopy cofiber is P/P¹. Each of the remaining cone attaching maps is now nullhomotopic, because it was homotopic in P to the first line inclusion. Attach all those cones along constants after individual homotopies; they give one wedge S^(d+1) per remaining line. There are exactly continuum lines for n≥2 (compact positive-dimensional line manifold; no more than continuum since finite coordinate representation). The total number of S^(2d) wedge summands is also continuum (nonempty continuum per line, at most continuum times continuum). Combining yields (1). In OP² the fixed projective line can be taken as the actual 8-skeleton from Lackmann arXiv:1909.07047 §3.3, so P/P¹≅S¹⁶.

## 6. Strict smaller abstract radius

At 0<R<π/4 write h=cos²R>1/2. Every W_R(σ) is contractible: full convex density-witness body retracts to principal primitive by spectral inequality
       <u,p>≥[h−(1−λ)]/(2λ−1)≥h
as in the Jordan packet (λ>=h>1/2). The same finite open-cap section yields E_R≃P, since strictly positive R allows finite interior cover. The reverse face diagram W_R→constant point is objectwise homotopy equivalence, so E_R≃|K_R|. This gives smaller-radius result. At zero this section is unavailable and the abstract complex is discrete, as explicitly stated.

Boundary conventions: actual CLOSED cap used at π/4 throughout. This theorem is for weak abstract geometric realization, not Wasserstein topology, not open threshold, and not all larger scales. It relies on the independently proved exact full abstract hemisphere type and rank-safe Jordan identities; no priority claim or assertion of completed/full external Heim question beyond this endpoint.