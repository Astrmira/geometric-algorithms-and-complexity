# C6 quantitative small-cluster support-normal uniqueness and half-stock independence without mesh assumptions

Let m≥4 distinct macro points p_1,...,p_m lie on S³. Assume every four are affinely independent. Around macro p_i put an arbitrary finite nonempty cluster S_i⊂S³ contained in Euclidean distance ε of p_i; cluster labels are disjoint. Define each finite group support function on R⁴

\[
 H_i(v)=\max_{q\in S_i} v\cdot q .
\]

No smoothness, genericity, local shape, mesh uniformity, or infinitesimal perturbation expansion is assumed for these functions or their maximizing labels. The only smallness condition below is quantitative in the fixed macro geometry.

For each four-macro set I, choose a base p_0 of its four, let V_I=span(p_i-p_0:i in I minus base), and let M_I:V_I→R³ send x to the three differences dot x. It is invertible. Let σ>0 be the minimum over the finitely many I of its least singular value. Let n be one of the two unit normals to V_I, and set

\[
 g(I,n)=\max_j n\cdot(p_j-p_0)\ge0.
\]

The oriented normal n supports the macro hull at these four points exactly when g=0. Let γ be the minimum positive value among all g(I,n)>0, ignoring the gap condition if no positive values exist. In a full-dimensional macro hull with more than four points such a value exists. Choose ε small enough that

\[
 4\sqrt3\,\epsilon<\sigma,\qquad
 2\sqrt3\,\epsilon/\sigma<1/4,\qquad
 8\sqrt3\,\epsilon/\sigma+2\epsilon<\gamma
\]

when γ is defined. These are explicit finite macro-geometry constants; any further reduction of ε is allowed.

**Support uniqueness theorem.** For any chosen four macro groups, at most two unit normals give equal four group support maxima, with no condition on their values being global. If a unit normal is an actual global support of the union stock and contacts all four of these groups, it must be the unique possible common-support normal in the small cap near a macro-support oriented normal. In particular when the full-dimensional macro hull is simplicial, there are at most f_3(macro hull) actual directions of support contacting at least four distinct clusters. This latter statement counts directions of support; each direction exposes exactly one actual face, so it bounds the number of actual facets with ≥4 distinct cluster groups.

**Independence corollary.** If in addition each cluster lies on a circle on S³, then the full-dimensional inscribed hull Q of the union satisfies

\[
 \alpha(Q)\ge \sum_i\lfloor |S_i|/2\rfloor-f_3(Q_{\rm macro})
 \ge N/2-m/2-m(m-3)/2
\]

for a full-dimensional simplicial macro hull. For arbitrary macro hull (still every four independent), replace the subtraction by the number of oriented cofacial macro quadruples, or simply by 2 binomial(m,4) even without γ. Thus sufficiently small circle-cluster architectures cannot give an independence saving on this scale, even for arbitrarily nonuniform meshes and actual nonsimplex facets. The estimate is meaningful for a growing number m=o(sqrt N) with simplicial macros and cluster scales satisfying the displayed geometric inequalities; the constants are not asserted independent of the macro condition numbers. More generally if each cluster's affine span has dimension at most three (a 2-sphere support is permitted), the same argument with its planar graph gives α≥N/4-f_3(Q_macro) under the same hypotheses.

This is an elementary quantitative support-function approach, distinct from stronger claims about exact all-facet substitution, or higher-order cluster tangent structures. It requires no guarantee that every macro facet lifts to any actual facet; only the upper on their possible number is used.

## 1. Common support normals near macro caps

Write H_i(v)=v·p_i+e_i(v), where

\[
 e_i(v)=\max_{q\in S_i} v\cdot(q-p_i).
\]

On unit v, |e_i(v)|≤ε. On all of R⁴, e_i is ε-Lipschitz: each of its linear scores has slope norm≤ε and taking a maximum preserves that constant. For any four chosen groups with equal supports, set v=x+t n where x∈V_I, t signed and n unit normal. Equality says

\[
 M_I x+E_I(v)=0,\qquad E_I=(e_i-e_0)_{i\in I\setminus\{0\}}.
\]

The three errors have absolute value≤2ε each, so ||x||≤2√3 ε/σ<1/4. Thus t is nonzero and v lies in one of the two small caps parametrized by

