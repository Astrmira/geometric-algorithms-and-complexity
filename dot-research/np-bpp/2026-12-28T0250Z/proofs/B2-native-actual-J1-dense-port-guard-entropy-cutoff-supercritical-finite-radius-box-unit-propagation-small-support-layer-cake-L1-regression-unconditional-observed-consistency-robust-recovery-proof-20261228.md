# Actual dense-port guard J=1: sharpened entropy cutoff, supercritical finite-radius Boolean unit propagation, and exact box-LP robust guard recovery with no observed GF2 consistency

## Statement and scope

This is an actual structural real L1 regression/recovery theorem for the typed degree-three guard reservoirs in the prior C7/NAV alternative positive-cubic compiler and highgirth dense-port coherent-region construction. It removes the earlier *observed noisy pinned GF2 system must be consistent* premise in a particular verified parameter regime, by combining local Boolean propagation and a convex real box LP with a small-set expansion layer-cake inequality. It does not assert that arbitrary noisy XOR or guard charts are polynomially decodable, nor that NAV's prior large-J approximate raw mode-cloud SDP extractor works unchanged at J=1. The true isolated guard construction/typed distribution and its good events are the structural premises; the algorithm uses only the observed row/material/external-pin labels and actual incidences, and the error bound uses a proof-only alignment to true types. An end-to-end raw near parser would still have to obtain these small-error observed roles at the same parameter choice and solve the separate recovered source problem.

The prior integer guard entropy estimate required a sufficiently large fixed ratio J of internal pads to external pads because it used a very small cutoff in a crude bound. We first sharpen the cutoff and prove the SAME all-word integer activation-gap event for every fixed J>=1, in particular J=1. At J=1 the external stubs constitute 2/5 of the mixed pad halfedge bank. This drives supercritical, actually uniformly contracting, finite-depth pinned Boolean unit propagation in the random tree law. Consequently all but an arbitrarily small FIXED fraction of true internal pads are pinned0 in a bounded number of parallel rounds with high probability, even after the inherited separated highgirth repair. Given arbitrarily corrupted observed roles, row labels and external pin labels, run those same bounded proof rounds on the observed actual incidence chart, keep only unambiguous provisional pins, and solve a single convex exact rational LP: sum of absolute row-count errors plus external-pin and provisional-pin errors, subject to 0<=x_i<=1. The true canonical word's restriction has O(u) objective, where u is the number of actual type/row/pin errors. Almost all true internal-pad mass outside the small unresolved set is therefore O(u); exact small-set expansion bounds the remaining fractional pad mass by O(u) too. Rounding at one-half recovers the true canonical guard word to Hamming O(u). This is uniform in the actual locations of the errors, with a possibly large fixed constant, no conditional noisy Gaussian feasibility or measured singular gap requirement.

Mothers:
- C7 alternative RAL guard reservoir/entropy/separated actual repair theorem and full-repeat addendum.
- B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md, independently audited (NAV original dense-port region).
- B2-native-actual-isolated-guard-pinned-external-GF2-unique-owner-pad-recovery-iid-entropy-strict-Jensen-separated-repair-uniform-parity-residual-Hamming-transport-proof-NAV-C7-20261228.md, independently audited (true internal-pad small-set expansion and actual separated repair).
- B2-native-actual-raw-conditional-observed-guard-GF2-consistency-semantic-repeat-reconciliation-approx-source-assignment-physical-near-backfill-legal-trim-owner-error-proof-NAV-C7-20261228.md, independently audited (prior backfill conditional on observed Gaussian consistency).

All of the probability and repair arguments below are for the actual iid typed guard within the existing construction, not a newly tuned physical stock.

## 1. Actual guard inventory and sharply smaller permissible J

