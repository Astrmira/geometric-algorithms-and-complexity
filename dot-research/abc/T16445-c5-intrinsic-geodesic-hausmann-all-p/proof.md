# Intrinsic geodesic Hausmann strong deformation theorem, all p including 1 and ∞

## Theorem

Let M be a compact connected smooth Riemannian manifold without boundary, using its intrinsic geodesic metric. For each p∈[1,∞], there exists r_0(M,p)>0 such that at every 0<r≤r_0 both actual p-VR and intrinsic p-Čech metric thickenings of M strongly deformation retract onto the Dirac copy of M, with finite-support and all-Radon probabilities and strict or closed threshold conventions. The same canonical retraction (nearest ambient-mean manifold point for a fixed smooth embedding) works in both families and throughout their small scales.

At closed r=0 the Dirac copy is the entire space; strict zero empty. Connected zero-dimensional M is trivial. This is a genuine intrinsic-geodesic result for the actual M, not a statement about GH-nearby arbitrary metrics. In particular it is consistent with the separate p=1 Latschev counterexamples: the original manifold's small-scale p1 thickening recovers M, but arbitrarily close finite metric spaces need not.

## 1. Uniform radial contraction in a geodesic chart

Choose R>0 uniformly small such that each B(q,2R) is strongly convex, its logarithm chart is defined, and f_q(x)=d(q,x)^2/2 is smooth there with Hessian at least c_0 times the Riemannian metric for some c_0>0, uniformly in q. Existence follows from compactness, positive injectivity/convexity radii, and the squared-distance Hessian identity at the diagonal.

On B(q,R), the negative gradient flow of f_q is exactly
  x_s=exp_q(e^{−s}log_q x), s≥0,
which stays in B(q,R). For x_s,y_s in this ball and l=d(x_s,y_s)>0, their unique minimizing geodesic γ of unit speed stays within the common strongly convex ball. First variation gives
  d/ds (l²/2)
  =l[⟨∇f_q(x_s),γ'(0)⟩−⟨∇f_q(y_s),γ'(l)⟩]
  =−l∫_0^l Hess f_q(γ'(u),γ'(u))du
  ≤−c_0 l².
(The log vectors at the two endpoints have opposite geodesic orientation.) If the points coincide the distance is zero and remains so. Thus every pair distance is nonincreasing as s increases, indeed contracting at least exponentially. Parameter λ=e^{−s}∈[0,1] extends the formula continuously to λ=0, where all points become q. This is exact geometric nonexpansiveness, not an additive approximation.

For joint continuity with moving q and probability support, one may extend the logarithm to a globally continuous tangent-valued cutoff L(q,x), equal log_q x in B(q,R), tapered to zero before the uniform injectivity radius. The global map exp_q(λ L(q,x)) is continuous on compact M×M×[0,1], and agrees with the genuine radial contraction on the relevant supports.

## 2. Canonical coarse center and finite-p concentration

Choose a fixed smooth embedding F:M→R^D. Its compact image has reach τ>0 and global bi-Lipschitz bounds c d_M≤||F(a)−F(b)||≤C d_M, with 0<c≤C. Existence and compact argument as in T16380.

For a probability μ put u=∫F(x)dμ. If μ is admitted at finite p, choose some actual y with expected d_M(x,y)^p≤2r^p (a near witness for Čech or an appropriate point by averaging for VR). Minkowski gives
  (∫||F(x)−F(y)||^p dμ)^{1/p}≤2Cr,
so u is within 2Cr of F(y). For r sufficiently small the nearest projection of u to F(M) is unique and continuous; define q=F^{-1}(π_{F(M)}(u)). Then ||F(q)−F(y)||≤4Cr, and
  (∫||F(x)−F(q)||^p dμ)^{1/p}≤6Cr.
In Čech on compact M a center minimizing expected cost exists; for every actual feasible witness y of cost≤r^p, the same argument improves its ambient distance from F(q) to ≤2Cr. These estimates use only existence of witnesses, not continuous selection.

Fix ρ>0 with 2ρ/c<R. Choose r_0≤τ/(4C) sufficiently small that 2Cr<ρ/4 and (12Cr/ρ)^p≤β_0=1/16. Markov then puts ≥1−β_0 μ-mass within ambient distance ρ/2 of F(q).

