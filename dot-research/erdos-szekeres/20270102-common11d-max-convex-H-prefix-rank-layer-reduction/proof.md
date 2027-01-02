# Exact bounded endpoint decomposition of maximal convex polygons by their long H-prefix

For the common-(1,1,d) original angular table, this note gives a structural reduction useful when b is large with A,a,d fixed. It does not prove the full candidate cardinality or unconditional safe-row deletion. All statements involve actual point geometry, not just rank-label occupancy.

Use the usual six-sector setup, A>=2,d>=1,a,b>=d+1, K=A+a+b-d-2, general position, both outer forward L/H cups at most one edge, M caps at most d, the two rotated rank bounds alpha+Hin<=a and beta+Lout<=b. Max convex size chi<=K. Here alpha(p) is cap-in restricted L/M, beta(p) cap-out restricted H/M, Hin/Lout are existence markers.

## 1. Only bounded rank bands contain extreme H-chain endpoints

Any convex polygon with its x-extreme endpoints u,z splits into a lower cup and upper cap between them. The upper cap decomposes in slope order into consecutive H, M and L pieces (some empty). Let h,m,l be their edge lengths, and w the endpoint of its initial H piece, so w lies on the upper cap between u and z. The lower cup length c is at most A; the M/L suffix is an actual L/M cap ending at z and has length m+l<=a.

If the polygon has size K, counting upper plus lower edges gives
$$
 h=K-c-m-l\ge b-d-2.
$$
For any directed H edge p->q, beta(p)>=beta(q)+1: prepend it to the longest H/M cap starting at q; this keeps decreasing slopes (H-H must decrease because H-forward cups have at most one edge, and H-M strictly decreases). Along the h-edge H prefix, beta therefore decreases by at least h; beta(u)>=h and beta(w)<=b-h. Consequently
$$
 \beta(u)\ge b-d-2,\qquad \beta(w)\le d+2,
$$
and the total number of skipped integer beta levels along that H prefix is
$$
 \beta(u)-\beta(w)-h\le d+2.
$$
These bounds do not depend on a or A. In particular when b>d+2 the H prefix is nonempty.

A fixed beta level has no H edge between its points, by the strict decrease on each H edge. Its edges are all L/M, so its cap bound is a and anchor cup bound A. The ordinary cups/caps theorem bounds the level size by T=binom(A+a,A). The two endpoint bands each contain at most (d+3)T actual points; consequently all size-K maximal convex polygons use only at most ((d+3)T)^2 ordered H-prefix endpoint pairs, independent of b.

## 2. Exact replacement of the longest H-prefix, and the short remainder

For actual vertices p<=q in x-order, write U(p,q) for longest anchor cup between them, C_LM(p,q) for longest L/M cap between them, and H(p,q) for longest directed H-only path between them. Unreachable is minus infinity; the trivial same-vertex path has length zero. Every H-only path is a cap, since its adjacent edges both have H slope and a two-edge H cup is forbidden.

For fixed H-prefix endpoints u,w with u<=w, define
$$
 Q(u,w)=\max_{z\ge w}\{ C_{LM}(w,z)+U(u,z)\}.
$$
The largest actual convex size with that specified upper-cap H prefix is exactly H(u,w)+Q(u,w) (the empty one-point case can be treated separately). To prove the upper bound, just split any such convex polygon's upper cap at w. For the converse, choose realizing paths with those common endpoints. The H path followed by the L/M cap is an actual decreasing-slope cap u->z: all H slopes exceed the upper boundary, all L/M suffix slopes are below it, and the vertex w is shared. All its internal vertices lie strictly above the chord uz. The cup u->z has its internal vertices strictly below the chord. Thus the two chains share no internal vertex and their union is a genuine convex polygon, of size the sum of the two edge lengths (the direct two-point case has size two). In particular for any size-K polygon at endpoint pair u,w, its H prefix must be a longest H-only path; replacing with a longer one would violate chi<=K.

It follows that all actual size-K polygon obstructions are captured exactly by the bounded list of pairs in Section 1 for which H(u,w)+Q(u,w)=K. The H path may be very long; the remainder uses at most A+a edges, independent of b.

This yields an exact finite-endpoint test when deleting a central beta-rank layer j with
$$
 d+3\le j\le b-d-3 .