\[
 v_s(x)=x+s\sqrt{1-\|x\|^2}\,n,\quad s\in\{-1,1\},\quad \|x\|<1/4 .
\]

On the convex x-ball of radius 1/4, v_s is 2-Lipschitz (direct derivative of the square root). Each E component is 2ε-Lipschitz on R⁴, hence the vector E is 2√3 ε-Lipschitz. Consequently E_I(v_s(x)) is 4√3 ε-Lipschitz in x.

If x,y give two equal-support normals in the same chosen cap,

\[
 \sigma\|x-y\|
 \le\|M_I(x-y)\|
 =\|E_I(v_s(y))-E_I(v_s(x))\|
 \le4\sqrt3\epsilon\|x-y\|.
\]

The strict ε condition forces x=y. Thus each cap contains at most one common support normal. This argument uses no differentiability of H_i, no unique maximizers, and is valid even if several actual cluster vertices simultaneously have the same support value. It yields at most two directions in total for the chosen four, entirely independently of the cluster sizes.

To use global support, note the distance from v to its cap normal s n is at most 2||x||≤4√3 ε/σ. If g=g(I,sn)>0, choose macro p_j witnessing it. At the actual normal,

\[
 H_j(v)-H_0(v)\ge v\cdot(p_j-p_0)-2\epsilon
 \ge g-2\|v-sn\|-2\epsilon
 \ge g-8\sqrt3\epsilon/\sigma-2\epsilon>0 .
\]

Therefore v cannot globally support and contact the base group among these four. This excludes the caps over nonsupporting macro normals. If the macro hull is full-dimensional simplicial, a macro support containing four affinely independent macros has face dimension three and is exactly one of its facets, with precisely these four macros. There are f_3 such oriented choices. Any actual global support normal contacting ≥4 distinct groups can be assigned one of its four-group combinations, whose unique possible macro facet cap has at most one common-support direction; even if more than four groups were involved, the resulting bound by the sum over all macro facets remains valid. This proves the direction/facet count.

The extra gap smallness is only needed to restrict to actual macro facets. Without it, the first argument alone bounds by 2 binomial(m,4). For a nonsimplicial macro hull, sum over cofacial quadruples, since each oriented quadruple at a supporting direction is contained in a macro facet; no false simpliciality conclusion for such macros is made.

## 2. Circle clusters and all actual facets

On each circle choose a cyclic alternating set of floor(n_i/2) sample labels, omitting at least one. A nonconstant linear support on a circle is a sinusoid and its maximizing sample contacts are at most two adjacent labels in circle order. If it is constant, a facet meeting this cluster includes the entire cluster. Thus any facet with ≥2 contacts in this cluster is not fully retained; when n_i=1 the alternating set is empty, which also causes no problem. This holds for arbitrary points on the circle, with no angular mesh regularity, and no matter how small an arc the cluster occupies.

Let S be the union of these alternating sets. Any facet entirely contained in S must use at least four distinct groups, because a three-dimensional polytope facet has at least four vertices and there is at most one retained contact per group. Section 1 bounds the number of such actual facet directions by f_3 of the simplicial macro hull. Delete one vertex of each facet contained in S. This leaves at least the claimed number of vertices and no whole facet, including nonsimplicial facets (which would also use ≥4 groups if fully retained). The standard simplicial four-polytope count f_3=f_1-m≤binomial(m,2)-m=m(m-3)/2 follows from Euler and the fact f_2=2f_3. We used it only for the simplicial macro hull, not the actual cluster hull.

For a cluster of affine dimension at most three, its convex hull has a planar graph (or lower-dimensional trivial graph) and all its sphere sites are extreme. Choose a graph-independent subset of size at least n_i/4 by the four-color theorem or by a proper four-coloring of the planar graph. Any supporting face of that cluster with at least two contacts contains a cluster-graph edge, so any actual facet with repeated contacts is not entirely retained. (For a whole cluster face this remains true when n_i≥2.) Now apply the same support count and deletion argument, obtaining N/4-f_3 and the analogous bounds without γ or with nonsimplicial macros. This does not require every cluster to be a 3D full-dimensional local hull.

