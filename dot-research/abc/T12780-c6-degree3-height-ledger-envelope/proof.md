# C6 — two-color height-ledger sufficient condition for real degree-three Delaunay instances

## Theorem (explicit sufficient ordering law)

Let H be a finite linear 4-uniform hypergraph with max label degree3. Partition its owners into red and blue, and assign a linear order to each color class such that:

1. Every incident owner set of size3 is bichromatic (two of one color, one of the other).
2. Any two same-color owners occurring together at any site (whether degree2 or3) are consecutive in their own color order. Because H is linear, each such unordered pair occurs at most once. Equivalently each same-color pair graph is a linear forest that is ordered by concatenating its paths.
3. The following one-sided order condition is satisfied (defined entirely by the two orders and incidence pattern). Place red owner j at symbolic red position a_j>0 with increasing a_j, and place red-red consecutive pair at its midpoint. For every blue owner B, look at its immediate predecessor and successor, when present, in the blue order. If the pair of B with that neighbor occurs in a site of type blue-blue-red, mark that adjacent blue boundary with the position of its unique red participant a_i. Mark all other boundaries as unmarked (including missing end boundaries). For every site containing B and at least one red owner that does not contain two blue owners (red-blue pair or red-red-blue triple), let its red position x be the red individual a_i or consecutive-pair midpoint. Then at least one of B's two neighboring boundaries is unmarked, or x is strictly greater than at least one of its two marked red positions.

The midpoint comparison in condition3 depends only on the order: a consecutive-pair midpoint lies strictly between its two endpoints, so comparisons to any red a_i are determined by their combinatorial positions. In particular if no B is incident to two blue-blue-red triples, condition3 is automatic. This allows arbitrary numbers of red-red-blue triple labels along red paths and many mixed blue-blue-red contacts as well, including genuinely internally connected degree-three examples without any private labels.

Then H admits a transverse strict isotropic-quadratic envelope in the plane and hence, by ../T12775-c6-planar-quadratic-envelope-near-cosphere/proof.md, actual strict Delaunay tetrahedra with all centers tending to the same point 0, all radii→1, all incident pair angles→0. This is a sufficient class, not arbitrary degree-three universality. Reversing the roles of colors or changing their orders may satisfy the condition for additional families.

## Arbitrary blue boundary heights from a one-dimensional lower envelope

Choose red values a_i=1,2,...,r and
    f_i(x,y)=a_i²−2a_i x,   F(x)=min_i f_i(x,y),
    H_0(x)=F(x)−x².
The red minimizer is the owner nearest to x among the a_i. Red pair tie locations are precisely the midpoints between consecutive values, and a red single owner is strict at x=a_i. For x>0, H_0(x) is continuous and strictly decreasing, because each f_i−x² has derivative −2a_i−2x<0 and the minimum of these finitely many strictly decreasing functions is strictly decreasing. All specified red positions (≥1) have H_0(x)<0.

For each consecutive blue boundary j between B_j,B_(j+1), prescribe its height
    h_j=H_0(a_i) if this pair's incident site is blue-blue-red with red i;
    h_j=0 otherwise.
H_0(a_i)=−2a_i². Add fictitious exterior heights h_0=h_b=0 for defining finite reference intervals at the ends (actual first and last visibility cells extend to infinity). Choose one common deep number m< min of all h_j and all H_0 at specified red positions. Define y_0=0 and for j=1,...,b
    b_j=y_(j−1)+sqrt(h_(j−1)−m),
    y_j=b_j+sqrt(h_j−m).
Define blue quadratics
    g_j(x,y)=x²+(y−b_j)²+m.
Their centers b_j strictly increase, and for consecutive centers b_j,b_(j+1), their midpoint is exactly y_j, where (y_j−b_j)²+m=h_j. All quadratics have the same x² term and common additive m; thus the lower blue owner is exactly nearest b_j in y, with cells the intervals between these consecutive midpoints. At y_j the intended consecutive pair ties and every other blue strictly exceeds. The first/last intervals unbounded. Inside a bounded blue cell its accessible y-term G_j(y)=(y−b_j)²+m ranges from deep strict minimum m to arbitrarily near the bigger of its two boundary heights. The same statement with +infinity maximum holds at an end. Each intermediate value strictly between m and this ceiling has a solution in the strict visibility interval with y≠b_j (derivative nonzero).

This is the required independent boundary-height design, with no compatibility between consecutive heights other than finite real values and a common low m.

