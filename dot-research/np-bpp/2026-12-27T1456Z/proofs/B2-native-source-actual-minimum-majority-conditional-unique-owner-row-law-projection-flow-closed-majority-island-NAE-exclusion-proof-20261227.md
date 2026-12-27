# Exact projected conditional unique-owner law; bounded-flow test at old NAE point and mechanically detected closed majority islands

2026-12-27, NAV. Compact strengthening of the separately frozen existence-only minimum-majority target chart (B2-native-source-actual-minimum-majority-canonical-unique-owner-conditional-row-moment-NAE-pair-exclusion-sign-uniform-balanced-exact5-proof-20261227.md). Provides a reduced conditional local-row projection for arbitrary base moments and an exact ordinary circulation test specifically at the earlier universal NAE pair point. Broadens the structural exclusion to any closed majority-incidence island, even when the rest of a source has mixed-sign rows. Standard flow/Farkas separation, no universal small-rate or solver guarantee. Do not intersect this existence-only canonical class with H_M unless separately prove joint existence.

## 1. Exact conditional projection eliminating redundant row state variables

For proper balanced exact-five source, choose a satisfying target minimizing #variables in majority-true phase as previously justified. Every majority-true variable v owns at least one actual uniquely true row via its majority literal. Thus actual M_v<=sum over its three majority-occurrence rows of unique-at-v indicators. This is necessary for the chosen class, nonempty on YES. Use actual original unary/pair outer masses and satisfying original row tables lambda. Previous physical approximate pins do not restrict original target bits.

For each actual row r on three variables, write base row pattern masses alpha_(r,v) for the three patterns uniquely true at literal v, beta_(r,v) for the three patterns with only literal v FALSE (two true), and hbar_r for its allthree-true mass. All seven original satisfying patterns. These are equivalent to lambda, no extra state copies.

Fix anchor u, branch b mass w=P(y_u=b) and scaled literal-TRUE mass t_(r,v) for each variable's actual signed literal in r, obtained linearly from p,Y. Write T_r=sum_{v in r} t_(r,v). For an unknown branch local row split, let a_(r,v) conditional scaled unique-at-v mass, b_(r,v) conditional scaled double-at-v-false mass, and h_r conditional scaled alltrue mass. For correct branch mass and literal marginals we need

    sum_v a_v + sum_v b_v + h = w,
    t_v = a_v + sum_{j!=v} b_j + h.

Summing gives sum b = T_r-w-2h and hence

    b_(r,v) = a_(r,v)+T_r-w-h_r-t_(r,v),
    sum_v a_(r,v)=2w-T_r+h_r.                                     (1)

Conversely these equations with nonnegative row masses impose the full branch sum and all literals' true marginals: summing b expression gives (2w-T+h)+3(T-w-h)-T = T-w-2h, and plugging into t equality works. Thus b variables can be eliminated exactly.

For this branch require
    0<=h_r<=hbar_r,
    0<=a_(r,v)<=alpha_(r,v),
    0<=a_(r,v)+T_r-w-h_r-t_(r,v)<=beta_(r,v),
    sum_v a_(r,v)=2w-T_r+h_r.
The complementary b=1-anchor branch uses base row masses minus these branch masses. Given the base p/row-table consistency, complement automatically has correct other branch mass/literal marginals. Bounds ensure nonnegative complement. This is exact conditional local law projection, not inference of a joint law across rows.

