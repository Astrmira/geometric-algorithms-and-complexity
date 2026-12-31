# B5: full-crossing signed strands have a rectangular defect and exactly two chiral phases

Status: theorem, proved below with a tiny exact finite lemma independently exhausted by all triple-order assignments. Scope: lensless simple strand arrangements with all strand pairs crossing once and all their 2r endpoints distinct on the disk boundary. They are physical B5 crossing splits. The theorem also imposes necessary constraints on such a strand subset within a larger physical witness. It is not a complete characterization of arbitrary B5 data: a larger graph can learn additional conflicts among these terminals, and other intersecting/nonintersecting strands must still be considered.

## 1. Model and conclusion

Number the demand strands 0,...,r-1, with boundary endpoints a_0,...,a_(r-1), b_0,...,b_(r-1) in this cyclic order. Reference orientation on strand i is a_i to b_i. They are simple arcs, transversely cross exactly once for every pair, and have no triple crossing. Split every crossing into one hidden paid pair with contiguous incident arms; same-sign reference states at ij mean the two forward states agree (s_ij=0), opposite-sign states mean they are mates (s_ij=1). A path on a forward state is followed by the mate-reversed backward path. The two possible splits are always planar because the two forward arms are adjacent in the crossing rotation. Old input vertices are sources and old barred vertices sinks; no transit through an old vertex is allowed. The learned graph H contains a-b when old a reaches barred b. A self reach a -> barred a is forbidden.

**Theorem.** Exactly the following sign/order combinations are no-self.

* Balanced: a bipartition P,Q of the strands (0 in P), with s_ij=1 precisely across P,Q. Every arrangement is no-self. Gauge the active reference orientation by reversing all Q strands; write x_i for active input, y_i for active output. Learned H is K_(I,O), I={x_i}, O={y_i}.
* Nonbalanced: the strands are four consecutive blocks X,Y,Z,W in the reference order, X,Y,Z all nonempty and W possibly empty. P=X union Y, Q=Z union W. The graph of 1 signs is P×Q minus precisely Y×Z. Thus the negative holonomy has one rectangular defect; two different proper Ferrers steps cannot coexist. For an ordered triple i<j<k, the chirality is 0 when strand i meets j before k in its reference direction, 1 otherwise. All odd sign triples are XYZ or YZW (one strand from each named block); every XYZ triple must have one common chirality chi, and every YZW triple the opposite chirality. This condition is also sufficient. In the same active gauge, the exact learned H is complete tripartite, with independent color classes
  - chi=0: I minus x_Z; x_Z union y_Y; O minus y_Y.
  - chi=1: I minus x_Y; x_Y union y_Z; O minus y_Z.
  Here x_A={x_i:i in A}, and similarly y_A.

Both nonbalanced phases can be realized for any block masses by actual straight chords on a rational parabola. Consequently no nonstretchability obstacle can be forced by the signs/order requirements of a single full-crossing clique in isolation. This does not assert that arbitrary given coordinates, or all simultaneous overlapping cliques, admit straightening.

All statements concern the original ordinary geometric no-self condition, no unrelated complexity claim.

## 2. Triple sign restriction and exact Ferrers classification

For three mutually alternating strands, the crossing order along each reference strand has only two possibilities. The three crossings bound a triangle; choosing either order on the least strand forces the others by the Jordan separation of these three arcs (equivalently, endpoints alternate across each of the first two crossing arcs). With pair labels 01,02,12, the two orders are [(01,02),(01,12),(02,12)] and their simultaneous reversals. A direct literal reach enumeration gives this table, where bits are in order 01,02,12:
- 000, 110, 101, 011: no self in either layout.
- 010: no self in either layout.
- 100, 001, 111: a self reach in each layout.

For explicit finite replay, for each strand i let C_i be its ordered crossing list. State u at crossing k on the forward reference of its smaller strand is (k,0), on the larger strand (k,s_k). Add forward arcs from a_i through these states to barred b_i and all mate-reversed backward arcs from b_i to barred a_i. No hidden matching edge is used as transit. BFS gives the table (see exact routines learned and selfProof).

Restriction to a subset of strands preserves every literal path in the original arrangement: removed crossings simply splice two consecutive states along the retained strand, and that arc can be expanded back in the original. Thus every triple in a no-self arrangement must satisfy the table, independent of other paths.

