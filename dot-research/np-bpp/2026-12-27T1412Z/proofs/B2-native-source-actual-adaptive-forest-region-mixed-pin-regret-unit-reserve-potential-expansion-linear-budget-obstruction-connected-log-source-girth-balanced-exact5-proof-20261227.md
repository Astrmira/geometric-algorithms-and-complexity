# Adaptive forest-region regret acquisition: unit-reserve potential and actual expansion force linear certified budget

2026-12-27, NAV. Substantial strengthening of the independently audited initial NAE-forest minimax-regret obstruction (B2-native-source-actual-common-minimum-pin-shared-context-minimax-regret-LP-adaptive-budget-high-source-girth-NAE-forest-linear-obstruction-proof-20261227.md). This proof handles arbitrarily many earlier adaptive pins, shared-context mixtures of overlapping candidate blocks inside genuine local forests, and even grants all unit propagation steps FREE. A new true physical collision-minus-unit-reserve potential forces linear certified regret budget before assigning a linear-size expanding set. It is not a lower bound on actual achieved error, on arbitrary algorithms, or on early exact termination. A genuine connected logarithmic SOURCE-girth balanced exact-five expanding YES family makes the structural condition nonvacuous (explicit allzero solution, not a hard distribution). No native lift/source-girth conflation.

## 1. Actual scope and potential

Take the ORIGINAL balanced exact-five source with n actual variables, m=5n/3 actual proper signed OR3 rows, unit row weights, and for each variable two occurrences of one polarity and three of the other. Let a partial assignment fix the genuine set S of variables to actual bits. Let N(S) be the original physical row IDs containing at least one variable of S. For each actual row r write a_r=|r intersect S|. Define the actual incidence collision count

    K(S)=sum_r (a_r-1)_+ = 5|S|-|N(S)|.

Let H be the number of currently UNSATISFIED residual UNIT rows: original rows with exactly two already assigned literals, both false, and exactly one unassigned variable remaining. (A previously satisfied row is never an active unit; a fully false row has no unassigned variable and is not counted in H.) Define

    Phi = K(S)-H.

It is a real integer potential depending on the actual fixed bits through H. Initially S empty, H=0, Phi=0. It may be negative, which is harmless. Always Phi<=K(S). This reserve of already-created units is needed to charge subsequent propagation even when earlier randomized pins have produced such units.

The contemplated adaptive process performs two kinds of steps:
- Any unit propagation step chooses a currently active residual unit row and fixes its last remaining variable to satisfy that row. We charge these steps ZERO regret budget in this structural lower bound, even if opposing units exist or even if the true nonzero residual OPT might increase. This is a deliberately generous method allowance, NOT a claim that unit propagation preserves arbitrary near-optimum value. On an exact satisfiable residual a true unit is of course necessary.
- Between such steps, after exhausting active units so H=0, choose one genuine region U of currently unassigned actual variables whose full ORIGINAL touched-row incidence graph (including all the original exterior variable nodes incident to those rows) is a forest. Use the previously audited shared-context minimax pin LP on any bank of nonempty blocks B subset U and their genuine inside states s; one sampled B,s is irreversibly fixed. For each original actual row touching B include all its real cost with earlier pins substituted. The LP uses actual local regret R_(B,s)(y)=C_B(s;y_out)-m_B(y_out), q_(B,s)>=0, sum q|B|=1, and verified sum q R(y)<=r for every current real exterior/surrounding context y on U and its unpinned exterior. Normalize p=q/sum q and sample. Thus per-stage certified rate is r and budget charge is r times the ACTUAL newly pinned mass |B|. All rates are measured rational inequalities; no target supplied. Other blocks or solvers not satisfying these hypothesis are outside this theorem.

Even after failed/approximate pins, a fully false old row not touching any unpinned variable is irrelevant to future local cost changes. We allow such rows rather than assuming the residual remains satisfiable. Global units can be exhausted or an algorithm can stop; the lower bound below applies only if the contemplated sequence actually reaches the stated expansion threshold.

## 2. Each free actual unit pin increases Phi by at least two

Take one active unit row before a single-variable pin. Its two earlier assigned variables have false literals, its last variable now pinned to satisfy it. For this actual row K contribution increases from1 to2, and H contribution decreases from1 to0. Thus its Phi contribution increases by2.

