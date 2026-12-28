# Direct positive Fourier indicator certificates from exact min-sum elimination

2026-12-28. Graph/C3/B4. A practical certificate extraction bridge: an exact measured-width weighted parity-factor solver can return an explicit nonnegative Fourier-indicator decomposition attaining the true minimum, without solving a coefficient LP. This is distinct from C3's exact global moment-polytope bag theorem, although both use verified actual phase spans. No stock run or generic low width.

## 1. Exact phase chart and finite objective

Let V be the verified independent binary phase normal space, with actual distinct nonzero label normals a_i spanning it. A label evaluation vector t_i=b(a_i), b∈V*, is characterized exactly by a COMPLETE set of homogeneous binary linear dependency rows on the labels. An arbitrary complete relation bank is sufficient; in the intended native case it is the actual ternary parity basis of rank |S|-dim V. Any actual affine offsets are separately tracked. All equations here are identities on the entire supplied affine phase chart. They are not NONLINEAR exact-target restrictions imposed on the true objective domain.

Represent a real rational objective Q(b), finite on every global phase, by a constant and finitely many actual local finite-valued tables on label scopes. For the native odd chart, take actual selected weight W, a constant plus signed unary physical costs. Since every actual original row odd, the exact count-three objective on this entire chart is Q=(3W-N)/2>=0. One can work directly with Q or transform an extracted weighted certificate as described below. Include the complete parity relations as extra factor tables of cost zero on satisfying local bit tuples and +infinity on violations. Add zero unary factors for isolated labels if needed. The minimum over all label assignments of the sum of these finite costs and hard parity tables equals the true minimum over full actual phases; infeasible assignments have infinite total cost, and the complete linear evaluation criterion excludes every spurious assignment.

A crucial scope condition: all HARD factors are satisfied by EVERY actual chart phase, not just the unknown exact target. If one uses arbitrary hard nonlinear target-filtering factors instead, the proof below need not give finite bag tables on every chart phase and cannot be invoked as a nonnegative identity for the full-chart objective. Finite local defect costs, rather than infinite exact-target exclusions, are appropriate here.

## 2. Ordinary min-sum elimination and finite phase-restricted messages

Use any verified variable-elimination order on the explicit factor graph. At step j eliminate label variable i. Collect all currently incident factor tables F_1,...,F_p whose scopes contain i, and let B_j be the union of their scopes, including i. Let N_j=B_j minus {i}; an isolated zero-cost unary variable has an empty N_j. Define the exact message

    M_j(t_N) = min_(v in {0,1}) sum_(ell=1)^p F_ell(v,t_N).

For a value t_N with no finite extension this message is +infinity. No negative infinity occurs, since each min has two choices and input finite rational costs or +infinity only. Replace the incident factor list by this one message on N_j; leave all others unchanged. Repeatedly do this until only constants remain. This is standard exact existential/min-sum elimination: for any assignment of surviving variables, the minimum over the eliminated variables equals the sum after elimination. The final constant Q_* is precisely min over all full genuine phases Q. All original local scopes, hard parity factors, repeated physical weights and constants retained exactly.

Here is the finite-value fact needed for certificate extraction. For ANY true global phase b, every original finite objective factor is finite, and every hard relation factor is zero. Inductively every current factor table is finite on the restriction of this same phase to its scope: a newly created message M_j is finite at b|N_j, since the bit b(a_i) is one of its choices and all its incident factors are finite there. This induction holds for all b, not just one minimizing phase. Now any linear evaluation e of the actual normal subspace

    U_j=span{a_i : i in B_j}

extends to a true global functional b on V (linear functional extension from a subspace). The corresponding assignment on the bag is therefore within the finite-value regime of every incident factor and its message. In particular no infinity-minus-infinity expression will occur in the following construction. Other assignments of independent formal label bits on B_j which do not arise from a linear phase need not have finite messages and are never used as certificate phase profiles.

## 3. Local slack certificate and exact telescope

For each elimination step enumerate the at most 2^{dim U_j} evaluations e∈U_j*. Evaluate on its actual label-bit tuple, and define the finite rational slack

    R_j(e) = sum_ell F_ell(e applied to the labels of its scope)
             - M_j(e applied to the neighbor labels N_j).

Because the bit e(a_i) is an allowed minimization candidate, R_j(e)>=0. All values finite by §2. Define this as a function of a full phase by evaluating its restriction to U_j. It is a true pointwise nonnegative function on the entire chart, even where there are no exact targets.

