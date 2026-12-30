# C1 addendum: exact global leading profile on every nonumbilic local surface patch

This is a direct corollary of the finite trace-transfer theorem in `c1_nonumbilic_surface_local_quadratic_universality` and the monograph's prior leading-profile theorem. We do not reprove the latter in this packet.

Fix a C² surface, a nonumbilic point o, the focal ball B0 of the transfer theorem, an arbitrarily small relative open neighborhood U of o, and an arbitrary tolerance eta>0. Let the allowed balls have centers and radii within eta of those of B0, and require them to contain the fixed center c0 of B0. Define H_local(N,r) to be the supremum, over N distinct stock sites in U, of the least number of sites hitting all allowed balls that meet at least r stock sites. Likewise define F_local(epsilon) to be the supremum over finite nonempty stocks in U of the minimal number of stock marks hitting all allowed balls containing at least epsilon of the stock. These are *strong* transversals, not arbitrary weak marks (the common c0 would give a trivial weak mark). H_ax and F_ax denote the corresponding unrestricted planar axis-aligned ellipse benchmarks; H_3 and F_3 denote unrestricted R³ balls.

Every finite planar stock has finitely many distinct ellipse traces. Choose a strict representative for each, shrinking or expanding an ellipse infinitesimally as needed to handle its original finite boundary labels. The local transfer theorem realizes the entire chosen finite table on one N-site stock in U by allowed actual balls. Its actual allowed range family can have extra traces but includes all these old traces; hence

  H_ax(N,r) <= H_local(N,r) <= H_3(N,r),
  F_ax(epsilon) <= F_local(epsilon) <= F_3(epsilon).

Both inequalities hold for all N,r and epsilon, with the same fixed U, eta and focal ball definition. The lower can even use the subclass of positive-quadrant ellipses tangent to both coordinate axes, because that subclass already has the sharp asymptotics.

The current main monograph `paper/geometric-transversals/chapters/09-switch.tex`, Theorem `thm:profile` (Threshold profile), explicitly states the same b=1 sharp asymptotics for R³ balls and planar axis-parallel ellipses, even tangent to both coordinate axes:

  H(N,r)=(1+o(1)) N(1-exp(-ln(R)/r)),  R=N/r -> infinity,
  F(1/R)~R ln R.

Consequently the above sandwich gives

  H_local(N,r)=(1+o(1)) N(1-exp(-ln(N/r)/r)),
  F_local(1/R)~R ln R.

Here the asymptotic variable is R -> infinity, exactly as in the cited theorem; U, eta and the surface are fixed before taking the limit. The cited theorem's relative error is uniform over its stated parameter regimes, and the local benchmark inherits the same bounds by the sandwich. In fact the finite transfer for each N works for arbitrary prescribed positive patch size and eta, even if they shrink with N, since no numerical precision budget is imposed.

The cited theorem also supplies one planar sample of size N attaining its profile simultaneously on any compact subinterval [c_min,c_max] of 0<r/ln R<infinity. Transfer the whole finite ellipse table once, not separately for each r. The resulting one local surface stock inherits all those lower bounds at once and is upper-bounded at every threshold by the unrestricted H_3. Thus the **compact critical-window simultaneous profile** transfers exactly.

This shows that the full unrestricted leading cost, and the precise critical density fraction, occur locally on every smooth nonumbilic surface, even in a tiny patch and with all actual balls in a tiny neighborhood of one focal ball and sharing its center. It does not prove the C1 all-threshold polynomial window on one stock, nor any claim for an exactly fixed common radius or a prescribed coordinate bit budget. The independent exact controls of the underlying transfer are in the preceding packet; this addendum uses the existing leading-profile theorem rather than a new numerical experiment.
