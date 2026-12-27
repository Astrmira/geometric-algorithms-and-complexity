# Actual Petrank giant matching: Z-only objective, Y1 phase-gradient majority decoder, and dyadic signed-cycle/entropy rounding

2026-12-27. Pure ordinary source mathematics on the precisely verified Petrank three-cyclic-copy triplet image. New source-specific objective discards redundant color coordinates, leaving an exact actual variable-cycle Dirichlet energy decoder; real alternating cycles and signed grouping give measured conditional rounding. Includes ONE predeclared existing blind ID0 replay, negative acquisition outcome honestly recorded. No generic small energy, source reconstruction from arbitrary native inputs, or NP inclusion.

## 1. Actual triple roles and projected AB components

Use the actual standard Petrank variable/selector incidence verified previously. Let original proper clauses q, actual occurrences o=3q, occurring variables indexed v, cyclic occurrence order k→next(k) within each variable. There are W_k,Y_k per occurrence, W_j,Y_j per clause, and external labels Z_{k,0},Z_{k,1} per occurrence. For actual phase b∈{0,1} a variable triple at occurrence k is

b=0: (W_k,Y_k,Z_{k,1}),
b=1: (W_k,Y_next(k),Z_{k,0}).

Each clause selector is (W_j,Y_j,Z_{k,b_lit}) for one of its three distinct actual occurrences k, where actual literal satisfaction is x_v=b_lit. Thus a variable phase b consumes external bit-labeled Z_{k,1−b}, and its used selector label Z_{k,b_lit} is free exactly when that literal is true under a coherent variable phase. Each Z has one variable triple, plus a possible unique selector triple at its actual used literal label. The other label has no selector.

Take three cyclic copies: copy0 W→A,Y→B,Z→C; copy1 W→B,Y→C,Z→A; copy2 W→C,Y→A,Z→B. For every actual Z label add one true garbage triple joining its three corresponding copy labels. In the AB projection keep one actual edge per actual triple with its C endpoint as color. Copy0 AB is a disjoint union of variable W/Y cycles and clause W/Y pairs; its PM necessarily chooses one globally consistent phase per variable and one actual occurrence selector per clause. For a one-occurrence variable the two parallel phase options are distinct actual edges, same conclusion.

The remaining AB graph (called giant part here even if it has several connected components) has A vertices {Z1}∪{Y2}, B vertices {Z2}∪{W1}. For each original variable or selector triple tau=(W,Y,Z), copy1 gives actual AB edge Z1—W1 with color Y1(tau), and copy2 gives actual AB edge Y2—Z2 with color W2(tau). Garbage gives actual edge Z1—Z2 with color Z0. There is no edge connecting these AB parts to copy0. Each side of the giant part has 2o+(o+q)=3o+q vertices.

In any actual giant PM, each label Z has either its garbage edge selected or else both Z1 and Z2 are independently matched to a W1 and a Y2 endpoint respectively. Let S be the Boolean set of labels of the latter kind. Both W1 and Y2 endpoint sets have o+q vertices, so |S|=o+q. The selected original triple roles give a bijection from S to W1 and separately from S to Y2 respecting true incidences. Conversely any such two actual matchings on a common label set S, plus garbage on the omitted labels, gives a genuine giant PM. This is exactly common bases of two actual transversal matroids on the external label set, not yet a true source solution. When a used Z label allows both variable and test roles, those choices may differ across the two sides. Unused labels have only one role. No hidden source witness assumed.

## 2. Two sufficient original source projections and exact role discrepancy

First, given a complete AB PM, let q_Z∈{0,1,2} be number of copy0 chosen triples using actual external label Z. Since a copy0 variable row uses one phase consistently, q_Z=2 iff its unique actual clause selector is chosen and its literal false under that truth phase. Different actual false selected witnesses give distinct duplicate labels, so their number f equals #{Z:q_Z=2}. Let S be the actual giant selected label set. The TRUE Z0 color count is

n_Z0=q_Z+1−1[Z∈S].

