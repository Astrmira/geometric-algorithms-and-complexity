# Exact four-cap counting in convex R⁴ by minimal two-deletion sets and a simplex-dual lower bound

**Main theorem.** For any affine-general-position set P of n≥9 distinct vertices in convex position in R⁴, let e=f_1(conv P), r=choose(n,2)−e. For each nonedge A let u_A count strict three-cap extensions A+v, and m_A count unordered inclusion-minimal two-deletion sets {v,w} of vertices outside A whose removal makes A a strict pair cap. Here strict caps are exact affine halfspace traces. Then
    s_3=2e−2n+Σ_A u_A,
    s_4=3e−5n+Σ_A [2u_A−choose(u_A,2)+m_A].          (1)
These are exact inventory identities. Moreover
    0≤u_A≤3,
    0≤m_A≤choose(4−u_A,2).                            (2)
Every value of the upper pairwise bound (2) is reached in actual rational three-dimensional paraboloid-lift controls for u_A=0,1,2,3 (Section 7). Consequently
    s_4≤3e−5n+6r−Σ_A u_A ≤ 3n²−20n+30,
    s_3+s_4≤6 choose(n,2)−e−7n ≤3n²−14n+10.          (3)
The final finite bounds use the ordinary simplicial polytope Lower Bound Theorem on the 4D hull itself. These are geometric signed-cap count theorems, not claims of their sharp universal attainability, and not a resolution of H(16,3).

For comparison, an initial overcount using the ordered two-deletion candidates gave a 6n² leading bound; replacing them by unordered two-deletion sets gave a 3n² leading bound with weaker linear term. The exact four-class partition and subtraction of already-true newly facial triples below supersedes both and gives (1) and (3).

## 1. Pair projection and geometric preliminaries

A nonedge A={a,b} is a minimal nonface: both singleton vertices are true faces. Project R⁴ along its affine line to R³, collapsing aff(A) to the origin, and write Y={π(v): v∈P\A}, m=n−2. The earlier projection theorem shows
    0∈conv Y,
    A+v a strict three-cap iff 0∉conv(Y\{π(v)}).
Indeed nonedge means the affine line intersects the exterior convex hull; convex position forces any such intersection into the open segment (a,b), since otherwise an endpoint is a convex combination of the other endpoint and the exterior convex hull. After any deletions, strict pair separation of A is therefore equivalent to absence of the projected origin from the remaining projected convex hull. This is also seen by strictly separating the origin in the quotient and lifting the form constant on A.

Call an exterior vertex essential if deleting it removes the origin from the projected convex hull. Essential vertices are exactly the single extensions counted by u_A, and the previous sharp projection theorem gives u_A≤3 for n≥7. A strict pair cap in convex position is exactly a hull edge. A strict three-cap either is a triangular face or has exactly one nonedge, hence a wedge A+v where v unlocks that nonedge. Indeed if all three pairs are faces but the triangle is nonface, it is a minimal nonface and cannot be strictly separated (its affine plane intersects the outside hull, necessarily inside the triangle). Also the induced hull-edge graph of any strict cap is connected: perturb the objective to distinct values and follow strictly increasing incident edges from each nonmaximal vertex; all these edges stay within the cap. Thus a three-cap has at least two edges. These statements hold on every restriction to a full-dimensional convex GP stock.

## 2. The sharp minimal two-deletion bound via a high-dimensional simple polytope

Fix A. Projected Y spans R³. Affine GP of the original R⁴ stock implies 0 cannot belong to the convex hull of any ≤3 projected exterior sites: that would produce a nontrivial affine dependence on at most five original labels (A and those outside sites), because their projected convex combination lies on aff(A), contrary to GP. By Carathéodory, every inclusion-minimal origin support thus consists of exactly four affinely independent projected sites, and their simplex contains the origin strictly in its interior.

Consider the bounded coefficient polytope
    L={λ∈R^m : λ_i≥0, Σ_i λ_i=1, Σ_i λ_i y_i=0}.
