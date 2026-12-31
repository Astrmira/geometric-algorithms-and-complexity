# Five-site nearest-tie divergent residual tax; minimal point count and cycle rank

Let ε>0 be sufficiently small and rational. Take actual distinct sites:
a=(0,0), b=(0,1),
d=(2ε/(1+ε²), 2ε²/(1+ε²)),
c=(-ε, ε²/4),
t=(ε/10,3).
Graph labels for checker are a=0,b=1,d=2,c=3,t=4.

These points are in general position (no three collinear) for all sufficiently small ε; hull order c,a,d,t with b strictly interior. To verify by leading determinants: orientation of c,a,d is +5ε³/[2(1+ε²)], all other successive or increasing hull triple orientations positive order ε. For edges c→a and a→d, b lies strictly inward (determinants ε and d_x respectively); for d→t and t→c, leading inward determinants are +4.1ε and +1.9ε. Non-hull triples: through a,b, third vertex has nonzero x; b,c,d has leading +3ε; b,c,t leading −1.9ε; a,d,t etc nonzero leading ±constant ε. Exact replay checks all 10 triples and hull halfplane comparisons at six scales.

## Nearest forced set and exact residual optimization
The distances b-a and b-d are exactly 1: d is on rational unit-circle parametrization about b. Distance squared b-c =1+ε²/2+ε⁴/16>1, and b-t tends to2 (distance). Thus a,d are b's tied nearest neighbors. Local points have short nearest choices: a,c mutual nearest, d nearest a, as x-gap leading ε,2ε,3ε. t nearest b (distance tends2 vs3 to other sites). All these except the one required tie are strict. Therefore forced nearest-edge set F={ac,ad,ab,db,bt}. This includes both tied nearest choices at b and is forced by strict navigation: row from a nearest station toward its target site has no other strictly closer helper.

Every row except c→t is covered by F for small ε, as can be checked directly:
- a adjacent c,d,b; t via b.
- c adjacent a; towards b or d via a (a-b=1<c-b and a-d<c-d).
- d adjacent a,b; to c via a, to t via b.
- b adjacent a,d,t; to c via a.
- t adjacent b; all outside targets via b.
The remaining row c→t has possible helpers only d,b,t, not a. Indeed
|ct|²−|at|² = −3ε²/10+ε⁴/16 <0,
while |dt|²−|at|² = −42ε²/[5(1+ε²)] < |ct|²−|at|².
Also b, t improve c toward t by fixed limiting distances (2 and0 vs3). Among associated edge lengths |cd|→0, |cb|→1, |ct|→3, strict ordering for small ε. Thus every navigating G includes F plus one of cd,cb,ct; F+cd pays all rows, uniquely cheapest, so U−W0=|cd|. It has 6 edges on 5 vertices, β_*=2, sole bridge bt (remaining four vertices have two independent cycles).

The compulsory edge ab properly crosses cd: c_x<0<d_x, both c_y,d_y strictly between0 and1, intersection with x=0 internal to both. Thus any plane graph's c→t row requires cb or ct. F+cb is plane (fan edges at b, ac and ad on the hull, no other crossings) and pays all rows, uniquely shortest plane graph because |cb|<|ct|. Therefore
C−W0=|cb|, and (C−W0)/(U−W0)=|cb|/|cd|∼1/(3ε)→∞.

This proves a fixed-five-site, fixed-cycle-rank-two divergent tie counterexample, with exactly one nearest distance equality required at b (nonnearest ties not important), even no collinear triples and one interior site. It contradicts any uniform length tax depending only on cycle rank if nearest ties allowed, but agrees with unique-NN linear tax theorem.

## Sharp minima in n and β
Cycle rank 0 has exact unrestricted=plane MST equality, and the newly proved cycle rank1 theorem bounds residual price by 12 even with ties and arbitrary attached bridge trees. Thus β_*≥2 is necessary for an unbounded residual ratio, and this family attains β_*=2. Point count n=5 is also minimal in the original GP plane model for such a divergent family: n≤3 has no proper crossing; for n=4, if any crossing then the four sites in convex position, whose U=C (even distance ties) is the already established exact four-site convex result in monograph chapter 19-length-cases.tex. With an interior point four sites have no possible proper crossing at all. This minimal n statement invokes that existing convex theorem; no new LRA classification proof here.

## Independent exact controls
check.js uses ε=1/K and common integer scale S=20K²(K²+1). Every coordinate integer and all distance/orientation predicates BigInt; six banks K=10,20,100,1000,10000,1000000. At each all nearest ties and F exact, all 20 rows tested, precisely one row unmet by F, its three improving choices exact, unique smallest permitted edge, all F/U/C crossings, hull/interiority and bridge/cycle rank certified. Output ratioApprox only display; exact inequalities involve squared integer lengths. At K=10^6 ratio≈333333.33333358. No limit inferred from finite experiments; proof above supplies asymptotics and exact optimality.
