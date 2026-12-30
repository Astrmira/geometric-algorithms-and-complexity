# Global quadratic signed hybrid game via actual conditional matching/provider pair moments; universal NAE point and prefix barrier

2026-12-27, NAV. Constructive acquisition beyond local shared-context pin regions: every actual irreversible hybrid action has a quadratic loss-change polynomial on original exact targets. A single LP dual over a global actual pair-moment outer chart can optimize a mixture across ALL candidate small blocks, with real conditional provider/matching flows at every anchor. The same chart has a strong genuine high-SOURCE-girth universal feasible NAE pair point, exposing a measured lower on initial rates and adaptive signed PREFIX budget. A strict actual balanced exact-five high-source-girth control shows the conditional flow chart is nonetheless stronger than base phase marginals and true local row laws. No universal small-rate claim or NP inclusion. Prior C3 shared-pair gated LP used local SA/triangle/path constraints, not these matching-conditioned flows or this signed quadratic action game; overlap check distinct.

## 1. Actual hybrid action algebra is quadratic (target-only equality)

Use the independently audited signed ORIGINAL-target interpolation game. Original proper OR3 source with real nonnegative rational row weights, unknown fixed exact target y proof-only, preferably canonical exact class supporting a true full-variable matching (existence preserved by C7 mincost canonicalization as in separately frozen H_M chart). Current actual physical pinned set P and pinned bit values p. The target chart describes ORIGINAL target bits, not the possibly wrong earlier physical pins.

For every pin action a=(B,s), nonempty B subset of remaining actual variables, genuine inside assignment s, consider each ORIGINAL actual row r touching B. Compute its false indicator after replacing B by s, with all earlier pins physical constants and all still-unpinned exterior bits from y. This indicator is a product of at most TWO target literal-failure factors, since at least one distinct actual row variable belongs to B. If a pinned literal true, product zero. If all variables now fixed false, product one. A factor for an unpinned literal is either y_v or 1-y_v according to its actual sign. Thus after indicator is an actual multilinear Boolean polynomial of degree <=2.

The BEFORE hybrid row indicator is also degree <=2 if r meets earlier physical pins P, since at least one variable fixed. If r does not meet P, before all its bits are those of the original exact target, so indicator is EXACTLY zero on every true source satisfying word. In that case OMIT this term (not substituting a false identity for arbitrary words; as upper bound on a nonexact target it is safe since the actual subtracted term nonnegative). Distinct proper row variables ensure no repeated material-factor issue.

Let G_a(y) be sum over actual touched rows of after minus these before indicators, multiplied by original row weights. It is a rational multilinear quadratic, constant+linear+pair terms, and for any ORIGINAL exact target y its evaluation is exactly the true physical hybrid objective change from pinning that action. No claim of equality on arbitrary pseudo-moments or nonexact words. Every action's coefficients computed directly from original row IDs/signs, current physical pins and proposed s, no hidden target. At most O(number touched rows) factors/quadratic terms before aggregation. Rows not touched cancel in true objective.

Therefore one may choose a normalized mixture over ANY target-free global bank of candidate blocks and real inside states, not necessarily inside a single region with a small jointly enumerated exterior, provided one can bound the MAX of the aggregate quadratic on a safe outer chart of original exact targets.

## 2. Global pair-moment outer chart with actual conditional phase matching and row providers

Assume proper balanced exact-five source for concreteness of q_v=3; for arbitrary signs use q_v=max(sign occurrence counts). C7 canonicalization ensures if the original formula is satisfiable, there exists an exact word y whose TRUE occurrence graph has matching saturating all variables. Such a matching can be extended to a true provider allocation (one actual true provider per actual row, each variable receives between1 and q_v providers). All constructions below preserve this existence-only target family, not every exact word.

Let p_v represent target true-bit marginal, Y_uv a true-pair-product moment variable for actual distinct unordered IDs (Y_vv=p_v convention). Impose 0<=p<=1 and Frechet pair bounds max(0,p_u+p_v-1)<=Y_uv<=min(p_u,p_v). Define transformed masses for negative literals by complement as usual. These are only an outer chart; do NOT assert any joint probability over original target words.

For each actual row r introduce lambda_(r,sigma)>=0 on its at most seven ACTUAL satisfying bit triples, sum1, with all its true-bit unary and pair-product marginals equal to p,Y. This is a genuine local row-support table, not independent per-incidence bits.