Each primitive region has P_e=45L external pads of guard degree2 (plus one actual equality incidence outside guard), P_i=JP_e internal pads of guard degree3, and U=D_g/6 owners of guard degree3, where D_g=2P_e+3P_i. There are R_g=D_g/2 actual guard rows, each one owner and two pad ports (all incidence IDs actual). Before repair, uniformly match the mixed pad halfedges to the D_g row pad slots, independently match owner halfedges to owner slots. Actual typed switches preserve this inventory and canonical word x*: all pads0, all owners1. L even as in the region construction. Set P=P_e+P_i, beta=P_e/P=1/(1+J), d=D_g/P=3−beta.

Recall the exact earlier unpinned Boolean large-activation entropy exponent. For actual selected pad label fractions x_e,x_i and unselected owner fraction q, write
  alpha=(2 beta x_e + 3(1−beta)x_i)/d.
When <=tau R_g actual guard rows fail count-one, |q−2alpha|<=2tau. Uniformly chosen selected pad slots among binom(D_g,alpha D_g), row count and entropy argument from the mother's §2b upper bounds the expected count of those actual words by polynomial profile factors times exp(P E_tau), where the exact tau=0 limit is
  E= beta h(x_e)+(1−beta)h(x_i)+(d/6)h(2alpha)+d alpha ln2−d h(alpha).
Here h is binary natural-log entropy, alpha∈[0,1/2] at exact feasibility. As in the mother the upper bound at tau>0 adds (d/2)[h(tau)+tau ln4], and replaces 2alpha by q in its two owner terms. No new model or relaxation of the actual row-count gap.

The two earlier Jensen estimates hold for every J≥1:
  beta h(x_e)+(1−beta)h(x_i) ≤ (d/2) h(alpha),
  beta h(x_e)+(1−beta)h(x_i) ≤ (d/3) h(alpha)+(beta/3)ln2.
Proof: weighted concavity at halfedge fractions gives 2 beta h(x_e)+3(1−beta)h(x_i) ≤ d h(alpha). The first inequality follows from 3≥2; for the second, split 3 times label entropy into the halfedge-weighted sum plus beta h(x_e)≤beta ln2.

Use cutoff alpha0=1/10 rather than 2^-12. Define
  G(a)=−(1/2)h(a)+(1/6)h(2a)+a ln2,
  F(a)=−2h(a)+(1/2)h(2a)+3a ln2.
The first Jensen bound gives E≤d G(alpha). Exact derivative on 0<a<1/2:
  G''(a) = (1−4a)/(6a(1−a)(1−2a)).
Consequently G is convex on [0,1/10], with G(0)=0 and
  60 G(1/10)=ln[3^54/(5^20 2^40)]<0.
The inequality is an exact integer comparison (3^54<5^20·2^40). Convexity gives G(a)<0 for every 0<a≤1/10.

For a≥1/10 the second Jensen bound gives
  E≤[d F(alpha)+beta ln2]/3.
As proved earlier F'(a)=ln(4a(1−2a)/(1−a)^2)≤0, since the denominator minus numerator is (1−3a)^2. F(1/10)<0. For ANY J≥1, beta≤1/2 and d≥5/2, so
  d F(alpha)+beta ln2 ≤ (5/2)F(1/10)+(1/2)ln2 <0.
The strict last inequality is again exact:
  100 F(1/10)+20 ln2 = ln[3^360/(5^150 2^230)]<0.
For audit, both integer inequalities are direct BigInt comparisons, no floating point extremum/witness or fitted J.

Therefore E<0 on every exact feasible alpha>0 at every fixed J≥1. For any fixed small epsilon>0 the profile set alpha≥epsilon is compact and has a strict negative uniform maximum. By continuity, with sufficiently small fixed tau>0 the earlier actual row-profile exponent remains negative on alpha≥epsilon and |q−2alpha|≤2tau, including alpha slightly above1/2. Union over polynomially many count profiles yields the same exp(−Omega(L)) probability of any large-activation low-defect guard word, for J=1 as well as all J≥1. The previous proof of small-support mixed-pad expansion, true guard connectivity, subdivided mode-cloud expansion, typed incidence separation and repair, uniform integer guard gap and actual local counts has no other large-J dependence except fixed constants; hence its INTEGER guard-gap requirement is met at J=1, subject to the same good events and sufficiently large L.

