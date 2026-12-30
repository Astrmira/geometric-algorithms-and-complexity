# Simultaneous component union activation: exact cubic physical gain and two-stage conditional expectation
2026-12-27 | B4 | Pure mathematics | Measured nonlinear continuation

This is a substantive extension of the actual nonlinear individual-component payoff theorem. It uses simultaneous probabilistically coupled flips of original truth variables through their acquired connected components, so it can improve even an incumbent for which every individual component move is nonimproving and the full complement is no better. The ordinary independent product-law calculation itself is elementary; the new acquisition is its combination with the actual compressed orientation/ancestry partitions and a signed exact two-stage conditional expectation. No generic favorable cubic or scalar parameter is assumed.

Mother proof: b2_native_actual_source_nonlinear_physical_row_component_gain_partition_truncated_ancestry_decision_tree_exact_CE_no_energy_penalty_strict_control_20261227-proof.md. It constructs actual layer components, verifies predecessor orientation bits and provides a local decision tree certifying admissible component partitions at each physical row. The following theorem can also be applied to ANY already verified variable partition, including a single component or singleton components.

## 1. Independent component activation gives an exact physical cubic

Fix an actual current Boolean source word w, in a proper CNF of physical row arity <=3. Row weights w_r are arbitrary nonnegative rational defect weights (unit for the exact-five source). Let h(w) denote actual false-row weight. Take a partition of the actual truth variables into components C. This may be one of the two actual retained layer weak-component partitions from the preceding framework, with any already verified binary base-node contraction, or another verified partition.

Choose a scalar p in [0,1]. Independently for each component C, set its activation bit X_C=1 with probability p. The actual new truth word flips ALL variables in the union of activated components, and keeps the rest unchanged. Distinct components are disjoint as truth sets. Their physical touched rows need not be disjoint; indeed the purpose is to account exactly for their simultaneous nonlinear interactions. No additive-independent-set assumption is made.

For a physical clause r, let pi be the partition of its literal positions induced by variable component membership. Let T be its previously true literal positions and F its previously false positions. Denote by t the number of DISTINCT parts meeting T and by f the number of DISTINCT parts meeting F. If a part meets both T and F, call it mixed.

The exact expected improvement contribution of this row, divided by its weight, is
\[
 g_r(\pi;p)=
 \begin{cases}
 1-(1-p)^{d},& T=\varnothing,\ d=|\pi|,\\
 0,& T\ne\varnothing\text{ and a part is mixed},\\
 -p^t(1-p)^f,& T\ne\varnothing\text{ and no part is mixed}.
 \end{cases}
\]
Proof: a false row is repaired iff at least one of its distinct touching components is activated; its probability is the first expression. A good row becomes false iff every component carrying a true literal is activated AND every component carrying a false literal is inactive. If these sets intersect, the event is impossible. Otherwise they are disjoint sets of independent component bits of sizes t,f, giving the third expression. Each physical row is counted once. This handles binary and ternary rows, repeated component memberships within a proper row, and overlapping effects of different activated components exactly.

The total expected gain
\[
 H(p)=\mathbb E[h(w)-h(w^X)]
     =\sum_r w_r g_r(\pi_r;p)
\]
is a rational polynomial of degree at most three. This follows directly from the arity bound: d<=3 and, when no mixed part, t+f<=3. In particular H(0)=0. At p=1 all components activate, so H(1) is the true full-complement gain (oldbad rows repaired, alltrue rows become false, the rest stay good).

The derivative at p=0 equals the sum of true gains of every INDIVIDUAL component flip against w:
\[
 H'(0)=\sum_C [h(w)-h(w^C)].
\]
Indeed a false row contributes derivative d, exactly the number of distinct component flips repairing it; a good row contributes -1 precisely when t=1 and no mixed part, exactly the condition for one individual component to contain all true literals and no false ones. All other good derivatives are zero. This recovers the direct individual-component partition payoff theorem in the infinitesimal limit. Crucially positivity of H'(0) is not required for H to be positive at an interior p.

If some already pinned coordinates are not considered active variables, simplify physical rows by those fixed literals: any row with a fixed true literal never contributes gain/loss; remove fixed false literals from its actual component-position list. Empty permanently false rows contribute zero gain, and unit rows satisfy the same formula. The theorem can therefore be applied to a verified safe-contracted source and its exact fixed-private backfill.

## 2. Exact scalar positivity certificate and actual activation CE

For a fixed partition the coefficients of H are acquired by direct physical row evaluation. To certify a positive p, it is enough to find a rational p in (0,1] with H(p)>0. In fact this scalar positivity question can be decided exactly with rational arithmetic: write H(p)=p q(p), where q is a rational polynomial of degree at most two. (If H is identically zero there is no positive gain certificate.) A maximum of q on [0,1] is at an endpoint or its derivative's zero if that point is inside and it is concave. These are rational candidates. If q is positive at an interior candidate or at p=1, use it. If its only chosen positive maximum is at p=0, by continuity there is a positive rational p>0; explicitly for q=a+bp+cp^2 with a>0 choose
\[
 0<p\le\min\{1,\ a/[2(|b|+|c|+1)]\}.
\]
Then q(p)>=a/2>0. If no candidate has q>0, H is never positive on (0,1]. This procedure finds an actual rational positive-expectation witness exactly, if one exists, with polynomial bit length. It is not necessary to compute the exact cubic maximum; approximate maximizing S could also be obtained by scalar root isolation, but positivity is enough for strict progress.

