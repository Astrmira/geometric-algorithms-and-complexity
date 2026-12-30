# C1: total concurrent-group budgets and a genuine unbounded stock-anchor multiplicity control

This note uses the fixed-concurrent circle inversion theorem. It gives the correct total-incidence condition for arbitrary many concurrent groups, and constructs true full-circle ball traces showing that bounded maximum stock-label group multiplicity cannot generally be forced by choosing stock anchors. The construction still has linear total group cost, so it does not refute a general linear net for free full circular traces.

## 1. Grouping theorem with total incidence, not maximum multiplicity

Let P be a finite stock. Partition any family of actual full-circular ball queries into classes indexed by g, such that all designated carrier circles in a class pass through one common geometric anchor o_g. Let

  P_g = union {B∩P : B is a query assigned to class g}.

The use of the union of actual traces is sufficient; the larger union of all stock labels lying on each class's circles also works. Every assigned query has the same exact full trace upon restricting the ground set to P_g, since all its hits are included. Apply the fixed-concurrent-circle net theorem to this restricted stock. For absolute threshold k, ignore groups with |P_g|<k and take the union of their nets otherwise. The total cost is

  O((1/k) Σ_{g: |P_g|>=k} |P_g|).

If a group's geometric anchor is a stock label that some query hits, its selection is absorbed into this bound (a nonignored group costs at least one unit |P_g|/k); if the anchor is absent or unhit, inversion applies without selecting it. There is no requirement that the group anchor be outside all balls. With weights, the same statement uses total group weight W_g, ignoring W_g<r. Thus if Σ_g |P_g|<=M N, uniform O(MN/k) nets follow, regardless of the largest number of groups containing any one label. Bounded maximum group multiplicity is a stronger sufficient assumption, not necessary. Dyadic/integer nesting follows by using the same groups for all thresholds and the nested nets within each group.

For example, if the carrier intersection graph (edges mean a shared relevant stock hit) has connected components each with a common geometric anchor, then their P_g are disjoint, and the cost is O(N/k). More generally, the number of groups containing a label is bounded by the clique number of the graph connecting groups that share any stock label. A bounded clique number gives the same sufficient incidence bound even if the number of groups is arbitrary.

For a linear carrier-stock hypergraph (distinct carriers share at most one stock label), choosing only stock anchors has an elementary restriction. If each carrier is assigned one of its own stock labels as anchor, then carriers within any anchor group share exactly that anchor and no other labels. Consequently

  Σ_g |P_g| = Σ_C (|P∩C|-1) + number of nonempty anchor groups,

when the queries in question hit the whole carrier stock. This expression cannot save much relative to the raw incidence count of a high-degree linear carrier hypergraph. It is not on its own evidence that such a high-degree family can occur as actual full-circular ball traces.

## 2. A genuine complete-bipartite full-circle trace construction

Fix integers m>=2, r>=3. Let x_i=i and y_j=j for 1<=i,j<=m. The original shared labels are

  p_i=(x_i,0,0),   q_j=(0,y_j,1).

For each cross pair (i,j) define a sphere with center

  c_ij=(x_i,y_j,(1+x_i^2-y_j^2)/2)

and squared radius d_ij^2=||p_i-c_ij||^2=||q_j-c_ij||^2. Every other shared endpoint lies strictly outside this sphere: on the first line its squared-distance excess is (x_k-x_i)^2, on the second it is (y_l-y_j)^2. Its signed interior power at a point (X,Y,Z) is exactly

  F_ij(X,Y,Z) = -|| (X,Y,Z) ||^2 + Z + 2x_i X + (Z-1)x_i^2
                                    + 2y_j Y - Z y_j^2.

### Exclusive boundary patches

Let K=1+x_i^2+y_j^2 and take an integer t>4K+2x_i. Define rational numbers

  Z=K/(K+t^2-2x_i t),  u=tZ,  Y=Zy_j,  X=(1-Z)x_i+u.

Write s_ij=(X,Y,Z). By construction 0<Z<1 and u^2-2Zx_i u=K Z(1-Z). Evaluating along the chord interpolation and then adding the offset u in the X coordinate gives

  F_ij(X,Y,Z)=Z(1-Z)K+2Zx_i u-u^2=0.

For any other pair (k,l) the difference at s_ij is

  F_ij(s_ij)-F_kl(s_ij)
    =(1-Z)(x_k-x_i)^2-2u(x_k-x_i)+Z(y_l-y_j)^2.

