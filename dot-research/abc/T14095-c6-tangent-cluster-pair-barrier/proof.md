# Pair-selector capacity barrier on fixed diagonal and Clifford-torus surfaces

## Main theorem

Consider either of these fixed surfaces in R⁴:
* diagonal product-parabola F(x,y)=(x,y,x²,y²);
* Clifford torus T={ (a,b)∈R²×R² : ||a||²=||b||²=1/2 }.

Fix finitely many distinct macro points on the surface, indexed by i. At each macro point prescribe finitely many distinct planar local offsets P_i={(u_{ij},v_{ij})}_{j=1}^{k_i}. In the diagonal model put the actual cluster points at F(x_i+εu_{ij},y_i+εv_{ij}); in the torus use angular coordinate increments εu_{ij} and εv_{ij}, or equivalently a common rational rotation parameter εu,εv giving the same first and second tangent jets up to fixed scalar factors.

Assume the local planar offsets have no three collinear, and each of the relevant three-dimensional feature stocks
X_i={(u,v,u²)}, Y_i={(u,v,v²)}, and (only when needed) D_i={(u,v,u²−v²)}
has no four coplanar (the condition is vacuous for at most three labels). For each feature stock take its ordinary convex-hull 1-skeleton graph on the local labels; labels not vertices in that feature hull may be treated as isolated. Let G_i be the union of the X_i,Y_i graphs in the diagonal model and the torus restricted to macro sets with no opposite-point pair p_j=−p_i. For arbitrary torus macro sets include the third D_i graph as well.

Then for all sufficiently small positive ε, every strict supporting tetrahedron of the actual convex hull having exactly two points in one macro cluster and exactly two in another contains a pair in the corresponding local G_i on at least one endpoint cluster. Consequently there is a set of at least N/12 labels, N=sum_i k_i, independent of the entire actual 2+2 tetra-facet subfamily on the diagonal model or non-antipodal torus macro sets; on the general torus the bound is N/18. If all diagonal macro parents have different x and different y from each other (respectively each pair of torus parents has nonparallel first and nonparallel second circle vectors), the G_i can be replaced by the planar convex-hull boundary graphs themselves, and the independent set can have size at least sum_i floor(k_i/2) (with singleton clusters freely included).

This is a fixed-macro, fixed-local-offset, common first-order two-dimensional cluster limit theorem, and only refers to the 2+2 marked facet subfamily. It does not assert these bounds for all facets of the hull. In particular this is a real obstruction to the natural adaptation of the original first-divergence pair-at-each-leaf architecture to a fixed diagonal or Clifford-torus surface via ordinary two-dimensional tangent clouds. It is NOT a general no-go for thin escalated clusters, changing macro configurations as ε→0, or other surface constructions. The unrestricted C6 problem and even the fixed-surface high-transversal problem remain open.

## 1. Elementary local support extraction

For any strict supporting tetrahedron with support chosen so that all labels have nonnegative value, write the support as n_ε·p+c_ε≥0, with ||n_ε||=1 and equality at the four contacts. There are only finitely many choices of the four contact labels. If the asserted theorem fails at arbitrarily small ε, choose a sequence ε→0 and pass to a subsequence with the same four labels in the same pair of clusters and n_ε→n_0, where ||n_0||=1. The intercepts converge as well after evaluating the common contact value. In particular the two macro points have equal limiting support value n_0·p_i=n_0·p_j.

Let the two contact labels at a chosen cluster be a,b, and subtract support values at a from every local label r. The differences are nonnegative, and zero at b. For chart coordinates, write the local Taylor expansion of these differences as
ε ℓ_{i,ε}·((u_r,v_r)−(u_a,v_a))
 + ε² [A_{i,ε}(u_r²−u_a²)+B_{i,ε}(v_r²−v_a²)] + o(ε²),
where ℓ_{i,ε} is the tangent-gradient coefficient and A,B are the two model normal-curvature coefficients described explicitly below. For the families here, the finite Taylor remainder is uniform as n_ε remains unit. If ℓ_{i,ε} has nonzero limit, divide the differences by ε. More generally, if ||ℓ_{i,ε}||/ε is unbounded, pass to a subsequence where it diverges, and divide by ε||ℓ_{i,ε}||. In either case the limiting differences give a nonzero planar affine support on the local offsets, equal at a,b, nonnegative elsewhere. Since no three are collinear, the pair is a planar convex-hull edge. For two labels this is immediate and one label cannot repeat.

