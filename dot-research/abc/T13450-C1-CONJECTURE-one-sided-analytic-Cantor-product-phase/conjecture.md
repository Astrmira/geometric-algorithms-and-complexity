# Conjecture: the one-sided/two-sided phase separation on fixed analytically embedded Cantor products

This is a discovery-track conjecture, not a proved theorem. No evidence threshold or finite verification is proposed as part of the conjecture.

## Exact statement
Fix an integer base b>=3. Let K_b be the binary deleted-digit Cantor set
          K_b={sum_(j>=1) xi_j b^(-j): xi_j in {0,1}},
with its independent fair-bit probability measure lambda_b. Let F be a single fixed real-analytic injective regular immersion of a neighborhood of the compact K_b x K_b into R³. Write mu=F_*(lambda_b x lambda_b), supported on this particular analytically embedded product; there is no absolute-continuity assumption with respect to surface area, and F may be nonumbilic, highly curved or of high fixed analytic complexity.

For ordinary single Euclidean balls write tau_mu(epsilon) for the minimum number of chosen support points hitting every actual ball of mu mass at least epsilon. Conjecture

         limsup_(R->infinity) tau_mu(1/R)/(R ln R) = 0.          (C1)

The stronger empirical form is conjectured as well: for one infinite iid sequence of points of this same fixed law, writing P_N for its N-point prefix, almost surely

  lim_(R0->infinity) limsup_(N->infinity)
      sup_{integer k between 1 and N, N/k>=R0}
        tau_k(P_N)/((N/k) ln(N/k)) = 0.                         (C2)

(The inner supremum is over the displayed increasing-R empirical regimes; this explicit definition avoids interchanging fixed-R and joint limits.) Both statements concern one-sided ordinary-ball membership only, with a strong net drawn from the support or actual sample. A compact neighborhood condition makes analyticity genuinely uniform locally at the Cantor support; a data-dependent or scale-dependent immersion is not in scope.

The conjecture does not propose any specific sublogarithmic rate, nor claim that ordinary-ball nets are always linear on these singular supports.

## Why this is conceptually different from merely restating C1/C2
Packets250–251 prove a contrasting two-sided result: every local analytic nonumbilic surface admits some analytically embedded binary Cantor product of exactly this general kind (base and null-coordinate scales chosen once) whose **actual spherical-shell** strong-net minimum has the full R ln R order for its fixed law at all small masses, and whose actual iid prefixes have the full minimum{N,R(1+ln R)} profile at all thresholds almost surely. In 251 even the two shell radii approach a fixed finite ordinary tangent-sphere radius on each surface. Thus analyticity, codimension, control of scale, singular dimensional structure, and the existence of true curved geometry alone cannot preclude the logarithmic entropy. The proposed decisive distinction is one versus two sides of the same signed sphere-power function on a fixed, independently generated fractal product.

This is a potential intrinsic phase separation in geometric sampling, not an assertion that all finite ball stocks have small nets. An arbitrary sequence of finite stocks can depend on the threshold, and a fixed law with deliberately assembled sparse hard scales or a nonanalytic Whitney-flat embedding can evade the fixed product structure. It also does not follow from packet247: that theorem excluded exact binary rectangle incidence for a fixed analytic map of the *query* coordinates and a special table, whereas C1/C2 quantify over every ordinary ball on a fixed analytic *data* embedding.

The usual finite-VC upper gives a finite normalized coefficient. The proposed zero coefficient says that no fixed analytic Cantor product can sustain the leading logarithmic penalty of one-sided balls at indefinitely small scales, even though introducing a second radial boundary immediately can.

## What a real resolution would explain

A proof would give a structural obstruction to a natural high-overlap route to free C1/C2: one cannot merely put the two independent digit streams onto any fixed analytic three-dimensional surface and hope that ordinary sphere caps extract their full logarithmic overlap complexity. This would leave arbitrary short-bit finite re-embeddings or more singular/non-product laws open, and direct constructive search toward genuinely different mechanisms.

A counterexample would be comparably valuable. A positive fixed-law leading coefficient for actual single balls on such an explicit product embedding would identify a way for spheres' one-sided geometry to exploit the same digit hierarchy without the inserted second boundary. If it also held uniformly across polynomial thresholds or critical iid samples, it could directly produce a C1 or C2 constructive bridge. The counterexample need not have anything recognizably like the exact PT table; any genuine ball incidence on the stipulated law with positive normalized limsup would refute the conjecture.

## Mechanisms worth investigating, not proved evidence

* Near a regular query contact the sphere-power Taylor function has a finite-dimensional analytic family structure. In the two-null-direction construction of 251 the annular band selected integer first-difference scale and avoided pure half-integer scales exactly. A one-sided inequality cannot impose that same simultaneous band; nevertheless another sign pattern might produce an equally hard family. This is a geometric distinction to study, not a proof of the conjecture.
* On a product Cantor measure, extremely thin near-contact strips may match many digit pairs only for special affine-slope resonances. A quantitative inverse theorem connecting rich near-line intersections to a small palette of digit-scale slope structures could be useful. For normalized slope away from 0, infinity and +/-1, a sufficiently large base gives very few children crossed in one 2-by-2 parent; the difficult regime is the accumulation of near-resonances at deep levels, where simple volume or branching counting is not enough. This invites work with additive combinatorics, entropy of digit transducers and fractal intersection theory.
* Packet252 proves actual nonvanishing leakage for converting the positive product shell bands on the full saddle product to a bounded number of ordinary balls on the same physical stock. It does not constrain arbitrary data re-embeddings, and the deterministic digital stocks in 254 are not full Cartesian products at a finite prefix. These distinctions are reasons to formulate the conjecture for a fixed product law rather than declare the ordinary-ball problem solved.
* A successful counterexample might exploit analytic degeneracy along query-dependent curves that repeatedly align digit structures of independent coordinates. Such a mechanism would be more informative than a simple curvature label, and it would test the proposed side-count distinction at the genuinely difficult joint empirical scales.
