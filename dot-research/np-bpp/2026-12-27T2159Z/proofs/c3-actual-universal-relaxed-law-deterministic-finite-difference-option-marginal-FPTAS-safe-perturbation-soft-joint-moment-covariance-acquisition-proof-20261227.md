# Deterministic finite-difference acquisition of actual option conjunctions and soft true-law moments

2026-12-27. Complement to universal true relaxed owner-law FPTAS/sampler and adaptive bias theorem: exact multi-affinity of the true unnormalized partition in actual selected-option weights gives actual joint option marginals by mixed finite differences of safely perturbed partition evaluations. A small positive multiplicative perturbation of selected weights decreases no spectral/row-scaled safety beyond a controlled factor under normalization. Hence all individual conjunctions of logarithmically many actual options can be approximated deterministically in polynomial time, log-squared conjunctions in strict quasipolynomial. With a fixed positive paid floor, true conditional successor stopping already proved extends to total (possibly asymmetric) paid weight; bounded joint successor leaf tables then yield deterministic polynomial first physical defect moment and actual option-label covariance estimates, degree O(log N) moments QP. This gives deterministic measured coordinate optimization for softly weighted charts. NOT exact arbitrary long fixed-prefix conditioning, no general signed true-law CE from these finite differences, and no universal useful tail/NP inclusion.

Dependencies: earlier C3 universal balanced exact5 phase-relaxed chart, arbitrary-sign row-compression FPTAS and sampler (Barvinok arXiv:1801.04191, Patel-Regts1607.01167), soft paid conditional cycle-count comparison, joint successor moment leaf trees and adaptive safe weight-domain theorem. This is a new deterministic option-marginal derivative method, not a substitute for exact signable determinant row restriction.

## 1. Exact mixed finite difference identity for actual conjunctions

Use actual fixed owner-option chart with ordinary XOR/terminal/paid phase choices and true compatible truth/witness law. True unnormalized partition

    Z(w) = sum_(actual compatible pairs (pi,x)) product_i w_(i,pi(i)).

Actual option IDs distinct; compatibility/phase assignments determined by selected labels and options, not weights. Every term uses exactly ONE actual option from every owner. Thus Z multi-affine HOMOGENEOUS of degree one in each owner's entire option-weight row, irrespective of true cycle correlations. This applies to zero/high/soft paid law whenever original Z>0. The normalized true joint law is q_w.

Fix actual conjunction A specifying k distinct owner's selected option IDs o_i, with positive original weights. If two different IDs specified for same owner, joint probability0; merge identical duplicates. If requested option weight0, probability0. Let tau>0 fixed small rational. For each subset S⊂A define w^S by multiplying the specified chosen option's original weight by 1+tau for owners in S, all other actual weights unchanged. Then exactly

    Z(w^S)/Z(w) = E_q_w [ product_(i in S) (1+tau 1[pi(i)=o_i]) ].

Ordinary normalization of baseline option probabilities may change under perturbation; this identity is for UNNORMALIZED true partitions with original product option weights, so no missing normalization factors. It holds because each owner chooses precisely one option. Expand mixed finite difference:

    sum_(S subset A) (-1)^(k-|S|) Z(w^S)/Z(w)
       = E_q_w [ product_(i in A) ((1+tau 1[pi(i)=o_i])-1) ]
       = tau^k Pr_q_w[A].

Hence exact identity

    Pr_q_w[A] = tau^-k sum_(S subset A) (-1)^(k-|S|) Z(w^S)/Z(w).   (1)

For k=0 interpret conjunction1. No derivative approximation or infinitesimal step: finite differences EXACT by row multi-affinity. Repeated owner queries must deduplicate (otherwise would not use the identity as stated). This computes true selected-option conjunction masses, not physical root pin probabilities; root readouts later.

## 2. Safe normalized Q perturbations under the row-compression FPTAS

Suppose original actual chart has fixed positive rational similarity h satisfying

    sum_(ordinary options e:i->j) p_i(e) h_j/h_i <= lambda <1