Base matching variables f_(v,r)>=0 only on actual incidences:
    sum_r f_(v,r)=1 for each variable v;
    sum_v f_(v,r)<=1 for each physical row r;
    sum_(r with v positive) f_(v,r)=p_v.
This describes exact H_M linear phase marginals (ordinary unsigned full matching with sign-labeled edge costs; integral matching can be read as a full phase). When coupled to arbitrary moments it remains just a necessary constraint. Base provider variables h_(v,r)>=0:
    sum_v h_(v,r)=1 for each actual row;
    1<=sum_r h_(v,r)<=q_v for each variable;
    f_(v,r)<=h_(v,r)<= p_v if literal positive, otherwise <=1-p_v.
Thus provider allocation must include the matched true occurrences. One may strengthen the last local condition by row-pattern allocations: nonnegative h_(r,sigma,v) only when actual literal v is true at satisfying pattern sigma, sum over v = lambda_(r,sigma), sum over sigma = h_(v,r). This is exact local provider-law consistency, used in the control below.

For every actual anchor u and bit b in {0,1}, let w=p_u if b=1, else 1-p_u. Define scaled mass m^+(v;u,b) of v target bit1 jointly with anchor bit b:
- v!=u,b=1: Y_uv;
- v!=u,b=0: p_v-Y_uv;
- v=u,b=1: p_u; v=u,b=0: 0.
The corresponding mass of bit0 is w-m^+. These are linear expressions in p,Y, nonnegative by pair bounds. They are SCALED masses, no division by w anywhere.

Introduce conditional matching/provider flows F^(u,b)_(v,r), G^(u,b)_(v,r)>=0 on actual incidences and conditional row law Lambda^(u,b)_(r,sigma)>=0:
    sum_b F^(u,b)=f, sum_b G^(u,b)=h, sum_b Lambda^(u,b)=lambda;
    sum_r F_(v,r)=w; sum_v F_(v,r)<=w;
    sum_(r with v positive) F_(v,r)=m^+(v;u,b);
    sum_v G_(v,r)=w; w<=sum_r G_(v,r)<=q_v w;
    F_(v,r)<=G_(v,r)<=m^+ if its literal positive, else <=w-m^+.
At v=u this forces its actual phase in both matching and provider conditional branches automatically. For each actual row, Lambda sums to w and has singleton true-bit scaled marginals m^+(v;u,b) for its three actual variables. If anchor u is in this row, its marginals therefore forbid wrong anchor bit states. The row support remains only original satisfying patterns. Optionally conditional provider state allocations G_(r,sigma,v) sum to Lambda across true literal v, sum to G_(v,r) across patterns, and sum over b to corresponding base state allocation h. We include these stronger linear constraints in the following NAE-point proof as well. We do NOT assert all pairs share consistent triple moments beyond these explicit constraints.

All true canonical exact target words lift to every condition: choose an actual full true-variable matching and extend to a true provider assignment of all rows; p and Y deterministic target bits/products, f/h integral actual selected edges, lambda point mass at actual satisfying row state, provider allocation at its actual provider. For every anchor put entire mass and all same flows/laws in its true branch, zero in the other. All constraints verified. Thus if this chart is proved infeasible, original source has no exact satisfying target by canonicality. Feasible chart is ONLY a necessary fractional outer, not a true target distribution or proof of original feasibility.

This chart also incorporates actual Hall/provider mincut restrictions at these orders: base flow phase marginals obey every linear necessary count inequality obtained by a capacity cut (deleted crossing edge can carry at most the probability its literal is true). Scaled anchor flows give the corresponding single-anchor conditional inequalities, likewise. Additional independently justified original target facts can be added safely, but may invalidate the universal feasible point of §4; no universal feasibility claim after arbitrary new inequalities.

## 3. Actual global mixture LP via ordinary robust dual

Write the explicit bounded rational outer chart X of §2 in matrix form A z<=b, Cz=d (z includes p,Y,f,h, lambda and conditional variables). All variables bounded in [0,1] or obvious scaled bounds. If nonempty, linear extrema attained. For ANY action a of §1 replace y_v by p_v and y_u y_v by Y_uv in its quadratic, obtaining affine functional G_a(z). Every true canonical exact target lift evaluates it to the true hybrid change. Let q_a>=0 select a normalized actual pin mass distribution, sum_a q_a |B_a|=1. Want

    max_(z in X) sum_a q_a G_a(z) <= r.