Let P_M(v) be base majority-true mass, m_M(v) its anchor-branch scaled mass from actual p,Y with sign gauge. Majority-unique witness inequality must hold in both branches:
    m_M(v) <= sum_{r containing v's majority literal} a_(r,v)
            <= sum_{r majority occurrence of v} alpha_(r,v)
                                     - P_M(v) + m_M(v).            (2)
The upper bound is exactly the complement necessary witness condition. Thus conditional row-state+witness feasibility for one anchor is an O(n+m)-size TRUE rational linear system in only row alltrue and unique masses, with all b eliminated. It is an exact representation of the stated conditional local-row/witness projection (NOT full canonical target projection). Each missing anchor can be separated independently from common p,Y,lambda by exact feasibility/Farkas; if violated, multipliers give genuine projected linear inequalities on the common outer chart, or add this small layer. This does not require storing the earlier full conditional matching/provider chart, which is a distinct existential class.

## 2. At the old universal NAE base point the test reduces exactly to ordinary bounded flow

Use old specific NAE pair point of the previous global conditional provider/matching proof: all unary half, every actual original row uniform over six nonconstant LITERAL patterns (alpha=beta=1/6,hbar=0), co-row pair literal bothtrue/bothfalse1/6 and opposite1/3 each, nonneighbor bits pair independent half. Proper linear source ensures co-row pair signs consistent (the former universal full-flow feasibility proof required SOURCE Berge>=4). We ask whether THIS point can extend to the new minimum-majority conditional witness chart, without assuming target matching.

Take one anchor u branch majority-true; w=1/2. For each variable v define t^M_v=12(m_M(v)-1/4), so t^M_u=3, t^M_v=+1 or -1 for a co-row neighbor depending on the actual polarity relation in its shared row, and 0 for nonneighbors. For each actual row literal let d_(r,v)=12(t_(r,v)-1/4) be that literal's deviation, equal to t^M_v on majority occurrence, minus on minority occurrence. Let D_r=sum_{v in r} d_(r,v). Define unique-state deviation z_(r,v)=12(a_(r,v)-1/12). All quantities actual literal sign conversions, no virtual variable.

Since hbar=0, h=0. Equations (1) give
    double-pattern scaled deviation = z_(r,v)+D_r-d_(r,v),
    sum_v z_(r,v)=-D_r.
Both unique and double conditional masses must lie between0 and base1/6, so exactly the intervals

    max(-1,-1-D_r+d_(r,v)) <= z_(r,v)
                            <= min(1,1-D_r+d_(r,v)).                (3)

Base sum of the three majority-occurrence unique masses =3/6=1/2=base P_M(v), so both witness inequality bounds in (2) coincide. Thus

    sum_{r majority occurrence of v} z_(r,v)=t^M_v.                (4)

These are ALL necessary and sufficient constraints for this anchor in the stated min-majority row-moment chart: given such z reconstruct a=1/12+z/12, b=1/12+[z+D-d]/12, h=0. Correct conditional masses and complements from (1),(3), witness exact by (4). The opposite anchor branch is just the complement split (deviations negated), so no independent further feasibility issue. Anchors are otherwise independent conditional on given base p,Y,lambda; all must pass.

Equations (3),(4) with row sums -D_r are an ordinary bounded-flow feasibility problem. Each actual row node has prescribed signed outgoing supply -D_r; an edge r->v for a majority occurrence has bounds (3); every minority-occurrence edge instead goes to a common slack node, keeping distinct actual incidence IDs even when parallel. Each variable node receives exactly t^M_v across its majority edges; the slack node receives the sum of all row supplies minus all variable demands. Signed flow bounds allowed by shifting finite lower bounds to nonnegative residual capacities (or standard bounded circulation with fixed source/row and variable/sink supply arcs). This graph exactly encodes all equations, with no hidden constraint on the aggregate minority edges beyond their actual bounds. Hoffman inequalities/mincut certify infeasibility, as in the prior sparse-anchor circulation proof.

Thus for ANY actual such balanced source, whether the previously universal NAE base point survives all new anchor witness conditions is mechanically testable by n ordinary finite network flow checks (one branch per anchor), even without constructing full giant LP. A failed cut is an exact physical row/occurrence contradiction for this particular point. It does not prove original NO. Passing all means this point remains feasible for the stated separate min-majority conditional chart; no necessary matching joint existence inferred.

## 3. Closed majority-incidence islands yield a clean nonlocal contradiction beyond globally sign-uniform source

Build actual bipartite graph containing all variable nodes and each original row with at least one majority literal, with only majority-literal occurrence edges. Every variable degree3 in this graph. Find components by ordinary BFS. Call a nonempty component C a CLOSED MAJORITY ISLAND if every incident original row in the component consists entirely of its three majority literals. Thus every such row degree3, all its variable endpoints in C, and all three majority incidences of every variable of C lie inside. This may be a strict subregion of an original source whose other rows mix majority and minority; no full global sign-uniformity required. Acquisition is purely structural from actual sign counts/scope IDs.

Sum witness equations (4) over variables of C. Every edge from a row in this component is a majority edge, so summing row equations gives negative of the total literal deviations across these rows. Each variable's majority-oriented deviation t^M_v occurs exactly three times. Consequently

    sum_{v in C} t^M_v = -3 sum_{v in C} t^M_v,
    hence sum_{v in C} t^M_v=0.                                  (5)

Now choose anchor u IN C, majority-true branch. Its own deviation is t^M_u=3. Its SIX literal neighbors on its three actual majority rows are DISTINCT by original linearity, all in C and all majority literals in those rows. Under old NAE pair law each has majority deviation -1. Any other co-row neighbor v in C through either minority occurrence row of u must ALSO use its minority literal in that row. Otherwise this row would be attached to C via v's majority edge but contain u's minority literal, contradicting closed-island condition. Therefore these additional in-island neighbors (if any) have deviation -1 as well, since u and v same relative minority sign in that row. Nonneighbors have deviation0. Thus

    sum_{v in C} t^M_v <= 3-6 <0,

contradicting (5). Hence the old NAE pair point is excluded by the canonical witness constraints whenever a single such actual closed majority island exists, even if the rest of the source arbitrary signed mixed. This includes the earlier all-majority/all-minority row-source class (each majority component closed), including actual balanced exact-five log-SOURCE-girth YES controls. Neither closedness nor this contradiction depends on a supplied target. No claim closed islands always present. Linear proper source sufficient for distinct neighbors; former universal full-flow point feasibility required source Berge>=4, so both claims meet on that regime.

The key contradiction is a NONLOCAL sum of actual unique-owner conditional capacities over a closed incidence region; source degree/sign balance alone does not force it in an arbitrary mixed source. If island absent, the exact flow test of §2 may still exclude or accept the point by other actual cuts. In general base chart (non-NAE) the reduced row equations of §1 with allthree-true variables h use small LP rather than this simplified ordinary flow. All these are measured constraint acquisition, not proof of generic low regret/gap solving. The earlier signed hybrid game can use this separate chart; observe no universal guarantee and no assumption that canonicality intersects H_M.
