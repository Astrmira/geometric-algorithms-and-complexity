# Actual high-girth direct linear proof ensembles: weighted mandatory-subtree lower, min-plus ball DP, and optimized physical row-price congestion certificate

NAV/Graph, 2026-12-27. Extends Graph's independently audited unweighted exponential low-boundary Moore support bound (exact stem graph-audit-native-actual-highgirth-exponential-low-boundary-witness-Moore-growth-cyclomatic-cycle-packing-torsion-density-proof-20261227.md) and NAV's modular proof-ensemble congestion dual. New piece is weighted physical support lower oracle and exact row-price LP, without solving full minimum support proof. Scope DIRECT original-linear row-combination witnesses over real, fields or composite moduli with actual unit incidence coefficients. No lower on nonlinear proof unions, arbitrary solver complexity, or universal fixed gap.

## 1. Actual cancellation and tree geometry

Let actual physical inventory have proper row degree3, material degree≤3, incidence graph girth≥2g (Berge girth g). Physical row coefficients on actual incident materials are1 (or units in the ring). For one genuine direct original-linear proof, choose support of nonzero coefficients of original actual rows. Ring can be R/Q, any field, or Z/m with m≥2. Let S be actual material coordinates with nonzero target coefficient of combination, the boundary.

Any selected physical row touching nonboundary material must be accompanied by at least one other selected row at that material: one nonzero coefficient times a unit cannot cancel alone to zero, also over composite modulus with zero divisors. At any v∈S some incident row selected necessary, since its target coefficient nonzero. If no continuation is possible, that root/branch choice is impossible.

Original actual incidence ball of edge radius R0<g around any material or row vertex is a tree. Otherwise non-tree edge plus two BFS root paths yields a cycle of length≤2R0+1≤2g−1, contradicting actual physical girth. This applies to whole actual inventory, not just selected support, so all candidate recursive branches within the ball are collision-free in actual row IDs. A material in boundary S may be treated as a stopping child for a lower bound even if actual proof contains more rows there. Owner row prices y_r≥0, so dropping extra selected rows cannot increase price.

## 2. Boundary-rooted weighted mandatory subtree DP