This is one ordinary rational LP in (q,r) and dual multipliers: if sum q G_a(z)=c(q)^T z+c0(q), require nonnegative dual lambda for A z<=b and free mu for Cz=d with

    A^T lambda + C^T mu = c(q),
    b^T lambda + d^T mu + c0(q) <= r.

Both right sides linear in q. Strong ordinary LP duality gives exact equivalence to the measured robust upper bound on this nonempty chart. A rational certificate is checked; if chart empty with all exact-target validity conditions verified, source exact NO. No claim the optimum r equals true worst canonical target loss, since the chart is only an outer relaxation.

Normalize action probabilities p_a=q_a/sum q; sample exactly one and irreversibly pin its actual block/state. Then for the fixed original canonical exact target y* (proof only), even after approximate physical pins, its actual lift into the SAME original-target chart remains valid because the physical pins were not imposed as target facts. Conditional expected actual hybrid change is <=r times expected actual newly pinned mass as before. Over fully completed adaptive sequence, signed budget E sum_t r_t |B_t| upper bounds true final source cost on YES. Verify all original rows on output. Recompute G after each physical pin; do not replace target p,Y by the physical pins. All earlier scope/failure-budget/canonicality precautions continue. Negative later compensation allowed; no guarantee of positive improvement or small total budget.

Polynomial size: bounded-occurrence source has O(n) actual incidences/rows, O(n²) p/Y and all single-anchor conditional flows/laws. Their exact rational coefficients small except supplied row weights, and number of variables/constraints polynomial. Candidate bank can be ALL connected actual variable sets size<=k across the entire current source (co-occurrence degree<=10, n*10^{O(k)} enumerated by traversal walks), with every genuine state s for each, total n*2^{O(k)} actions. No ONE common U context enumeration. Coefficients of G computed from O(k) actual row terms per action; bit lengths polynomial in input weights and explicit chart size. Thus acquisition ordinary rational LP polynomial in this explicit global bank, k logarithmic or log² giving poly or strict QP respectively (conditional useful rates). Exact rational sampling per stage as usual. This is new global acquisition compared to a fixed region shared-context game, not assertion all global constraints become exact. One may separately optimize quadratic maxima exactly on H_M when a small actual interaction vertex cover allows pinning its bits then using mincost ordinary matching on the linear remainder; not needed for this outer LP.

## 4. Universal feasible NAE pair point in this global chart on fresh balanced five-occurrence source, Berge girth >=4

This is a substantial limitation of the specified low-order global chart despite its nonlocal flows. Assume ORIGINAL proper balanced exact-five with 2/3 opposite sign counts each variable, and SOURCE Berge girth >=4 (no Berge2 shared-pair or Berge3 triangles of distinct rows). Do NOT infer this source condition from high native compiler girth. We explicitly build a feasible point of the entire §2 chart, even including the optional local provider state allocations. It is not asserted a true globally joint law on source variables.

Set all p_v=1/2. At every row take lambda uniform over its six NONCONSTANT LITERAL triples (001,010,100,011,101,110), transformed to the corresponding actual signed bit words. Then each literal marginal1/2, each two literal both-true and both-false event probability1/6, each opposite-value event probability1/3. For each actual pair sharing a row set Y_uv=1/6 if their row literal signs same, 1/3 if opposite; by linearity at most one such row, so consistent. For non-co-occurring pair Y_uv=1/4. All Frechet bounds valid.

For each actual incidence v,r put f_(v,r)=(1/2)/(number of occurrences of that same sign at v). Thus each sign receives exactly1/2, total at every variable1; every edge<=1/4 so row sum<=3/4. Base provider law choose uniformly among TRUE literals in each row's true pattern under lambda; by literal symmetry every h_(v,r)=1/3, with genuine row-pattern allocation. Row sum1, variable total5/3 in [1,3], f<=h, true-edge bound1/2 holds.

Fix any anchor u and bit b. Branch mass w=1/2. Each variable v!=u that shares a row with u has conditional true-bit scaled mass in {1/6,1/3}, others 1/4; for u itself one bit mass1/2, opposite0. Convert to the conditional mass of any actual literal. Define F_(v,r) in that branch to be its LITERAL-TRUE SCALED MASS divided by v's number of occurrences of that same sign. Then variable sum exactly w, pos mass m^+, branch sum across b equals f. Nonanchor incidence F<=1/6 (largest mass1/3 divided by minimum sign count2). For a row not containing u this gives row sum<=1/2=w. In a row containing u:
- if u's row literal true in branch: its F<=1/4, each other row literal true probability1/3 conditional, scaled true mass1/6 so F<=1/12; total<=5/12<1/2;
- if u's row literal false: its F=0, other literal scaled masses1/3, F<=1/6 each; total<=1/3.
Thus true conditional matching tables valid on every row for every anchor branch.

