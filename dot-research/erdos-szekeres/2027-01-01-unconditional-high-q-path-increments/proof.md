# Unconditional high-path-count increments of the geometric path-packing objective

Ordinary Erdős–Szekeres path dual. This theorem holds on every genuine general-position ordered plane stock and every allowable reversal diagram (the abstract relaxation in the preceding packets). It does not assume F(q)=C(q). The low-q dyadic increment, the general uniform path-dual inequality and the full coefficientwise stretch conjecture remain open.

## 1. Definitions

For an n-point stock write U_ij,C_ij for maximum endpoint cup/cap step lengths, u_i and v_i for global incoming cup and outgoing cap lengths, H_ij=U_ij+C_ij. For an increasing nonempty selected-index path J let

    L(J)=u_first+sum_(i,j consecutive)(H_ij−1)+v_last,
    r_i=u_i+v_i,
    A_ij=u_j−U_ij >= 0,
    B_ij=v_i−C_ij >= 0,
    w_ij=1+A_ij+B_ij >= 1.

Equivalently L(J)=Σ_(i∈J)r_i−Σ_(i,j consecutive)w_ij. F(q) is the maximum total L of at most q disjoint selected-index paths (some points may be omitted; an empty path scores zero). C(q) asks in addition to cover all n points.

For n≥2 every r_i≥1, because each point has either an earlier incoming edge or a later outgoing one. Splitting a nonempty nonsingleton path at any connector ij increases its total score by exactly w_ij≥1. If a collection has fewer than q nonempty paths and contains a nonsingleton, split it. If all its paths are singleton and q≤n, append one missing singleton path, of score≥1. Therefore an optimum for F(q), 1≤q≤n, has exactly q nonempty paths. The same follows for C(q) by splitting any nonsingleton. The n=1 case has no applicable increments below.

## 2. Tight-connector bend inequality

For any a<b<c,

    B_ab + A_bc >= 1.                                      (1)

Take a maximal cap from a to b, and a maximal cup from b to c. Their last and first edges respectively share b and have distinct slopes (or distinct event times in an allowable diagram). Let the incoming edge of the cap be h→b and the outgoing edge of the cup be b→k. If the first slope of the cup exceeds the last slope of the cap, then prepending h→b to that full cup is valid and adds one step; hence u_c≥U_bc+1, or A_bc≥1. In the other strict order append b→k to the full cap, obtaining v_a≥C_ab+1, or B_ab≥1. Both quantities are nonnegative, so (1) follows.

In particular w_ab=w_bc=1 is impossible. Thus all unit connector edges go from a set of sources to a disjoint set of sinks (a vertex cannot be the head of one such edge and the tail of another). Any matching of unit edges has size at most floor(n/2). This is a strength and limitation of the cheap-edge graph, not itself a lower bound on the needed number of cheap matches.

## 3. Available augmenting actions

Fix 1≤q<n, and choose an optimal q-path collection for F(q) with the maximum possible number m of selected points among optimal collections. Such maxima exist by finiteness. There are m−q connectors. Every connector can be removed (split at that edge), with score gain w_ij≥1 and with one additional path. Every omitted point can be added as a singleton, with gain r_i≥1 and also one additional path. These actions may all be applied in any order, are compatible, and their gains add exactly: removing multiple connectors of one path splits it into nonempty fragments, and omitted singleton labels are distinct from all selected labels. There are exactly

    (m−q)+(n−m)=n−q

available actions.

