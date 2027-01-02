# Multi-row nonlost budget at genuine additive prefix records

Use the exact minimum-layer trim and lost-cell residual of the companion packets, in unit weights. Fix role0 increasing (a,c); A=MinOrd_0(S), sorted increasingly in a and decreasing in c, m=last A root, B=S minus A. The new loop wedge W_m is a<=a_m, c>=c_m. Its positive pair degree body K uses roles1,2. L is the disjoint union of old-arc lost cells K_B(e) minus K_S(f); each lost cell's canonical pair-degree cut in S lies inside its shrink interval (u',u] between consecutive A inputs, with c above the corresponding arc output. We have L⊂K and exact deletion difference V(S)-V(B)=|K|-|L|+G, G>=0. The entire q=1 row is free of loss and has g1(S) cells.

Let x_1,...,x_k be the strict d-prefix records of the A sequence: d_(x_j) is greater than d for every preceding A root. There is at least one record, the first A root. For each j let b_j be the largest positive role1 degree p achievable together with role2 degree at least one at a true cut in W_m with a<=a_(x_j). Equivalently the row-p capacity F_p(a_(x_j)) defined below is positive iff p<=b_j.

Then the following unconditional lower bound holds:

    V(S)-V(B) >= g1(S) + sum_{j<k} b_j.

Moreover every b_j admits the exact local form

    b_j = L1_S(c_(x_j), d_(x_j)),

the ordinary role1 chain rank at that actual record root's cut. In particular it is at least the longest decreasing-d subsequence length of A up through that record (with A ordered by increasing a). The mirrored ordinary maximal-layer bound is obtained by signed reversal of cyclic stage order.

## 1. Record roots are true global F-maximal labels

Every B root has an A ordinary predecessor with smaller a,c and hence strictly larger d. Consequently, for any A prefix record x_j, every stock root with a<a_(x_j) has d<d_(x_j): for a preceding A root this is the record property; for a preceding B root use its A predecessor of still smaller a and larger d. It follows that the d-prefix records of A are EXACTLY the global F2-maximal roots (F2 dominance means increasing d, decreasing a). No B root is F2-maximal because its A predecessor dominates it, and a nonrecord A root is dominated by earlier A. This also identifies them as the intersection of the ordinary-minimal role0 frontier and ordinary-maximal role1 frontier: the forbidden competitor with a smaller and d larger is, according to the sign of its c difference, either an ordinary0 predecessor or ordinary1 successor. Distinct scores rule out equality side cases.

At any cut in W_m with a<=a_(x_j) and L2>=1, a role2 witness root must have a_root<=a<=a_(x_j) and d_root>=cut d. The preceding-record property, including the record itself, implies cut d<=d_(x_j). Therefore cut c=-a-cut d>=-a_(x_j)-d_(x_j)=c_(x_j). Every role1 chain at that cut stays eligible at the record's own cut (smaller c threshold, larger d threshold). Conversely at the record x_j itself, role2 is positive and W_m is active since A is an F0-chain ending in m. This proves the exact formula for b_j. At x_j every preceding A root is role1 eligible (its c is larger, d smaller); a decreasing-d subsequence in their increasing-a order is an ordinary role1 chain upon reversal. This proves the lower bound by prefix LDS.

## 2. Every activated row earns one nonlost cell at every later record

For fixed p>=1 define F_p(t) as the maximum nonnegative q such that (p,q) is attainable at an actual cut in W_m with a<=t, assigning zero if no positive q. F_p is nondecreasing, integer, and finite. All q levels in its initial segment 1..F_p(t) have canonical S min a<=t within the W_m restriction: whenever a cell of K has some witness in W_m, its global simultaneous min-a,max-c canonical pair witness also lies in W_m and realizes the minimal input threshold. In particular a lost cell's canonical cut has precisely its minimal threshold, and no lost cut lies at any A input.

