# Exact active critical-arc transport criterion and a new all-real-weight plane-count class

## Result and scope

For the actual strict three-stage planar stock, use the weighted chain maxima L_r(s,t), nonnegative critical arc weights M_r(u,v), and the exact plane-compatible critical-arc rainbow formula of the preceding theorems. A **loop** critical arc is one whose input and output scores are from the same actual root. A nonloop arc has distinct in/out roots, necessarily strictly increasing in both scores.

We prove:

1. For any single weighted role, there exists a measurable assignment of every root's role weight to its **own-cut-active** critical arc slots, with each slot's assigned roots a role antichain, **iff all positive critical arcs of that role are loops**.
2. If any one of the three roles satisfies this exact all-loop condition, then the full weighted plane-count lower bound holds:

    Vol D_Π(S) ≥ Σ_x w_0(x)w_1(x)w_2(x).

No cardinality, macro decomposition, sign, or other-role restriction is imposed. The result applies to arbitrary nonnegative real weights, including zeros. It includes a useful order-preserving critical support sufficient condition (Section 5), but for weighted stocks the all-loop condition is strictly broader.

The proof is a genuinely nonlocal two-stage transport: the first stage assigns one role's slot along actual opposite-poset chains; the second allocates the remaining pair of critical arc labels via eligible-chain height prefixes. It does not assert a local own-root rainbow triple injection (that is false).

## 1. A supermodular longest-chain law on opposite-poset upsets

Fix one role and suppress its index. Let its two scores be s,t, and define the opposite partial order F by

    x ≤_F y iff s(x)≤s(y) and t(x)≥t(y).

Distinct-root comparisons are strict whenever both hold. The role's increasing chains are precisely the antichains of F. Define ℓ(U) as the maximum weight of an F-antichain in a subset U, with zero allowed.

**Lemma.** For F-upsets U,V (upward closed under ≤_F),

    ℓ(U∪V)+ℓ(U∩V) ≥ ℓ(U)+ℓ(V).

**Proof.** Choose maximum F-antichains C⊂U and D⊂V and regard them as two labeled copies if a root occurs in both. Form a bipartite conflict graph between the original C-side and D-side, joining F-comparable roots; also join two copies of the same root (since a strict chain cannot use that root twice). Each such duplicate-copy edge is an isolated component: every other root on either original side is F-incomparable to this common root.

Orient every remaining conflict edge from its smaller F-root to its larger F-root. No vertex can have both an incoming and an outgoing conflict: its two neighbors would then be comparable by transitivity, contradicting the original opposite-side antichain. Therefore within every connected component with an edge, all edges orient from one original side (sources) to the other (sinks), by propagation along paths.

A vertex in C belonging to U\V cannot be oriented into from its conflict neighbor in D⊂V, since V is upward closed; hence all of its conflicts point outward. The analogous assertion holds for D vertices in V\U. Such opposite-side exclusive vertices cannot share a connected component, because in each component with edges exactly one original side is the source side. Isolated vertices trivially present no obstruction.

Now, for each component independently, retain or swap its two original-side labels to put every exclusive vertex of that component into the new union antichain. Every remaining vertex assigned to the other new antichain is shared (in U∩V). Independence of the two new color classes in the conflict graph, together with the original within-side antichain property, makes them F-antichains. The duplicate-copy component assigns its copies to different antichains, so neither new antichain repeats a root. Their total weight is exactly the multiset sum of the two old antichains' weights. Their maxima in U∪V and U∩V dominate that weight, proving the lemma.

## 2. Exact all-loop characterization of one-role active assignment

For a root x put m_x=M(s_x,t_x), the weight of its diagonal loop, possibly zero. The principal F-upset ↑x is its own-cut-active root rectangle {s≥s_x,t≤t_x}. Because the two score orders are strict, removing x from this principal upset is the same as making either of these boundary inequalities strict. Moreover P(s_x,t_x^-)=0 because x is ineligible before the output threshold reaches its own score. Therefore

    ℓ(↑x)−ℓ(↑x\{x}) = M(s_x,t_x) = m_x.

