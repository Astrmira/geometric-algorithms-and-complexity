# Exact homotopy of closed hemispherical Wasserstein Čech thickenings

Status: proved by compact proper-map and finite-support domination arguments; independently audited before archival. Distinguish this result from the infinite abstract CW nerve, which has a completely different type at exactly the same radius.

## Theorem

Let k>=2 and equip the unit sphere S^{k−1} with geodesic distance (equivalently for topology the Euclidean chord distance). Let X_fin be the space of finite-support probability measures whose support is contained in SOME closed hemisphere, with the 1-Wasserstein topology. Let X be the same space with all Borel probability measures allowed. Thus X_fin is the ordinary intrinsic closed Čech metric thickening at **angular radius π/2**, and X is its Wasserstein completion. Write D=k(k+1)/2. Then the inclusion X_fin→X is a homotopy equivalence and
   X_fin ≃ X ≃ S^{D+k−2}.
In ambient rank k=2, this is S³; in rank k=3, S⁷; in rank k=4, S¹². For k=1 the space is S^0 directly.

By contrast the infinite ABSTRACT simplicial nerve (finite simplices with the weak CW realization) at the same exact radius is the continuum wedge of S^{2k−2}, by the independent packet T15795 (full sphere closed half-radius abstract nerve). Thus even the degree of the homomorphism-detectable topology differs, not just the number of spheres. In particular the canonical set bijection from abstract realization to the finitely-supported Wasserstein thickening is not a homotopy equivalence at this closed endpoint.

For any strictly smaller positive closed intrinsic radius, and also for the open intrinsic π/2 thickening (finite support, or all measures whose support actually lies in an open hemisphere), the mean-normalization homotopy gives S^{k−1}. Indeed a support witness u has <p,u>≥cos r>0 for r<π/2, so mean m nonzero and normalized mean w=m/||m|| lies in the same ball; multiplying by probability weights and interpolating to δ_w preserves the support condition. For the open hemisphere case the strict positive integral gives the same conclusion, since the support itself is compact and actually contained there. The Dirac embedding is a section, and these straight probability homotopies are continuous in Wasserstein topology. This locates the exact first closed half-sphere phase; no all-radii classification is claimed.

## 1. The compact incidence quotient and two maps

Write P=P(S^{k−1}) for the compact metrizable space of Borel probability measures on the sphere, with the weak/Wasserstein topology (equivalent on compact metric spaces). For fixed μ define the symmetric second-moment matrix
 C(μ)=∫pp^T dμ(p).
It is PSD with trace 1, and the map is continuous. Let B={C PSD : tr C=1}; this is a compact full-dimensional convex body in the affine hyperplane of dimension D−1, hence homeomorphic to a closed (D−1)-ball by radial projection about I/k. Its boundary is exactly the singular matrices.

For a unit u let H_u={p:<u,p>≥0}. The incidence space
 E={(u,μ)∈S^{k−1}×P : supp μ⊂H_u}
is closed and compact: the condition is exactly ∫max(−<u,p>,0)dμ=0, a continuous function of (u,μ). Its projection to μ is precisely X, compact and closed in P. Every μ∈X is a limit of finite-support measures from the same hemisphere (finite partitions with mesh tending to zero), so X is the completion of X_fin.

Let Y={μ∈X : det C(μ)=0}. Since u^T C u=∫<u,p>²dμ, the kernel of C is exactly the orthogonal complement of span(supp μ). Thus every measure with singular C automatically belongs to X, with support in its proper linear image space. Form E' by identifying all witnesses (u,μ) above each μ∈Y to ONE point, leaving witnesses distinct above μ∈X\Y. Concretely E' is the image of
 (u,μ) ↦ (μ, det(C(μ)) u)
in P×R^k. This continuous map identifies exactly the stated equivalence classes; compactness implies that its image topology is the quotient topology. In particular E' is compact metrizable. The two spaces X and E' are path-connected for k>=2, because E is path connected: at fixed u mix any μ to δ_u, then move the Dirac along a path of u.

Define the finite-dimensional quotient
 Q=(S^{k−1}×B)/~,
where all (u,C) with a fixed singular C are identified, and there are no other identifications. The radial parametrization of B around I/k identifies this quotient with S^{k−1}*S^{D−2}: at radial coordinate 0 the second sphere direction disappears, at radial 1 the first sphere direction disappears. Thus Q is homeomorphic to S^{D+k−2}. It is compact metrizable (also realized by (C,det(C)u)).

