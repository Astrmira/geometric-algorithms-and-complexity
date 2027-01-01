# Grassmannian chordal p=2 metric topology: full all-scale natural common face skeleton and exact rational critical attachments

Status: analytic all-scale theorem, internal proof audit passed. Generalizes the separately exact projective all-scale Thom theorem to arbitrary classical Grassmannian ranks. Gives actual homotopy model at every scale by a finite, explicit flag-bundle attachment filtration, not merely an inequality or a list of candidate critical values. Individual intermediate flag attachments are not simplified to spheres in general; their exact gluing is specified. This concerns chordal p=2, not intrinsic geodesic p=2 or arbitrary p.

## 1. Statement

Fix F=R,C,H, d=dim_R F, ambient F^r, 1≤m<r. Let P_m=Gr_m(F^r) represented by rank-m orthogonal Hermitian projections. Use normalized or unnormalized chordal metric here explicitly
           d_ch(P,Q)^2=m−tr(PQ)=||P−Q||_F²/2
with real trace for H. Let VR₂,Čech₂ use respectively square root of expected squared pair distance and minimum over P_m of expected squared distance, exactly as Adams–Mémoli–Moy–Wang §3.1/3.2 (primary arXiv:2109.15061, PDF pp.15–18). The original paper uses strict inequality <R, and we also solve closed ≤R. Both finite and all-probability variants.

Let the compact spectral convex body (Fantope)
           D={C Hermitian:0≤C≤I,tr C=m}.
For any C∈D define a=#eig1, c=#eig0, E its residual fractional eigenspace of dimension b=r−a−c. Either b=0 (C itself rank-m projector) or b≥2 with integers
           j=m−a in [1,m],    ℓ=(r−m)−c in [1,r−m],
           b=j+ℓ,  fractional trace=j.
The exact threshold value of that type is
           θ_(j,ℓ)= jℓ/(j+ℓ).
Projectors have threshold0. Define S_R ⊂D to be union of all projectors and every C whose type satisfies θ_(j,ℓ)<R² for original strict R>0, or θ_(j,ℓ)≤R² for closed R≥0. This is also the union of all exposed Fantope faces whose types satisfy the same bound, including their boundaries automatically. At strict R=0 take S_R empty, as original definitions. Then the conclusion is
        VR₂(P_m;R) ≃ S_R ≃ Čech₂(P_m;R)
natural across ALL scales, with exact compatible inclusions and identical models for finite-support and completed versions. At every scale the actual inclusion VR₂→Čech₂ and finite→completed are homotopy equivalences. Thus the only possible persistent changes are the finite rational squared thresholds
             { jℓ/(j+ℓ): 1≤j≤m, 1≤ℓ≤r−m } .
They are exactly the attachment events of the common model; every such distinct value changes the persistent homotopy type in the sense that the inclusion immediately before to immediately after is not an equivalence (see relative Thom groups below). If m=1 this reduces to reciprocals projective phases and the earlier much simpler exact Thom classification.

The common S_R has explicit finite attachment model. At each allowed distinct positive θ, for every (j,ℓ) with that value attach a disk bundle of traceless F-Hermitian endomorphisms of the fractional F^(j+ℓ) tautological bundle over the orthogonal flag manifold of eig1 subspace U of dimension m−j and eig0 subspace V of dimension r−m−ℓ, with residual E=(U⊕V)^⊥. Its real vector rank is
          L_b=b−1+d b(b−1)/2,       b=j+ℓ.
Attach its entire sphere boundary by the radial spectral map into earlier types (explicit formula §5). All types at a tied threshold attach simultaneously along earlier subspace. This is an actual compact pushout of disk bundles over classical homogeneous flag manifolds; all maps specified and no ambiguity of attaching homotopy. Quotient by prior threshold is wedge of the corresponding Thom spaces, so every listed threshold has nonzero relative mod-2 homology. Initially S_R=P_m for R²<1/2 (closed equal1/2 enters first positive types). Finally maximal squared threshold m(r−m)/r, after which S_R=D contractible, with original strict threshold entering only above that value. Intermediate topologies depend jointly on j,ℓ, not only on one rank parameter.

External scope: extends the projective special case of Adams–Mémoli–Moy–Wang, Algebraic & Geometric Topology 24(1), 2024, The persistent topology of optimal transport based metric thickenings, arXiv:2109.15061, §9 question 6 PDF p48 (homotopy types of p-VR/p-Čech of other manifolds). It supplies a full-scale explicit finite homotopy model for all classical Grassmannians in the natural chordal p=2 metric; not a claim the broad question for all manifolds/p is closed. The previous exact projective theorem is
 T16010 (projective p2 chordal exact theorem) .

## 2. First moment, Fantope range and two objectives

For a probability μ on P_m let M(μ)=∫P dμ in D. Fubini gives
  diam₂(μ)^2=m−tr(M(μ)^2).