Crucial scope distinction: this does NOT independently verify that the prior approximate raw semantic/mode-cloud observation/SDP theorem, which may use a large J for structure/separation, obtains its observation premise at J=1. That is separate. Here J=1 is sufficient for the actual typed guard reservoir gap and for the new recovery theorem once noisy predicted guard types/pins have actually been supplied.

## 2. True finite-depth Boolean box unit propagation on an iid guard

Use only the true isolated guard rows and true external pin IDs (not the hidden owner vs internal-pad types). Start by asserting x_p=0 on every true external pad. Parallel rounds add:
- If any one bit of an actual guard row is proved1, prove the OTHER two bits0.
- If two distinct bits of the row are proved0, prove the remaining bit1.
These are logically valid on the row's actual Boolean count-one relation (indeed both also valid under its box [0,1] and exact real sum1). At this true chart every proof is consistent with x*, so no contradiction or false proved bit. We do not need infer owner labels as an algorithm step.

On a tree neighborhood, the following exact message model is a SUFFICIENT true propagation strategy. View the owner as one local group of three rows with two pad slots each. A pad can send a zero proof toward one incident owner if it is external, or if one of its other owner incidences has forced it zero. An owner can send a zero proof to a target pad if either of its OTHER two rows has BOTH pad zero proofs (excluding target-row dependence): that row forces owner1, then all its pads zero. These are actual two-stage row inferences, not formal messages with unsupported effects. Distinct subtrees on a tree are independent under the limiting iid typed configuration law. External fraction at a randomly exposed pad stub is
  a=2P_e/D_g=2/(2+3J).
Start q_0=a, i.e. only external-pinned pad cavity messages. With all incoming pad cavity probabilities q independent, the owner-to-pad zero message probability is
  r(q)=1−(1−q^2)^2.
An internal pad has two other owner incidences in the cavity; an external pad already pinned. Hence the next pad cavity probability is exactly
  q_{s+1}=a+(1−a)[1−(1−r(q_s))^2]
           =1−(1−a)(1−q_s^2)^4.
At an INTERNAL root pad, there are three owner incidences, so it is unresolved by these sufficient messages with probability
  [1−r(q_s)]^3 = (1−q_s^2)^6.
For an owner-root analogous unresolved probability is (1−q_s^2)^3, but we need only the internal pads. This formula is on the limiting labeled tree, with external stub fraction a for nonroot child pads, not a claim that arbitrary finite fixed guard graph neighborhoods are iid.

For J=1, a=2/5. Let
  M=max_{0≤q≤1}(1−q)^3(1+q)^4=(6/7)^3(8/7)^4,
the maximum at q=1/7 by derivative, including endpoints. Then
  1−q_{s+1}=(1−a)(1−q_s)^4(1+q_s)^4
            ≤ c (1−q_s),  c=(3/5)M<1.
The strict comparison is exact, 3·6^3·8^4<5·7^7. Thus q_s→1 geometrically. More generally any a>1−1/M has this property (the criterion includes J≤8 by exact arithmetic, but J=1 suffices). Given ANY desired fixed positive unresolved internal-pad fraction delta, select a finite integer s for which (1−q_s^2)^6<delta. This is a finite structural depth depending on delta, not on L. Each cavity update uses at most two parallel rounds of the ACTUAL row rules: first prove owner1, then propagate pads0. To include the final owner-to-root message take R_up=2s+2 parallel rounds. The unrestricted true proof process can only establish additional correct bits beyond this sufficient tree strategy.

## 3. Actual finite random local profiles, separation repair, and uniform small unresolved set

We make the limiting tree calculation an actual high-probability finite statement. Fix epsilon>0 as in the prior actual internal-only small-support expansion event (all nonempty internal subsets S with h_S=3|S|≤epsilon D_g satisfy |Gamma_H(S)|>(3/5)h_S). Fix delta small enough, e.g.
  delta = epsilon D_g/(12 P_i)
