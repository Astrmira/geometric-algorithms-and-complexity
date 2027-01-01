# A3 — greedy admissible triangulations keep every RNG edge, yet exact residual suboptimization loses factor four

We study an ordinary geometric edge-library strategy for the original strict convex Euclidean A3 length question. This is not a bound on the actual free-versus-plane optimum. It gives a genuine obstruction to a tempting alternative to the old multiscale insertion procedure: order locally admissible chords by increasing length, keep only those not crossing any earlier kept chord, and then optimize over all subgraphs of this library.

## 1. Setup and exact RNG preservation

Let P be any finite distinct strictly convex planar stock, so every point is a hull vertex and no three are collinear. Allow distance ties; the greedy rule may break them arbitrarily. Write W0 for the union length of all compulsory nearest-neighbor edges (including ties). A straight undirected graph is strictly navigating if every ordered row s→t, s≠t, has a bought incident edge su with |ut|<|st|. Write U,C for the unrestricted and plane minimum Euclidean total lengths.

A chord ab is **admissible** if for every ordered pair v,t on opposite open hull arcs cut by ab, min(|at|,|bt|)<|vt|. This is the existing exact chord-extension test of main `paper/geometric-transversals/chapters/19-length.tex`: every plane strict navigator uses only admissible edges, and any plane set of admissible chords extends to a plane strict navigator. Define H_g to be the greedy library obtained by processing all admissible chords in nondecreasing length, keeping a chord exactly when it does not properly cross any already kept chord. It is a maximal plane admissible set. It is itself strictly navigating by the old extension theorem: any additional edge in a plane navigator extending it would be admissible and compatible, contrary to maximality. Thus the constrained minimum G_g over actual navigating subgraphs of H_g exists.

Use the relative-neighborhood graph definition with **open lune**: e=ab is in RNG if no third vertex w satisfies both |aw|<|ab| and |bw|<|ab|. In particular every compulsory nearest edge belongs to RNG, as does every edge of every complete Euclidean MST, even with nearest ties.

**Claim. Every RNG edge is retained by H_g, for every greedy tie order.**

First each RNG edge has an empty closed diametral disk (a third w in that disk would have both distances to a,b strictly shorter). It is admissible. One can see this directly: if a crossing ordered pair v→t violates admissibility, let o=ab∩vt. The two strict triangle inequalities |at|<|ao|+|ot| and |bt|<|bo|+|ot|, together with |at|,|bt|≥|vt|, give |vo|<min(|ao|,|bo|). The open disk of that radius centered o is inside the diameter disk of ab, so v is an excluded witness.

Now let admissible f=xy cross an RNG edge ab of length L at o. Considering both actual ordered pairs a→b and b→a, the admissibility test for f gives an endpoint strictly nearer b than L and an endpoint strictly nearer a than L. Since RNG forbids one common strictly near witness, these must be different endpoints. Relabel so |xb|≥L and |ya|≥L (x is the endpoint nearer a, y nearer b). The strict triangle inequality at o implies

    |xo| > |xb|−|bo| ≥ L−|bo|=|ao|,
    |yo| > |ya|−|ao| ≥ L−|ao|=|bo|.

Adding gives |xy|>|ab|. Therefore no admissible chord of length ≤L, even one tied with ab, can cross it. At its greedy processing time e is not blocked, so it is bought. This proves the claim and shows that this greedy plane library retains the entire RNG, not merely a designated minimum spanning tree. It does not say the RNG alone navigates.

## 2. A physical seven-site family with every chord admissible

Let ε>0 be sufficiently small, and put a=1+ε/2 and f(y)=ε³ y(a−y). For six chain points use the following y coordinates, in displayed order:

    s=0,
    z=1,
    u1=1+ε,
    u2=2−3ε,
    u3=3−5ε,
    u4=4−6ε.

Their actual Euclidean positions are (f(y),y). Add the remote target t=(−ε^(−6),0). For small positive ε the seven sites are in strict convex position in cyclic order s,z,u1,u2,u3,u4,t. The strict concavity of f makes all chain triples in this order strictly counterclockwise, and a triangle with t and two chain vertices has a positive term ε^(−6) times their strictly positive y difference, dominating all other terms. Thus all triples in cyclic order are positive; in particular there are no collinearities.