For Čech choose rank-m projection Q:
  rad₂(μ)^2=m−max_(Q∈P_m) tr(Q M(μ))=m−Σ_(i=1)^m λ_i(M(μ)),
where λ₁≥...≥λ_r. For the last equality diagonalize M in an F-orthonormal basis. Q has diagonal entries in [0,1] summing m, so its weighted sum over λ is maximized by putting 1 on m largest eigenvalues and 0 on the rest; choose their spectral projection. This is Ky Fan's principle with an elementary proof, including H by real trace linearity. Also tr(M²)≤Σ_top_m λ since λ themselves are weights in [0,1] of sum m, so actual VR₂⊂Čech₂.

Every M∈D is a convex combination of rank-m projections. In a fixed eigenbasis the spectral vector lies in hypersimplex {0≤λ_i≤1,Σλ=m}, whose vertices are exactly 0/1 vectors of sum m: any vector with fractional coordinate has at least two (sum integer) and can be perturbed in opposite directions, hence not vertex. Thus spectral convex combination supplies a finite probability. Rather than use a discontinuous eigenbasis choice, we next construct a globally CONTINUOUS section σ:D→finite-support probabilities with Mσ=id, uniformly bounded atom count, preserving exact moments even at every boundary and eigenvalue degeneracy.

## 3. Continuous finite extreme-measure section on the entire Fantope by face-wise chord descent

The minimal face containing C has fixed eig1 U, eig0 V, residual E=(U⊕V)^⊥, fractional trace j and dimension b as above. It is exactly
       F(U,V)={I_U⊕B⊕0_V:0≤B≤I_E,tr B=j}.
To verify face property, equality on U/V is exposed by maximizing tr(P_U C)−tr(P_V C); each term reaches its extremum only when C has the specified identity/zero action there by PSD pairing. C with fractional eigenvalues strictly in (0,1) is in its relative interior. Conversely if any face contains C, it contains all of this F(U,V): for any Y in it, since C is interior relative to this affine space, C−ε(Y−C) also lies in it for sufficiently small ε>0, and the face property implies Y belongs to the original face. Thus minimal face exactly F(U,V). Every proper subface adds at least one fixed eig0/eig1, decreasing b; extreme b=0. The set of points of fractional count≤B is closed by eigenvalue continuity (each condition fewer interior eigenvalues preserved in limits).

For b>0 write center C₀=I_U+(j/b)I_E and W(E) the tracefree Hermitian space supported on E, with ambient real trace inner product; dim L_b>0. The distance from C₀ to every point in relative boundary of F(U,V) is at least min(j/b,1−j/b)≥1/r, because some residual eigenvalue is 0 or1 and Frobenius norm dominates eigenvalue absolute value. Boundary radii along each unit direction u∈W(E) have exact formulas
       R_+(u)=min{ −(j/b)/λ_min^E(u), (1−j/b)/λ_max^E(u) },
       R_-(u)=R_+(−u).
Tracefree nonzero u has both eigenvalue signs. The radii are positive continuous in E,u and b,j (for fixed type), at least1/r and uniformly bounded above since D compact. Thus face density body is a centered radial closed ball under these coordinates.

We define σ by induction on b, with σ(C)=δ_C for b=0. Suppose defined continuously on all smaller b and reproduces each C. At any C of fractional count b choose arbitrary nonzero unit direction u∈W(E). The line through C has two actual boundary endpoints C_+=C+t_+ u and C_−=C−t_−u with t_±>0. Positivity box constraints make t± continuous in C,u within fixed stratum; e.g. on E the positive bound along u is minimum of the PSD bound from B=C|E and the upper bound from I−B. Specifically the former is −1/λ_min(B^(−1/2)u B^(−1/2)) and the latter 1/λ_max((I−B)^(−1/2)u(I−B)^(−1/2)), with signs as written since u indefinite and congruence preserves inertia. The negative bound uses −u. All matrices over associative F and B,I−B positive definite in residual. The normalized chord probability with lower-count endpoint measures is
       ν_u(C)= [t_− σ(C_+)+t_+ σ(C_−)]/(t_++t_−).
It has moment C exactly and finite support by induction; continuous in C,u locally on that stratum.

To avoid choosing a continuous nonzero direction in an arbitrary bundle, use a fixed orthonormal basis v₁,...,v_D in the ambient real Hermitian space. Orthogonally project each v_i to W(E), call w_i, using the continuous orthogonal projector onto residual tracefree subspace (compression by P_E then subtract trace Id_E/b). The sum of squared norms is dim W(E)>0 by orthogonal projection trace. Define
       ν_center(C)= Σ_(w_i≠0) ||w_i||² ν_(w_i/||w_i||)(C) / dim W(E).