(which is a constant given J=1), choose s as above with unresolved tree probability <delta, and put R_up=2s+2. Everything below is uniform once these constants fixed.

The actual pre-repair guard graph has bounded degree3 in its physical row-material incidence representation. For a specified internal physical pad root, the sufficient message calculation needs only a bounded-radius exploration, say radius 2R_up+4, involving at most B_up=O(2^(2R_up+4)) row/material/stub IDs, a fixed constant. In the independent actual mixed pad-slot and owner-slot matching banks, lazy exposure is uniform on remaining stubs. The probability of an internal collision in this bounded exploration is O(B_up^2/L), since all relevant sampling lists have cardinality Omega(L), with degrees bounded. Conditional on no collision, the ordered types of newly exposed pad stubs differ in total variation from independent external/internal draws of fraction a by O(B_up^2/L): simply couple draws without replacement from the original typed stub bank to draws with replacement, paying repeated stubs/labels or previously exposed indices, at most O(B_up^2/L). The owner has exactly three actual guard rows and the pad has the specified degree conditional on type. The unique path through any owner consists of its actual row group; a second encounter of previously exposed owner, pad or row is included in the collision charge. Thus the fixed finite-depth tree probabilities just computed apply to an actual specified internal root with additive O(1/L), constants depending only on depth/J. Actual true propagation is at least that sufficient tree process.

Similarly for two different specified internal roots, explore both fixed neighborhoods with at most 2B_up exposures. The probability of collision or cross-intersection is O(B_up^2/L); couple to two independent copies of the limiting tree calculation by the same finite draw argument. This yields covariance O(1/L) for the indicators of failure of the sufficient tree propagation (define the indicator to be1 at any neighborhood collision; collision still costs O(1/L)). The stipulated root labels are conditioned from the outset, so accidentally encountering the other root is another bounded collision. All these bounds are over actual random permutations, not approximating row counts by a mean-field independence at growing radius.

Let Z be number of true internal pads not certified zero by this sufficient pre-repair tree strategy. Then E Z≤(delta+O(1/L))P_i and Var Z=O(L), using sum of O(1) individual variances and O(1/L) covariances over O(L^2) pairs. By Chebyshev, with failure O(1/L) we have Z≤2 delta P_i=epsilon D_g/6 for sufficiently large L. The actual unrestricted bounded-round true propagation leaves no more unresolved labels.

Now perform the inherited separated typed highgirth repair; it changes at most 2C_0=o(L) actual row incidence lists (and retains all physical material labels, pins and type counts). A fixed-round local proof state at any label can change only if a changed incidence/row is within physical graph radius 2R_up+O(1) of the label in the pre- or post-switch graph. This follows by induction on rounds: each row proof uses only bits from its own original/current row, one step crosses at most two physical incidence edges. Union of these constant-radius balls in either degree3 graph contains O_R(C_0)=o(L) vertices. Thus postrepair actual true proof process leaves at most
  |T| ≤ epsilon D_g/3
internal pads unresolved, for sufficiently large L on the joint good events. Here T is a proof-only *true* unresolved internal pad set after R_up rounds. In particular every subset T'⊂T has h=3|T'|≤epsilon D_g. The probability O(1/L) is enough to combine with the previous polynomial-tail good events across a family using sufficiently large polynomial L; there is no need for independence across primitives to use a union bound.

