
# Exact good-row primary-label product menus and bounded-rank conflict hitting set: threshold physical near acquisition beyond summed-tail LP

2026-12-28. B4, root. Pure native fixedgap-facing exact row-cancellation acquisition. Previous mothers:
- `b4-native-actual-real-affine-primary-block-small-cross-readout-interval-tolerance-row-cancellation-legal-fixedgap-near-factor3-attenuation-highgirth-accepted-control-20261228-proof.md`;
- `b4-native-actual-real-affine-primary-label-ternary-row-cancellation-pair-reward-rational-LP-deterministic-CE-factor2-certificate-legal-D4LP-fixedgap-measured-acquisition-20261228-proof.md`.

Those give actual real affine row-bound β and deterministic approximate minimization of the SUM of β. New measured structural case: the actual threshold-good primary label menu of a physical row is a direct **product of its unary label projections**, so satisfying every kept row amounts to intersecting allowed primary-label sets per material. On native proper cubic raw each material is in three rows, so selecting rows to pay is exact bounded-rank conflict hitting set (rank≤3), with standard deterministic LP factor3 acquisition on actual row-payment count, not overpaying arbitrarily many small harmless β terms. For projected high-material classes with many incidences, require measured Helly/product structure or bounded conflict rank explicitly. Strict actual attenuation carrier exhibits positive constant summed-tail LP obstruction while only constantly many threshold-row payments suffice. No generic product-menu or small cover claim, no NP inclusion. Standard hypergraph vertex cover/LP rounding credited.

## 1. Actual row threshold menus

Use prior real affine chart x_i=a_i+n_i·y with actual free Boolean parameter blocks. Fixed proposed block partition, each actual material i allowed finite list B_i of primary block labels; may force some actual basis readouts to own block. For each allowed i,b use exact rational local approximation f_(i,b) and cross half-tail ε_(i,b), and fixed rational tolerance δ_(i,b)≥ε_(i,b). Local constraint f_i within δ_i of at least one bit; every exact Boolean target restricts to local feasible states for ANY choice of allowed primary labels. If local constraints omitted for some readouts, pay their incident rows first (theorem below considers other rows only). Local finite-domain solver exact/measured, not generic union-of-interval CSP tractability.

For a physical actual row r and a candidate primary label tuple g_i on its DISTINCT readout IDs, evaluate actual rational
    β_r(g)=Σ_(i∈r) δ_(i,g_i)
       +(1/2)Σ_j |Σ_{i∈r:g_i≠block(j)} n_ij|.               (1)
Sum over three material occurrences, including repeated class IDs if using the actual real-signature projection; such repeats must use the SAME primary label. Prior exact cancellation argument gives: after independently chosen feasible local block bits, nearest-bit rounding of actual readouts produces this actual row exactly-one whenever β_r(g)<1 (integer count difference strictly below1). This is a sufficient row certificate; some β≥1 rows may still round exactly. Here threshold objective counts rows certified by that theorem, not TRUE optimum defect over all outputs.

For each considered actual row r enumerate all possible primary label tuples on its at most3 distinct readout labels:
    G_r={g in ∏_(i∈r distinct IDs) B_i : β_r(g)<1}.
Each row computation polynomial in number of blocks (≤m³ tuples), actual rational coefficient size, d. If projected high rows deduplicated, their actual original multiplicity weight w_r is retained (if repeated material multiset distinct, compute separately; no treating duplicate class as independent). Fixed high chart real identities before rounding and exact low private Boolean backfill verified as in prior proof.

If G_r nonempty, compute projections S_(r,i)=proj_i G_r. Since G_r⊆product S, equality is mechanically tested by exact cardinality:
    G_r = ∏_i S_(r,i)  iff  |G_r| = ∏_i |S_(r,i)|.           (2)
Such row called PRODUCT row of good primary labels. No hidden ideal test. If nonproduct or empty, conservatively mark whole row as paid. Product rows retained impose simply independent unary restrictions g_i∈S_(r,i) for their participating materials; no further coupling. Other rows may in fact round exactly, not claimed defective. Some product rows have full projections and impose no restriction; harmless.

The product test differs from evaluating β expectation or weighted L1 over tails. It is an exact finite row-wise evaluation of the SAFE threshold relation <1. It also differs from choosing one arbitrary partial prescription from a multistate good menu: because (2) verified equality, ALL actual label choices that certify this product row are precisely its independent unary projection restrictions. Thus minimum necessary deletion result below is exact relative to these retained product rows, not an arbitrarily chosen single-prescription comparator.