This is continuous on the stratum, including w_i=0 (bounded total probability weighted by vanishing factor), finite support, moment C. It may be used near center without any choice of global frame in E.

Away from C₀ define radial direction u=(C−C₀)/||C−C₀|| and ν_radial(C)=ν_u(C). Its positive and negative endpoints are C₀+R_+(u)u and C₀−R_-(u)u with barycentric weights (s+R_-)/(R_++R_-) and (R_+−s)/(R_++R_-), s=||C−C₀||. Choose continuous scalar cutoff w(s) equal 0 for s≤1/(4r), equal1 for s≥1/(2r), interpolate in between. Then set
       σ(C)=(1−w(s))ν_center(C)+w(s)ν_radial(C),
omitting radial term where w=0. It is continuous within each stratum, finite support and exact moment.

Key global continuity at rank-type boundary: suppose C_i of count b tends to C of smaller count, pass to any convergent subsequence of its flag subspaces U_i,V_i (compact flag manifold) and to common integer type a,b,c,j by finite choices. Limit U,V still fixed identity/zero spaces in C; since C has smaller fractional count, the limit C is on the relative boundary of the limiting face F(U,V). Thus C₀,i→C₀, s_i→s=||C−C₀||≥1/r, so eventually w=1. Unit radial direction tends to u, and s=R_+(u) because the limit is its face's radial boundary endpoint. By continuity of radii, positive/outward endpoint C_{+,i}→C, and weight of negative/far endpoint (R_+−s)/(R_++R_-)→0. The positive endpoint lies in smaller-count skeleton, on which σ is already continuous by induction. Therefore σ(C_i)→σ(C). This holds along every subsequence by compactness and finite types, proving full continuity on count≤b. Sequences with limiting same b must eventually have the same integer type (sorted eigenvalue continuity) and their fixed 0/1 subspace spectral projectors then continuous by the separated spectra, so intra-stratum continuity described earlier applies. The induction terminates by count r.

Atom count uniformly finite: each chord has at most two prior measures, center mixture uses at most ambient D directions plus one radial direction, and recursion depth≤r since every endpoint count decreases. Thus an upper bound (2(D+1))^r suffices. Only finite moments and fixed finite ambient basis used, no eigenbasis selection at tie, no randomization or infinite-support dependence. Output is continuous into finite-support probabilities with weak/Wasserstein topology on compact P_m.

This section reproduces every point of D. For ANY moment-defined probability subset, (1−t)μ+t σ(M(μ)) preserves exact moment and finite support (if finite originally), gives strong deformation retraction onto section of corresponding density set. This is the same section for both VR₂ and Čech₂ and all scales, yielding exact natural comparison maps. No strict-only local margin approximation is needed, so closed phase boundaries are included.

## 4. Simultaneous radial recovery of the common good-face skeleton

Write h=m−R² and the two continuous spectral objectives
          f_V(C)=tr C²,        f_C(C)=Σ_top_m λ_i(C).
VR corresponds to f_V>h (strict) or ≥h (closed); Čech likewise f_C. For a face F(U,V) of type (j,ℓ), every point has min objective values at its own uniform center C₀, equal for both:
          f_V(C₀)=f_C(C₀)=a+j²/b,    b=j+ℓ.
For purity this is Cauchy–Schwarz on residual eigenvalues; for Ky Fan, top m consists of a fixed ones plus top j residual eigenvalues, whose sum ≥j times mean j/b, equality iff all residual eigenvalues equal (since 0<j<b). Hence entire face admitted iff its center admitted; center value difference from m is θ=jℓ/(j+ℓ). Both objectives strictly increase along every nonzero radial direction in the face: for C=C₀+s u with s>0,
          f_V(C)=f_V(C₀)+s²||u||²,
          f_C(C)=f_C(C₀)+s Σ_(i=1)^j λ_i^E(u).
Here tracefree nonzero u has top-j sum strictly positive for 0<j<b; order preserved under positive scalar and adding j/b. Thus radial expansion preserves whichever superlevel inequality. In every proper subface, the minimum strictly increases because the center of original face is unique global minimum and excluded from its boundary; equivalently j or ℓ decreases while θ=jℓ/(j+ℓ) strictly increases with each positive argument. Consequently admitted (good) faces are downward closed under taking subfaces. Their union S_R is compact closed because finitely many admitted integer types and each entire face union parametrized over a compact flag manifold, including boundary.

We now give actual strong deformation retraction from either density superlevel onto S_R. Process fractional counts b in decreasing order r,r−1,...,2. At current step, all bad (center inadmissible) types of larger b have already been removed. For each point of exact current b whose face is bad, s=||C−C₀||>0: its center cannot belong to superlevel, since center fails its inequality. Move
        C_t=C₀+[(1−t)s+t R_+(u)] u,    u=(C−C₀)/s,
