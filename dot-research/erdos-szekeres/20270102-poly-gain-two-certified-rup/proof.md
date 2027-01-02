# Genuine crossed polygon pairs with H reassignment gain at least two: finite short-boundary necessary reduction

## 1. Exact scope

Consider a true GP planar common-(1,1,2) window: H dominance after t=y-hx, L/M/H strict slope sectors, ordinary cup edge bound 3, H-forward/LM-reversed angular edge bound 3, the reverse M/H then L angular edge maximum b, one-sector L- and H-cup bounds 1 and M-cap bound 2. The true maximum convex cardinality is K=b+2. For a comparable H endpoint pair s<t let H_P(s,t) be its actual longest H-chain edge length. H-only cup prohibition ensures that such chains are also descending-slope H caps.

Let c_s be the true maximal L-cup-out length, m_t maximal M-cap-out length, and Q_P(s,t) the true maximum over a common right endpoint e of ordinary lower cup length U(s,e) plus descending LM-only upper-tail length D_LM(t,e). A rank pair has H_P+c_s+m_t=b, a polygon pair H_P+Q_P=K. Every feasible comparable pair has both scores at most these maxima. Polygon-score attainment creates an actual convex polygon by joining a longest upper H cap, the short LM tail, and the short ordinary lower cup. Both upper and lower chains are strict and lie on opposite sides of the common endpoint chord, so their interiors cannot share a vertex.

We examine four original endpoint labels u<v<w<z in x order, with {u,v} and {w,z} both H-antichains and all four source-to-terminal comparisons H. The two ORIGINAL crossed pairs u->z and v->w are both genuine polygon-critical. Suppose their H lengths admit a total gain at least two under swapping terminals:

    H_P(u,w)+H_P(v,z) >= H_P(u,z)+H_P(v,w)+2.          (1)

This packet gives an exact ALL-b necessary finite reduction of this prospective counterexample to at most 14 real short-boundary vertices. It does not assume the prospective obstruction impossible. Any later exhaustive UNSAT certificate on a valid abstract superset of these boundaries would rule out (1) in this scope. It is not yet a general six-cut theorem.

## 2. Choose just the actual short boundary witnesses

For each of the two crossed original polygon pairs choose an attaining ordinary lower cup and LM descending tail, to the same endpoint e; denote their edge lengths a and d. They satisfy a<=3, d<=3; a>=1 (H source precedes terminal) and d may be zero. A three-edge LM cap is the general bound in the second angular window even without any H predecessor. Their point union has exactly a+d+1=Q_P(s,t)+1 vertices, since the two strict chains meet only at e. This holds if d=0, when the tail is the single right endpoint. The source s is on the lower cup and the H-terminal t is the first point of the LM tail.

Let B be the union of just these two short-witness point sets. All four original endpoints are included; all real bounds using shorter directional chains remain valid in B. It is a GP stock inherited from the original one, with at most

    |B| <= Q_P(u,z)+Q_P(v,w)+2 <= 14.                (2)

In B compute Q_B by exactly the same definition, with ordinary lower cups and LM tail paths on B only. For each of the original crossed pairs,

    Q_B(s,t) = Q_P(s,t).

The inequality <= follows by restriction, and >= follows from explicitly retained attaining short witnesses. The H distance H_B(s,t) may be much smaller than H_P(s,t); no equality for H distances is needed or assumed. This is why simply restricting to the short boundary and recomputing the original global b would be incorrect.

## 3. Actual H-extension propagation and deficiency

