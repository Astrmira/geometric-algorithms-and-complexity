# Sharper weighted contraction and resolvent-diagonal cycle-gas certificate (actual owner law)

2026-12-27. Addendum to universal balanced exact-five phase-relaxed owner chart and high SOURCE-girth signed-cycle-gas FPTAS/sampler. A weighted Euclidean norm improves universal two-step ordinary contraction to single-step, giving same safe zero-free constants already at SOURCE Berge girth68 rather than300. More generally rational positive diagonal D with verified resolvent diagonal inequality gives an exact mechanically checkable zero-free and positive cycle-conditioning sampling criterion even at low girth. It bounds long-cycle probability directly by complementary acyclic determinant ratios (Jacobi inverse diagonals) rather than uniform girth return mass. Under a robust polynomial-bounded supersolution with inverse-polynomial slack, an explicit monotone rounded exact rational iteration acquires such D in polynomial time without knowing it. No generic D existence, no useful true-tail guarantee. Source vs native compiled girth explicitly distinct.

Dependencies: earlier C3 actual universal majority-token sign ownership (ordinary Q), and 2026-12-27 signed cycle-gas vertex-ratio zero-free/log connected-subset FPTAS/actual cycle-conditioned sampler (Barvinok/Patel-Regts background cited there). The present proof supplies a different actual certificate for exactly the same partition/sampler, sign/deletion uniform; no arbitrary option-prefix complex zero-free assumption.

## 1. Sharper actual single-step weighted contraction

Use the verified majority-token matched balanced exact5 source chart: double owners own two opposite-sign rows, single owners one majority row. Unit ordinary witness options and terminal weight2 for single no-debt phase, total weight4 at every root. Actual nonowned literal slots incoming exactly3 for double,4 for single. Hence ordinary nonnegative matrix Q has row sums r_i=1 double,1/2 single, and column sums c_i=3/4 double,1 single (parallel occurrence multiplicity counted).

Assign positive weights w_i=1 for double,2 for single. Then w_i r_i=1 for EVERY row. For any real z, weighted Cauchy gives

    ||Qz||_w² = sum_i w_i (Qz)_i²
               <= sum_i w_i r_i sum_j Q_ij z_j²
               = sum_j c_j z_j²
               <= (3/4) sum_j w_j z_j² = (3/4)||z||_w².

At double c=3/4=(3/4)w; at single c=1<=3/2=(3/4)w. Thus in weighted Euclidean norm single-step contraction alpha=sqrt(3)/2<7/8. If W=diag(w), then similarity matrix W^(1/2) Q W^(-1/2) has ordinary Euclidean operator norm<=alpha, and DIAGONAL entries of its powers exactly those of Q powers. Consequently

    (Q^l)_vv <= alpha^l,
    ||Q^l||_infty = max_i (Q^l 1)_i
           <= ||Q^l 1||_w / min_i sqrt(w_i)
           <= sqrt(2n) alpha^l.

Nonnegative entries, so no sign magnitude complication. This sharpens previous two-step unweighted bound and spectral radius <=alpha. Source Berge girth g implies actual ordinary directed girth>=g by earlier distinct owner/row cycle proof; native compiled highgirth is not evidence of SOURCE girth.

With earlier complex radius R=51/50, delta0=1/50, let d0=1/(1-delta0)=50/49, kappa=R d0*(7/8)=357/392<1. For source g>=68,

    sum_(C∋v) p_C R^|C| d0^(|C|-1)
        <= (49/50) sum_(l>=68) kappa^l
        = (49/50) kappa^68/(1-kappa) <1/50.

Exact integer inequality 49*357^68 <35*392^67 (holds; approximate sum .018986). Thus prior zero-free sign/delete recursion holds already at g>=68. Also unweighted return sum ≤(7/8)^68/(1-7/8)<1/50, so every previous positive cycle-tail and sampling theorem works unchanged at this improved safe girth threshold. The more general resolvent below handles these collectively. All constants sufficient, not optimized universal.

## 2. Rational resolvent-diagonal certificate (no girth required)

Let Q be the actual nonnegative ordinary endpoint transition matrix of a bounded-option owner law (main universal balanced exact5 chart as above, but theorem applies any such law). Let R>1 fixed rational. Choose rational diagonal values d_v>=1, D=diag(d_v), put

    M = R Q D.

Multiplying destination by d_v means product along a directed cycle gains product of d_v for its actual vertices, order irrelevant. Parallel actual option probabilities already sum in Q.

Measured certificate:

    (i) spectral radius rho(M)<1;
    (ii) G_v := [(I-M)^(-1)]_vv <= d_v for every actual owner v;
    (iii) B_D := sum_v d_v polynomial in actual input size for polynomial sampler.

