# A3/A2: actual Euclidean-length and unit-price LP nonintegrality at the isotropic band equality endpoint

## 1. A stronger physical boundary example

The preceding strict-Q forest-quotient theorem establishes exact original LP integrality, including actual Euclidean-length and unit-edge-price objectives, below the isotropic spread threshold. At equality max||p||²−min||p||²=h²/2, the previous four-pole construction gave the sharp 4/3 LP ratio for freely chosen positive prices.

Here give a genuinely DIFFERENT 12-site exact equality-endpoint stock whose LP is nonintegral even for the actual Euclidean lengths, and whose residual unit-price gap is exactly the sharp 4/3. Thus the integrality transition is not merely a separate-price artifact. We calculate both true optima analytically. For this particular example the plane integer optimum is unchanged, so it is not a crossing-price gap at the endpoint.

## 2. Exact algebraic three-pole stock

Choose h=1 and a rational inner radius b>2 (in the explicit controls b=(G²+1)/(8G), integers G≥16). Let v=1/(4b), u=√(1−v²)>0; in the controls take v=2G/(G²+1), u=(G²−1)/(G²+1) so both rational. Start with the three nearby sites
    E=(b,0), S_+=(b−v,u), S_-=(b−v,−u).
Rotate this triple about 0 by 0, 120°,240°, and ALSO include the inner antipode P=−E for each of the three rotated poles. Do NOT put any satellites on these three antipodes. This yields exactly twelve distinct planar sites: six inner-circle points at angles multiples of 60° (three E alternating with three P) and six outer-circle satellites. Every coordinate lies in Q(√3) for rational b,u,v. The 120° rotations are exact with cos=−1/2 and sin=±√3/2.

Each satellite has distance one to its own pole, and squared radius
    (b−v)²+u²=b²−2bv+1=b²+1/2.
All closest-pair distance equals one. In detail the two satellites in one cluster have distance 2u>1; different pole clusters have center distance √3 b and satellite offsets at most one, so intercluster distances are≥√3 b−2>1 for b>2. Any P is at least b from every E, so any P-to-satellite distance≥b−1>1. Different P have distance √3 b>1. Thus the global minimum is h=1 and exact squared-norm spread is h²/2, entirely inside the equality-endpoint class. By its exposure theorem all sites are strict convex vertices, and polar angle order is the actual hull order. Since b>2, each satellite is close enough in angle to its own pole that the clusters do not overlap in cyclic order; between consecutive E clusters stands a single intervening P.

## 3. ALL forced edges are precisely the actual rim cycle

Each E has exactly its own two satellites at minimum distance one; each satellite also has its own E as its unique nearest other site (all other distances >1). Consider the P at angle 60° between E at angles 0° and120°. The closest satellite of the angle-0 cluster is S_+, and its squared distance is
    L_b² := ||S_+−P||²
           = b²+3/4−√3 b u < b²,
since b>2 and u=√(1−1/(16b²)). This follows from P=(b/2,√3 b/2), b v=1/4. By reflection about the 60° line, the adjacent satellite of the angle-120° cluster is tied at the same distance. The two farther satellites of those clusters instead have distance² b²+3/4+√3 b u>b². All other P and E coordinates have distance at least b from P (inner regular hexagon); the satellites of the remaining, opposite E cluster have distance at least 2b−1>b. So the two neighboring satellites are EXACTLY the nearest to P. Rotational symmetry gives this fact for every P.

The forced nearest edge union F is therefore precisely the twelve rim edges: six E-to-satellite spokes, and six P-to-satellite bridges. Its total actual Euclidean price is
    W0 = 6+6 L_b.
At all stations, both actual adjacent target marks are paid by F. By the preceding rigid equality-endpoint classification, the only strict-Q failures are at such antipodal triples, and a source with its own two satellites present may retain exactly its antipodal row. The three E are all exceptional; no P can be exceptional (it has no neighbor at distance one), and no outer satellite is exceptional (wrong norm). Thus the only unpaid rows after F are precisely the three E→own antipode P rows. At each E its satellites tie in distance to that P, and EVERY OTHER nonneighbor improves, again from the classification. The fractional row-containment argument in the endpoint LP theorem shows these are the only residual fractional inequalities as well. There is no hidden unpaid source or target-as-candidate issue.

## 4. Exact residual Euclidean and unit costs