We also need the postrepair expansion of EVERY internal subset S with 3|S|≤epsilon D_g, not just true unresolved set. Precisely the internal-only expansion and separated repair proof in the pinned GF2 mother gives
  |Gamma_{H'}(S)| ≥ (1/2)h_S=(3/2)|S|.                    (1)
Here H' is the actual final auxiliary pad-owner graph (each pad-slot edge is the actual two-edge pad-row-owner path). For clarity this follows without using any Boolean row-failure assumption from that proof. Split the selected-pad auxiliary subgraph into connected components T_c with h=3a selected internal halfedges and o owners. The associated selected physical graph has a+o+r vertices and h+r edges, where r distinct touched actual rows, hence <=(5/2)h vertices. Original |Gamma_H(T_c)|>(3/5)h by the event, and each separated switch block affecting its adjacency can reduce the neighbor count by at most4. Each charged block has a selected-pad representative within physical distance2 of that block in the final connected selected component. For b≥2 charged blocks, their separated representatives have disjoint fixed R_geo-ball path prefixes within this component, so b(R_geo+1)≤(5/2)h. With R_geo≥600, loss 4b<h/20. For b=1,h≥80 also 4≤h/20; b=0 loses nothing. These give o>(11/20)h. In the remaining tiny case b=1,h<80, final physical component has <200 vertices and, eventually, final girth>200; it is a tree and h+r=a+o+r−1 implies o=(2/3)h+1. This is solely the selected physical tree count. Summing disjoint final components proves (1). The actual typed repair donor/separation and highgirth premises are exactly those previously audited; we have not assumed expansion survives arbitrary edge edits.

## 4. Observed proof system and exact real box-LP regression algorithm

Supply ANY predicted guard material set Ghat, predicted external pin labels (a subset of Ghat), and predicted guard row labels, all on actual physical IDs. A checked row is an actual physical row predicted guard with all three actual material labels in Ghat. Always use its ENTIRE ACTUAL incidence list. There is no need for predicted owner vs internal-pad distinction.

The proof-only comparison counts u actual semantic-error IDs: misclassified/missing/spurious guard membership on physical materials, incorrect external-pin status, and incorrect guard status on physical rows. An ID with multiple mistakes may be charged once (use conservative constants); if such a role prediction is unspecified it counts as wrong when required. Correct actual row triples are available, so there are no silently altered row coefficients. The theorem is for arbitrary error locations/size, not random error independence. For multiple disjoint true guard regions their proof-only actual error charges can be summed globally.

On this observed checked chart run exactly the bounded R_up parallel proof rounds from §2, starting from predicted external0 pins. Unlike the true chart the observed system may be inconsistent. Make the algorithm deterministic and local: store BOTH possible asserted bit facts independently at each label. At every round apply the two row rules to previous assertions, even if a label already has contrary assertion. No global contradiction propagation, no explosion rule, no choice depending on distant conflict. At the end, call a label *provisionally pinned* only when exactly ONE bit has been asserted on it; if neither or both, it has no provisional pin. This operates on at most two facts per actual label, each round polynomial. Crucially every R_up-round state is determined by the physical radius 2R_up+O(1) neighborhood of its label and local observed role/pin predicates. The true and observed processes coincide at every true guard label outside such a radius around semantic errors. Indeed an induction on rounds uses only the current checked row and its adjacent bit statements; a checked row can differ from true guard chart only at a misclassified row, or an incident misclassified material. Take the union of radius 2R_up+4 balls of all error IDs in the actual bounded-degree physical incidence graph. This exceptional set B has size at most C_R u, fixed C_R. Outside B all true established facts coincide exactly with observed established facts, hence each true resolved label has its correct unique provisional pin. False provisional pins can occur only inside B (or on false-positive guard materials, themselves error IDs). No assumption that all true labels get provisionally pinned.

Introduce real x_i∈[0,1] for every predicted guard label in Ghat. Solve the following EXACT rational convex LP, using a nonnegative auxiliary error variable for each absolute value:
  minimize
    sum_{checked actual rows r} | sum_{i∈r} x_i − 1 |
    + sum_{predicted external pins p} x_p
    + sum_{provisional pins (i,b)} |x_i−b|.                    (2)
All coefficients integer, variables bounded in the box; the problem is always feasible even if arbitrary inconsistent or false predicted parity rows or pins. Polynomial size and exact rational linear optimization (with exact arithmetic/backchecks if desired), no generic Max-XOR. Output a bit on each predicted guard label by threshold x_i≥1/2; other actual labels are left for the semantic non-guard/shared assignment or default, and for the guard error comparison can be arbitrary binary. To compare the LP itself to true guard values, extend missing true guard labels by those arbitrary fixed bits (fixed 0 is enough for proof, but actual other assigned bits also allowed). We do not need know true role IDs to run (2), only predicted row/material/pin classification and actual physical incidences.

Analyze its measured objective. The restriction of hidden canonical guard x* to true guard labels in Ghat, with arbitrary0 on false-positive predicted guard labels, is a feasible box competitor. Every checked genuine true guard row then has exact count1. Every checked spurious row is an actual row error ID, contributes ≤2. Predicted external pin errors contribute ≤u. Incorrect provisional pins contribute at most |B|+u. Thus this hidden competitor has objective ≤C_1 u (fixed depth-dependent constant), so by optimality the actual solver's LP objective ≤C_1 u as well. No hidden competitor supplied to solver, no target oracle. A rational optimum can be computed and its actual objective verified; even an additive delta_0 LP certificate would merely add delta_0 to the bounds, but exact is clean.

Extend LP values to all true guard labels as above. Denote true integer-count residual in real values
  E_real = sum_{TRUE guard rows r} |sum_{i∈r} x_i−1|.
Every checked true guard row contributes to (2); a missing true guard row was misclassified or contains an erroneous/missing true guard material. At most 4u such rows by actual degree3 (conservative even if each role-error ID counted once). Each missing row's box residual ≤2. Hence
  E_real ≤ C_1u+8u.                                         (3)
True external pads have x_p≥0, and external status checked unless that actual material ID is erroneous. Thus total mass on true ext pads satisfies
  P_ext = sum_{TRUE ext pads} x_p ≤ C_1u+u.                 (4)
For true INTERNAL pads outside the true unresolved set T, every one outside B is correctly provisionally pinned0 in (2), while those in B contribute at most one each. Thus
  P_out = sum_{TRUE internal pads not in T} x_p + P_ext
         ≤ 2C_1u+u+|B|.                                   (5)
Overcounting objective parts is harmless; constants fixed. If a missing true guard pad receives an arbitrary other-role bit, this is only in B/misclassified set and already charged. No proof of exact observed GF2 consistency is used.

## 5. Small-set layer-cake conic regression: actual fractional mass cannot hide

This is the central structural step, independent of binary Gaussian residual theory. Work on one true actual guard region. Define pad deviation p_i=x_i∈[0,1] for every true external/internal pad, owner deviation o_j=1−x_j∈[0,1] for every true owner. Canonical target has all these deviations0. For a true guard row containing pads i,k and owner j the signed actual real residual is
  r_row = p_i+p_k−o_j.
Its absolute sum over true rows is E_real. Since o_j≥0 and all pads p≥0, for each true owner j,
  o_j ≥ max({p_i: i∈T and i touches j}, default0) −
             sum_{true rows with owner j} |r_row|.
Indeed for any incident p_i in some row, o_j=p_i+p_k−r_row≥p_i−|r_row|; taking a maximum and allowing all of that owner's three residuals is safe. No unknown roles used algorithmically; these are actual proof-only labels.

Put P_T=sum_{i∈T}p_i. For each t∈(0,1], actual T_t={i∈T:p_i≥t}. It is an internal subset of size ≤|T| from §3. The layer-cake formula and (1) give
  sum_j max({p_i:i∈T touches j},0)
     = integral_0^1 |Gamma_{H'}(T_t)| dt
     ≥ (3/2) integral_0^1 |T_t| dt
     = (3/2)P_T.
The identity uses actual auxiliary incidence multiplicities only through the neighbor set (one owner charged once); no stochastic independence or approximate integration. Summing the preceding owner bounds yields
  O:=sum_j o_j ≥ (3/2)P_T−E_real.                          (6)
On the other hand sum all signed actual guard row residuals. True internal pads each have 3 guard incidences, external pads 2, owners 3, all actual. Thus
  3O = 3 sum_{internal} p_i + 2 sum_{ext} p_i − sum_row r_row
      ≤ 3(P_T+P_out)+E_real.
Combining with (6),
  (1/2)P_T ≤ P_out+(4/3)E_real,
  P_T ≤ 2P_out+(8/3)E_real.
Consequently total pad deviation P=P_T+P_out ≤3P_out+(8/3)E_real; total owner deviation O≤P+E_real/3. The total ACTUAL coordinate L1 distance to canonical guard word is therefore
  sum_i |x_i−x_i*| = P+O ≤ 6P_out+(17/3)E_real.             (7)
Every quantity actual; this is a true REAL box conic residual bound using the auxiliary seed-removal support, not a new claim that the entire unpinned integer guard matrix has a universal spectral/absolute inverse bound.

Substitute (3),(5) into (7), sum true disjoint guard regions, and use exceptional ball charges globally by actual physical error IDs. Each true region separately satisfies its (1) and small T premise on good events. Hence fractional distance to canonical true guard word is at most C_2 u. Threshold rounding of the LP values at one-half can create a wrong actual bit only if its fractional distance to that canonical bit is at least 1/2; ties allowed with same inequality. Missing true guard labels can already be binary (their distance same). Thus
  dist_H(rounded observed guard reconstruction, TRUE canonical guard word)
       ≤ 2 C_2 u.                                         (8)
This holds uniformly for every actual adversarial type/row/pin error pattern, and every optimum of the actual observed LP, despite arbitrary inconsistency of the noisy parity/pin system. Constant C_2 may be very large: it depends on the small-set expansion epsilon and chosen finite R_up, but NOT L, number of well-typed regions, or locations of errors. The algorithm uses only the supplied actual observed chart; (8) compares to the hidden true canonical guard word. No favorable measured smallest singular value, rank assumption, or noise-optimization oracle.

At u=0 the same proof says every optimum equals the exact true guard word on actual true labels, hence exact recovery and zero fractional distance. A strict inconsistency control on the same true family is easy: there exist true guard rows whose two actual pad slots are external (pre-repair positive constant density because a=2/5; fixed-radius expectation/variance as in §3, o(L) row edits cannot remove all). Take one such actual owner and falsely mark it external0 in the predicted pin list, leaving all roles/rows otherwise exact. Its true double-external row is checked, and now all three of that row's actual labels are pinned0. Observed odd GF2 system is inconsistent. Our LP remains feasible and (8) bounds all true guard bit damage by a FIXED O(1) from that single actual pin-status error. This is a strict distinction on actual growing highgirth guard reservoirs, not just an abstract contradictory matrix. The theorem does not promise the damaged guard's exact word is always recovered.

## 6. Connection to prior raw backfill, and limitations

In the previously audited conditional source-to-physical backfill, the guard step required observed GF2 consistency; its only downstream use was the actual canonical guard Hamming error bound O(u). Replacing that guard step with (2) and threshold rounding, under the present J=1 distributional premises PLUS independently justified actual predicted-role error data of the required kind, supplies the SAME O(u) guard Hamming conclusion (8) without consistency. All non-guard/shared cluster backfill, source alignment, physical actual row Hamming transfer and legality trim of that earlier proof can then proceed unchanged if their hypotheses hold at J=1. There are no hidden row edits: the LP uses observed actual IDs and actual row incidence lists, and final physical near output (if the rest is provided) is always checked on original raw rows.

However no claim that NAV's large-J mode-SDP/healthy-ball extraction has now been proved at J=1: the current theorem requires those noisy predicted roles or another independently justified observation procedure. Nor does it find a good source assignment. It is a new actual structural approximate guard solver/recovery, not a generic arbitrary input guard recognizer, noisy parity solver, global LP for positive cubic exact-one, reduction of arbitrary SAT to known tractable sources, or NP inclusion. The unpinned all-word INTEGER gap at J=1 follows the sharper entropy cutoff, but the source chart/wider approximate observation compatibility remains a distinct question.

No raw stock search, no parameter tuning using observed performance; J=1 is an analytically fixed regime, only exact integer comparisons and previously verified actual typed iid/repair geometry.