There are two continuous maps from E', induced by
   F_X:(u,μ) ↦ μ ∈ X,
   F_Q:(u,μ) ↦ [u,C(μ)] ∈ Q.
Both respect the singular-witness identifications. They are proper because the domain is compact and targets Hausdorff. We will prove both are homotopy equivalences.

## 2. Every fiber is contractible and locally contractible

For F_X, if C(μ) singular, the fiber is one point. Otherwise its fiber is the nonempty spherical set of all u with <u,p>≥0 on supp μ. It is a spherical convex cone section containing no antipodal pair, since a pair ±u would force u perpendicular to the spanning support. In fact it is contained in a strict hemisphere: let m=∫p dμ; for every witness u, u·m=∫u·p dμ>0, because the integrand is nonnegative and positive on some positive-mass neighborhood (full rank excludes all zero). The continuous function u·m has positive minimum on the compact witness set. Therefore radial affine chart to m·x=1 identifies the whole witness fiber with a compact convex set. It is contractible and locally contractible, including singleton/degenerate cases.

For F_Q above a nonsingular matrix C and a specified u, the fiber is exactly the set of all μ with this second moment and support in H_u. It is nonempty: diagonalize C as Σλ_j v_jv_j^T, select each unit axis sign v_j lying in H_u, and use weights λ_j (zero weights omitted). It is compact and convex, since the moment equations linear and the support condition closed convex. Thus contractible and locally contractible in the measure topology (Wasserstein balls are convex as follows immediately by mixing transport couplings). For a singular C, the fiber in E' is simply all μ with that moment, which are automatically supported in the proper range of C, and all their witnesses have been identified; it is again a nonempty compact convex set. This also proves surjectivity of both maps.

The acyclic-fiber Vietoris–Begle theorem would already give the sphere's Čech cohomology, but we prove enough local regularity and CW domination to get the entire actual homotopy type.

## 3. Covariance-weighted projection operation

Given a real linear map L:R^k→R^k, define the probability transformation T_L(μ) whenever tr(L C(μ) L^T)>0 by sending each p with Lp≠0 to Lp/||Lp||, giving it weight ||Lp||² times its original mass, and normalizing by the total tr(L C L^T). Points with Lp=0 contribute zero. This is continuous jointly in L and μ on positive total: against any continuous test function g, the integrand ||Lp||² g(Lp/||Lp||) extended by 0 at Lp=0 is jointly continuous, uniformly so on compact parameter subsets. For invertible L the old support in H_u is carried to H_{L^{−T}u/||L^{−T}u||}. For singular L the transformed measure is supported in the proper image of L and belongs to X automatically. In either case if μ originally had support in a proper linear subspace, T_L(μ) remains so (linear map cannot increase that span). These statements also hold for finite support.

## 4. Local contractibility of X and E'

We prove the standard local contractibility condition needed for Smale's theorem: in every neighborhood of any point there is a smaller neighborhood whose inclusion into the larger one is nullhomotopic. All contractions below are continuous families defined on a sufficiently small neighborhood and remain in the desired larger neighborhood.

### Singular μ0

Let W=span(supp μ0), a nonzero proper subspace (trace1 ensures nonzero), and set L_t=(1−t)I+tP_W, 0≤t≤1, with P_W the orthogonal projection. For t<1 L_t is positive definite invertible; t=1 is the projection. The transformation T_{L_t}(μ) is defined for every μ sufficiently near μ0 and all t: its total is at least ∫||P_W p||²dμ, which is 1 at μ0 and stays uniformly positive nearby. It fixes μ0 at every t. At t=1 all transformed supports lie in W. Follow by the convex mixture to μ0, which stays supported in W. For X this is a contraction of a sufficiently small neighborhood within any given larger neighborhood by joint continuity and compactness of the parameter t.

For E', the identical construction keeps the transformed witness L_t^{−T}u/||...|| while t<1 and the measure full rank; for a singular transformed measure the witness coordinate is already collapsed. At t=1 simply forget the witness, because the output second moment is singular. This gives a jointly continuous homotopy on E' near μ0: for t<1, it descends from the continuous map on E, since all originally singular fibers remain singular; as t→1, the encoded witness det(C(T_{L_t}μ)) times its unit vector tends to 0, so the image in P×R^k converges continuously even if the unit witness itself does not. This also establishes continuity across singular μ for t<1. Convex mixture at the end within W stays in the collapsed singular locus. It fixes the collapsed point μ0 along the whole path, so continuity gives arbitrary small neighborhood contractions in E'.