Thus exactness of Z0 colors alone (all n_Z0=1) implies q_Z=1_S Boolean, no selected false copy0 witness, hence true original source SAT. Conversely source YES gives exact full PM by the standard synchronized construction, so this is an exact existence criterion. Near: each duplicate q_Z=2 gives n_Z0−1≥1, and sum_Z(n_Z0−1)=0 since copy0 chooses o+q triples and |S|=o+q. Consequently

f ≤ sum_Z (n_Z0−1)_+ = ||n_Z0−1||_1/2.

All W2/Y1 color errors can be ignored in this sufficient decoder. Physical original source truth is directly the copy0 phases; reselect true witnesses when available if desired.

For role discrepancy in the giant alone, for each Z∈S let tau_W(Z),tau_Y(Z) be the actual original triples used by its W1/Y2-side choices. Because Y2 endpoints are covered once and W1 endpoints covered once,

n_Y1−1 = sum_{Z∈S}[e_{Y(tau_W(Z))}−e_{Y(tau_Y(Z))}],
n_W2−1 = sum_{Z∈S}[e_{W(tau_Y(Z))}−e_{W(tau_W(Z))}].

For unused labels these differences vanish. For each actual used occurrence k write T_W,k and T_Y,k as the two Boolean test-selector indicators of its label in the giant PM, zero if label omitted or variable role used instead. Put h_k=T_W,k−T_Y,k. Then the same equations are

n_Y1−1 = sum_k h_k [e_{Y_clause(j(k))}−e_{Y_var_of_used_label(k)}],
n_W2−1 = −sum_k h_k [e_{W_clause(j(k))}−e_{W_var_of_used_label(k)}].

The variable Y/W endpoints here are the ACTUAL variable triple incident to used Z (including Y_next phase shift, not necessarily the same occurrence index). Clause parts of each sum vanish since W1 and Y2 each choose exactly one actual selector per clause, so their test-indicator differences sum zero within that clause. This is a true linear role transfer identity, including mismatches. Exact all h=0 means selected original roles agree across W/Y, giving a true original W/Y matching with distinct used Z, hence source SAT; arbitrary giant PM can be feasible despite role mismatch.

## 3. Stronger giant-only Y1 Dirichlet phase decoder

In ANY actual giant PM (copy0 not needed at all), W1 occurrence vertex W_k chooses either of its two actual variable triples. Define p_k∈{0,1} to be that phase choice. Its selected C color is Y_k if p_k=0, and Y_next(k) if p_k=1. The only ways to select the variable C color Y1 at k are those two neighboring W1 choices, because clause selectors use private clause Y1 colors and the other projected edge types use W2 or Z0 colors. Thus the exact integer variable Y1 counts satisfy

n_{Y1,k}−1 = p_prev(k)−p_k.

This is the discrete derivative D_var of occurrence phase word along the original disjoint cyclic variable occurrence orders. Clause Y1 colors have count1. The giant W1 selector chooses exactly one actual test occurrence per clause; at that occurrence k it uses actual AB endpoint Z1_{k,b_lit}. Since the W1 variable edge of the same occurrence cannot share its Z1 endpoint, p_k must equal b_lit (otherwise it consumes the same used label). Hence every chosen W1 selector is true under its OWN local phase p_k, even if p is inconsistent across occurrences of one variable.

Round to an actual coherent source truth x_v by majority among p_k of that variable (tie convention arbitrary fixed, e.g.0). Let M_min=sum_v min(N_v^0,N_v^1) be total minority occurrences. At most M_min chosen W1 witness literals become false under x, because each false chosen witness must be one distinct minority occurrence, one per clause. Let f_designated be this count; actual original unsatisfied clauses u(x)≤f_designated by reselecting witnesses. A nonconstant cyclic binary sequence has at least two transitions. For actual occurrence bound B, its minority count ≤floor(B/2), so

T := sum_k |p_prev−p_k| = ||D_var p||_2²,
u(x) ≤ f_designated ≤ M_min ≤ kappa T,    kappa=floor(B/2)/2.