Given ANY rational p with H(p)>0, deterministically acquire a real truth word at least as good as the expectation. Assign component activation bits one at a time, choosing the value whose conditional expected physical gain is greater. Under the independent Bernoulli law the two conditional values average to the current value with weights 1-p,p. Each row's conditional probability is evaluated exactly using its actual component memberships: if a bad row already has an active touching component its repair indicator is one, if all touching inactive zero, otherwise the same independent product over its unassigned component bits; similarly the good-row false event is either impossible under the prefix or the product of required remaining activations/inactivations. Mixed parts remain impossible loss. These are rational values with polynomial bit length. For p=0 or 1 simply take the unique positive-probability choice at each bit. After assigning all bits the conditional expectation is the actual physical gain, hence at least H(p)>0. This is a deterministic verified simultaneous union flip, not a probabilistic acceptance of an unevaluated word.

This procedure optimizes only a single scalar and then a product-law conditional expectation; it does not claim to solve the unrestricted global choice of component activation probabilities or Boolean component assignments. That unrestricted problem can still encode the original source.

## 3. Two-stage orientation and activation under truncated ancestry

Recall the actual schedule framework of the mother theorem. Binary mandatory components can first be contracted; actual cross events/bundles are oriented toward assigned endpoints. Candidate indegree is at most two per base node, and two candidate incoming edges carry opposite layer literals of the same independent orientation component bit. A complete orientation t determines two actual retained layer graphs of indegree <=1, whose weak components partition the truth variables. For each layer ell, let \(H_\ell(t,p)\) be the exact cubic expected union-flip gain of Section 1 for that partition.

Fix a rational p in [0,1]. For each physical row and layer build the joint truncated predecessor decision tree of the direct-payoff mother theorem at depth L: at most L predecessor tests from each of at most three row base nodes, each test uses at most one independent orientation bit (reuse if already queried). Thus at most 2^{3L} disjoint exhaustive conjunction leaves. At a leaf the observed walk meetings, completed roots and directed cycles give certified equality/disequality relations on the row's at most three component memberships. Enumerate all admissible partitions consistent with those true relations (at most Bell(3)=5). At this leaf store the MINIMUM of \(g_r(\pi;p)\) over these partitions. Some abstract partitions may be unrealizable, but the actual completed orientation partition is among them. This is therefore a pointwise lower bound on the exact expected row gain of the subsequent independent component activation.

Let F_p(t) be the sum across both layers and all weighted physical rows of these stored lower leaf values at orientation t. Then
\[
 F_p(t)\le H_0(t,p)+H_1(t,p)
\]
for every complete orientation. Compute its exact expectation over the independent fair orientation bits: each leaf requiring d distinct bits has probability 2^{-d}, and its stored value is rational because p is rational and degree<=3. Linearity of expectation holds across rows and layers, without treating their actual partitions as independent. Assign orientation bits one at a time, maximizing the conditional expectation of this fixed signed estimator, computing leaf probability zero if contradicted and 2^{-remaining demanded bits} otherwise. This gives a verified t with
\[
 H_0(t,p)+H_1(t,p)\ge F_p(t)\ge\mathbb E F_p.
\]
If the measured lower expectation is strictly positive, at least one actual layer has \(H_\ell(t,p)>0\). Construct its actual component partition, compute its exact physical cubic, and use the activation CE from Section 2. This produces a genuine improving word. One can also search the actual cubic for a better positive p after orientation selection, since then the partition is known; this does not affect the truth of the first-stage certificate.

A fixed p is essential during the orientation CE. An optional mechanical procedure for choosing p beforehand is to test any prescribed finite set of rational p values and their measured lower expectations, then take the best certified value. More conceptually the measured lower expectation for a variable p is a scalar sum of minima of at most five rational cubic polynomials per leaf; it is piecewise cubic and could be analyzed by constant-degree root isolation. No need to perform such a potentially large scalar search for the stated theorem. No generic existence of a positive p or small ancestry depth is asserted.

The orientation witness list has O(m 8^L) leaves up to polynomial graph factors, and the activation stage is polynomial in actual input size. For L=O(log n) this is therefore polynomial time, for L=O(log^2 n) quasipolynomial, with exact rational arithmetic for all signed comparisons. Large contracted component outgoing degree does not alter these bounds. If the measured lower expectation is nonpositive, the constructed schedule may nevertheless have actual H_\ell(p)>0 due to conservative partition uncertainty; one may check that direct cubic and use it, otherwise UNKNOWN. A nonpositive expected lower bound is not a NO certificate.

