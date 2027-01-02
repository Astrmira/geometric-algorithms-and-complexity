# Joint mixed-exact routing: three exact sufficient certificates and their closed-cut forms

Scope: actual finite GP no-four-cap legal two-bit weak-anchor stocks with saturated tail, regular e<=D, and **no positive Sfree/Egap neutral** for the statements below. Every genuine credit is either an actual vacant regular slot of mass beta_d=2^(-d-1), an actual double regular slot of mass beta_d/2, or one aggregated infinite all-vacant tail per row. Give each physical credit one unique sink node, irrespective of number of possible uses. Exact source q has bonus b_q=beta_(e_q-lambda_q). A payment of all bonuses from these capacities implies the weighted inequality W<=D+1 by the exact row identity. None of the following feasibility conjectures is claimed universally proved.

## 1. Genuine finite sink sets

For an actual exact q, direct set D_q may contain all actual later own-row vacancies and all actual later-row vacancies on its unchanged absolute column, not just the first gap. Optionally include actual later own-row double credit. These are real credits; no abstract vacancy or column slot is used.

Partition q's nominal tail through the next actual exact (or complete infinite tail if none). Each intervening slot j has weight a_qj=beta_j, with endpoint weight 2 beta_j at the next exact. The sum is b_q by the geometric series. A vacant slot gives the singleton sink at that vacancy. An occupied slot of an actual double may also include its own genuine beta_j/2 credit sink. For any actual occupied witness x, one may use every valid own weak expiry from q or inherited genuine anchor p in its same row with p<=q<x, S_p=lambda_p, and valid actual tight cup/cap expiry to x. A genuine expiry node (p,x,r) obeys h_r<x, lambda_x<=lambda_p, r>=lambda_p+2, r<e_x, U(p,h_r)=r-lambda_p, A_px>=r. Its sink set includes the genuine first gap before the e_x deadline and all genuine double prefix targets whose cap/cup checks pass. If the inspected prefix contains a suitable actual saturated source z with z<x, allow strictly advancing genuine expiry nodes (z,x,R), and its actual direct credits. This directed graph is finite and has no finite internal capacity: each reroute advances r; a direct edge reaches a real sink. For a vacant slot, one may additionally include reachability via its actual same-column predecessor when that actual anchor/witness/expiry certificate exists. Let T_qj be the set of all real sinks reachable from the slot by these checked options. Empty sets are allowed and mean this subjob has no payment option. All actual credit capacity restrictions occur once at the sink; no own credit is separately precharged.

## 2. Proportional theta certificate and dual

A proportional theta solution assigns each q a number theta_q in [0,1], sends (1-theta_q)b_q among D_q, and sends theta_q a_qj among T_qj for every tail slot j. All payments are nonnegative, and each actual credit's total consumption is at most its capacity. As usual a positive demand on an empty eligibility set is impossible. This is a finite rational LP.

Equivalently, in the nonnegative price-vector dual (using extended cost infinity if a required set is empty), for every nonnegative vector p on the actual credit sinks, the inequality

    sum_q min{ b_q min_(s in D_q) p_s,
               sum_j a_qj min_(s in T_qj) p_s } <= sum_s cap(s) p_s

holds. Indeed for each source the possible consumed-credit vectors are the convex hull of the direct simplex of total mass b_q and the Minkowski sum of all tail-slot simplices of masses a_qj. A mode with an empty required sink set is absent. Summing these compact convex sets across sources, feasibility of a vector componentwise <=cap is equivalent to intersection with the downward capacity box, or by separation with the additive nonnegative orthant upward closure intersecting cap. The separating normal may be chosen nonnegative because that closure is upward. The minimum support cost of the direct simplex and each slot simplex is exactly its mass times minimum price. If any source has neither feasible mode then feasibility fails and one can use the infinity convention before separation. This dual does not imply reduction to 0/1 prices.

## 3. Slot-level free allocation, exact ordinary mincut

Relax proportional theta: each source q can allocate arbitrary nonnegative amounts to direct credit sinks and to its tail slots with individual capacities a_qj, provided its total outflow is b_q. Thus no common proportional theta is required. This is a stronger sufficient certificate (larger feasible set); proportional feasibility implies it, but converse is not asserted. The network has source→q capacity b_q; q→direct sink edges of infinite capacity; q→slot j capacity a_qj and slot j→T_qj infinite capacity; each real credit→super-sink capacity cap(s). Reachability through the aforementioned geometry graph can be compiled into the direct slot sink sets because internal edges have no finite shared capacity.