This is nonempty. It has a feasible point with all m coordinates strictly positive: start with a strictly positive representation on one origin-containing four-simplex B, give all other coordinates tiny positive weights, and adjust the four B weights uniquely by the independent four augmented-column equations. Continuity preserves positivity for sufficiently small choices. The four equality rows are independent since Y affinely spans R³. Therefore dim L=m−4=n−6 in its relative affine space.

**Vertices and simplicity.** Every vertex has exactly four positive coordinates. A support of size >4 admits a nonzero kernel vector of the augmented columns on that support, so a sufficiently small perturbation in both directions gives two distinct feasible vectors with their midpoint the original, contradicting being a vertex. A support ≤3 is impossible by affine GP, as above. A four-support containing the origin is an independent simplex, and its feasible coefficients are unique, hence every such support gives a vertex. Exactly m−4 coordinates vanish at every vertex.

**Coordinate facets.** If exterior i is essential, the coordinate λ_i cannot vanish at a feasible point, so its nonnegativity inequality is never tight. If exterior i is nonessential, the remaining projected points still contain the origin, necessarily through a four-simplex with strict interior. By the same small-positive-weights argument there exists a feasible λ with λ_i=0 and all other coordinates strictly positive. Since L has a full-support feasible point, the equation λ_i=0 reduces its affine equality space dimension by one; at the stated point every other inequality has strict slack, so the coordinate face F_i has relative dimension exactly m−5. It is a genuine facet. These facets are distinct because F_i has a point with all other coordinates positive. All facets of L arise from active coordinate inequalities (relative to its equality affine space). Thus their number is m−u_A. At a vertex exactly dim L=m−4 of these distinct facets meet, proving L simple. This argument establishes the required dimension and simplicity rather than assuming a generic linear-programming solution is simple.

Pass to the polar dual of L after translating a relative-interior point to the origin within its dimension-d_L affine space, d_L=m−4. The dual is a genuine simplicial d_L-polytope with f=m−u_A vertices, one for each nonessential coordinate facet. For distinct nonessential v,w, their two facets of L are disjoint iff the two coordinates cannot simultaneously vanish, i.e. iff 0 is absent from conv(Y\{v,w}). Since neither deletion alone removes the origin, this is exactly an inclusion-minimal two-deletion set. In a simple polytope two facets sharing any point meet in a codimension-two face; equivalently in the simplicial dual their two associated vertices lie in a common face and hence form an edge. Thus the unordered minimal two-deletion sets are in one-to-one correspondence with the nonedges of this genuine dual simplicial polytope.

Now n≥9 gives d_L=n−6≥3, the dimension range of the edge Lower Bound Theorem for simplicial convex polytopes. We use Barnette, *A proof of the lower bound conjecture for convex polytopes*, Pacific Journal of Mathematics 46(2), 349–354 (1973), DOI 10.2140/pjm.1973.46.349, https://msp.org/pjm/1973/46-2/pjm-v46-n2-p04-p.pdf (edge inequality also stated as the valence sum bound in equation (4); dimension three is Euler). It asserts f_1≥d_L f−choose(d_L+1,2) for any simplicial convex d_L-polytope in this dimension range. All its hypotheses have been checked for the above dual. Therefore
    m_A = choose(f,2)−f_1(dual)
        ≤ choose(f,2)−d_L f+choose(d_L+1,2)
        = choose(f−d_L,2)
        = choose(4−u_A,2).
This is a bound on actual unordered pairs, not on ordered removal sequences. The same pair cannot count twice. The actual controls below realize all four u-specific values on physical lifted coordinates.

## 3. A general two-subcap lemma

**Lemma.** Any strict cap S of size k≥2 in a finite convex-position stock contains at least two distinct strict caps of size k−1.

Choose an affine linear objective strictly ranking S above its complement, and perturb to distinct scores. Let a be the lowest ranked vertex of S. Since a is exposed, take a second affine objective assigning it strictly largest score among all vertices. On positive convex interpolation of the two objectives, the score of a stays strictly above every outside vertex throughout (it is above them at both endpoints). At the first time when a ceases to be the lowest scored within S, all S still score above all outside points with a strict margin. This occurs before the second objective is fully reached, because a then becomes the highest in S. Just after the first crossing, some other S vertex is strictly below a, while all S remain above the exterior. A small perturbation can again make scores distinct without changing these strict comparisons. Thresholding at the top k−1 values now gives a different subcap than the original top k−1 values (which omit a). Hence there are at least two subcaps. This argument uses only convex position and strict separation, not an assumption that every subset of a cap is a cap.