Whenever the planar option applies at at least one endpoint, the theorem holds. Indeed any planar hull edge exposed strictly among the planar offsets corresponds to a true edge in each three-dimensional feature hull: the same supporting linear form ignores the last coordinate and exposes exactly those two labels.

We are left with the case where, at both endpoints, ||ℓ_{i,ε}||/ε remains bounded on a further subsequence. Then ℓ_{i,0}=0 at both macro points, i.e. n_0 is normal to both tangent planes. Taking a subsequence where ℓ/ε converges and dividing all local differences by ε² gives an affine support on the features specified by the limiting quadratic coefficients. If these have exactly one nonzero model coordinate (u², v², or u²−v²), the support is nontrivial in the corresponding R³ feature stock. Whenever k_i≥4 its affine span is full R³ by the no-four-coplanar assumption. A proper supporting face containing both contact labels has at most three labels, so the two labels form a hull edge: if the face is triangular, every pair of its vertices is an edge, and no four-coplanar ensures any three face labels are affinely independent (three collinear would be coplanar with any fourth point). When there are at most three labels, planar noncollinearity or distinctness already implies that every pair is a hull edge in each feature hull. Thus it suffices to classify common normals and their possible quadratic coefficients.

## 2. Diagonal product-parabola classification

Write n_ε=(n_1,n_2,n_3,n_4) in coordinates (x,y,x²,y²). At parent (x_i,y_i),
ℓ_{i,ε}=(n_1+2x_i n_3,n_2+2y_i n_4),
and the two quadratic coefficients are A_{i,ε}=n_3 and B_{i,ε}=n_4, exactly, with no Taylor remainder. If ℓ_{i,0}=ℓ_{j,0}=0, then
2(x_i−x_j)n_{0,3}=0 and 2(y_i−y_j)n_{0,4}=0.
If both coordinates differ, this forces n_0=0 using either tangent equation, contradiction. Hence in that case at least one endpoint has a planar hull edge, as asserted.

If just x coordinates agree, y_i≠y_j by distinctness, then n_{0,4}=n_{0,2}=0. Since n_0 is unit, n_{0,3}≠0 and n_{0,1}=−2x_i n_{0,3}. The limiting quadratic coefficient is then a nonzero multiple of u², giving the X_i support edge. If y agrees instead, it is a nonzero multiple of v² and gives Y_i. This proves the full diagonal assertion.

## 3. Clifford torus classification, including the double-antipodal exception

Use c(θ)=(cosθ,sinθ)/sqrt(2) in each plane, J denoting rotation by 90 degrees. A macro point is p_i=(a_i,b_i), both circle vectors nonzero. Write n_ε=(A_ε,B_ε) in the two factor planes. In angular coordinates the tangent gradient is
ℓ_{i,ε}=(A_ε·J a_i,B_ε·J b_i),
and the quadratic coefficients are
A_{i,ε}^{quad}=−A_ε·a_i/2, B_{i,ε}^{quad}=−B_ε·b_i/2.
For the rational parametrization with angle increments 2 arctan(εu), 2 arctan(εv), these tangent coefficients are multiplied by two and the quadratic coefficients by four, which does not change any support graph used here. Taylor remainders are O(ε³) on the finite offsets.

A common normal n_0=(A,B) satisfies A parallel to both a_i,a_j (or A=0), and B parallel to both b_i,b_j (or B=0). If neither pair of circles is parallel, impossible for a unit n_0. If only one component is nonzero, say A, equality of macro support values forces A·(a_i−a_j)=0. With parallel circle vectors of equal nonzero length, this means a_i=a_j, not antipodal. Then the limiting quadratic term is a nonzero multiple of u², giving X_i and X_j. Similarly for B alone and Y.

If both A and B are nonzero, both factor coordinate pairs are equal or opposite. At least one must be opposite because macro points distinct. Exactly one opposite would violate equality of limiting support values (that one nonzero normal dot product cannot vanish). Thus both must be opposite, p_j=−p_i. Equal support values now require A·a_i+B·b_i=0 with each summand nonzero. The local quadratic term is a nonzero multiple of u²−v², with opposite sign at the opposite endpoint. This is precisely the extra saddle feature D_i or D_j. These cases are exhaustive, proving the asserted pair classification. In a small torus patch, opposite macro pairs are impossible and no saddle feature is needed.