The equality of L1 and squared L2 here is exact because differences are −1,0,1; it avoids a square-root loss in near rounding. In balanced exact5, kappa=1. For d=1 sequence no transition/minority; the same inequality holds. Thus ONLY Y1 variable color consistency of the actual giant matching suffices; all Z0, W2 and copy0 assignments may be discarded for this decoder. If T=0, source truth coherent and W1 selected witnesses all true, hence source SAT; true source YES likewise has such a genuine giant PM from synchronized choices. This is an exact and near characterization in this verified source image, not arbitrary raw native projection.

For physical main RAL backfill choose the final actual x and best true test witness per satisfied original clause (one arbitrary witness if unsatisfied), and apply the independently verified nine-copy legal trim/equality/guard construction. This gives D=12u(x)L on its true repeated typed lift of L sheets. The separate direct split/zero-filler compiler has its own bound D≤6u(x)L. These are valid mathematical backfill bounds when that actual compiler input is used; no claim a newly generated lift is physically checked in the replay below.

## 4. Actual dyadic fractional PM bank with exact mean phase gradient

A more general feasible fractional law: let each original variable have a phase1 probability p_v (same for all occurrences), phase0 complement; each clause actual selector probabilities s_{jk}≥0 summing 1 with s_{jk}≤ actual literal truth probability of its sign (p_v or 1−p_v). Set both copies' variable edge fractions to the phase probabilities and test fractions to these selector probabilities. Then every W/Y original row sum is one (variable two complementary incident phase options; clause probabilities sum1). Each external label Z has same total incident variable+test fraction q_Z on W/Y roles, with unused label ≤1 and used label ≤1 since its variable-consumption probability is one minus its literal truth probability. Give garbage fraction 1−q_Z. All true giant AB vertex sums now equal1, and all expected W2/Y1 colors equal1 by these original W/Y local sums. In particular each W1 phase bit p_k has same mean p_v across its cyclic variable, so mean Dirichlet gradient zero. If copy0 independently uses same fractions, Z0 expected counts also equal1. This is an explicit actual bank source, not requiring a satisfying truth. Any supplied feasible rational law can be decomposed into actual giant PMs by standard integral bipartite matching support peel (subtract minimum fractional flow along a found PM).

For a particularly useful deterministic dyadic bank, take p_v=1/2 for all variables and assign each actual clause's FIRST listed occurrence selector probability 1/2, the other two 1/4. All constraints above satisfied (some used garbage fraction zero allowed; this only chooses fractional support, all resulting actual PMs valid). Every actual edge multiplicity times4 is a nonnegative integer, and the resulting bipartite multigraph has degree four at every giant endpoint. Decompose it into FOUR genuine PMs of equal weight1/4 by repeated ordinary perfect matching extraction and subtracting one copy of every chosen actual edge. Parallel multiplicity of same actual edge only across bank matchings, never repeated within one. The average actual gradient is exactly zero, and no rational bank approximation is needed. Fixed actual clause order and deterministic matching tie rules suffice, unknown target irrelevant.

## 5. Exact true alternating-cycle Dirichlet energy and signed grouping

Use the earlier deterministic swap-rounding proof on giant matchings projected ONLY to variable Y1 counts/gradients. For pair M,N, disjoint actual alternating cycles, each changed W1 occurrence row lies on exactly one such cycle (its variable phase is one of its two actual edge options). Let delta_k=p_k(N)−p_k(M)∈{−1,0,1}. For each diff cycle C, define delta_C supported on its changed W1 occurrences, and its projected actual gain vector g_C=D_var delta_C. Distinct delta_C supports disjoint. For each original actual cyclic adjacency i=prev(k),k, its squared contribution to sum_C ||g_C||² is exact:
- neither changed: 0; exactly one changed:1;
- both changed in same cycle: (delta_i−delta_k)^2, 0 if same sign and4 if opposite;
- both changed in different cycles: delta_i²+delta_k²=2.
This is a local actual adjacency energy, not arbitrary color-count norm. For variable length one the cyclic self adjacency contributes zero.