A four-cap therefore has zero, one, or two of its four constituent triples absent from the full strict triple family. It cannot have three or four absent triples.

## 4. Exact four-class partition of signed four-caps

All counts below refer to the full P unless a deletion is displayed. Every tetrahedral facet is a strict four-cap, by thresholding its exposing form. Classify all four-caps using their number of absent triples.

### Class I: tetrahedral facets

There are f_3. All constituent triples and pairs are faces.

### Class II: nonfacial four-caps with zero absent triples

There is exactly one missing pair A. Indeed if all six pairs were edges, every strict triple inside the cap would be a face by the three-cap lemma; a nonfacial four-cap would then be a minimal nonface, contradicting strict separation. Take a missing pair A; the other two cap labels c,v must both be essential unlockers because A+c and A+v are true three-caps.

Conversely **every** pair of distinct essential unlockers c,v of A gives exactly such a four-cap, and no other pair of that four-set is missing. In the projected Y quotient, separate the origin strictly from Y\{c} and from Y\{v}, obtaining forms l_c and l_v with all other values strictly negative, and respective exceptional value strictly positive (the origin is a strict positive combination of all projected points). Along convex interpolation of l_c,l_v, all labels outside {c,v} remain negative. The origin has a full-support positive representation, so the values at c,v cannot both be nonpositive at any interpolation parameter. As their positivity signs cross in opposite directions, there is a parameter at which both are strictly positive. Lift this form to physical affine space, assigning value zero on both A labels. A threshold just below zero includes exactly A+c+v; a threshold just above zero below the two positive values includes exactly c,v, proving that pair an edge. Small affine perturbations separating the two A endpoint values around zero (without altering other finite strict signs) produce each of the two triples containing c,v and just one A endpoint. The other two triples A+c and A+v are already true by essentiality. Their induced-edge connectedness, with A missing, forces all four cross A-to-{c,v} pairs to be edges. Therefore A is uniquely the missing pair. It is not a facet. This gives an exact bijection for Class II with the choices of an unordered pair from the essential set for each A; count Σ_A choose(u_A,2).

### Class III: four-caps with exactly one absent triple S

Let v be the fourth label. S is a strict triple cap of P-v by restriction. If it is nonfacial there, it has a unique missing pair A in P-v, also missing in P (old edges persist under vertex deletion). Write S=A+c. The pair A remains missing after deleting v, so v is nonessential for A; A+c=S was missing originally, so c is nonessential. Since v is nonessential, the other triple A+v is also absent in the full T. This contradicts the exactly-one-absent assumption. Hence S is a triangular face in P-v but was absent (and hence nonface) in P.

Conversely every new triangular face S of P-v which was an absent strict triple of P gives exactly this class. Its exposing affine form equals zero on S and is strictly negative on all other points of P-v. The point v must have strictly positive value: a negative value would expose S in P, while value zero would expose the four-contact simplex T=S+v in P (GP), whose subtriangle S would itself be a face. Thus v is strictly positive and all strict exterior values remain negative. Shifting threshold gives a true T4 cap. Perturbing the affine form on the independent S contact rows to include any chosen two S labels and exclude the third leaves all exterior signs and v's sign strict, so every other three-subset of T is true. Exactly S is absent. This proves a bijection for Class III with ordered (deleted v, newly facial S which was an absent three-cap); no multiplicity, since S is precisely the unique missing triple of T.

### Class IV: four-caps with exactly two absent triples

Take one absent S=T\{v}. It becomes a true cap in P-v. If it were a face there, the preceding converse would make exactly one absent triple, contradiction. Hence it is a nonfacial wedge with unique missing pair A in P-v, also missing in P. The third label c=S\A is nonessential for A in P (A+c absent), and v likewise since A remains missing after deleting v. In P-v, c unlocks A by the projection theorem, so jointly deleting {v,c} makes A an edge. These two nonessential labels form a minimal two-deletion set. The triple A+v is also absent in P; therefore the two absent triples are exactly A+c and A+v, whose intersection is A. Thus A and the unordered {c,v} are uniquely recovered from T (there is no factor of two).

