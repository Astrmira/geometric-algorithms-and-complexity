# Dual lattice residue secants, affine paraboloid envelopes, and slope-balanced PSD frame

**Scope.** Strengthens the preceding actual dual residue projector frame lower certificate with valid affine lower lines on the *same true integer residue set*. Strict exact equality certificate on the same previously frozen connected proper cubic N84K integer-feasible NO twin-cloud family, no new stocks. On its measured bank of all physical coordinate projections plus one global residue functional, even the optimally packed constant-only residue frame is strictly weaker. This is a bank-relative separation, not a lower bound on arbitrary dual banks, CVP algorithms, or source SAT. No general availability of favorable packing/slopes. Physical fixed-gap for expansion-selected family was independently proved through actual rows, not inferred from this lattice lower.

Credit: elementary supporting secants of a parabola on integer translates; standard PSD/Schur complement certificate, lattice closest-point affine envelope; earlier actual dual residue frame and exact native coordinate energy/clamp. This composition exploits cancellation of linear terms rather than only squared-distance-to-nearest residue. Related to Delaunay lower affine envelopes, not claim new general lattice Voronoi theory.

## 1. Actual residue secant and rational PSD slope-balanced lower

Use the previous verified integer physical affine lattice L=a+B Z^d, genuine full integer basis B with target-safe chart, G=B^T B, μ uniform1/3 in ambient cubic inventory, c exact projection to a+span B, z_* with c=a+B z_*, C_0=||c−μ||². Every integer chart point has residual r=x−c=B(z−z_*) and actual even nonnegative E=C_0+||r||²−2N/9, exact binary iff zero.

Let q be in the dual of the genuine homogeneous physical integer lattice, in span B, with m=B^T q∈Z^d. Write α in [0,1) for fractional part of q^T(c−a), so t=q^T r always belongs to Z−α. Let n=t+α∈Z. Integer n(n−1)≥0, hence exact valid affine lower

    t² ≥ (1−2α)t+α(1−α),

tight at the two residues −α and1−α. This is the chord/secant of the quadratic between adjacent INTEGER-translated points, not a lower line on all of R. It is valid at every true residue because no possible t lies strictly between its two zeros. More generally for any integer k, with l=k−α, t belongs to l+Z, so (t−l)(t−l−1)≥0 gives affine lower t² ≥ (2l+1)t−l(l+1), tight at l,l+1. The central secant at k=0 has value α(1−α) at t=0, whereas the constant nearest-residue bound is δ²=min(α,1−α)^2. For α not 0 or1/2 the former is strictly larger at zero, but comes with a linear slope that must be accounted for globally. Dropping that slope is not valid.

Include in a finite measured bank any such true dual q and valid affine lower lines t²≥s_j t + b_j. Constant residue bound is also a line (s=0,b=δ²). Multiple valid lines for one q can be included, but their nonnegative weights all consume the same actual quadratic resource. Choose rational weights λ_j≥0. In actual coefficient space v=z−z_*, put

    R=G−Σ_j λ_j m_j m_j^T,
    l=Σ_j λ_j s_j m_j,
    b=Σ_j λ_j b_j.

For every actual lattice residual, directly split its quadratic and use valid residue inequalities:

    ||r||²=v^T G v
          = v^T R v + Σ_j λ_j (m_j^T v)^2
          ≥ v^T R v + l^T v + b.

Thus if R≽0 and l=0, we have slope-balanced lower b. More generally verify exact rational PSD augmented condition

             [ R          l/2 ]
             [ l^T/2      b−L ]  ≽ 0.

Evaluating on (v,1) proves ||r||²≥L for every true integer chart point. This is a directly checkable global affine/quadratic lower, including leftover quadratic resource. Equivalent if desired to R≽0,l in image(R), L≤b−l^T R^+l/4, but augmented PSD avoids numerical pseudo-inverse. All entries rational, exact PSD by symmetric elimination/congruence as previous dual frame. Optimize λ,L using SDP if desired; accept only explicitly verified rational feasible weights, not unverified floating lower bound. If a finite bank has a rational certificate, resulting L adds C_0 then subtracts2N/9, round up to nonnegative even integer as appropriate. Positive lower E excludes exact target in complete chart; equality with verified candidate E certifies exact min lattice excess. Negative threshold result only about integer affine chart. Weights/residues, signs, and slopes must all be verified on actual lattice, not arbitrary pseudo-marginals.

This strictly generalizes constant-only residue frame (all s=0). It allows different q's slopes cancel in coefficient or physical K space. Their cancellation/resource is mathematically global; summing arbitrary independent nearest-residue values without PSD budget is invalid.

## 2. General small joint dual profile affine envelope (lattice paraboloid)

As in prior joint dual subspace proof, take independent true dual columns Q∈Q^{N×t} in span B, D=Q^T Q SPD rational, M=B^T Q integer, v0=Q^T(c−a). The profile p=Q^T r belongs to W−v0, W=M^T Z^d via exact integer column lattice. Its squared norm contribution in span Q is p^T D^{-1}p. For any chosen rational slope s∈Q^t, set

    β_s := min_{p∈W−v0} [ p^T D^{-1}p − s^T p ].

