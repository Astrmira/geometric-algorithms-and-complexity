# Explicit high-rank actual source control for weighted pair self-correction
2026-12-27 | B4 | Pure mathematics | Easy analytic strict-control, not a solver lower bound

This note validates the weighted pair-decoding lemma of b2_native_actual_affine_Walsh_near_extremal_weighted_pair_self_correction_spectral_folding_error_budget_forced_parity_branch_QP_20261227-proof.md on an actual proper source with an exact verified affine chart, high Fourier rank, connected frequency matroid core, large doubling, and inconsistent all-desired parity labels. The construction deliberately has obvious forcing gadgets, so it is not claimed hard against ordinary SAT preprocessing. Its strictness is only against the named spectral baselines.

## 1. Proper physical source and verified affine chart

For any n>=5, take independent truth bits \(x_1,\ldots,x_n\) and a connected n-cycle graph on these indices with {2,3} NOT an edge, e.g. cyclic order \(1,2,4,3,5,6,\ldots,n\). For each cycle edge e={i,j} introduce a variable y_e and impose the XOR relation \(y_e=x_i+x_j\pmod2\) using these four actual proper ternary clauses:
\[
 (x_i\vee x_j\vee\neg y_e),\
 (x_i\vee\neg x_j\vee y_e),\
 (\neg x_i\vee x_j\vee y_e),\
 (\neg x_i\vee\neg x_j\vee\neg y_e).
\]
These exclude exactly the four odd-parity triples, so every satisfying word obeys the displayed relation and conversely every triple obeying it satisfies all four. This is a verified affine chart
\[
 x_i=t_i,\qquad y_e=t_i+t_j,\quad t\in\mathbb F_2^n,
\]
with additional unconstrained private variables to be described below. All XOR-hard row defects are identically zero on the chart. This is a chart restriction of the actual source, not a claim about an unrelated arbitrary W recovery.

For each of the 2n variables z in the collection of x_i and y_e, introduce two distinct fresh private variables a_z,b_z. Add the four proper clauses
\[
 (\neg z\vee a_z\vee b_z),\
 (\neg z\vee a_z\vee\neg b_z),\
 (\neg z\vee\neg a_z\vee b_z),\
 (\neg z\vee\neg a_z\vee\neg b_z).
\]
Regardless of the private bits, their EXACT total false-row count is 0 if z=0, and 1 if z=1: when z=1 the four binary sign combinations have exactly one false clause under any assignment of the pair. Thus their total defect is the single parity indicator 1[z=1], without requiring private pins.

Finally add one actual proper row
\[
 (\neg x_1\vee x_2\vee x_3).
\]
All these are genuine distinct physical rows and use proper variables. The total source row count is 4n+8n+1=12n+1. The source is connected since the cycle XOR constraints link all x variables, the y and private pairs are attached, and the extra row uses three x variables. The satisfying assignment t=0 (and hence y=0) makes all unit quartets and hard XOR rows true and the final extra clause true. Private bits can be arbitrary on this assignment. Thus the verified affine chart contains a true exact source target.

## 2. Exact Fourier spectrum and inconsistent desired labels

For t in this actual chart write \(\chi_u(t)=(-1)^{u\cdot t}\), e_i the unit normals. The force quartets contribute exactly
\[
 \sum_i\frac{1-\chi_{e_i}}2+
 \sum_{\{i,j\}\in E(\mathrm{cycle})}\frac{1-\chi_{e_i+e_j}}2 .
\]
The extra row's actual false indicator is
\[
 \frac18(1-\chi_{e_1})(1+\chi_{e_2})(1+\chi_{e_3}).
\]
The extra nonconstant coefficient signs are:
* -1/8 on e_1, e_1+e_2, e_1+e_3, e_1+e_2+e_3;
* +1/8 on e_2, e_3, e_2+e_3.

The first two positive singleton contributions are dominated by their -1/2 base force coefficients. The positive pair e_2+e_3 has NO base cycle-edge coefficient by construction. Consequently after combining equal actual frequencies, the only positive nonconstant coefficient is
\[
 a_{e_2+e_3}=+1/8.
\]
Every singleton coefficient is negative of absolute value at least 3/8 (e1 has weight5/8, e2/e3 weight3/8, others1/2). Every actual cycle-edge pair coefficient is negative of weight at least1/2 (some are strengthened by the negative extra contributions if present). Other additional negative pair/triple frequencies, if not already cycle edges, have weight1/8. All coefficients are dyadic actual physical row sums.

At target t=0 every character is +1. The only erroneous DESIRED label \(b_u=-\operatorname{sign}a_u\) is the exceptional positive coefficient at e_2+e_3, of weight1/8. The constant term is \(\mu=n+1/8\), and as D(0)=0 the actual nonconstant absolute mass is \(L=\mu+1/4=n+3/8\). With exact threshold r=0, the weighted error budget is thus
\[
 E=(L-\mu)/2=1/8.
\]
The all-desired-label Gaussian system itself is inconsistent: every singleton desired sign is +1, hence their pair sum e2+e3 must also have sign +1, but its desired sign is -1. Thus the naive strategy of requiring every desired parity label simultaneously fails, even though the chart is feasible and has an actual exact word.