Conversely any unordered minimal two-deletion pair {c,v} for A yields this class. In the projection, strictly separate the origin from the convex hull of all Y outside {c,v}. The separating linear form has all those values strictly negative. Since removing only v or only c leaves the origin in a full-dimensional simplex of the remaining convex hull, each of c and v must individually have strictly positive form value (one may also argue by the positive full-support representation on each remaining stock, which exists by GP). Lift to an affine form vanishing on A. A small negative threshold captures exactly A+c+v. Both A+c and A+v are absent by their nonessentiality, and by the two-subcap lemma there are at most two absent triples. They are exactly these. Again their intersection recovers A, so no duplication even between distinct missing pairs. This gives exactly Σ_A m_A four-caps.

Classes I–IV are disjoint and complete, with no omitted possibility. We now count Class III exactly.

## 5. Newly facial triangles: exact count and necessary subtraction

Deleting a vertex v from the convex GP four-dimensional stock leaves a full-dimensional convex GP hull (n≥9). Every prior face not containing v remains a face, using its exposing affine functional. Let d_v be the degree of v in the original hull 1-skeleton, and t_v the number of new edges of the hull after deleting v. The original e−d_v edges not touching v persist, so the new edge count is e−d_v+t_v.

A new edge A of P-v was a missing pair in P and v is exactly its essential unlocker: the projection criterion gives this, or restriction of a strict cap A+v and the converse that a strict separator of A on P-v must put v inside (otherwise A would have been strict in P after tiny adjustment). Thus Σ_v t_v = Σ_A u_A =W. Each missing pair's true wedge triples are exactly its essential extensions.

The link of v in the boundary of the simplicial four-polytope is a triangulated 2-sphere with d_v vertices and 3d_v−6 edges. Therefore exactly 3d_v−6 old triangular faces touch v. Since f_2=2f_1−2f_0 for a simplicial four-polytope, derived by Euler and f_2=2f_3, the number of new triangular faces after deleting v is
    [2(e−d_v+t_v)−2(n−1)] − [2e−2n−(3d_v−6)]
    = d_v+2t_v−4.
Summing yields 2e+2W−4n.

But Class III counts only new faces which were originally **absent strict triple caps**, not all new faces. Some new faces were previously nonfacial true wedges, and these have an exact count. Write such an original wedge S=A+c for its unique missing pair A and one essential unlocker c. It becomes a face after deleting v outside S iff v is another essential unlocker of A: necessity because A must become an edge, sufficiency because the other two edges already existed and persist, and S remains a strict cap by restriction, so in the new stock its all-edge condition makes it a face. Thus the previously true new faces, summed over all deletions, are exactly the ordered choices of c and v distinct in each essential set:
    Σ_A u_A(u_A−1) = 2 Σ_A choose(u_A,2).
No prior facial triangle is counted as new. The unique nonedge of S proves the above attribution is literal, even if a deletion creates many new faces. Consequently Class III count is exactly
    2e+2W−4n −2Σ_A choose(u_A,2).

Now sum the four exact classes:
    s_4=f_3 + Σ_A choose(u_A,2)
              +2e+2W−4n−2Σ_A choose(u_A,2) +Σ_A m_A
        =3e−5n+Σ_A [2u_A−choose(u_A,2)+m_A],
using f_3=e−n. This proves (1), with a genuine equality, not merely an overestimate.

## 6. Consequences of the dual edge bound, including joint counts

For each u∈{0,1,2,3}, inserting m≤choose(4−u,2) in the exact identity gives
    2u−choose(u,2)+choose(4−u,2)=6−u.
Hence
    s_4 ≤3e−5n+6r−W.
Using e+r=choose(n,2), W≥0 and the Lower Bound Theorem on the original simplicial 4-polytope, e≥4n−10,
    s_4 ≤6 choose(n,2)−3e−5n
        ≤3n²−20n+30.
