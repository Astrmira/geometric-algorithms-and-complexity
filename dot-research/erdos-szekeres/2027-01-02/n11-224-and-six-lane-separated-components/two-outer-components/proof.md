# Six-chain exterior credit across two separated anti components, low or high join

## Scope

This is a larger non-global-product subclass of actual common-(1,1,2) geometry. The stock P is split into two nonempty physical stocks X and Y, with every x-coordinate of X strictly before every x-coordinate of Y. Every cross comparison is LM (strictly non-H), hence X and Y are H-disconnected. Assume either:

* LOW join: every cross slope is strictly smaller than every INTRA-COMPONENT LM slope in X and Y, or
* HIGH join: every cross slope is strictly larger than every intra-component LM slope in X and Y.

The comparison with intra-component H slopes is NOT part of either additional hypothesis; all real H slopes are above all LM slopes by definition. As usual the stock is GP and satisfies the common directional bounds and actual convex maximum b+2. Because no H comparison crosses the two stocks, their internal/exterior statuses are the same when measured locally. Assume neither component has H-isolated vertices.

Suppose the total internal H-width is six. In each component assume a LOCAL exterior-product chain cover: a minimum internal chain partition whose start labels and end labels separately form H-antichains, every nonisolated H-minimal source in that component H precedes every chain start, and every nonisolated H-maximal terminal in that component H succeeds every chain end. This is only a product within the two H-disconnected components, not a full product between all exterior points and all lanes.

**Theorem.** The resulting six-chain partition has

    sum_i Ehat_P(p_i,q_i) >= O+11,

where Ehat is computed on the FULL original stock P and O is its actual exterior count. Consequently n<=6b-5 in both join types under these hypotheses. The proof is purely human arithmetic and actual short-reward constructions, using ordinary cup-cap bounds; neither the previously certified boundary M9 model nor any new finite solver is required. This is not an assertion that all common-(1,1,2) stocks admit such a separated two-component decomposition.

## 1. Shared notation and local short reward lower estimates

For K=X,Y write M_K,T_K for its H-minimal nonisolated and H-maximal nonisolated exterior antichains, O_K=|M_K|+|T_K|. Let

    a_K = max ordinary cup length within M_K,
    d_K = max LM cap length within T_K,
    c_K = max L cup-out within M_K,
    m_K = max M cap-out within T_K,
    G_K = max(c_K+m_K,a_K+d_K-1,0).

All these are actual local short ranks, count edges and allow length zero. An LM cap in one antichain is just its ordinary descending cap. For a genuine internal lane (p,q) of local component K, exactly as in the previous pure product proof, exterior product gives

    Ehat_P(p,q)-2 >= G_K.                            (1)

For rank credit choose actual r in M_K,z in T_K attaining c_K,m_K; for polygon choose a length-a_K lower cup in M_K and append the actual H edge to a common endpoint of a length-d_K LM tail in T_K, giving E>=a_K+d_K-1. Then take one genuine exterior H extension on each side of the lane.

Let u_i be the ordinary cup-out length on the antichain of local starts, v_i the LM-cap-out length on the antichain of local ends. The same proof also yields

    Ehat_P(p_i,q_i) >= a_K+v_i,
    Ehat_P(p_i,q_i) >= u_i+d_K.                       (2)

The common-endpoint witnesses used here are in the same actual local stock. These formulas are lower bounds on the FULL propagated reward, since adding the other component cannot decrease short rank witnesses.

We will prove that there are three local lanes in each component, and the sum of the three extras Ehat-2 is at least O_X+2 in X, at least O_Y-3 in Y. Their sum then is >=O-1, exactly equivalent to total Ehat >=O+11, so the previous six-chain counting inequality proves the conclusion.

We use the following simple sector lemma. In an LM-only stock with L cup<=1 and M cap<=1, any triple is a cup exactly when its second comparison is M, by the forced cross-sector turns and the two pure-sector restrictions. If its ordinary cup<=a and cap<=d, the stock has at most a*d+1 vertices: after dropping the first physical point, an increasing subsequence of length a+1 in y-lx would create a cup of length a+1 by prepending that first point; a decreasing subsequence of length d+1 similarly gives a forbidden cap. The usual monotone-subsequence bound gives suffix size <=a*d. In particular cup/cap<=2 imply size <=5 in this special model, so a six-point LM anti stock has an M cap2 somewhere. In this packet the size-five bound will be used for small local exterior groups.

## 2. LOW join

An LM cap of length two anywhere inside X could append a cross comparison to an internal vertex e of Y, since all cross slopes are lower. This produces a strict LM cap of length three ending at e, which has an H predecessor, forbidden by the second directional bound. Hence internal LM caps in X have length at most one. Any LM cup of length two ending at an internal vertex or a nonisolated H-minimal vertex of Y could prepend a cross comparison from X (lower) and append an actual H successor of the endpoint, forming a forbidden four-edge ordinary cup. So such LM cups in Y have length at most one.