## 4. Strict analytic balanced physical control

Take six variables a,b,c,d,e,f and these ten proper, distinct physical ternary clauses:
\[
\begin{array}{lll}
(a\vee b\vee c),&
(\neg a\vee\neg b\vee\neg c),&
(\neg d\vee b\vee c),\\
(d\vee\neg b\vee c),&
(a\vee b\vee\neg c),&
(\neg d\vee\neg e\vee f),\\
(\neg a\vee e\vee f),&
(d\vee\neg e\vee f),&
(d\vee e\vee\neg f),\\
(a\vee e\vee\neg f).&&
\end{array}
\]
Each variable occurs exactly five times, twice negatively and three positively, directly checked from these rows; the actual incidence source is connected and proper. This is an explicit fixed exact-five control, no random search. Let current truth word be all zero, so every variable is currently minority. The true-literal count histogram is
\[
 c_0=1,\quad c_1=7,\quad c_2=1,\quad c_3=1.
\]
Its sole bad row is the first, and its sole alltrue row the second. The oldone true owners across the seven rows are d,b,c,a,e,f,f, respectively. Thus singleton truth flip gains for a,b,c are zero (repair first row but lose their own oldone row); for d,e minus one; for f minus two. EVERY individual singleton component move is nonimproving, so no batch of profitable individual moves is available. The full complement has one false row as well (second row), hence is a tie. In particular the two-layer individual-component sum for a singleton partition is negative, not merely zero.

Use singleton components. This is valid under the scheduling framework by retaining no cross mandatory events (the actual omitted connection weight is not an artificial source penalty in this direct truth estimator); every layer has the same trivial singleton partition. The actual cubic for independent singleton activations is
\[
\begin{aligned}
 H(p)&=(3p-3p^2+p^3)-7p(1-p)^2-p^2(1-p)-p^3\\
 &=-4p+10p^2-6p^3
 =2p(1-p)(3p-2).
\end{aligned}
\]
Thus H'(0)=-4<0, H(1)=0, but at p=5/6,
\[
 H(5/6)=5/36>0.
\]
The exact scalar law certifies strict gain, and conditional expectation constructs an actual improving word (integer h=1 forces exact satisfaction). For explicit physical verification such a word is a=0 and b=c=d=e=f=1: the first row holds by b/c, second by negated a, and each other displayed row has an immediate true positive literal among d/e/f or b/c. Every actual row can be checked as written. This is a simultaneous flip of five of the six singleton components, not a sequence of initially improving singleton moves.

The example demonstrates a genuine strict improvement over the individual-gain or complement criteria, while leaving the general case undecided. Its zero-retained-edge schedule is intentional: the union law uses actual row cost, rather than charging every absent mandatory edge as if it automatically caused a loss. No stock tuning or unverified random probability is involved.

## 5. Iteration and limitations

One may recompute the truth incumbent, actual retained graph/bundles and orientation variables after each successful union move, compare with the direct individual-component batch, and accept whichever verified actual word is better. For unweighted defect, every strict success lowers an integer so at most m successes. No generic positive scalar/partition estimator is claimed at recentered words. The actual gap-preserving clone-block source provides one initial law/structural family; once its equality fibers align, the remaining payload can still encode the original SAT choice. This product-law continuation is a new measured nonlinear mechanism, not a universal fixed-gap algorithm or a proof of NP inclusion.

Pure mathematics and analytic control; no freshly generated or tuned stock.

### Fixed control verification and explicit voluntarily paid event count
There are 15 actual two-ended mandatory events at the displayed all-zero word (two per oldone row, one for the oldtwo row). The singleton schedule deliberately retains none, not an optimum endpoint-capacity matching. Under an explicit earlier tailored metric choose oldthree witness a (second row), oldtwo witness d (sixth row), all oldone owners as listed, and any bad witness. All variables are minority, with exactly three double-selected owners a,d,f. Bump selected true occurrences a in row 2, d in row 6 and f in row 9; bump the unused true occurrences of b,c,e. The 15 event weights gamma are then one each plus the extra one at d's oldtwo event and two at f's oldone events, giving total voluntary paid weight 18 (a's oldthree row has no mandatory event). This confirms the old energy sufficient test would not accept this all-cut singleton schedule; the new direct physical union law need not charge it as real defect. The example is a comparison on a fixed schedule, not a lower bound on optimizing the old schedule assignment.
Root and B4 independently enumerated all 64 actual activation subsets of the fixed six-variable control at p=5/6. Both verified the true-count histogram [1,7,1,1], singleton gains [0,0,0,-1,-1,-2], complement gain0, exactly12 satisfying words, gain histogram {-2:5,-1:18,0:29,+1:12}, and weighted expected-gain numerator 6480 over denominator 46656 = 5/36. The gain sums by subset size 0..6 are [0,-4,-10,-6,2,2,0]. This is exhaustive verification of the single predeclared analytic example, not stock tuning.