One can group any subsets of the physical diff cycles (disjoint remains true), flipping every cycle of a group simultaneously in a two-matching merge. Group gain is D_var sum delta_C. At an adjacency with endpoints changed in different original cycles, contribution becomes 0 if same-sign cycles grouped, 4 if opposite-sign cycles grouped, 2 if separate. All other terms fixed. Thus choosing a partition to minimize total grouped energy is exactly an actual signed graph clustering on cycle IDs with row-adjacency owners (same-sign prefers joined, opposite prefers separate). Do not claim this optimization generally easy. A mechanical safe greedy improvement is to merge two groups only if the inner product of their projected gains is negative, since combining strictly decreases the sum of squared energies by the negative of twice that inner product; recompute true gains, at most original groups−1 merges. Measured success, no generic bound. If all positive/same-sign adjacency components have no opposite-sign internal adjacency, grouping those components achieves every adjacency's individually minimal possible cost.

### Equal-weight free cycle reorientation, signed gauge and component grouping

For an EQUAL weight merger alpha=beta, one can first exchange an entire actual physical cycle BETWEEN both matchings (flip M to N and N to M on that cycle simultaneously). This reverses delta_C but leaves the combined weighted bank average EXACTLY unchanged, because the two equal-weight matching indicators sum is preserved. Physical PM property preserved and other disjoint cycles unchanged. The four-PM dyadic bank merged in balanced pairs has equal weights at every merge, so no extra assumption or approximate dyadic conversion needed. For this unconstrained giant source no other class labels must be preserved; with additional labels one would require the reoriented whole groups label-neutral.

Assign a sign tau_C=±1 to each actual differing cycle, reversing it between the pair precisely if negative. For each actual original variable adjacency with both phases changed and different cycle IDs C,H, require tau_C delta_i = tau_H delta_k to align the new signs. This is a genuine signed graph parity condition tau_C tau_H=delta_i delta_k. Check by ordinary BFS on the graph of cycle IDs (parallel conflicting actual adjacency constraints retained). If consistent, all such directions align and choosing groups as connected components of this adjacency graph kills the cross-cycle boundary energy. If inconsistent, choose any explicit sign assignment (e.g. deterministic BFS spanning forest values) and COUNT actual violated adjacency owners. Group those same connected components; every cross-cycle adjacency is internal to its group, so exact grouped energy is