for each owner, with constant lambda<1 and bounded actual option degree/underlying graph degree. Here p_i(e)=w_e/T_i, T_i=sum actual weights at owner. Universal balanced exact5 chart has such h by weighted spectral contraction (and safe bias/polytope domains preserve); adding constant paid decreases ordinary Q. This condition gives universal arbitrary-cycle-sign uniform zero-free via previous row-compression proof, and deterministic connected-subset partition FPTAS.

For changed owner i in S, its perturbed total T_i'=T_i(1+tau p_i(o_i)), and normalized option probability

    p_i'(e) = p_i(e) (1+tau 1[e=o_i])/(1+tau p_i(o_i))
             <= (1+tau) p_i(e).

This holds also if specified option is paid/terminal, where ordinary weights unchanged but denominator rises. For unchanged rows same. Thus NEW ordinary Q' entrywise <=(1+tau)Q. With SAME actual h, each scaled ordinary row sum <=(1+tau)lambda. Choose tau fixed positive rational so lambda':=(1+tau)lambda<1. E.g. if lambda=0.9, tau=1/32 gives .928125; if lambda=0.95 choose tau=1/64 gives .96484375. For any subset S and any k, same safe gap lambda' constant, not (1+tau)^k per row, because each distinct owner weight perturbed at most once. Bounded actual support unchanged. FPTAS of true normalized cycle-tilt partition works uniformly for those weights. To get true Z(w^S), multiply normalized partition by exact product T_i' and any fixed free-nonowner phase factor 2^f. This preserves relative approximation. All rational input weights and h fixed polynomial bit length; tau perturb adds constant bits. We do not fix options to probability1 (would break row safety).

## 3. Exact error amplification and complexity

For every S⊂A, exact ratio R_S=Z(w^S)/Z(w) lies in [1,(1+tau)^|S|], by its nonnegative actual product expectation. Obtain positive rational relative epsilon approximations to numerator and denominator using deterministic FPTAS (including accurate rational exponentiation of approximate log). For epsilon<=1/4, resulting ratio error at most 3 epsilon R_S, since

    (1-eps)/(1+eps) <= Rhat/R <= (1+eps)/(1-eps).

Thus from (1) computed signed finite-difference estimate Rhat_A has additive error bounded by

    |Rhat_A-Pr_q[A]|
       <= 3 epsilon tau^-k sum_(S subset A) R_S
       <= 3 epsilon [2(1+tau)/tau]^k.                         (2)

Take epsilon<= mu/(3 [2(1+tau)/tau]^k) for desired additive mu, also cap1/4. All constants rational exact. Output certified probability interval [max(0,Rhat_A-mu), min(1,Rhat_A+mu)] (or intersect after checking bounds; true probability guaranteed in it). A negative numerical estimate is not asserted negative true probability, and zero mass not generally proven just by approximate small interval. Conflicting conjunctions exactly mass0 by actual IDs.

FPTAS precision exponential in k but not total chart size: for fixed safety gap, tau constant, mu inverse-poly, running time 2^k * poly(N, 1/epsilon)=N^O(1) exp(O(k)) (with fixed constants). Thus actual conjunctions k=O(log N) and inverse-poly additive tolerance approximate deterministically in strict polynomial time; k=O(log² N) strict N^{O(log N)}. More generally if mu=exp(-O(log²N)) the latter bound remains. Exact signed subtraction uses polynomial bit-length rational estimates with denominators/precision specified (FPTAS cost covers bit operations), no floating cancellation inference. This is not relative approximation of an exponentially rare conjunction (could require smaller mu and more time). In particular cannot apply to arbitrary long owner prefixes with exponentially small conditional mass to claim universal deterministic sampling/CE. A small prefix conditional ratio can be estimated only if numerator/denominator additive tolerances and proved lower mass suffice.

## 4. Soft total paid stopping and true joint physical defect moment estimates

For true compatible policy law, positive symmetric paid was previously shown to imply uniform fresh-owner stopping. The following slight generalization suffices for biased weights with phase-specific/asymmetric paid tokens. At owner i total paid phase-token weight L_i>0 (sum of fixed-bit paid options, can be asymmetric); total nonpaid W_i. Condition on ALL OTHER selected actual options in a positive-mass event. Remove i's outgoing choice; its incoming reverse tree has free root bit x_i, all other compatible components and actual nonowner roots have C>0 assignments. Each paid token prescribing one bit produces exactly C assignments, regardless bit. Combined paid weight count L_i C. Any ordinary/terminal nonpaid option yields at most 2C assignments (cycles even can allow both root phases; odd none; elsewhere fixed by successor one). Thus

    Pr_q[i paid | all other choices] >= L_i/(L_i+2W_i).

