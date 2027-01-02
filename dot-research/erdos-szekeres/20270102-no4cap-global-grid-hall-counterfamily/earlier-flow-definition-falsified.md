# Global dyadic grid Hall conjecture and exact finite flow certificate

Status: exact necessary-and-sufficient characterization of a specific unrestricted-time global charging certificate, and sufficient for the original arbitrary-fee weighted no-four-cap inequality. **The conjecture that every actual stock has this certificate is open.** No actual Hall obstruction has yet been found in the controls described here. The earlier natural-column deadline Hall model was explicitly disproved; the present model has no artificial deadlines or activation requirements and is strictly more permissive.

## 1. Real state prerequisites and the exact tail capacity

Use any finite actual GP no-four-cap legal stock with positive integer fees t_i, labels E_i,F_i,D, S_i=E_i-t_i=D-F_i and full actual backward states lambda_i,e_i. From the established recurrence/legality: 0<=lambda_i<=e_i<=E_i, S_i<=lambda_i, and each row lambda=y has distinct strictly increasing e in x order. Every type2 edge has some cap successor, because if all successor turns were cup its incoming state would equal the target singleton minimum. Therefore a vertex with a later point in the same row has outgoing cap rank at least two; any nonfinal vertex has rank at least one.

Let actual final vertex be q, with Y=E_q=lambda_q=e_q. Every earlier p has lambda_p<=A_pq-1=Y-1, so Y is the unique final singleton row and is larger than every earlier row. If Y<D there is no tail. For a nonfinal tail row lambda=D+a (a>=0), every nonlast vertex in that row has v>=2, and its last vertex has v>=1. For offset d=e-lambda, from E>=e and F>=v obtain fee

    t = E+F-D >= a+d+2    for every nonlast in this row,
    t >= a+d+1           for its last point.

Ignoring empty slots, if the last occupied offset is m, entire row mass is at most sum_{d=0}^{m-1}2^(-a-d-2)+2^(-a-m-1)=2^(-a-1). If Y=D+L with L>=1, the final singleton fee>=L (F>=0), so the full tail weighs at most sum_{a=0}^{L-1}2^(-a-1)+2^-L=1. If L=0 only final point is in tail and weighs <=1/2. This proves the elementary tail comb in the exact scope used here, including empty rows and arbitrary fees. Therefore the global tail slack capacity

    g = 1-W_tail

is always a nonnegative dyadic rational. No unproven weighted bound is being assumed in this capacity.

## 2. Dyadic regular grid and exact conservation

Each regular row y=0,...,D-1 has a slot in every absolute column c>=y; write d=c-y and give it baseline beta_(y,c)=2^(-d-1). For c<y the slot has capacity zero. Regular row sum of baselines is one. At most one actual point occupies each slot (y,c)=(lambda_i,e_i). Let w_(y,c)=2^-t of its point, or zero for vacancy.

Because t=E-S>=e-lambda=d, weight above baseline occurs precisely when t=d>=1, E=e and S=lambda: an exact tight point. Define the demand and slack independently at every slot by

    x_(y,c)=(w_(y,c)-beta_(y,c))_+,
    s_(y,c)=(beta_(y,c)-w_(y,c))_+.

Each nonzero demand is exactly beta_(y,c); all non-bonus points and vacant slots have nonnegative slack. Distinct slot baselines are independent capacity portions, with infinite empty tails summed exactly. Then

    W_regular = D + total demand - total regular slack.

**Grid certificate.** Pay every demand from any fraction of available slack in the same regular row OR the same absolute column, and from global reserve g. A supply can be divided among several demands but never overused. No temporal order or natural column deadline is imposed; later rows can pay earlier demands or vice versa. If all demands are paid, total demand<=total slack+g, and the displayed conservation plus tail mass gives W<=D+1. This implication is unconditional for each certified actual stock.

**Conjecture (global dyadic grid Hall):** every finite actual GP no-four-cap legal stock admits this grid certificate. This is a precise new sufficient conjecture for the remaining weighted theorem, not a theorem currently proved. A failure would falsify this certificate conjecture, not necessarily the original inequality.

## 3. Exact Hall cut characterization

For any regular-row subset R and absolute-column subset C, let X(R,C) denote all demands in their Cartesian intersection. Then a valid grid certificate exists **if and only if** every pair R,C satisfies

    sum_{y in R,c in C} x_(y,c)
       <= g + sum_{y in R OR c in C} s_(y,c).       (GH)

Only finite C containing relevant demand columns need be considered; further columns increase supplies, never demands. Exact capacities in the union are counted once. In particular the cut which uses every row and every demand column is simply the global mass balance (though other cuts may be strictly stronger).

