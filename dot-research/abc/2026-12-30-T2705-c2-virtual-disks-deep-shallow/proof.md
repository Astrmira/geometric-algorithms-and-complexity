# C2: displaced/nonplanar virtual disks with near-contact give bit-free grouping, including deep actual labels

This extends both centered-disk C2 counting theorems to actual displaced and nonplanar local neighborhoods. The virtual disk center need not be a stock label or be inside the query. The important replacement is a bounded power deficit at that virtual center plus a curvature-compatible local height error (or an oriented one-sided local cloud). The true actual hit may be *deep* even while the virtual center is shallow; a common three-dimensional halfspace lift handles that case separately.

## 1. Geometry and admissible good incidences

For each label p choose its fixed M-nearest bank and distance rho_p as before. A true-ball hit incidence is uncharged if no bank label is a hit. Fix, for the stock labels that admit it, the following query-independent local witness:
- a radius r_p>0 and 0<alpha_p<=1, with r_p/(alpha_p rho_p)<=xi;
- a virtual center o_p with ||o_p-p||<=r_p, and a two-dimensional plane direction E_p through zero with fixed unit normal m_p;
- some actual other stock labels W_p within distance r_p of p, whose orthogonal projections relative to o_p onto E_p have convex hull containing the disk of radius alpha_p r_p centered at zero.

Let h_p=max_{q in W_p}|m_p·(q-o_p)| be their actual normal height spread about this affine plane. These need not be coplanar, and p need not be in their convex hull. Because xi is sufficiently small, r_p<rho_p and all W_p lie in the M-nearest bank and hence are true misses in every uncharged incidence.

For an actual ball B containing p write c,R,g(x)=R²-||x-c||². Put L_o=||c-o_p|| and n=(c-o_p)/L_o (well defined in the regime below). For one fixed constant C>=1, call this uncharged incidence admissible if

  g(o_p) >= -C r_p²                                      (1)

and either
  L_o h_p <= C r_p²,                                    (2a)
or all local witness normal heights have the same weak oriented sign as n·m_p, namely (n·m_p)(m_p·(q-o_p))>=0 for every q in W_p.  (2b)

Condition (1) asks that the virtual center is not much outside the actual ball on the local squared-distance scale. Condition (2a) is a curvature-matched local nonplanarity allowance. Condition (2b) is a one-sided alternative without any height/radius product bound. For a genuine displaced planar disk h_p=0, (2a) is automatic, irrespective of radius. For o_p=p, (1) is automatic at a hit, and (2a) permits actual nonplanarity.

On a C² graph where the selected neighbor heights about the tangent plane at p are at most K r², condition (2a) holds for actual balls with L_p K<=C. Thus the model includes genuine fixed-curvature smooth sheet neighborhoods, not merely exact planar labels. It also includes arbitrarily large radii at displaced exact disks whenever their virtual center remains power-near-contact.

## 2. Virtual-center near-contact and localized inward normals

An uncharged ball with at least two hits has R>=rho_p/2. Each local witness q is at distance <=2r_p from o_p and is missed; thus R<=L_o+2r_p and L_o>=rho_p/4 for sufficiently small xi. In terms of o=o_p, L=L_o, and b_o=g(o)/(2L), the actual miss inequalities imply

  n·(q-o) <= ||q-o||²/(2L)-b_o <= 2r_p²/L-b_o
  for every local witness q.

This upper bound extends linearly to their convex hull. For any direction in E_p, the projected disk gives a point in that convex hull with projected coordinate the corresponding disk support point. Its normal contribution to the n dot product has magnitude at most h_p; in the one-sided case it is nonnegative. In particular a projected center point exists with n dot product >=-h_p (or >=0 in the one-sided case). Consequently in case (2a)

  b_o <= 2 r_p²/L + h_p <= (2+C) r_p²/L,
  alpha_p r_p ||proj_E n|| <= 2r_p²/L + h_p - b_o,

and in case (2b) use these same inequalities with h_p replaced by zero. By (1), b_o>=-C r_p²/(2L). Altogether there is a constant K_C depending only on C such that

  |g(o)| <= K_C r_p²,
  |b_o| <= K_C r_p²/L,
  ||proj_E n|| <= K_C r_p/(alpha_p L).                 (3)

In particular if xi is sufficiently small depending on C, n belongs to a small cap around either +m_p or -m_p, and its distance to the appropriate signed normal is O_C(r_p/(alpha_p L)). These are exactly the centered-disk estimates at the virtual center, except that its power margin can be negative.

## 3. Exact nesting and bit-free grouping at actual marked labels

Consider two admissible incidences of balls A,B at the same actual p, same local witness and same normal sign, with L_B>=L_A measured from that fixed virtual o. Their inward-direction difference is <=K'_C r_p/(alpha_p L_A), and the difference of their signed normalized virtual power margins is <=2K_C r_p²/L_A.