Only (i),(ii) needed for complex zero-free; (iii) ensures short-cycle truncation size/time. Can verify all with exact rational arithmetic. For (i), compute z=(I-M)^(-1)1 when invertible, check z>0 coordinatewise. Since M nonnegative, Mz=z-1>=0, so z_i>=1, and weighted infinity operator norm with scaling z is max_i (Mz)_i/z_i=max_i(1-1/z_i)<1. This proves rho<1. Conversely if rho<1, Neumann inverse nonnegative, z>=1 positive. If singular/failed positivity, reject certificate. Compute exact diagonal G and compare. No floating eigenvalue guess. A separately supplied positive vector z with strict Mz<z also works. Rational entries, polynomial-bit exact inverse via Gaussian/Bareiss, polynomial-size certificate values required (bounded rational bit length).

Uniform zero-free. For a true directed simple labeled cycle C, ordinary baseline p_C product of actual option probabilities. Its weighted cycle mass R^|C| p_C ∏_(v∈C)d_v equals product of corresponding option-level M factors. Aggregating all actual option cycles containing a fixed v is bounded by sum of M rooted closed walks:

    sum_(C∋v) R^|C| p_C ∏_(u∈C) d_u
       <= sum_(l>=1) (M^l)_vv = G_v-1.

Neumann convergence proven above; actual parallel choices counted exactly as Q entries in walk sum. Hence

    sum_(C∋v) p_C R^|C| ∏_(u∈C minus v) d_u
       <= (G_v-1)/d_v <= 1-1/d_v.                              (2)

This holds after EVERY activity sign change (absolute mass unchanged) and EVERY actual owner vertex deletion (fewer cycles; remaining raw baseline probabilities unchanged). For any restricted signed cycle polynomial Xi_U(z) of earlier theorem, ratio recurrence at v as before: if all smaller ratios |Xi_T/Xi_(T-u)|>=1/d_u, telescoping over other vertices of C bounds relative term by ∏ d_u; summing with |z|<=R uses (2). Therefore

    |Xi_U/Xi_(U-v)-1| <= 1-1/d_v <1,

so Xi_U nonzero and lower ratio bound holds inductively from empty U. If d_v=1 rhs0 and no cycle activity through v, ratio exactly1. This proves uniform CLOSED disk zero-free, even if d_v large, no positive margin shared among v needed. The earlier exact connected-subset Möbius Taylor FPTAS then applies for fixed R>1 on bounded-degree actual ordinary support, including all sign choices and vertex deletions used in cycle conditioning. No general fixed-option-prefix zero-free theorem claimed.

Earlier g>=68 regime is a special certificate: take uniform d_v=d0=50/49, M=R d0 Q, spectral radius <=R d0 alpha<1 by weighted contraction. G_v-1 ≤sum_(l>=68)(R d0 alpha)^l ≤kappa^68/(1-kappa)<1/49=d0-1. Thus verified resolvent condition, B_D=(50/49)n linear. On arbitrary smaller-girth source may still pass actual nonuniform/constant D exact check. No automatic universal D proven.

## 3. Positive cycle-set long-tail bound via inverse diagonal/Jacobi

Let true compatible functional policy law q on current U have any allowed set of EVEN actual cycles (others forbidden), as previous signed-cycle sampler. Its exact positive cycle-set weights for pairwise disjoint allowed S are

    W(S)=2^|S| (prod_(C∈S) p_C) p0(U minus V(S)),
    p0(T)=det(I-Q_T)>0,

with Q_T actual principal restriction of baseline ordinary probabilities (rows not renormalized when exiting T). Acyclic positivity follows Q<=M entrywise (R>1,d>=1) and spectral rho(M)<1, hence each Q_T rho<1 by Neumann/weighted norm. Actual determinant identity earlier.

For any T and v in T, elementary cofactor/adjugate inverse identity (single-index case of Jacobi complementary principal minor):

    p0(T-v)/p0(T) = [(I-Q_T)^(-1)]_vv.

By nonnegative Neumann series and Q_T walk weights bounded by corresponding M full walks, inverse diagonal <=G_v<=d_v. Apply sequentially deleting every actual vertex of C to obtain

    p0(T minus V(C)) / p0(T) <= product_(v∈C)d_v.

