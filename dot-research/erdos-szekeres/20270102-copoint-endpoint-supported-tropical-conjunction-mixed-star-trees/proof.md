# Simultaneous three-sided one-endpoint support localization and arbitrary mixed-role actual star trees

## 1. Statement

Use a strict actual stock with arbitrary nonnegative real role weights, positive critical arc masses, and compatible triples. Fix IN or OUT once for each of the three roles, independently (there are eight choices). For each slot t and role r let v_(t,r) be the actual specified endpoint root of e_r, R_(t,r) its canonical rectangle, and

    H_(t,r) = {x∈R_(t,r) : x≤_(F_r) v_(t,r)}.

For every substock X retaining its weights, we prove

    Σ_(t : X∩H_(t,r)≠∅ for ALL r) mass(t) >= Vol D_Π(X).

More strongly the count of only those triples permitting one COMMON actual cut at which each chosen arc is active and dominates some respective actual eligible X-root at its chosen endpoint is already at least Vol D_Π(X).

This is stronger than fixed-role endpoint replacement Hall and the simultaneous undirected-component version. The three respective witness roots may be different. We do not require simultaneous own-cut activity at each witness or pairing each root to one triple.

## 2. Actual weighted one-endpoint transport on any restricted rectangle

We recall the previously proved weighted endpoint rank transport from the frozen exact critical endpoint theorem. The proof is included for the OUT version.

For a role's actual strict eligible root stock A, let H(x) be the maximum weight of an increasing ordinary chain ending at x. Sort all positive critical arc mass intervals by output score, whose total length is the maximum chain weight g. Assign root x's weight interval (H(x)−w(x), H(x)] to that layer interval of arc masses. Distinct ordinarily comparable roots have disjoint intervals, by appending the later root to an optimal earlier chain. Thus at any layer the assigned roots form an F-chain.

Process actual roots by increasing input. For any positive layer h, the minimal output threshold at which the processed prefix has a chain of weight >=h is a nonincreasing tail threshold as processing advances. In root x's layer interval, immediately before x no chain of sufficient weight can have output <=x's output: otherwise it could append x to exceed H(x). When x arrives the tail threshold becomes exactly x's output; subsequent strict decreases come from the newly processed root, necessarily the last root of a new chain. Therefore the final threshold equals an actual later/equal input root y with output <=x's output, i.e. y≥_(F) x. The output marginal of the critical matrix is exactly the jump of this final chain maximum by output cutoff (telescoping), so y is precisely the OUT endpoint of the arc mass slot at the layer h. This proves one-sided dominance for almost every layer; tie endpoints have zero measure. Zero weight roots need no layer assignment.

The IN version applies the same argument to the reverse increasing order, interchanging and negating the two scores; the transported output root there is the original input root and the F relation agrees. In the unit case all intervals are single unit slots. The theorem is thus valid for actual arbitrary real nonnegative weights, not just unit stocks.

At any actual cut z, the critical matrix of its eligible rectangle A_r(z) is precisely the original arcs active there, by the exact earlier mixed-difference restriction theorem. Hence we may apply the endpoint transport to that actual restricted stock.

## 3. Supported arc sets and tropical Euler localization

For each role and original positive arc e, define its endpoint support event at cut z to mean: e is active, and some actual root x∈X is eligible at z and satisfies x≤_(F_r) v(e), with the fixed endpoint convention. Define the supported capacity as the sum of masses of all such active supported arcs.

For a maximum ordinary chain of X-roots inside A_r(z), apply the preceding OUT or IN layer transport on the actual full eligible rectangle. Its selected roots' assigned mass intervals are disjoint and have the specified dominating endpoints. Thus the total mass of supported arcs is at least the chain weight. This proves the pointwise inequality

    L_r^X(z) <= supported L_r(z) <= L_r^S(z).

For every individual arc its support event is a finite union over possible witness roots x of closed role-r wedges specifying eligibility of x, the two actual arc endpoints, and the fixed dominance comparison (which is independent of z). These wedges in tropical projective coordinates are precisely inequalities of the form T_(r+1)<=T_r+a and T_(r+1)<=T_(r+2)−b. When a cut wins the center coordinate of a tropical max combination, all role-r eligible vertices remain eligible, so every supporting event remains true and its supported capacity cannot decrease from that winner's value.