The antipodal exception is essential: it cannot be discarded merely by noting support equality because the two nonzero factor contributions may cancel. The final exact example below demonstrates actual necessity of including the saddle graph.

## 4. Finite uniform small-ε conclusion and independent colors

If a prohibited pair configuration existed at arbitrarily small ε, the fixed-label subsequence argument above would put at least one pair in the identified fixed local graph, contradicting the prohibited pair choice. Hence one strictly positive threshold works for every 2+2 facet simultaneously, including any nongeneric directions or ties in unmarked facets. The statement assumes strict tetra supporting faces to avoid ambiguity in calling a four-label subset of a larger face a tetra facet; the argument in fact uses only equality on the four contacts and one-sided support on all local labels.

Each 3D polytope 1-skeleton is planar; lower-dimensional stock skeletons are planar as well. On any nonempty subset S of local labels the number of edges in each graph is at most 3(|S|−1), including one- and two-label cases. A union of r such graphs is therefore (6r−1)-degenerate: every induced nonempty subgraph has average degree strictly less than 6r. Greedy deletion coloring uses at most 6r colors. Thus select in each cluster a largest independent color class, of size at least k_i/(6r). Their union contains no entire 2+2 facet, because every such facet contains one of the local graph edges. Summing gives the N/12 and N/18 bounds for r=2 or 3. In the no-common-normal case only the planar boundary cycle/edge graph is needed, so one can take every interior offset and an alternating subset of convex hull vertices, at least floor(k_i/2) labels (or the single available label). Again this bound refers only to the entire 2+2 subfamily, not arbitrary other multiplicities such as 3+1, 1+1+1+1, or within-cluster facets.

## 5. Exact controls and actual double-antipodal necessity

The standalone checker constructs four N=25 actual rational banks, using five macro parents with five generic planar offsets each at ε=1/1000. Two are diagonal F stocks (one with shared-coordinate parents, one with all macro coordinates distinct), and two rational Clifford-torus stocks (one has a supported double-antipodal macro pair). It verifies all 53,130 five-point determinants and 265,650 facet-side checks in each bank, the planar and all 3D local skeletons by exact determinants, and the entire 2+2 facet classification. The shared-coordinate diagonal bank has 33 actual 2+2 facets, of which seven have neither endpoint pair in the planar graph; the union of axis quadratic graphs catches all. Its distinct-coordinate bank has 26 actual 2+2 facets, each caught by the planar graph. The two torus banks respectively have 33 and 31 actual 2+2 facets, with four and seven planar-both-miss cases and zero feature-union misses. The latter bank has five actual double-antipodal 2+2 facets.

An additional exact torus N=19 bank demonstrates the genuine need for the third saddle graph. Use antipodal macro parents p0=((1,1),(1,1))/2 and p1=−p0, with eight offsets in each cluster, and three further singleton macro parents on the strict positive side of their shared tangent-support hyperplane. In the first cluster choose the offset bank
(1000,2000), (−1000,−2000), (−7,493), (−1,−502), (2000,−10), (−1997,10), (2999,2997), (−3000,−3004).
In the opposite cluster swap the two coordinates of every offset. With the actual rational circle rotation parameter 1/1000000 times each offset, the tetrahedron formed by the first two labels in each antipodal cluster is affinely independent, and every one of the other 15 labels has the same exact strict side sign. All 11,628 lifted five-point determinants are nonzero, so this is a genuine full-dimensional simplicial rational inscribed stock.

In both local clusters the designated pair is absent from the planar hull graph and from both 3D graphs of (u,v,u²) and (u,v,v²). In both it is present in the saddle graph (u,v,u²−v²). The exact local hull catalogs certify all these facts. Hence the stronger claim omitting the saddle feature for arbitrary torus parents is false: actual double-antipodal supporting tetrahedra can require it. This does not claim the global constant 18 sharp; it proves necessity of that extra geometric feature in this structural classification.

Run node check.js for replay. All geometric predicates are exact BigInt fraction-free determinants or integer sphere identities. Full source parameters and control results are included.