Consider any top-down linear extension of F, adding roots one at a time while every prefix is an upset. Immediately before adding x, let U be the current prefix. It contains ↑x\{x} and omits x. Applying Section 1 to U and ↑x gives

    ℓ(U∪{x})−ℓ(U) ≥ m_x.

If all positive critical arcs are loops, the telescoping critical identity at the unrestricted thresholds gives ℓ(S)=Σ_x m_x. Since the sum of the displayed marginals over every such extension is exactly ℓ(S), every marginal must equal its respective m_x (all nonnegative deviations sum zero). Any upset can be the initial prefix of some top-down linear extension: place its own top-down order first, then the remaining order, because it contains the successors of all its elements. It follows that

    ℓ(U)=Σ_{x∈U} m_x   for EVERY F-upset U.

This is an exact valuation law on the entire opposite-poset upset lattice, not merely on principal rectangles.

### From the valuation to a fractional endpoint-chain cover

We want weighted paths of F-chains ending at loop labels z of total terminal capacity m_z, with total path mass visiting each root x exactly w(x). Construct a bipartite flow network: every original root has a left vertex with incoming capacity w_x from the source and a right vertex with outgoing capacity w_x to the sink. Each root also has a separate terminal z with sink capacity m_z. Put unlimited edges left x→right y if x<_F y, and left x→terminal z if x≤_F z. Unlimited can be any number at least the sum of all root weights. Capacities are arbitrary nonnegative reals; the ordinary finite max-flow min-cut theorem applies without integrality.

For any subset X of left roots, let U=↑X. Its available right roots are exactly U\min(U): if y is not minimal in U, then some predecessor in U is above an x∈X, so x<_F y. Conversely every strictly reachable right root is nonminimal in U. Its available terminals are all z∈U. The weighted Hall condition for saturating all left capacities (equivalent to finite maxflow mincut by inspecting a cut with no unlimited crossed edge) is

    Σ_{x∈X} w_x ≤ Σ_{y∈U\min(U)} w_y + Σ_{z∈U}m_z.

Indeed, min(U) is an F-antichain and so its weight is ≤ℓ(U)=Σ m_z on U. Also X⊂U. Adding the weight of nonminimal elements proves the required inequality. Thus a saturating flow exists.

At each root, view its left outgoing mass w_x and its right incoming mass ≤w_x as a single vertex's through-flow, with the deficit w_x−incoming as an injected supply. Terminal inflow is ≤m_z. The F edges are acyclic, so this flow decomposes into finitely many real-weight paths from injected supplies to terminal sinks: repeatedly follow a positive flow path to a sink and subtract the minimum remaining edge/supply mass; each extraction exhausts some edge or supply, so terminates. Each root is visited by total mass exactly w_x. Every path to terminal z consists of strict F-increases ending at or below z. Assign pairwise disjoint subintervals of that loop label's mass interval [0,m_z] to its terminating paths, of lengths their path weights. Each slot's assigned roots lie on one F-chain, hence are role-incomparable, and all satisfy s(x)≤s(z),t(x)≥t(z), meaning the critical loop is active at their *own* two cut scores. This is the desired measurable assignment. A root's assigned mass is exactly w_x.

For completeness this endpoint-chain flow criterion, for arbitrary prescribed terminal masses, is equivalent to the antichain conditions Σ_{x∈C} w_x≤Σ_{z∈↑C}m_z for all F-antichains C. Necessity follows because no single path slot can contain two F-incomparable roots. Sufficiency is the weighted Hall argument above with C=min(U). Our valuation establishes exactly those conditions.

### Necessity of no nonloop arcs

Suppose a positive critical arc e=(u,v) has endpoints from distinct actual roots. Choose a maximum-weight role chain C in the rectangle s≥u,t≤v. Its weight is exactly L(u,v), the total critical mass of all arcs whose input is ≥u and output is ≤v. All own-cut-active arcs of these roots must belong to that same rectangle in arc space. The particular positive mass M(e) cannot serve any root x of C: eligibility would require s(x)≤u,t(x)≥v, forcing both equalities, impossible since u,v are from different roots with strict stage scores. Roots of C are pairwise role-comparable, so their mass assignments cannot share a slot at all. They demand L(u,v) total mass but have access to at most L(u,v)−M(e). Contradiction.