Need build conditional Lambda and providers G preserving ALL base laws. Key geometric fact: any row r NOT containing u has at MOST ONE variable that shares some row with u. Otherwise two distinct such variables in r yield a Berge3 via their two anchor rows; if same anchor row, r and it share two variables (Berge2). Both forbidden. This is why SOURCE girth >=4 needed here. Three types of actual row context:

(1) Row contains anchor u. Use base six-pattern lambda restricted to its anchor literal bit in the branch, without renormalizing (mass1/2). Correct scaled singleton masses exactly those pair Y. Choose provider uniformly among true literals of each retained pattern. If anchor literal true, branch scaled provider masses: anchor1/3, other two each1/12. If anchor literal false: anchor0, others each1/4. These dominate preceding F bounds (actual sign counts >=2), and each provider assigned only to true literal. The two branch allocations sum to base row-pattern/provider law.

(2) Row not containing u and no u-neighbor. Conditional pattern law just half of base lambda, all literal true scaled masses1/4, provider each1/6, dominates F<=1/8. Sum of branches base.

(3) Row not containing u and exactly one u-neighbor. Call its biased literal a, other two literals b',c'. In one anchor branch a's conditional true probability 2/3 (scaled1/3); in the other 1/3 (scaled1/6). Both other literal scaled masses1/4. For the HIGH branch prescribe the following SCALED row pattern masses in order a,b',c':
       011 : 1/6
       100 : 1/6
       101 : 1/12
       110 : 1/12
       other patterns : 0.
They sum1/2; a true mass1/3, the other two each1/4. LOW branch is literal complement in mass relative to base uniform six: each pattern's low mass =1/6 minus its displayed high mass. This gives a true law mass1/2 with a true mass1/6 and other two still1/4. Both branches satisfy actual row, sum to base lambda. Choose provider uniformly among true literals in each actual pattern. Resulting scaled provider masses:
       high (a,b',c') = (1/4,1/8,1/8);
       low  (a,b',c') = (1/12,5/24,5/24).
Check high: 011 splits mass1/6 between b',c',100 gives a1/6,101/110 split each1/12; totals as shown. Low is base1/3 minus high. Each G dominates F: high a F<=1/6, low a <=1/12, unbiased b'/c' F<=1/8; all provider choices true. Actual signs simply map literal patterns back to bit words and branch b determined by which conditional literal biased high. Pattern allocations sum across b to base by choosing the SAME uniform-true provider rule within each pattern.

In all cases each conditional provider row sum=w and true-literal gating holds since provider choice always among actually true row literals of local law. Variable lower bound sum>=w follows elementwise G>=F and matching variable sum=w. Upper bound <=3w follows by summing actual literal-true masses of its original 2/3 sign occurrences: if bit1 scaled mass m, total true-occurrence mass poscount*m+negcount*(w-m)<=3w; each actual provider mass <=its literal-true mass. Base summations and optional row-pattern conditional allocations consistent by construction. Thus EVERY anchor branch and entire pair chart feasible with this SAME explicit rational point. No target, no numerical sweep, and no globally realizable y distribution claimed. This is stronger than independent local NAE row feasibility; global actual matching and provider capacities at the anchor-conditioned pair order still do not exclude it. Additional nonlocal target facts could exclude it, so limitation scoped to this measured chart and restrictions already implied by it.

## 5. Consequences for global action rates and signed adaptive PREFIX budget

In all numerical lower bounds of this section the ORIGINAL row weights are UNIT, not the arbitrary nonnegative weights allowed in the general constructive LP of §§1–3. If instead every original row weight is at least a positive w_min, the lower bounds scale by w_min; zero-weight rows need not give a positive barrier. Initially no physical pins. For any candidate actual pin block B with true induced incidence on B + its touched rows (only B incidences) a forest, let b=|B| and c number of its components. E.g. any B with |B|<SOURCE Berge girth satisfies this, even if exterior vars repeat. Under any proposed actual constant state s, every pinned B variable has at least2 false original literal occurrences (balanced signs). Let J consist of touched rows all of whose pinned B literals false. Counting false inside occurrences gives

    2b <= sum_r (d_B(r)-1)+|J| = b-c+|J|,
    hence |J|>=b+c,