Fix actual v∈S and row-depth L≤floor(g/2), L≥1. Root material has distance0, first row level1 distance1, deepest row distance2L−1≤g−1. For candidate actual row r with parent material u, and ell remaining row levels including r, define min-plus cost on its nonbacktracking descendants in actual rooted ball (state tied to this ball/depth). At leaf ell=1 set F=y_r. For ell≥2:

    F_ell(r,u) = y_r + Σ_{v'∈row(r) minus {u}, v' notin S}
                          min_{r' incident v', r'≠r} F_{ell−1}(r',v').

Boundary child stops with zero additional cost. Nonboundary child with no feasible continuation makes this row-state impossible (+infinity). Exclude structurally impossible branches from finite minima. Root cost L_{v,S}(y)=min_{r incident v} F_L(r,v).

If an actual proof has target support S, at least one selected first row incident v. Each selected required row touching a nonboundary child has some other selected row there; follow one. Recurse to depth L. Distinct child branches have disjoint actual row vertices because ball is tree. This extracts a genuine subset of proof support; its cost is at least DP minimum because each actual continuation allowed and proof may have additional dropped rows. Thus EVERY proof with this boundary has weighted cost≥L_{v,S}(y). Min-plus on one actual ball polynomial (≤actual inventory size). If no finite mandatory tree, no direct proof of this family can exist; not general exact satisfiability.

For SINGLE boundary material S={v}, all nonparent child materials within true ball are nonboundary (cannot revisit v), each required row has two further row branches except last level. Feasible mandatory tree therefore exactly 2^L−1 actual row vertices. Uniform y=1/N_rows gives L_{v,{v}}=(2^L−1)/N_rows. In particular direct pin proofs require exponentially many owner rows; boundary-rooted version of Graph's Moore method. For multiple boundary coordinates stopping at their actual occurrences may reduce tree size, as it must (an original row can be one-row proof).

For multiple actual boundary roots whose whole radius-(2L−1) balls have pairwise disjoint actual ROW sets, proof contains mandatory subtree for each and cost≥sum of root bounds. Verify actual row sets disjoint mechanically; material overlap irrelevant to counting if row sets disjoint. Choose fixed such root bank per target before optimizing prices. With overlapping balls use individual bound or fixed root, not summing unverified overlaps. Max of valid lower functions remains pointwise lower but need not be concave; LP below uses fixed root/disjoint bank or compares separate optimizations, not invalid joint concavity.

## 3. Internal-row-root weighted variant using Graph's low-boundary theorem

Graph's audited theorem: for k=|S|≤3 and g>max(3k,4), nonempty direct row proof either scalar of one original physical row (possible k=3), or support contains cycle and size≥g. In latter case >3k selected rows, so some selected row not adjacent to any boundary material (each boundary material incident≤3). Graph gives exponential (6−k)2^(floor((g−1)/2)−2) via unweighted tree growth and ≤k boundary losses. Import exact scope, not reprove.

For target family restricted to these nontrivial proofs, consider all actual center rows r NOT adjacent to S. At radius 2h with h=floor((g−1)/2), true ball tree since2h<g. Define center cost

    G_h(r)= y_r + Σ_{v'∈row(r)} min_{r' incident v', r'≠r} F_h(r',v'),

where F_h has h further row levels to deepest row distance2h, stops at other actual boundary materials, same min-plus within row-centered ball. Root no boundary child by construction. Let L_int,S(y)=min_{eligible actual r} G_h(r). Valid weighted lower for every nontrivial proof because at least one eligible center selected. Same actual disjoint-branch extraction. Allowing single-original-row proof invalidates eligible-center requirement; either exclude that family as stated or include actual single-row proof as separate alternative lower. Uniform count recovers Graph tree-growth estimate with boundary losses. Compute all eligible actual centers mechanically, each actual ball polynomial. Optional variant for multi-boundary targets where a boundary-rooted tree can stop early.

## 4. Exact LP maximization of weighted mandatory lower across proof ensemble

Each finite subtree DP value is min of costs of finite set of actual rooted mandatory subtrees, hence concave piecewise-linear on nonnegative y. Each cost linear in actual owner prices. Min of possible roots and sum of disjoint root lower bounds retain min-plus/concavity. For target predicate j with finite explicit allowed direct proof targets (different supports/moduli), choose fixed valid lower for each alternative and take MIN across alternatives if every alternative allowed. Bound must hold on all actual proofs, cannot select stronger alternative while ensemble free to choose weaker.

Represent each recursion by linear upper-bound potentials:
- leaf f≤y_r;
- for each nonboundary child material, potential m≤f_child for EVERY structurally feasible continuation;
- internal f≤y_r+sum child m;
- root z≤f for each first row (or center choice).
For fixed actual disjoint-root bank, target z≤sum individual root-min potentials. Multiple proof alternatives constrain z by each lower. Remove impossible subtrees; infinite minima are not numerical constraints. For fixed y, true recurrence minima give feasible potentials; by induction any feasible potential is at most its true finite recurrence value. Thus maximizing nonnegative weighted sum of target z under normalized row prices y≥0,sum y=1 yields EXACT maximized mandatory-subtree lower. Bound potentials nonnegative and ≤1 per row-disjoint tree (total price1), sum disjoint roots≤1. Bounded rational LP polynomial in explicit actual ball size, #target bounds and physical inventory size. If every subtree infeasible, no proof in that direct target family, handled separately.

Let c_j(y) be true min weighted actual support over all chosen direct modular/real proofs for j. Pointwise local l_j(y)≤c_j(y). Previous exact modular proof ensemble dual gives t*=max over simplex y of Σ_j a_j c_j(y). Hence LP optimized max_y Σ a_j l_j(y) is certified lower on t*. Exact optimum of full proof family not claimed, and local relaxation can be weak. No need favorable full rowspace subgroup width to compute this lower. Even without exact dual theorem, any proof mixture's max load ≥y-weighted load≥Σ a_j l_j(y) for any y. Valid for real and composite proof support families as well. Optimizing y can exploit actual geometric owner scarcity not visible in uniform proof-size totals.

### Weighted strict price control

For any verified direct singleton pin whose depth-L actual ball row set U is a proper subset of all N physical rows, put y uniform on U and zero elsewhere. Every mandatory subtree lies in U, so lower (2^L−1)/|U| strictly exceeds uniform (2^L−1)/N. For a fixed collection of targets with all their balls in proper U, same reasoning increases weighted sum. This is a precise conditional geometric price improvement, not claiming optimal bank always stronger than other global estimates.

Concrete depth-one illustration from previously verified actual N40320 zero-normal physical pins: choose actual v=27 (raw zero class known). Any direct GF2 pin proof must include at least one of its three actual incident owner rows. Price 1/3 on these three, zero elsewhere gives lower1/3 vs uniform1/40320 for depth-one mandatory bound. No new stock scan needed. This small one-pin example does not improve the earlier separate complete all-pin large support lower; it illustrates price sensitivity of local bound only. For linear many distinct low-boundary non-original relations in girth gamma log₂ N, Graph's uniform exponential witness theorem already forces polynomial load N^(gamma/2); weighted LP can certify more localized scarcity when present.

## 5. Limits and coordination

Graph confirmed weighted mandatory subtree/min-plus/price LP distinct from his earlier unweighted size/torsion density theorem; credit direct Moore support mother. C4/C7 proof packet/field tools not contradicted: nonlinear local exact block proof forcing Z1 uses actual integer truth menus and is not a direct row cancellation witness. High congestion of selected modular direct proof family does not imply general robust certificate impossibility. For composite moduli cancellation uses coefficient1 or unit at each actual incidence; zero divisors of row multiplier alone do not invalidate argument. Do not generalize to physical incidence coefficients that can annihilate a nonzero multiplier. No new data experiment or NP/fixed-gap claim.