This proves the iff assertion in Section 2, with an explicit Hall obstruction for every positive nonloop arc. In particular the all-three-role own-cut-active approach is obstructed even at very small actual positive-cycle stocks.

## 3. The canonical two-arc rectangle contribution to the exact plane volume

Cyclically relabel so that role2 is all-loop, with its input stage d and output stage a. Let e_1 be a role1 critical arc (in c_1,out d_1) and e_2 a role2 critical arc (in D,out A); their weights are M_1,M_2. If d_1>D their common d cut interval is empty, and their contribution to the exact rainbow formula is zero. Otherwise their plane-compatible possibilities satisfy a≥A,c≤c_1,d∈[d_1,D], a+c+d=0.

The unique dominance-maximal eligible role0 chain rectangle among these possibilities has cut pair

    a_0=max(A,-c_1-D),  c_0=min(c_1,-A-d_1).

To verify, start at (A,c_1), with d*=-A-c_1. If d* is in the allowed interval, both most permissive thresholds already hold. If d*<d_1, keep a=A and lower c to -A-d_1; any other plane-feasible c is no larger and a no smaller. If d*>D, keep c=c_1 and raise a to -c_1-D; any other feasible a is no smaller and c no larger. These cases give the displayed formula and a feasible cut. Thus the eligible role0 critical arc mass compatible with e_1,e_2 is exactly L_0(a_0,c_0), by the critical rectangle identity and the fact that every arc active at this most permissive feasible cut qualifies. Hence the exact plane rainbow formula reads

    Vol D_Π = Σ_{e_1,e_2:d_1≤D} M_1 M_2 L_0(a_0,c_0).

The sum is valid even at equality. View M_1 M_2 as the area of the corresponding pair of real mass intervals, each slot allowed one role0 chain in the canonical rectangle.

## 4. Second-stage nested partner transport and full weighted count

Apply the Section 2 all-loop active assignment to role2, obtaining a measurable allocation of each root x's w_2(x) mass to role2 slots such that every fixed role2 slot has a role2-antichain G of assigned roots, and their own eligibility gives d_x≤D, a_x≥A for that slot's arc e_2=(D,A).

Fix such a slot (piecewise constant G), and retain only role1 critical arcs with d_1≤D. For each retained arc put

    κ(e_1)=min(c_1,-A-d_1).

A root x∈G is eligible in the canonical role0 rectangle of this pair exactly when c_x≤κ(e_1). Indeed a_0≤a_x is automatic when c_1≥c_x: A≤a_x, and -c_1-D≤-c_x-d_x=a_x. The other inequality c_x≤c_0 is exactly κ≥c_x. Conversely c_x≤c_0 clearly forces κ≥c_x. Thus their role1 partner masses are totally nested prefixes if all retained arc mass intervals are ordered by nonincreasing κ. For x the total eligible prefix length equals

    L_1(c_x, min(D,-A-c_x)),

using the critical arc rectangle identity.

Inside G define H(x) as the largest total w_1 weight of a role1 chain beginning at x (including x). Every such chain is eligible inside the last displayed L_1 rectangle: each following root y has c_y≥c_x, d_y≤D, and a_y≥A, so d_y=-a_y-c_y≤-A-c_x. Hence

    H(x) ≤ L_1(c_x,min(D,-A-c_x)).

Assign x the interval (H(x)-w_1(x),H(x)] on the ordered eligible role1 label axis. It has the desired weight w_1(x) and stays wholly within x's eligible prefix. For comparing roots x≺_1 y in G, H(x)≥w_1(x)+H(y), so their assigned intervals are disjoint (up to immaterial endpoints).

Consequently each joint pair-of-slots (one role2 mass slot, one compatible role1 mass slot) has a root set that is both role2-incomparable and role1-incomparable. For any two distinct actual roots, their three scores summing to zero and being individually distinct imply exactly one of the three pairs of consecutive stages has both changes in the same direction; they are comparable in precisely that role. Thus every pair of roots in the joint slot is role0-comparable, and sorting by its first stage makes the whole root set a role0 chain. The earlier eligibility calculation places every member inside the canonical (a_0,c_0) rectangle. The sum of its w_0 weights is therefore at most L_0(a_0,c_0), just as required by the exact volume capacity of that pair.