This is an exact affine lower on the full actual discrete profile paraboloid, with chosen slope. By completing square,

    β_s = min_{p∈W−v0} (p−D s/2)^T D^{-1}(p−D s/2) − s^T D s/4.

It is a shifted small-profile integer CVP, not a continuous relaxation. A verified lower bound on β_s is also safe. When profile dimension and actual widths measured favorable, compute exact minimum by HNF membership W and finite integer coordinate intervals: p0=−v0 feasible gives shifted norm upper T0; any improving profile lies within |p_i−(D s/2)_i|≤sqrt(T0 D_ii) by Cauchy. Enumerate integer u=p+v0 in these bounds and evaluate exact rational value. No generic small widths, no general CVP solver. For each such verified profile line,

    ||P_Q r||² = p^T D^{-1}p ≥ s^T p + β_s.

Pack actual subspace projection resources M D^{-1}M^T with λ_j≥0, slope vectors M s, intercepts β_s. The same exact augmented PSD in §1 applies, with R=G−Σλ M D^{-1}M^T, l=Σλ M s, b=Σλ β_s. This is the joint affine-envelope version of dual lattice frame packing; retains correlated projected congruences and permits slope balancing. Scalar direct-q secants use resource mm^T and are equivalently normalized by q norm when expressed as projected-profile lines. Constant profile lower is s=0. The geometry is the lower affine envelope of actual lattice paraboloid points; no general ease of acquiring all facets or best slopes is claimed.

## 3. Universal baseline certificate from physical coordinate secants

For original integer positive cubic chart Ax=1 (no extra rank cuts; any integer-feasible chart has μ in its original affine hull), actual center c=μ. Let P_K orthogonal projection to true homogeneous real direction K, and q_i=P_K e_i for each actual physical material coordinate i. These are genuine dual witnesses because for integer homogeneous δ∈K, q_i^T δ=δ_i∈Z, equivalently m_i=B^T q_i is the ith row of integral B transposed. Also q_i^T(c−a)=c_i−a_i=1/3−a_i since c−a∈K, so every α_i=1/3. If some q_i=0 while c_i−a_i has noninteger value, this would contradict c−a∈K and integer a; thus no degenerate issue for nonempty original lattice with this center.

Take λ_i=1 for all physical coordinates. Their resource is exact: Σ q_i q_i^T=P_K (because P_K idempotent), or Σ m_i m_i^T=B^T B=G. Slopes of their central secants all1/3 and cancel since Σ q_i=P_K 1=0 (every actual homogeneous direction sums to zero by column degree3). The intercept is N*(1/3)(2/3)=2N/9. Therefore this slope-balanced frame recovers the exact universal binary minimum squared radius lower from actual dual residue geometry. This is not a new target-existence result: equality need not be achieved. It explains why balancing actual residue slopes can yield a factor-two improvement over simply summing coordinatewise nearest-residue lower (which at λ=1 gives N/9). After extra rank-restricting closure c may differ and offsets are not all1/3; use actual affine projection.

## 4. Strict equality on the same connected N84K integer-feasible NO carrier

Use preceding proven actual NO carrier:
B2-native-actual-dual-integer-lattice-residue-projector-frame-exact-energy-certificate-connected-twin-cloud-fixedgap-N12-proof-20261227.md

Recall base N12 connected proper cubic integer chart scalar a∈Z:
A_1..A_4=a, B_1..B_6=1−2a, C_1,C_2=4a−1, homogeneous k=(1^4,−2^6,4^2), Σ k_v=0 (4−12+8), Σ k_v²=60. Actual twin-cloud expansion N=84K, each old material has 3K physical singletons and 2K private pairs (4K pair member coordinates). Exact aggregate scalar and pair sums1−aggregate, independent integer splits give genuine full lattice dim24K+1. U pair anti b_i=e_u−e_v (norm²2), global g lifted aggregate derivative into singleton and u member. Project global g off anti directions: g' has singleton derivative k_v, both pair member derivatives −k_v/2; ||g'||²=240K. K_space is orthogonal sum of anti span and span g'. For clarity K here is cloud replication parameter, K_space the real homogeneous space. Write P_anti and P_global their orthogonal projectors. Actual uniform center μ corresponds to scalar a=1/3, actual integer particular at a=0; c=μ. Verified global dual q0=g'/240K has q0·g=1, q0·all anti=0, so q0·(μ−particular)=1/3 and δ0=1/3. All physical coordinate duals q_i=P_Kspace e_i likewise α_i=1/3. This is the SAME actual family and chart, no new construction/stock experiment.

For each physical pair with aggregate derivative k_v, write its member duals explicitly as

    q_u = b_i/2 − [k_v/(2·240K)] g',
    q_v = −b_i/2 − [k_v/(2·240K)] g'.

For each singleton from old root v, q_s=(k_v/(240K))g'. These follow from orthogonal projector onto pair anti (one basis direction of norm²2) plus onto g'. In particular every coordinate dual is genuine physical integral readout on homogeneous lattice as in §3. For each pair the sum of two outer products is

    (1/2) b_i b_i^T + [k_v²/(2 (240K)^2)] g'g'^T.