### Full-rank μ0 in X

Let m0=∫p dμ0 and v=m0/||m0||. By §2 every possible original witness u has <u,v>>0, with uniform lower bound δ>0. Upper semicontinuity of the compact witness set follows from closedness of E: for μ→μ0 every witness of μ is arbitrarily close to some original witness (otherwise take a convergent subsequence and use closedness). In particular all witnesses of sufficiently close μ satisfy <u,v>≥δ/2.

Fix an arbitrarily small α∈(0,1/2) and define the continuous support shift g_s(p)=(p+s v)/||p+s v|| for 0≤s≤α. For any witness u of μ close to μ0, this shift preserves H_u, so pushes μ through X. After decreasing the neighborhood of μ0 further, every possible witness u of μ is within η<αδ/4 of some original witness u0. For each p in supp μ0, <u,p>≥−η. Hence <u,p+αv>≥−η+αδ/2>0. Thus the shifted μ0 and shifted μ have a common actual supporting hemisphere H_u. In particular their convex mixture belongs to X. Make a three-stage contraction: shift μ by +α v, mix to the likewise shifted μ0, then undo the shift of μ0 to μ0. This operation is continuous and does not require choosing u; its existence is only used to show each actual intermediate measure has a valid hemisphere. The shift is uniformly small in Wasserstein when α small, and mixture stays close to μ0 since Wasserstein balls are convex; pick α and the initial neighborhood to ensure the entire contraction stays inside any prescribed neighborhood of μ0. It need not fix μ0 at intermediate times, which is not required for local contractibility/LC^n.

### Full-rank point (u0,μ0) in E'

Away from singular C the quotient E' simply equals E. For u sufficiently near u0 there is a continuous choice of rotation R(u) close to the identity carrying u to u0 (e.g. the short-plane rotation, continuous also at u=u0, with R(u0)=I). Interpolate along the corresponding short rotation, transporting μ and the witness jointly; this preserves actual containment. Then mix the transported μ to μ0, both supported in the fixed H_{u0}. Because both have positive definite moments after restricting to a small full-rank neighborhood, every convex mixture remains full rank. Rotations are isometries and close to identity, so the whole homotopy can be kept arbitrarily near (u0,μ0). This proves local contractibility of E' also at full-rank points.

Thus both X and E' are locally contractible compact metric spaces. The quotient Q is an ordinary sphere.

## 5. Finite-support domination gives CW homotopy types, without an unproved infinite-dimensional ANR claim

Choose a finite open cover of the unit sphere by very small spherical caps of angular radii <π/4, and a continuous nonnegative partition of unity φ_1,...,φ_N subordinate to the cover. For each μ let
 λ_j=∫φ_j(p)dμ,    b_j=∫φ_j(p)p dμ.
If λ_j>0 then b_j≠0, because its dot product with the corresponding fixed cap center is at least a fixed positive constant times λ_j. Define
 A(μ)=Σ_{j:λ_j>0} λ_j δ_{b_j/||b_j||}.
This is jointly continuous in μ, as each λ_j and b_j is continuous and terms with λ_j→0 contribute vanishing weight. It has at most N atoms. Every closed hemisphere containing supp μ also contains every output direction (nonnegative inner products integrate to a nonnegative value), and the original linear support span contains every output direction. Therefore the homotopy (1−t)μ+t A(μ) preserves every original hemisphere and preserves singular rank whenever initially singular.

It follows first that A:X→X_fin is a homotopy inverse to the inclusion, since both homotopies obtained by restricting this interpolation preserve finite support when the input has finite support. The completed X and E' both are homotopy dominated by compact finite-support subspaces X_N and E'_N with at most N atoms, using the same interpolation; for E' keep each original u fixed on the homotopy, and descend to the quotient since initial singular support remains singular. Continuity at new singular outputs is immediate from the encoding det(C)u.