Proof: construct the ordinary finite fractional bipartite flow with source→supplies capacities s and g, supply→demand arcs if same row/column or global, and demand→sink capacities x. Feasibility of fully matching all demands is exactly the fractional Hall condition for every subset of demands (by max-flow/min-cut). For any subset X, let R_X and C_X be the rows and absolute columns it uses. Its entire neighborhood is exactly all slack in that union plus g; and its demand is at most the total of demands in R_X×C_X. Thus (GH) implies every fractional Hall condition. Conversely for arbitrary R,C take the subset consisting of all demands in R×C; its neighborhood lies inside the indicated row/column union plus g, so feasibility implies (GH). This holds also for empty demand subsets.

Equivalently for a fixed column set C, the strongest row choice maximizes the cut by selecting each row where its demand from C exceeds its slack outside C. The maximal cut deficit is

    sum_y max(0, sum_{c in C} x_(y,c) - sum_{c not in C}s_(y,c))
       - sum_{y,c in C}s_(y,c) - g.

No assertion yet that this expression is always nonpositive for actual geometry. This is a concrete target for rank/ladder arguments or actual counterexample search.

## 4. Exact finite representation of infinite vacant slots

Let C_all be the finite set of absolute columns of nonzero demands (at most n). For each regular row y retain its positive slack in each relevant column c in C_all with c>=y as a separate row-column supply. All other slack in that row can be aggregated into a same-row-only supply

    s_other(y) = 1
       - sum_{c in C_all, c>=y} beta_(y,c)
       - sum_{actual i in row y with e_i notin C_all} w_i.

This is nonnegative because every actual point outside C_all has w<=beta. It is exactly all slack in non-demand columns, including the infinite vacant tail; such slots have only same-row demand neighbors, hence aggregation preserves the flow exactly. Add the single global g supply.

The straightforward represented graph has O(D*n+n) supplies at worst. Empty rows can also be compressed if D is large: they have no local demand nodes, so their slack is useful only in relevant columns. For each c, aggregate all empty-row capacities beta_(y,c) over empty y<=c into one column-only supply. Summing over integer intervals is geometric; nonempty rows number at most n. Thus the exact finite graph can have O(n^2) row-column supplies plus O(n) column-only and row-only supplies, O(n) demands and one reserve, independent of enumerating unused high columns or empty rows. Fractional dyadic capacities are handled exactly. Arithmetic bit cost depends on the exact exponent representation; no claim of polynomial bit complexity for binary-encoded enormous exponents is made here. The verifier uses a common scale U=2^(D+max(t)+3), safely covering every relevant c<=D-1+max(t) and every fee, so no vacancy is rounded or truncated.

The program implements integral max-flow at that exact common dyadic scale (equivalently fractional in original units). It uses finite large arc capacity total demand+1, sufficient to simulate unbounded admissible arcs. If the maximum flow fails, take unreachable demand nodes in the residual source cut and their union of adjacent supplies; their demand exceeds their neighbor capacities, giving an explicit Hall witness and exact R,C. The verifier checks this strict inequality, rather than only declaring failure.

## 5. Exact controls and comparison to previous deadline failures

The prior column-natural-deadline certificate failed on an actual 11-point all-tight-zero stock; that stock itself now fully passes the unrestricted grid certificate. The timing obstacle is removed: the current certificate can use future same-column slack and arbitrary within-row slack, and the globally available tail reserve has the proved nonnegative size above.

Native-compatible verify.js recomputes all GP signs, actual no-four-cap and legal endpoint ranks/pairs, full backward states, exact dyadic demands and capacities, then runs exact maximum flow. It independently compares a restrictive version with only local same-row edges plus the tail reserve. Across 3,200 random actual GP/no4cap stocks in three legal fee/label modes plus 21 specific actual fixtures, there are 9,621 legal tables, 3,728 exact demand points, 2,044 all-tight-zero cases. The unrestricted grid certificate passes all 9,621 in this corpus. Local-only passes 9,603; the other 18 are true cross-column repairs (all local-plus-global capacity insufficient, unrestricted exact max flow passes). Those 18 are repeated real cup-shear concatenations of the prior oversized-pair and both-oversized-pair boundary motifs, so cross-column use is genuinely tested and not an empty feature. The concatenations' actual GP, no4cap, and every legal rank are rechecked.

verified.json gives counters and fixture index metadata; fixtures-01.json and fixtures-02.json preserve all 21 actual coordinates/labels/states. No random frequency is a universality statement. In particular the all-passing finite controls, even with these targeted repeated motifs, do not prove (GH). An actual minimal Hall-cut obstruction or an analytic proof for arbitrary subsets of rows/columns remains the key next step.

## Subsequent decisive status — conjecture false

The universal global grid Hall conjecture above has now been disproved by a true seven-point GP no-four-cap legal stock with a **single-demand Hall obstruction**; the whole family extends to arbitrary n. See the separately archived counterfamily and exact replay. The finite flow characterization, tail-capacity proof, and implication from any successful certificate to the weighted bound remain valid. The original W<=D+1 conjecture is **not** refuted. This is an add-only status correction; earlier random controls remain historically accurate.