Every other actual hit u of A has distance >=rho_p from p and hence t=||u-o||>=rho_p-r_p>=rho_p/2. Its B signed power in the normalized equation about o is at least

  (1-L_A/L_B) t²/(2L_A)
     - K'_C r_p t/(alpha_p L_A) - 2K_C r_p²/L_A.

Therefore if

  1-L_A/L_B >= K''_C r_p/(alpha_p rho_p)

for a sufficiently large constant K''_C, the margin is strictly positive at every such u. The original p is already a hit of B. Thus the entire trace A is contained in B. This uses only actual true ball powers, so both open and closed traces are covered.

For distinct k-uniform traces (or pairwise intersection <k), such nesting is impossible. Hence for each fixed actual label p and each virtual normal sign all admissible L_o values lie in a common relative band 1+O_C(xi). Combined with (3) and R²-L_o²=g(o), their true center-radius parameters cluster within O_C(xi R_*) of one reference pair. The argument from `c2_centered_disk_parameter_group_and_spherical_dispersion` now gives at most O_C(1) shared dyadic radius/relative-mesh parameter codes per actual marked p, independent of all coordinate bits and spread.

For a local-size group with diameter code D and grid origin x0, the virtual o lies within r_p<=xi rho_p<=O(xi D) of the actual good p. Thus in the arbitrarily flat regime R_A>>D, the same-centered local graph comparison in `c2_neighbor_scale_comparable_trace_dispersion` applies about o:
- for two admissible queries in a fixed p/local-size/normal-sign/axis code, their normalized centers obey c'_B=(L_B/L_A)c'_A+O_C(xi);
- their relative curvature change is O_C(xi), slopes change O_C(xi lambda), and offset changes O_C(xi lambda), using the fixed virtual o whose graph score has absolute value <=lambda K_C r_p²/D² by (3);
- quantizing the graph coefficients at dyadic curvature-scaled mesh xi lambda0 therefore has O_C(1) possibilities per mark for every fixed local-size group, exactly as before.

This is true regardless of actual p's own (possibly much larger) positive power margin. The virtual anchor provides the query-parameter comparison, while the marked physical stock label p is not replaced by o in projection and separator arguments.

## 4. The scale-comparable counting theorem with admissible disks

As in the preceding scale-comparable theorem, fix a constant c>0 and suppose each actual k-uniform trace has a chosen subset G_A of >=ck actual good labels, each an admissible incidence above, with D_A=diam(G_A)>0 and

  rho_p >= D_A N^-delta_s  for p in G_A.               (4)

Consider first a family with pairwise overlap <=zeta k. Choose eta,zeta and exponents delta_s<delta', delta>3delta' as in the preceding proof, xi=N^-delta, omega=N^-delta', and k large enough for its constant-error argument. Here k=Theta(ln N) in the target C2 regime. Constants may depend on C and c, not on the geometry's precision.

The dyadic D_A and bounded-grid origin code costs per p remain O(ln N) by (4) and rho_p<=D_A. All marked actual p's within a common local-size group lie in a fixed bounded normalized box. Distinct good marks are separated by >=N^-delta_s in its coordinates. The parameter code bounds in section 3 therefore give group stock multiplicity sums O_C(N ln N).

**Macrospherical regime R_A<=100 D_A.** For an actual good p, g(p) may exceed O(r_p²) because of the virtual displacement. However

  0<=g(p) <= |g(o_p)| + 2 L_o ||p-o_p|| + ||p-o_p||²
           = O_C(r_p²+R_A r_p).

With r_p<=xi rho_p<=2xi R_A this gives the same O_C(xi) shell error in the common coarse sphere of the shared parameter group. Also all distinct good marks have separation >=D_A N^-delta_s>=omega R_A for large N, so the preceding sphere-triple projection and order argument applies unchanged: only repeated labels in random triples cause the constant-error event. It gives O(N^(1+epsilon0)) traces.

**Arbitrarily flat regime R_A>100 D_A.** Use the common local normalization, axis, and graph coefficient mesh from section 3. Let lambda0 be the dyadic curvature scale of a group, with actual graph test

  f_A(u)=z-alpha_A x-beta_A y-lambda_A||u||²-tau_A > 0,
  lambda_A in [lambda0,2lambda0).

The graph margin at the *actual* hit p can be large, so we must not assert a curvature-normalized height approximation for all good labels before separating deep hits.

Choose lambda_plus to be the upper endpoint of the group's curvature mesh cell (so lambda_plus>=lambda_A and lambda_plus-lambda_A<=xi lambda0 for every query in that group). Lift the group's stock by the common map

  u -> (x,y,z-lambda_plus||u||²).

