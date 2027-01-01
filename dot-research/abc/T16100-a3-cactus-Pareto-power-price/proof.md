# Cactus navigation: simultaneous sharp cardinality, concave prices and moderate power energies; high-power obstruction

## Main theorem
For any distinct no-three-collinear planar stock and any actual strictly navigating cactus G, let T be an arbitrary complete Euclidean MST. There exists **one same plane strictly navigating graph J** (the independently established cactus sharp-three construction) for which

    W_φ(J)−W_φ(T) ≤ 3[W_φ(G)−W_φ(T)]

holds SIMULTANEOUSLY for every nonnegative nondecreasing concave price φ on positive distances, and every power price φ(d)=d^p for 0≤p≤1+log₂3. Here W_φ sums price over actual graph edges, and d^0=1. More generally the proof works for any nonnegative nondecreasing φ satisfying

    φ(y+h)−φ(y) ≤ 3[φ(r+h)−φ(r)]
    for 0<r≤y<2r and 0≤h<r.

All complete Euclidean MSTs also minimize every nondecreasing transformed price, by Kruskal threshold rank. This includes constant unit price, with baseline n−1, and actual Euclidean length, squared-length energy, and intermediate p. An MST-contained cycle block still has factor two simultaneously for every nonnegative nondecreasing price (no concavity or power restriction) because its two short spokes are each of no greater original length. We do not claim arbitrary prices outside this class have factor three.

If an unrestricted optimum for such a price is a cactus, the plane price optimum satisfies the same comparison. The construction itself does not assume G optimal, and is common to all admissible prices rather than making separate optimizers.

## 1. Price proof from the actual local geometry
Use the vertex-biconnected decomposition and the exact outward-ray plane construction of T16030. All bridges are retained. For a missing-MST cycle let f=ab be the missing edge, e1=au,e2=bv the original extras, r=|f|, L1=|au|, L2=|bv|. Strict witnesses give |bu|<r and |av|<r, hence

    r ≤ L_i < 2r

by MST cut and triangle inequalities. The transformed residual is R_φ=φ(L1)+φ(L2)−φ(r)≥max(φ(L1),φ(L2),φ(r))≥0.

If the original extras do not cross, the construction keeps the common forest and transfers each of four full target directions to one visible actual spoke of length ≤ original L_i, omitting the missing f unless selected. Hence

    residual price ≤ 2[φ(L1)+φ(L2)]−φ(r)=2R_φ+φ(r)≤3R_φ.

If they cross, relabel as in the local Delaunay product transfer. The construction keeps T_K and obtains two spokes of lengths ≤L2 and one length ≤|uv|<L1+L2−r. By its exact plane compatibility proof these are simultaneously actual visible spokes, not arbitrary independent candidates. Set h=L1−r. Then

    price of added spokes ≤ 2φ(L2)+φ(L2+h)
                          ≤3φ(L2)+3[φ(L1)−φ(r)]
                          =3R_φ.

The last comparison follows from the stated increment condition with y=L2. A concave nondecreasing φ satisfies even coefficient one on the increment, because increments decrease when the starting point increases. For power 0<p≤1 this is concavity; p=0 is constant. For p≥1,

    (y+h)^p−y^p = ∫_0^h p(y+t)^{p−1} dt
       ≤2^{p−1} ∫_0^h p(r+t)^{p−1}dt
       ≤3[(r+h)^p−r^p]

whenever p≤1+log₂3. The local MST-contained proof needs only nondecrease and positivity. All local outputs are exactly the same as for Euclidean length, so the bounds hold simultaneously and sum over the same block tree.

In particular J has at most 3β surplus edges beyond a spanning tree and sharp residual Euclidean length at most 3R at once. General complex non-cactus blocks are not included.

## 2. Exact unit lower, not cost-pruned
The established rhombus family T15925 has mandatory M={01,12,17,34,35,36}, complete MST T=M+25, actual unrestricted optimum G_U=M+05+24, actual plane optimum G_C=M+02+15+23+45. Its all-site symbolic eventual row table gives these four true residual row supports BEFORE any price pruning:

    (0,6): {02,03,04,05,06}
    (2,6): {23,24,26}
    (4,7): {04,14,24,45,47}
    (5,7): {05,15,57}.