This does not approximate determinant or require uniform local return log; exact ratio comparison proven. For every allowed even cycle C, map each disjoint set S containing C to S' without C, injective. By positive weight formula,

    W(S)/W(S') <= 2 p_C product_(v∈C)d_v.

Sum over those S and compare to full normalization:

    Pr_q[C selected] <= 2 p_C ∏_(v∈C)d_v.                     (3)

Applies under any prior allowed/forbidden signs or deletions, true positive cycle-set law corresponding to those signs (allowed only even). Thus long-cycle union bound for integer B:

    Pr_q[exists selected cycle |C|>B]
       <= 2 sum_(|C|>B) p_C ∏d_v
       <= 2 R^(-B) sum_C R^|C| p_C ∏d_v
       <= 2 R^(-B) sum_v (G_v-1)
       <= 2 R^(-B) sum_v (d_v-1).                            (4)

Each cycle's term counted at least once in sum over containing v, exact nonnegative walk bound as in §2. If no cycles, sum0 and trivial. Under polynomial B_D and fixed R, choose B=O(log(N/delta)) to make (4)≤delta/3 (and cap at n; then no long simple cycle). Enumerate actual allowed even cycles length<=B, polynomial under bounded owner option arity. The earlier sequential true sampler now uses this measured certificate in place of highgirth local-return bound:
- truncate all longer cycles (total variation error by (4));
- decide included short allowed actual cycles sequentially with probability 2p_C Z(U-C)/Z(U), approximating required log partitions via uniform (2), relative approximation certified. Excluding changes activity sign + to -, including deletes actual vertices. M,D certificate inherited by nonnegative walk domination; no probability row renormalization.
- after all allowed cycles decided, residual options conditioned acyclic. Exact ordinary determinant prefix self-reduction samples this, even if acyclic mass exponentially small and conditioned rows no longer satisfy original M inequality. This stage does NOT evaluate complex-perturbed true partition.
- actual independent free phases, full real root reconstruction, original physical rows verify. Exact previous error budgets/coupling carry over unchanged.

Thus deterministic FPTAS for true relaxed partition and randomized polynomial TV-accurate policy/word sampler on any actual chart meeting measured D certificate with polynomial B_D, no source girth or global acyclic-mass lower condition. The universal exact5 chart makes underlying option degree bounded. This is an actual new sufficient condition, not a generic D existence theorem. Desired source low-defect tail still separate.

## 4. Mechanical robust certificate acquisition by monotone rounded iteration

D certificate may be directly supplied (check as above), or acquired under a robust comparator condition without knowing comparator. Fix rational R>1, prescribed polynomial upper budget B and inverse-polynomial rational slack gamma>0. Suppose there exists D* with d_v*>=1, sum d_v*<=B, rho(R Q D*)<1 and

    G_v(D*) <= d_v* - gamma     for every v,                   (5)

where G(D)=diag(I-RQD)^(-1). This stronger slack condition for an unobserved comparator is the only new assumption. The output certificate needs merely G(D)<=d, no slack.

Start d_v^(0)=1. At each step form M, verify spectral condition using exact z as §2, compute exact G(D). If G_v<=d_v all v, accept true certificate. Otherwise update simultaneously

    d_v^new = upward grid rounding of G_v(D)+gamma/4,

where grid step h rational, 0<h<=gamma/4 (e.g. gamma/4 itself), rounding means h*ceil(value/h). Thus G_v(D)+gamma/4 <= new <= G_v(D)+gamma/2. Check actual grid values>=1 and sum<=B, abort UNKNOWN if violated or spectral test fails. Use bounded iteration cap e.g. floor(4B/gamma)+1 updates.

Proof robust success. For D<=D* entrywise, M<=M*, spectral rho<1 by nonnegative walk domination or positive weighted norm certificate of M*, and G(D)<=G(D*) since nonnegative Neumann series. Starting d=1<=D*, all iterates stay <=D*: update <=d*−gamma+gamma/2 <d*. Also G_v(D)>=1 for any current feasible M, so initial update increases. By monotonicity of G in D and same upward grid rule, subsequent D^new>=D componentwise. In every FAILED certificate test some coordinate satisfies G_v(D)>d_v, hence its increment >gamma/4, all others nonnegative. Sum d monotonically increases by >gamma/4 per failure and remains <=B, so at most 4B/gamma such failures before a successful G<=d certificate. Exact check at every iterate means no need estimate convergence or assume limit strictness. If no robust comparator, iteration may still succeed, or cap/violation reports UNKNOWN (not proof no D).

Arithmetic: grid values bounded by B with denominator inherited fixed rational h, hence polynomial bit length (B polynomial, gamma inverse-poly, input encoding). Exact G/z inverse computations per iteration polynomial bits via determinant minors; grid rounding prevents uncontrolled denominator growth of repeated resolvent rational maps. Iteration count polynomial B/gamma. Thus under robust comparator condition (5), this is genuine target-free polynomial acquisition of a verified D certificate, not just using known D*. One can try prescribed inverse-poly gamma/budget choices or deterministic expansion within a known bound; no guarantee some such comparator exists on arbitrary source. Comparator not needed to run algorithm, only proof of success. If only weak equality comparator exists, iteration may fail, still honest. No use of original SAT target.

## 5. Scope and strictness

Universal balanced exact5 chart has weighted spectral contraction alpha for all sources. Improved high SOURCE-girth safe threshold 68 yields known uniform certificate, with positive original true relaxed partition sampler as before, even if global acyclic determinant tiny. More generally the actual rational resolvent-diagonal inequality may pass much lower-girth charts or structured weights (e.g. small axis survival), and robust comparator enables mechanical acquisition with no known D. It preserves arbitrary cycle activity sign changes and vertex deletions; conditional arbitrary owner-option prefixes only in final ordinary acyclic sampler. Root's prior exact low-girth L3 cycle-conditioning control unaffected. No claim universal D existence, no proof useful inverse-poly source low-defect tail even when D acquired, no general NP inclusion. Independent proof audit requested.