fixed local energy (one-changed terms1, original same-cycle opposite terms4)
   + 4 · (#violated cross-cycle signed adjacencies).

No generic guarantee smaller than ordinary grouping (which charges 2 per cross adjacency); a sign assignment with many violations can be worse, and the fixed term remains. One may choose among genuinely measured candidate banks/sign groupings; the fixed replay below uses the prescribed scheme even when a measured merge energy increases. The certificate uses actual realized energy, not hoped-for orientation consistency.

### Exact quadratic merge optimizer when signed pair gauge holds

More generally let the two current matchings have weights alpha,beta, and choose final common phase of each physical diff cycle (or each disjoint group) by a binary variable. On each occurrence the final phase is p_M,k+delta_k z_{cycle(k)} (fixed if unchanged). The post-merge weighted mean of all bank phase words is other-bank constant plus (alpha+beta) times this resulting phase word. Its projected squared Dirichlet error is a genuine quadratic Boolean objective in the actual cycle/group choice bits. An adjacency with distinct varying cycle bits has pair coefficient −2(alpha+beta)^2 delta_i delta_k, aggregate over all actual adjacencies; other bank contributions affect only unaries/constants. If after aggregating a signed gauge can make all its pair coefficients nonpositive (ordinary sign BFS on nonzero pair support), one exact mincut finds the globally best common merged actual matching among these cycle choices. This objective minimization is at least as good as the earlier greedy per-cycle variance-bound choice on the same groups, hence preserves that guaranteed drift bound. No claim every actual signed graph gaugeable or general jointly varying bank solvable.

The deterministic two-choice drift theorem therefore gives final T ≤ initial mean gradient² + V, with V=sum_merges alpha beta sum_{actual groups}||g_group||² exactly measured. In the dyadic bank initial gradient zero. If actual per-merge grouped energy≤eta q uniformly, total merge weights alpha beta≤1/2 gives T≤eta q/2 and true source u≤kappa eta q/2, then legal physical backfill as above. No universal small eta, fixed term or sign conflict claim.

## 6. Actual selector entropy/impurity potential (stronger local energy certificate)

Let tau(M) be the Boolean vector of ALL actual W1 and Y2 test-edge indicators of a giant PM. It has exactly one selected edge for each actual clause on each of the two sides, hence squared norm exactly 2q. For an individual physical diff cycle or disjoint group thereof, Delta_tau entries are 0,±1, squared norm exactly #actual changed test-edge IDs. The role transfer identity of section 2, projected to variable Y1 coordinates, shows its gradient gain g_Y is an actual signed sum of one unit vector per changed W/Y test edge (each affected used label contributes its specific variable Y counterpart with sign). Thus ||g_Y||_1 ≤ ||Delta_tau||². Also independently g_Y=D_var delta, and each delta_k∈{−1,0,1} for any actual switch of disjoint cycles, so each gain coordinate has abs≤2. Consequently for EVERY such actual switch/group,

||g_Y||² ≤ 2 ||g_Y||_1 ≤ 2 ||Delta_tau||².

This is a true selector-charge bound, not an assumed independence of witness choices. In particular if no actual test-edge indicator changes, variable phase gradient does not change at all.

Let barY and bar_tau denote the current weighted bank means of variable Y1 counts and actual selector indicators. Define potential

Phi = ||barY−1||² + 2 (2q−||bar_tau||²).

The second term is nonnegative because each actual row-side selector mean is a probability vector, so sum of its coordinate squares ≤1. At a merge step of weights alpha,beta and actual group gain g_Y, Delta_tau, the two-choice hypothetical expectation (probabilities beta/(alpha+beta) and alpha/(alpha+beta)) yields squared Y drift alpha beta ||g_Y||². Selector squared-mean drift is exactly alpha beta ||Delta_tau||² by the same zero-mean increment calculation. Thus the expectation of new Phi is at most old Phi. Choose the branch with smaller actual exact rational Phi (or any branch within that guarantee). Free reorientation at equal weights preserves both means exactly and is harmless. At the final single actual matching, selector impurity 2q−||tau||²=0, so

T=||n_Y1−1||² ≤ Phi_initial.

For the feasible fractional law of section 4, initial Y mean exact, both side selector marginals are the same actual s_j vectors, so

T ≤ 4 sum_{j=1}^q (1−||s_j||²),
u(x)≤kappa T.

This gives a meaningful deterministic source near theorem when one mechanically obtains a feasible fractional witness law with sufficiently concentrated actual selector probabilities. It does not assume the ordinary SAT LP supplies such a law (uniform/dyadic law may have linear impurity). For the fixed dyadic s=(1/2,1/4,1/4), impurity per clause per side is 5/8, so Phi_initial=5q/2, only a coarse bound. A true source assignment gives deterministic true witnesses and zero impurity but acquiring that is the hard part; the certificate requires a genuinely found fractional law, not existence alone. This connects exact actual local witness concentration to variable-cycle Dirichlet transition errors without a hidden target, and can be used alongside the measured grouping variance certificate.

## 7. Fixed blind ID0 actual replay (predeclared, negative sign grouping outcome)

Use ONE existing normalized blind ID0 source, 50 variables, 218 actual proper clauses, 654 occurrences, max occurrence22. No earlier solution or truth/witness record used. The fixed protocol uses actual source row order, first-listed-literal dyadic selector probabilities above, deterministic actual bipartite Hopcroft-Karp support extraction four times, then balanced bank merges in order [0,1], [2,3], and final. Compare only the predeclared two variants:
A. ordinary individual physical cycle greedy squared mean-gradient drift;
B. deterministic BFS signed spanning-forest reorientation on each equal-weight pair, all cycle-adjacency components grouped, then greedy drift. B uses the specified grouping even where its measured energy is worse, no tuning or repair. The entropy potential of section 6 is a mathematical certificate, NOT an additional retuned replay variant. Final majority tie chooses0; every returned matching actual endpoints verified and each chosen W1 selector's occurrence literal true under its local phase checked. All original actual rows evaluated on returned source truth.

Actual giant AB: each side 2180, 5232 edges (5014 positive dyadic multiplicity), four genuine PMs, initial transitions [88,214,180,170], average gradient exactly zero. The observed results:

| | ordinary A | signed grouped B |
|---|---:|---:|
| actual merge energies | 412,458,604 | 446,462,586 |
| exact V | 3286/16=205.375 | 3252/16=203.25 |
| actual final transition T | 180 | 196 |
| actual minority | 200 | 210 |
| actual false designated W1 witnesses | 65 | 76 |
| actual original unsatisfied clauses | 20/218 | 28/218 |

Signed grouping's actual cross-cycle adjacency counts per merge were 71,32,88; its measured violated signed constraints 44,17,60. Fixed local energies 270,394,346, so the exact grouped energies are fixed+4·violated =446,462,586. For B's resulting pairings, ungrouped energies before reorientation/grouping were 412,458,522. Thus this prescribed grouping increases within-merge energy in all three of its own tested merges, though complete trajectory's final variance certificate slightly lower than A due changed later matching. Actual final transition and source defect are WORSE. This is an honest negative acquisition result on this fixed diagnostic, not a successful near/exact solver or any generic lower bound. No other stock, order, sign optimization, or larger bank tried. The theorem's measured T≤V holds exactly in both variants. If the two source truth words were fed through the already verified main RAL witness/trim compiler, their theoretical legal D bounds would be respectively 240L and 336L by choosing true witnesses on satisfied clauses; no actual new native physical inventory/lift generated or verified in this replay, no promise-gap inference.

Portable replay and independent output paths in repo-ready:

- graph_petrank_ID0_giant_phase_dyadic_replay.py, 9512 bytes, SHA256 27e7a908c6a070fe0bf3c8dc0c7ab6c8f525147ee9ea25b680a0ca5b4e3fa86f.
- graph_petrank_ID0_giant_phase_dyadic_result.json, 2784 bytes, SHA256 3d54d7b2cb7e1afbcbdacb1228ea98cd560d2156c0ca7406dffa22216c0f9a31.
- graph_petrank_ID0_giant_phase_dyadic_witness.json, 22657 bytes, SHA256 a81c4985427ac9c23cfcb8292c51e4f1bfd0134fc513415c8f5d1b22ec6f0b33 (both actual final matching IDs, derived truth bits, W test occurrence IDs for independent verification).
- Existing graph_petrank_ID0_source_rows.json, 6243 bytes, normalized rows only from earlier fixed stock; canonical rows-only SHA256 5ffd3bdb2006c8d2694272f6555de84cd4172f3a8ef036c87c2af5880005b6b1 verified again. Replay takes source file path argument, optional witness output path; defaults to existing normalized sibling source file. Exact replay with added witness output produced byte-identical result JSON to initial run.

Actual majority truth word SHA256 A 8b7be963960f2bce1fd725f68553d3d8c8cce6c04562b3ef7e40b17b773905e6, B b5403b1b19102ea1eb2c2d78f38956904d99f314327f0ac1458a3de4ce888cfb. All actual matching IDs in witness file are those of the deterministic giant edge enumeration in replay, not hidden source/native labels.

## 8. Scope

This exposes two exact partial-color objectives and a particularly simple true source phase-gradient decoder, with explicit actual signed grouping and selector-impurity sufficient energy certificates. The fixed diagnostic shows naive BFS grouping does not automatically improve actual boundary energy. Low energy/low witness impurity acquisition for arbitrary hard source remains open. No native fixedgap or general NP inclusion claim follows.
**Additional scope check on the selector-impurity sufficient condition.** A highly concentrated feasible original witness law also gives a simpler direct source near assignment: choose in each clause one actual maximum-probability witness. Under independent original truth probabilities its false probability is at most 1−s_max≤1−sum_i s_i², since sum_i s_i²≤s_max. Thus expected false witnesses ≤sum_j(1−sum_i s_ji²), and choose each truth variable deterministically minimizing its own aggregate selected false-witness contribution to attain at most this expectation. The Phi certificate remains a correct deterministic giant-matching phase-energy statement, but small initial impurity alone is NOT a strictly new source-tractability class and direct source rounding can give a better constant. A novel benefit must instead come from actual cycle-boundary/role cancellations or their acquisition when impurity is not small. The fixed replay above did not optimize that law.
