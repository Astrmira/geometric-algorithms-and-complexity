# A3 sharp defect-deficit threshold 2 for tied divergence (even compulsory nearest tree)

The preceding geometric cycle-basis results give a bound depending on beta for every strict navigation graph whose defect deficit Delta=2 beta-q is 0 or1, with genuine nearest ties allowed. The previously known five-site tied divergence had Delta3 and compulsory nearest cycles. This packet proves that already **Delta2** is enough for arbitrarily large residual planarity price at fixed cycle rank2, even with a compulsory nearest SPANNING TREE and unique length optima. Consequently the minimum possible defect deficit enabling an unbounded tied residual ratio at some fixed beta is exactly2. No assertion of divergence for each larger Delta or each higher beta is needed for this threshold statement.

More precisely there is a seven-point rational, no-three-collinear family with exactly one site selecting two tied nearest neighbors, all other nearest choices unique, whose unique unrestricted optimizer G has beta=2, q=2, Delta=2 and whose compulsory nearest set F=G minus the two bad edges is a spanning tree. Its unique plane optimizer has residual ratio asymptotic to 2/(11 epsilon), diverging as epsilon->0.

## 1. Exact coordinates and nearest ties

Let epsilon>0 rational sufficiently small, denote seven stations

a=(0,0), b=(0,1),
d=(2 epsilon/(1+epsilon²), 2 epsilon²/(1+epsilon²)),
c=(-epsilon,epsilon²/4), t=(epsilon/10,3),
u=(5 epsilon/2,epsilon²), r=(6 epsilon,-10).

The rational circle parameterization of d gives |bd|=|ba|=1 EXACTLY, not an approximate tie. All other stations are strictly farther than1 from b: c squared distance 1+epsilon²/2+epsilon^4/16, u squared distance 1+(17/4)epsilon²+epsilon^4, t and r distant. Thus b selects precisely a and d, a genuine two-nearest tie. Among local bottom stations the distances have positive first-order epsilon coefficients:

ac~epsilon, ud~epsilon/2, ad~2epsilon, au~(5/2)epsilon, cd~3epsilon, cu~(7/2)epsilon.

Therefore a and c uniquely select each other, d and u uniquely select each other, and the remaining t uniquely selects b. To verify r uniquely selects u, compare squared distances of other bottom vertices to r against a. Divide differences by epsilon² and take limits: 
d: 4 - 24 + 40 =20,
c: 1 +12 +5=18,
u:25/4 -30 +20=-15/4,
a:0.
These limits follow from |p-r|²-|a-r|²=|p|²-2 p dot r and the stated rational d. Thus u uniquely closest among bottom; b,t have large strictly greater distances to far downward r. For sufficiently small epsilon the exact compulsory set is precisely

F={ac,du,ab,db,bt,ur}.

These six edges on seven stations form a spanning tree (path c-a-b-d-u plus the two terminal leaves t,r). In particular F has no cycle, despite the exact nearest tie at b.

## 2. Critical true residual rows and actual feasible optimum

Consider G_U=F union {au,dc}. For top target t, again compare squared distances relative to a:
c:  -(3/10)epsilon²+epsilon^4/16;
u: -(1/4)epsilon²+epsilon^4;
d: -(42/5)epsilon²/(1+epsilon²).
These are exact; d is closest local among a,c,d,u, and c strictly closer to t than either a or u. Thus the only locally improving helper for row c->t is d; the only other actual candidates are b or t, whose purchase is length at least about1. Similarly the only local improving helper for row a->r is u, by the preceding limit comparison (d and c fail), and other candidate is r itself (b,t farther to r). These two rows demand respectively dc and au if one avoids expensive new edges.

G_U indeed navigates every ordered row:
- Among the four bottom local stations c,a,d,u, the local distances have the strict first-order orders indicated above. Edges ac,du,au,dc pay all ordered local rows: a toward d via u (u-d short), c toward u via d, d toward a via c, u toward c via d; the other relevant rows direct or improve via their nearer local neighbor.
- Toward b, c uses a, u uses d, and a,d direct. Toward t, a,d use b, c uses d as shown, u uses d since d strictly closer to t. Toward r, c improves via a, d via u, a via u, all by the same limiting r orders; u direct.
- Source b improves toward any bottom target via a or d since each bottom distance is O(epsilon) and b-bottom distances tend1; b toward t direct and toward r via a (vertical gap decreases). Source t improves toward any bottom target, b, or r via b (vertical gap decreases); source r similarly improves toward any bottom target, b or t via u (vertical gap decreases). All these comparisons have explicit strict limiting margins at scale1 or epsilon and survive small epsilon.

Thus G_U is strict navigating, residual cost |au|+|dc|~(11/2)epsilon. Every feasible graph contains F. For the two critical rows above, the only alternatives to au,dc purchase an edge of length bounded below away from0 (ar, cb or ct), larger than the whole proposed residual cost for sufficiently small epsilon. Hence both cheap residual edges must be in any unrestricted optimum. Positive lengths and actual feasibility prove **unique** G_U.