The second and fourth are disjoint, hence at least two extra actual edges in any navigating graph; G_U attains this minimum of eight edges. Actual mandatory crossing geometry forbids 03,04,05,14,24. In ANY plane graph these four row supports consequently reduce to

    {02,06}, {23,26}, {45,47}, {15,57}.

They are pairwise disjoint, even allowing the far anchor edges. Thus every plane graph needs at least four actual extra edges beyond M. G_C attains exactly ten, with complete MST count seven. The unit residual ratio is exactly (10−7)/(8−7)=3 in any sufficiently small member of the family, not merely a limit.

For any admissible fixed φ with φ continuous and positive at the common limiting core-edge length 2, all four reduced plane supports have lengths tending to 2 or much larger, and the two disjoint unrestricted rows likewise. Mandatory M cancels exactly in both residuals. The displayed candidate lengths tend to 2 for every relevant extra edge and for f. Hence U_φ−W_φ(T)→φ(2), C_φ−W_φ(T)→3φ(2), by independent lower and upper comparisons, and the coefficient three is sharp for each power in the proved range, including squared length. For nonzero concave nondecreasing price, φ is continuous on the positive interior; if needed rescale the whole construction to a positive price scale.

## 3. Fixed physical counterexample to extending three to all p
Use the eight-site strict generic stock

    (40,33), (−98,89), (98,3), (59,2),
    (16,−49), (−33,−87), (−81050,85954), (−6627,55622).

Its full exact nearest set is M={01,03,23,45,67,17}; T=M+34. Three actual residual row supports are

    (4,1): A={04,14},
    (5,6): B={05,15,35,56,57},
    (3,4): F={34,35}.

The first two are disjoint. Their unique shortest edges are 04,35, and G_U=M+04+35 navigates every actual row. Their squared lengths are 7300,16385 respectively. Therefore G_U is the unique unrestricted optimum for **every strictly increasing positive edge price**, since its two choices separately attain distinct mandatory residual row minima. It has β=1 and is a cactus: its cycle is 0–3–5–4–0, with the other sites attached via the mandatory tree edges. It misses only T edge 34, squared length 4450.

The two chosen extras 04 and35 cross. If a plane graph contains04, its B row must choose something other than35; the cheapest such option is05, squared length19729. Its F row must choose34. These are three distinct extras. G_C=M+04+34+05 is plane and navigates every original row. If a plane graph omits04, its A row must choose14, squared length32040, and B row still requires at least price of35. For prices p=2s, any real s≥1, this case is strictly costlier than G_C because

    32040^s >19729^s+7300^s (32040>19729+7300, power s≥1 superadditive),
    16385^s >4450^s.

Thus G_C is the unique plane optimum for all p≥2. The exact residual ratio is

    [7300^s+19729^s]/[7300^s+16385^s−4450^s] →∞ as s→∞.

The ratio already exceeds 3 at p=12 (s=6), via the exact fraction in replay. This disproves any price-exponent-INDEPENDENT factor three or other universal finite constant across all monotone convex power prices, even with unique free optimum β=1 on a fixed GP stock. It says nothing adverse about p=1 or the lower moderate-power result. The true sharp transition in p between these conclusions remains open.

## 4. Independent exact controls
The verifier uses five literal integer rhombus stocks, checks ALL true row alternatives with NO long-edge pruning for the cardinality lower bound, proves the four pairwise-disjoint plane requirements after compulsory crossing elimination. The high-power stock checks actual G_U,G_C navigation and plane geometry, full row supports and weight ordering. It also independently exhausts all possibly competitive optional subsets for even powers p=2,4,6,8,10,12,16,20,40,100, with exact integer powers, justifying exclusion only by each single optional edge's cost above the displayed plane witness. Both minima unique and replayed fractions exact. The general proof above is independent of the finite controls.
