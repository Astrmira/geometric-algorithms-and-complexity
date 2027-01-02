# A positive non-diagonal single hole cannot shift the good one-column dual ranks

This is an unconditional correction-strengthening of the previous possible e_d shift range. For a single positive missing ordinary N outgoing type H=(a,k) with 0<k<a, all good one-column dual ranks are fixed, not merely within one unit. The argument uses exact real prescribed-edge cap ranks.

Keep the actual one-hole ordinary N stock of cap<=B, cup<=2 edges, B=b-1, with O_N occupying all triangular types except H=(a,k). Let D_N be the complement-rotated ordinary incoming type in [2]x[B], with O_N(p)⊆D_N(p). Write T_d=(d,0). Since H is positive all ordinary T labels exist. The earlier terminal localization proved every T_d except possibly T_a has true maximal incoming cap length B, and its D_N=(e_d,0) with e_d=d for d>a and d<=e_d<=d+1 for d<a. The possible e_d=d+1 positions form a suffix of indices below a. If T_a also attains full rank B then all are fixed already.

Assume T_a does not attain this maximal incoming cap rank. Then D_N(T_a) is positive. There is a unique possible strict-increase transport chain of the O_N types into their D_N images, ending at the unique absent old type H: increasing arrows have indegree and outdegree at most one by injectivity, cannot form cycles, and cannot end at a fixed occupied type by injectivity. Therefore any type that changes is contained in H, including D_N(T_a). Since O_N(T_a).first=a and H.first=a, we have

    D_N(T_a)=(a,j), 1<=j<=k,
    I_N(T_a)=(B-j,B-a).

Suppose any good one-column type shifted. Then the suffix shift property gives e_(a-1)=a, so

    I_N(T_(a-1))=(B,B-a).

These two actual labels satisfy T_a<T_(a-1) by the strict nested ordinary outgoing ideals.

The actual edge T_a->T_(a-1) has prescribed outgoing cap length **a** (and prescribed outgoing cup length one), because the singleton difference O_N(T_a) minus O_N(T_(a-1)) is the cell (1,a). Its exact incoming rank belongs to

    I_N(T_(a-1)) minus I_N(T_a)
      = {(1,t): B-j+1<=t<=B}.

Thus the prescribed incoming cap length on that same actual edge is at least B-j+1.

Now concatenate an actual maximal incoming cap realizing that prescribed incoming last edge and an actual maximal outgoing cap realizing that prescribed outgoing first edge. Both contain the exact same T_a->T_(a-1) edge, so their strict cap turns concatenate: every slope on the earlier side strictly exceeds the shared slope, and every later slope is strictly less (with empty side understood). All original incoming prefix labels before T_a and outgoing suffix labels after T_(a-1) have disjoint x orders. Thus this is an actual ordinary cap in N of at least

    (B-j+1)+a-1 = B+a-j > B

edges, since j<=k<a. Contradiction.

Therefore no shifted good one-column type exists. If T_a does not attain full rank B, the only absent D_N one-column height is exactly a. In this case the incoming missing ideal is (B,B-a). If the exceptional T_a is full, all one-column types were already fixed. In either case,

    e_d=d,   I_N(T_d)=(B,B-d)   for every good d!=a.

In particular every such label has original I_P.first=B and secondheight>=B-d, giving actual full positive height <=d+1 by the original ordinary-incoming/B-outgoing complement bound. No full-stock nonwide propagation along the ladder is needed for this upper bound. The diagonal hole k=a and missing one-column case k=0 are explicitly outside this argument (in the diagonal edge-length sum the strict contradiction can disappear).

## Composition with the previous actual interior-hole results

For the already studied interior type a<B, k>=2, a-k>=2 with high W and original delta=3, the earlier full-ladder insertion and adjacent-height conflict proofs exclude all matched complete R heights outside {k,a,a+1}, and a/a+1 cannot coexist. If T_a is **nonmaximal** in N, the present no-shift theorem makes e_k=k and its unique absent incoming ideal is (B,B-a), which does not lie on the incoming canonical path to T_k=(B,B-k) in incoming-rank coordinates. The real incoming canonical path of one-hole-incoming-grid-recovery-short-source.md therefore restores the sufficiently ranked source for T_k. At most one complete matched height can remain. Since in the only nontrivial high-W delta=3 branch there is one missing ordinary R height and at least three complete high columns under overage, at least two complete matched heights were necessary, a contradiction.

Thus that precise **nonmaximal T_a interior-hole subfamily** is now independently closed for arbitrary b,K. The maximal-T_a case where the positive missing D_N ideal meets the two canonical incoming-segment gates, and other source-row, near-diagonal, diagonal or one-column missing types are not resolved by this particular composition. A separate further transport-chain result may address some of those gates.