# Mechanical monotone height acquisition for actual defect-bundle event descent

2026-12-27. C7 proposed the per-bundle cover/height rule; C4 proves the strict measured variant and exact near accounting here. Standalone immutable addendum to the guarded eventwise decreasing-shift sparse Fourier cover theorem. It replaces a guessed height order by a polynomial closure operation on a verified actual event bank. This stronger local coverage rule is only sufficient; failure does not refute the more general global coverage LP or an exact target.

## 1. Inputs and exact per-bundle test

Use an actual nonempty affine odd chart Y of a proper cubic inventory, its polynomial-equality defect bundles B (actual row multiplicities w_B), and a verified bank of fixed-shift events of the earlier theorem. Each nonempty event E is an actual affine pin condition with its own genuine homogeneous shift; it either removes one occupied donor bundle R and adds one previously empty destination S, preserving all other physical defect states, or annihilates a designated nonempty set of occupied bundles. Bounded additional physical guards are allowed. We may restrict transfers to equal physical weights w_R=w_S, hence they preserve actual Q=sum_B w_B delta_B exactly; all certified sink events remove a positive physical multiple of three, with arbitrary constituent weights. This conservative restriction is used in this addendum. Constant-zero bundles may be discarded. A constant-one bundle cannot be removed by a genuine shift within Y and remains a measured obstruction within that chart.

Let D be the set of already ranked (resolved) nonconstant bundles, initially empty. For an unranked bundle R, define its candidate event list F_R(D):

- all acquired sink events annihilating a set containing R;
- all acquired equal-weight transfer events with donor R and destination in D.

Each such event E implies delta_R=1 (its actual physical donor or sink condition includes that occupied bundle). No complete universal pair arc is assumed; individual patterns and guard events are included separately.

Use the sparse exact Fourier expansions of the affine event indicators I_E and the actual bundle defect delta_R. As before each event with rank rho pin conditions has at most 2^rho coefficients, and delta_R at most four. Two sufficient rational, exactly verifiable tests for adding R:

(i) exact pointwise identity delta_R = sum_{E in F_R(D)} lambda_E I_E, with lambda_E≥0;

(ii) a verified rational coefficient fit with signed or nonnegative lambda_E, for which

|| Fourier(delta_R - sum_{E in F_R(D)} lambda_E I_E) ||_1 < 1.       (1)

These require ordinary rational LP/linear algebra on the sparse union of character keys. For (1), the absolute-value residual linear program is feasible initially with all lambda zero; a verified rational fit below one suffices, or solve its exact optimum. One can include the earlier optional indicator-times-character features, which vanish whenever their underlying event is inactive, as long as the bank is fixed in advance. The same coefficient argument applies with signed coefficients.

Both tests imply: for EVERY actual word with delta_R=1, some event of F_R(D) is applicable. Indeed if all its event conditions failed then the whole fitted expression would vanish; delta_R would be one, contradicting exact identity or the uniform residual bound (1), because every character is ±1 and so pointwise absolute residual is at most its coefficient L1 norm. This does not require that the fitted expansion vanishes on delta_R=0 separately (it already does for this particular donor/sink event list).

## 2. Monotone closure and numerical heights

Repeatedly choose any unranked R passing the fixed test at current D. Append it to D, giving it integer height c_R=|D| (after insertion). Retain the event list and witness coefficients that established this pass. An eligible transfer from R goes only to an earlier-ranked bundle, so its strict integer height decrease is certified. A sink containing R decreases occupation potential regardless of the heights of other included bundles.

The pass predicate is monotone under enlarging D: only more candidate transfer events are added, the target delta_R never changes, and a prior feasible coefficient certificate remains valid by assigning zero coefficients to the new events. This is equally true of the strict L1<1 predicate and optional fixed feature selection. Thus if we choose a fixed exact decision rule (including the exact optimum residual comparison where applicable), greedy closure from D=empty reaches its unique least fixed point independently of the order of eligible insertions. More explicitly every added bundle belongs to the least closed set obtained by iterative simultaneous additions, by monotonicity; any terminal set is closed and hence contains that least fixed point. The two containments prove equality. Priority may be deterministic natural ID or any other fixed rule; partial results under a resource cap should not be called a complete closure.

At most the number M of nonconstant bundles can be appended. Retesting all unranked candidates after each addition uses at most O(M^2) exact sparse coefficient tests (plus polynomial bank scans), hence polynomial time in the verified bank size and bit lengths. Store each actual group's pass witness and its eligible entrance-stage event list. No guessed height assignment or search over permutations is required.

After closure, give every unranked bundle integer height M+1. Retain all events used in the recorded per-bundle certificates (and optionally other events with genuine strict height descent). Every recorded transfer moves from higher to lower height; every recorded sink strictly reduces

Phi(y)=sum_B c_B delta_B(y).

The sum of heights is at most M(M+1), up to the inclusion of constant-one unresolved bundles (bound by total number of bundles instead). Thus all actual progress steps have a polynomial numerical bound, not merely a polynomial coefficient bit length. Each such equal-weight transfer preserves physical Q, each genuine sink decreases Q, and all maintain the true odd chart.

## 3. Partial closure yields measured near certificate

Start from any actual odd word in Y (Gaussian particular suffices). Greedily execute any applicable retained event's actual verified shift until no such condition holds. As in the mother theorem, at most the height sum of strict integer steps are needed, and every step can be checked on all original physical rows. There is no reliance on a stochastic hitting time or complete pair arc.

At a terminal word, every ranked bundle R has delta_R=0. Otherwise its recorded entrance-stage certificate would imply at least one currently applicable event from its retained list, contradiction. This conclusion holds simultaneously for all ranked bundles, even though a later shift could have temporarily reoccupied an earlier-ranked bundle. Let U be the unranked bundles. Then the true physical Q satisfies

Q_final=sum_{B in U} w_B delta_B(y_final) ≤ sum_{B in U} w_B = Q_U.

All original rows are charged once. If every possible defect bundle is ranked (constant-zero bundles ignored, no constant-one defect), Q_final=0 and the resulting actual word is exact. If Q_U>0, it is only a measured worst-case bound; the direct actual Q_final may be smaller. The earlier global sparse Fourier L1 regression can also be applied to the final retained decreasing event bank, potentially giving a tighter verified bound at stall. An incomplete closure does not imply that such a global certificate fails; its per-bundle requirements are stronger.

For N divisible by three, odd physical words satisfy W=N/3+2Q/3. Remove exactly the overweight 2Q/3 actual selected materials to obtain legal weight N/3; this changes parity in at most 2Q physical rows, hence gives verified legal parity defect D≤2Q_final≤2Q_U. If 2Q_U<epsilon N, the measured condition suffices for the native fixed-gap near threshold. No universal bound that Q_U is small, or that every relevant transfer has equal weights, is claimed. This is a true blind certificate acquisition and direct physical construction on the verified actual chart, not a general SAT decision.

The earlier guarded full-chart N18 six-sink identity provides a consistency illustration: for bundles R,S,H,J the incident guarded sink conditions and appropriate unguarded event cover each occupation; L,C appear in the unguarded triple sinks. For example delta_R=I_{E_RSC}+I_{E_RJ}+I_{E_RH}, and delta_J=I_{E_LHJ}+I_{E_RJ}+I_{E_SJ}; every other bundle has the analogous disjoint occupation cover from the same six events. Thus all six bundles pass already at the first closure round using only sink events. This is an analytic consequence of the already independently audited full eight-word control, not a new run or tuned fixture. The general theorem does not rely on that example.