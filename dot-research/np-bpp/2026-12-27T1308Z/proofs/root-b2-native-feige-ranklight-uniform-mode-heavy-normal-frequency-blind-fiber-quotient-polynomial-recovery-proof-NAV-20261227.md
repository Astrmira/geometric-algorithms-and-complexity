# Feige compiler rank-light lift: polynomial blind fiber quotient from heavy normal frequencies

Frozen 2026-12-27. Actual compiler-specific algebraic recovery, no raw stock run. This improves the earlier generic rank-light N^{O(r)} difference-span enumeration to a **polynomial frequency readout** on the jointly rank-controlled random lift distribution. It does not solve the extracted ordinary Feige source formula.

Mother proofs:
 root-b2-native-feige-triple-deficit-compiler-exact-base-GF2-real-chart-zero-pin-gradient-raw-ranklight-source-reconstruction-NAV-20261227-proof.md
 root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md

## 1. Actual setup and uniform-mode condition

Take the typed L-sheet lift of the cubic Feige triple-deficit compiler base, possibly after the separated same-type repairs of the rank-light theorem. Its base includes M source clauses with connector rows if needed, and N0=210M material/row vertices each. The full actual raw homogeneous GF2 kernel is K. Its repeated base homogeneous subspace K0 has dimension d0=56M from the exact base chart. Write r=dim K-d0, H=ann_{K*}(K0), a dimension-r subspace of the raw dual.

For each actual physical material label u, define its homogeneous evaluation normal p_u in K*, p_u(z)=z_u. Compute these directly by Gaussian elimination on the actual raw incidence matrix (any chosen kernel basis gives coordinates). The allones word is a particular odd affine word, so exact repeated-base candidates are written x=1+z with z in K0. A raw normal's restriction to K0 is the corresponding base material's homogeneous normal.

Assume the following actual uniform-mode condition with eta small: for EVERY nonbase word z in K outside K0, and for EVERY actual base material's fiber, its bit mean is close to half, equivalently
       | (1/L) sum_{u in fiber} (-1)^{z_u} | <= 2eta.
This is precisely the proved robust invariant of the prior separated-cycle repair theorem on its good random event, with eta=L^(-1/8). It is not implied merely by r small. The rank-light procedure can accept measured r<=1 with constant probability per iid trial and logarithmic retries. In that case the condition below on delta_F is automatic for large L. The proof also applies to larger measured r satisfying
       delta_F=(2^r-1)2eta <= 1/4.
No fiber labels are supplied to the raw algorithm in this theorem: they appear only in the correctness argument about the actual typed realization.

## 2. Fourier balance inside a hidden normal coset

For any base fiber F, all raw normals p_u (u in F) restrict to the same base normal on K0. Hence they lie in one affine coset p_0+H. Fix any representative p_0 among them only for analysis, and take the probability distribution mu_F on H of h=p_u-p_0 for a uniformly chosen u of this actual fiber.

Every nontrivial character of H over GF2 has the form
       chi_z(h)=(-1)^{h(z)}
for some z in K outside K0. Indeed K/K0 is the dual of H via evaluation; the zero class corresponds exactly to characters trivial on H. The Fourier coefficient satisfies
       | E_{h~mu_F} chi_z(h) |
         = |(-1)^{p_0(z)} (1/L) sum_{u in F} (-1)^{z_u}|
         <= 2eta
by the actual uniform-mode condition. This uses *every* nonconstant homogeneous mode, including any linear combination with base repeated bits, not merely uniformity of basis columns.

Fourier inversion on the finite additive space H gives, for every h in H,
       mu_F(h)=2^(-r) sum_{chi in H*} widehat(mu_F)(chi) chi(h).
The trivial term equals one; the absolute sum of all other terms is at most (2^r-1)2eta=delta_F. Hence
       2^(-r)(1-delta_F) <= mu_F(h) <= 2^(-r)(1+delta_F).
Thus every raw normal in that fiber's hidden coset occurs between L/2^r*(1-delta_F) and L/2^r*(1+delta_F) physical times in that fiber. In particular all coset points occur when delta_F<1. This conclusion does not assume independent raw normals or unchanged random distribution after repairs; it follows from the actual uniform-kernel-mode invariant.

## 3. Exact base pre-pin normal multiplicity calculation

Use the explicit Feige base chart BEFORE pinning any t/z material. This is important: occurrence a_i,b_i are still independent per-occurrence homogeneous parameters at this stage. For each of the 3M source occurrences there are two external zero gadgets, so 6M private t labels in the partial stock, each parity-constant t=1 and homogeneous normal zero. Three completed copies give exactly 18M base material labels of linear normal zero.

**No other base label has homogeneous normal zero.** Check the complete parameter list:
- each occurrence a_i,b_i has its own independent nonzero parameter A_i,B_i;
- external z_i has normal A_i+B_i, external z'_i has A_i+B_next; s=z in the gadget, each nonzero since the A and B parameters independent. Different A indices imply different such sums. The two z normals of one occurrence agree only when its variable has a length-one occurrence cycle (as can happen for a fresh connector variable), in which case z_i,z'_i and their two s labels are the only four partial labels of that normal. After the three copies this gives at most 12 base labels. If cycle length >1, each z/s normal has only its two partial labels, hence six copies.
- each zero gadget's P parameter occurs in p and in r=P+Z; these are distinct nonzero because Z nonzero, and no other gadget has that P axis. Each is copied three times. No offset coincidence is being mistaken for linear alias.
- each source clause's three H normals are H_1,H_2,H_1+H_2, distinct nonzero and independent from all A/B/P axes and other clause planes. Each h label is copied three times. A selector l_i has H_i plus its occurrence neg-bit independent A/B normal; hence is nonzero, distinct across selectors and from other types, three copies.
- each missing-slot pair u_j,v_j added by completion has a unique private normal U_j and U_j+X_{label}. The partial label's normal involves none of the private slot axes. If X_label=0 (the t label), the two normals coincide, yielding multiplicity two; otherwise both distinct, and distinct across every slot and all partial types. Slot pair labels are added once, not copied again.