For any of the four comparable source-terminal pairs in the original stock write delta(s,t)=b-H_P(s,t), a nonnegative integer because the full directional cap/rank bound includes pure H caps. For every pair of retained boundary vertices r<=_H s and t<=_H q (weak order), take a longest actual H chain from r to s in B, then a longest ORIGINAL H chain from s to t in P, then a longest H chain from t to q in B. The concatenation is a strictly x-increasing H chain, with no repeated interior vertex because its segments occupy disjoint ordered x intervals. Its length is H_B(r,s)+H_P(s,t)+H_B(t,q), with the zero-edge convention when equal. By the pure H cup restriction it is a cap. It can be extended by the actual rank source/terminal credits c_B(r),m_B(q) to build the corresponding directional path of the original rank score. Likewise for any retained lower-cup and LM-tail common-endpoint witness used in Q_B(r,q), joining it to this H chain gives a true original convex polygon: the LM upper tail has slopes all smaller than H, the lower cup is strict to the same endpoint, and their interiors cannot meet. Thus the two global bounds imply

    H_B(r,s)+H_B(t,q)+c_B(r)+m_B(q) <= delta(s,t),
    H_B(r,s)+H_B(t,q)+Q_B(r,q)-2 <= delta(s,t).

Define the full propagated lower bound E_B(s,t) to be the max over all such r,q of these two left sides and 0. Then delta>=E_B. In particular the choices r=s,q=t give E_B>=Q_B(s,t)-2. Hence for each ORIGINAL crossed polygon pair (and only claiming this equality for those pairs),

    delta(s,t)=Q_P(s,t)-2=Q_B(s,t)-2=E_B(s,t).        (3)

For the swapped pairs only the inequality delta>=E_B is needed. Rewrite (1) as delta(u,z)+delta(v,w)>=2+delta(u,w)+delta(v,z); (3) yields the necessary strict propagated-deficiency inequality

    E_B(u,z)+E_B(v,w) >= 2+E_B(u,w)+E_B(v,z),         (4)

where the first two terms equal Q_B-2. These formulas contain no global b and no unseen H-chain length.

A weaker but especially convenient boundary invariant is E0_B: replace each H_B(r,s) or H_B(t,q) in the maximum by 0 for equality and 1 for a strict H comparison. This uses actual direct H edges, not fictitious reach. It is <=E_B but >=Q_B(s,t)-2 by the same r=s,q=t choice. Thus the equalities (3) and necessary inequality (4) remain valid with E0_B throughout. Because Q_B<=6, original deficiencies belong to {0,1,2,3,4}; the sum condition bounds each swapped deficiency by 6 (both nonnegative). We can equivalently use four integer guesses d1,d2,d3,d4 in those ranges such that d1=Q_B(u,z)-2, d2=Q_B(v,w)-2, d3>=E0_B(u,w), d4>=E0_B(v,z), d3+d4<=d1+d2-2, and require d1,d2 to dominate the original E0 values as well. This is a finite condition on ≤14 actual boundary vertices.

For precision, the abstract enumeration below may permit arbitrary values between E0 and the true swapped deficiencies; this is a conservative relaxation. A proof that every such finite abstract assignment is impossible suffices to rule out the genuine obstruction. A satisfying abstract assignment would NOT be a real geometric counterexample without further realization and long-H construction.

## 4. Direct pure-Boolean necessary model

The finite original boundary is encoded by one L/M/H sector for each increasing-x pair, and one turn sign (cup/cap) for each increasing-x triple. Genuine points necessarily satisfy: exactly one sector; transitivity of the H and L threshold comparisons and their complements (the long slope is a weighted average of the two consecutive slopes); the forced cup/cap order when consecutive slopes lie across either threshold; no two-edge H or L cup; no ordinary four-edge cup; no four-edge LM cap; no three-edge pure M cap; and no three-edge LM cap ending at a point with an H predecessor (otherwise prepend that H edge to reversed LM in the second angular window). The final condition needs only an actual H predecessor in the boundary; absence in the boundary does not assert absence in the original.