We need their gains minus one (called extras). In a path with k selected vertices there are k−2 internal vertices if k≥2, zero if k=1. At each internal vertex (1) contributes at least one extra. In their sum, an edge contributes its B at most once (as the entering edge at its terminal label) and its A at most once (as the departing edge at its initial label). Both together are w−1. Over all paths, the number of such bends is

    (m−q) − (#paths containing at least one connector) >= m−2q.

Hence Σ_(connector actions)(gain−1)≥m−2q. If m−2q is negative, this is still a valid weaker inequality, and actual extras are nonnegative.

To handle omissions, we show every omitted label of this maximum-coverage optimum has r_i≥2. An internal point in x order has both u_i≥1 and v_i≥1. Rank one can therefore occur only at an extreme. Suppose the leftmost p_0 has r_0=v_0=1. Then every triple 0<a<b is cup: if it were cap, a two-step cap from p_0 would contradict v_0=1. Consequently for every j>0, any longest incoming cup ending at j must start at p_0, because otherwise its first edge could be preceded by p_0 using the cup orientation of the first triple, increasing its length. Thus U_0j=u_j and C_0j=1. Prepending p_0 to any nonempty path whose first label is j has gain

    u_0 + H_0j−1 − u_j = 0.

If p_0 were omitted this would retain the optimum and increase coverage, contradiction. Symmetrically if the rightmost p_(n−1) has r_(n−1)=u_(n−1)=1 then every triple ending there is cap, and appending it to any existing path adds zero score. It too cannot be omitted. These arguments use only three-label event orders, so hold also in an allowable diagram. They include n=2 and do not assume a longer cap/cup is present. Rank zero cannot occur for n≥2.

Therefore each omitted singleton action contributes extra at least one; their total extra is at least n−m. Combining with the connector contribution, all n−q actions have positive integer gains and

    Σ_(all available actions)(gain−1) >= (m−2q)+(n−m)=n−2q,
    and of course Σ extra >= 0.                             (2)

In a full-cover optimum the same conclusion follows just from connector bends, taking m=n; no maximum-coverage tie-break is needed.

## 4. General jump and high-q increment theorems

**Theorem.** For every integer 1≤q<n and 1≤h≤n−q,

    F(q+h)−F(q) >= h+min(h,max(0,n−2q)).                     (3)

The same holds for C(q). In fact, whenever additionally h≥q and 2h≥n−q,

    F(q+h)−F(q) >= n−q                                    (4)

(and analogously for C).

Proof: select the h currently available actions with largest gain. If at least h extras are positive, all chosen gains are at least two, giving extras≥h. Otherwise choose all positive extras and fill with unit gains, giving extras at least max(0,n−2q) by (2). This yields (3). Their compatibility makes a q+h-path solution with score F(q)+the actual gain. For (4), if at least h extras are positive, gain≥2h≥n−q. If fewer, gain≥h+n−2q≥n−q since h≥q (when n−2q<0 use the nonnegative extras or just h≥n−q if q>n/2; under h≥q with h≤n−q that case cannot occur). End of proof.

**Corollary (unrestricted high-range dyadic increment).** For all integer q with

    ceil(n/3) ≤ q ≤ floor(n/2),

    F(2q)−F(q) >= n−q, and C(2q)−C(q) >= n−q.               (5)

Indeed h=q satisfies the conditions of (4). If the integer interval is empty there is no such claim. For n=2,q=1 it gives the exact unit increment. For q<n/3, (3) still supplies F(2q)−F(q)≥2q, but this is in general weaker than n−q.

**Scope relative to the main path-dual inequality.** Equation (5) proves the proposed dyadic recurrence in this entire high-q range without a full-cover assumption, and propagates any already-proved lower bound F(q)≥(s+1)n−2^s at dyadic q=2^s to the corresponding 2q≤n. It does not by itself give that absolute lower bound at the first high-q scale, because a lower bound on the difference cannot be used backwards from F(n) to lower-bound F(q). Low-q q<n/3 still needs additional reassignments or matching alternating paths. The uniform scalar cost inequality is independently trivial in the special case n≤2^(s+1) when uniform cost s and D_s≥1 (if D_s=0, all r_i≤s and Kraft gives n≤2^s), but that is not the heterogeneous dual or the complete uniform-probability path-packing inequality. No identification of these distinct statements is made.

## 5. Native controls

The replay uses integer exact ranks (BigInt slope and triple arithmetic for actual coordinates) and exact min-cost flow. Optional F values are computed once independently; a second optional flow multiplies all score weights by n+1 and gives an extra one per selected vertex, thereby selecting maximum coverage among score-optimal flows (the integer score dominates a change in coverage of at most n). It extracts the actual paths from unit vertex/connector capacities, checks exact q nonempty and compares objective with the independent flow. For each q and every possible h, it explicitly picks the largest-gain actions, constructs the split and singleton paths, checks disjointness, number of paths, additive score and all (3)–(5) bounds. It also independently verifies every triple instance of (1).

Generic, convex, low-recursive actual GP stocks and abstract allowable diagrams are tested. All optimums in these finite controls happened to have maximum coverage n, so to exercise the omitted-vertex accounting independently the replay constructs deliberately nonoptimal partial path collections with every rank-one vertex selected, omits other vertices, and checks the same action bound and actual augmented paths. It separately tests the rank-one extreme zero-score prepend/append on actual pure cups and caps. These controls support the independently proved theorem and do not prove F=C generally.

Default mode: 510 stocks per family (2,040 total), 883,575 bend triples per family, 8,925 q-levels per family, 107,100 constructed actions per family (428,400 total), 1,785 high-range dyadic tests per family, 38,790 large-jump tests per family, 495 partial-cover omission cases and 7,245 partial-cover action tests per family, plus 17,850 rank-one extreme tests. Small mode provides quick replay. Every asserted bound passed. No unrelated frozen research line is touched.