Since u/(1-Z)=K/(t-2x_i)<1/4 and the x gaps are nonzero integers when k≠i, the first two terms then have sum > (1-Z)(x_k-x_i)^2/2 >0. If k=i but l≠j the last term is strictly positive. Thus s_ij is on its own sphere and strictly outside every other one. Each sphere has a genuine private open neighborhood around such a boundary point, not just an abstract contact annotation. The point is not on the line p_i q_j, since it has the same Z parameter as the chord interpolation but the extra positive displacement u in X.

The three rational noncollinear points p_i,q_j,s_ij determine an actual Euclidean circle C_ij lying on the sphere. Other points of C_ij with rational coordinates arbitrarily close to s_ij exist: its circumcenter a_ij is rational by solving the 2x2 Gram system in the rational span of q_j-p_i and s_ij-p_i. Let N be a nonzero rational normal of that plane, and set d(ε)=N×(s_ij-a_ij)+ε(s_ij-a_ij). The second intersection of the line through s_ij in direction d(ε) with the circle is

  s_ij - 2 ((s_ij-a_ij)·d(ε))/||d(ε)||^2 d(ε).

For distinct nonzero sufficiently small rational ε, these are distinct rational circle points approaching s_ij. Choose r-2 private points on C_ij in its exclusive neighborhood (s_ij can be one of them), avoiding both shared endpoints. Each is strictly outside all other original spheres, so private points of different pairs are automatically distinct.

After all finite labels are chosen, uniformly increase each sphere's squared radius by the same positive rational amount smaller than the minimum absolute negative power margin over every undesired point-sphere pair. The enlarged open balls now strictly contain their two intended shared endpoints and their r-2 private circle points, and strictly exclude every other stock label. Thus the literal full trace of the ball is exactly

  A_ij={p_i,q_j} ∪ {its r-2 private points},

all lying on C_ij. In fact the entire stock on C_ij is exactly A_ij, because the original sphere contained every point of C_ij on its boundary and all undesired stock labels had strictly negative power. The carrier circles are distinct and the resulting stock hypergraph is linear: distinct edges share at most one shared endpoint.

This proof constructs N=2m+(r-2)m^2 distinct physical labels and m^2 actual r-point full-circle ball traces, all with strict signs. No approximate or merely abstract incidence representation is involved.

## 3. Exact anchor multiplicity optimum and total budget on this construction

Assign every one of the m^2 carrier circles an anchor selected among its own r stock labels, and group by the chosen anchor. Fix one of the 2m shared endpoints v. Among the m incident circles, every circle whose assigned anchor is not v contributes a distinct group containing v: two incident circles intersect only at v, so cannot share another stock anchor. The circles assigned to v, if any, contribute exactly one more group containing v.

Each circle can assign its anchor to at most one of its two shared endpoints. Therefore at least m^2 of the 2m*m shared endpoint-circle incidences are not assigned to their shared endpoint. Some shared endpoint has at least ceil(m/2) such incidences. In fact the maximum label-group multiplicity of any assignment is at least ceil(m/2)+1: if any shared endpoint has no circle assigned to itself, its multiplicity is m>=ceil(m/2)+1 for every m>=2; otherwise every shared endpoint also has its own nonempty group, in particular one with at least ceil(m/2) other groups.

This bound is achieved by assigning C_ij to p_i when i+j is even and to q_j otherwise. Both shared-endpoint types have at least one circle assigned to themselves, and at most ceil(m/2) unassigned incident circles, while a private label belongs to just one group. Thus the exact optimum possible maximum multiplicity for stock-anchor assignments is

  ceil(m/2)+1,

which diverges with m, even for r=3 or any fixed r>=3.

On the other hand Section 1's linear-hypergraph count gives Σ_g |P_g|=(r-1)m^2 + number of chosen distinct anchors. The minimum number of distinct anchors is exactly m: the m diagonal traces A_ii are mutually disjoint, while choosing all p_i covers every edge. Therefore the minimum total group membership is (r-1)m^2+m, and even the parity assignment minimizing maximum multiplicity uses at most (r-1)m^2+2m <=2N. Consequently the correct **total** criterion yields linear nets on this actual unbounded-maximum family. The private points dominate the stock size, so its average incidence degree is not unbounded with m; no sharp logarithmic lower bound or failure of the total grouping method for general full-circle traces follows.

## 4. Exact finite replay

The companion replay constructs the rational original sphere parameters and private boundary points, exact rational circumcenters and nearby private circle points, then chooses a single exact positive enlargement. It independently checks actual strict powers for every final ball against every stock label, complete carrier-stock identity and the anchor group counts. Small stock-anchor assignments are exhaustively enumerated; larger parity assignments meet the proved lower bound. These are concrete controls of the geometric construction, not the basis of the asymptotic proof.