For any other original row touching the newly assigned variable:
- If it was already satisfied, it remains satisfied and H never changes, K cannot decrease.
- If it was also a unit, after the pin it is no longer a unit (whether the pinned literal satisfies it or contradicts it); K increases1 and H decreases1, hence Phi increases2.
- If it was active with exactly one earlier assigned false literal (residual arity2), K increases1. It creates a new unit only if the newly assigned literal is false; H increases at most1. Thus Phi change >=0.
- If no earlier assigned variables, K increment zero and residual size becomes2, so H remains0.
Rows not touching the new variable have no change. Thus

    Delta Phi >=2                                                     (1)

for each such single real unit update, regardless of incompatible units or already accumulated failures. This is an exact rowwise incidence argument, so giving units away free is legitimate for the potential lower bound.

## 3. One common true residual forest law at every mixed nonunit stage

Consider any current pin history at a nonunit game stage, with H=0. Fix its selected true region U. Ignore previously satisfied rows and the already fully assigned rows. All remaining active rows touching U have two or three currently unassigned variables: arity1 forbidden by H=0; arity0 cannot touch U. The full incidence of these active residual rows on their unassigned variable IDs is a subgraph of the verified original touched forest, and therefore is itself a forest.

Build ONE genuine distribution y over all unassigned variables in U and its exterior (extra variables appearing only in ignored rows can be arbitrary or uniform). At each active residual arity2 row use uniform literal patterns 01,10; on arity3 use uniform six nonconstant literal patterns. These are actual satisfying patterns, each underlying real bit marginal1/2 under its actual sign. Glue over each forest component: root at a variable of uniform bit and successively sample the other row variables conditional on the parent bit. The nonconstant row law has uniform actual-variable marginals, so the resulting full row law is exactly the prescribed one. Acyclicity ensures no conflict from already assigned distinct children, and separate forest components sampled independently. This constructs an actual true law, NOT fictitious independent row copies. It satisfies every active row touching U in the earlier pinned context; already satisfied rows stay satisfied. No assertion about global source feasibility, only this local genuine law for the current history.

For ANY candidate block B subset U and proposed inside word s, its true local minimum m_B at y's exterior context is zero, since y itself satisfies every original touched row of B in that context. Thus R_(B,s)(y)=C_B(s;y_out), the actual cost of newly pinning these B bits amidst y's other actual variables. The same law y works for all candidates B,s in this stage's game; it depends only on the previously observed pin history.

## 4. Refined row counting gives adaptive mixed pin potential lower

For a fixed proposed B,s in this game stage, b=|B|, define:
- A(B) = number of actual B incidences in rows that were ALREADY satisfied by an earlier assigned true literal before this step.
- I(B) = sum over ACTIVE rows touching B of (d_r-1), where d_r=|r intersect B|>=1.
- u0(B,s) = number of active rows with ZERO earlier assigned variables (original arity3), d_r=2, and both proposed inside literals false. Exactly these rows of this type newly become active residual units.

Every original variable in B has at least two FALSE original literal occurrences under ANY proposed pinned value, by original sign counts3/2. The number of false inside incidences contributed by the active rows before the step is therefore at least 2b-A(B), subtracting all already-satisfied incidences as a safe upper on their false contribution. Let J be actual active touched rows all of whose d_r inside B literals are false under proposed s. Each active row not in J has at most d_r-1 false inside occurrences; each in J adds exactly one more. Consequently

    |J| >= 2b-A(B)-I(B).

Under the single actual residual forest law y of §3, any row in J becomes physically false after the pin with probability at least1/6: residual arity3 with one inside bit uses the uniform six patterns and both other false with probability1/6; residual arity3 with two inside bits has the last bit false with probability1/2; all inside means certainty. Residual arity2 with one inside bit has outside false probability1/2 by the uniform 01,10 law, and both inside means certainty. In particular each of the u0 rows is in J and has probability1/2, improving its lower contribution over1/6 by 2/6. Irrespective of correlations between rows,

    6 E_y R_(B,s)(y) >= |J|+2u0
                      >= 2b-A(B)-I(B)+u0.                          (2)

(The weaker one-extra term suffices.) This is where creation of a unit with two same-block false assignments pays an extra reserve, rather than erroneously counting each future forced pin as a new independent costless gain.

Now compute true Phi change for this SAME proposed physical pin. H was zero before the stage. For each row touching B let a be number of earlier assigned variables, d=d_r newly assigned.
- Previously satisfied rows never become active units, and have a>=1. K increases d, precisely their contribution to A(B).
- Active rows with a=0: K increases d-1, their I contribution. They create one active residual unit iff d=2 and both inside literals false, exactly the u0 counted rows. Hence their Delta Phi = (d-1)-1[creates such unit].
- Active rows with a=1 (the earlier literal false): K increases d, while their I contribution is d-1. They can create at most one unit (d=1 with newly assigned false), which is paid by the extra one; hence their Delta Phi >=d-1.
- There are no active touching rows with a>=2 before the stage because H=0; a=2 with one unassigned would be a unit, a=3 cannot touch B.

