# Actual bipartite private-row L1 recourse: arbitrary price cut oracle, exact convex closure under unique local boundary labels, coupled true-law transport and degree-one exterior coordination

**Scope.** Extension of our actual bipartite private row-region theorem. Exact local optimization and true-law convexification, plus a deterministic constructive conditional global coordination. No generally small global LP gap, no universally good threshold chart, no fixedgap proof. The actual N40320 paired twin graph stock meets the per-graph unique boundary and one exterior occurrence conditions (checked mechanically), but no new numerical threshold-trial is asserted here. Keep shared physical IDs global.

## 1. Arbitrary signed boundary prices still exact graph cut

Private row graph bipartite U,V with gauge x_u=t_u, x_v=1−t_v, and oriented difference d_e=t_v−t_u. Each actual owned row residual z_e−d_e, absolute cost c_e|z_e−d_e|. Assume a boundary label occurs at most once within THIS graph, so local boundary choices can be chosen independently when optimizing graph priced response. They may be shared with other graphs and exterior rows, not independently set in global solution.

For arbitrary signed rational price lambda_e on a free boundary bit z_e, local binary minimization for fixed difference d∈{−1,0,1} is

```
g_lambda(d) = min(c|d|, c|1−d|+lambda).
a=min(0,c+lambda), b=min(c,lambda).
g(−1)=c+a, g(0)=a, g(1)=b.
```

The combined pair cost on binary t_u,t_v is submodular exactly when 2a≤c+a+b, i.e. a≤c+b. If lambda≤−c, both sides equal c+lambda. If lambda≥−c, a=0 and c+b≥0. Valid for c=0 too. Thus any independent signed boundary price vector yields exact local mincut including free boundary decisions. Fixed exterior pins in the graph are also supported by original fixed-z submodular costs.

Explicit graph representation for a pair table q00,q01,q10,q11: gamma=(q01+q10−q00−q11)/2≥0, write q00+(q10−q00−gamma)t_u+(q01−q00−gamma)t_v+gamma|t_u−t_v|. Sum nonnegative pair cuts and signed linear vertex terms; exact mincut after standard unary constants. Recover each free z by its true local two-way minimum, fixed tie. Exact physical row count/backfill verified. This is a dual pricing oracle on actual independent local copies, not permission to globally disagree on a shared real label.

## 2. Box recourse is exact convex closure, not just binary-value equality

Define true minimal local absolute cost f(z) for binary boundary z. For fractional boundary p∈[0,1]^E let

`F(p)=min_{0≤t≤1} sum_e c_e |p_e−(Dt)_e|.`

This is convex, polyhedral, exact local box optimum. Under distinct boundary IDs WITHIN this graph, F is precisely the convex closure of the true f over the whole boundary cube, i.e.

`F(p)=min{ E[f(Z)] : actual local binary boundary word distribution Z, E Z=p }.`

Proof: For a true local law with actual binary private optimal recourse at each boundary profile, Jensen on joint convex physical L1 gives F(p)≤expected true cost. For reverse inequality take any minimizing t in box. Draw a shared uniform theta∈[0,1], set t'_v=1[t_v≥theta]. For each edge put d=t_v−t_u.

