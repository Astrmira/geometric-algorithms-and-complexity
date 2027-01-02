# Actual crossing and terminal-envelope structure of the saturated residual

This is a further necessary geometric condition on the only residual of saturated-earliest-top-residual-r-clique.md. It uses the same assumptions, in particular no high fullheight root. It does not complete the final deletion problem.

Write D0=(d0=a0,d1,...,db) in its true cap order, one representative at each low incoming cap level. Let t=A_r=d_r be the mixed cap-only double-row source associated to an unhit second-label Q-port p=P_r. Let an unhit K-cap be

    C=(a,p=w0,w1,...,w_(b-1),q),

where a=A_s is its actual suffix-minimum source and q is the earliest top. From the preceding proof,

    a<d_s<t<p<q,    s<r,    1<=h(p)<=b-2,
    D0 followed by q is an actual K-cap.

In particular q cannot have incoming second height exactly one: it would admit an actual nonfirst incoming cup2 edge with terminal cap rank one, the same lower-cup contradiction to the K-cap from a0 to q. It is not asserted that q is cap-only; second height >=2 is allowed.

Let D(x) denote the continuous polygonal concave graph through the actual chain D0,q on the real x interval from a0 to q.

## 1. The unhit source lies below D

The same-row representative d_s is T1 and a precedes it. Therefore in the adjacent D0 interval containing a, say d_j<a<d_(j+1), we have j+1<=s. If the edge a->d_(j+1) were R, it would append to a longest actual incoming cap ending a (cardinality s+1), forcing c(d_(j+1))>=s+2, whereas its exact level is j+2<=s+1. Hence this edge is not R and supports an actual incoming cup2. The next endpoint is necessarily T1 and its incoming second height is one, so this edge's actual terminal cap rank is one. In particular the specific turn d_j,a,d_(j+1) is a strict cup. This proves a.y<D(a.x).

## 2. Every actual unhit suffix internal label is non-cap-only and lies above D

Any cap-only A_j situated strictly after t and before q must belong to D0. Otherwise its same low rank row representative would be a distinct retained T1 d_j. Their actual same-row B edge supports incoming cup2 and prepends to all caps at d_j. If d_j is a Bport, A_j is a fullheight h=b source, incompatible with its C successor q. If d_j is a K-only port outside Q, it makes A_j an actual K-cap source; its C successor q puts this port in Q, contradictory. This exhausts the possible retained T1 representatives.

Consequently every internal w_i of the unhit suffix is non-cap-only. Such a label has R edges into every later D0 representative: a cap-only target is automatic, and for a T1 target an incoming cup2 on that prescribed edge would require incoming rank cell (2,1) in the target's ideal but missing at the source, by exact incoming ideal separation. That cell is already present at a non-cap-only source. Also every w_i->q is C and hence R, since t<w_i<q and q is the minimum-y suffix label of t.

Consider the D0,q interval d_j<w_i<d_(j+1), using d_(b+1)=q. Since w_i>t, j>=r>=1. Insert w_i into the actual full K-cap D0,q at that interval. The turn d_j,w_i,d_(j+1) is cap by the just-proved R edge out of w_i. The following turn involving w_i and two consecutive D0 vertices is also cap by the R-clique property of D0 (or by its last edge to q, which is C because it lies after t); at the endpoint no such extra turn is needed. Thus the only possible failed turn is d_(j-1),d_j,w_i. It must be cup, else this insertion gives a forbidden (K+1)-cap.

This places w_i strictly above the affine extension of the preceding D edge d_(j-1)->d_j. Strict concavity of D gives w_i.y>D(w_i.x) as well. Combined with section 1, the very first edge a->p crosses the D polygonal graph from below to above. At every subsequent actual interior vertex of C its vertex position is strictly above D, and the common terminal q is a genuine shared endpoint.

## 3. The actual terminal C polyline dominates D continuously

Write the cap C's genuine edge slope sequence; it is strictly decreasing and transitions from positive to negative at most once. Its first two edges are positive (the first a->p because a is a suffix minimum; the next by the previous saturated proof). There are at least two negative terminal edges: its positive prefix has length at most 1+h(p)<=b-1, whereas the cap has b+1 edges.

Consider an edge x->y of C with x at p or later, and suppose the next edge of C is negative (C-type), or y=q is its last endpoint. If any actual D0 point d with x<d<y lay strictly above chord xy, the point could be inserted into C. The preceding turn into x->d is cap because x is non-cap-only and d is a D0 representative, so x->d is R. The middle turn x,d,y is cap by the assumed location above chord. The following turn d,y,z (when present) is cap because y->z is C and thus universally R. All other turns of C are unchanged. This would give an actual (K+1)-cap, impossible.

It follows that no intervening D0 vertex lies above that C edge. At its actual endpoints, the C vertex is above D by section 2 (or equals D at q). As D is piecewise affine, the entire D graph over that interval lies at or below the C edge. Hence the continuous C polygonal graph **dominates D over the entire interval from the beginning of C's last positive edge through its negative tail to q**. That last positive edge begins at p or later, as required.

The first edge a->p crosses from below to above; the terminal part is then an actual upper-envelope domination. Earlier positive C edges of the suffix might still have D bulges between their vertices; no continuous domination is asserted on them. This last distinction matters: vertexwise height above a concave graph does not by itself imply segmentwise domination.

## Scope

All inequalities concern the two actual longest caps, their exact incoming rank records, and true x/y geometry. No abstract order type is asserted realizable. The crossing and terminal-envelope statements give a concrete shape restriction on every still-unhit cap of the saturated b>=3 pattern. A final argument forcing a redundant member of D0, a budget-preserving substitution by q, or a genuine extra convex vertex is not supplied here.
