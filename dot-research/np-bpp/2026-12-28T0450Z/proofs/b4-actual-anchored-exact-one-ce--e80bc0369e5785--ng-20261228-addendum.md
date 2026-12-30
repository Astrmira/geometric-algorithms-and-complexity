# Sharper anchored exact-one Gram row spectra: low centered tail implies low minimum marginals and square-root planar legal rounding

2026-12-28. Immutable mathematical addendum to b4-actual-anchored-nonuniform-exact-one-PSD-Gram-antipodal-pair-energy-min-marginal-anchored-plane-rank-tail-hyperplane-legal-rounding-proof-20261228.md. All actual physical and Gram hypotheses retained. New exact local centered categorical Gram identity under zero row-sum residual gives a stronger global **square-root in centered leakage** deterministic planar rounding guarantee, without needing the four-vector pairing lemma's quartic tail dependence. Robust extension with actual nonzero row residual. This is a genuine improvement only under measured small centered tail and row energy, not generic acquisition or NP inclusion. True anchored zero-residual SDP is always feasible on YES (true sign rank1), but no proof its optimizer has low tail. Same existing N9 fixed physical incidence; small rational moment mixtures and already synthetic perturbation, no raw rerun or PSD optimization.

## 1. Exact local row covariance identity under the anchored zero-residual condition

Use anchor unit u0, material unit z_v, c_v=<u0,z_v>, soft marginal p_v=(1+c_v)/2, actual centered v_v=z_v-c_v u0, and centered Gram C_vw=<v_v,v_w>. For actual ternary row r=(i,j,k) write residual
       S_r=u0+z_i+z_j+z_k,   delta_r=||S_r||,
       R=sum_r delta_r^2.
Suppose R=0 (each actual row sum exactly zero, not merely a relaxation score with cancellation). Dot with anchor gives sum_(a∈r) p_a=1. Also centered vectors sum zero and each center norm^2=1-c_a^2=4 p_a(1-p_a). For a distinct pair i,j in a row, v_i+v_j=-v_k, so
        <v_i,v_j>= (||v_k||^2-||v_i||^2-||v_j||^2)/2
                  = -4 p_i p_j.
The last equality uses precisely p_i+p_j+p_k=1 (expand or subtract). Thus the **actual 3x3 principal centered Gram** G_r is
                      G_r=4 (diag p - p p^T),             (1)
where p is its three true Gram-marginal bits in real [0,1]. It is exactly four times the covariance matrix of a categorical onehot law with probabilities p; this is a local matrix equality, NOT a claim these local distributions globally glue.

Let m_r=min_(a∈r) p_a. On the two-dimensional subspace y⊥(1,1,1), use actual variance identity
 y^T(diag p-pp^T)y = min_(t∈R) sum_a p_a (y_a-t)^2
                   >= m_r min_t sum_a (y_a-t)^2
                   = m_r ||y||^2.
The matrix annihilates the all-ones vector. Therefore its two eigenvalues on the orthogonal complement are at least m_r, and in nonincreasing order the second eigenvalue of G_r satisfies
                        lambda_2(G_r)>=4 m_r.             (2)
If m_r=0 the bound is trivially nonnegative; no divisions by zero. For p_i=1/3 this lower is exact. Also as an independent exact algebra check in the nonzero case, trace=8 sum_pairs p_i p_j and product of the two nonzero eigenvalues=48 p_i p_j p_k (sum of principal 2x2 minors); not needed for the sharp lower (2). This identity uses true ternary structure (three centered vectors with zero sum fix each pair dot from lengths); no extension automatically to larger rows.

Let a chosen anchored plane contain u0 and one centered line, with actual centered projection P1 and material leakage
          ell_v=||v_v - P1 v_v||^2,    L=sum_v ell_v.
For a fixed row, its three centered vectors form a 3-column matrix. The sum of their squared losses under any common centered line projection is at least the optimal rank-one projection tail, which equals lambda_2(G_r)+lambda_3(G_r)>=lambda_2(G_r). This is immediate because retained projection squared norm along unit direction e is e^T(V_r V_r^T)e<=largest eigenvalue, and nonzero eigenvalues of V_r V_r^T and V_r^T V_r=G_r agree. Ambient extension/artificial line in rank0 only gives zero actual retained norm. Sum actual row leakage across row incidence gives exactly 3L, since each material appears in three distinct actual rows. Thus (2) yields
                 P_min=sum_r min_(a∈r) p_a <= (3/4) L.    (3)