Average over unobserved other options yields same lower bound conditional on any adaptive positive history of specified options OTHER than i. So if paid fraction L_i/(L_i+W_i)>=beta constant for every owner, uniform lower probability alpha>= beta/(2-beta)>0. This does not make paid choices independent. It does not hold if i's own paid options explicitly forbidden in current history; initial exploratory trees only query fresh distinct owners. We need positive total paid weight constant floor, not one fixed symmetric choice each (asymmetry allowed). Adding actual phase-specific paid tokens lowers ordinary transition probabilities; safe row normalization/FPTAS retained provided current weighted law/perturbations meet §2. One can enforce floor while allowing moderate phase biases/row polytope moves. Actual paid tokens do not automatically correspond to false source rows; all defects evaluated.

For an actual starting owner root, under true correlated policy, trace selected ordinary successors. Unresolved after L tests implies all L fresh distinct chosen options ordinary; any terminal/paid/repeat resolves. Conditional paid lower alpha at every fresh query gives unresolved probability <=(1-alpha)^L. For joint actual ordered tuple of j rows, arity b, trace at most bj actual root paths, reusing specified choices, detect cycles, record exact actual phase anchors/XOR readouts; true odd-cycle policies mass0 and can be exactly skipped if revealed. Union over starting paths gives unresolved mass <=bj(1-alpha)^L, even though true policy choices correlated. Choose L=O(log N) for inverse-polynomial tolerance (alpha fixed). This true-law stopping bound uses soft paid floor; universal zero-paid independent path contraction does not directly imply same conditional bound under true q. No such claim.

Each fully resolved joint leaf is conjunction of at most bjL distinct actual owner option IDs and determines exact conditional phase probability that ALL tuple rows false (0 if contradictory common-anchor/fixed literal requirements, else 2^-s distinct required fair phases). Unresolved leaf lower0 upper1; same proof as earlier joint leaf theorem, including actual root/cycle coalescence. For every full policy compatible with leaf, resolved conditional probability identical, so leaf mass times that value correct. Leaf sets partition actual policy space (skip incompatible/zero leaves if proven). Use finite difference (1)-(2) to approximate LEAF PROBABILITY in original true law. With H bounded actual menus, at most H^(bjL) leaves per tuple. Choose per-leaf certified additive tolerance sufficiently small relative to this bound, e.g. target tuple error eta/4 times inverse of number possible leaves. Sum lower/upper intervals (nonnegative mass bounds), actual exact resolved values, unresolved lower0 upper1. Total tuple interval width <= true unresolved mass + sum leaf mass estimation errors (a factor2 safe); no cancellation/false positivity assumption. Normalize m^-j sum over ordered real row tuples to get normalized true defect moment E[(D/m)^j] within prescribed additive eta. All actual physical rows included (verified chart backfill and constants). j=0 exact1.

