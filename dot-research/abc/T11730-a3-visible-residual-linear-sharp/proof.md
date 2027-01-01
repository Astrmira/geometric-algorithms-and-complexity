# A3 residual-crossing tax still has sharp linear order even if every unrestricted edge avoids all compulsory edges

For each integer m≥1 there exist rational planar stocks with n=2m+4, no three collinear, unique true nearest neighbors (all distance ties removable), and unique unrestricted strict-navigation optimum G_U such that G_U is F-compatible (no edge crosses any compulsory nearest edge), cycle rank β=m+1, and
(C−W0)/(V−W0)=(C−W0)/(U−W0) → (m+2)/2=(β+1)/2.
Here V is the F-compatible unrestricted optimum of a3-compulsory-visibility-tax, C the plane optimum, U unrestricted optimum, W0 the length of full nearest graph F. This proves Θ(β) worst-order residual crossing tax even in F-compatible regime; a universal constant independent of β is false. Crucially the barrier now is not compulsory nearest, and the proof must show every plane navigation still erects a barrier of its own.

## Construction

Use all coordinates and definitions of a3-cycle-tax-leading-one-lower (same ranges, all proved strict comparisons), but add actual site b'=(ε²/4,5/4):
a=(0,0), b=(0,1), d=(2ε,3ε²/2);
r_i=1+i(i−1)/(m(m−1)) for m≥2, r_1=1 for m=1;
T_i=10*3^(i−1), α=1/10, γ=1/(4T_m), K_i=1−2T_iγ, A_i=T_iα−K_i r_i,
c_i=(−r_i ε,(αr_i+γr_i²)ε²), t_i=(A_i ε,T_i).

Take positive rational ε sufficiently small for this fixed m. The nearest edge set is now precisely the two disjoint trees:
- c_m,...,c_1,a,d chain;
- b,b',t_1,...,t_m chain.
The old local nearest orders are unchanged (all new external lengths have positive limits). b and b' are uniquely mutually nearest (length→1/4 vs any local or top much larger). t_1 uniquely nearest b' by height; remaining top nearest previous. Thus F has n−2 edges and specifically ab is NOT in F.

For each top target t_i, the old local comparison remains unchanged: among locals a,d,c_1,...,c_m, d uniquely closest, and c_i uniquely closest among all others. Thus the row c_i→t_i has precisely one strict local helper d, while d→t_i needs an external helper.

For target b, a still uniquely closest local, as in the old proof: c_i excess leading coefficient (1−2γ)r_i²−2αr_i>0, strictly increasing with r_i; d excess coefficient1. In fact the only strictly improving helpers for a→b in the entire stock are b and b': both have distance to b<1, all other locals are farther, and all t_i much farther. For target b', replace old local b coefficient by (1−(5/2)γ)r_i²−(5/2)αr_i (the x perturbation contributes only O(ε³)), still positive and strictly increasing for r≥1; d excess coefficient1/4. Hence a uniquely closest local to b' too, d→a and c_i chain toward a strictly improve.

## Two actual strict navigating graphs and geometry

Define U candidate residual {ab,db} ∪ {c_i d}, C candidate residual {ab,db} ∪ {c_i b}. With F both serve every row. For top targets, old proof applies to local sources (d→b, a→d, c_i→d or b); b→b'→t_1 upward, all top chain steps toward the target strictly improve. For b or b' targets, local chain goes toward a, then a→b; b/b' mutual. For local targets, old local chain navigates, b→a, b'→b, top chain downward through b'. All these strict comparisons hold by squared distance leading coefficients or limiting vertical gaps.

The C candidate is plane as before: local c_i fan to b lies strictly above all relevant consecutive c-chain chords, avoids a-d on other x side; b-d and b-a share b; upper F chain begins at b and strictly rises. Nonincident lower edges are strictly disjoint. For U candidate, the only needed claim is F-compatibility, not planarity: each c_i d chord lies strictly above the convex quadratic graph y=−αε x+γx² for intermediate x between its endpoints (at d the actual height is strictly above that graph), so cannot cross any c-chain edge or c_1 a on the overlapping x interval. At x=0 the chord has positive height and at d shares endpoint, hence lies strictly above a-d in 0<x<2ε. All upper F edges have heights≥1, disjoint from c_i d. The two original ab and db segments also do not cross either F chain (except their own shared endpoints). Thus every U edge avoids F.

On the other hand EVERY possible a→b improving edge is ab or ab', and both properly cross every c_i d. For ab this is old opposite x signs and positive crossing height O(ε²). For ab' the segment starts at a and has x=(ε²/5)y; its x at the low fan height O(ε²) is O(ε⁴). The fan endpoints have x=−Theta(ε),+2ε, heights positive O(ε²). Accordingly signed side orientation relative to ab' is strictly opposite, and the crossing lies at a positive height O(ε²)<5/4, so proper.

Any accidental GP degeneracy can be removed by arbitrary small rational perturbation preserving all these finite strict predicates (including all nearest orders), actual nonincident separations of plane candidate, and unavoidable proper barrier crossings. The native polynomial banks happen to have no identically zero triple determinants. Perturbation can tend to zero arbitrarily faster than ε. Thus exact rational GP stock exists and all ties can also be removed.

## Unique optima and limiting price

Every graph pays F and must buy a→b improving edge, whose unique cheapest is ab (candidate alternatives ab' longer). Every graph must buy d→t_1 external edge, unique cheapest db (limiting length1 vs b' 5/4 or top≥10). Every graph must satisfy individual c_i→t_i row using d or an external helper, unique cheapest c_i d (length tends to0 vs external ≥1). These required extra edges are mutually distinct per indicated source, because their possible endpoints exclude each other's source alternatives, except c_i d itself cannot pay d's external row. Therefore sum of these independent exact minimum prices is a lower bound, U candidate attains it and is unique. Since it is F-compatible, V=U.

In every plane graph the first row still requires ab or ab', so all c_i d prohibited. Individual c_i matching row hence requires external helper; unique cheapest c_i b (limit1 vs b' 5/4 or top≥10). Again all these requirements are distinct, C candidate attains the sum of minima and is unique.

Consequently β=(n−2+m+2)−n+1=m+1. Residual U=|ab|+|db|+Σ_i|c_i d|→2, C=|ab|+|db|+Σ_i|c_i b|→m+2. Ratio tends to (m+2)/2. This is an actual family of global optimizers, not a fixed-original-edge-preserving artifact, and both residual opt and plane graph possibilities allow dropping/changing the barrier if possible: row a→b prevents every such escape.

## Exact polynomial control

check.js checks first nonzero coefficient signs over integer-scaled ε-polynomials on m=1,2,3,4,5,8,16,32,64. All 47,956 ordered graph rows, 23,978 nearest comparisons, 5,630 local target-order checks, 34,932 actual U/F pair visibility tests, 270 unavoidable external barrier crossings, 5,774 external minimum-price comparisons, and 26,199 actual C plane pairs pass. Zero identically collinear triples. Native display ratio limits only; all-m and sufficient ε supplied by proof.
