# The loop skeleton has at most one topological hole

## Theorem

In every nonempty stage-generic pair-consistent three-order stock, let K_L be the simplicial triangle complex of counted two-sided triples of loop critical arcs. Put m_r equal to the number of loops in role r. Then:

* All three pair projections of K_L are complete bipartite. In fact the coordinate shared by any consecutive loop banks never interlaces: the maximal shared-stage value of the earlier bank is at most the minimal shared-stage value of the next bank.
* beta1(K_L)≤1 over every field. There is an actual strict-GP stock attaining one.
* For each slicing role, if beta1=1, its unique disconnected consecutive slice intersection occurs in the unique virtual gap whose open third-stage interval strictly contains the entire shared-stage separation interval of the two other loop banks. In particular if that interval is not contained in any such gap, beta1=0.

This settles the formerly conjectural loop-only bound. It does NOT bound beta1 of the full critical-arc complex: disconnected nonloop links can create arbitrarily many additional holes. The exact Mayer–Vietoris decomposition and ten-root clone examples give unbounded beta1(K). No proof of the full J≥n count is claimed.

## 1. Separation of consecutive loop banks

Use stage labels a,c,d. Write L0,L1,L2 for the F-maximal roots in the cyclic pairs (a,c),(c,d),(d,a), respectively. Each loop bank is ordinary increasing in its two incident stage coordinates and strictly decreasing in its other coordinate, as follows directly from pair consistency.

Take p∈L0 and q∈L1. Suppose c_p>c_q. Because p is F0-maximal, we must have a_p>a_q: otherwise q dominates p in the order of increasing a and decreasing c. Because q is F1-maximal, we must have d_p>d_q: otherwise p dominates q in the order of increasing c and decreasing d. Thus p would have all three coordinates larger than q, contrary to pair consistency. Hence always c_p≤c_q. With distinct stage ranks, equality can only occur for the same root. Rotate to get
   max_{p∈L0} c_p ≤ min_{q∈L1} c_q,
   max_{q∈L1} d_q ≤ min_{z∈L2} d_z,
   max_{z∈L2} a_z ≤ min_{p∈L0} a_p.

Every loop pair in consecutive roles therefore satisfies the overlap inequality. The loop pair extension from the cubical nerve theorem gives the complete bipartite pair projections. For clarity, for p∈L0,q∈L1 with c_p≤c_q, if d_p≥d_q then both loops are active at p. Otherwise a_p>a_q by pair consistency, and both are active at q. Choose an F2-maximal loop active at that same root. The triple is counted by its common raw witness.

## 2. A disconnected bridge must straddle the same interval

Index the role0 loop roots p_0,...,p_{m0−1} by increasing a and c; their d strictly decreases. Fix any neighboring indices i,i+1. In the cubical nerve theorem the intersection of their slice complexes is the loop-pair link at the virtual fixed role0 arc
   e=(u,v)=(a_{p_i},c_{p_{i+1}}).
It has at least one and at most two components. Grid-connected components equal bipartite link components by the interval-fiber argument. We show that if it has two, then the open d-gap between p_{i+1} and p_i must contain the entire interval
   [D*,E*] = [max_{q∈L1} d_q,min_{z∈L2}d_z].
This interval is nonempty by Section 1.

Choose a pair from each component. Write them as (P,Q) and (P',Q'), where P,P'∈L1 are ordered P<P' (increasing c and d). Their partners Q,Q'∈L2 must be in reverse order Q>Q' (increasing d and a); otherwise the monotone cross (P,Q') belongs to the link and joins the components, by the fixed-corner witness calculation. Denote P's incident coordinates (C,D), P's prime pair (C',D'), Q's (E,A), Q's prime pair (E',A'). Thus C<C',D<D', E>E',A>A'. Both original pairs are valid.

The cross (P,Q') satisfies all overlaps, and has a source witness from the second pair (P',Q'): the c≥v and a≥A' constraints are identical, its d≥D constraint is weaker than d≥D'. It therefore fails only the upper target condition. The root p_i would be such a target if d_{p_i}≤E': it has a=u and c_{p_i}<v≤C. Hence
   d_{p_i}>E'.
Similarly the cross (P',Q) satisfies all overlaps and has a target witness from the first pair (P,Q): same a≤u,d≤E constraints and weaker c≤C'. It fails only the lower source condition. The root p_{i+1} would be a source if d_{p_{i+1}}≥D': it has c=v and a_{p_{i+1}}>u≥A. Hence
   d_{p_{i+1}}<D'.
By Section 1, D'≤D*≤E*≤E'. Together these inequalities establish the strict inclusion
   (d_{p_{i+1}},d_{p_i}) ⊃ [D*,E*].
All distinct consecutive open d-gaps in the role0 loop chain are disjoint, so there can be at most one disconnected bridge. This proof uses rank comparisons and remains valid when D*=E*, when two banks share a loop root, and when m0=1 (no bridges).

## 3. Topological conclusion and quantitative shell

The exact cubical nerve slicing formula previously established is
   beta1(K_L)=Σ_i (components(S_i∩S_{i+1})−1).
Every bridge is nonempty and has at most two components. Section 2 shows at most one summand is nonzero, proving the bound, and also the stated empty-gap obstruction. Rotate the argument to obtain the description for each role. The proof does not depend on the characteristic.

Let B be the number of all nonloop arcs, H the number of nonloop arcs with disconnected loop-only pair links, C the number of filled unit cubes on the loop lattice, and sigma=J−g0−g1−g2+2 the full projection slack. All loop-only triples satisfy
   J_L = m0*m1+m1*m2+m2*m0 − (m0+m1+m2) + 1 − beta1(K_L) + C.
Indeed the loop complex is connected, has complete pair projections, and beta2(K_L)=C by the cubical theorem. For each nonloop arc e, there is at least one counted triple with the other two arcs loops; if its loop-only link is disconnected there are at least two such triples. These triples for different nonloop arcs are distinct because they contain exactly one nonloop. Consequently
   J ≥ J_L+B+H,
   sigma ≥ Σ_{r=0,1,2}(m_r−1)(m_{r+1}−1) + H + C − beta1(K_L).
This is a genuine lower bound for full slack, with the possible hole discount at most one. It does not assert that no other full triangles or homology occur.

The earlier full-complex loop folding formula now specializes to
   H ≤ beta1(K) ≤ H+1,
an exact classification of all first homology except the single loop-skeleton hole bit.

## 4. Replay

Run node check.js. It independently builds exact critical banks, loop and full two-sided triples, simplicial GF(2) boundary ranks, and the planar connected components of every consecutive loop-slice overlap. It checks the complete pair projections and all three separating intervals; every disconnected virtual bridge's strict containment of the entire other-bank interval; the sharp first-Betti upper bound; exact cube counts and the Euler and slack bounds. Includes actual integer geometric and abstract pair-consistent banks plus the strict-GP eight-point hole fixture. In that fixture the nine loop vertices yield all 26 pair edges, 18 triangles and one unit cube, with beta1=beta2=1. This proves that the bound cannot be improved. 