## 2. Conflict hitting set over actual row owners

Let B be the paid owner mass of omitted/nonproduct/empty rows (integer weighted actual raw row count). Product rows have finite sets S_(r,i)⊂B_i, all nonempty. To choose primary labels satisfying every kept product row, for each actual readout i intersect its sets S_(r,i) over the remaining incident product rows. Existence of a global assignment is now EXACTLY nonemptiness of all these per-material intersections: if true simply choose one allowed label independently for each material. No additional constraints between material labels survive, by verified product equality.

For each i, consider all minimal families of its incident retained product rows with empty intersection of their allowed sets. These are actual conflict hyperedges on row IDs. Removing a family of rows makes ALL intersections nonempty iff it hits every such conflict: if an intersection is empty it contains a minimal empty family, and conversely leaving an empty conflict forces infeasibility. Thus minimum total additional paid row-owner mass equals a weighted minimum hitting set of this conflict hypergraph. This is exact combinatorial representation, not assumed complexity bound yet.

**Native actual raw degree-three case.** If primary labels attached to original actual MATERIAL IDs (not merged classes), each material lies in exactly three distinct original physical rows. Hence at most3 considered product rows per material. Enumerate all at most7 nonempty subsets, check intersection of finite allowed label sets and add empty ones (minimal filtering optional). Hyperedge rank ≤3. This is genuine mechanical acquisition on arbitrary proper cubic incidence given fixed chart/primary policy; no structural assumption on conflict family size beyond degree. Raw row weights1; if identical variable roles happen, keep actual IDs. No hidden source labels.

**Projected high-chart case.** After exact real-signature projection/alias merging, one readout class may appear in many logical/high physical rows; do NOT infer conflict rank3 just from raw degree3. Here one can:
- use any verified bounded number of distinct NONTRIVIAL incident set restrictions per material (sets equal full B_i never harm intersection), enumerate all subsets if cap;
- or, if every S_(r,i) is singleton or FULL B_i, conflict families have rank≤2 (different prescribed labels), mechanically detect pair conflicts, weighted vertex cover;
- more generally if all S_(r,i) per material are intervals in a given common total order, pairwise nonempty intersections imply total nonempty (largest left endpoint and smallest right overlap), so rank≤2; same for verified laminar subset families because pairwise intersecting laminar sets form a chain.
- any other given complete verified bounded-rank conflict hyperedge bank suffices, with its acquisition explicitly accounted.
Do not assert arbitrary small Helly rank after alias projection. If no verified conflict bank or incidence cap, report UNKNOWN for this product acquisition. Group deduplicated high rows with correct actual multiplicity w_r (positive integer physical owner count); selecting such an owner group pays all those physical rows. One can leave duplicate individual rows unmerged safely, but use explicit scope rank check.

### Deterministic approximate hitting-set LP

Assume complete acquired conflict hypergraph with hyperedge size≤b_c (native actual3, singleton/full projection2). For product-row owner IDs r solve standard weighted fractional hitting-set LP
    min Λ = Σ_r w_r z_r,
    z_r≥0,  Σ_(r∈E) z_r ≥1 for every conflict hyperedge E.
We may add z_r≤1 without changing optimum. Exact rational LP polynomial in explicit hyperedge list. Any integral row setback feasible, so Λ lower bounds least extra paid mass needed to keep all remaining product rows good. Round deterministically select every r with z_r≥1/b_c. Every conflict hit (if all entries <1/b_c, their sum <|E|/b_c≤1), and extra paid owner weight≤b_c Λ. Remove selected rows' primary restrictions; choose each material any label in its remaining intersection, nonempty by exact conflict characterization. All remaining product rows have β<1 by (2). Thus acquired actual paid mass bound
    R ≤ B + b_c Λ.                                         (3)
Compute actual chosen primary vector; if some nominally paid rows also β<1, actual measured R possibly smaller. No false assumption LP integrality. If no conflicts, no extra rows paid.

This is deliberately threshold count rather than sum β, so many harmless small positive β terms do not inflate payment. It does not solve label-choice constraints of nonproduct good menus; they were marked outright, and if numerous method may fail small-payment goal. Could combine with other exact local label CSP but not assumed.

## 3. True legal near and promise result

Once primary labels chosen in actual verified chart, solve each corresponding local interval Boolean CSP exactly using measured small blocks or other verified backends. On true YES all such local domains feasible, irrespective of primary assignment (prior theorem δ≥ε and actual target). Combined real x still original affine row sums1; rounding to nearest local witnessed bit gives actual Boolean word. Every unremoved product row satisfies β<1 so exact-one (actual count integer); thus actual Q_bad≤measured R. For projected high chart, exact canonical low private backfill leaves those raw rows exact; measure R on ORIGINAL actual high owner rows/weights, no loss of multiplicities from dedup.

