# Native positive cubic fixed-gap NO from high-source-girth OR3 selector forests

2026-12-28. Separate analytic construction building on the actual general OR3 selector private-two-space touched-forest lemma. Random existence of bounded-degree high-source-girth MAX3SAT fixed-gap NO source, explicit proper connected positive cubic compiler, actual physical gap counting and fixed-bank low normal-flat rank obstruction. This handles true signed OR3 source rather than earlier 2CNF example. It is NOT an NP-hardness reduction, no general SAT/CG/solver lower. Source girth logarithmic, raw cloud incidence short cycles here; high-RAW-girth transfer is separate. No random stock execution.

## 1. High-source-girth bounded-degree 3-uniform source with fixed MAX3SAT gap

Let L large, α=768. Sample each unordered triple of distinct vertices of [L] independently with probability p=α/L² (L sufficiently large p≤1). This is actual simple proper 3-uniform hypergraph; each edge will become one actual clause. Number of hyperedges M has mean binom(L,3) p=128(L−1)(L−2)/L, variance≤mean≤128L. For large L mean≥120L; Chebyshev probability M<110L ≤128/(100L)=O(1/L).

For vertex degree X_v, binomial number of candidate triples binom(L−1,2), mean≤384. Size-biased binomial identity and bound E[2^Bin]≤exp(384) give

    E[X_v 1{X_v>768}]
       ≤384 Pr[Bin(binom(L−1,2)−1,p)≥768]
       ≤384 exp(384) /2^768.

This is a tiny constant <10^-6 (indeed exponential in −384). Expected total high-degree incidence mass ≤10^-6 L. With probability ≥1−10^-6 it is ≤L by Markov. Delete every hyperedge incident to any vertex initially of degree>768; remove at most this incidence mass, leave max degree D=768. Isolated vertices can remain at this stage.

Let g0=floor(ln L/(4 ln α)), take sufficiently large L so g0≥3. Count actual Berge cycles of length ℓ (incidence cycles length2ℓ), ℓ≥2, using distinct clause hyperedges and distinct consecutive root vertices. Upper bound on ordered choices: at most L^ℓ for root sequence, L^ℓ choices for a third root of each edge containing consecutive pair. For actual distinct hyperedges probability all present p^ℓ, independent. Invalid or repeated choices ignored, so even without division by multiplicity expected actual cycle count ≤α^ℓ. This includes length2 (two distinct triples sharing two distinct roots). Hence expected count for 2≤ℓ<g0 ≤Σ_{ℓ<g0} α^ℓ≤L^{1/4}/(α−1). By Markov probability >sqrt(L) is O(L^-1/4). Delete one hyperedge per such original short cycle not already destroyed, removing ≤sqrt L, cannot create any cycles. Thus with positive probability remaining graph has at least110L−L−sqrt L≥100L actual triples, max degree768 and no Berge cycle length<g0. Choose an incidence-connected component whose ratio m/n of actual clauses to roots ≥100 (weighted mean across components). It contains a cycle: incidence forest would satisfy 3m≤n+m−1 in connected case, impossible at this density. Thus n≥g0→∞ and n≤L. Denote actual source Berge girth g≥g0≥ln(n)/(4 ln768)−1, maximum degree768, and 100n≤m≤256n. This gives an infinite connected proper high-source-girth hypergraph sequence, no assumption random deletion preserves whole connectivity.

Sign each of three literal occurrences in every actual clause independently uniformly. For any fixed Boolean root assignment, false clause indicators independent Bernoulli1/8 across m actual distinct clauses. Chernoff at half mean gives Pr[B_source≤m/16]≤exp(−m/64). Union over 2^n assignments bounded by exp[(ln 2−100/64)n]<1. Therefore some fixed signing has every Boolean source word B_source≥m/16 (strictly > threshold actually). This is analytic random existence of signs on an actual sparse bounded-degree highgirth source, not a reduction from NP or an average-case hardness claim. No sample search required.

## 2. Actual signed selector chart and forest stability

For each actual clause r with literal truth readouts L_{r,i}(a) (root bit or complement), use selectors h_{r,1..3}, slacks s_{r,1..3} and true signed exact-one rows

    h_{r,1}+h_{r,2}+h_{r,3}=1,
    h_{r,i}+(1−L_{r,i}(a))+s_{r,i}=1, i=1..3.

Boolean equivalence to source satisfaction. Exact affine integer chart independent all a roots and per-clause h1,h2 with h3=1−h1−h2 and s_i=L_i−h_i.

The separately frozen