Therefore all positive supported degree-threshold loci are max-plus tropically convex, compact finite polyhedral (positive original capacity bounds all cuts), and contractible when nonempty. Similarly the intersection of three individual support events of a triple is compact and tropically convex when nonempty, since it lies in their original compatible box.

Evaluate the Euler integral of the product of supported capacities. Layer cake over their finite sets of possible values gives the ordinary supported degree-body volume, which dominates Vol D_Π(X) by the pointwise inequalities. The product-of-arc-events expansion instead counts exactly the mass products of triples with a nonempty COMMON-cut event intersection, because every such compact tropically convex intersection has Euler characteristic one. This proves the stronger simultaneous event count.

Any cut supporting a triple lies within the two-other-arc canonical rectangle bounds in each role. Therefore each actual dominated witness x lies in H_(t,r). The number of triples whose three actual canonical endpoint sets all meet X is no smaller than this simultaneous event count. This proves the stated three-sided one-endpoint inequality.

## 4. Arbitrary mixed role actual endpoint star and cover trees

In a hypothetical smallest unit counterexample n roots, V=n−1, proper substocks have volume at least their cardinality. Fix any one of the eight rolewise endpoint conventions in this theorem. For nonempty proper root subset Z,

    #{slots t : ∃r H_(t,r)⊆Z}
        = V−#{slots t : every H_(t,r) meets S\Z}
        <= |Z|−1.

The same bound holds at Z=S. Thus any independent role choice c(t) per slot yields a family of chosen H_(t,c(t)) with strong hyperforest condition (every nonempty subfamily has root union size at least number of slots plus one).

Each H is the intersection of a canonical F-upset and a principal downset of its actual endpoint v; it contains v and has it as greatest element. Hence its star edges directed from x to v are actual F-comparable edges and connect it. The global F-cover graph on H is also connected: every saturated full-stock F-chain from x∈H to v stays in H by order-convexity. The elementary graphic-rank/contraction representative theorem applies independently to either allowed graph family and produces a spanning tree of n−1 actual edges, one per slot. Its edges may use different roles as prescribed, and all star versions use the corresponding actual supplied endpoint as their centers.

Likewise, for any partition of the roots into k>=2 nonempty parts, at least k−1 slots have ALL THREE of their chosen-endpoint H sets meeting at least two parts. This is the stronger endpoint-restricted simultaneous crossing budget.

This uses one fixed choice of IN or OUT for each role, shared across the entire slot family, then arbitrary role selection per slot. We do not claim arbitrary IN/OUT switching independently per original arc or per slot.

## 5. A concrete reason not to assume arbitrary endpoint switches

Mixed endpoint selection per critical arc can actually fail the underlying one-role transport. For example use the eight actual plane points

    (40923,56475),(96034,56644),(69751,90881),(22714,12531),
    (78153,47522),(54613,73635),(33449,42909),(61652,88988).

In role0 its exact unit critical arcs (in-root,out-root) are

    (3,6),(6,0),(0,5),(5,2),(1,1).

The actual root set U={0,1,2,4} is an F0-upset and has ordinary chain maximum two. Choose the IN or OUT endpoint of each nonloop arc to be outside U, possible because each has at least one outside endpoint; only the loop (1,1) remains a terminal in U. Every root in U must map to a selected terminal also in U by upward closure. Its ordinary length-two chain needs two distinct terminal slots, while only one exists. Thus arbitrary per-arc endpoint switches do not satisfy the general one-role endpoint transport. No inference is made about the original plane-body lower bound.

## 6. Controls

The standalone checker independently enumerates the actual cut arrangement, restricted active critical arc endpoints and their dominated eligible root masks. In 240 actual stocks (120 unit and 120 positive integer-weighted), 961 roots, 15,872 positive arrangement cells, 5,660 nonempty subsets, and all eight endpoint conventions per subset, it computes the supported threshold Euler characteristics and exact simultaneous triple sets, and verifies canonical endpoint conjunction counts. Totals: 45,280 convention/subset cases, 1,152,160 supported threshold Euler calculations (all one), 297,344 simultaneous arc triple labels, 575,048 canonical endpoint tests, and summed independent actual substock volume 97,427. Every simultaneous weighted triple mass equals the supported degree-body volume and dominates the substock volume. The above eight-root mixed-switch negative is independently replayed.