Native proper cubic legal trim identity:
    D_before=q0+q2,
    3(W−N/3)=−q0+q2+2q3.
If overweight t=W−N/3>0, remove any t selected materials; change D at most3t, hence D_final≤2(q2+q3)≤2Q_bad. If already legal D≤Q_bad. Thus
    D_final ≤ 2R ≤ 2(B+b_c Λ).                             (4)
This uses actual Boolean row counts after rounding, not bounding real error magnitudes.

On original exact YES vs NO all legal words D≥εN promise: if all prerequisites verified (actual affine chart retains target, partition, local exact solvers measured, complete product conflict bank) and 2(B+b_cΛ)<εN, deterministic algorithm distinguishes promise. YES gives verified legal near below gap, NO such impossible. Exact local infeasibility excludes original YES even if payment cap fails; outside promise exact NO only. Local UNKNOWN or too large measured R without sufficiently low actual final D means UNKNOWN, not generic NO. This is a polynomial-time primary-label acquisition and fixedgap-facing measured algorithm (plus local solver costs), not uniform small B/conflict cover/product-menu guarantee.

## 4. Strict factor3 attenuation carrier: row threshold certificate when summed LP necessarily large

Use actual factor3 attenuation source and proper cubic projection from prior note. After exact-safe force zero pins, core x and m free y_j, k≥2 stages of six actual rows realize t=α(1−x), α=3^(−k). Cross rows
    (y_j,t,z_j), z_j=1−y_j−t
for all m targets j. Every actual real logical row exact. All independent free-coordinate SINGLETON blocks x,y_j; fix each actual core y_j's primary to its own block (also x own). On each readout and candidate primary choose nearest-singleton tolerance δ=max(ε, max_{0,1} distance f to bit) as in prior measured theorem; then every singleton local assignment feasible. All actual positive source/physical counts, before-pin Q/F2 rank equality, canonical 21× cloud and accepted exactrank loggirth optional analytic lift verified previously; we do not rerun raw lifts.

For each cross row, compute its EXACT good primary menu on t and z (y fixed). Regardless of other singleton primaries:
- t=α−α x. If its primary x, then ε_t=0 and δ_t=α. If any other primary, f_t=α/2 constant, ε_t=δ_t=α/2. Thus δ_t≥α/2 always.
- z=1−α+α x−y_j. If primary y_j, ε_z=δ_z=α/2. If primary x, ε_z=1/2, local f values .5−α and .5, δ_z=1/2. If primary any other block, ε_z=(1+α)/2 and δ_z≥that. Hence for any z primary NOT y_j, δ_z≥1/2.
- y_j fixed own primary, δ_y=0.

If z primary NOT y_j, the y_j actual coefficient +1 from its own readout is kept but −1 from z omitted. Row residual term in (1) contributes 1/2; adding δ_z≥1/2 and δ_t≥α/2 gives β>1. Such tuples BAD.

If z primary y_j, no residual y coefficient. For x coord, z's α omitted. If t primary x, its −α kept, residual term α/2 and δ_t=α, δ_z=α/2 ⇒ β=2α<1. If t primary elsewhere, both x coefficients omitted and cancel, δ_t=α/2, δ_z=α/2 ⇒ β=α<1. Thus the EXACT good row relation is
    y_j allowed only own (given), z_j primary exactly own y_j block,
    t any allowed primary label.                            (5)
A genuine product good row, not just a sufficient chosen prescription. All m cross constraints jointly consistent because each z_j distinct, and shared t unrestricted. This holds no matter m, even though t incident to many cross rows so regarding projection incidence one must not assume conflict rank3; in these cross menus all nontrivial sets singleton/full, and actually no conflict.

Mark at most 3+6k logical non-cross force/attenuation rows paid (or test more precisely; prior exact row-bound certificate paid only one particular logical row). Keep all m cross product rows; no additional conflict cover needed. Physical high owner weight3 per logical row in base, 3L in typed repeat, all equality cloud low rows backfilled exactly after rounding. Thus robust purchased payment
    B≤3L(3+6k), Λ=0,
    legal D≤6L(3+6k).
For fixed k and growing m, N=21(3+6k+m)L, ratio→0. Mechanical product row threshold certificate succeeds for every fixed positive gap ε eventually, without needing total β small. In fact fixed controls below acquire all but one paid logical row and actual small near.