B2-image-Petrank-source-actual-OR3-selector-private-two-space-touched-incidence-forest-full-Boolean-integer-menu-hull-normal-flat-stability-proof-20261228.md

proves every whole normal flat of rank k<g is stable on this exact fixed bank, because each touched clause supplies ≥1 independent private selector normal-space direction (spaces disjoint), so ≤k touched clauses and no incidence cycle. Full actual Boolean forest menu generates entire local parameter lattice by root toggles with other selected true literals and selector-unit toggles with all three literals true; their projection into any tested actual readout basis generates the full actual old projected integer lattice, even if nonprimitive. Untouched parameters freely extend as integers; no assumption their readouts Boolean. This applies to arbitrary signed clauses, not 2CNF. Source NO by §1 even though nonempty exact integer affine chart. We will preserve this method obstruction in native positive cubic chart.

## 3. Actual positive base with private force and complement gadgets

Denote the n+6m source chart variables collectively w (roots a, selectors h and slacks s). For EACH w introduce distinct positive complement label bar(w) and five private force variables p_w,q_w,c_w,d_w,e_w. Actual positive exact-one rows:
- complement row (w,bar(w),c_w);
- private force rows (p_w,q_w,c_w), (p_w,q_w,d_w), (c_w,d_w,e_w);
- each source selector row (h_1,h_2,h_3);
- each source eligibility row (h_i,F_{r,i},s_i), where F is actual root a_v or bar(a_v) for the false-literal indicator of specified literal.

