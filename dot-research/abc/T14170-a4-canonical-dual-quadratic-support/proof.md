# A4 — canonical Farkas certificates and a quadratic support barrier

## Scope and result

Let V=(v_0,...,v_{m-1}), m≥5, be a strictly convex planar polygon in simple chord general position, meaning no three internal chord lines concur at an interior crossing. The continuous polygon-shaving problem asks for a nonnegative line-null measure of total mass m−4, supported in the polygon, with each maximal open chord cap containing r original vertices having mass r−1. We use the exact earlier angle-structure equivalence (A4-shaving-angle-structure-flip-transport). In particular all open singleton ears have zero mass, and every crossing on an ear chord has prescribed formal angles 1/2 (angles normalized by π). Write K₂ for the polygon after removing all open singleton ears; eligible cells are the full arrangement cells strictly inside K₂. A long chord has at least two intermediate original vertices on each boundary arc, while an ear chord has just one on one side.

We prove (1) a new simpler dual characterization in which every obstruction can be chosen with exactly zero alternating difference at every inner crossing, (2) an exact cap-linear representation of those canonical certificates, (3) a support lower bound 2m−9 for any canonical obstruction, and (4) if V is a smallest-cardinality generic counterexample, every canonical certificate has at least m(m−5)/4+2 positive cells. Moreover its oriented active chord graph has at least two edges at each original vertex, one cap directed to each side of that vertex's fan. These statements are conditional obstructions, not an actual counterexample or unrestricted existence theorem. The earlier integer integrality gap is not a continuous infeasibility example.

## 1. Remove the angle box without changing feasibility

At each inner crossing choose a variable y equal to twice its deviation from the all-right-angle assignment, with an arbitrary fixed sign convention. For an eligible cell C with k_C corners, its mass is

                 M_C = k_C−4 + (B y)_C,                     (1)

where a column of B has alternating +1,−1,+1,−1 on the four cells at the inner crossing, and zeros elsewhere. The variables can initially range over all real numbers: all full cells outside K₂ have identically zero mass because the prescribed peripheral original angles and ear crossing angles give zero defect to every singleton-ear fan triangle. The signs in B are arbitrary per column.

The point that makes unbounded (1) equivalent to the old bounded linear program is geometric. The Euler cell-deficit additivity from the prior theorem uses only the supplementary and opposite angle equalities, not angle positivity. Apply it to either adjacent wedge triangle at any crossing x of chords (a,c),(b,d), where the original endpoints are in cyclic order. The wedge (x,a,b) has signed mass 2(1−e_ab/2−θ_ab), where e_ab=1 exactly when a,b form an original hull edge. Its mass is nonnegative if all full cell masses are nonnegative. Thus θ_ab≤1−e_ab/2≤1. The adjacent wedge gives θ_bc=1−θ_ab≤1. Hence θ_ab≥0. This deduction applies to all four sectors and is independent of any a priori angle box. The prescribed angles outside K₂ lie in [0,1] already. Thus M≥0 implies that all the free crossing angles lie in [0,1]; the angle-structure theorem then supplies an actual shaving measure. Conversely such a measure gives feasible variables.

By the ordinary real Farkas alternative, (1) is infeasible exactly when there exist λ_C≥0 on eligible cells satisfying

              B^T λ = 0,       Σ_C (4−k_C)λ_C > 0.           (2)

We call (2) canonical. The first condition says at each inner crossing the sums of the opposite pair weights agree. In contrast, the previous bounded-box dual allowed nonzero alternating differences and an L¹ penalty; we do not claim that every violation in that older dual is canonical.

## 2. Canonical potentials are exactly cap-linear

The graph of eligible cells adjacent along internal segments is connected, since K₂ is convex and generic paths between cell interiors can avoid all finitely many crossing points. At an inner crossing of a long chord e, B^Tλ=0 is exactly the equality of the oriented jumps across e immediately before and after the crossing. Consequently its jump J_e is constant along the complete retained e-segment. With the orientation chosen separately for each nonzero jump, J_e>0 toward a particular open side H_e. Subtracting Σ_e J_e 1_{H_e} from the piecewise constant λ on eligible open cells removes every internal adjacency jump, so the difference is a constant c. The reverse implication holds because each halfplane indicator has zero alternating difference at every crossing. Thus all canonical potentials are precisely the restrictions to eligible open cells of functions

                     f(x)=c+Σ_{e active} J_e 1_{H_e}(x),     (3)

with J_e>0 after orienting each active long chord. We use open halfplanes; all equalities on eligible cells are off lines. At an original vertex all incident chord indicators are zero in (3).