as in earlier true forest pin lemma, BUT no joint exterior law assumption needed here. Evaluate the action quadratic G_a on the GLOBAL feasible pair point just constructed: before term zero (original local NAE row laws satisfy), and each row in J has after-pin false cost evaluated by its genuine local NAE marginals at least1/6 (one inside bit => two outside false probability1/6; two inside => outside false1/2; all inside =>1). Therefore G_a(z_NAE)>=b/6 for EVERY such action, independently of its location. Averaging robust constraints over any normalized global mix of small forest-inside actions gives r>=1/6. This extends the earlier local shared-context region obstruction to the stated GLOBAL anchored matching/provider pair outer chart, even mixing blocks from unrelated parts of the source with overlapping actual contexts. Additional stronger H not implied by this chart may remove the point. No claim actual error incurred.

For the adaptive SIGNED hybrid game, keep the same feasible original-target pair point; define its current pseudo-hybrid cost

    Cbar(p)=sum_original_rows probability under that row's FIXED uniform NAE local law
                            of actual row failure after replacing all physical pinned bits by p.

This is a finite sum of true local row expectations, not a global probability over words. For no pins Cbar=0. At each actual pin action its change equals EXACTLY G_a(z_NAE), since rows untouched cancel, degree<=2 after, and before if no earlier pin its true row-local NAE cost zero justifies omission; otherwise computed by its correct unary/pair marginals. Thus the robust signed rate bound against this one feasible chart point gives conditional E change Cbar <= r_t E pinned mass. Telescoping over a fully reached prefix yields expected certified SIGNED budget >=E Cbar. This is a lower on measured upper-rate charges, not a positive drift guarantee for actual physical loss.

For an arbitrary current assigned set S (not necessarily forest), let a_r=#assigned original vars of row r and K=5|S|-|N(S)|=sum_r(a_r-1)_+. Under any actual pinned bits, at least 2|S| original pinned literal incidences are false. Among touched rows, those not all-pinned-literals-false supply at most a_r-1 false inside incidences, and the others exactly a_r. Thus number J of rows all of whose pinned literals false satisfies |J|>=2|S|-K=|N(S)|-3|S|. Under fixed NAE marginals each such row contributes at least1/6 to Cbar (if all variables pinned, actual false). Hence whenever measured original source expansion |N(S)|>=(3+epsilon)|S|,

    Cbar(p)>=epsilon |S|/6.

At a genuinely reached linear expansion threshold, the certified expected SIGNED PREFIX charge is therefore linear even with global mixture and after arbitrary earlier pins, for stages using this fixed pair chart. Same finite stopping caveats as before. This is NOT a linear TOTAL signed budget obstruction: later negative certified rates may compensate, and when all bits pinned Cbar becomes the actual U, possibly zero. It also does not constrain another solver's uncharged steps, early exact stop, or charts strengthened enough to exclude the NAE point. It pinpoints the need for either genuine negative compensation across later stages or truly stronger nonlocal target correlations rather than mere local pair/global flow moment additions.

## 6. Strict actual NONLOCAL conditional-flow strength beyond base pair/row marginals, even high source girth

Despite §4 limitation the anchored flow constraints add genuine information. Refine the independently physically verified S/U/V count family of the canonical-chart note. Let sizes S=3m, U=2m, V=4m; split S into S1 size m and S0 size2m. Every variable 2 positive and3 negative. Row types:
- P_S: 2m positive rows, each one S1 and two S0.
- P_T: 4m positive rows, each one U and two V.
- C1: 6m negative rows each one S,one U,one V.
- C2: 3m negative rows each one S0,two V.
Specify actual negative slot degrees: each S1 all3 in C1; half S0 (m) have 1 C1+2 C2 and half 2 C1+1 C2; each U all3 in C1. Half V (2m) have 2 C1+1 C2 and half1 C1+2 C2. Check all counts: S− C1=3m+m+2m=6m, C2=2m+m=3m; V− C1=4m+2m=6m, C2=2m+4m=6m; positive S1+2m, S0+4m, U+4m,V+8m. Total n=9m,m_rows=15m actual perfect five degree/sign counts. In particular every S0 has an actual available C2 incidence, every V an actual available C1 incidence.

Two FULL genuine true targets exist:
    y_bad: all S1,S0,U=1, V=0;
    y_good: S1,U=1, S0,V=0.