Between any two chain points y_i<y_j the length squared is exactly

    (y_j−y_i)² [1+ε⁶(a−y_i−y_j)²].                         (1)

All chain gap comparisons with distinct first nonzero coefficients therefore follow from their one-dimensional y differences, since the positive differences have at most a constant and a first-order term in ε, while the metric correction starts at order ε⁶. The only equality between full y-gap polynomials in this stock is |y_s−y_u2|=|y_u2−y_u4|; the two squared correction factors in (1) differ at leading order by the respective limits (1−2)² and (1−6)², so these two lengths also have a strict order.

The squared target distance from a chain point is

    |t−(f(y),y)|² = ε^(−12)+2ε^(−6) f(y)+f(y)²+y².        (2)

At z the correction relative to s is strictly positive; at u1 the correction is negative of order ε^(−2), dominating y²; and the remaining target distances strictly decrease with increasing chain index u1,u2,u3,u4 by their distinct negative leading products y(a−y). Hence the t-distance order, from nearest to farthest, is u4,u3,u2,u1,s,z. All chain lengths are bounded, and all target-incident lengths are of divergent order ε^(−6). This gives strict distinctness of every pair length.

Every chord of this stock is admissible. For a chord between two chain points, its opposite-arc pair of chain vertices has one of the chord endpoints between the two vertices in y-order, and is therefore closer to the target vertex (strict, by (1)). The only case involving the remote t and an interior chain vertex v is either the row toward t, for which the upper chain endpoint improves by (2) (the interval's upper endpoint must be u1 or later), or the reverse row toward v, for which a finite-length endpoint improves over t. For a chord from t to chain vertex j, opposite arcs contain lower and higher chain indices, and the intermediate j is strictly closer to either target than the other source, again by (1). Hull sides have empty opposite-arc pairs. Thus the greedy library on this stock is simply the ordinary increasing-length noncrossing chord triangulation, with no admissibility failures involved.

## 3. Actual optimal free and plane length

The full unique-nearest compulsory set is exactly the chain path

    F={sz,zu1,u1u2,u2u3,u3u4,u4t}.

Indeed s's nearest is z, z and u1 are mutual nearest, u2's lower chain gap 1−4ε is smaller than its upper gap 1−2ε, u3's lower gap 1−2ε is smaller than its upper gap 1−ε, u4's nearest is u3, and t's nearest is u4. All nonadjacent local vertices have larger y gaps than the closer intervening neighbor, so these choices are exact for small ε by (1). Every graph must buy F.

The path F serves all rows between chain vertices, by moving one step toward the target in y-order. It serves every chain point except s toward t by the strict target orders (2), and every t→chain row by its neighbor u4 (bounded distances replace the huge t distance). The only uncovered row is s→t, since z is even farther from t than s. The improving candidates are exactly u1,u2,u3,u4,t, and the shortest incident one is u1. Thus the unique unrestricted length optimum is F+su1. This is genuinely plane (the only added chord skips z on the same convex chain), so also the unique plane optimum. In particular

    U=C=W0+|su1|.                                          (3)

This is an actual all-pairs navigation instance, not only a hypothetical local constraint.

## 4. What the greedy triangulation buys

The increasing order of all chain edges, writing the indices 0=s,1=z,2=u1,3=u2,4=u3,5=u4, is

    12,23,13,34,45,01,02,24,14,03,35,25,15,04,05.

For example 02 has y length 1+ε but 13 has 1−3ε; 03 has 2−3ε, whereas 14 has 2−5ε; 04 has 3−5ε whereas 15 has 3−6ε. The 03/35 same y-gap tie is strictly resolved in the displayed direction by (1). All hull edges are never blocked. After greedy 13, both 02 and 24 are blocked by it. Next 14 is compatible and blocks 03 and 35; 25 was already blocked by 13 and 14. Then 15 is compatible and blocks 04. Edge 05 is compatible with the whole z fan. All remote edges except the two hull sides are blocked (the remote zt crosses 05, and each other remote interior chord crosses some fan chord). Since all chords admissible, the exact greedy library consists of

    H_g = F ∪ {zu2,zu3,zu4,su4,st}.                        (4)

Its only improving neighbors of s toward t are u4 and t. The exact minimum navigating subgraph of H_g therefore equals F+su4, since F already serves every other row and u4 is far cheaper than t. Consequently even **exact global suboptimization** of this plane library has residual ratio

    (G_g−W0)/(U−W0) = |su4|/|su1| → 4.

All length comparisons are strict (no dependence on tie policy), every candidate/target is the same actual point stock, and the plane optimum itself has ratio C/U=1 in this example. The lower bound is specific to this natural greedy-restricted approach, not a lower bound on the best plane construction or an assertion that its total unsubtracted length ratio tends to four.

## 5. Exact four in the ordered additive gap model (separate scope)

The cascade is not an arbitrary long greedy chain in the exact one-dimensional gap approximation. Consider the following **abstract ordered merge model**, not general Euclidean chord geometry. Chain vertices appear in order s,z,u1,...,um, with all u_j improving a remote row and z not. All chain chord prices are exactly sums of intervening positive gaps, every chain chord is declared admissible, and remote diagonals are processed after all chain diagonals. There is only one nonimproving chain neighbor z. This is the limit mechanism in the physical example; collinear actual sites are not being used as a convex-position instance here.

At every stage of increasing-price noncrossing selection the next chain diagonal clips an ear not containing a remote vertex and merges two adjacent current gaps of minimum sum. Inductively the unresolved face containing the remote vertex consists of the still-surviving chain sequence. Any chord spanning three or more current gaps costs more than an available two-gap chord inside that face, so cannot be the first next selected diagonal. Clipping the middle vertex leaves one unresolved face and a triangle. This proves the exact adjacent-minimum-merge reduction, allowing arbitrary tie order.

Put w>0 for the fixed gap s-z and B0>0 for the initial gap z-u1. While z is still present, write B for its current first gap to the right (thus its next surviving good vertex). The merge of w and B is always available and would produce the first improving s chord. A merge of B with its next right gap C before that moment must satisfy C≤w by the min-sum rule. Moreover if C has a following adjacent gap D at that moment, the competing merge of C,D gives D≥B. After merging B,C, the following gap D can only increase through other merges until B+C merges with it. Hence once a left-attached gap B is strictly above w, a merge of it with C≤w can happen at most once more, because the following gap is then strictly larger than w. If B reaches exactly w, at most two further merges can occur (the first can only increase B, and the equality case for the next gap can delay once). If the chain ends sooner the process simply stops. This includes arbitrary sum ties.

If B0<w, the first merge reaching/exceeding w leaves B≤2w. If it strictly exceeds w then at most one further merge adds ≤w. If it equals w then at most two further merges add ≤2w. Thus B_final≤3w. If B0=w the same bound holds. If B0>w, at most one further merge adds ≤w, giving B_final≤B0+w. The first improving s chord has price w+B_final, whereas the cheapest improving chain chord had price w+B0. In every case their ratio is strictly less than four. The gaps

    w=1, B0=ε, C1=1−4ε, C2=1−2ε, C3=1−ε

make the three successive right merges before eliminating z, yielding ratio (4−6ε)/(1+ε)→4. Thus the ordered additive one-bad-neighbor model has sharp supremum exactly four. This analytic upper is not claimed for arbitrary two-dimensional greedy admissible triangulations; their general restricted length approximation remains open here.

## 6. Native exact controls

The verifier uses Laurent polynomials over rational coefficients for the true coordinates, exact eventual signs of every pair length and ordered orientation, the complete admissible chord table, exact greedy selection/blocker history, all compulsory nearest rows and actual navigating row tests, including the selected optima and actual plane feasibility. Four finite rational stocks are separately scaled to integers and all comparisons checked independently with integer arithmetic. Four residual ratios approach 4 in the literal physical stock. The abstract ordered merge model is also exhaustively checked on 97,650 positive integer gap lists of lengths 2–7, as supplementary controls; the general upper argument is independent of these tests. This packet credits the original admissibility extension lemma rather than claiming it as new.