For any actual ball in this group, the halfspace

  z-lambda_plus||u||² -alpha_A x-beta_A y-tau_A > 0

in this three-dimensional lifted stock is an actual subset of its ball hits (also valid if the original convention is closed). All actual good marks with f_A(u)>C_0 xi lambda0 are contained in it, for a sufficiently large absolute C_0 dominating the squared norm of every good mark in the common bounded box. Call such a hit deep.

If a trace has >=ck/2 deep good hits, it has such a halfspace subset of size >=ck/2 and <=k on the group's good stock P_J. Distinct traces in the low-overlap family cannot have the same such subset provided zeta<c/2. The standard shallow halfspace trace count in R³ is O(|P_J| k²) for all traces of size <=k (main note 44, Equation (3), with d=3). Sum over groups using sum |P_J|=O_C(N ln N): these deep-heavy traces number O_C(N k² ln N), near-linear for k~ln N. Independently their queries have a common strong net of O_C(N ln N/k) marks, by taking one linear-order halfspace net on each group's lifted stock. The latter net statement does not require pairwise overlap.

Every other trace has >=ck/2 shallow good marks, with 0<=f_A(u)<=C_0 xi lambda0. For these actual marks only, use the common affine curvature-rescaled coordinate from the preceding theorem:

  V=(z-alpha_hat x-beta_hat y-tau_hat)/lambda_hat.

Since the group grid approximates each actual coefficient within O_C(xi lambda0), the shallow margin ensures

  V=||u||²+O_C(xi).

This is now the quadratic-variance regime of the preceding theorem. The inverse affine transform has uniformly bounded difference norm; original separation from (4) and xi=o(omega²) give transformed triangle areas Omega(omega³) for distinct shallow marked triples. Apply the same finite projection belt argument, constant-size VC color sample, metric-cell codes and bit-free rank-order theorem. Reducing the good fraction from c to c/2 only changes constants and the required overlap zeta. Group stock counts still sum O(N ln N), so by choosing small enough exponents and eta as before, the shallow-heavy traces number O(N^(1+epsilon0)). No surrogate points or virtual-center projections are used in this final count: it is on the original actual marked labels through an invertible affine transform.

Together the two cases give O(N^(1+epsilon0)) traces when k=Theta(ln N) (absorbing the polylogarithmic factors) in this generalized good-incidence model. For k-uniform pair-codegree <=lambda, greedily extract the required overlap-small family with the same actual traces, losing at most 1+binom(k,2)lambda; this yields lambda N^{1+o(1)} in the stated restricted regime. As before, the exponent epsilon0 is arbitrary with the disk-scale/trace-scale exponents chosen correspondingly small.

## 5. What this does and does not remove

The exact centered-disk hypothesis has been replaced by query-independent local disk spread in projection, with a precise geometric admissibility test: the virtual center is power-near-contact, and local normal height is small relative to actual query curvature, or all local height displacements point toward the query inward normal. This includes real nonplanar neighborhoods and displaced exact disks even for unbounded L. It also identifies a needed deep/shallow distinction because an actual marked p may have large positive margin when the virtual disk center is displaced. We do not silently use the virtual mark in the projected order proof.

The previous true ultra-flat displaced-disk counterexample lies outside this condition: the virtual disk center is far *outside* the query in squared-power scale, even though the actual p is a hit. More generally local surfaces with large normal-height times L and the outward-pointing sign may fail admissibility. The very-small rho versus trace diameter hierarchy in (4) also remains open. These are explicit unresolved regimes, not claimed away by the near-linear conditional statement.

The companion replay checks literal actual nonplanar projected disks (local heights on two sides), real radius-comparability and graph parameter inequalities, and displaced planar virtual centers that remain power-near-contact even at huge radii while their actual p is genuinely deep. It verifies the deep halfspace subset on actual powers, and shallow affine curvature proxies separately. A prior genuine displaced ultra-flat nonnesting control remains a negative case outside the hypotheses.

An extra one-sided-only exact positive control has a nonplanar neighbor above the virtual disk with L_o h=(11/10+o(1))r², so the chosen C=1 curvature-matched threshold fails; all projected witness heights have the inward sign, the virtual power deficit is -r²/2, and the actual ball with center distance around 2^80 still hits p and another label while excluding all nine bank labels. This independently exercises (2b) rather than only (2a). The true displaced virtual-center control at L≈2^120 has four distinct equal-size traces: the virtual center's normalized score stays shallow, the actual marked p is genuinely deep, the fixed-curvature lifted halfspace captures it and remains a literal subset of each true ball, and its other shallow hit uses the affine curvature proxy. The earlier outside-deficit counterexample stays equal-size, same-normal-sign and nonnested.
