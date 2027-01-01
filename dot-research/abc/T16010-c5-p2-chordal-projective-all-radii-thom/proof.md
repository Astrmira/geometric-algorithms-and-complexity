# Exact all-scale 2-Vietoris–Rips and 2-Čech metric topology of compact chordal projective spaces

Status: analytic all-scale theorem, internal independent audit passed. This is a precise special case of an explicit external open question (p=2, chordal metric on projective manifolds), not a solution for arbitrary p or for the intrinsic geodesic p=2 metric.

## 1. Exact theorem, scale conventions and external scope

Let J be a simple Euclidean Jordan algebra of rank r≥2, unit 1, trace pairing <x,y>=tr(x∘y), primitive-idempotent manifold P. Thus P=FP^(r−1) for F=R,C,H; P=OP² for Albert r=3; rank2 spin algebras yield round spheres. Equip P with the natural normalized **chordal projector metric**
         d_ch(p,q)=sqrt(1−<p,q>)=||p−q||/sqrt2.
It is an ambient Euclidean metric, not the geodesic angle arccos sqrt(<p,q>). This distinction is important for p=2 averages.

For a probability μ on P, let
  diam₂(μ)=(∫∫ d_ch(p,q)^2 dμ(p)dμ(q))^(1/2),
  rad₂(μ)=min_(u∈P)(∫ d_ch(u,p)^2 dμ(p))^(1/2).
Define VR₂ and Čech₂ metric thickenings by these bounded functionals. Both finite-support and all-probability variants use Wasserstein/weak topology on compact P. Let
        t_k=sqrt(1−1/k),  k=1,...,r,     t_(r+1)=∞,
and D_k={C≥0 in J,tr C=1,rank C≤k}. Then:

- With the original Adams–Mémoli–Moy–Wang STRICT inequalities diam₂<R, rad₂<R, a nonzero scale R belongs to unique phase k with t_k<R≤t_(k+1) (k=r means R>t_r). Both metric thickenings are homotopy equivalent to D_k, canonically via a fixed finite-support section. At strict R=0 they are empty.
- For the CLOSED convention diam₂≤R, rad₂≤R, the phases are t_k≤R<t_(k+1). At closed R=0 only Diracs, type D₁=P. All k=r phases are contractible.
- At the same scale the actual inclusion VR₂→Čech₂ is a homotopy equivalence, in both variants and strict/closed conventions. The natural inclusion between finite and completed variants is also a homotopy equivalence. The equivalences compare the WHOLE FILTRATIONS to the same rank inclusion diagram D₁⊂D₂⊂...⊂D_r by exactly commuting natural maps.
- Every successive rank inclusion D_(k−1)→D_k (k≥2) is nullhomotopic. Consequently every positive-degree barcode interval persists within exactly one rank phase (according to strict/closed endpoint convention); every cross-phase map on reduced homology is zero.

Moreover there is an exact familiar finite-dimensional homotopy model of each intermediate rank in the classical projective cases. For d=dim_R F and 1≤k<r, let G=Gr_k(F^(r−1)), E its tautological F-rank-k vector bundle, U(E) the real bundle of traceless F-Hermitian endomorphisms of E. Then
         D_k ≃ Thom(U(E)⊕E_real).                           (1)
The real bundle rank is
         m_k= k−1 + d k(k+1)/2 .
Thus D_k is exactly (m_k−1)-connected (first nonzero reduced mod-2 homology in degree m_k), and its full reduced mod-2 Poincaré polynomial is
         R_k(T)=T^m_k [r−1 choose k]_(T^d),                 (2)
where the Gaussian binomial measures Schubert cell sizes in the smaller Grassmannian. For F=C,H integral homology is all free abelian with the same rank polynomial. For F=R the mod-2 statement is exact; integer topology is completely specified by the Thom model, but no claim of integral torsionfreeness.