Let r_e=|V∩H_e|. The symbolic target functional on this representation is

                     L_V(f)=(m−4)c+Σ_e J_e(r_e−1).           (4)

By Euler additivity even the initial signed all-right-angle cell masses k_C−4 have the correct total and cap target loads. Therefore L_V(f)=Σ_C (k_C−4)λ_C. This also proves that the functional is independent of any representational ambiguity; alternatively the active jumps and constant are unique. A canonical obstruction is exactly such an f nonnegative on every eligible open cell but with L_V(f)<0. A constant nonnegative f cannot be an obstruction, because m−4>0.

## 3. A long chord needs linearly many support cells

Write the cyclic distance between the endpoints of a long chord e as a, with b=m−a, a,b≥3. A disjoint chord crosses e in its interior exactly when one endpoint is among the a−1 strict intermediate vertices on one arc and the other among the b−1 on the other. This gives (a−1)(b−1) distinct interior crossings by simple general position. Exactly two of these crossings are on ear chords, those of the two endpoints of e. Indeed the only chords crossing an ear chord must have the isolated original apex of that ear as an endpoint; moreover both endpoint ears do cross e. Every other crossing of e lies in the strict interior of K₂. To see this independently, a disjoint crossing pair cannot enter an open singleton ear, since both chords would require the same apex endpoint for that ear. If a crossing lands on an ear line in K, either one crossed chord is that ear or there is a forbidden triple. The retained e-segment thus has exactly (a−1)(b−1)−2 inner crossings and

                  (a−1)(b−1)−1 ≥ 2m−9                       (5)

consecutive open intervals between them and the endpoint ear crossings.

On each interval there is one eligible adjacent cell on each side. All same-side cells are distinct: a convex cell cannot meet separated intervals on the same chord boundary, and the intervening distinct crossing line changes sign once along e, separating those cells. At any active chord the higher-weight side is positive on each interval because the other side is nonnegative and the jump is positive. Thus every canonical obstruction, which has an active chord, has ≥2m−9 positive cells.

## 4. Removing one vertex forces two active incident chords

Assume now V is a counterexample with the smallest number of vertices among strictly convex polygons with simple crossings. (The case m=5 is feasible, so W below has at least five vertices.) Put W=V\{u}. This smaller stock is still strictly convex and its chord arrangement is simple; by minimality it has a feasible line-null measure.

We first record two facts about deletion. K₂(W) is contained in K₂(V): it lies in conv(W), which excludes the open ear at u. The ears at vertices other than u and its two neighbors do not change. At either neighbor of u the new ear is enlarged to a cap that, in the old polygon, contains the old ear and the now-deleted adjacent original vertex u. Equivalently it is the maximal cap of the two consecutive original labels (that neighbor and u), with adjacent excluded vertices as endpoints. This follows by convexity and the maximal-cap nesting property. Consequently all cells of K₂(W) avoid the old open ears.

For a positive active side H_e with chord endpoint u, replace u by the adjacent original vertex just outside the included boundary arc (not by the neighbor inside the arc). The new chord in W has exactly the same included original vertex block, which never included u. Its open cap H'_e contains the old H_e within conv(W), apart from possible line boundaries. To verify directly, the closure of old H_e∩conv(W) is the convex hull of its W vertices plus its boundary intersections on the hull edges of W. The unchanged endpoint of e remains one endpoint of the new chord; the other intersection on the new W hull lies between u's previous and next neighbors on the replacing hull edge. Rotating the chord from that point toward the outside neighbor only enlarges its old cap within this convex hull. All nonincident active sides remain actual chord caps in W, with count reduced by exactly 1 when they included u; they can become singleton caps but not empty caps, since every active old chord was long.