This is stronger than a local Cauchy on four-vector residual alone; low anchored tail forces many actual row small marginal values. No generic small L is proved; optimal true word has one low (zero) marginal per row, but an arbitrary zero-residual feasible SDP can be high rank and have P_min large.

## 2. Robust local perturbation when actual row residual not zero

We retain unit vector and anchor definitions, no assumption sum p=1 now. For each actual row let mu=p_i+p_j+p_k and centered residual S_perp = sum_(a∈r) v_a (orthogonal projection of S_r). Then directly
       |mu-1|=|<u0,S_r>|/2<=delta_r/2,
       ||S_perp||<=delta_r.
Consider delta=delta_r<=1 (so mu∈[1/2,3/2], positive). Define normalized probabilities t_a=p_a/mu; they are nonnegative, sum1, and
                   |p_a-t_a|=t_a |mu-1|<=delta/2.
Compute actual centered local Gram G_r diagonals 4p_a(1-p_a) exactly. Offdiagonal from v_i+v_j=S_perp-v_k:
  <v_i,v_j> = 2[p_k(1-p_k)-p_i(1-p_i)-p_j(1-p_j)]
                                  -<S_perp,v_k> + ||S_perp||^2/2.
The bracket plus 2 p_i p_j equals (2p_k-mu)(1-mu), by expansion:
 p_k-p_k^2-(p_i+p_j)+(p_i+p_j)^2 = (p_k-(p_i+p_j))(1-(p_k+p_i+p_j)).
Thus offdiagonal deviation from -4p_i p_j has magnitude at most
    2|2p_k-mu||1-mu|+||S_perp|| ||v_k||+||S_perp||^2/2
             <=2delta + delta + delta^2/2 <= (7/2) delta.
Here each p in [0,1] gives |p_k-(p_i+p_j)|<=2 and ||v_k||<=1. Compare to the exact categorical ideal T_r=4(diag t-tt^T). Diagonal differences <=2delta by t and p each in [0,1], map x(1-x) 1-Lipschitz. Offdiagonal extra difference from replacing p_i p_j by t_i t_j at most 4delta (via product triangle and |p_i-t_i|<=delta/2, bit values [0,1]). Therefore
        max_abs_entry(G_r-T_r) <= (15/2) delta,
        ||G_r-T_r||_op <= (45/2) delta
by row-sum operator bound for symmetric 3x3. Weyl/variational inequality for symmetric matrices gives actual second eigenvalue
        lambda_2(G_r) >= lambda_2(T_r)-(45/2)delta
                 >= 4 min t - (45/2)delta
                 >= 4 min p - (49/2)delta
                 >=4 m_r-25delta.                         (4)
This handles zero original p (min bound trivial), p near0, and mu as low as 1/2; no derivative divisions by individual p. If delta>1, 4 m_r<=4<25delta and lambda_2(G_r)>=0 PSD, so (4) remains true trivially; do not normalize mu in that case. Thus for every actual row its residual after removing any one common centered line is at least lambda_2, and summing (4), degree3, Cauchy:
                   P_min <= (3/4)L +(25/4) sqrt(N R).     (5)
In particular (5) reduces to the sharp exact (3). This is a measured link between actual geometric spectral tail and a directly usable local min-marginal pairing certificate, not a bound for arbitrary nonunit pseudo-Gram variables. All constants from the actual row Gram and true rank-one line loss.

## 3. Direct projected antipodal pairing (avoid quartic L tail), true deterministic hyperplane/trim

Use the same actual anchor-containing plane and projection p_v^plane from mother note; normalize to planar w_v, choose w_v=u0 if projected vector zero, anchor itself unchanged. Error between planar projection and normalized vector satisfies
              e_v=||w_v-p_v^plane|| <=sqrt(ell_v),
because (1-||p_v^plane||)^2 <=1-||p_v^plane||^2=ell_v (including zero). Original z_v and projected p_v^plane distinct vectors; we only need this within-plane error, not full distance to z_v. For each actual row choose one material a with smallest original soft marginal m_r. In original full ambient space pair anchor with z_a: chord norm exactly 2 sqrt(m_r). Pair the two remaining material vectors together: their sum equals S_r minus anchor-pair sum, norm <=delta_r+2 sqrt(m_r). Thus original pair chord sum <=4 sqrt(m_r)+delta_r. Orthogonal projection onto chosen plane cannot increase either pair-sum norm. Normalizing the three material projections increases sum of these two pair-sum norms by at most sum_(v∈r) e_v, every material appears in one of the two chosen pairs, anchor no error. For any plane hyperplane whose signs are opposite on both pairs, exactly one material sign equals anchor. The mother note's exact unit sign formula bounds probability that a pair has same signs by its unit pair-sum norm /2. Therefore a uniform plane hyperplane yields
       Pr(row count-one failure)
                <= 2 sqrt(m_r)+delta_r/2 +(1/2) sum_(v∈r) sqrt(ell_v).