On any full phase b the sum of all current factor values decreases by exactly R_j(b|U_j) at elimination j: the unchanged factors cancel, and the incident sum is replaced by M_j. Initially the hard factors contribute zero on b, so the sum equals the true Q(b), including its constant. Finally the sum is the exact scalar Q_*, independent of b. Thus literal telescoping gives

    Q(b) = Q_* + sum_j R_j(b|U_j) for EVERY phase b.

For each bag use the full Fourier evaluation partition

    I_(U_j,e)(b)=1 if b|U_j=e, else 0
               =2^(-dim U_j) sum_(a in U_j) (-1)^e(a) chi_a(b).

Then R_j(b|U_j)=sum_e R_j(e) I_(U_j,e)(b). Consequently

    Q = Q_* + sum_(j,e) R_j(e) I_(U_j,e)

is an explicit exact coefficient certificate with all indicator multipliers nonnegative. Every introduced virtual character's coefficient is exactly zero if absent from Q, because the pointwise identity holds at every full independent phase and finite binary characters are an independent basis of its function space. Check the exact Fourier coefficient equality if delivering an independently verifiable certificate. If Q>=0 on the full chart then Q_*>=0, so this is precisely a positive indicator certificate with beta equal to the true optimum. No LP optimization or assumed global pseudo-law is needed. It also implies the normalized dual minimum of this particular bank equals the actual optimum by the standard pointwise/dual inequality and integrality of deterministic phase points; this objective exactness does not assert arbitrary new unrepresented character coordinates globally realizable.

In the native weighted-odd objective, if the DP optimizes W directly, it produces W=W_*+sum R_j I. Multiply by 3/2 and subtract N/2 to get Q3=(3W_*-N)/2+sum (3/2)R_j I. The constant is nonnegative by the full odd identity, and strictly positive iff no exact target on that target-covering chart. Thus measured exact odd minimum W13488 on N40320 would give beta72 directly on the full raw chart. This is a conditional use of root's separately verified measured output, not a new actual certificate run.

## 4. Rank and complexity, actual robust proof use

Let the measured elimination width w be the maximum number of distinct other variables N_j in an elimination step. Then |B_j|<=w+1 and dim U_j<=w+1 (possibly much smaller due to actual dependencies). A full bag basis and all its phase profiles are obtained by exact binary Gaussian operations; each profile gives all local label bits, so message lookup and slack subtraction exact. There are polynomially many elimination steps and factor table operations times 2^{O(w)}. The bag phase indicators have at most 2^{w+1} terms each and at most that many phase profiles per bag. Thus explicit certificate extraction and optional Fourier coefficient verification take 2^{O(w)} poly(input size) rational operations, with polynomial bit lengths for the measured encoding: each finite message is a sum of original rational costs from its eliminated factors (the usual elimination scope partition of original terms), each optimum is attained by a finite choice, and slack subtracts such sums. No unbounded symbolic coefficient blowup. Grouping duplicated identical atoms optional. This is conditional on the exact measured width and complete dependency representation; no generic width guarantee or method for automatically acquiring globally favorable order is asserted.

For FULL raw affine odd charts, choose concrete representative physical unit forms of the actual label normals (with their known offsets) in each bag basis. That gives legitimate concrete off-chart lifts of these genuinely nonnegative indicators as in B4's robust Fourier transport theorem. Therefore this DP certificate is an automatic source of candidate robust positive identities from a measured exact odd solve, with no coefficient LP needed. Robust allword LEGAL gap still requires separately verified row-span witness charges and any tracked pin compensation; positivity of this odd certificate alone is not an arbitrary nonodd lower. High-girth bounded-rank robust accounting limitations may apply. If a restricted/canonical chart contains untracked pins, do not feed the certificate into a raw robustness statement without tracking them.

The theorem has an analogous tree-decomposition message form, but direct elimination is enough for the measured paired solver. It is distinct from C3's explicit exact moment-polytope bank built by tree glue and hidden syndromes: that theorem characterizes ALL represented normalized moments, while this extracts the optimal nonnegative certificate constructively from the min-sum numerical messages. Both agree on objective exactness. C3 confirmed separate contribution, B4 robust transport/indicator framework credited. No generic NP/QP/BPP result or new raw access.