In particular for r=3 all intermediate phases are explicitly P then the sphere S^(dim J−2) then contractible. For Cayley OP² they are OP², S²⁵, contractible, with strict thresholds R=1/√2 and sqrt(2/3) at the right endpoint of the previous phase. For RP², CP², HP² same thresholds and the middle sphere S⁴, S⁷, S¹³ respectively. For r=2 there are only P (a sphere) then a contractible phase. For all r, D_(r−1) is the boundary of the full density body, hence S^(dim J−2), consistent with (1).

Primary open-question correspondence: H. Adams, F. Mémoli, M. Moy, Q. Wang, The persistent topology of optimal transport based metric thickenings, Algebraic & Geometric Topology 24(1) (2024), pp.393–447, arXiv:2109.15061, https://arxiv.org/pdf/2109.15061 . The arXiv PDF p48, §9 question 6, explicitly asks what are the homotopy types of p-VR and p-Čech metric thickenings of other manifolds including projective spaces; printed paper has the same question in its open-problem list item (vi). Their definitions §3.1 formulas and §3.2 Definitions 3.3 and 3.5 use exactly the above two averages for p=2 and STRICT R bound; finite-support variants are explicitly included, and all-zero/nonpositive scales defined empty. This theorem completely evaluates the natural chordal projective case for p=2 (including exceptional plane) and the whole filtration; the original broad question also covers other metrics, p, and manifolds, not claimed resolved in full. Their known p=2 Euclidean sphere case is recovered at Jordan rank2 with normalization factor.

For chordal projector geometry on all projective spaces see Cohn–Kumar–Minton, Geometry & Topology 20 (2016), §2.1, https://arxiv.org/pdf/1308.3188, printed PDF pp.4–5, explicitly including the octonionic idempotent formula. The Jordan algebra primitives/trace normalization/positivity used below were developed with primary citations in
 T15950 (Jordan spectral geometry) .
In particular no associative matrix action is used for Albert.

## 2. One moment controls BOTH p=2 functionals

Set C(μ)=∫p dμ. It lies in the closed self-dual cone K of Jordan squares, trace1. Fubini and linearity give exact identities
   diam₂(μ)^2=1−<C,C>=1−Σ_i λ_i(C)^2,
   rad₂(μ)^2=1−max_(u primitive)<u,C>=1−λmax(C).
The last spectral equality follows from C≤λmax 1 and choosing a primitive of its top eigenspace in a Jordan frame. No other higher moment is needed. Every C in density body D_r arises as some finite primitive probability (its spectral expansion). We next construct a CONTINUOUS choice of such a measure, not by discontinuously selecting eigenvectors.

