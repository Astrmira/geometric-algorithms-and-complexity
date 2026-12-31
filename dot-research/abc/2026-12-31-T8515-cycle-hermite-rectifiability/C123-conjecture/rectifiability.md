# Conjecture: rectifiability precludes a persistent full-log fixed-law ball-net coefficient

**Unproved beyond ambient-volume, atomic and elementary special supports.** This is intentionally a strong natural conjecture, not a proposed benchmark or a restatement of a missing parameter bound.

Let \(\mu\) be a fixed probability on Euclidean \(\mathbb R^3\) of the form
\[
 \mu=\mu_{\rm atom}+\sum_{d=1}^3 \mu_d,
\]
where the atomic part is countably supported and each \(\mu_d\) is absolutely continuous relative to \(d\)-dimensional Hausdorff measure on some countable union of embedded \(C^2\) \(d\)-dimensional submanifold charts. The charts, density and curvature need not have uniform regularity constants; overlaps can be resolved into measurable disjoint component pieces. Query radii and centers are unrestricted: all ordinary closed balls (or all ordinary open balls).

**Conjecture.** For support-point measure strong nets,
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,
\]
and for iid actual labels \(P_N\), almost surely,
\[
 \lim_{M\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\;N/k\ge M}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0.
\]
One could eventually ask for a genuinely coordinate-free variant formulated via approximate tangent planes and tangent measures of countably rectifiable densities, but this \(C^2\) version already makes a strong geometrical prediction.

## Why this would be a deep structural distinction

It would identify a barrier for the fixed-law C1 question that is not mere ambient-dimensional counting: ordinary rectifiable volume, area and length could each have difficult intersections, but none could sustain the complete logarithmic coefficient. A fixed distribution achieving that coefficient would then force positive mass outside ordinary rectifiable components. Cylinder-type loglog lower bounds are consistent with the conjecture; they show that a two-dimensional density need not be linear and that the precise sublog law may depend on curvature.

A proof would link range searching, measure-theoretic tangent geometry, and the instability of nearly tangent spheres, suggesting that C1 full-log stock constructions must exploit increasingly singular distributions rather than smooth geometric support alone. It does not decide arbitrary finite C1 stocks or short-bit C2 by itself. A counterexample would be comparably revealing: full-log geometric complexity could live at area-typical points of a genuine smooth curved surface, invisible even to the ordinary tangent plane and to finite local density. It would force a new account of higher-order curvature contact and multiscale persistence.

## Existing proved cases and finite-piece reduction

The ambient \(d=3\) case was proved in c1_absolute_continuity_no_full_log and refined in c1_density_adaptive_volume_defect. That argument requires actual three-dimensional mass in inward grid cells and **cannot** be transplanted blindly to surface measure, where a tangent ball may miss all inward ambient cells.

The purely atomic case is elementary. For any \(\epsilon>0\), choose finitely many atoms carrying mass at least \(1-\epsilon\) and buy their support points. In an iid sample buy one label at each such atom if present. Every ball missed by these choices has only residual labels; by SLLN their count is at most \(2\epsilon N\) eventually almost surely. The generic fixed-VC ball net on the residual has at most \(C\epsilon R\ln(2+R)\) labels, and the finitely many purchased atoms cost \(O_\epsilon(1)\). The measure variant is identical without probability. Taking \(\epsilon\downarrow0\) gives both conjectured limits for atoms. Repeated labels at the same atom cause no problem.

If both limits hold for every fixed law on a single compact \(C^2\) embedded patch with density bounded above and below relative to its natural area/length/volume, they also hold for the full countable-mixture conjecture. For any fixed \(\epsilon>0\) use measurable mass exhaustion to retain finitely many such bounded-density compact chart pieces and finitely many atoms, leaving residual mass at most \(\epsilon\). A piece may have an arbitrary measurable domain inside its compact chart; bounded positive density is required on that domain, not on unused chart space. Assign overlaps disjointly. This is possible by countable chart exhaustion and density truncation. The finite list of nonzero positive-mass components has count \(m\). Any ball of mass at least \(1/R\) either contains residual mass at least \(1/(2R)\) or contains mass at least \(1/(2mR)\) in one component. The latter component uses its own normalized law, with effective ratio at most \(2mR\) times its positive weight, hence its contribution is \(o(R\ln R)\) as \(R\to\infty\), for this fixed collection. The residual generic VC net costs \(O(\epsilon R\ln(2+R))\). For sample prefixes the analogous split uses absolute thresholds \(\lceil k/2\rceil\) and \(\lceil k/(2m)\rceil\) (a finite list of atoms can be hit directly). Component labels can be treated as iid subsequences of the corresponding fixed normalized law: use independent latent component tags for the mixture if necessary. The number in each component divided by \(N\) tends to its positive mass by SLLN, so for \(k\) growing and \(R=N/k\to\infty\), the component effective ratios are comparable to \(R\) up to fixed factors. Bounded \(k\) is handled by \(\tau_k\le N=kR\). Each component almost-sure all-prefix result therefore applies uniformly on large original prefixes. The residual count is at most \(2\epsilon N\) eventually. Union the finite nets and then take \(\epsilon\downarrow0\) along a countable sequence, yielding both statements.

## Principal difficulty and current research focus

Even on one bounded positive-density curved \(C^2\) patch, a genuine near-tangent ball can cut a strip or an extremely thin nonlocal cap. At a point \(p\) the tangential first derivative of squared distance may vanish, and the Hessian restricted to the surface can lose rank at a focal radius. The local planar approximation of the *point positions* does not give a uniform replacement for the sign pattern of arbitrary spherical ranges. Thus one must control genuine distance-function contact, anisotropic derivatives and possibly curvature degeneracies in the low-dimensional density geometry, not just use ambient-volume grid arguments. Fixed radii, compact radius palettes, and unrestricted radii are different problems; the conjecture is the last, strongest one.

No evidence threshold, test count, or proof route is part of the statement. This note is speculative outside the explicitly proved cases above.