## 3. Exact finite-p tail removal

With a continuous scalar cutoff ψ equal1 at distances≤ρ and zero at distances≥2ρ, split μ into near μ_N=ψμ/(1−β) and far μ_F=(1−ψ)μ/β where β=∫(1−ψ)dμ≤β_0. Reduce the far fraction β_t=(1−t)β using the continuous formula
  μ_t=[(1−β_t)/(1−β)]ψμ+(1−t)(1−ψ)μ.
It is valid at β=0, continuous weakly jointly since q varies continuously and the cutoff varies uniformly on compact M, preserves finite support, and ends at μ_N.

For VR, write A=E_{μ_N⊗μ_N}d_M^p, B=E_{μ_N⊗μ_F}d_M^p, D=E_{μ_F⊗μ_F}d_M^p. If β>0, A≤r^p/(1−β_0)^2, and B≥(1−β_0)(ρ/(2C))^p because a near-majority point is ambient ≤ρ/2 from F(q), a far point is ≥ρ, and ambient distance ≤C geodesic distance. Further shrink r_0 so A≤B/4. Then for β'≤β_0 the power energy's derivative as a function of far fraction is
  2[(1−2β')B−(1−β')A+β'D] >0.
Thus removing far mass never increases VR energy.

For Čech keep an actual feasible original witness y. It is ambient within ρ/4 of F(q). Far points cost at least (ρ/(2C))^p, whereas near mean cost to y is ≤r^p/(1−β_0); take r_0 smaller so the latter is strictly less than the former. Removing far mass never increases the cost at that witness. Thus both strict and closed Čech levels are preserved exactly.

At endpoint the near support has ambient distance≤2ρ from F(q), hence is in B_M(q,R). The witness y is likewise in that ball. No exponent restriction beyond finite p≥1 was used.

## 4. Local contraction and p∞ case

Push μ_N along the exact radial contraction of §1 with λ decreasing from1 to0. For VR all pairwise distances do not increase, so the expected pth-power distance does not increase. For Čech contract the original actual witness y by the same radial map; every distance from a moved support point to the moved witness is nonincreasing, preserving its expected cost. At λ=0 the measure is δ_q. The variable-support continuity is covered by the global cutoff extension in §1; pushforward by a jointly continuous compact-domain map is continuous weakly. Finite supports remain finite.

For p=∞, no tail trim is needed. A VR-admitted support has diameter≤r (strict <r), and each point lies within r of any chosen support point. A Čech-admitted support lies in a closed radius≤r ball with actual center (or strict radius <r); the infimum of support radius over compact M is attained because support is compact and center-cost continuous. In either case choose that reference point y; all support points lie in B(y,r), so their embedded coordinates and mean are within Cr of F(y), and q is within 2Cr in ambient distance of F(y). Hence every support point is ambient ≤3Cr of F(q), geodesic ≤3Cr/c, which is <R for sufficiently small r. The witness is local as well. The exact same radial contraction is nonexpansive for all pair distances and witness distances pointwise, so preserves strict and closed ∞ support constraints.

If μ is already δ_x, u=F(x), q=x, every tail cutoff equals one and the radial contraction fixes x. Thus the concatenated homotopy is a strong deformation retraction onto Dirac measures. For finite p it has the same coarse-center and local-contraction formulas on all admitted radii (choose fixed ρ and R); for p∞ the radial stage only. Both support conventions and all forward scale maps in these small initial phases are respected through the common Dirac inclusion.

## 5. Scope and relationship to external questions

Adams–Mémoli–Moy–Wang, AGT 24:1 (2024), §9 Q3 (arXiv:2109.15061, PDF p48) asks a Hausmann-type theorem for p>2 and suggests Hadamard extensions. The preceding intrinsic geodesic result gives a strong deformation version on actual compact connected smooth closed Riemannian manifolds for all p. It also complements the independent extrinsic-chord Hausmann theorem and the new all-p>1 classical Latschev theorem. It does not assert arbitrary closed sets in geodesic spaces or arbitrary Hadamard ambient metrics. No priority claim is made.