Fix once and for all one Jordan frame p₁,...,p_r (mutually orthogonal primitives summing to 1). For C∈D_r put a=√C via spectral functional calculus, and A_i=P(a)p_i, where P(a)=2L_a²−L_(a²) is the Jordan quadratic representation. It is self-adjoint, maps K into itself, and satisfies P(a)1=a²=C. For invertible positive a it is a cone automorphism: choose its spectral Jordan frame and use the Peirce multipliers a_i² on diagonal and a_i a_j off-diagonal from Faraut–Korányi Prop III.2.2/Thm IV.2.1 (also Zhou–Gowda 2009 Prop4, https://userpages.umbc.edu/~gowda/papers/trGOW07-01.pdf). These multipliers are invertible with inverse P(a^{-1}) also positive. Cone automorphisms map extreme rays to extreme rays, which by spectral theorem are exactly pure primitive rays. For singular a use a+ε1 and limit: A_i is zero or still a positive rank-one element, since normalized positive primitive set is compact (if nonzero limit, normalizing by trace has nonzero denominator). The map C↦√C is continuous in finite-dimensional J, by polynomial approximation to sqrt on [0,1] and spectral theorem.

Let w_i=tr A_i≥0. Define the finite probability
             σ(C)=Σ_(w_i>0) w_i δ_(A_i/w_i).
Weights sum to tr ΣA_i=tr P(a)1=1; every atom is a primitive. This map is continuous in Wasserstein/weak topology, even when w_i→0 since those weighted point terms vanish (test any bounded continuous function). It has at most r atoms and reproduces C exactly:
             C(σ(C))=ΣA_i=P(√C)1=C.                       (3)
Thus the moment map C and section σ form actual strong deformation retraction of any moment-defined subspace of probability measures to σ of the corresponding density subset: interpolate
             μ_t=(1−t)μ+t σ(C(μ)).
The moment stays unchanged, σ(C) fixed, and finite supports remain finite. For compact P every finite-p Wasserstein topology agrees with weak topology, so these are continuous in the variants used in the paper. Convex mixture argument needs no infinite-dimensional ANR, cell approximation or spectral eigenvector choice. In particular the two p=2 superlevel sets above are reduced exactly to density topology, and the section is the SAME at every scale and for both functionals.

## 3. Spectral truncation gives the exact rank threshold and natural filtered homotopy equivalence

Write h=1−R², λ₁≥...≥λ_r≥0 (sum1). Closed Čech₂ corresponds to λ₁≥h and closed VR₂ to purity Σλ_i²≥h. Strict versions use >h. Always Σλ_i²≤λ₁, hence actual VR₂⊂Čech₂. If k<r and R in the prescribed phase, both superlevel sets contain all D_k by
       max λ_i≥1/k,   Σ λ_i²≥1/k for rank≤k.
The phase inequalities ensure strict >h where required.

For any feasible C in either phase k<r, necessarily λ₁>1/(k+1) and hence λ₁>λ_(k+1), since if top k+1 all equal λ₁ their sum gives λ₁≤1/(k+1), impossible. Indeed in the CLOSED phase h>1/(k+1); STRICT phase h≥1/(k+1) and both functionals >h. The purity case implies same λ₁ bound by purity≤λ₁.

For t∈[0,1] set c=t λ_(k+1) and spectrally truncate
         H_t(C)=(C−c 1)_+ / tr((C−c 1)_+),
where positive part max(λ,0) via spectral functional calculus, well-defined continuously even at repeated eigenvalues (polynomial approximation to positive part, or spectral continuity). Denominator positive since c≤λ_(k+1)<λ₁. At t=1 rank at most k, and if C already rank≤k then λ_(k+1)=0, so H fixes it.

Both required spectral functionals are nondecreasing as c grows. Between active-coordinate breakpoints, let m active entries b_i=λ_i−c>0, S=Σ b_i and A=Σ b_i². For λmax after normalization, derivative of b₁/S is (m b₁−S)/S²≥0. For purity after normalization, derivative of A/S² is 2(mA−S²)/S³≥0 by Cauchy–Schwarz. The functions are continuous at all breakpoints, so monotone globally. Thus H_t preserves both strict and closed superlevel constraints. It is a strong deformation retraction onto D_k. For k=r the entire D_r is admissible (purity and λ₁ at least1/r by convexity), so contractible.

Combine this with (3). The actual maps σ:D_k→VR₂,Čech₂ at any radius in the corresponding phase are homotopy equivalences, in both finite and completed variants (by strong retractions or restriction to image). They commute EXACTLY with inclusions across all radii: the same fixed σ evaluated on same C, rank bounds nondecreasing. The inclusion VR₂→Čech₂ also commutes, so 2-out-of-3 gives homotopy equivalence at each scale; finite→completed natural equivalence same. This is stronger than reporting isolated Betti numbers: it is the entire filtered homotopy diagram up to objectwise natural equivalences.

## 4. Exact associative rank-density topology: collapse one contractible block then a vector-bundle Thom space

Assume F=R,C,H, so J=Herm_r(F); all block arguments below are over the associative F, including quaternionic with fixed right-linear convention and conjugate transpose. Let 1≤k<r. Fix a coordinate primitive p₀ and write density matrices in blocks relative to its F-line and F^(r−1):
           C = [[a,z*],[z,B]],  a real, B Hermitian.

Positive semidefiniteness implies B≥0, z∈range(B), and a≥z* B^† z, where B^† inverse on range and zero on kernel. To verify z∈range, for v∈ker B positivity on vectors (s,v) for arbitrary scalar s would otherwise fail: linear real cross term in s could be negative while quadratic term arbitrarily small. Equivalently choose s a suitable small negative scalar multiple of z* v and get contradiction. When z∈range B, block congruence by the triangular map subtracting B^† z times the scalar coordinate completes the square. It gives
        rank C=rank B + (1 if a−z*B^†z>0 else 0).
This elementary Schur complement uses associative Hermitian forms, valid also over H. In particular rank C≤rank B+1 always.

Consider the closed semialgebraic subspace
        Z={C∈D_k:rank B≤k−1}.
It is contractible by linear homotopy C→p₀: at t<1 bottom block becomes (1−t)B of same rank, and positivity holds by convexity, so whole rank≤rank B+1≤k throughout; endpoint p₀. Being a compact semialgebraic pair, Z↪D_k is a cofibration (compatible finite semialgebraic triangulation). Therefore collapsing Z is homotopy equivalence D_k≃D_k/Z: its quotient is the homotopy cofiber, and replacing contractible Z by a point leaves the homotopy type of D_k.

The complement consists exactly of densities with bottom rank k. Let E=range B∈G=Gr_k(F^(r−1)) and let s=tr B>0. Since rank C≤k, the Schur complement is ZERO. Put β=B/s, w=z/s∈E. Then β is positive definite on E of trace1, and a/s=w*β^{-1}w. Conversely ANY such β and vector w give the unique original density
        C = s [[w*β^{-1}w,w*],[w,β]],
        s=1/(1+w*β^{-1}w),
extending β by zero on E^⊥. This is a homeomorphism between the complement and the fiber bundle over G of pairs (β,w). All formulas are continuous where rank B=k; range E varies continuously on constant-rank matrices, its positive inverse continuous in local orthonormal frames, and the inverse formulas recover uniquely.

For each E, the positive definite trace-one β body is the interior of the convex compact density ball on E, with center Id_E/k. Its affine dimension is
        L_k = k−1+d k(k−1)/2
(the k real diagonal entries with trace constraint and d per off-diagonal pair). Identify it fiberwise with full real vector space U(E) of traceless Hermitian endomorphisms, continuously and naturally under every unitary frame change. For k=1 both are a point. For k>1, each unit direction u∈U(E) has λmin^E(u)<0 (trace zero nonzero), and the radial boundary distance is
        ρ_E(u)= −1/(k λmin^E(u)) >0.
It is positive continuous on unit sphere bundle, bounded above and below by compactness. Send vector length ℓ in direction u to β=Id_E/k+[ℓ/(1+ℓ)] ρ_E(u) u, with zero vector=center. This is a homeomorphism of full vector bundle to open β bundle, with inverse radial formula and continuity at zero from bounds. Therefore
        D_k\Z ≅ total space of U(E)⊕E_real.
Since D_k is compact Hausdorff, Z nonempty closed, the quotient D_k/Z is the one-point compactification of that complement (neighborhoods of quotient point are complements of compact subsets of complement, and conversely). The base G is compact, so this one-point compactification is precisely the Thom space of U(E)⊕E_real. This proves (1).

Its real vector bundle rank is L_k+dk=m_k. Over a finite Grassmannian CW model the Thom space has one cell of dimension m_k+j for each j-dimensional Schubert cell, plus basepoint, by the standard Thom cell construction over a CW base (successive disk bundle over cells, trivial on disks). Thus it is (m_k−1)-connected, including real k=1 where m=1 means connected. Mod-2 Thom isomorphism gives exactly (2), using Grassmannian mod-2 Schubert polynomial sum over partitions in k×(r−1−k) rectangle with cell dimension d times partition size. In particular H_m mod2=F₂, so connectivity is exactly m−1 (if more connected, Hurewicz would force that group zero). For F=C,H the real tautological E is oriented and U(E) is oriented: their structure groups U(k) or Sp(k) are connected and act continuously on each real fiber (determinant sign continuous, hence positive). Integral Thom therefore applies, and Grassmannian integral homology is free by its even-dimensional Schubert CW cells. This gives the asserted integral homology ranks and freeness. In the real case no orientation assertion is needed for mod2, the Thom homotopy model remains fully valid.

For k=r−1 Grassmannian base is a point, m=dim J−2, so Thom sphere; for k=1 it recovers original projective P by the rank-one identification. For k=r the density body is convex contractible. In the exceptional Albert r=3, D₁=P=OP²; D₂ is the entire boundary of D₃, because interior means all eigenvalues>0 in the trace-one affine form. D₃ is a convex full-dimensional compact ball of dimension dim J−1=26 by radial normalization about 1/3, hence its boundary S²⁵. Thus all exceptional phases already exact, without an unjustified octonionic Schur complement. Same full-boundary observation gives rank2 spin case directly.

## 5. Rank inclusions null; exact persistence and compatible secondary rank-cofiber

For associative J, rank of C+(positive rank1) is at most rank C+1 by usual matrix-rank subadditivity; for Albert the only nontrivial step is rank1→rank2, where the sum of distinct primitives has rank2 as shown by Newton e₃=0 in
 T15985 (unique rank-two projective line)
 and the same calculation or support containment handles positive scalar multiples (if p,q nonzero, use convex mixture coefficients in the same rank2 face). Rank2→rank3 unrestricted. Thus for any fixed primitive p₀, linear mix
           (1−t)C+t p₀
contracts D_(k−1) into a point INSIDE D_k. This is a nullhomotopy of inclusion, not a contraction of D_(k−1) within itself. Natural rank-diagram equivalences in §3 imply every reduced homology map between distinct phases is zero; within a phase the natural map is identified with identity. Each positive-degree barcode interval is consequently exactly one phase with multiplicity given by (2) or exceptional phases. H₀ single class at every positive scale (all D_k connected) and appropriate strict/closed endpoints.

For additional geometric viewpoint there is an exact relative model before collapsing the one-block Z. Over G_k=Gr_k(F^r) or the Jordan rank-k idempotent manifold, let W_k tracefree Peirce bundle of rank L_k. Every fiber density body is a closed ball by the radial map used above, its boundary rank≤k−1, and its interior gives unique support rank-k idempotent. Therefore D_k is the actual pushout D_(k−1)←S(W_k)→D(W_k), by compact Hausdorff surjection and the unique interior support. In particular D_k/D_(k−1) is Thom(W_k). Since rank inclusion null, the cofiber splits up to homotopy as D_k∨ΣD_(k−1) for connected prior phase. Taking mod2 gives recurrence
     R_k(T)=T^L_k [r choose k]_(T^d)−T R_(k−1)(T)
in associative cases, and the q-binomial partial sum identity yields (2), independently matching the stronger one-block Thom proof. This is an optional cross-check, not needed for the theorem; first rank1 D₁=P, full-rank final D_r contractible. Exact homotopy of inter-phase maps follows directly from nullhomotopy, not merely recurrence.

## 6. Scope and comparison

The geometry uses ordinary projective chordal metric and averages with p=2 exactly. At p=∞, geodesic and chordal thresholds equivalent through monotone distance reparameterization (our earlier first closed endpoint and abstract proof), but for p=2 or any finite p the two average functionals depend on the chosen metric. Do not substitute arccos² into the trace identity. The external 2024 broad question remains outside this precise p=2 chordal projective subcase; no arbitrary p, arbitrary geodesic projective or nonprojective manifolds asserted. The result is does not close free H(16,3).