If d≥0, the integer D t' is 1 on a threshold interval I of length d, 0 otherwise. Choose an event S_e of measure p_e with maximum intersection length min(p_e,d) with I (if p_e≤d take appropriate subinterval of I; otherwise take all I plus complement portion of length p_e−d). Set Z_e=1[theta∈S_e]. Then E|Z_e−(Dt')_e|=p_e+d−2min(p_e,d)=|p_e−d|. If d≤0, integer difference is -1 on interval of length -d, 0 otherwise. Choose any event S_e of measure p_e; the cost is always Z_e−(Dt')_e, so expectation p_e−d=|p_e−d|. Map private bits back by actual gauge. No conflict in choosing S_e separately because a boundary label appears once in this local graph. All simultaneously define ONE actual true local word law, not independent claims about arbitrary moments. Their expected cost is F(p) and boundary means exactly p. The actual boundary optimum f is ≤each realized recourse cost, proving reverse inequality.

For rational p,t choose finite endpoint intervals and deterministic complement filling left-to-right. All breakpoints rational, polynomial many endpoints; true joint local law has polynomial-size support, mechanically check every actual row and each boundary marginal. For fixed binary p this reduces to original coarea proof. For repeated label inside the SAME graph the event choices may conflict; general convex closure equality not claimed then.

Dual representation F(p)=max_{|y_e|≤c_e}[y^T p−sum_v (D^T y)_v^+] from prior LP/minimax theorem. Together with arbitrary price cut, exact local convex closure supplies certified separation/optimization and rational true configuration witnesses without enumerating 2^|boundary| masks.

## 3. Global relaxation and exact price agreement criterion

For disjoint private owned-row graphs, each with distinct local boundary IDs, plus original external actual row factors, assign a common scalar p_v for each real exterior material shared across factors. Actual local feasible laws for a graph have convexified cost exactly F_G of the relevant boundary coordinates by §2. External actual ternary row factor has at most8 true local bit patterns; use ordinary true finite menu law with same marginals. Sum the convex costs, impose shared exterior means by real labels. This is precise LP relaxation of full physical L1 minimization over these factors: every actual global word induces integral factor laws; conversely fractional agreement alone need not yield a common actual word. Existence of a feasible global uniform fractional profile is not a fixed-gap claim.

If all exterior marginals integral, their local laws have those deterministic exterior bits, hence independent private recourse can glue and recover global exact objective equal to LP value. More generally if independently acquired price-minimizing factor words agree on every true shared exterior label and are verified primal/dual optimum of price decomposition, they give exact global optimum: signed prices sum zero per true label, and each factor word realizes its local penalized optimum, so summing lower inequalities valid for every global word yields matching lower bound. No claim this agreement always occurs. This gives actual mechanical certificate and clear failure mode, not a mere fractional solution. For general branch-and-bound, partial pins on external labels restrict their p_v to0/1; LP lower on any actual completion remains valid, and local price cut supports exact separation. No generic small search.

## 4. Degree-one external incidence: exact boundary acquisition conditional on private word

Now further assume a collected physical boundary set Z such that each actual label in Z occurs in exactly ONE unowned physical row. It can occur many times in owned rows; those rows each have exactly one boundary label. Distinct Z labels do not appear in two external rows. Other unowned labels can be fixed to any actual assignment (or chosen by an independently shared threshold with globally consistent IDs).

For ANY actual private word across all owned graphs, holding that word and all non-Z exterior bits fixed, the optimal joint boundary assignment on ALL Z for the full physical L1 objective is trivial independent row menus, not a greedy coordinate approximation. Every owned row cost depends on just one z, so charge all its physical rows to that label. Each unowned physical row r contains at most three distinct Z labels; for each of its ≤8 patterns compute its actual external row L1 plus ALL owned row costs whose boundary label is one of those in r. Choose exact minimum. Such row groups partition Z and all owned row costs once, no shared choice conflict. Unowned rows with no Z contribute constants. Backfill actual full word. This simultaneously changes every exterior Z and may coordinate paired graph phases, unlike merely reoptimizing private bits with Z fixed. No global optimum claim since private word fixed.

In particular start from fractional private values t (mechanical LP or other supplied chart), choose a common threshold theta for all private vertices in all graphs. Between their sorted coordinate breakpoints all private actual words constant; for each interval use the independent exact boundary menus just described with fixed non-Z word. Choose best of ≤number of private bits+1 actual full words (or include deterministic legal trim and compare actual D). This is an explicit polynomial rounding family with true row checks, no hidden target. It can change private and shared exterior together; no guarantee any threshold gives small error.

## 5. Shared-threshold transport to prescribed true exterior row laws

Stronger measured comparison for this same degree-one exterior condition. Fix non-Z external bits to a true word. Suppose for each external row r a prescribed actual pattern law mu_r on its Z labels (≤8 states) with intended means and true row cost. Fix rational private t, shared uniform theta. Its common threshold cells j with rational lengths w_j>0 give deterministic actual private words. For each external row independently, transportation variables X_{j,a}≥0 with sum_a X_{j,a}=w_j and sum_j X_{j,a}=mu_r(a). Cost C_{j,a} is actual owned physical L1 for all boundary labels of r under pattern a and threshold cell j, plus actual external row cost. Exact rational transportation min gives optimal coupling of actual prescribed true row law to this fixed common private threshold distribution. All factors use the SAME theta cell, then choose each row's actual boundary pattern independently conditional on cell using X/w_j. Since each Z appears in exactly one external row and local private words shared, the resulting single actual full word law is consistent, each row's prescribed pattern law exact, actual total expected cost sum measured transportation optima plus constant unowned rows.

This is a constructive true-law upper certificate. Conditional expectation can choose a best cell and minimizing allowed pattern per row without increasing mean. It does NOT claim marginal LP optimum is attained: excess relative to locally independent ideal convex costs can be positive due shared boundary coordination. If desired exact local alignment excess can be computed: for a positive-difference edge I (threshold interval length d), a shared event S of measure p incurs excess 2c[min(p,d)−|S∩I|] over its individual ideal, and negative-difference edges incur no such excess. The transport LP chooses shared groups coherently and charges true absolute row costs, including repetitions. No fake independent row contexts.

For actual N40320, 48 paired regions verified each Z label occurs once in each of its two 48-vertex graphs, and one unowned exterior row, so §4 and §5 genuinely mechanically applicable. The fixed B4 h2 word mincut postprocess earlier stalled (all owned rows already exact); this extension is distinct and could change shared exterior Z together with private threshold phases, but no new numerical test here. The later independent paid giant chart D96 witness is separate. No universal small excess or favorable actual threshold proven, and no fixedgap lower.