Every row proper distinct; original roots distinct in clauses, all private labels disjoint. The connected source incidence forces connected base incidence (selector row ties clause's eligibility branches; complement/force gadget touches each actual variable). Base variable count7(n+6m), row count

    m0=4m+4(n+6m)=4n+28m.

Maximum degree D+1=769 and min1: each root a or bar a occurs in at most D source eligibility rows plus its one complement row; selector h occurs at most two source rows and one complement; slack s at most one source row and one complement; private force vars at most3; every w/bar(w) has its complement row. All rows positive, no assumed real constant in raw chart.

**Exact integer affine chart before pins.** Independent coordinates all a_v, all h_{r,1},h_{r,2}, and all private c_w,p_w. Set d_w=c_w, e_w=1−2c_w, q_w=1−c_w−p_w, bar(w)=1−c_w−w, h3=1−h1−h2, s_i=1−F_i−h_i. Here F_i=a_v or 1−c_{a_v}−a_v as specified. These formulas solve all actual base rows both directions, integral for every integer parameter choice. True uniform1/3 real word also valid, no fictitious real pin.

Each pure rank1 normal flat of c_w includes d_w,e_w and imposes c_w=0 on Boolean menu. Any other nonconstant label cannot have proportional normal c_w alone: roots/complements have actual root coordinate; h/s and complements have nonzero private selector-space normal; p/q have own independent gadget coordinate; other c distinct. Thus repeated rank1 force pins give exactly c=d=0,e=1 for every w, with local menu c_w=0 and genuine integer extension (no need global target). Then bar(w)=1−w, q_w=1−p_w, s_i=L_i−h_i. The post-pin aggregate chart is precisely actual signed selector forest bank plus its literal complement copies, independent private p/q complement bits and Boolean constants. A normal flat in this product bank splits by the direct private gadget normal factors; the source part's rank ≤whole rank. Duplicate signed labels don't alter the Boolean semantics. Therefore every base whole flat rank k<g stable after pins by §2.

## 4. Verified actual positive cubic expansion and invariant subchart

Use prior audited pair+singleton cloud construction with fixed K=2. For base variable degree d_i≥1, repeat actual base rows 3K=6 times with distinct singleton occurrence copies; cloud has s_i=6d_i singletons, p_i=4d_i pair nodes of connected simple cubic graph (cycle plus antipodal matching on even≥4 nodes), each graph edge its singleton. Internal rows consist of that singleton with each endpoint node's two pair member labels. Each pair member degree3, singleton two local + one exterior row, all proper distinct actual ID triples; graph connected through actual base rows. Physical square cubic size

    N0=21K m0=42m0 ≤ 42(4+28·256)n=301224 n.

Internal rows18K m0, exterior3K m0. Exact physical real/integer affine chart equals base chart plus independent actual pair splits, equal singleton values on each connected cloud, each pair sum1−aggregate (previous exact verification). No unverified extra compiler.

Actual rank1 singleton force flats give all c_w=0, then e_w constant1 so each actual physical e_w-cloud pair has sum0 and opposite split normals: rank1 Boolean hull pins both pair members0. Let L_* be the resulting affine integer subchart; nonempty because arbitrary integer a,selector h pairs,p_w and remaining local pair splits extend, notwithstanding no Boolean exact target. On L_* aggregate bank stable for ranks k<g by §3; all constant-one split fibers pinned. Previously audited physical pair-cloud normal-flat transfer shows every actual whole physical-coordinate flat of rank k<g stable on L_* (pure aggregate base flat rank≤k and independent extra splits). The invariant subchart lemma then gives that ANY sequence of such rank<g updates on the ORIGINAL raw physical affine chart retains L_*: restricting old tested normals to L_* lowers rank, extends closure, stable projected menu lifts show every L_* readout tuple survives the larger old hull. No assumed preprocessing order.

Thus the fixed-bank whole-normal-flat Boolean integer hull method cannot empty the raw physical chart at ranks k<g, even though no Boolean target; actual full source signings are unsatisfiable. This is Ω(log N0) threshold since n≤N0≤301224 n and g≥ln n/(4 ln768)−1. This statement concerns only the specified rank-bounded fixed material bank; deriving arbitrary extra Boolean labels from outside this bank, other proof systems, branching and any solver not ruled out. A reduction from arbitrary NP would need separate source-hardness proof; random dense bounded-degree fixed-gap existence is not hardness.

## 5. Actual all-word positive base gap

For any Boolean assignment to ALL actual positive base variables, use its actual root a assignment in the source. Let U_base actual bad positive rows (count≠1), split U_source (all 4m selector/eligibility rows) and U_local (disjoint complement+force rows per w).

If bar(a_v) wrong relative to 1−a_v, its own four local rows include a failure: if complement row true and wrong binary sum, c=1 needed (sum0), while all three force equations would imply d=c=1,e=−1, impossible Boolean. If sum2 complement row false directly. Thus number of wrong root complements ≤U_local through disjoint actual private row gadgets.

For a source clause false under a, all its intended false-literal indicator bits are1. If its actual positive F_i labels all1 and ALL three eligibility rows true, then h_i+s_i=0 each, so all h_i=0, contradicting its onehot true row. Consequently every false source clause either has some failed actual source-selector row of its own four, or a wrong complement root used by its false label. A root affects at most D actual clauses. Distinct clauses' four selector rows disjoint. Hence

    B_source ≤ U_source + D U_local ≤ D U_base.

By §1 B_source≥m/16 for all root assignments, so

    U_base≥m/(16D),    U_base/m0 ≥1/(464D),

using m0=4n+28m≤29m. This lower is on every Boolean positive-base word, not just legal words or exact pins. Slacks/selectors/force gadget auxiliaries may be arbitrary Boolean, all charged by actual physical rows. No approximation promised for arbitrary source objective beyond this gap lower.

## 6. Actual all-word native physical gap

Take any Boolean physical word. Let U_int,U_ext be actual failed internal/exterior rows (count≠1), U_phys=U_int+U_ext. Round singleton values of each aggregate cloud to their majority bit to obtain actual base word. A mixed singleton cloud must have at least one failed local internal row, for otherwise connected internal rows force all singletons equal. Distinct clouds' internal row IDs disjoint, so # mixed≤U_int. Each mixed cloud changes at most s_i/2≤3(D+1)=2307 actual singleton bits (K=2), and each singleton participates in exactly one exterior row. Thus after this rounding, total failed exterior rows=6 times rounded base U_base, and

    6 U_base ≤ U_ext + C U_int, C=2307.

Consequently U_phys/N0≥ U_base/(7 C m0) ≥ 1/(3248 D C), where D=768, i.e.

    beta_OR3 = 1/5754728448 >0.

For a legal word W≤N0/3, actual integer row count histogram gives parity defect D_phys≥(1/2)U_phys (in fact ≥2U_phys/3), so fixed legal gap ≥1/11509456896 per material. This is genuine robust all-word integer defect gap without assuming exact-only pins on near words. No high-degree cloud expander needed; bounded base degree yields bounded singleton changes per mixed cloud.

## 7. Scope

Actual positive proper connected cubic native NO growing family, fixed integer/physical legal gap, bounded-degree source OR3 with logarithmic source Berge girth, physical lowgirth (cloud short cycles). Fixed physical bank unbranched normal-flat hull closure at every rank k<g cannot refute. Source sign existence via random finite combinatorics, not NP-hardness, no all-solver lower. This extends previous 2CNF obstruction to true OR3 selector source (arbitrary clauses/eligibility, not a 2SAT private elimination). The later generic typed lift can preserve stable repeated subchart and physical gap at high RAW girth, separate cited proof. No raw execution, no empirical performance inference.
