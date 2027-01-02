# Double-sided critical-box flow and exact pair-bucket rank cut

## Scope and notation

A finite stock of n roots has real scores (a_x,c_x,d_x) of sum zero, with no repeated coordinate in any of the three stages. For role r modulo 3, let L_r(s,t) be the maximum length of an ordinary increasing chain in input stage r and output stage r+1 in the rectangle input ≥ s, output ≤ t. Use the previously proved unit critical-arc expansion of this table: L_r(s,t) counts the critical arcs e=(u,v) with u≥s and v≤t; their input and output coordinates are distinct within each role. For each triple e0,e1,e2, form l=(v2,v0,v1) and h=(u0,u1,u2). There is a coordinatewise-overlap box B=[l,h] when l≤h. It is plane feasible exactly when also sum(l)≤0≤sum(h). Previously established exact volume identity: V, the number of positive integer simultaneous-degree cells over real zero-sum cuts, equals the number of plane-feasible critical triples. We use that identity here.

All the definitions and rank formulas below except the zero-sum transfer work for arbitrary three total orders on the same finite root set; actual coordinates can there be replaced by ordinal ranks. In particular, arbitrary order data do not need to be geometrically realizable.

## 1. One-step path certificates and exact Hall cuts

For every coordinatewise-overlap box B define two sets of labels
    L_B = {x: l_B ≤ z_x componentwise},
    H_B = {y: z_y ≤ h_B componentwise}.
These need not contain the same root. If both are nonempty, actual additivity immediately gives sum(l_B)≤0≤sum(h_B), hence B is genuinely plane feasible.

Build the directed network with source s, n distinct left root copies, one in and out node for every overlap box, n distinct right root copies, and sink t. Edges s→left x and right y→t have capacity 1. A box in→out edge has capacity 1. Edges left x→B_in for x∈L_B and B_out→right y for y∈H_B have capacity M=n+1. A flow of value n decomposes into n root-to-root paths via distinct boxes, so the actual volume V≥n. This proves a sufficient condition, not the universal existence of the flow.

For arbitrary X,Y subsets of roots define
    N(X,Y)=#{B:L_B∩X≠empty and H_B∩Y≠empty}.
The exact minimum cut is
    min_{X,Y} (2n−|X|−|Y|+N(X,Y)).
Indeed a cut of value at most n never cuts a capacity-M edge. Prescribe X as the left roots on the source side and Y as the right roots on the sink side. Root edges contribute 2n−|X|−|Y|. The left neighbors in X force the corresponding box-in to the source side; right neighbors in Y force the box-out to the sink side. A box contributes a unit iff both conditions hold, and otherwise its two nodes can be placed together without cost. Thus max-flow/min-cut gives the following exact Hall condition for the new proof method:
    N(X,Y) ≥ |X|+|Y|−n for all X,Y.
Integrality yields actual unit paths. This is different from demanding one common root in both sets at a box. The latter stronger own-cut condition fails on the exact five-root fixture in the checker.

## 2. Exact pair-bucket rank formula

Fix role 0 and a pair of other arcs g=(C,D) of role 1 and h=(E,A) of role 2. Their common coordinate overlaps iff D≤E. For source set X and sink set Y put
    c_X=max { c_x : x∈X, a_x≥A, d_x≥D },
    a_Y=min { a_y : y∈Y, c_y≤C, d_y≤E }.
If either set is empty, the bucket contributes zero. Otherwise the compatible role-0 arcs f=(u,v) are exactly those satisfying
    u ≥ max(A,a_Y),   v ≤ min(C,c_X).
Proof: the three box lower coordinates are (A,v,D); existence of a left witness means a_x≥A, d_x≥D, c_x≥v, which is precisely v≤c_X. The upper coordinates are (u,C,E); existence of a right witness means u≥a_Y. Remaining coordinate overlaps are A≤u and v≤C. The critical arc expansion gives the exact bucket count
    L0(max(A,a_Y),min(C,c_X)).
Summing this formula over all fixed other-arc pairs with D≤E gives exactly N(X,Y). The two other cyclic versions follow identically. This identity needs only three total orders, not score additivity.

In actual additive geometry c_X≤−A−D and a_Y≥−C−E. The bucket rectangle is therefore contained in the genuine canonical plane rectangle
    input ≥ max(A,−C−E), output ≤ min(C,−A−D).
This last numerical comparison must not be used in the arbitrary-order model.

No universal proof of the rank-sum Hall lower bound is asserted. The exact replay includes all subset pairs on bounded small actual stocks and deterministic exploratory controls on unrestricted and pair-consistent orders. The latter pair-consistent order generator fixes stage 0, chooses stage 1 arbitrarily, then uses a topological ordering for stage 2 that reverses every pair agreed by 0 and 1. Each pair then has exactly one ordinary role, but the orders need not be additive.

## 3. Optional multistep path strengthening

One may add a directed capacity-M edge B_out→B'_in whenever l_B'≤h_B componentwise. Any root-to-root directed path through one or more boxes contains at least one genuinely plane-feasible box in actual geometry: the first lower sum is ≤0 by the source witness; if its box is infeasible its upper sum is strictly negative, which forces the next lower sum negative. Inductively, if all boxes on the path are infeasible the final upper sum is negative, contradicting the right root witness. Unit box capacities ensure that n integral flow paths use n distinct genuinely feasible boxes (choose one from each path). This is also merely a sufficient condition. The single-step theorem and its exact cut/rank formulas do not need this optional extension.

## 4. Exact controls and open target

Run node check.js. The checker recomputes chain tables by dynamic programming, arc mixed differences, independent actual plane degree-body identity, overlap boxes, flow, all relevant small subset cuts and all three bucket formulas. A five-point actual integer-score fixture has seven feasible boxes; roots 2 and 3 have only one common-choice raw own-cut box among them, but the new one-step flow has value five. The displayed coordinates are (a,y), where c=y−a and d=−y.

The 2,001 actual integer-score stocks, including this fixture, give no flow counterexample. A further 30,000 pair-consistent abstract order stocks and 10,000 unrestricted abstract triples of total orders also give no counterexample. These finite tests are neither proof nor complete classification. The possible pure-order theorem that every triple of permutations has one-step flow n is a conjecture. A weaker actual additive version would directly imply V≥n. The exact Hall/rank identity isolates the missing statement without asserting either conjecture as solved.
