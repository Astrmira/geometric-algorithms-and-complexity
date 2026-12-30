# Hard exact factor menus suffice for legal backfill through signed selected-incidence minimization

2026-12-28 C7. Compact improvement of owner-local factor-incidence boundary-copy relaxation. Does NOT require previous complete soft parity cost/private-weight response table; hard complete exact-one menus and exact local witnesses suffice. Optimize one signed incidence discrepancy, ensuring original legal material weight before backfill. Fractional overlapping row ownership allowed as previously verified. No generic high-rank deleted-code mincost oracle.

## 1. Actual identity, not a virtual count of copied materials

Use actual proper square cubic stock, N original rows and material IDs, N divisible3, verified necessary class literals preserving all true exact targets, actual factor owner grouping as before. All class labels crossing factors are shared boundary classes; each private class belongs to exactly one factor. Factor B's local hard complete menu describes all full boundary patterns extending to exact count1 on EVERY original row-copy owner in B, with attaining actual private witness. Local exactness proven, not merely parity or AMO.

Allow disjoint owner partition (usual) or exact rational fractional allocation lambda_Br>=0 on overlapping actual row owner sets, sum over copies of each original r equal1. All actual rows covered; no duplicated physical material assignment. Every class crossing copies treated global shared. Retain a chosen set of factor-incidence edges, delete E' and allow independent local copy bits at those incidences. A feasible relaxed state consists of global shared bits b_c, each factor's full local accepted pattern beta_Bc (agrees with b_c on retained incidences), and its true private witness. After realization actual material class phases are global b_c, private local witness phases, constants; local copies do not create new material IDs.

For each factor-incidence (B,c) define SELECTED INCIDENCE function

    S_Bc(v) = sum_{r∈R_B} lambda_Br
                sum_{positions i of original row r in class c} literal_i(v).

Here lambda=1 for disjoint owners. This counts actual material positions, including signed complement offsets and repeated class occurrences. Distinguish payment w_Bc=sum_{r using c}lambda_Br, which counts distinct row owners (once per row per class). Both functions exactly obtained from actual literal scopes.

The sum of selected row incidences using each factor's LOCAL witness and copied phases, weighted by lambda, is precisely N: each local row copy has exact count1, and each original owner total coefficient1. Upon actual backfill using global shared class bits, private phases and constants do not change, and retained incidence phases agree. Only deleted incidences may change their contribution, by exactly S_Bc(b_c)−S_Bc(beta_Bc). The resulting weighted selected-row-incidence sum equals the actual original unweighted sum because each row copy now has the SAME true physical row count and owner coefficients sum1. Cubicity gives actual sum=3W. Consequently the EXACT identity

    3 W_actual = N + Delta,
    Delta = sum_{(B,c)∈E'} [ S_Bc(b_c) − S_Bc(beta_Bc) ].           (1)

The actual material legality W<=N/3 is therefore exactly Delta<=0. No counting or weighting virtual copied bits as separate physical materials, no assumption all shared classes have same size, no omitted negative literal offsets. Fractional lambda works by exact equality of weighted original copy sums, not an approximation. Although terms rational, their final sum is integral (and multiple3 here) by (1).

## 2. Minimize signed Delta on retained incidence-width DP

Find a relaxed feasible state of MINIMUM Delta (or certify none). This is a separable signed objective on shared-class vertices and factor local responses:

* At shared class c forget, add G_c(b_c)=sum_{B:(B,c)∈E'} S_Bc(b_c).
* At factor B forget, subtract L_B(beta_B)=sum_{c:(B,c)∈E'} S_Bc(beta_Bc).

Each term counted exactly once at the final forget of the corresponding vertex's connected bag subtree, not at separately duplicated introductions or joins. At joins add child costs (disjoint forgotten vertices), while enforcing shared bag bit agreement and usual exact factor state compatibility/product. At other nodes standard retained-edge feasibility transitions. Minimize signed sum; negative costs pose no problem in finite table DP.

For complete explicit local menus, active factor state is its full pattern, so L_B known when forgotten. For previously verified finite commutative aggregate exact menus, retain partial product state per factor with unique edge introductions and child-product joins. For each B, strengthen the deleted-copy reachability fold: for each possible product of deleted contributions store the MAX attainable sum of S_Bc(beta_c) on those deleted bits, plus one attaining sequence backpointer. Initialize at monoid identity with score0; adding one deleted incidence tries each prior state and bit v, multiplies its contribution, adds S_Bc(v), and keeps maximum per product. This is exact because additive future score depends only on current product and later choices, and full boundary acceptance depends exactly on combined product. At factor forget with retained product a, choose deleted product u among reachable with a*u accepted, minimizing negative score (equiv maximizing stored deleted local sum). Keep attaining copy witness. Then reconstruct full accepted pattern and invoke exact local witness routine. A factor's internal private choice cannot change (1), since all internal local witnesses exact originals and same boundary pattern.

This optimizes Delta without an extra legal weight resource, without any soft original row-cost response F_B, and without enumerating all full macro patterns when finite aggregate state size is small. Explicit state complexity K^O(w+1) poly(N,input) as before; aggregate deleted fold O(|J_B| |M_B|) finite transitions. Costs exact rational if lambda fractional: common denominator product of denominators has bit length at most total supplied bit lengths, and all absolute signed incidence sums bounded by 3N, so scaled integer min/add operations polynomial bit. No extension to arbitrary high-rank GF2 deleted syndrome mincost from mere cut-width assertion: such a weighted deleted product optimization needs separate verified tractable backend, or the ordinary small-monoid bound here. For unweighted high-rank cut-list solver one still has earlier legal trim factor2; do not automatically transfer this optimization.

## 3. Stronger legal output and genuine promise trigger

Every original exact target in the chosen necessary class bank induces a relaxed feasible state with all copies aligned and Delta=0. Thus if relaxed feasibility empty, or minimum Delta>0, there is NO original exact target (provided that true target survival premise actually verified). This is not an arbitrary unrestricted gap lower bound. If minimum Delta<=0, original backfill from optimizing state is already physically LEGAL by (1), no trim.

Original true failed row count Q is bounded by total measured deleted-incidence owner payment

    P = sum_{(B,c)∈E'} w_Bc,

exactly as in the earlier owner-local proof: any bad original row must have been affected by a mismatched deleted boundary incidence in each of its local exact copies; sum its copy fractions and charge these owners, giving Q<=P. Each actual even-count row is nonexact, so

    D_actual <= Q_actual <= P.

The previous hard-menu feasibility-only method had D<=2P after legal trim. The improvement here is legality forced via signed actual incidence objective, not assuming the relaxed hard menus automatically form a legal word.

For measured fixed-H-minor-free factor-incidence quotient, use standard cited edge partition theorem and minimum ownership weight part with P<=3N/t. Choose fixed t>3/epsilon. With polynomial complete explicit hard menus or polynomial finite aggregate representations and witness routines, the retained width O_H(t) incidence DP above runs polynomial for fixed H,epsilon. On actual exact-YES vs unrestricted legal D>=epsilon N promise, empty relaxation/minimum Delta>0 sound NO; otherwise legal D<=P<epsilon N excludes promised gap NO. Outside promise, a legal near word not necessarily exact. Always verify actual final W and actual D on original physical rows.

No generic factor/menu acquisition, no general weighted high-rank group code solution, no new stock or NP claim.