On any true internal antichain the ordinary LM cup/cap lengths are ordinarily both <=2. Therefore internal width(X)<=binomial(3,1)=3 (cap<=1,cup<=2), and similarly internal width(Y)<=3 (cup<=1,cap<=2). H disconnection makes total width the sum, so the given full width six implies exactly three in each local component. The outer bounds are

    |M_X|<=3 (cup2,cap1), |T_X|<=4 (cup3,cap1);
    |M_Y|<=4 (cup1,cap3), |T_Y|<=6 (cup2,cap2).

The last cup2 bound holds for every LM cup in Y: a length-three cup would prepend a lower cross comparison, forming a forbidden ordinary four-edge cup. The T cap2 bound is the usual H-predecessor limitation. These are ordinary cup-cap theorem estimates.

### X extra credit

Take in Y any two points of an actual internal antichain in increasing x order, and append an H successor of the latter. This is a true ordinary cup of length two: the initial edge is LM and the second H. Choose any r in M_X. Prepend the low cross comparison from r to the first point of this cup, obtaining a true ordinary lower cup of length three to the final point e in Y. Choose z in T_X starting an actual local LM cap of maximum length d_X (0 or 1). Append the low cross edge from that cap's final vertex to the same e. Its slopes strictly decrease, giving actual LM cap-tail of length d_X+1. Thus

    Q_P(r,z)>=3+(d_X+1)=d_X+4,
    E_P(r,z)>=d_X+2.

The local exterior product lets every X lane use these SAME r,z as one-edge exterior extensions. Therefore each X lane has propagated extra Ehat-2>=d_X+2. If T_X has at least two points then d_X=1 and the three extras total >=9>=O_X+2 (O_X<=7). If T_X is singleton then d_X=0 and O_X<=4, extras >=6>=O_X+2. No polygon score attainment or large-b assumption is needed for these actual short witnesses.

### Y extra credit

Here a=a_Y<=1,d=d_Y<=2,c=c_Y<=1,m=m_Y<=2. We show its three extras total >=O_Y-3 by exhaustive integer cases of G=G_Y.

* If G=3 this is immediate from (1): extras>=9 and O_Y<=10.
* If G=2, then O_Y<=9. Indeed if |M_Y|=4, its LM cup<=1 forces every triple to be cap, so a 3-edge LM cap exists. Not all its comparisons can be M (pure M cap<=2), hence c=1. Then m<=1 because G<=2. The actual T_Y stock has cup/cap<=2 and Lcup<=1,Mcap<=1, so the suffix lemma bounds it by five. Thus O_Y<=9; if |M_Y|<=3 this is already true since |T_Y|<=6. Formula (1) gives extras>=6.
* If G=1, a+d<=2,c+m<=1. If a=1,d<=1 then |T_Y|<=3 (cup2,cap1). If |M_Y|=4, c=1 as above, so m=0 and all local T_Y comparisons are L, cap<=1 gives |T_Y|<=2. Otherwise |M_Y|<=3. Thus O_Y<=6. If a=0, M_Y singleton; in the potential d=2 case m<=1 implies |T_Y|<=5 by suffix lemma, also O_Y<=6. All remaining smaller d cases satisfy the same bound. Formula (1) gives extras>=3.
* If G=0, a+d<=1,c=m=0. For a=1,d=0, M_Y is pure M with cup<=1,cap<=2, so |M_Y|<=3; T_Y singleton yields O_Y<=4. The three local internal END labels are an anti stock with ordinary cup<=1. Their three points necessarily form an LM cap of length two, so some v_i=2. Inequality (2) gives Ehat>=a+v_i=3 there, i.e. at least one extra, sufficient for O_Y-3<=1. If a=0,d=1, M_Y singleton, T_Y completely L (m=0) with cap<=1 implies size<=2; O_Y<=3. If a=d=0 both exterior groups singleton. Then no extra is needed.

All G values give Y extras >=O_Y-3. The claimed combined credit follows.

## 3. HIGH join

This case has a different actual convex witness, not a naïve reflection of the low join.

Any length-two LM cup inside X could append a higher cross edge to an internal Y vertex and then an H edge to its real successor, giving forbidden ordinary cup length four. Hence LM cup length in X is at most one. Any LM cap of length two ending at an internal or H-nonisolated terminal point of Y could prepend a higher cross edge from X, giving a forbidden 3-edge LM cap with H predecessor at its last endpoint. More generally LM cap in Y cannot have length three anywhere, since prepending a cross edge would give LM cap length four (already forbidden by the second directional bound). Thus LM cap length in Y <=2 generally, <=1 when ending at a vertex with H predecessor.