Its cycle rank beta=8-7+1=2. Both new residual edges are open-lune defects: au has witness d since |ad|~2epsilon<|au|~2.5epsilon and |du|~.5epsilon, and dc has witness a since |ac|~epsilon and |ad|~2epsilon<|dc|~3epsilon. All F edges are RNG-good because selected nearest by an endpoint (ties still allow no strictly improving lune witness). Thus exactly q=2 and Delta=2 beta-q=2. Both bad edges internal to the same five-station cyclic block {a,b,c,d,u}; t and r are genuine attached bridges. The good subgraph of that block is the path c-a-b-d-u, so beta_H=0 also, not just F being forest.

## 3. Actual unique plane optimum and divergence

The segment cd properly crosses compulsory ab: c has negative x, d positive x, both y strictly between0 and1, so their crossing at horizontal coordinate0 is strictly inside the segment ab. Thus plane navigation forbids dc and the critical row c->t requires cb or ct. In particular every plane optimum pays residual length at least |cb|->1, already proving divergence relative to U's residual O(epsilon).

There is also a simple exact plane optimum G_C=F union {cb,ad,au}. It pays all rows: compared to previous G_U, c toward d,u now uses a (a-d/u shorter); d toward c uses a, and d toward a direct; c toward t now uses b. Every other row is unchanged (including a->r via u, d/u->t via b or d, c->r via a). All comparisons strict for small epsilon as above.

Check geometry. cb lies in x<=0, shares b with ab/bt and c with ac; nonincident low edges lie at positive x or near bottom, so no crossing. ad and au both emanate from a into x>0, and du joins their other endpoints. Check the only nonincident low/right pair au and db directly by x-range. On their overlapping x-range, on 0<=x<=d_x the line db has y>=d_y~2 epsilon², whereas au's y=(2/5)epsilon x<= (4/5)epsilon². Edge ad only shares d with db; du shares d/u; all local triangle pairs noncrossing. Edge ur starts at u and goes down/right (x>u_x for its interior), outside the other low edges. bt entirely higher and same central vertical-reaching region, sharing b with cb/db/ab. Thus actual plane graph, nonincident edges disjoint.

Plane optimum must retain cb (rather than ct, since |ct|->3 whereas candidate residual ->1), and au (critical a->r would otherwise require ar length->10). Also d->c has F neighbors b,u neither improving, and only local a or c improve; dc forbidden and external t/r too far, so requires ad. Consequently every plane optimum must buy precisely these three candidate edges, and G_C is feasible, giving unique minimum by positive other costs.

Therefore
U-W_0=|au|+|dc|~(11/2)epsilon,
C-W_0=|cb|+|ad|+|au|~1,
and epsilon (C-W_0)/(U-W_0) -> 2/11.
This is actual ratio divergence at fixed beta2 and Delta2; all optimality comparisons account for compulsory long tied edges rather than treating them as optional.

## 4. Geometry matches the new deficit quotient obstruction

Both bad edges have small witness cycles in their near-bottom four-station cyclic support:
a -> u -> d -> c -> a.
For au with witness d, the decreasing path d->a can use c and d->u direct; for dc with witness a, a->d can use u and a->c direct. Thus both short witness cycles coincide in incidence vector. Here H is spanning tree in the cyclic block and greedy merge count0 (c(H)=1); both defects unassigned. Contract the near-bottom witness patch {a,c,d,u}. The remaining actual quotient of the cyclic block has two vertices (b and that patch), with two parallel original RNG-good edges ab and db of length1. It is exactly the residual rank-one good-edge skeleton predicted possible at defect deficit2. Its geometric scale is long relative to the short defect patch, and the forced tied long edges create the unbounded repair tax. This supplies a real obstruction to trying to claim the adaptive unused witness family always mutually independent or that every Delta2 block's patch quotient collapses. The adaptive Delta1 proof remains valid.

Combining the verified geometric diameter and length bounds for Delta0 and Delta1 with this explicit family proves the stated minimum possible deficit2 threshold: no unbounded tied residual ratio for fixed beta while Delta<=1, but possible already at beta=2,Delta=2, even with compulsory nearest tree and H forest. This is a stronger distinction than the earlier minimal tied cycle-rank threshold alone.

## 5. Exact rational GP controls, no tie-breaking perturbation

At epsilon=1/K choose common integer scale S=20 K²(K²+1) (or any multiple) so all seven coordinates integral. The code uses exact BigInt, verifies b's exact equal nearest distances and absence of all other nearest ties, F spanning tree, all original rows and critical local helper sets, genuine cd/ab crossing, exact open-lune count2, and exhausts all 2^15 subsets of edges not in F. It separately proves unique U and unique C with rigorous integer-square-root intervals (denominator10^9) and confirms every plane feasible graph must pay cb or ct. 
For K=10,20,32,64,100,1000,10000 all seven banks are genuinely no-three-collinear without any perturbation (ties deliberately maintained). This property holds for sufficiently small epsilon: each triple orientation is a rational function with polynomial numerator; since every numerator is nonzero at one exact K, none identically vanishes, and there are only finitely many possible positive roots. Thus no geometry issue near epsilon0. No generic perturbation that might destroy b's tie is needed.
Native exact totals229376 masks,103936 feasible unrestricted and103929 strict competitors,1008 plane feasible and1001 strict plane competitors,294 original strict rows (candidate plane checked by exhaustive row/cross tests),7 exact intended nearest ties,238 strict nearest comparisons. K=10000 lower ratio>1818.18 merely from |cb|, exact full optimum ratio>1819.000008. Analytic proof establishes divergence, not extrapolation.  