Let Q={j>0:s_0j=1}, P=remaining strands including 0. For any pair i,j within Q, an edge would produce 111 on 0,i,j. For any pair within P, an edge would produce forbidden 001 on 0,i,j. Thus both P and Q are independent. Every Q member preceding a P member must be adjacent to it, by the ordered triple 0,q,p (a missing q,p would produce 100).

Suppose a cross-edge is missing, at p<q with p in P, q in Q. A Q member earlier than p is adjacent to p, and would give 100 on that triple (both Q independent, p-q missing). So p precedes every Q. A P member later than q similarly gives 001; q follows every P. More strongly, for fixed q, any later P member p' must be nonadjacent to q: if p'<q, then bits on p,p',q are 001; if p'>q, the preceding-Q rule forces 001. All P members later than p therefore precede every Q as well. Earlier P members do so automatically. Hence P is an initial consecutive block, Q the final block. In each Q column, neighbors in the p-row P form an initial prefix of length h_j>=1 (0 is always adjacent). For Q columns j<k, h_j<=h_k, since a row adjacent to j but nonadjacent to k gives 100. Conversely any full cross-cut (arbitrary interspersed P,Q) and any such nondecreasing Ferrers threshold has exactly the allowed local triple patterns: triples in one part have bits all zero, two members of P followed by Q have only possible odd 010, and P followed by two Q the same. This is the full description of locally admissible sign patterns.

There are exactly 2^r-r such patterns: 2^(r-1) balanced cuts, plus sum over positive p+q=r of (binomial(r-1,q)-1) nonbalanced cuts with P initial and sorted h_j in [1,p]. This also holds r=1,2; the empty arrangement r=0 is harmless but excluded from this count.

## 3. The five-strand obstruction and four-strand rigidity

If there are two different proper thresholds 1<=a<b<p, choose P rows i0<a, a<=i1<b, b<=i2 and their respective Q columns with thresholds a,b. On the induced five strands (three P then two Q), the thresholds are exactly [1,2]. The finite fact is that every possible five-strand crossing order for this sign pattern has a self reach, so any no-self arrangement has only one proper threshold. Since at least one proper threshold exists in the nonbalanced case, the proper thresholds form a prefix of equal value h<p, followed by full ones. The four blocks X=P prefix length h, Y=P suffix, Z=Q proper columns, W=Q full columns yield the rectangle.

The finite facts needed here and for chirality propagation are exhaustively certified without depending on a drawing or presumed stretchability. Assign an arbitrary bit to every ordered triple, corresponding to one of its two crossing orders in section 2. For every strand this specifies a tournament of the relative order of all its r-1 labeled crossings. If its indegrees are exactly 0,1,...,r-2, it has a unique consistent total order: the only indegree-zero vertex beats all others, remove it and induct. Otherwise discard the candidate. Every true arc arrangement supplies a surviving bit assignment. At r=3,4,5 the total assignments are 2,16,1024 and surviving consistent orders are exactly 2,8,62. For these small sizes an additional independent generation starts with an adjacent-swap sorting network and applies all consecutive empty triangle flips; it reaches precisely those same orders. Thus the necessary superset control includes all topologically possible arrangements even without invoking completeness of the flips. Code phaseOrders and independentOrders give the first enumeration, flipArrangements the second.

At r=5, threshold [1,2], the native summary includes each of the 62 crossing order lists and an explicit literal self path from BFS. All fail, proving the required five-strand obstruction. At r=4 the four nonbalanced rectangles, indexed by masses X,Y,Z,W, give the following allowed chirality rules; each has six valid and two invalid orders among the eight:
- (1,2,1,0): both XYZ triples equal chi.
- (2,1,1,0): both XYZ triples equal chi.
- (1,1,2,0): both XYZ triples equal chi.
- (1,1,1,1): XYZ and YZW opposite.

This is also a tiny independent test using phaseOrders(4), both crossing order tables, and BFS. For inconsistency the explicit self terminals can be reproduced by learned, and selfProof yields the self path.

In arbitrary block masses, varying one of x in X,y in Y,z in Z at a time and using the first three 4-strand restrictions forces all XYZ triples to share one chi. If W nonempty, restrict any x,y,z,w and the last 4-strand rule forces chi XOR 1 for YZW. The finite no-self requirements are now necessary for every r, not just an extrapolation from the enumerated range.

## 4. Geometric region lemma and sufficiency of the two phases