## Degree-three and degree-two encounters

For every site choose its desired strict minimum point as follows:

* **Blue-blue-red triple** with red i: at x=a_i and the chosen consecutive blue boundary y=y_j, red i uniquely minimizes red scores, blue j,j+1 tie strict among blues. Their common value is x²+h_j=F(x), equal to red i. The blue-blue gradient difference is purely nonzero y; the blue-red difference has x component 2x+2a_i>0, so rank2. Every other owner is strictly higher.

* **Red-red-blue triple**: let x be the consecutive red midpoint and B_j the blue owner. Then exactly two red owners minimize F. Condition3 says H_0(x)< one of B_j's accessible boundary ceilings: if any boundary unmarked its 0 or +infinity is above the negative H_0(x); otherwise at least one marked red position is smaller than x, so its h>H_0(x) by strict decrease. Since m<H_0(x), choose y in B_j's strict interior with G_j(y)=H_0(x). Then g_j(x,y)=F(x), exactly the intended three owners tie. The red-red gradient is nonzero x; red-blue difference has nonzero y component because y≠b_j. Rank2.

* **Red-blue pair**: same construction with x=a_i in the strict red band; condition3 ensures interior y root. Strict rank1 pair (red-blue gradient has nonzero x and also nonzero y).
* **Red-red pair**: at the midpoint and y far beyond all blue centers, blue scores dominate, exactly two red minima tie. Their nonzero x difference gradient gives rank1.
* **Blue-blue pair**: at x=0 and their consecutive boundary y=y_j, this site's boundary is unmarked by definition (no other site can contain that pair), h_j=0< F(0) because all a_i>0. Exactly two blue score minima tie, strict red exclusions; gradient rank1.
* Private red label: x=a_i and y very large. Private blue label: x=0,y=b_j (deep minimum m< F(0)). Other owners strictly exceed. If one color empty, just nearest one-dimensional or linear band construction, with no mixed triple possible.

Thus the complete incidence set is realized as strict transverse minima of real planar isotropic quadratics. Finite encounters of distinct incidence sets have distinct locations automatically; private repeats may choose separate nearby points. The general spherical-envelope bridge supplies generically independent four direction contacts per owner, even if a starting geometric arrangement accidentally has coplanar quadruples. It then transports the strict encounters to actual sphere intersections with all centers and radii converging to a common sphere. Uniform arbitrary acute angles follow.

## Exact non-articulation degree-three control with no private labels

Colors R_0,...,R_5 (owners 0..5) and B_0,...,B_5 (owners 6..11), orders as named. Six degree-three sites:
    016, 127, 238, 367, 078, 189
(where 0..9 are decimal owner indices). More explicitly owner triples [0,1,6], [1,2,7], [2,3,8], [3,6,7], [0,7,8], [1,8,9].
Fifteen degree-two sites (owner pairs):
    [0,9],[0,10],[1,10],[2,6],[2,11],
    [3,9],[3,11],[4,6],[4,7],[4,10],
    [4,11],[5,8],[5,9],[5,10],[5,11].
Every owner occurs exactly four times, no private label; each unordered owner pair occurs at most once, so the primal tetrahedral hypergraph is linear. The owner interaction graph is connected; it remains so after deleting the co-owner edges of any single site (verified in the checker), hence this example is not a one-site wedge of smaller degree-two blocks.

For red values a_i=i+1, blue consecutive marked heights are h_1=−32 (R_3), h_2=−2 (R_0), h_3=−8 (R_1); h_4,h_5=0 and outer reference heights 0. Take m=−200 and blue centers as above. The only blues with two marked neighbors B_1,B_2 each have smaller target R_0 position1, and every relevant red encounter for them is strictly later (condition3). Other blues automatic. Generate strict encounters by the formulas, choosing small red-x variations inside red bands for degree2 red-blue pairs and branch signs within blue strict intervals. For the degree3 labels keep transverse equality positions fixed. This controls actual nondegenerate owner direction quadruples independently.

The exact interval checker constructs the planar algebraic encounters, proves strict/transverse spherical affine envelopes, transports at two finite positive eps values to actual 3D selected spheres through them, and verifies strict sphere exclusions, volumes and angle inequalities. Analytic sphere incidence identities, not approximate interval zeros, certify exact intended equalities. This is a genuine finite 12-tetra/21-site degree-three realization with no private labels; the sufficient ordering theorem supplies arbitrarily small eps beyond these controls.