## 3. Exact weighted pair self-correction decodes all high-rank truth bits

For each singleton z=e_i, take its two cycle neighbors j. Each provides the actual representation
\[
 e_i=e_j+(e_i+e_j).
\]
The two representations are disjoint as frequency pairs because the neighbor singletons differ and their pair-sum vectors differ; singleton and pair weights are never the same vector. Their individual minimum coefficient weights are at least3/8. Both their desired label products equal +1 (each singleton and actual cycle-edge label is +1). Thus \(C_+(e_i)\ge3/4\) from these two known witnesses alone, while the target error budget is E=1/8. By the strict weighted pair theorem (any wrong-side representations have total weight <=E), the label of each e_i is necessarily +1 on every exact target. In particular its total measured pair mass W>=3/4>2E=1/4. All n singleton truths are decoded and Gaussian backfill gives t=0, whose true physical defect is zero. Additional representations cannot invalidate the forced majority; they are all covered by the same disjoint-pair bound.

The frequency set A, with zero adjoined, has actual linear rank n and size at most 2n+4 (n singletons, n cycle-edge pairs, at most two extra pair frequencies, one triple, and zero). Its pair sumset contains the distinct pair sums of all singleton frequencies, so
\[
 |A+A|\ge1+\binom n2,\qquad |A+A|/|A|=\Omega(n).
\]
Thus small-doubling rank compression is not the explanation for this acquisition: the actual affine rank is linear and doubling grows linearly. The nonzero singleton/cycle-edge frequency matroid has a connected rank-n core: each cycle edge {i,j} yields the three-element circuit {e_i,e_j,e_i+e_j}, and the underlying cycle is connected, so all these elements lie in the same matroid component. Simple direct-sum splitting of that frequency core likewise does not reduce it into independent small-rank pieces. The actual weighted pair self-correction therefore demonstrates a distinct algebraic ability on a high-rank chart, despite the global all-desired parity inconsistency.

Honest baseline: the original force quartets directly force each z=0. Although there is no unit clause initially, a failed-literal probe z=1 gives four contradictory binary clauses, and elementary resolution derives negated z as well. Thus the source is EASY by ordinary SAT methods. There is no claim of computational hardness, superiority to this obvious force propagation, or relevance to a generic hard image. The control isolates the weighted Fourier decoding phenomenon and its failure of two specific spectral shortcuts.

## 4. Optional actual balanced exact-five physical realization

If an exact occurrence-balanced physical source control is wanted, the same affine defect spectrum embeds in a genuine proper connected balanced exact-five source using the previously verified guard completion, without relying on hidden aliases:
1. Take two payload copies of every physical clause of Sections 1--3, with a fresh clone for each literal occurrence. Let V be the total clone count, divisible by three. Each original variable has at least four payload occurrences, so its corresponding set of clones has size at least two (in fact more). For each original variable connect its clones by a directed cycle taken twice (parallel directed arcs, distinct physical guard IDs). Every clone has exactly two incoming and two outgoing equality implications, no loops, plus its one payload occurrence. The clone digraphs are strongly connected in each original fiber.
2. For every equality arc use the implication and four-private-variable five-force-row gadget of the already audited clone source theorem, and the cyclic p,C filler plus all-negative C triples. Its exact degree/physical counts remain: 9V variables, 15V proper clauses, every variable 2/3 sign balanced. Parallel arcs have their own distinct guards. The cyclic fillers connect the full physical source. No expansion or preserved NO gap of this EASY analytic family is needed here.
3. Take the actual coherent affine subchart where all clones of each original variable share its original t-related value and all private guards are zero. The binary equality implications and guard/filler rows are identically true on this subchart. The original XOR hard rows are true by the verified affine chart; the force-quartet private bits are free but their row-count identity holds. Thus the ACTUAL full physical defect on this chart is exactly twice the base defect D above (two payload copies). All Fourier coefficients, mu,L,E and pair witness masses scale by two; the strict W>2E decoded labels are unchanged. The rank and additive structure of the nonzero frequency set are unchanged. At t=0 all physical clauses are true after the explicit private-zero backfill.

Every required affine relation here is a supplied verified chart constraint, and the constructed image mapping is retained. Exact satisfying words of the physical image must respect original clone equality because the guards are forced zero and each clone digraph is strongly connected; the safe private retraction of the prior proof also gives its objective-preserving coherent optimum comparison. This optional realization supplies actual physical balanced rows if needed, without pretending the source becomes difficult or that high source girth is present.

## 5. Scope

The high rank and large additive doubling of a favorable spectrum do not prevent the robust pair-majority mechanism. Here it decodes because the allowed bad-label budget is tiny relative to actual disjoint representations. This illustrates a real conditional structural alternative to small-span enumeration, but does not establish near-extremal Fourier alignment, rich pair weights or balanced folding progress on any arbitrary SAT source. In particular the easy force gadgets are not offered as a model of the hard general residual. No empirical stock, screening for favorable seed, or NP inclusion is asserted.