The macro gap and singular value may tend to zero as m grows. The theorem only requires choosing ε below those explicit quantities, and deliberately does not claim a fixed positive allowed ε over all macros. Rational point coordinates can be chosen with sufficiently small rational ε scales, as the replay illustrates.

## 3. Exact independent finite controls

replay.py constructs rational macro stocks and rational small circles using exact macro geometric bounds. For each 4-macro difference matrix the determinant of its three-row Gram matrix is positive. If σ_1≥σ_2≥σ_3 are its singular values, their squared sum is at most 12 (three row norms≤2), hence σ_1σ_2≤6, and σ_3≥sqrt(det Gram)/6. The rational lower bound min(1,det Gram)/6 is sufficient. The candidate oriented unit normal can be represented by its rational unnormalized 4D cofactor vector w. A positive gap is lower bounded by its actual positive unnormalized dot-product maximum divided by ||w||_1≥||w||_2. Taking the minimum of these positive rational quantities gives a certified rational γ lower bound. The replay chooses a tiny rational circle radius a, ε=2a, below conservative fractions of these lower bounds, ensuring all displayed smallness inequalities without approximating a singular value or normal.

For rational macro p_i use the rational Householder matrix taking e_4 to p_i. Choose two rational orthogonal unit tangent columns u_i,v_i. Pick rational positive a,b with a²+b²=1, radius a; take w_i=a p_i+b u_i, a circle center c_i=p_i-a w_i, direction basis (w_i,v_i). This is an actual small circle on S³ through p_i, every point within 2a of p_i. The same construction can use a third orthogonal tangent column to give actual cluster sites in an affine three-plane sphere, e.g. six octahedron vertices. These are exact rational coordinates.

The control enumerates every actual support facet of the literal inscribed hull using integer affine row cofactors and strict sign comparisons. For each facet contacting at least four distinct clusters, and each such macro quadruple, it determines the nearby oriented macro normal by exact dot-product sign of the two normal vectors and checks it is genuinely a macro support (when the gap hypothesis is active). For each macro facet it verifies at most one actual support direction, and verifies every final selected vertex set avoids every literal actual facet. The explicit four equatorial small-circle family of the fixed-circle half-stock addendum is also checked; in that case the macro set is not full-dimensional but all four macros are independent and the ≤2 directions statement applies. Exact transverse-plane determinants, circle disjointness and an inverse-matrix row-sum bound also verify its continuous regular rank-three hypothesis from that addendum. No finite control is used for the completeness of the Lipschitz proof.

**Macro bit-scale consequence.** If rational macro coordinates have B-bit numerators and denominators, then every positive nonzero three-row Gram determinant and nonzero macro cofactor-dot gap numerator used here involves at most five macro points and fixed-dimensional rational operations. Clearing denominators gives a nonzero integer with denominator at most 2^{O(B)} (absolute constants since dimension is fixed), so its magnitude is at least 2^{-O(B)}. All coordinate and cofactor norms are bounded absolutely on S³. The rational lower bounds for σ and γ therefore satisfy σ,γ≥2^{-O(B)} uniformly in the macro count m. Choosing ε sufficiently small of the form 2^{-C B} for an absolute C meets the theorem's gap and injectivity inequalities (if needed shrink further to separate clusters). For B=O(log m) this is an inverse-polynomial m scale. Thus the quantitative obstruction applies to genuinely growing logarithmic-bit macro stocks without requiring a superpolynomial cluster separation scale. This is not a statement that all arbitrary cluster scales must be that small.

Native exact replay exit zero for eight actual cluster hulls. Simplicial rational macro stocks m=5,6,8,10 have 5,9,20,35 macro facets and respectively exactly 5,9,20,35 actual facets using four or more clusters, each matched to a distinct macro normal key; the m=5 affine-three-dimensional octahedron-cluster stock has five such actual facets. The three explicit equatorial four-circle stocks (q=5,6,8) each have exactly two actual four-group facets, with the two oriented macro normal keys and 1,1,2 deletions from the initial alternating sets. No positive general lift-existence claim is made from these finite examples. Total actual support signs 3,761,087 and macro signs 2,800; 799 literal actual facets including 55 nonsimplicial; every final displayed independent set verified against all facets. Exact rational certified epsilon denominators reach 435 bits; full-dimensional macro support gap checks and cofactor orientation are literal. See results.json.