All triples of partial copies have tied readouts by the base theorem. This list exhausts the 210M physical base labels. Consequently the homogeneous base dictionary has exactly one heavy linear normal, zero, with multiplicity 18M, and every other linear normal has multiplicity at most 12. This count includes length-one fresh connector occurrence cycles (the potentially largest nonzero multiplicity); it is valid before any target pins. In the odd affine word all zero normals are physical constant-one t labels, but the present multiplicity argument uses linear normals, not affine signs. Feige proper exact-five input has M>=3 in every nontrivial construction here (in fact at least five original clauses for a nonempty such input), so the multiplicity gap is strict.

## 4. Raw frequency separation and actual algorithm

For any raw normal p in H, its restriction to K0 is zero. Precisely the 18M base fibers counted above contribute to its possible occurrence. Each such fiber lies in the coset H and every point there has the proven frequency lower bound. Thus
       freq_raw(p) >= 18 M * (L/2^r) (1-delta_F)     for p in H,
and also <=18 M*(L/2^r)(1+delta_F).
For any raw normal p outside H, its nonzero restriction is a base normal of multiplicity at most 12, so
       freq_raw(p) <= 12 * (L/2^r) (1+delta_F).
Use delta_F<=1/4. The ratio of smallest possible heavy-H count to largest heavy-H count is at least (1-delta_F)/(1+delta_F)>=3/5. The outside upper count divided by the heavy lower count is at most
       [12(1+delta_F)]/[18M(1-delta_F)]
         <= 10/(9M) < 1/2  for M>=3.
Therefore the maximum observed raw-normal frequency is attained in H, every form in H has more than half the maximum frequency, and every form outside H has strictly less than half that maximum. All forms in H actually occur, by positive Fourier lower bound.

**Blind algorithm:**
1. Compute a basis of the actual raw GF2 homogeneous kernel of the physical incidence matrix. For every physical material compute its linear evaluation column in that basis, including zero. Count multiplicities by exact bit-vector hashing (or sorting).
2. Let H_hat be the set of all raw column normals whose observed frequency is at least half of the maximum frequency. There is no need to know or supply a base type/fiber, sheet count L, base size N0, clause count M, particular exact target, or even r for this selection rule. It is invariant under changing the raw kernel basis (an invertible coordinate change permutes normal labels without their counts).
3. Mechanically check H_hat is a vector subspace: contains zero and size equal to two to the rank of its actual normal vectors (all lie in their span by definition, so equality of finite cardinality suffices). Obtain its basis by Gaussian elimination. If the check fails, the special extraction path gives UNKNOWN; do not assert a correct quotient. Optional known reduction metadata can verify its rank equals dim K-d0 and projected class/row multiplicities are multiples of L, but no such metadata is required by the frequency rule itself.
4. In the guaranteed uniform-mode rank-light compiler family, the strict separation proves H_hat=H EXACTLY. Restrict homogeneous parameter to its annihilator (H_hat(z)=0). Because allones is a repeated odd word, the resulting actual affine chart is exactly the full repeated-base affine chart, not a guessed particular target.
5. Compute constant-one t bits in this chart, propagate actual exact-one zero pins, then use the earlier simultaneous leaf-normal pruning/sign reconstruction to recover the original ordinary source clauses up to gauge/permutation and remove the fresh connector clauses. Full physical backfill after solving that recovered ordinary source is as proved; verify all actual native rows.

Steps 1--4 take polynomial time in N (raw Gaussian elimination and finite hashes); no N^{O(r)} subspace enumeration. In the accepted r<=1 distribution, either H={0} or its nonzero member is the unique dominant nonzero raw normal, but the half-maximum rule applies equally in higher rank satisfying the Fourier band condition. For example r<=2 log_2 n0 gives delta_F<=2 n0^2 L^(-1/8)=o(1) when L>=n0^64. Markov/pre-repair and rank-controlled repair produce such small measured r with high probability; the verified r<=1 acceptance route is even stronger. All these facts are conditional on the actual uniform-mode event proved in the repair theorem (high probability), not on mere rank measurement.

On an arbitrary inventory outside this compiler distribution, a heavy-frequency span might not be the annihilator of any useful semantic quotient. Even if its size/rank passes, this is not in general a sound exact-target pin operation. In that case it is only a proposed restricted chart. Any resulting exact native word must still be verified on every physical row; failure cannot be reported as unconditional original NO. Under the specified typed compiler good event the proof establishes that the chosen chart includes all repeated-base words, so a YES target is preserved and the recovered source is exact as in the mother theorem. The reduction's output gap proof and uniform-mode event are separate probabilistic guarantees, not inferred from the frequency statistic.

## 5. Consequence and limit

The combined random native lift/controlled repair/frequency chart route provides a concrete target-independent **polynomial semantic projection** on the favorable random compiler family, with actual material readout and source literal reconstruction. It avoids both deck-label access and choosing a hidden quotient basis or an exact target. However the next problem is exactly the recovered original proper Feige SAT source, with arbitrary clauses. This theorem gives no general way to find its satisfying word, does not assert it is graphically representable (the separate cohomology obstruction shows a contrary linear rank fact), and does not prove NP inclusion. It removes an acquisition barrier, not the remaining nonlinear source solve. No new raw simulation and no assumption of high source girth.

Independent audit requested for exact base multiplicities, Fourier character scope, and strict frequency ratio.