For four increasing-x points, the four oriented triple signs in order 123,124,134,234 change at most once. One elementary verification is to write consecutive slopes a,b,c and positive interval lengths. If a<=b<=c or a>=b>=c, all turns agree. If the initial and final turns disagree, compare the intermediate weighted averages: a>b<c or a<b>c. The comparison with the second intermediate chord is monotone in the same bend direction; the forbidden crossing pattern would require simultaneously a weighted average of b,c to exceed a and a weighted average of a,b to exceed c in the wrong orientation, which is impossible since this would force both a<c and c<a. More explicitly for a<b>c, initial sign cup and final cap, a forbidden reversal could only be C124=cap,C134=cup: C124=cap means the weighted average of b,c is <a, forcing c<a; C134=cup means the weighted average of a,b is <c, forcing a<c. The reverse bend is symmetric. Thus this signotope rule is necessary in GP. We do NOT assume every table satisfying it is geometrically realizable.

The attached Boolean finite model uses the following explicit witness roles. Four one-hot selectors A,B,W,Z specify the original endpoints in order A<B<W<Z, with the indicated antichains and all four H source-target comparisons. Two more selectors X,Y specify the two common right endpoints. Four ordered membership chains P1,T1,P2,T2 have:
- P1 ordinary lower cup from A to X; T1 LM cap from Z to X;
- P2 ordinary lower cup from B to Y; T2 LM cap from W to Y.
Each lower chain has one through three edges; each tail has zero through three. First/last membership is fixed, consecutive lower triples are cups, consecutive tail triples caps and consecutive tail pairs non-H. Within each original witness the lower and tail chain intersect only at its common endpoint. Every retained vertex is a member of at least one of these four chains. That last condition is safe because the boundary was defined as their union.

For each r,q the predicates Q_B(r,q)>=k (1<=k<=6) explicitly enumerate every ordinary lower chain of length 0..3 and LM cap-tail of length 0..3 with common right endpoint and total >=k. A zero-edge chain is permitted exactly at its own endpoint. L-cup and M-cap ordinal credit thresholds are also explicitly encoded. For each potential long edge s,t and integer d=0..6 the Boolean Good(s,t,d) requires that for every retained r<=_H s and t<=_H q, the direct-extension rank and polygon inequalities above (with 0/1 extension length) hold: neither rank >=d+1 nor Q+extension>=d+3 is possible. This is exactly E0_B(s,t)<=d. Four one-hot deficiency selectors encode the lengths of the two original witness short chains as d1+2,d2+2, require all four corresponding Good constraints, and require d3+d4<=d1+d2-2. Thus every prospective real counterexample in scope gives a satisfying assignment for one of the sizes 4..14. This proof is independent of solver performance.

The direct model can optionally strengthen propagation to all boundary H chains up to length 6; this remains necessary by Section 3, but the direct 0/1 mode is already a useful relaxation. It never assumes an abstract ordinal table physical. A complete finite impossibility proof would require independently reproducible UNSAT certificates covering every size 4..14 (or another proven complete reduction). The earlier integer/weak-boundary run proved sizes 4..8 UNSAT but reached UNKNOWN at 9 before optimization. This is a historical negative computational boundary, not a theorem for n>=9. Updated pure-Boolean witness-union results and any certificate validation are reported in a separate machine-readable control/proof packet; no solver UNKNOWN will be counted as UNSAT.

## 5. Why this matters

The width-two actual ladder previously gave arbitrarily long specified cross prefixes with a two-unit reallocation gain while real rewards selected only a single pair. The present new reduction isolates exactly which short geometric reward structures are necessary to support the impossible-looking gain, independently of how long the H prefixes are. It is not enough to analyze Q alone or even a rank-only predecessor/successor correction: both rank and actual convex reward propagation along the original long H prefix are essential here. This approach complements, rather than replaces, the earlier common-cone full-cap theorem. The cones are not assumed in this packet; the original lower and tail witnesses may intrude across one another's H-boundary. The result applies only to the ordered source and terminal antichains and two genuine maximum polygon pairs described in Section 1. Other mixed rank/polygon configurations and multi-pair cyclic reassignments retain their own unresolved questions.