$$
Let R_j be the deleted set of points with beta=j and alpha<a (i.e. not in the extreme alpha=a stock). Both endpoints of every size-K pair lie outside this layer by Section 1. Keep the same original point coordinates and original endpoints; recompute H_j,Q_j on the surviving points. Deletion drops chi below K iff for every original size-K endpoint pair
$$
 H_j(u,w)<H(u,w) \quad\hbox{or}\quad Q_j(u,w)<Q(u,w).
$$
Both functions can only decrease, because all remaining geometric paths already existed before deletion. Necessity and sufficiency follow from the exact maximum formula. This checks every possible maximizing polygon using a list of endpoint pairs of bounded size, not an enumeration of polygons, although the individual H path graphs still grow with b.

In particular it suffices to cut every longest H path at each of these endpoint pairs. Every H path strictly crossing level beta=j internally has an incoming H edge at that point, hence alpha<a (the marker alpha+Hin<=a). Thus for any central endpoint pair, deleting R_j cuts exactly the same H paths as deleting the entire beta=j level. The critical H-path DAG consists of those vertices and edges satisfying the usual exact longest-path forward/backward equalities from u to w; testing whether every longest path meets the level is an exact finite directed path test on that DAG. One may not assert that such a central layer always exists merely because each individual longest path skips at most d+2 ranks: different longest paths with the same endpoints can skip different ranks.

## 3. The simultaneous directional rank reduction

Independently of the convex maximum, for every integer d<=j<=b-2, deleting R_j makes the rotated b-rank at most b-1. Indeed a rank-b path consists either of a H/M cap of length b, or such a cap of length b-1 and an outgoing L edge at its start. In each case, since beta+Lout<=b, the cap start's beta equals that cap length, and along its initial H prefix the beta values decrease by exactly one: the cap suffix provides the lower bound at each intermediate vertex, and prepending a H edge supplies the reverse inequality. The end of the H prefix has beta at most d if the original path was maximal: its remaining cap is M-only of length at most d, and the equal-step argument from the tight start gives beta exactly that length. Hence some intermediate vertex has beta=j. It is not the cap's first point since j<=b-2. Its preceding H edge gives Hin=1 and alpha<a, so it is deleted. This destroys every rank-b realization (including those with the L marker). All other directional and sector bounds persist by heredity of the actual substock.

Thus a central R_j that also passes the Section 2 convex test realizes a one-step decrease of b and K with the other canonical parameters unchanged. The genuine remaining difficulty is proving existence of such a row with suitable point count.

## 4. Application to the A=3,a=3,d=2 cardinality question

For this original subclass the target is W=6b-5. The earlier two-sided angular rank-slot theorem bounds every nonexceptional beta=j row, j=2,...,b-1, by six points (alpha<a), three interior-rank labels and three low-alpha strip slots. It also bounds the excluded stock by 18: at most three nonexceptional low-beta high-alpha points, at most ten extreme points (alpha=a or beta=b, all pairs M), and at most five low-alpha/low-beta corner points.

Therefore a hypothetical counterexample n>=W+1 has total deficiency of the b-2 interior rows at most ten: writing D=6(b-2)-sum(row counts), one has n<=6(b-2)-D+18. In particular at least b-19 of the central rows j=5,...,b-5 are saturated six-point rows. If any such saturated row is a valid convex cut from Section 2, deleting it subtracts exactly six points, lowers b and K by one, and preserves positive excess over W(b-1). This gives a genuine parameter-compression criterion for a putative counterexample.

A conditional finite-size reduction follows if each size-K endpoint pair has a uniformly bounded number t of **distinct rank-omission patterns** among its longest H paths (not necessarily bounded number of paths). Every such pattern omits at most four ranks. Thus at most 4 t times the number of endpoint pairs central levels can be missed by any longest path of any relevant pair; when b-19 exceeds this bound, some saturated central row is a safe cut. A uniform bound of this kind over a class closed under the deletions would reduce that class's exact cardinality question to finitely many b. Such a uniform bound is not established; in a general rank-graded poset, different longest paths can move their omission positions, so it is not safe to assume it.

## 5. Exact controls

The replay computes all exact pairwise longest anchor cups, L/M caps, H paths, and independently H-only decreasing-slope caps (they must agree). It verifies the global maximum formula against direct convex computation, identifies every K endpoint pair inside the actual beta bands, deletes each central nonextreme row, and compares the endpoint-pair criterion to the direct remaining chi and b rank. The deterministic canonical integer word stocks are controls only; their saturated rows do reduce chi but this is not a proof for arbitrary real stocks. Run node replay.js small or node replay.js default.
