# Positive Jensen/variance log-minor strengthening and adaptive entropy for one axis-order case

Scope: the original C4 strict complete K8 dual ellipse problem, orientation class 0 in T6595/T2260/T13040, only its necessary projection-order index 63 (zero-based lexicographic order_pairs in T13040 model.py). This is a separate rigorous stronger certificate for one order case, not yet a global contrast theorem. Original class code 11259033427116627; actual label orders X=(6,2,0,4,3,1,5,7), Y=(0,1,2,5,7,3,4,6). Existing coarse positive log-minor relaxation had exact displayed lower 29.4930560783 for this case. The present stronger support proves g>33 in this case (exact lower exp of certified rational log bound, about 33.06163959592).

## Additional literal nonconvex quartet relations

Use the T13040 real magnitudes A,U,V and nonzero coordinate gaps. In any nonconvex quartet Q=(a,b,c,d) with unique strict interior site d and noncollinear outer triangle a,b,c, let H=|A(a,b,c)| and h_i=|A(Q without i)| for i∈{a,b,c}. The strictly positive barycentric coefficients of d are lambda_i=h_i/H, and H=h_a+h_b+h_c. For coordinate z=x or y, let D_z=|U(Q)| or |V(Q)|, respectively. Eliminating the affine columns in the 4×4 determinant gives
  D_z = H [sum lambda_i z_i² - (sum lambda_i z_i)²]
      = sum h_i (z_i-z_d)².
The first equality is the absolute determinant residual. The second is the usual weighted variance identity. The equivalent pairwise formula is
  H D_z = sum_{i<j} h_i h_j (z_i-z_j)².
All summands are strictly positive after the justified generic perturbation to distinct principal-coordinate projections. Each is a signed-free Laurent monomial in the same existing log variables. These five positive-sum identities per nonconvex quartet (area + two coordinates' variance form and pair-variance form) are added to the earlier three-term zero identities. No independent or artificial geometric site is introduced.

The native supplement computes all these 685 additional exact identities directly on the same three published rational coordinate banks, 240,245,200 respectively. The total count depends on the number of nonconvex quartets in each bank.

## Arbitrary rational entropy linear inequalities

For any actual positive sum A=B_1+...+B_m (m=2 or 3 here), write logs a,b_j. For nonnegative integers p_j not all zero, q=sum p_j, weighted AM-GM gives
   sum p_j b_j - q a <= -q log q + sum_{j:p_j>0} p_j log p_j.
Zero-weight summands can be omitted, which only weakens the inequality. Exact rational entropy lower q log q - sum p_j log p_j is replaced by its rounded-down rational lower multiple of 10^-6, computed from the positive atanh series with geometric tail. To avoid any large-exponential argument, each integer log is decomposed into n=2^e v with v∈[1,2); all log bounds use only 30 atanh terms on v and 2. This is exact regardless of the real variables' magnitudes. The entropy vectors are chosen by an untrusted floating separation procedure; the proof uses only the integer weights and valid positive-sum relation tags.

The adaptive packet includes 119 selected rows of the original T13040 coarse row bank and 113 new entropy rows, specifically 13 on the above new Jensen/variance relations and 100 on earlier positive three-term relations. Relation indices come from lexicographic ordering of the exact canonical positive-sum identities; the checker regenerates them from the actual class and axis orders. The row support is sufficient to recover all 232 strictly positive rational multipliers uniquely by independent sparse rational Gaussian elimination; no hidden free weights supplied. Every one of 381 coefficients is checked by exact cancellation to -e_gamma. The resulting rational lower bound on gamma=log g is strictly larger than a certified rational upper of log33. No floating calculation is authoritative.

Run with the earlier T13040 model.py and final-exact-witnesses.json:
  python3 -B check-adaptive.py packet.json final-exact-witnesses.json
The checker recalculates the new positive sums, entropy constants, full exact multiplier support, positivity, exact coefficient target and bound, as well as all 685 physical controls. This packet excludes g<=33 only for the stated order case. A later global cover can use this support for that case and the separately certified other axis orders; it must explicitly check complete coverage and cannot infer all cases from this one.
