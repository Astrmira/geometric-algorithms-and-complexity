# Same-column hole credits, intact-column locks, and expiry reflection

Work in the actual no-four-cap weak-anchor stock (every regular weak zero, optional fee-one peak, saturated tail), canonical two-bit labels. For this statement assume every exact point considered has absolute e=c<=D (tail padding may make this true for all old points). At regular offset d let beta_d=2^(-d-1), the occupied neutral baseline. An exact vertex lambda=S=y,e=E=c with d=c-y>0 has bonus beta_d.

## 1. All same-column holes are simultaneously valid credits

For every exact vertex q, inspect the same absolute column c through rows y+1,...,c-1, with actual weak zero h_c in row c. If a regular slot first missing at row r exists, assign q's exact bonus to that vacant slot. This pays every such "hole" bonus simultaneously without exceeding actual vacancies: for one fixed hole (r,c), the set of origins y<r is distinct, and its total assigned demand is at most

    sum_{y<r} beta_(c-y) <= beta_(c-r) * sum_{k>=1}2^(-k) = beta_(c-r),

its actual vacancy credit. Different columns or distinct first holes use different slots. This is an exact combinatorial accounting, not a probabilistic claim. It does not allow subsequently reusing those same vacancy credits to pay residual bonuses.

## 2. Intact columns give true row locks and active load

The remaining exact vertices q have all intermediate same-column vertices z_(y+1),...,z_(c-1) present, then weak h_c. Equal e=c forces each pair in increasing lambda to be increasing x with actual type1, so the path q,z_(y+1),...,z_(c-1),h_c is an actual cup of length c-y. Its U envelope is tight since E_h_c=e_h_c=c, S_q=y.

Any later vertex x with lambda_x<=y and x<h_c would have q→x actual type2 A>=e_q+1=c+1; the next A_x,h_c<=e_h_c=c cannot make a cup turn. Thus q,x,h_c must cap, and the real cup path of length c-y plus C>=2 contradicts pair margin E_h_c-S_q=c-y. Consequently every vertex later than q and still before h_c has lambda>y. In particular a later native point of row y can occur only AFTER h_c. This is a genuine lock in x-order, not an arbitrary temporal annotation.

Let g(q) be physical weak-zero gap index of q; q lies before h_c, so g<c. Define lock activity in row-times g(q)<=r<c. If two such residual exact locks are active at r, their origin points both precede h_(r+1), and the expiry h_c of either lies at/after h_(r+1). Order origins by x; the earlier lock forbids a later origin of lambda<=its own. Hence active origins have strictly increasing distinct lambda, all <=r. Their total outstanding bonus is bounded by

    sum_active beta_(c-y) <= sum_{y<=r}2^{y-r-2} < 1/2

because c>=r+1. Locks from one origin row cannot overlap their x-activity; when a later native exact appears, the older weak-zero expiry has already passed. This bounds active bonus load, NOT the actual free credit of every row.

## 3. Expiry reflection lemma

Fix such intact-column exact q of row y,column c, and any later native point q' of the same row y. By lock, q' is AFTER h_c and its absolute e is c'=c+k>c (strict e increase in row); k>=1, and if positive-offset point after h_c then c<D (tail h_D has F=1). Consider row c, target offset k. If any slot among 0,...,k is absent, this is an actual vacancy of baseline >=beta_k. Otherwise let w be offset k in row c, e_w=c'=e_q'. All row-c slots 0,...,k occur strictly in offset order. The path

    q, z_(y+1), ..., z_(c-1), h_c, row-c slots 1,...,k (ending w)

is an actual cup of d+k edges: same-column edges true type1 up to h_c, then all row-c triple turns cup by actual type2 of their latter same-row edge; the junction cups by the incoming type1 into h_c (and first outgoing same-row type2). This saturates the cup envelope e_w-lambda_q=c+k-y=d+k.

The later q' precedes w because they have equal e=c' and lambda_q'=y<c=lambda_w. Edge q→q' same row is actual type2, A>=e_q+1=c+1. Edge q'→w same e actual type1 A=lambda_w=c, so cup q,q',w impossible, hence actual cap detour. Exact source S_q=y therefore forces E_w>=e_w+1. In two-bit normal form w has E-gap; if also S-gap, it is a real double-slack credit beta_k/2. If S-free, it is saturated neutral; the local transfer does not claim immediate physical credit there.

A later point q' at d'=c+k-y=d+k has neutral baseline beta_(d+k)=2^(-d) beta_k and total weight at most twice that. For fixed expiry c and target offset k, any distinct origin rows y<c have total baseline claims <=beta_k sum_{d>=1}2^(-d)<=beta_k; restricting d>=2 yields <=beta_k/2, sufficient for one double-slack slot. The common-column cap target is actual, so this can support a delayed flow that was impossible for earlier neighboring-row-only deadlines.

## 4. What is not proved

The hole credits in §1 cannot be counted again as row-tail reserves. A row exact consumes precisely all baseline slots from its own offset onward: 2 beta_d=sum_{j>=d} beta_j. Its later native points may realize potential excess; §3 gives them a much later expiry-row blocker/vacancy target. However several such later points and multiple expiries may compete for the same vacancy, and a saturated neutral target supplies no immediate credit. A first hole credit may itself lie in a reserved tail. A genuine global cumulative allocation must resolve those collisions and row reservation reassignments (and ensure eventual payment, not just bound active lock mass). No full weighted conclusion is inferred from these local and same-column bounds.

One potential correction for reservation collisions is to use earliest tight reachable weak-zero expiry rather than absolute e. Namely, suppose a hole-origin exact q0 of column c'>c has its same-column prefix through row y-1 before an intact-column exact q of row y,column c. The last such prefix vertex z has e=c'>c, so z→q is actual type1 by nonincreasing e. The concatenated path q0→same-column prefix→q→q's full column→h_c is a genuine cup of c-lambda_q0 edges (even though e_q0=c'>c). Therefore q0 has an earlier tight weak-zero lock at h_c, and also forbids all later nonincreasing-lambda points before h_c by the same cap-margin argument. Such a job may be reclassified as earlier lock rather than independently consuming q's future row vacancy. This is only a valid conditional structural observation; a collision-complete allocation based on these earlier locks is still open.