Positive P_S row has its S1 true always, P_T has U true, negative cross row has a V complement true. y_bad is not full-variable matching support because all3m S true matching neighbors only2m P_S rows. y_good IS canonical: match each S1 to any one of its own P_S rows (each such row one S1); each S0 to some C2 row (one S per row); each U to one P_T row (one U per row); each V to one C1 row (one V per row). All row choices across types distinct automatically, every required occurrence available. This is an actual true full matching.

Take p,Y and true row lambda from HALF/HALF genuine mixture of these two satisfying original words. It has S1,U true with probability1, S0 half, V0. We show the BASE pair/row + matching/provider chart (without conditional versions) admits this mixture despite y_bad not canonical. Define f:
- S1 positive edges each1/2; S0 positive edges each1/4.
- each S0 additionally weight1/2 on one chosen own C2 negative incidence, distinct rows due one S per C2.
- each U weight1 on its chosen P_T occurrence; each V weight1 on its chosen C1 occurrence; other f zero.
Every variable sum1, positive sums equal p. P_S row sum1 (1/2+1/4+1/4); P_T and C1 at most1, C2 at most1/2. Thus genuine fractional base matching satisfies all required marginals.

Base provider g (with true row-pattern allocation) extending f:
- on P_S row, good target half-mass gives provider S1; bad target half-mass splits provider equally between the two S0. Thus g matches f there.
- P_T rows always provider their U; C1 rows always provider their V.
- C2 row chosen as S0's extra negative f=.5: good target mass.5 provider S0 (true negative in good), bad target mass.5 provider some V (always true negative). Other C2 choose a V at both patterns. All actual row-provider sums1, f<=g, exact truth gating and per-row state allocation. Every variable lower1 via f, upper3 by its true sign-occurrence masses or direct counts. Thus all BASE chart constraints, full true row local laws and pair correlations hold.

Now anchor at ANY u in S0 and branch u=1 (mass w=1/2). Pair marginals of this actual mixture require ALL S variables have scaled target bit1 mass1/2 in this branch (S0 bits perfectly correlated across the two true targets; S1 always1). The conditional actual matching F must therefore match every one of 3m S variables with mass1/2 via its positive P_S incidences. Total required mass3m/2, whereas only 2m P_S actual row capacities w=1/2 each, total m. Impossible. Thus the conditional matching chart excludes this globally genuine SAT mixture even admitted by base matching/provider and row-state/pair marginals. The difference is due to existential canonicality plus nonlocal matching phase correlation, not false local clauses; does not exclude existence of an exact canonical target y_good. This demonstrates actual strict added information at single-anchor order, even though §4 supplies another universal feasible NAE fractional point.

Proper connected logarithmic SOURCE girth construction: random independent typed slot bijections as in previous S/U/V lemma, now with nine linear pools S1+,S0+,S−C1,S−C2,U+,U−,V+,V−C1,V−C2 of sizes 2m,4m,6m,3m,4m,6m,8m,6m,6m. Per-variable stated role slot multiplicities fixed, each row type has precisely its listed typed slots. Initial multigraph random, short cycles length<2g for g=floor(log2 n/1000) have expectation O(g C^g) for absolute C by the same distinct labeled stub counting (min pool 2m=(2/9)n; using probability <=(m)^(-2l), at most n^l(5n/3)^l 15^(2l) choices, C<4e4). This is o(n^1/4). Apply same-pool far donor 2-switch to eliminate all such cycles, preserving every detailed role/type/sign incidence degree and both displayed targets, explicit matching assignment opportunities and Hall deficiency. Every row proper after sufficiently large girth. Connectivity repair: every component contains S0 because any S has P_S positive row with S0, any U/V negative crossing reaches S, and if already S0 immediate. The S0+ subgraph in a component is 2regular (each S0 has2 such slots, each P_S row exactly2), hence contains an actual cycle of S0+ edges. Choose a nonbridge S0+ edge in each of two components and same-pool cross switch; merges without short cycles as previously proved. Thus strict example available at growing SOURCE girth, no raw sweep, easy positive target family not arbitrary hard distribution. The additional constraints really add nonlocal information, but do not remove the universal fractional obstruction in §4.

Conclusion: global quadratic signed target interpolation with actual matching/provider conditional pair flows offers a polynomially represented robust action acquisition LP for polynomial banks. Its pair chart is strict but demonstrably too weak for uniformly small initial rates on balanced high-source-girth inputs, and a certified signed prefix barrier can only be bypassed by stronger target constraints or later compensation. No universal small total budget, source solver or NP inclusion follows.