**Strict lower on aggregate LP certificate.** Every cross-row β for ANY primary labels under these predetermined tolerances is ≥δ_t≥α/2. Thus integral min total β of full logical row stock ≥mα/2 even with arbitrary label choices. By prior factor2 approximation guarantee integral optimum≤2 Λ_total, so its summed-tail LP optimum satisfies Λ_total≥mα/4. Counting actual physical high rows multiplies by3L: Λ_total^phys≥3L mα/4. Previous sufficient LP certificate 4Λ_total^phys<εN necessarily fails for every fixed ε<α/7 (for large m) because
    4Λ_total^phys/N ≥ (3 L m α)/(21 L(3+6k+m)) → α/7.
The threshold-product method still gives vanishing legal D/N. This comparison is on the same fixed singleton chart, same predetermined measured tolerances and basis labels; not a lower bound on actual D or the best unrelated LP/partition/pinning solver. In particular actual threshold counting can succeed even if sum of many SMALL harmless cross row bounds grows linearly. That is the real reason for the improvement; no generic row-menu-product assertion.

All exact source/physical/girth scope inherited: positive true YES, verified base Q/F2 nullities equal and analytic accepted loggirth repetition; no fresh raw run. Negative prior attenuation variant has exact NO near tiny, outside promise, not used in threshold comparison.

## 5. Exact finite controls and rank-three boundary

Companion exact rational replay uses actual factor3 logical source readouts/rows after safe force pins, verifies exact row-threshold menus by enumeration of allowed primary labels per distinct material, extracts full unary projections, and checks Cartesian product equality by count. Cross rows verified as (5). Test both robust keep-cross-only and keeping all detected product rows after verifying their intersections. Fixed:
- k2,m4: d5 logical free bits, labels25, logical rows19. Actual row-label tuples tested1875, product rows18, one nonproduct or empty. Cross product rows4 all jointly conflict-free as (5). Robust conservative pay15 (all noncross), but actual chosen labels have only one paid logical row, total β67/9, actual rounded logical hist q0/q1/q2/q3=1/18/0/0, canonical physical N399,W132 legal,D3. If keeping ALL18 detected product rows, their actual marginal intersections still all nonempty, exact extra conflict cover0, paid only one logical exceptional row. Selected labels with local zero free bits give logical hist0/18/1/0, physical W134,D_before3, overweight1; prior legal trim gives D≤6 (no separate physical trim experiment). 
- k2,m10: d11 labels37 rows25. Tested19965 row-label tuples, product rows24, one nonproduct or empty, all10 cross product rows jointly conflict-free. Robust pay15, actual chosen labels paid1, total β79/9, logical hist1/24/0/0, physical N525,W174 legal,D3. Keeping all24 product across actual nonempty marginal intersections pays only one logical row, logical hist0/24/1/0, physical W176,D_before3, overweight1, legal D≤6. Exact actual row menu and intersections checked, no random label selection. Canonical physical row count/backfill identities from prior stage control (no new raw physical solver run in this test).

For the general rank-three conflict necessity, a tiny abstract allowed-set example at one material with allowed primary labels {1,2,3}: three retained product row restrictions S1={1,2}, S2={2,3}, S3={1,3}. Every pair intersects, triple intersection empty. Replay enumerates all nonempty subsets, sole empty family is all three, so pair conflict graph would miss it. Rank3 hitting-set LP and threshold safe. With equal weights optimal pay1, uniform fractional 1/3 each feasible optimum, threshold selects3 (factor3 possible). This is an abstract product restriction control, NOT asserted to be realized by a particular ternary real-affine row-bound chart. It just justifies retaining rank3 conflicts for actual degree-three incidence in general rather than assuming pair-Helly without verification.

## 6. Scope and complexity

For fixed proposed block partition, allowed primary labels, predetermined δ≥ε, compute actual G_r by polynomial triple menu enumeration, and product decision exact. For native original material degree3 acquire all conflicts in polynomial time, for projected chart need verified bounded-rank acquisition as stated (singleton/full or intervals etc.). Rational weighted hitting LP and deterministic threshold polynomial bit/time in explicit hypergraph. Actual local interval CSP solvers still measured. This method optimizes row-threshold certified payment on verified product-row subfamily and marks nonproduct rows; it is not a solver for arbitrary primary-label CSP or minimizing actual physical D directly. Under fixedgap promise, (4) is true near distinction with legal count; outside promise near is not exact YES. No generic sparse nonproduct rows, small cover, suitable block partition, or universal NP result.