Gauge all Q by reversing their active orientations. At nondefect intersections active states coincide, at a defect Y×Z they are mates. Write U=X union W. All crossings within U, within Y, within Z, or between U and Y/Z are nondefects. Ignore mate switches at defects for the moment: this gives the active-only directed graph, with forward arcs along each active strand, switches at nondefects, and two separate active states at defects. It is a logical auxiliary graph, not extra physical wires.

For chi=0 the triple crossing orders force the following phase property for every indicated triplet of strands:
- each u in U encounters every Y crossing before every Z crossing, since XYZ has reference chirality zero and YZW one, and W active is reversed;
- each y in Y encounters every U crossing before every Z defect;
- each z in Z encounters every Y defect before every U crossing.
These statements are read immediately from the two three-strand order lists of section 2, with Q reversed. The corresponding active orientations for chi=1 reverse all three inequalities.

We use this region lemma. Two crossing simple reference arcs a,b divide the disk into four regions labeled by the choice of side of each. Any family of other arcs whose active inputs lie in one common region and whose active directions cross a then b (exactly once each) visits the same three successive regions. A directed walk that follows active directions and switches only within this family cannot decrease its phase: any switching intersection is off the two references, and hence lies in the same labeled region on both arcs. This remains true even with cycles among the family. Consequently it cannot travel from strictly after its b crossing to before its a crossing. Endpoints of reference crossings can be treated by taking arbitrarily small interior portions of the incident arc, since all crossings are distinct.

Three consequences are critical; all use the genuine disk regions, not just a global assumed order of unrelated crossings.

(A) There is no active-only path from any x_i, i in Y union U, to a Z state at a Y×Z defect. If such a path enters Z, take its last entry from a strand u in U (entries from Y require a mate switch, which is absent). Let y be the strand at the target defect. Fix references y,u. Every Z active input lies in the one boundary Z output block b_Z, hence in one region, and every active Z crosses y before u. After entering Z at u, a Z-only path cannot return to y crossing by the region lemma. The target state cannot itself be an entry crossing because no triple points occur.

(B) There is no active-only path from a Y state at a Y×Z defect to any active output y_i, i in Z union U. Indeed a path would have to leave Y, first via some u in U (not via Z mate switch). Fix references u and the z of the starting defect; every Y active input lies in a_Y and crosses u then z. The Y-only initial route starts at the z crossing and cannot go back to u.

(C) There is no active-only path from any x_i with i in Z to any Y state. Such a path must leave Z and reach Y through U; take its first entry into Y and the last preceding departure from Z. Fix the departing z and entering y strands. All U active inputs are a_X or b_W and lie in the same boundary circular gap from b_z to a_y; all U active outputs b_X or a_W lie in the gap from a_z to b_y. Thus all U inputs lie in the same region relative to y,z, and every U active crosses y then z. Its intermediate U-only path cannot go from after z to before y, again by the region lemma. This argument includes W=empty.

To turn these absence statements into a proof of the exact learned graph, use explicit hidden-pair transversals. At a crossing choose exactly one literal from the pair. Encode the choice by f_i(v)=1 if the active literal of strand i is chosen and by 0 otherwise. Physical compatibility requires f_i=f_j at a nondefect and f_i=1-f_j at a defect. Along every active strand f must be nondecreasing. This last condition says that whenever a chosen hidden literal is followed by an implication, its successor is chosen; mate reversal automatically gives the reverse condition on inactive literals. Selecting old source x_i requires the first state true; selecting old output y_i (which is the old source opposite the reference direction) requires the last state false. Under these conditions the chosen old set and chosen hidden literals contain no comparison edge between two selected vertices. In particular no member of that set has self reach or conflict with another: along any implication path membership in the hidden transversal propagates, and a reached barred selected old vertex would violate its last comparison edge. This is the ordinary physical signed comparison semantics and never uses the hidden-pair edge as transit.

Construct three such transversals:
1. Set f=1 on active states reachable from inputs x of Y union U, f=0 elsewhere, following active-only arcs. On every Y and U strand all states are true. At each defect, the Z state is false by (A). All physical crossing compatibilities hold, and this accommodates S1=I minus x_Z.
2. Set f=1 on active states reachable from x_Z. All Z states true, all Y states false by (C). Therefore physical compatibility at every defect and nondefect holds. This accommodates S2=x_Z union y_Y.
3. Set f=0 on active states that can reach any y of Z union U, f=1 elsewhere. All Z and U states false; every Y state at a defect is true by (B). The zero set is backward-closed, so monotonicity and all compatibilities hold. This accommodates S3=O minus y_Y.

