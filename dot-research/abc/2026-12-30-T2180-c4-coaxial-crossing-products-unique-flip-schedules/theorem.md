# Crossing-product criterion and unique monotone flip schedule for a complete two-coaxial-metric pair cover

This structural theorem concerns the same C4 planar strict exact-pair model. It gives a coordinate-based characterization of a fixed stock with complete pair cover by two members of the coaxial law Q_rho=diag(1,rho), rho>0, and an exact forced flip schedule for a generic such stock. It does not itself improve the global varying-stock G8 lower bound.

## 1. Exact crossing-product criterion for one edge

Let a,b be two sites in a planar stock without collinear triples. For any other chord c,d whose open segments cross ab, let x be their intersection and write

    x=a+t(b-a)=c+s(d-c),   0<t,s<1.

Define

    H_ab,cd(Q)=t(1-t)(b-a)^T Q(b-a),
    H_cd,ab(Q)=s(1-s)(d-c)^T Q(d-c).

The pair {a,b} is a strict exact trace of an ellipse of SPD form Q iff

    H_ab,cd(Q) < H_cd,ab(Q)

for every chord cd crossing ab. No noncrossing chord imposes an additional restriction.

Proof: a strict exact pair can be reduced to a Q-circle with its two sites on the boundary and all others strict outsiders by nested homothetic shrinking about a boundary pair site, as in the fixed-stock interval theorem; the converse is a tiny radius increase. Transform by Q^(1/2) and a common similarity so a=(-1,0), b=(1,0). A circle through them has center (0,h) and radius squared 1+h^2. For any outsider (x,y), the strict outside constraint is x^2+y^2-1-2hy>0. As no third site has y=0, outsiders above yield upper bounds h<U=(x^2+y^2-1)/(2y); those below yield lower bounds h>L=same expression. Feasibility is precisely every lower < every upper, with a missing side imposing no bound.

For one upper outsider c=(u,A) and one lower outsider d=(v,-B), A,B>0, the difference of their bounds has the sign of

    [B u^2+A v^2]/(A+B) -1 + AB
    = x0^2 -1 + AB [1+((u-v)/(A+B))^2],

where x0=(Bu+Av)/(A+B) is their crossing with the horizontal line. If |x0|>=1 this is strictly positive (AB>0), so no extra constraint comes from a segment crossing merely the extension of ab. If |x0|<1 the actual open segments cross, the first product H_ab=1-x0^2, and the second product H_cd=AB[1+((u-v)/(A+B))^2] (s(1-s)=AB/(A+B)^2). Their strict difference is exactly the desired condition. Transforming back multiplies both products by the same positive similarity scale in the Q-frame, proving the formula for arbitrary SPD. Same-side outsiders need no mutual comparison.

For diag(1,rho) each crossing comparison is an affine strict inequality in rho:

    A_e + rho B_e < A_f + rho B_f,

where A_e=t(1-t)(Delta x_e)^2, B_e=t(1-t)(Delta y_e)^2, etc. All coefficients are exact rational for rational stocks. This is a direct crossing-only equivalent of the earlier center-parameter interval theorem, and in particular explains the convex interval support of every edge.

## 2. Complete two-endpoint cover iff all crossing thresholds positively orient consistently

Suppose the two metrics at rho_1<rho_2 cover every pair of the stock. No crossing pair can both appear in the same strict Delaunay graph. Thus each crossing pair has one diagonal strict at the low metric and the other strict at the high metric. Every edge participating in at least one crossing belongs to exactly one endpoint graph; color it old or new accordingly. Globally uncrossed edges are strict at every positive rho by section 1. Every crossing is between old and new edges and has a finite positive switch threshold

    tau_ef=(A_f-A_e)/(B_e-B_f),

oriented so old e is preferred for rho<tau_ef and new f for rho>tau_ef. Its threshold lies strictly between rho_1 and rho_2.

Conversely, if every crossing comparison has a finite positive threshold with this consistent coloring/orientation, then choose rho_1 below all thresholds and rho_2 above all thresholds. Section 1 proves every old edge is strict at rho_1, every new edge at rho_2, and every uncrossed edge at both. Thus the condition is necessary and sufficient for a stock to admit some complete two-coaxial-metric cover. Its strict edge support intervals become particularly simple:

    old I_e=(0,min_{f crossing e} tau_ef),
    new I_f=(max_{e crossing f} tau_ef,infinity),
    isolated I_e=(0,infinity).

In this case the infimum achievable contrast in axis-ratio units is exactly sqrt(max_all tau/min_all tau), approached by the two outward endpoints and not attained when the crossing family is nonempty. This is the crossing-threshold specialization of the earlier fixed-stock span theorem; no center optimization or triangulation reconstruction is needed to calculate it.

## 3. Generic complete cover has a unique crossing-graph perfect matching