The same calculation joint with s_3=2e−2n+W cancels W exactly:
    s_3+s_4 ≤5e−7n+6r =6 choose(n,2)−e−7n
             ≤3n²−14n+10.
These are uniform counts for all such convex GP 4D stocks. They can be combined with the standard strict trace perturbation/lift argument to obtain physical strong-net omission constants, but that corollary is tracked separately. The exact identities and per-pair bound are the core geometric result here. All separate previous estimates are superseded by these best verified statements.

## 7. Actual exact independent controls, all four classes bijectively verified

Sixteen literal convex-position rational 4D stocks are supplied: four prior lifted16 near-witnesses, the free-4D relaxation, the latest 13-hole209-triple physical lift; three concrete D-lex neighborly lifts of n10,13,15; four previously certified sharp minimal-nonface sphere lifts of n10 or16; and independent genuine integer paraboloid lifts of n9,12,16. The n9 case exercises d_L=3 exactly.

The verifier independently enumerates every actual four-contact affine hyperplane and off-site side sign on each stock. For a strict cap in affine GP the sign cone of affine-function coefficients is full-dimensional pointed; it has an extreme ray with four independent contact equalities. Conversely any assignment of the four contact signs is achievable locally, by independence and strict off-contact margins. Thus the contact catalogue gives all strict pair, triple and quadruple masks. Every full-stock, single-deletion and double-deletion inventory is obtained from these literal geometric sign masks by restriction and direct contact subsets; no abstract orientability inference is used.

Separately, all 5-lift determinants and 6-site affine circuits are computed by BigInt Bareiss cofactors. Every circuit is checked for all five exactly zero residual coordinates. A directed 2+4 circuit with 2-side A is a certificate of (and in GP, precisely a four-site minimal support for) origin membership in the projection for missing pair A. Every actual missing pair has such circuits, and no true hull edge does. The intersection of its blocker supports is its essential set; an unordered pair of nonessential exterior indices is a minimal two-deletion set iff it meets every support. These are checked independently against the actual single- and double-deletion hull-edge inventories on the same stock. The associated dual missing-edge count is checked against the Lower Bound Theorem expression using its proven dimension and nonessential facet count.

Then the verifier first assigns **every** true four-cap to its unique Class I–IV encoding, and independently generates the four class families forward from actual facets, every pair of essential unlockers, every newly facial originally missing triple after deletion, and every minimal two-deletion set. It verifies each generated cap is present with the correct number of originally missing triples, distinct encodings never collide, no class overlaps another, and the union is exactly the full true4 catalogue. It checks the exact new-face formula and the previously-true subtraction from all deletion inventories.

Aggregate exact checks on the 16 stocks:
* 19711 contact hyperplanes, 226380 off-contact side tests, no zeros; 223 single-delete and 1500 double-delete actual catalogues.
* 45276 five-row affine determinants, 80431 six-site circuits and 402155 zero residual equalities; 17134 directed four-point projection blocker supports.
* 379 missing pairs, 25031 candidate nonessential dual pair checks, 31848 actual two-delete edge checks, 5059 actual single unlocker checks; 223 new-face formulas.
* All 3313 true four-caps classified/generated **exactly once**: 898 actual tetrahedral facets, 404 dual-essential pairs (Class II), 1716 newly facial previously missing triples (Class III), 295 minimal two-deletion caps (Class IV). The exact identity agrees with full geometry in every stock, not merely its upper bound.
* The sharper per-pair upper bound is attained for all u in the supplied actual controls: u=0 and m=6 in the sharp-k2-n16 physical lift, pair mask2080; u=1 and m=3 in the old 32-safe-five physical lift, pair36864; u=2 and m=1 there, pair1025; u=3 and m=0 in the same stock, pair5. Thus all four binomial bounds themselves are sharp in literal geometric lifts, although the global bound on total s_4 is not shown sharp.

Run node replay.js input.json. Full exact per-stock data include all dual facet/edge counts, all minimal two-delete masks, all four-cap assignments, and all counters. The independent replay uses only BigInt and literal integer/rational-scaled physical inputs. All claims are ordinary convex and signed-cap geometry; no unverified four-cap count is used.