These bounds give internal width(X)<=3 (cup1,cap2) and internal width(Y)<=3 (cup2,cap1), hence exactly three each. They also give

    |M_X|<=4 (cup1,cap3), |T_X|<=3 (cup1,cap2);
    |M_Y|<=6 (cup2,cap2), |T_Y|<=4 (cup3,cap1).

In fact every real cross comparison is M under these hypotheses. If any were L, all intra-component LM slopes would be lower than this L slope and therefore also L, by the high-join assumption. But the three-point internal antichain in Y has LM cap<=1, hence those three points form an ordinary two-edge cup. With all its comparisons L this would violate L-only cup length<=1. Contradiction. Thus cross sector M. If an ordinary pure M cap inside Y had length two, prepending any cross M comparison would yield a three-edge pure M cap, forbidden. So the pure M cap length within Y is <=1. The suffix lemma improves |M_Y|<=5 (cup/cap<=2, Lcup<=1,Mcap<=1).

### X extra credit

Choose r in M_X starting a longest ordinary cup of length a_X (0 or 1). Choose two points y0,e of a real internal antichain in Y in increasing x order; their edge is LM, lower than every cross slope. Choose an actual H predecessor y_- of e, possible since e is internal (one can choose a local H-minimal ancestor). Extend the lower cup from r by a cross LM comparison from its final X vertex to y_-, then the actual H comparison y_->e. These edges have successively larger slopes: the intra-X LM edge (if any), then the higher cross LM, then H. This gives a real ordinary lower cup of length a_X+2 ending at e. For any z∈T_X the cross LM edge z->y0 followed by y0->e is a true two-edge descending LM cap tail to that same e. Consequently

    Q_P(r,z)>=a_X+2+2=a_X+4,
    E_P(r,z)>=a_X+2.

Both shared endpoints are physically correct: y_- strictly before e by actual H comparison, and y0 strictly before e within the chosen anti set. They cannot coincide because y0 and e are H-incomparable. The original upper H prefix, cross tail and lower cup conform to genuine geometry, not merely a score sum.

Again use the actual local exterior product to propagate the same r,z onto every X lane. Each extra Ehat-2>=a_X+2. If |M_X|>=2, a_X=1 and O_X<=7, so extras>=9>=O_X+2. If M_X singleton, O_X<=4 and a_X=0, extras>=6>=O_X+2.

The important extra ordinary H edge y_->e in this construction is easy to miss if one demands the common right endpoint lie among exterior maxima of Y. Internal Y points may be the relevant auxiliary endpoint.

### Y extra credit

Here a=a_Y<=2,d=d_Y<=1,c<=1,m<=1 (pure M cap<=1 as above), and |M_Y|<=5, |T_Y|<=4. Thus max G<=2.

* G=2: O_Y<=9 and (1) gives extras>=6>=O_Y-3.
* G=1: a+d<=2,c+m<=1. If d=1 then a<=1, so M_Y cup<=1,cap<=2 gives size<=3. If c=0 it is pure M (cap<=1) and hence size<=2. If c=1 then m=0 and T_Y pure L with cap<=1 gives size<=2. With |T_Y|<=4 in the first case, O_Y<=6. If d=0, T_Y singleton and M_Y<=5, again O_Y<=6. Formula (1) gives extras>=3.
* G=0: a+d<=1,c=m=0. If a=1,d=0, M_Y pure M with cup<=1,cap<=1 has size<=2; T_Y singleton, O_Y<=3. If a=0,d=1, M_Y singleton, T_Y pure L with cap<=1 has size<=2; O_Y<=3. Both singleton gives two. No extra needed.

Therefore Y extras >=O_Y-3, completing the high-join proof.

## 4. Exact native scope and controls

The accompanying replay constructs actual separated two-block stocks. Each block is itself a complete local exterior product of 1..4 internal rows of three points (cup or cap type according to low/high join), outer group sizes 1..3, strict concave H macro centers, exact integer coordinates; their cross slopes are respectively low LM or high LM. It checks exact GP, all actual six directional ranks and convex maximum and excludes combinations not satisfying the true b+2 model. For every retained combination it recomputes full actual Ehat along the specified six physical chains and verifies both X and Y charge bounds and n<=6b-5. Default has 36 valid products (10 low, 26 high), 24 excluded nonmodel combinations, minimum credit gap two. Neither using a nonmodel χ>b+2 combination as evidence nor generalizing across arbitrary interlacing is justified.

The result illustrates a useful actual **cross-component polygon transfer**: the earlier component receives extra credit from a short cup or cap structure and H attachment in a later H-disconnected component. Rank-only exterior sums miss this cross-geometry. The arbitrary fixed-circle partial-neighborhood six-chain exterior credit conjecture remains open.