Write g_u for (3) with all u-incident summands omitted, and form f'_u on W by replacing every u-incident cap with the enlarged H'_e, keeping all coefficients and c. Positivity of J_e gives f'_u≥f at points off all old/new lines inside K₂(W), hence f'_u is nonnegative there. The W measure is null on W chord lines, not necessarily old chords through u, but f'_u is constant on each open W cell; nonnegativity at a dense set off both finite line families implies nonnegativity throughout each open W cell. It follows by integrating against that measure that L_W(f'_u)≥0. The counts in (4) give the exact functional difference

            L_V(f)−L_W(f'_u)
                   = c+Σ_{e not incident to u} J_e1_{H_e}(u)
                   = g_u(u).                               (6)

The unchanged included block gives zero contribution for each incident cap. Since L_V(f)<0, (6) implies g_u(u)<0 for every u.

No nonincident active chord can enter the open old singleton ear at u or cross the strict interior of its retained ear segment: this requires endpoint u by the chord alternation criterion. Such a line also cannot pass through u (strict convexity). Therefore g_u=g_u(u) on the open retained ear segment, except possibly crossings of incident lines; the same constant persists on the immediately inner neighborhood of any such point. Each old long chord incident to u crosses this retained segment at a distinct point strictly between its two endpoints. Indeed the ear chord is crossed and all other ear complements contain the old chord, with strict sign except at its own opposite endpoint ear; the two neighboring ear chords bound the retained segment. Its active side H_e covers just one of the two end-side subintervals of this ear segment; both ends cannot lie on a common active side.

Since g_u(u)<0 and f≥0 inside K₂, the active incident sides must jointly cover the whole retained ear segment, off the finitely many crossings. This is impossible if there is no incident active chord, or only one, or all active incident sides cover the same end. Select a nonempty subinterval near the uncovered end and move slightly into the adjacent eligible open cell avoiding every chord. There every incident indicator is zero and f=g_u(u)<0, a contradiction. Thus each original vertex has at least two distinct active incident chords, at least one oriented toward each side of its original fan. In particular the number of active chords is at least m.

For the statement about the smallest counterexample we use simple strictly convex stock throughout. If a smallest counterexample is instead defined among atomic-feasibility instances, the prior closed-cone/open-failure and generic perturbation argument allows a generic stock of the same size; the result then applies to that generic minimum. We make no claim that a degenerate line-null failure alone can be transferred to a generic counterexample.

## 5. Quadratic support by planar charging

Let S={C:λ_C>0}, s=|S|. The eligible cell dual graph (adjacency across a nontrivial segment) is planar, simple and bipartite. A planar drawing follows the arrangement dual; two different convex cells share at most one arrangement edge (their sign patterns can differ only in the supporting line, whose segment of common boundary is a single edge); crossing a segment reverses the parity of the number of chord signs. The subgraph on S is therefore simple planar bipartite, with at most 2s−4 edges for s≥3.

There are at least m active chords by Section 4, each having at least 2m−10 distinct inner crossings by (5). Every such crossing is counted at most twice, once per intersecting chord. Thus the set X_active of inner crossings incident to an active chord has size ≥m(m−5). At each of them there is at least one positive cell by nonzero jump. Since the opposite-pair sums agree and all weights are nonnegative, neither one alone nor two positive opposite cells alone is possible. There must be an adjacent pair of positive cells. Charge this crossing to any edge of the induced dual graph joining one of these pairs. Each dual edge corresponds to a single arrangement segment, whose at most two endpoints are crossings; it receives at most two charges. For m≥6, (5) ensures s≥3. Therefore

             m(m−5) ≤ |X_active| ≤ 2|E(Q[S])| ≤ 4s−8
     and in particular          s ≥ m(m−5)/4+2.               (7)

This is a lower bound on the size of **every canonical nonnegative obstruction support at a smallest generic counterexample**. It is distinct from the prior induced-subpolygon reduction for arbitrary bounded-box dual supports. It imposes asymptotically quadratic size on this simpler canonical class, so finding a fixed-size local obstruction is structurally impossible at increasing minimal cardinalities. The proof does not imply a bound on the cardinality of a smallest counterexample, nor positive continuous feasibility in all sizes.

## 6. Native exact geometric controls

verify.py uses the literal rational 13-vertex feasible/integer-gap certificate from the earlier angle and forest packets. It independently walks the full exact chord graph, reconstructs the physical angle masses, and checks all 52 long chords' crossing counts, 1196 inner crossing incidences, 1248 distinct core intervals, and opposite-side distinct eligible cells. It tests 66 synthetic nonnegative cap-linear potentials, 39468 zero alternating-difference checks, individual jumps of both signs, the active crossing adjacency condition and support size bound. These potentials are not alleged obstructions. For all 13 original-vertex deletions it reconstructs the actual new full arrangement and verifies 374842 exact old-ear sign inequalities proving core containment. The 104 oriented incident replacement banks check equality of included vertex blocks and 796 rational containment vertices (actual old-cap closure inside new hull); 13 full target-identity calculations test (6) with both positive directions of active chords. It verifies 104 actual fan points and end-side/opposite endpoint signs, including nonincident same-side signs. All arithmetic uses exact integer determinants and Python Fractions. The universal statements follow from the proofs above; this finite positive stock is strictly an independent control.