Complexity for b,H constant:
- j=1, L=O(log N), per-leaf k<=bL=O(log N), #leaves poly, inverse-poly leaf tolerance. Each marginal finite difference polynomial by §3; m rows, so deterministic POLYNOMIAL-time true expected physical D/m estimate to any prescribed inverse-poly additive tolerance at fixed paid floor/safety margin.
- all j<=d=O(log N), L=O(log N), k=O(log² N), per-leaf tolerance exp(-O(log² N)) (because #leaves can be exp O(log²)). FPTAS/finite difference each strict QP, #tuples m^d and total leaf count strict QP, product strict N^{O(log N)}. Thus deterministic true higher moment interval acquisition under these actual conditions, without Pólya signability or exact marginal determinants.

One can use a positive signed threshold polynomial LP with these initial certified moment bounds to verify existence of a real good word under actual law. Universal approximate sampler may then acquire it if tail mass sufficient (a normalized polynomial bounded by1 and positive expectation eta implies allowed event mass>=eta). But **no deterministic full true-policy CE from these approximate leaf marginals**: conditioning on arbitrary long prefixes inside true law would need evaluating normalized masses of increasingly many fixed owner options, for which (1)-(2) can be exponential and additive errors insufficient. This note is deterministic moment/marginal acquisition, not a proof of general deterministic exact conditional sampling. Earlier repaired-product CE distinct.

## 5. Deterministic adaptive objective/covariance estimates and local optimization

For the adaptive relaxed-law weight domain, with true paid floor constant and safe similarity margin, §4 supplies deterministic polynomial estimates of actual normalized mean f=D/m at any candidate rational weights satisfying conditions. Thus evaluate current and all row-candidate endpoint/vertex updates deterministically to additive eta rather than randomized sampling; accept only if estimated improvement>=4eta, guaranteeing true decrease>=2eta; after O(1/eta) strict rounds halt with no measured one-coordinate improvement >6eta (as earlier). No new global optimum or useful tail claim. For arbitrary safe row updates that remove paid floor, the deterministic depth guarantee no longer asserted; randomized sampler still available. Restrict domain to total paid fraction>=beta constant if using this deterministic method. This can be a linear constraint on per-row normalized option distributions.

Direct deterministic covariance estimates also possible. Let s_i=±1 actual source label sign of selected option i (paid/terminal labels included). E[s_i] obtained from 1-owner option marginals via (1). For E[f s_i], augment each actual row's joint successor decision tree by querying actual selected option of owner i if not already specified; branches bounded by H factor, distinct choice dedup. Its actual label sign known at leaf. Multiply resolved exact false probability by that sign and leaf mass; unresolved bound [-1,1] (or sharper sign-specific range) with same initial unresolved mass bound. Approximate absolute leaf masses as §4, accumulate signed contributions with certified absolute error. No assumption s_i independent of root readouts. Thus deterministic polynomial E[f s_i], covariance, or g_i=s_i/(1+s_i u_i) at phase bias (bounded for fixed box), enabling exact reweight update estimates under earlier covariance identity. Alternative evaluate objective at each candidate directly. This is a genuine deterministic perturbation acquisition tool but remains local measured optimization. Adding paid to improve evaluability may worsen actual useful-tail behavior, no guarantee.

Higher true moments can measure actual tail certificates under safe soft law, not obtain low-tail automatically. Finite difference relative approximation costly for extremely small useful probabilities. No arbitrary source-pin tilt covered; source label absolute match interactions still separate.

## 6. Fixed actual balanced n3 lowgirth option-marginal control

Reuse exactly previous n3,m5 proper actual balanced source (+++),(-++),(+-+),(++-),(---), verified owner tokens [+1,+2,+3,-3,-1]. Option menu counts4,3,4 (terminal weight2), true relaxed partition44. No paid floor needed for this finite-difference identity control (it tests marginals only, not stopping). Choose fixed perturbation tau=1/16, safe for baseline similarity lambda.9 with new row bound .95625<1. Enumerate every actual conjunction with at most one option per owner: k1 count11, k2 count40, k3 count48, total99. Compute exact event unnormalized mass by direct full truth-word weights retaining only specified actual option IDs. Independently for every subset perturbation compute original full truth-weight partition with specified option weights scaled from w to17w/16; scale all rows by16 so integer arithmetic. Verify (1) equivalently finite-difference integer sum equals 16^(3-k) times exact event mass.

Fixed exhaustive results (standalone JS companion):

    k                 1     2     3
    conjunctions     11    40    48
    exact zero mass   0     9    28
    max mass         32    12     4

All99 exact identities match across 566 perturbed partition evaluations; baseline true Z=44. This is direct actual conjunction/multiplicity verification including zero events, not implementation test of approximate FPTAS at huge n. No retune, reuse audited actual lowgirth source. Soft stopping theorem mathematical; previous L3 cycle control and paid conditional proof separately verified.

## Scope

Deterministic high-order ACTUAL selected-option conjunction estimation by safely perturbed full true partitions, with rigorous finite-difference error amplification. True soft-law bounded successor moment/covariance approximation and deterministic local weight descent now possible without determinant signability. Arbitrary long prefix conditioning, small paid-free true-law depth, universal low-defect probability or global convergence not claimed. No NP inclusion. Independent audit requested.