All untouched rows retain K/H. Therefore

    Delta Phi >= A(B)+I(B)-u0.

Combined with (2),

    Delta Phi >= 2|B|-6 E_y R_(B,s)(y).                              (3)

This is a deterministic inequality for the physical pin action (B,s) and its actual Phi change, with proof-only expectation over a genuine law y on its context. It does not rely on any future target or any random choice of global instance.

Now average (3) over the actual algorithm's sampled block/state mixture p=q/sum q of this stage. Conditional on the current observed history, verified LP inequalities hold for every true supplied context y. Because the SAME law of §3 satisfies those context definitions for every candidate action, averaging over y yields

    E_p E_y R_(B,s)(y) <= r E_p |B|.

Consequently the actual conditional expected potential change satisfies

    E[Delta Phi | history] >= 2 E[|B| | history]
                              -6 r E[|B| | history].                (4)

It holds for arbitrary adaptive block mixture selection and for arbitrary earlier pins, provided the stated genuine local forests, exhaustive inter-stage units, and actual weighted-cost LP hypotheses hold. Original balanced degree counts are retained physically even when many rows already satisfied; they are used in (2) before the explicit A(B) subtraction. Unit steps separately satisfy (1) with zero charged budget.

## 5. Linear expansion threshold forces linear expected certified regret budget

Fix a threshold T and an upper bound k_max on number of variables pinned in any one nonunit step. Suppose the original physical source has measured neighbor expansion

    |N(S)| >= (3+epsilon)|S|

for EVERY S with T<=|S|<=T+k_max-1 (or up to T+k_max, harmless). Here epsilon>0. No such universal expansion assumed. Consider the first time tau that the adaptive process has assigned at least T actual variables. For this bound require it reaches this threshold on the considered full run (in particular almost surely for randomized success guarantee); if algorithm may abort earlier, that is not a completed trajectory covered by this bound. Since every step adds at least one previously unfixed variable, number of steps <=n. The first crossing has size in the stated interval. One may allow arbitrary later work; only the prefix matters.

Sum (1) and the conditional inequality (4) for the actual steps up to tau. This is legitimate finite adaptive stopping: whether the next stage is executed is determined by earlier observed pins; pad the stopped process with zero changes through n steps if desired, and take iterated conditional expectations. Let B_t be actual nonunit pinned sets, r_t their verified regret rates. All unit pins have charge zero. Initially Phi=0, S empty, so

    E Phi_tau >= 2 E |S_tau| -6 E[sum_nonunit t<=tau r_t |B_t|].

At stopping, H>=0 and measured expansion gives

    Phi_tau <= K(S_tau)=5|S_tau|-|N(S_tau)|
              <=(2-epsilon)|S_tau|.

Comparing,

    E[sum_nonunit t<=tau r_t |B_t|]
            >= (epsilon/6) E |S_tau| >= epsilon T/6.                (5)

This is the ACTUAL CERTIFIED WORST-CONTEXT REGRET BUDGET from the pin-game method, not the realized failure cost of its sampled word or a lower bound on any approximate solving algorithm. In particular if T is linear in n and epsilon fixed positive, the scheme cannot certify arbitrarily small total error budget by these forest-region irreversible pins, even with arbitrary earlier pins, shared-context alternative overlapping block choices, and free unit propagation. It is allowed that a particular sampled branch attains zero actual defect while its adversarial budget is large. Early termination on an already exact word, an abort before T, solving remaining bits by another mechanism, larger nonforest regions, and non-pin global manipulations are outside (5). No native-girth claim.

If a success probability rather than almost-sure threshold crossing is prescribed, one must account for abort outcomes in the expectation. There is no conditioning of the LP inequalities on future success in this proof; they hold only on actual prior histories. For example, stopping either at tau or an abort before T, general degree count |N(S)|>=5|S|/3 gives 2|S|-Phi>=-(4/3)|S| on abort, so the weaker lower 6 E budget >= epsilon T P(hit)-(4/3)T P(abort) follows. No positive bound claimed unless its right side positive.

## 6. Genuine connected logarithmic-source-girth expanding balanced exact-five YES family

We give an elementary existence/repair proof to make measured expansion nonvacuous in the genuine source class, not a complexity-hard family. Take n divisible by three, m=5n/3. Initially create a uniform random matching of the 5n named variable slots (five per variable) to the 5n named row slots (three per row). This is a (5,3)-biregular bipartite incidence multigraph. Properness/linearity temporarily not guaranteed.