For any subset V of real sinks, put cap(V)=sum cap(s). Exact max-flow/mincut eliminates the source/slot nodes to give the single family of necessary and sufficient conditions:

    sum_(q : D_q subset V) sum_(j : T_qj subset V) a_qj <= cap(V).   (C)

Proof: hold exactly V on the source side of a cut. Infinite arcs can be replaced by total bonus+1. If D_q has any element outside V, q must be on sink side in any finite relevant cut, contributing b_q. If D_q subset V, place q on source side and, for each slot j, put it source-side iff T_qj subset V; otherwise pay a_qj for cutting q→j. This costs sum_(T_qj not subset V) a_qj <= b_q, so it is at least as good as excluding q. Choices independent across sources/slots; credit cut cost cap(V) counted once. Thus mincut for this V equals total bonus minus the left side of (C) plus cap(V). Minimizing over V proves equivalence. A missing T_qj is a closed slot for every V; D_q empty is contained in every V. Failure of (C) is only failure of this structural certificate, not the weighted conjecture.

## 4. Uncapacitated sparse geometry-neighborhood certificate

Further relax by permitting arbitrary source q flow to any physical credit in N(q)=D_q union all T_qj, ignoring individual tail-slot capacities. This is a sufficient transportation certificate: physical sink caps and source mass are unchanged. Its exact closed-cut form is

    sum_(q : N(q) subset V) b_q <= cap(V) for every physical-credit subset V.   (H)

This follows from the previous mincut elimination, or ordinary fractional Hall. It is easier to characterize all violating cuts, at cost of larger feasible set than (C). One may choose an even larger explicit sparse neighborhood by allowing all actual row and column credit sinks for q, and all real reflected credit sinks associated with *any* genuine same-row anchor/witness. This is still a valid sufficient transportation certificate (not an assertion that a particular q's physical tail routing actually traverses those paths). It uses the exact geometric relation only to select cross-row candidate credits.

For the latter choose R_y as all actual row-y credit sinks **plus** every actual sink reachable from any real saturated anchor p in that row and any valid later native witness x as above; include a true first-gap credit even if q is not itself this anchor. For each exact absolute column c, define C_c as all actual physical regular credits of column c, with full unique vacancy/double capacities. Infinite tails can be aggregated after retaining all relevant columns separately. Then N(q)=R_(lambda_q) union C_(e_q). The generalized rectangular Hall condition is exactly

    sum_(q : lambda_q in Y, e_q in J) b_q
       <= cap( union_(y in Y) R_y union_(c in J) C_c )    (RH)

for all regular-row subsets Y and relevant absolute-column subsets J. Proof: any demand subset has neighborhood the union for its used row/column sets, and demand at most the full rectangular intersection. Conversely the demands in the stated rectangle have neighborhood contained in this union, so a violating rectangle violates Hall. This is the old rigid grid Hall with enlarged genuine geometry-reachable row sets; the old grid Hall already has an actual counterexample, so universality of (RH) requires separate proof.

## 5. Canonical minimal closed cuts and frontiers

For (H), any violating cut can be replaced by the union of the neighborhoods of its active sources A(V)={q:N(q) subset V}. This reduces or preserves cost and preserves all previously active sources. Repeating active-closure does not enlarge this smaller sink set, since every newly active node already has its neighborhood contained. Thus one may restrict to closed pairs with V=union_(q in A)V N(q). For rectangular (RH) all active source cells in rows Y and columns J are automatically included, and if some other row/column set lies entirely inside V its exact intersection is also active.

For the more restrictive inheritance construction, after fixing the *first* genuinely locked p of a row as the only inherited anchor, the real sink union over eligible later witnesses and own-row suffix-credit set is nested nonincreasing as q advances among exacts after p. Thus a cut that is closed under this row-tail component includes every later exact's row-tail component as soon as it includes the earlier exact's. The unchanged-column direct sets also shrink as original lambda increases in a fixed column. Hence among exacts after first locked p, any source lying at/after both an active row frontier and an active same-column frontier is automatically active. Before first p use separate frontier (native component absent); crossing first p may introduce additional reachable sinks and is not claimed automatically active. If one permits additional q-specific genuine lock choices, row nesting must be rechecked, not assumed.

These cut/closure reductions remain valid irrespective of mixed locked/unlocked source multiplicity, since no one actual credit, including an in-row double or prior reserved vacancy, can contribute capacity twice. They do not by themselves prove every closed cut's capacity. Neutral reserve flow has finite shared activation capacities, absent from these simplified forms: to include it one must retain its internal nodes in a general mincut or find a separate eliminating argument. Do not use the current formulas for that coupled case without proof.
