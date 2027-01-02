# Nonnegative critical-arc transport and the exact plane-compatible rainbow count

## Scope

Use the actual additive strict-stage weighted planar stock and exact plane body of the preceding general positive boundary-flux theorem. Each L_r(s,t) is the weighted increasing-chain maximum with first score ≥s and last score ≤t in its two cyclic incident stages. Define inclusive boundary jumps P_r(s,t)=L_r(s,t)-L_r(s+,t), Q_r(s,t)=L_r(s,t)-L_r(s,t-). We give a new exact combinatorial interpretation of the proven plane-volume formula. This is not the known overcounting of the unrestricted independent-cut rainbow triples.

## 1. Weighted anti-Monge and nonnegative critical arcs (self-contained)

For any two increasing start cut ranks i<i' and end cut ranks j<j', the weighted chain-max table satisfies

    L(i,j')+L(i',j) ≥ L(i,j)+L(i',j').

Here ranks i denote the minimum allowed start root, ranks j the maximum allowed final root. The boundary ranks allowing no chain have L=0.

To prove the inequality, use a planar grid with nodes (k,l), 0≤k,l≤n, and horizontal/vertical increasing edges of weight zero. A root with (first-stage rank k, second-stage rank l), ranks starting at 1, allows the NE diagonal edge (k−1,l−1)→(k,l) of its weight. There is at most one root per row and column by strict scores, and diagonal edges do not cross other grid edges in their relative interiors. A directed path from (i−1,0) to (n,j) has weight exactly the sum of its selected root diagonal edges; these form a strictly increasing chain. Conversely any eligible increasing chain extends to such a path by the free horizontal and vertical edges. Thus L(i,j) is the maximum such path weight, including the empty chain via free edges.

Take maximizing paths from (i−1,0) to (n,j), and from (i'−1,0) to (n,j'). Their boundary endpoints interleave around the rectangle: first two starts in increasing order on the bottom, then their two ends in increasing order on the right. Planar paths with these alternating endpoints must meet. To justify boundary contacts as well, if they were disjoint, their compact embedded images would have a positive separation, and could be displaced slightly near the outer boundary into the rectangle except their four specified endpoints, giving disjoint arcs with alternating endpoints, impossible by the Jordan separation theorem. Diagonal edges only meet other edges at grid vertices or coincide, so there is a shared vertex. Swap the tails after that vertex: the two new directed paths have the cross endpoints (i−1,0) to (n,j'), (i'−1,0) to (n,j), and the same total weight. Their individual maxima dominate these weights, proving the inequality. Degenerate outer boundary ranks i=n+1 or j=0 give the same inequality by elementary monotonicity (and empty-chain cases); alternatively add a free final grid row and column.

Thus for every stage score pair s,t the discrete mixed difference

    M_r(s,t)=P_r(s,t)-P_r(s,t-)=Q_r(s,t)-Q_r(s+,t)

is nonnegative. By finite telescoping from the empty boundaries,

    L_r(s,t)=Σ_{u≥s,v≤t} M_r(u,v).

Call a nonzero entry M_r(u,v) a critical arc e of role r, with in-score u in stage r, out-score v in stage r+1 and weight M_r(u,v). This interpretation applies to all arbitrary nonnegative real root weights.

For further structure, the sum of the critical weights leaving the unique root x at its first-stage score u is at most w_r(x). Indeed, that row sum is P_r(u,+∞), and deleting x from any eligible chain preserves the chain with weight loss at most w_r(x); the column-sum proof from Q_r(-∞,v) is identical. A positive arc with in-root x, out-root y necessarily satisfies s_r(x)≤s_r(y) and s_{r+1}(x)≤s_{r+1}(y). Positivity implies P_r(u,v)>0 and Q_r(u,v)>0, so x must have been eligible before the first-cut deletion and y must be eligible after the second-cut addition. These are exactly the two inequalities; if x≠y both are strict. For unit weights all entries are nonnegative integers with row/column sums ≤1, hence the critical arcs form a partial permutation, and their directed label arrows follow the role dominance order (apart from possible self loops). None of these facts assumes the direct count conjecture.

## 2. Exact weighted rainbow formula, now WITH the real plane constraint

Choose one critical arc e_r of each role. Let its in/out scores be in_r,out_r in stages r,r+1. Define a cut box in the actual three-dimensional stage-cut coordinates,

    B(e_0,e_1,e_2)=
      [out_2,in_0] × [out_0,in_1] × [out_1,in_2].

It is empty if any lower endpoint exceeds the corresponding upper. Call the triple plane-compatible precisely when this box is nonempty and intersects a+c+d=0. Equivalently, its three interval constraints hold and its lower endpoint sum is ≤0≤ its upper endpoint sum.

**Theorem.**

    Vol D_Π(S) = Σ_{plane-compatible critical arc triples}
                       M_0(e_0) M_1(e_1) M_2(e_2).

For unit weights this is the exact cardinality of plane-compatible rainbow critical-arc triples.