Fix c=7/2. For s=|S| and t=floor(c s) with cs<=m, the event any size-s variable set has at most t row neighbors is bounded by choosing S and a superset of its row neighbors of size t. The 5s specified variable slots have uniform distinct row-slot images, so probability all in the 3t slots of that row set is

    (3t)_(5s)/(5n)_(5s) <= (3t/(5n))^(5s),

with zero if insufficient slots. Therefore the union bound is at most

    C(n,s) C(m,t) (3t/(5n))^(5s)
       <= [C0 (s/n)^(4-c)]^s
       = [C0 (s/n)^(1/2)]^s.

Here use binomial estimate (e N/k)^k. The row binomial factor <=(e m/(cs))^(cs) since the function (e m/x)^x is increasing for 0<x<=m; the probability factor also increasing with t. A permissible absolute constant is C0=exp(1+c ln(5e/(3c))+5 ln(3c/5)). Choose fixed rational alpha>0 very small so 2c alpha <5/3 and C0 sqrt(2 alpha) <=1/4. Then summing over every integer s in [ceil(alpha n),floor(2 alpha n)] gives o(1). With high probability initially all these size sets have |N(S)|>c |S|.

Short-cycle count including parallel-edge length-two cycles: for length 2l with l>=2, count at most n^l m^l ordered distinct variable/row vertex sequences, at most 15^{2l} choices of labeled stubs for the 2l specified matching edges, each valid prescribed pairing probability 1/(5n)_(2l). For l=1 use the same upper bound counting two distinct stub incidences between one variable and one row. Thus for 2l<=5n/2 expectation <=60^l (n^l(5n/3)^l*(15/(2.5n))^(2l)). Take g=floor(log2(n)/1000). Expected total simple incidence cycles of length<2g, allowing multiedge 2-cycles, is <=g 60^g=o(n^{1/4}); by Markov with high probability there are at most n^{1/4}. Intersect this event with the expansion event, no independence assumed.