so at t=1 it reaches relative boundary of a strictly smaller b. Both objective functions increase and this stays in the superlevel; during t<1 still same face interior. For all other points use identity.

Continuity of this simultaneous operation across varying flags and strata deserves detail. Inside a fixed b type, U,V,C₀,u and R_+ vary continuously; center-free domain removes no denominator issue, even when strict threshold equals center value (center itself is not domain). If an affected sequence tends to a lower-b point, pass to converging flags and constant integer type, so limit lies on its limiting face boundary exactly as §3. Then R_+−s→0, and displacement norm ≤R_+−s uniformly in t→0, giving identity at limit. An unaffected sequence of lower b cannot tend to higher b because count≤B skeleton is closed. An unaffected larger-b sequence in the current domain belongs only to GOOD faces; taking a flag subsequence limit gives another such face containing its limiting point, whose minimal face is a subface, necessarily good. Thus such points cannot approach an affected bad point; no discontinuity across that interface. Same-b sequences with changing integers cannot tend to same-b different type by eigenvalue continuity. These checks prove global continuity via metric sequential compactness of flags and finite cases, including at all t. All good faces fixed.

After each step the bad exact current b stratum gone and larger bad never reintroduced. The finite concatenation ends with image S_R and fixes S_R throughout. It proves strong deformation retractions of both density superlevels onto the SAME exact subspace, for either strict or closed convention. Natural comparison: S_R inclusions across scale commute exactly with σ from §3 (same moment section) and with actual VR₂→Čech₂ maps, each objectwise equivalence by the retractions. This proves all claimed finite/completed filtered topology.

Threshold extremal: minimal positive θ at j=ℓ=1 is1/2. Maximum at j=m,ℓ=r−m is m(r−m)/r by monotonicity. Below first no positive-dimensional faces admitted; above last entire D. Equality enters at left endpoint for closed, stays previous structure for original strict. No additional unseen thresholds.

## 5. Exact flag-disk attachment model and nonzero relative changes

For each positive type (j,ℓ), define compact flag base G_(j,ℓ) of orthogonal pair U,V of dimensions m−j, r−m−ℓ, complement E dim b=j+ℓ. Over it W(E) real vector bundle tracefree Hermitian endomorphisms, rank L_b. Its closed unit disk bundle maps onto union of corresponding closed Fantope faces by
   (U,V,0)↦C₀=I_U+(j/b)I_E,
   (U,V,w≠0)↦C₀+||w|| R_+(w/||w||) w/||w|| .
This is continuous including zero, using bounded radii, and fiberwise a homeomorphism onto F(U,V). On disk interior the point has exactly that type with fixed U,V uniquely recoverable from eigenvalues0/1. On sphere boundary it has strictly smaller count, hence smaller θ, because some residual eigenvalue reaches0 or1; if boundary becomes pure type θ=0. Distinct type or flags cannot identify interior points. Any identifications on boundary correspond precisely to their already-existing lower-type matrix C.

List distinct positive thresholds increasingly. Let S_<θ include all types with value strictly below θ and projectors (previous phase), S_≤θ include tied types too. The preceding maps define actual pushout
   S_≤θ = S_<θ ∪_(⊔_(θ_jℓ=θ) S(W_jℓ)) ⊔_(θ_jℓ=θ) D(W_jℓ).
Proof: after gluing boundaries via above exact maps, the quotient maps continuously bijectively onto S_≤θ, since all new interiors distinct and encoded uniquely; domain compact, target Hausdorff, so homeomorphism. Sphere→disk is closed cofibration, so this is also homotopy pushout. Its cofiber S_≤θ/S_<θ precisely wedge of Thom spaces W_jℓ. Each flag base nonempty compact connected, each bundle positive rank, so its mod-2 Thom group in degree L_b is nonzero. Every distinct threshold thus has nonzero relative homology and actual persistent inclusion not a homotopy equivalence. We do not assert unrelated successive spaces cannot accidentally share an abstract homotopy type; the persistence map truly changes. This flag attachment model is finite number of stages, each classical compact manifold/vector-bundle input giving a fully specified geometrical homotopy model.

For m=1, j=1 fixed, ℓ=k−1 gives θ=(k−1)/k and the rank≤k density model, reducing exactly to the earlier one-block Thom homotopy and q-binomial Betti result. For m=r−1 complementary substitution C↦I−C recovers same. For arbitrary m, one may also express admitted skeleton as union of simultaneous two-sided rank bounds rank C≤m+ℓ, rank(I−C)≤r−m+j over the (j,ℓ) downset, since fewer fractional occupied/unoccupied counts imply smaller θ. This makes the new genuinely two-parameter spectral geometry transparent.

Scope reminder: this solves the p=2 chordal metric filtrations via exact finite models, not all p or the geodesic average. It makes no statement about H(16,3), arbitrary metric ball trace algorithms.