**Proof.** Apply the exact positive boundary-flux formula from the preceding theorem. Substitute the critical telescoping identity into the spectator L_0, and its single-coordinate differences into P_1,P_2,Q_1,Q_2. Explicitly,

    P_r(s,t)=Σ_{v≤t} M_r(s,v),  Q_r(s,t)=Σ_{u≥s} M_r(u,t),

with the indicated strict other-cut limits replacing ≤ or ≥ by strict inequalities where applicable. For any fixed triple of critical arcs, its coefficient appears in a term of the first, second, or third boundary sum precisely in these respective conditions, writing (l_a,l_c,l_d) and (h_a,h_c,h_d) for the lower/upper endpoints of its cut box:

    1. a=l_a, d=l_d, c=-l_a-l_d in [l_c,h_c);
    2. c=h_c, d=h_d, a=-h_c-h_d in (l_a,h_a];
    3. a=l_a, c=h_c, d=-l_a-h_c in [l_d,h_d].

In each case the fixed endpoints must also satisfy their opposite bounds, and the displayed interval checks the remaining coordinate. Thus the necessary common nonemptiness of the cut box is enforced. For example in the first term the spectator constraints in_0≥out_2 and out_0≤c provide the a/c bounds, Q_2 requires in_2≥out_1, and Q_1 at c+ requires in_1>c. The other terms are analogous.

For a nonempty cut box consider its monotone three-edge path from the all-lower corner to the all-upper corner: first increase c, then d, then a. Along it the coordinate sum is monotone, and its zero level is met iff the box intersects the zero-sum plane. The conditions above are exactly intersection with the first edge excluding its upper endpoint, the second edge including both endpoints, or the last edge excluding its lower endpoint. This convention counts exactly one hit whenever the sum range contains zero. If an edge has zero length, the first/last strict-sided edges are empty as appropriate; if the middle is a point at zero it receives the hit. If none of the three conditions holds the plane does not meet the box. Therefore each compatible triple contributes its product of weights exactly once in the flux expansion, and every incompatible triple contributes zero. This proves the formula.

In particular the formula is invariant under cyclic change of which coordinate's flux is used, since the geometric plane compatibility of a triple is invariant. No root-local labeling or matching is asserted.

## 3. A specific natural Hall approach is false

The representation does imply that for each root x, the critical arcs of every role active at its own scores contribute a total weight L_r(s_r(x),s_{r+1}(x))≥w_r(x), by the singleton x witness. Thus one might conjecture that in the unit case roots can be matched injectively to rainbow critical-arc triples active at their **own** plane-cut point. Such a matching would suffice for the direct count, but it is false.

Take these seven actual integer planar coordinates (a,b), giving stage scores (a,b-a,-b), in label order 0,...,6:

    (98136,70087),(62386,29988),(76470,54011),
    (40923,56475),(96034,56644),(69751,90881),(22714,12531).

All per-stage scores are distinct. With unit weights, the exact critical arcs in each role, indexed 0,1,... in increasing in-score order, are these label pairs:

    role0: (6,5), (4,4), (0,0);
    role1: (0,3), (2,6), (5,5);
    role2: (3,1), (6,6).

The in-root, out-root pairs, not abstract edges, are determined by their exact chain-max mixed differences. Roots 2,3,6 each have exactly the same product of active arc sets at their own three cut scores:

    role0 {1,2}, role1 {2}, role2 {1}.

Hence these three distinct roots have only two available triples, namely (1,2,1) and (2,2,1). The local Hall condition fails. The actual full plane-compatible critical-triple count is 11, so this is NOT a counterexample to the direct plane-count inequality 7≤11, only a rigorous obstruction to the own-cut matching approach. Any general assignment realizing n≤Vol D_Π must allow nonlocal labels/charges or a genuinely different accounting law.

## 4. Independent exact replay

The checker computes all three weighted chain-max rank tables from actual integer stocks, reconstructs each L from its critical arc mass, checks all row/column weight bounds and role dominance of their endpoints, enumerates every compatible critical-arc triple, verifies the unique 3-edge crossing convention including exact zero sums, and compares the weighted rainbow sum against the independent actual plane-cut interval enumeration of D_Π.

4,000 stocks, 25,821 roots, 1,334 unit and 1,333 zero-allowed weighted banks; 37,006 nonzero weighted critical arcs, 92,714 actual plane-compatible unweighted arc triples (weighted contribution 733,625); 982 triples with a zero lower or upper sum. Exactly 36,152/19,881/36,681 compatible triples were counted by first/last/middle edges, respectively, and every one had a unique assigned crossing. The seven-root Hall obstruction is replayed by its exact coordinates and row tables, not by numeric optimization.

## 5. Meaning and limitations

The unrestricted independent-threshold rainbow count can overcount the full degree body, as earlier counterexamples establish. The new theorem does NOT claim that count is equal to the full body. It is the exact **actual plane compatibility restriction** of the critical-arc triples that gives the plane volume. This isolates a specific finite combinatorial problem on weighted partial-permutation transport arcs and authentic sum-zero interval intersections. The original weighted lower bound by the sum of root products remains unproved, and the explicit Hall obstruction rules out the simplest local injection.