Sum over every pair (2K pairs for each old root v). Anti term is P_anti; global coefficient is K Σ_v k_v²/(240K)^2 =60K/(240K)^2, giving exactly P_global/4. Also sum of all pair-member q's global slopes vanishes, since each pair member sum is −k_v g'/(240K), and there are 2K per old root with Σ k_v=0. Thus select **all 48K physical pair-member central secants with weight1**, using resource

    P_anti + (1/4)P_global

and aggregate slope zero. Their intercept sum is (48K)*(2/9)=32K/3. For remaining 3/4 global projector budget use the **constant** residue line for q0 with weight λ0=180K: λ0 q0 q0^T=(3/4)P_global and contribution λ0 δ0²=180K/9=20K. All resources sum exactly I_Kspace; all slopes cancel. This is a verified rational balanced frame, certifying

    ||x−μ||² ≥ 32K/3 + 20K = 92K/3,
    E(x) ≥ 92K/3 − 2N/9 = 12K.

Equality is realized by known true integer min candidate at aggregate a=0 with optimal balanced physical pair splits: old A values0 (4 variables) each cloud min norm²2K, old B values1 (6) contribute3K, old C values−1 (2) contribute7K, total40K. Since N/3=28K, E=12K. Thus balanced dual secant frame proves exact min integer excess without branching aggregate integer scalar or enumerating pair splits. There are no binary words. The original direct physical fixed-gap argument (expansion H) remains separate: this sharp E cert by itself would not lower bound arbitrary physical near words.

## 5. Strict constant-only limit on exactly the same physical bank

Compare constant-only PSD frame lower for bank consisting of ALL physical coordinate duals q_i (pair members and singles) plus global q0. Every residue δ²=1/9, so any such feasible nonnegative weighting yields lower (sum weights)/9. Allow arbitrary nonnegative weights, not merely symmetric or fixed. For each actual pair write p_i=λ_u+λ_v. Evaluate its PSD resource along unit anti direction b_i/√2: only q_u,q_v have nonzero projection onto this anti direction, each squared visibility1/2. Thus p_i/2≤1, i.e. p_i≤2, independent of potential cross offdiagonal terms or symmetrization.

Next evaluate resource along unit g'/√(240K). Every singleton from old root v contributes λ_s k_v²/(240K); each pair aggregate weight p_i contributes p_i k_v²/(4·240K) because each member projection −k_v/(2√240K); global q0 contributes λ0/(240K). Therefore

    Σ_s λ_s k_v² + Σ_pairs p_i k_v²/4 + λ0 ≤ 240K.

All k_v²≥1. Rearrange and add weights:

    (Σ_s λ_s) + (Σ_pairs p_i) + λ0
        ≤ 240K + Σ_pairs p_i (1−k_v²/4).

For A roots k=1 coefficient3/4, count 4·2K=8K pairs, p_i≤2. B roots k=−2 coefficient0. C roots k=4 coefficient−3, nonpositive so can drop in upper bound. Hence total weights≤240K+8K·2·3/4=252K. Dividing by9 yields exact bank upper bound28K <92K/3. This proof uses only necessary directional PSD inequalities and nonnegativity, so applies even to nonsymmetric weights with cross Gram terms; no hidden claim of diagonal sufficient condition.

In fact 28K is attainable in constant-only bank: set λ_u=λ_v=1 on every A-cloud pair (8K pairs), all other coordinate weights0, and λ0=236K. Each selected anti projector full; their total global resource coefficient 4K/240K=1/60. Explicitly Σ_A p_i k²/4=(8K)*2/4=4K, plus λ0=236K gives total global budget240K. Symmetric pair weights cancel anti/global cross terms, so remaining unselected anti directions have resource0 and full PSD constraint holds. Total weights 16K+236K=252K. Thus the best constant-only lower on this measured bank is exactly28K, which after subtracting baseline56K/3 gives E lower28K−56K/3=28K/3 (round up to even). For all sufficiently large K (and even already K=1) it is strictly below actual E12K; the unrounded norm certificate strict gap is 92K/3−28K=8K/3. This does not rule out a different larger constant bank or higher-dimensional joint blocks attaining same bound. It proves real value of using the true affine secant slopes rather than only independent residue-distance constants on this same actual bank.

## 6. Boundaries and verification

All calculations above exact rational and based on the previously frozen actual N84K proper connected cubic family; no new raw run. Family fixed near physical gap was separately proved through expansion and physical word rounding (independent Graph audit PASS), still **short actual cycles**, not target logarithmic-girth B2. Here the strict certificate is a lattice-energy fact valid for every connected cloud regardless expansion, conditional NO only when true target chart retained. No universal small dual bank, favorable slope-balanced PSD solution, or general CVP/NP claim. This method supplies rigorous measured lower certificates and exact energy equality when upper candidate matches, not a generic method to acquire a matching upper candidate. Independent audit requested for strict bank limit and general affine PSD.