For a generic stock satisfying the previous condition, assume all distinct crossing quadruple switch thresholds are distinct. At any positive rho not at such a threshold, no four sites are Q_rho-cocircular if they form a convex quadrilateral with a relevant crossing; any four with one point inside the triangle cannot all be cocircular. The strict pair graph is the ordinary nondegenerate Delaunay triangulation in the transformed Euclidean plane. It has a fixed number of edges 3n-3-h, where h is the number of convex hull vertices (unchanged under invertible linear transformation). This standard triangulation fact also follows from the empty-circle criterion and Euler's formula.

Traverse rho from small to large. Every old edge can only disappear once, at its minimum incident crossing threshold; every new edge can only appear once, at its maximum incident crossing threshold; isolated edges remain. At any one distinct threshold tau_ef, only the two edges e,f can change strict membership. Constancy of the total edge count between consecutive thresholds forces that if one disappears/appears, the other appears/disappears simultaneously. Therefore removal of every old edge pairs with insertion of exactly one crossing new edge, and vice versa. The actual flip events form a perfect matching M of the bipartite crossing graph; each event is the minimum threshold for its old edge and maximum threshold for its new edge. This proof does not assume any particular flip-search algorithm.

For every unmatched crossing old e / new f, the neighbor's threshold satisfies the strict sandwich

    tau_e (removal event) < tau_ef < tau_f (insertion event),

directly from the minimum/maximum formulas and distinctness. On matching nodes, draw a directed arrow from e's event to f's event for such a crossing. It gives a directed acyclic graph of required event order. An alternating cycle relative to M in the bipartite graph would give a directed cycle of strict time order among matching nodes, impossible. Two different perfect matchings necessarily have an alternating cycle (their symmetric difference is a disjoint union of alternating even cycles). Thus M is the UNIQUE perfect matching of the crossing graph. The total contrast's extreme thresholds occur at actual matching events, by the min/max formulas, and its possible matching-event order must be a topological ordering of this forced DAG. This is a geometric constraint on complete covers, even before optimizing contrast.

## 4. Why the generic necessity applies to strict potentially degenerate covers

Endpoint strict witnesses persist under sufficiently small perturbations of the stock, so a stock satisfying the two-endpoint cover can be perturbed without changing the crossing order type or losing these same endpoint traces. One can choose such perturbations with no simultaneous distinct quadruple switch thresholds. In fact each incircle determinant is an affine function of rho with polynomial coordinate coefficients (determinant of columns x,y,x^2+rho*y^2,1). For two distinct four-label sets S,T, equality of their finite thresholds is a resultant polynomial in the stock coordinates which is not identically zero. To show this, choose S cyclic under rho=1 with its rho coefficient nonzero (the functions 1,x,y,y^2 are independent on a circle, so four distinct generic circular positions give nonzero coefficient). Fix its positions. The other quadruple T shares at most three sites with S; choose its remaining positions so T's incircle determinant at rho=1 is nonzero (choose three noncollinear and its fourth off their circle). This makes the resultant nonzero. The same reasoning excludes a zero coefficient for a relevant crossing quad by a nonzero polynomial, and collinearity is avoided as usual. The finite product of nonzero polynomials has no open zero set, hence any neighborhood of the strict witness has a generic perturbation. Therefore the crossing graph's unique-perfect-matching property is necessary for any strict complete cover, even if the particular original stock has simultaneous flips. The strict event sandwich is stated for generic stocks only; weak inequalities suffice in degeneracies.

## 5. Seven eight-site atlas classes and physical check

The independently complete seven-class necessary orientation atlas for K8 has the projection-sorted representatives in the pinned angular checker. For each of those exact codes the crossing graph has exactly one nontrivial bipartite component. The replay enumerates every crossing from its triangle signs, counts perfect matchings by exact subset DP, asserts uniqueness and reconstructs the matching and required DAG. All seven classes have a unique matching, so the structural criterion alone does not eliminate any of them. In particular hard classes 2,3 have ten events each, DAG height three, width five, and respectively 18900 and 28780 possible topological orderings. This explains both the forced pairings and the remaining freedom; no claim of complete geometric realizability of every topological ordering is made.

For the previous explicit rational eight-site strict witness, independently regenerate crossing fractions and all affine threshold roots, verify they are positive and distinct, verify consistent old/new coloring, reconstruct the matching and every unmatched sandwich, and check the actual intermediate triangulation edge counts and exact pair interval support. This yields the same fixed-stock contrast infimum as the earlier exact fixed-stock theorem, now via only crossing fractions and actual forced flip events. It is not a new global upper or lower bound; it is a structurally smaller coordinate optimization objective (extreme matching-event thresholds subject to the crossing signs).

Potential next directions are to use the rank-one limiting lifted determinant signs D_x,D_y and forced DAG to simplify coordinate realizability or derive algebraic bounds on event span. No such extra universal inequality is asserted here.
