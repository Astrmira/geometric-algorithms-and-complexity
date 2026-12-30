# Quantitatively robust thin-lattice weak piercing: the complete congruent gap in general position for all aspect scales

This fixes the general-position scope restriction in ../c4_lattice_thin_volume_complete_gap/theorem.md. Combined with ../c4_complete_congruent_strong_weak_gap/theorem.md, it proves:

For every sufficiently large R,kappa (without any order restriction), there exists a finite rational planar stock in general position and an actual common ellipse shape of aspect kappa whose **entire** translation/rotation range class has sharp strong net size Theta(R log min(R,kappa)) and weak net size Theta(R), on that **same general-position stock**. The unperturbed lattice stock is used only to construct the weak piercing set; thin queries on the perturbed stock are controlled quantitatively below. This is an existential separation, not a universal O(R) weak upper at unbounded aspect.

## 1. Strict interior residue piercing with a quantitative margin
Use the preceding thin-area argument: any convex K of area<=s/32 containing >=s integer stock points has, within their convex hull, a primitive lattice AP with at least s/25 points on a single lattice row. More specifically those AP endpoints can be chosen among the original selected integer stock points: in the thin Gauss branch choose a row with >=s/25 of them, then take its extreme selected points. For a collinear hull this is immediate. All intervening points are inside their segment.

Take s sufficiently large (say s>=100), and choose q as the largest power of two <=s/100. Then q=Theta(s), and after deleting the two AP endpoints there remain at least q consecutive running parameters, because the AP length is >=s/25>=4q. Every primitive integer direction has an odd coordinate. Thus the fixed ambient grid union

  Q_s={z∈[n]^2: z_x≡0 mod q or z_y≡0 mod q}

contains a strict intermediate point z on this original-stock endpoint segment. It has O(n²/s) points, independent of K. The endpoint deletion is the extra step needed here; it uses no margin for membership of the original selected points themselves.

## 2. Quantitative perturbation estimate
Fix common ellipse semiaxes a>=1, b<=a and allow every center and every orientation. Let each stock atom p∈P⊂[n]^2 move to p' by Euclidean displacement at most

  delta = b/(8 a²).

Use the same fixed weak Q_s from section 1. Suppose an actual ellipse D on the moved stock contains at least s moved labels. Denote by ||.||_D its centered elliptical norm for differences, with unit ball shape having semiaxes a,b. Let c be its center. Each of the corresponding original labels satisfies

  ||p-c||_D <= ||p'-c||_D+||p'-p||_D <= 1+delta/b = lambda.

Thus all these original labels lie in the concentric dilate D^+=c+lambda(D-c). If area(D)<=s/64, then lambda²<2 (since a>=1), so area(D^+)<=s/32. Apply section 1 to D^+ and the original selected labels. It gives z∈Q_s strictly between original integer stock endpoints p0,p1 on a primitive AP inside their convex hull, hence z is an integer point at Euclidean distance at least 1 from each endpoint.

Write z=(1-t)p0+t p1, 0<t<1, and f(x)=||x-c||_D². The polarization identity for the positive definite quadratic form yields exactly

  f(z)=(1-t) f(p0)+t f(p1)-t(1-t)||p1-p0||_D²
      <=lambda² - ||z-p0|| * ||p1-z||/a²
      <=lambda²-1/a².

Here the norm inequality uses the largest semiaxis a, and t(1-t)||p1-p0||² equals the product of the two Euclidean endpoint distances since z is between them. With delta/b=1/(8 a²), we have lambda²-1/a²=1-3/(4a²)+1/(64a^4)<1. Thus z is strictly inside the **original actual query D**, not just its enlarged comparison ellipse. This proves a uniform robust weak net for the thin-area complete ellipse class, under genuine arbitrary independent perturbations of all stock labels within delta. It needs neither nondegenerate query margins nor a compactness-only argument.

## 3. Application to all HS aspect and R scales, including GP
Use the base P, n, r, R0, alpha and copies from the preceding complete-gap packet. All actual congruent ellipses share a=2n, b=a/kappa. Let s=ceil(alpha r/32) for copies, as in the thin-volume packet. Every globally heavy query contains at least s labels in one copy. For kappa/R0>=1024 pi/alpha, its area pi R0 r/(2 kappa) <=alpha r/2048 <=s/64. The robust lemma thus applies to each translated copy after any perturbation of size at most delta, giving O(n²/s)=O(R0) weak points per copy. In the bounded-ratio regime kappa/R0<1024 pi/alpha, the previous fence proof gives O(kappa)=O(R0) points per copy and is also stable under a small displacement because every copy remains in its covering square. Hence both regimes have the uniform total weak O(R).

The designated HS lower-bound actual ellipses and the pairwise-disjoint heavy grid-row ellipses have strict inside and outside incidences with the original integer stock. They are finite families; choose perturbations small enough to preserve all these strict traces and separation of translated copies (their ellipses remain unchanged). For clarity the original included points have normalized axial norm <=sqrt(2)/4<1/2 in the chosen base ellipses, and off-row points have transverse norm >2, so the explicit delta above already allows ample margin in these particular families. The copies may be separated before perturbation by fixed spare clearance >4a.

Within the product of these nonempty small neighborhoods one can choose distinct rational points in general position: exclude the finitely many coordinate-coincidence and collinearity polynomial zero sets, whose polynomials are nonzero on the full product space; their complement is dense open and rational tuples are dense. If desired one may use a finite rational coordinate grid of side sufficiently small inside each neighborhood with more choices per variable than the sum of degrees of the forbidden polynomials, which gives the same conclusion by the elementary grid polynomial lemma. This construction preserves the full-class weak upper and both lower families on the same GP rational stock. The strong upper remains the local VC bound O(R log R0); the disjoint heavy rows give weak Omega(R), and HS gives strong Omega(R log R0), exactly as in the preceding packets. Since R0=Theta(min(R,kappa)), the sharp asserted orders follow for every sufficiently large R,kappa.

## 4. Independent exact robust controls
The Fraction replay includes an explicit boundary-crossing hard case: an original integer endpoint lies outside the true ellipse, its shifted copy is strictly inside, yet an original intermediate residue-grid point remains inside the actual query by the exact squared-norm polarization identity. It additionally tests seeded small rational individual displacements on several orientation banks, exact Gauss-row extraction and the definite quadratic margin estimate. The proof, not these finitely many random shifts, supplies uniform coverage and the generic perturbation guarantee.