All three E are mutually nonadjacent, and every pair-edge between them pays both of their antipodal rows. Their three pair distances are exactly √3 b. For a single E, the shortest eligible nonneighbor edge has length EXACTLY b, attained at either of the two adjacent-inner-angle P at angle ±60°. All other inner labels are at distance≥b; satellites of other E clusters are at least √3 b−1>b (because b>2), and its own two satellites are ineligible. Thus these are genuine physical singleton and pair prices for the three residual demands.

Buy half of each of the three E triangle chords. This fractional stock pays each pole's residual mark with total one, giving residual fractional value at most 3√3 b/2. Conversely assign dual value √3 b/2 to EACH of the three residual marks. A shared E-E edge has length exactly the sum of its two dual prices; any edge paying just one such row has length≥b>√3 b/2, and all other edges pay none. This is feasible for the original reduced fractional dual. Hence
    W_res^length = 3√3 b/2.

An integer stock needs at least two residual edges; using exactly two requires one shared E-E chord (three residual marks, ≤2 marks per edge), length √3 b, and a second edge of length≥b. A stock using three or more useful residual edges costs≥3b>(1+√3)b. This proves the lower (1+√3)b, attained by one triangle chord covering two E and one shortest E-to-inner-P chord covering the remaining E. These two chords can be chosen noncrossing (for example E at 0° to E at120°, and remaining E240° to P300°; the endpoints do not interleave), and all other purchases are the already forced rim. Consequently the exact values are
    U_res^length = C_res^length = (1+√3)b,
    U_res^length/W_res^length = 2(1+√3)/(3√3) ≈1.051566846>1.
The total fractional and integral lengths include the same forced W0>0, so total Euclidean-length LP is also nonintegral. The ratio above is a lower bound for the worst residual Euclidean-price integrality gap at the endpoint, not asserted globally sharp there.

For ordinary unit cost the same fractional triangle costs 3/2 and two integral edges cost 2. No cheaper fractional (sum of constraints divided by two) or integer (coverage count) solution is possible. The forced rim contributes twelve to both. Thus
    W_res^unit=3/2, U_res^unit=C_res^unit=2,
    U_res^unit/W_res^unit=4/3,
with exact total ratio 14/(12+3/2)=28/27. This realizes the previously proven ALL endpoint arbitrary-price residual upper 4/3 already with ordinary unit prices, on a fixed physical 12-site stock. This confirms a true metric/unit-price integrality discontinuity at the equality endpoint despite strict-Q integrality below it. It does not prove or disprove Euclidean C=U for ALL endpoint stocks.

## 5. Independent exact algebraic replay

The replay works entirely in integer-pair coordinates A+B√3 with one common denominator; pair products and signs use exact rational integer arithmetic and exact comparison A² versus 3B² when signs oppose. For each of five parameters G=16,32,64,128,1000 it independently constructs the actual 120-degree rotated points, sorts by true algebraic polar order, checks every strict convex orientation determinant and actual squared-distance comparison, verifies exact norm spread and global minimum distance, all twelve actual nearest-forced rim edges, all four-point strict-Q failures and support containment of each original fractional row. It obtains exactly three residual rows and exactly the three shared triangle chords.

For the actual length dual it compares squared exact lengths with (k√3 b/2)² for each edge paying k residual rows, including exact equality on E-E chords. All actual full fractional and integer navigation rows are checked, and every feasible two-residual-edge subset independently verified to need one shared √3 b chord. A shortest-single actual edge of length b is found, and the witnessed integer stock's residual pair is checked not to cross (every other edge is the actual rim). Thus the numerical values are established by true algebraic geometry and primal/dual/edge-count certificates, not by floating length sums.


Exact native replay: {"asserts":10557,"stocks":5,"actualPairs":330,"orientations":1100,"nearestChecks":660,"forcedEdges":60,"Qchecks":9900,"Qviolations":15,"rowContainments":660,"residualMarks":15,"sharedPrices":15,"dualColumns":120,"halfRows":660,"intRows":660,"twoEdgeSubsets":1380,"twoEdgeFeasible":120,"planeEdges":70}. Five genuine algebraic 12-site stocks, 330 physical pair distances, 1,100 orientations, 9,900 Q triple tests (exactly 15 failures), 60 forced rim edges, 660 original fractional row containments, 120 exact Euclidean dual columns, 660 true fractional and 660 true integer navigation rows, and 1,380 independently checked two-edge choices (120 feasible). The complete native data contains the exact algebraic coordinates, all true marked edges and plane integer witnesses.