At record x_j, every root with a<a_(x_j) has strictly smaller d, as established above. If a pair (p,q) has any witness cut in W_m with a<a_(x_j), every root in the chosen role2 chain has a_root<=cut a<a_(x_j), hence d_root<d_(x_j). Append x_j to that chain. Change cut a to a_(x_j) while retaining the same d, so c decreases and role1 p remains eligible. Role2's d input stays, and its a output increases exactly to the appended root, so the new length q+1 is realized. Also the new c=-a_(x_j)-old d is >c_(x_j)>=c_m, because the old positive role2 chain had input d<=its first root's d<d_(x_j). Therefore the new cut is truly inside W_m.

Between consecutive records, all lost q levels of a fixed p whose canonical min a lies in that interval are distinct and strictly greater than F_p at the preceding record. If there are l such losses, the largest q is at least F_p(prev)+l. Its canonical cut precedes the next record. Appending that record as above yields F_p(next)>=F_p(prev)+l+1. If l=0 and the row was already active at the previous record, append the next record to a witness for F_p(prev), obtaining the same increase by one. If this is the first record at which the row is active, and l=0, its F_p is at least 1, which again gives one new nonlost cell. If it first activates with l>0, the largest such loss has q>=l, and appending gives >=l+1. For the first record the same argument holds starting at F_p=0 and no losses before the globally smallest A input (indeed globally smallest stock input). In all cases the safe count F_p(t) minus the number of lost q levels with canonical min a<=t gains at least one when proceeding to a record where the row is active. The safe count never decreases elsewhere because lost q levels are a subset of the initial segment of newly realized degrees.

Hence each record j contributes one new nonlost cell to every p<=b_j. The b_j are nondecreasing by definition. After the last record the safe count for each such row cannot decrease. Rows p>b_k that occur in K still have their q=1 cell safe (by zero-loss-axis), and there are g1(S)-b_k of these. Summing disjoint row counts yields

    |K\L| >= sum_j b_j + (g1(S)-b_k)
           = g1(S)+sum_{j<k} b_j.

The exact residual adds G>=0, proving the claimed deletion bound.

## 3. Consequences and limitations

If the non-prefix-record entries of the A d-permutation form a decreasing subsequence, let k be the number of records. The longest decreasing subsequence has length at least |A|-k+1: prepend the record immediately preceding the first nonrecord, which is larger than that nonrecord and hence than every later nonrecord. (If there are no nonrecords, use the previously proved complete chain case, or the present record bound with k=|A| and all b_j>=1.) Consequently

    V(S)-V(B) >= g1(S)+k-1 >= |A|.

This strengthens whole-layer deletion to a true permutation hook subclass, including increasing-prefix/decreasing-suffix mountains and more general interleaving of rising records with decreasing nonrecords. No general whole-layer deletion claim follows.

A minimum unit counterexample would need every minimum layer strictly larger than its full computed local-record bound, and similarly every maximum layer using the signed mirror. Do NOT confuse this exact local b_j with just its weaker prefix LDS lower bound. The latter pure-permutation condition need not alone settle all stocks: an independently supplied actual six-root scope witness (a,c scores with d=-a-c) is
    (-226707,-549959),(-937121,-227014),(-25807,-1056848),
    (258516,807519),(314121,341653),(451962,269982).
Its three global ranks are (2,2,2), minimum-layer sizes (3,4,3), maximum-layer sizes (3,3,4); the six conservative bounds using prefix LDS are respectively minimum (2,3,2) and maximum (2,2,3), all below the corresponding sizes. This is only a scope warning against an insufficient conservative universal peeling condition, not a count counterexample or an assertion about the stronger exact local budgets, which are checked separately. Keep no-overlap, all-loop, and complete shell constraints separate.

## Exact replay
check.js reuses the companion trim checker with direct pair-degree and canonical-equivalent restricted wedge enumeration. It verifies the exact b_j local ranks, genuine F2 maxima correspondence, actual deletion difference and nonlost cell counts against the bound, the hook subcase, and signed reflected comparisons/real scope banks as noted in expected.json. The controls are finite audit of an analytic proof, not a proof of an unrestricted peeling conjecture.