The three sets partition all old terminals. They are independent and each contains only no-self terminals, proving global no-self of the entire arrangement for chi=0, including arbitrary numbers of other crossings within the three phases. No positive-path assumption besides the geometry is used.

Every edge between distinct S classes exists. Direct strands give x_i-y_i. At a nondefect a one-switch path gives x_i-y_j and x_j-y_i, at a defect it gives x_i-x_j and y_i-y_j. The only missing interclass edge types are x_u-x_z, y_u-y_y, x_y-y_z (u in U,y in Y,z in Z). Each follows from the odd triple consisting of those three strands, using its forced phase. Specifically the three-strand 010 table for XYZ, chi=0 (and for YZW, chi=1 with active Q reversed) gives all three edges. These paths persist within the larger arrangement by splicing retained-strand portions. This proves exact complete tripartite H. For chi=1 simultaneously reverse every active direction, exchanging inputs/outputs; the three phase inequalities become chi=0 and the same proof yields the stated complementary classes.

For the balanced case there are no defects, so choosing all active states or all inactive states gives independent I and O and no self. Direct strands and every one-switch crossing supply every x_i-y_j. Thus H is complete bipartite, with no chirality constraint.

## 5. Straight rational realization for every block mass

There are actual rational parabola configurations for the 3 and 4 macro strands, with both normalized chiral modes. The increasing parameters t for points (t,t²) in the prescribed boundary order are:
- three, chi0: 18,143,244,357,486,671.
- three, chi1: 2,167,172,249,346,491.
- four, chi0: 14,115,236,261,378,515,564,613.
- four, chi1: 20,125,182,351,488,553,642,759.
Each line intersection is exact at x=(t_a t_b - t_c t_d)/(t_a+t_b-t_c-t_d), y=(t_a+t_b)x-t_a t_b. All crossings are transverse and distinct. Expand each macro endpoint into as many consecutive nearby rational parabola points as its block mass; pair them in corresponding increasing order. The points remain in strict convex position and all micro chords alternate. Every odd triple has three distinct macro types, so continuity at the macro transverse, nonconcurrent configuration guarantees that its crossing order survives all sufficiently small displacements. Avoid all finitely many accidental triple-concurrence algebraic equalities among micro chords by choosing distinct parameters in these open neighborhoods. Each such equation is nonidentically zero (vary a single endpoint of one chord not in the other two, which changes its line), so the complement is dense and rational choices exist. The whole arrangement has the same normalized uniform chi. Section 4 proves it physical and no-self with the exact H.

This also supplies the correct planar crossing splits: at each crossing, group the adjacent equal-state ports and expand into a short hidden matching edge. Actual rotation-system Euler and fixed boundary face, literal BFS, and comparison wire edges are independently checked for 18 explicit integer-parameter cluster arrangements, including masses (7,5,6,7), r=25 (50 old terminals). These controls are not needed to assume any unproved global straightening of arbitrary strand systems.

## 6. Exact controls and significance

The source is self-contained Node JS; output native-summary.json. It enumerates all raw sign graphs through r=7 and independently compares the triple test, Ferrers classifier and direct pattern generator. Counts r=2..7: 2,5,12,27,58,121. It uses direct triple-assignment orders through r=5 and independent adjacent triangle flips through r=6. Full checked sign/layout pairs: r3=10, r4=96, r5=1674, r6=52664; total 54444. No-self yes counts 10,88,1342,36840; each matches exactly the balanced or rectangle-uniform condition and the full predicted multipartite H (not only checking self). The five-strand obstruction includes all 62 ordered self path witnesses; the r4 table is reproducible independently. The exact rational straight cluster controls provide a separate physically expanded rotation graph with boundary ring and mate-reversed BFS.

The theorem provides a real structural compression of signed holonomy: a crossing clique is either a globally coherent two-sheet bank or one rectangular chiral defect causing precisely three independent old colors. It rules out high-dimensional Ferrers defects in arbitrary r using a genuine localized obstruction, while the uniform-rectangle sufficiency relies on Jordan regions and three physical transversals at arbitrary r. It is not a graph-only characterization of arbitrary B5; multiple crossing cliques can impose mutually incompatible global phases, and arbitrary feasible H may use extra shared old endpoints or noncrossing strands. The broader local-to-global gluing and genuine nonstretchability questions remain distinct from this theorem.