Repair each short cycle by a standard actual bipartite 2-switch: choose an edge e=(v,r) on it, select another actual edge e'=(v',r') whose both endpoints have old graph distance >=2g from both endpoints of e, and which lies on NO current short cycle. Such donor exists: max degree five, two radius 2g balls contain O(4^{2g}) vertices and incident edges, and at most O(g n^{1/4}) incidences lie on short cycles as long as count doesn't increase. Both o(n); there are 5n physical edges. Remove e,e' and add (v,r'),(v',r), preserving all degrees. Distances ensure no parallel new incidence. No new short simple cycle:
- one new edge would have an old path between the far endpoint sets;
- both new edges would split into old paths through opposite far sets, or two within-set alternate paths. In the latter case the donor's alternate old path together with e' would form an old cycle, hence its length >=2g-1 because e' not on a short cycle.
Either case impossible for a new short cycle. This also excludes length-two new parallel cycles. Chosen short cycle destroyed, so <=n^{1/4} switches. Now incidence girth>=2g and for large n proper simple linear source rows.

For connectivity, each component has min degree>=3, contains some cycle, and therefore at least2g vertices. There are O(n/g) components. Select one NONBRIDGE edge lying on some cycle in each of two distinct components (do NOT assume every edge of a (5,3)-biregular graph is nonbridge). Swap endpoints across those components. Removing each chosen cycle edge keeps its component connected, adding the cross pair merges them; no short cycle arises since any new cycle uses both cross edges and each old alternate path has length>=2g-1. No parallel edge across formerly disjoint components. Repeat O(n/g) times to obtain connected graph preserving girth. Across all repairs at most O(n^{1/4}+n/g)=o(n) originally named row vertices change their incidence sets. For every S, its final row neighborhood loses at most the number of changed row IDs relative initial, because every unchanged row has the same actual incident variables. Uniformly for all |S| in [ceil(alpha n),floor(2 alpha n)], for sufficiently large n the loss <=|S|/4, giving final |N(S)| >=(13/4)|S|=(3+1/4)|S|.

Only now assign actual signs. On any such proper (5,3) graph choose exactly TWO positive incidences at each actual variable, with AT MOST TWO positives in each row. This is an integral capacitated bipartite flow: source->variables cap2, incidence edges cap1, rows->sink cap2. For any variable subset S, total available row capacity sum_r min(2,d_S(r)) >= (2/3)sum_r d_S(r)=(10/3)|S| >=2|S|, since every row degree3 and every variable degree5. This is the exact min-cut condition (with fixed variable side, each row minimizes cut by choosing incidence capacity or sink2), so total flow2n exists and integral choices obtained. Mark selected actual incidences positive, others negative. Every variable now exact 2+/3-, every row has at least one negative literal. The allzero word is a true satisfying word directly verifiable on all original physical rows. No sign or target requirement was imposed during expansion or short-cycle repair; signing alters no incidence structure.

Hence for sufficiently large n divisible3 there exists a genuine connected proper linear balanced exact-five YES source with Berge girth >=g=floor(log2 n/1000) and measured expansion epsilon=1/4 throughout the interval [ceil(alpha n),floor(2 alpha n)]. If local game regions U are connected and |U|+1<g, their full original touched incidence graph is a tree by the preceding NAE-forest theorem (the path joining two touched rows would form a short cycle with a repeated exterior variable). Other verified original forest regions also allowed. Taking T=ceil(alpha n) and k_max=o(n) so the crossing stays in this interval, (5) yields expected charged regret budget at least T/24=Omega(n), despite all unit pins free. The allzero majority solution of this explicit signed family is obvious; these are REAL method-certificate obstructions only, not hard instances, not actual achievable-error lower bounds, and not a claim every high-girth balanced source has this expansion.

## 7. Simpler accompanying singleton frontier witness bound (independent of randomization)

On any proper LINEAR balanced exact5 source, with arbitrary earlier actual pins, suppose a singleton bit b is a common minimum state for EVERY remaining exterior context. If it satisfies any active residual unit, it admits a unit witness with two earlier false variables. Otherwise no supporting unit. In each actual row containing this variable, the remaining variables other than it are disjoint from those in every different incident row by original linearity (no two rows share this variable and another). Deactivate every supporting optional active row by making at least one remaining exterior literal true, and activate every opposing active row by making all its remaining exterior literals false, independently. Since no supporting unit, if any opposing active row exists, switching the bit strictly lowers local cost in this context, contradiction. Thus all original rows of the opposite polarity are already satisfied by earlier assigned true bits. There are at least TWO such original rows, whose earlier satisfying variables are distinct by linearity. This gives a pure-literal-style witness for every common-min singleton pin.

Consider a general singleton assignment trajectory labeling as seeds every step not using an actual unit witness or this pure/common-min witness. Let q be the number of seeds so far, S all assigned variables. Build an actual witness incidence subgraph incrementally on assigned variable vertices:
- a seed adds its variable vertex alone, Delta(E−V)=-1;
- a unit adds its variable and row node with the three true original incidence edges to it and the two earlier assigned variables. That row is new to witness graph: it cannot have been an earlier unit witness (last variable already assigned) or pure witness (it would already have a fixed true literal). Thus Delta(E−V)=+1;
- a pure/common-min step uses two distinct already-satisfied original rows with distinct earlier true witnesses. Add its new variable, and for each of those rows add its incidence edge to the new variable; if the row wasn't already represented also add its row vertex and edge to its earlier true witness. Previously represented row needs no extra row vertex. Both edges to the new variable are real distinct edges, so Delta(E−V)>=+1.

Thus witness E−V>=|S|−2q. Complete it to the full incidence subgraph on S and its original touched rows with incidences only to S. Each added row has at least one such incidence, hence its addition never decreases E−V; missing edges also don't decrease. Full E−V=4|S|−|N(S)|. Therefore

    |N(S)| <=3|S|+2q.

If source Berge girth g and less than g variables assigned, the witness graph acyclic, so with q seeds the closure remains at most 2q−1 before it can reach g. In particular from fewer than g/2 seeds it cannot cascade past 2q−1 by these unit/pure/common-min singleton steps alone. For the stronger measured expansion at a size-T crossing, q>=epsilon T/2. Since a singleton with NO universal common minimum has two actual contexts strictly preferring opposite bits, with unit integer costs each gap>=1, every random pin law has worst expected regret>=1/2 (max(p,1-p)). Thus a singleton-only certified budget also incurs linear rate through such expansion. This is a simpler independent witness proof; the potential in §§1–5 is stronger in that it handles arbitrary mixed block pin choices within the verified forest bank. Neither proof claims actual loss lower or rules out exact termination by another method before the threshold.

Conclusion: the new adaptive potential rigorously identifies a real bottleneck of worst-context irreversible forest-region pinning even AFTER earlier pins and FREE unit propagation. The constructive local method remains useful on measured favorable inputs; this obstruction motivates moving to global structural solver/closure methods outside the restricted game if a general guarantee is sought. No universal optimization impossibility, gap reduction failure, or NP separation asserted.