We verify that X_N and E'_N are compact semialgebraic spaces up to homeomorphism. Represent a measure with at most N atoms by weights in the closed N−1 simplex and N unit sphere points (allow zero weights/repetitions). Its polynomial moments up to degree max(2,2N−1) embed this measure space in a finite-dimensional Euclidean space: for two supports their union has ≤2N distinct points; each one is isolated on that union by a product of at most 2N−1 linear functions taking 1 at that point and zero at the other designated point, so equal moments imply equal mass at every union point. Compactness shows this is a homeomorphism onto its image. The allowed hemisphere support condition is semialgebraic in weights, points and an auxiliary unit u: if λ_i>0 require u·p_i≥0; then quantify existence of u. By the Tarski–Seidenberg projection theorem the moment image X_N is compact semialgebraic. For E'_N append the coordinates det(C)u from the concrete quotient encoding; these are polynomial in the finite representation, including collapsed singular cases, so its image is likewise compact semialgebraic. Hence each has the homotopy type of a finite CW complex by finite semialgebraic triangulation.

A space homotopy dominated by a CW complex has CW homotopy type, by the classical mapping-telescope argument: if i:A→X and a:X→A with i a≃id_X, the alternating telescope of a and i is homotopy equivalent to Tel(i a)≃X and to Tel(a i); replacing the self-map of the CW complex A by a homotopic cellular map makes the latter telescope a CW complex. Thus both X and E' have CW homotopy type. This argument is supplied because local contractibility alone in infinite-dimensional compact metric spaces does NOT generally imply ANR or CW type.

## 6. Two proper maps give full homotopy equivalence

Apply Stephen Smale's *A Vietoris mapping theorem for homotopy*, Proc. AMS 8 (1957), 604–610, main theorem: a proper onto map between path-connected locally compact separable metric spaces whose domain is LC^n and whose fibers are LC^{n−1} and (n−1)-connected induces isomorphisms on π_i for i<n and surjects in degree n. Primary source https://webhomes.maths.ed.ac.uk/~v1ranick/papers/smale3.pdf . Our domain E' is compact metrizable locally contractible (hence LC^n for every n); both targets are path connected compact locally contractible; every fiber contractible locally contractible by §2. The proper onto maps F_X,F_Q are therefore weak homotopy equivalences in all degrees.

Each space has CW homotopy type by §5 or is a sphere. Whitehead's theorem applied via CW models upgrades these particular maps to actual homotopy equivalences. Consequently
 X_fin ≃ X ← E' → Q ≅ S^{D+k−2}
is the promised full homotopy equivalence zigzag. No inference from merely contractible fibers without local hypotheses, no unverified infinite-dimensional ANR assumption, and no reliance solely on Čech cohomology.

## 7. Literature boundary and exact comparison

- Adams–Adamaszek 2017 arXiv:1503.03669 Theorem 9.7 is the full circle CLOSED ABSTRACT simplicial Čech theorem, not the Wasserstein version.
- Adams–Mémoli–Moy–Wang, *The persistent topology of optimal transport based metric thickenings*, AGT 24 (2024), 393–447, https://msp.org/agt/2024/24-1/agt-v24-n1-p11-s.pdf ; Theorem D establishes p=2 Euclidean sphere Rips/Čech metric thickenings, not our p=∞ closed intrinsic half-radius case. Section 7 and introduction distinguish the poorly known further p=∞ sphere types and open vs closed inequality; Appendix A questions concern different Morse approaches. The equality result here need not preserve ordinary persistence diagrams with endpoint decorations forgotten; a single exact scale discrepancy is consistent with zero interleaving distance.
- Recent *Vietoris thickenings and complexes of manifolds are homotopy equivalent*, arXiv:2512.23108, https://arxiv.org/abs/2512.23108 (check exact current version), concerns OPEN Vietoris covers. Its open-cover hypothesis does not apply to the exact closed hemisphere phase. Our result supplies an explicit strong contrast at the closed endpoint.
- John Bush thesis proposal 2019 (primary author material), https://people.clas.ufl.edu/henry-adams/files/JohnBush_ThesisProposal2019.pdf p9, explicitly reports inability to prove analogous homotopy for circle Čech metric thickenings via trigonometric moment curve. Focused later searches found full circle Rips metric thickening results, not a primary exact higher-dimensional closed Čech half-radius theorem. This proof does not use the moment-curve method or claim an exhaustive priority check.

These are ordinary sphere/ball geometry results and remain separate from free finite H(16,3).