For each root, the area of its assigned joint slots equals w_2(x)w_1(x): it has w_2 mass of the first-stage slots, and at each such slot an interval of w_1 length in the second. All constructions are measurably piecewise constant in the first-stage slot (finitely many flow-path and arc interval endpoints), so finite Fubini applies even for arbitrary real weights. Integrating the role0 chain capacity inequalities over all pair slots and using Section 3 gives

    Σ_x w_0(x)w_1(x)w_2(x) ≤ Vol D_Π.

This proves the all-loop structural direct count theorem.

## 5. Order-preserving critical support is a sufficient but not necessary condition

Suppose the positive critical arcs of a role can be ordered so that both input and output scores are nondecreasing (no inversion in their support). Place their mass intervals consecutively in this order. For each root x, own-cut-active arc slots are a single interval with left endpoint l_x equal to the mass of arcs with input <s_x and right endpoint u_x equal to the mass of arcs with output ≤t_x. An empty or reversed interval can occur only for zero-demand roots, since L(s_x,t_x)≥w_x; such roots may be omitted for assignment.

For every role chain from z to x the rectangle capacity bounds its total role weight by L(s_z,t_x)=u_x-l_z when the total chain weight is positive. In a topological order of the role-comparability DAG, greedily set

    f(x)=max(l_x, max_{y≺x}(f(y)+w_y)),

where the maximum over an empty predecessor set is omitted. Expanding this recurrence shows f(x)+w_x is the maximum of l_z plus the weight of a chain ending at x and beginning z. Each such value is at most u_x by the preceding actual rectangle bound. Thus (f(x),f(x)+w_x] lies in x's own active interval, and assignments for role-comparable roots are disjoint. This constructs the single-role active assignment, so Section 2 implies order-preserving support necessarily consists of all loops. In the unit case the converse also holds: two positive loops cannot be F-comparable, since then the smaller F-root has an eligible distinct singleton of equal weight that makes its removal harmless at its own corner. Thus unit positive loops are a role chain, and their supports are order-preserving.

For unequal weights the all-loop condition is strictly broader: in role2 take actual coordinates (a,b) of two roots (2,3),(0,0), with role2 weights 2,1 respectively. Their stages are all strict, role2 cut inputs d=-3,0 and outputs a=2,0. The critical arcs consist of the two loops, each mass 1, and they are inverted in input/output order. Our Section 2 flow criterion applies despite this inversion.

## 6. Exact constructive controls and limits

The checker independently computes the three critical matrices and identifies every all-loop role in 3,500 actual integer-coordinate banks (unit, positive general integer weights, and zero-allowed weights). It cyclically rotates each eligible role to role2. For integer weights it expands each first-stage root role weight and each terminal loop mass into unit copies and performs the actual finite bipartite endpoint matching. It extracts every F-chain path, then performs the exact nested role1 interval assignment and verifies each joint slot's root set is an eligible true role0 chain. Every root's received area is checked to be exactly w1(x)w2(x); product charge is checked equal to the demanded root-product total and no larger than the independently enumerated actual plane body.

2,614 of 3,500 banks had at least one all-loop role; 5,466 eligible rotations, including 905 inverted weighted all-loop roles and 1,738 zero-weight eligible rotations. 44,620 cloned root role2 units, 22,940 terminating chains, and 118,543 compatible joint unit slots (73,251 with assigned roots) were constructed. Exact total demanded charge 195,989, independently verified plane volume 613,935 in these rotations. The proof is not limited to integer clones, by the real flow/path decomposition in Section 2.

This is a genuine structural closure for arbitrary stocks having one all-loop weighted critical role. It does not establish that all stocks have such a role. In fact the following three-point actual coordinate stock (a,b) has a positive nonloop critical arc in every unit role: (82896,77044),(67367,57452),(98406,68773). Each role's matrix has exactly two positive unit entries, at (input rank 0, output rank 2) and (2,0), with the first nonloop and the second loop. The actual direct inequality can still hold (indeed small macro cases are known), but no individual role admits the pure own-cut-active assignment. Handling such nonloop mass through genuinely nonlocal joint compensation remains the central open extension.