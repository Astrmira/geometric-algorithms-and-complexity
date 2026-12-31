# Two exact barriers for the actual B5 Schur Pfaffian conjecture

The unrestricted conjecture (numeric principal Pfaffians nonnegative and stronger coefficientwise formal positivity of the actual weighted symmetric Schur kernel, skew by circular order) remains OPEN. Neither barrier below is a counterexample to that conjecture. The first is a physically planar counterexample to a stronger proposed identity; the second is an abstract counterexample to an overweak closure property. All work in ordinary B5 geometry only.

## I. Physical counterexample to a naive simple-path/determinant-ratio formula

For old labels 0,1,2,3 in this circular order, three actual paid pairs (4,5),(6,7),(8,9), comparison edges
 (0,4),(1,6),(2,8),(3,9),(4,9),(5,7),(6,8).
The full actual graph has plane rotation as in native-summary.json (36 darts, 6 faces including designated four-old auxiliary boundary). The positive SCC layer (choose either mate orientation) is a directed triangle. The old relation is K2,2 with alternating source/sink colors. Old self absent, all pairs productive. Deterministic positive comparison weights are 1+((a*13+b*19+a*b)%5) for sorted endpoints a,b; matching scale 6, larger than each hidden comparison row sum. The symmetric Schur response on the four old labels above diagonal is
 Y01=24/17, Y02=0, Y03=12/17, Y12=50/17, Y13=0, Y23=135/34.
Thus Pf(Yskew)=Y01 Y23+Y03 Y12=2220/289>0.

A candidate strengthened identity had asserted that Pf on even old subset S equals the sum of pairwise actual-hidden-disjoint simple augmenting old path families covering S, with each path family weighted by its product of comparison weights/matching scales times det(I-E_{I∖V(Γ)})/det(I-E), where E is the actual positive-layer hidden transition matrix, V(Γ) the used physical paid pairs and I all pairs. The rationale was simple-path Green expansions (one path case) and analogy to loop-cycle determinant formulas. This identity is FALSE. In this physical example det(I-E)=17/27, exact enumeration of all simple old paths and disjoint families gives 60/17, not 2220/289, at S=all four (all six size-two identities agree). Why it fails: both perfect old matchings in this alternating-color order are noncrossing. The two contributing products are both added in Pf, not subtracted like an ordinary determinant; cyclic shared-pair contributions remain. This is also why a direct appeal to ordinary Fomin LGV determinant cancellation cannot prove the Pf conjecture. Fomin's actual published loop-erased identity concerns fixed source order and permutation signs: https://arxiv.org/abs/math/0004083, Theorem 6.1. No claim is made that Fomin's identity itself fails.

## II. Abstract TNNP is not a sufficiently strong boundary-feedback invariant

For an actual productive no-self network cut a comparison wire into two dangling boundary ports a,b. The two ports are new temporary old labels; their self paths are impossible since a self at a temporary port would give its attached productive pair a mate reach and hence a real old self in the full network. If all intermediate ports similarly attach productive hidden pairs, after reconnecting a,b no surviving old/temporary port i may reach both cut ports (that would give i self through the reconnection). Write x_i=Y_ia, y_i=Y_ib, c=Y_ab. Then x_i y_i=0. Normalizing new wire strength α, the response update for surviving ports is
 Y'_{ij}=Y_{ij}+z(x_i y_j+y_i x_j), z=α/(1−αc),
whenever the series converges. This follows by expanding traversals of the reconnected wire; between traversals only a→b/b→a through the partial network is possible, not a→a or b→b. With c>0 any positive z occurs for α=z/(1+zc), below scalar feedback threshold 1/c. The formula regards cut-port stubs as unit weights (or absorbs their factors into α).

It might seem enough to prove this operation preserves TNNP for arbitrary TNNP boundary array with adjacent ports a,b, disjoint x,y supports. It does NOT. Take a=4,b=5 appended to old order 0,1,2,3 and upper array
 [0 4 4 2 0 4]
 [  0 6 6 0 4]
 [    0 4 1 0]
 [      0 1 0]
 [        0 6]
 [          0]
(skew lower chosen as negative transpose). All 32 even principal Pfaffians including the empty Pf are nonnegative (listing in native summary); full six-Pf=16, old four-Pf=4. x=(0,0,1,1), y=(4,4,0,0), c=6. At z=1 (α=1/7, subthreshold), updated old upper entries become 4,8,6,10,10,4 in lex edge order; old four-Pf = 16−80+60=−4. This is an abstract array, NOT asserted to be the response of any actual physical network.

A useful local positive observation: If c=0 for ACTUAL planar adjacent cut ports ordered after all others, then x_i y_j=0 for i<j. Otherwise paths i→a, j→b strictly alternate. At the physical meeting either direction of switching creates a forbidden doubly attached surviving old port (both x,y positive there), or a→b, contradicting c=0. Thus all nonzero x rows are after all nonzero y rows; the sym update is exactly the skew rank-two update −z(x yᵀ−y xᵀ) on old upper entries, and Pf on any even S is Pf K[S]+z Pf K[S,a,b] (c=0), by expansion. It preserves both numeric and coefficientwise positivity. Attempting to prove feedback closure in general only from TNNP fails specifically when c>0 (true cyclic response).

Topological route worth keeping: after cutting non-tree comparison wires of a plane physical graph, thickening a spanning tree gives a circular contour with all cut ports. Original edges form disjoint chords in the complementary disk. Because original old terminals lie on one face, peel leaf cells of the chord dissection away from that face; each cut wire can be reglued when its two ports are consecutive in the remaining contour, after all nested interior ports have been glued. This supplies a natural adjacent-wire feedback induction, but the c>0 step needs stronger invariants of actual walk responses, not arbitrary TNNP. The statement is a proposed proof route, not a proof of all cyclic cases.

## III. Independent nonnegative controls with genuine interior geometry

In addition to the prior outerplane and odd chip ring controls, native replay --grid constructs the full rectangular macro grids a,b=2…4 with actual physical split vertices and boundary stubs. Directions chosen deterministically by a seed, with occasional same-pole comparisons. Reject alternating local in/out split (not physically realizable at a macro disk) and any old self. Verify all physical pole rotations, separate old boundary cycle, Euler sphere, and literal old reach vs exact rational symmetric Schur. For 7,200 trials, 3,142 local split rejects and 347 self rejects, 3,711 actual plane stocks remain, including 691 productive cyclic cases and 3,020 acyclic. Across them 686,937 exact rational principal Pfaffians are nonnegative. Additional smaller stocks compute 6,377 truncated formal coefficients through total comparison degree 12; none negative. These controls only support the original conjecture; no universal conclusion drawn.

Native controls: node replay.js --negative, node replay.js --grid. The exact feedback array uses small integers, so all binary64 arithmetic in that finite Pf check is exact. Physical Schur and determinant ratio use reduced BigInt fractions. Formal coefficients are exact BigInt.