This holds even for large values (then bound might exceed 1, harmless), and pair choices can differ across actual rows. Global single hyperplane sign agreement word, no independence assumption. Summing and Cauchy, cubic incidence:
       E B <= 2 sqrt(N P_min)+(1/2) sqrt(N R)
                                   +(3/2) sqrt(N L).       (6)
As in mother note, the exact rational hyperplane event sweep of the actual chosen plane selects a true word with B no greater than this average, no random arithmetic needed. Its actual true legal trim (overweight bounded by 2B/3 because bad row counts<=3, each selected material degree3) gives D_final<=3B, full verification. This is a separate measured upper alternative to the previous quartic four-vector bound; take smaller verified true certificate.

In particular when R=0,
         B <= (sqrt(3)+3/2) sqrt(N L)
           <= (sqrt(3)+3/2) sqrt(2 N L_*)                   (7)
using exact (3) and the prior actual anchored pair-span selection L<=2 L_*. This is square-root dependence in L_* (rather than N^(3/4) L_*^(1/4) dependence of the four-vector pairing route). For general R combine exact robust (5) with (6) to obtain
       B <= 2 sqrt(N[(3/4)L+(25/4) sqrt(N R)])
                       +(1/2) sqrt(N R)+(3/2) sqrt(N L).
Both certificates may be capped by N. This retains square-root dependence in L for exact/sufficiently tight R, with quartic-type R term potentially needed by degeneracy. We make no claim of best constants or necessary actual defect bound from R,L: these are constructive upper estimates. If P_min directly measured is even smaller than (5), use it directly in (6) or original high-rank randomized chord bound (no projection needed in randomized version). This complements rather than replaces the actual four-vector lemma.

Every exact-one YES admits R=L_*=0 anchored rank1 Gram if a target known; the hard part remains discovering a low-tail zero-residual Gram or low P_min on arbitrary source. A convex feasibility oracle for R=0 need not produce such a Gram. This addendum does not turn rank minimization into a convex objective, nor prove projection-tail smallness universally.

## 4. Fixed tiny exact algebra/actual Gram checks

Companion replay (exact rational arithmetic, no new PSD/physical solve) checks all153 probability triples on denominator16 simplex. For each verifies every principal minor of 4(diag p-pp^T)-4m(I-11^T/3) nonnegative (exact spectral lower (2)), and exact product of eigenvalues via principal-minor sum48 p1p2p3. Continuous proof above, finite check only.

Same already used actual N9 linear cubic grid incidence, known three exact legal color words, full physical chart not retuned. Use their true sign outer product anchored Grams (one chosen independent coloring word each), mixtures as exact probabilities. Recompute actual local centered Gram entries, actual row residual squares, P_min, exact min anchored material plane leakage and robust entry error. Results:
* Existing exact two-word rank2 equal mix: R=0,P_min=0,L=0, all nine local matrices exactly equal (1).
* Uniform three actual exact color words equal mix: R=0,P_min=3,L=4 (centered rank2), actual exact identity (1), verifies zero-residual SDP can be non-planar anchored despite known planar/rank1 targets. No low P_min automatically from R=0.
* Fixed exact R0 tiny third-phase mixture weights (99/200,99/200,1/100): R=0,P_min=9/100, actual chosen L=594/2525, local exact identity. Genuine nonzero centered tail but small measured min marginal; scaling of (7) improves prior quartic dependence at small tail, no empirical output improvement claim.
* Existing synthetic 1/100 identity perturbation of two-word Gram: R=9/25, every row residual square1/25, P_min=9/200, L=199/1250, actual max entry deviation from normalized categorical ideal=400/40401, within rigorous 7.5 delta per row. Exact robust global inequality checked (rational square comparisons).
All four retain full known material IDs/actual row scopes. No new optimizer, no actual raw tuning, no generic acquisition or NP inclusion. 
