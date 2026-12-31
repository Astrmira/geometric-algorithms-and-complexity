# Linear unrestricted ball strong nets for doubling measures with hyperplane-diffuse support

This is an extension of the ordinary-ball sphere-union atlas of 102 into the hyperplane-diffuse / absolutely friendly regime of metric Diophantine approximation. The dimension restriction s>d−1 and even the Ahlfors regularity or matched covering assumptions are no longer needed. The new ingredients are a convex-boundary relative porosity theorem proved by tangent-cone lineality growth, its transfer to the semiconcave lower sphere envelope by a controlled shear, and mass-adaptive radius-band summation. It is not a result for arbitrary doubling measures or for arbitrary singular supports.

## 1. Statements

Fix dimension d≥2. A compact atomless Borel probability μ on R^d has support S. We will actually derive atomlessness from the following assumptions:

* **Doubling:** there is D≥1 with \(\mu(B(x,2r))\le D\mu(B(x,r))\) for all x∈S and r>0.
* **Uniform hyperplane diffuseness:** there are β∈(0,1), r₀>0 such that for every x∈S, 0<r≤r₀, and affine hyperplane L, some actual y∈S∩B(x,r) satisfies \(\operatorname{dist}(y,L)\ge\beta r\).

All balls in the doubling definition and in the conclusion are ordinary ambient Euclidean balls; the queries may be centered anywhere, with arbitrary radius. The term hyperplane-diffuse is standard in badly approximable vectors/fractal measure work. In particular every compact absolutely decaying doubling (absolutely friendly) measure satisfies these assumptions: choosing a sufficiently thin affine slab in the usual decay inequality leaves a positive fraction of the ball mass outside it. The theorem uses just the stated geometric diffuseness and doubling, not a prior quantitative decay inequality.

**Theorem.** Under these two assumptions there are finite positive constants c,C such that for every real R≥1,
\[
 cR\le H(\mu,R)\le CR.
 \tag{1}
\]
Here H is the minimum number of actual support points hitting all ordinary open balls of μ-mass at least 1/R. For one iid sequence \(P_N=(X_1,\ldots,X_N)\) from this same μ, almost surely every sufficiently large prefix N simultaneously for every integer 1≤k≤N satisfies
\[
 c\,N/k\le\tau_k(P_N)\le C\,N/k.
 \tag{2}
\]
Constants may depend on d,D,β,r₀ and the compact support diameter, but not R,N,k. The threshold beyond which (2) holds may depend on the sample. The net points are actual labels, including for very small k and arbitrarily slowly diverging N/k.

As a concrete class, let S be a Cartesian product of d separated two-scale Cantor sets \(C_a=\{\sum_{j\ge0}(1-a)a^j e_j:e_j\in\{0,1\}\}\) for fixed 0<a<1/2, with their product Bernoulli probability. This is compact Ahlfors s-regular for \(s=d\ln2/\ln(1/a)>0\) and hence doubling. Its uniform hyperplane diffuseness follows from product digits: at each support point and small scale r, choose for each coordinate an alternative digit within O(r) with one-coordinate difference bounded below by c_a r (choose the first scale a^j comparable to r). Both the original point and all d one-coordinate alternatives can be taken inside B(x,r). For any unit normal one coordinate has magnitude≥1/√d, so at least the original point or its corresponding alternative has distance≥c_a r/(2√d) from any affine hyperplane. Thus (1),(2) include fractal dimensions below d−1 and arbitrarily small positive dimensions in every d. No arbitrary doubling set supported on a hyperplane, sphere, or general smooth lower-dimensional submanifold is included by this argument.

## 2. Convex-boundary porosity from tangent-cone dimension growth

We isolate the geometric lemma independently of the measure.

**Lemma A (noncontainment).** A locally uniformly hyperplane-diffuse closed set cannot be locally contained in the boundary of any closed convex subset of R^d. Precisely, if a nonempty portion K∩U in an open set U has the diffuseness property at every point and every sufficiently small ball contained in U, then it is not contained in \(\partial C\) for any closed convex C.

Proof. If C is empty, all R^d, or has empty interior, the conclusion is immediate (in the last case C is contained in an affine hyperplane, unless empty). So suppose C is full-dimensional proper closed convex, and take x∈K∩U∩∂C. With a sequence \(a_n\downarrow0\) consider compact local rescaled sets
\[
 K_n=((K-x)/a_n)\cap\overline B(0,2).
\]
They all contain zero and have a subsequential Hausdorff limit K'. On its interior region \(B(0,1)\) the limit is locally uniformly hyperplane diffuse, with at worst half the previous constant. Indeed for x' in that region choose nearby x'_n∈K_n. For any test radius ρ smaller than distance to the local domain boundary, apply original diffuseness at x'_n on scale ρ/2 in the rescaled coordinates. The witness lies in the radius-2 compact truncation for all sufficiently large n. Pass to a convergent subsequence of these witnesses to obtain a point of K' within B(x',ρ) and at distance at least βρ/2 from the prescribed affine hyperplane. Only sufficiently small local scales are needed.

The convex rescalings \(C_n=(C-x)/a_n\) increase with n to a dense subset of the closed tangent cone
\[
 T_x C=\overline{\bigcup_{a>0}(C-x)/a}.
\]
This is a closed full-dimensional proper convex cone: it contains a homothetic translate of an open subset of C and is confined to the supporting halfspace at x. Every local limit of boundary points of C_n belongs to \(\partial T_xC\). To verify the nontrivial interior exclusion, if a candidate limit y were in the interior of the cone, a small full-dimensional simplex with y strictly inside it could be chosen in that interior. Its vertices can be approximated by points from the union of the C_n; by nestedness one common sufficiently late C_n contains all the approximating vertices. Their convex hull then contains a fixed ball around y, by stability of a nondegenerate simplex with an interior point. This excludes boundary points of later C_n tending to y. The K_n had consisted of local C_n-boundary points, so K'∩B(0,1) is contained in the tangent cone boundary.

For any proper full-dimensional closed convex cone T write its lineality \(L(T)=T\cap(-T)\), a linear space of dimension at most d−1. Since the local K' is diffuse at zero, there is a nonzero point \(y\in K'\cap B(0,1/2)\) outside L(T) (test a hyperplane containing L(T)). It lies on ∂T. The tangent cone \(T_yT\) is again proper and full-dimensional. Its lineality contains all of L(T), since T is invariant under translation by L(T), and also the span of y, since \((1+t)y,(1-t)y\in T\) for 0<t<1. Thus
\[
 \dim L(T_yT)\ge \dim L(T)+1 .
\]
Blow up the locally diffuse subset at y inside its local domain again; by the same argument obtain a diffuse limit set on \(\partial T_yT\). Repeat. At most d such steps would give a proper full-dimensional cone with lineality dimension d, which is impossible. Equivalently a cone with lineality d−1 is a halfspace and already has boundary in an affine hyperplane. The diffuseness constant only loses a factor 2 per step, so remains positive through the finite induction. This proves Lemma A.

**Lemma B (uniform relative porosity).** There exists γ>0 depending only on d,β such that for every compact or locally closed support satisfying the same uniform diffuseness on available local scales, every x∈S and radius r on which diffuseness is available on all the smaller local scales, and every closed convex C,
\[
 \text{some }y\in S\cap B(x,r/2)
       \text{ satisfies }\operatorname{dist}(y,\partial C)\ge\gamma r .
 \tag{3}
\]
For clarity the assertion is local: it suffices that the support has the given β-diffuseness for every point in B(x,r) and every radius small enough that the witness ball stays in B(x,r). Empty boundary is interpreted as infinite distance.

Proof by compactness. If no uniform γ exists, take a sequence of counterexamples with γ_n↓0, translate x_n to zero and scale r_n to one. The normalized local support truncations in the closed unit ball have a Hausdorff limit K containing zero; by the preceding transfer argument K is locally diffuse in B(0,1/2). Every such limit point is a limit of points of the normalized supports inside B(0,1/2), each at distance tending to zero from the corresponding normalized ∂C_n. In particular 0 is within o(1) of ∂C_n. The distance functions to these closed convex C_n are 1-Lipschitz and uniformly bounded on each bounded set, because each has a point at distance o(1) from zero. A diagonal compactness argument gives local uniform convergence to a distance function of a nonempty closed convex set C. More explicitly, the limit f is convex/nonnegative, its zero set C contains zero; each fixed point w has nearest points in the C_n remaining in a bounded region, any limit nearest point lies in C at distance f(w); conversely the 1-Lipschitz property gives f(w)≤dist(w,C). Hence f=dist(·,C). Any finite limit of boundary points of the C_n must be in ∂C by the same interior simplex argument just proved, now using local distance convergence to approximate finitely many simplex vertices. Therefore K∩B(0,1/2) is contained in ∂C. Empty interior or full-space limit causes no exception; these cases have boundary within a hyperplane or no boundary. This contradicts Lemma A. This proves uniform relative porosity (3), without claiming a numerical value for γ.

## 3. From relative porosity to quantitative local boundary-layer mass

Under doubling, if x,y∈S and |x−y|≤r, then any fixed-scale subball B(y,cr) with c>0 has mass at least \(c_D'\mu(B(x,2r))\) by inclusion in a fixed enlargement about y followed by finitely many doublings. This comparison is also valid locally whenever the required doubling scales are available.

Apply (3) at x with radius ρ on the available scales. It gives y within ρ/2 at distance ≥γρ from the convex boundary. The open support ball \(B(y,\gamma\rho/4)\) is wholly inside B(x,ρ) and at distance ≥3γρ/4 from that boundary. Its mass is at least a fixed positive fraction of \(\mu(B(x,3ρ))\) by the comparison. Set λ=γ/4, decreasing γ if necessary to make λ<1/4.

For a fixed convex boundary define \(E_t=\{p\in S:\operatorname{dist}(p,\partial C)\le t\}\). For a local ambient ball B(z,L), take a maximal 2ρ-separated subset x_i of \(E_{\lambda ρ}\cap B(z,L)\), finite by local packing. Their 3ρ-balls cover this target (using a supremum/greedy maximal finite set if the target is not closed). The open ρ-balls about them are disjoint. The relative holes just constructed in those ρ-balls are therefore disjoint, lie outside \(E_{\lambdaρ}\), and lie in \(E_{2ρ}\cap B(z,L+\rho)\): any point of such a hole has distance at most \(\lambdaρ+\rho<2ρ\) from the boundary because its center x_i had distance at most λρ. The sum of the hole masses is at least a fixed fraction of the target mass by the covering by 3ρ-balls and the local doubling comparison. Since the target itself is contained in \(E_{2ρ}\cap B(z,L+\rho)\), this proves
\[
 \mu(E_{\lambda\rho}\cap B(z,L))
 \le(1-c_0)\,\mu(E_{2\rho}\cap B(z,L+\rho))
 \tag{4}
\]
with c₀>0 uniform. Iterate on the thickness, whose scale factor is 2/λ, and enlarge the spatial radius by the corresponding geometric series of ρ. Starting in a fixed local region of radius O(r), stop when the larger thickness is a sufficiently small fixed multiple of r, so all local scales used are available. The total enlargement is O(r). This yields, for h≤r and a local reference region Q of diameter O(r) with a fixed surrounding larger ball B* of radius O(r),
\[
 \mu(E_h\cap Q)\le C (h/r)^{\kappa}\,\mu(B^*) ,
 \quad \kappa={-\ln(1-c_0)\over\ln(2/\lambda)}>0 ,
 \tag{5}
\]
up to changing the constant C to include h comparable to r or the precise stopping factor. Every center and needed local comparison lies in that surrounding region. In the global compact setting, one may take the largest available local scale to be a fixed small multiple of min(r,r₀). For r≤a fixed constant this changes C only by a constant depending r₀. The formula remains uniform in the actual convex set, because the porosity constant was uniform. In particular every fixed convex boundary has μ-mass zero by a finite local cover and h→0.

We also need reverse doubling. For any x∈S and small r≤r₀, use diffuseness against a hyperplane through x to find y∈S∩B(x,r) with |y−x|≥βr. Then \(B(y,\beta r/4)\) is disjoint from \(B(x,\beta r/2)\), contained in B(x,2r), and has mass≥c_D μ(B(x,2r)) by doubling. Thus
\[
 \mu(B(x,(\beta/4)R))\le(1-c_D)\mu(B(x,R))
 \quad (0<R\le2r_0).
 \tag{6}
\]
In particular μ is nonatomic, and iterating gives a uniform small-ball upper \(\mu(B(x,r))\le C r^\delta\) for some δ>0 for support centers. This extends to ambient centers by containment in B(x,2r) for some support x if it is nonempty. For a compact support one can assume diameter≤1 after a fixed similarity, changing the original constants only by fixed factors.

## 4. The semiconcave sphere-envelope strip under a controlled shear

The exact atlas geometry of 102 Section 2 upgrades as follows. Fix a lower radius r≤2 and a coarse chart cube Q of side r/K_d with K_d a sufficiently large dimensional constant. For any family of actual balls of radius ρ≥r intersecting this chart, either select one member containing the closed chart, or group the others by an inward signed coordinate axis at an actual boundary point. In each nonempty class its local lower sphere sheets on a slightly enlarged projected rectangle \(V\) are
\[
 f_B(v)=c_z-\sqrt{\rho^2-|v-c_v|^2}.
 \tag{7}
\]
With K_d enlarged if necessary, the same estimates in 102 hold on a fixed enlargement (say four times the projected chart): positive root bounded below by c_dρ, other sheet above the whole chart, Lipschitz gradient bound |\nabla f_B|≤C_d, the graphs uniformly bounded relative to chart height. Moreover by direct differentiation their Hessian satisfies
\[
 \nabla^2 f_B=
 {I\over\sqrt{\rho^2-|v-c_v|^2}}
 +{(v-c_v)(v-c_v)^t\over(\rho^2-|v-c_v|^2)^{3/2}}
 \preceq C_d r^{-1} I .
 \tag{8}
\]
This is uniform in arbitrarily large sphere radii and centers. Thus with \(f=\inf_B f_B\), all functions \(f_B(v)-b|v-v_Q|^2/(2r)\) are concave on V for a fixed big dimensional b. Their infimum
\(g(v)=f(v)-b|v-v_Q|^2/(2r)\)
is concave, since its hypograph is the intersection of their convex hypographs. It is also finite, continuous, and Lipschitz on that closed projected rectangle by the uniform bounds from (7). Here v_Q is the projected chart center. The subset
\[
 C_g=\{(v,w):v\in V,\ w\le g(v)\}
 \tag{9}
\]
is a true closed convex set (unbounded downward is harmless). Its boundary contains the graph of g, including every projected chart point.

Consider the ambient shear
\[
 \Phi(v,z)=(v,z-b|v-v_Q|^2/(2r)).
 \tag{10}
\]
It maps the graph of f to the graph of g. Its derivative and inverse derivative norms are bounded on any fixed O(r) neighborhood of the chart by constants depending only on d and the chosen neighborhood factor; its second derivatives have norm O_d(1/r). The inverse is the opposite vertical shear, so local inverse images of such neighborhoods and of adjacent small balls are in fixed O(r) original neighborhoods. We use only these neighborhoods, never a global bound on the derivative for far-away v.

The image of a uniformly diffuse support under (10) remains uniformly diffuse on sufficiently small scales ≤c r at points in the enlarged local region, with c>0 depending on the original diffuseness constants and d. This follows directly by Taylor approximation. To test an image affine hyperplane H with unit normal n at an image support point \(\Phi(x)\) and radius h≤c r, use the affine preimage hyperplane
\(\{y: n\cdot[\Phi(x)+D\Phi(x)(y-x)]=\ell\}\)
where H has equation n·z=ℓ. Its normal has norm bounded below by the reciprocal inverse derivative bound. Use source diffuseness at x on radius h/(4L) with L a fixed local Lipschitz constant; the chosen source witness y has distance at least c₁h from this affine preimage. Its image lies in the intended image test ball, and the Taylor error in the normal direction is at most C h²/r. Choosing c sufficiently small makes this error ≤half the guaranteed distance in the affine image. The witness then has image hyperplane distance ≥c₂h. Also choose c small so the source test radius is below r₀ (r≤2). All conclusions hold uniformly in the envelope coefficients because the shear uses the fixed b and r, not the unknown f itself.

The image probability \(\Phi_*\mu\) has the required local doubling comparisons on these same neighborhoods/scales: the preimage of a small ball about an image support point contains and is contained in source balls of radii comparable by the two local Lipschitz bounds, and the original doubling gives comparison of any fixed ratios. One may choose the top scale in (4) a sufficiently small multiple of r, with all expansion neighborhoods inside the fixed O(r) region. Consequently apply (5) to convex set C_g in the image chart. Any original point whose vertical distance from f is O(h) maps to within O(h) of \(\partial C_g\) at the same v. Thus the mass in the original chart of the thickness-O(h) envelope strip, including a fixed O(h) enlargement if needed, is at most
\[
 C(h/r)^\kappa\,m
 \tag{11}
\]
where m is the original μ-mass in a fixed sufficiently large O(r)-ball around a support reference point of the local block containing the chart. The constants depend on d,μ's doubling/diffuseness data, not the sphere family, chart or r. For h above the sufficiently small multiple of r, (11) follows simply from containment in that larger ball, increasing C. If fine-grid cells extend beyond chart edges for small h, use the enlarged domain V; if h is comparable to r use the trivial bound just stated. This addresses all edge clipping and local-shear domain issues.

## 5. Local atlas with adaptive fine scale and small-mass union

Fix 0<r≤1 and a block T of diameter O_d(r) from the usual coarse grid. Let F be an arbitrary family of balls of radii≥r each having its whole support trace in T; for the radius-band use below this will hold whenever a ball of radius <2r hits its assigned small coarse cell. At the unbounded terminal band the block is simply the whole compact support and r=1. Define a fixed encompassing ambient ball D about one support reference, radius C_d r, large enough to contain T and all local chart enlargement regions used in (11). Write m=μ(D). Also choose a deterministic slightly expanded grid block \(\widetilde T\subset D\) enclosing every fine-grid cell intersecting T plus its fixed O(h) margin for h≤r; this block is a union of a fixed bounded number of coarse cells. At the terminal take a fixed large box containing the compact support and its margins. Constants can be fixed in this order from the geometry of (7)–(11), enlarging D and \(\widetilde T\) before any actual family is chosen.

For any 0<h≤r, divide T into its fixed bounded number of coarse chart cubes of side r/K_d. In the proof of atlas 102, fine projected cells now have side h. Within a chart and orientation group, select one actual member \(B_*\) with \(f_{B_*}(v_*)\le f(v_*)+h\) at each cell's representative projected point. By the Lipschitz estimate the portion of the union not covered by the selected members lies within O(h) of the common lower envelope f. Cover these residual strips by cells of one fixed ordinary grid of side h, as in 102. The actual count of selected members and also the count of these strip cells are both bounded by \(C_d (r/h)^{d-1}\), because there are a fixed number of coarse charts and signed orientations. Whole-cover coarse charts use one actual member and no remainder. Furthermore the **true μ-mass of the union of the strip cells** is at most
\[
 C m(h/r)^\kappa
 \tag{12}
\]
by (11), finite addition over the coarse charts/orientations, and enlarging the strip by O(h) to cover every cell that meets it. The strip grid is deterministic once h and the block are fixed; the choice of occupied projected cells, original representative balls and strip subsets may adapt to F. All candidate fine cells are within \(\widetilde T\) and their total number is at most \(C_d (r/h)^d\). These are geometric statements about actual union coverage and true measure, not claims of independence of chosen balls.

Let η=1/R. If every member has μ-mass exactly η and m≥η, put
\[
 z=m/\eta,\qquad h=r\,z^{-1/(2(d-1))}.
 \tag{13}
\]
Then the selected actual member count and strip-cell count are ≤C√z. Their union in T has μ-mass at most
\[
 C[\eta\sqrt z + m z^{-\kappa/(2(d-1))}]
 \le C m z^{-\omega},
 \quad \omega=\min\{1/2,\kappa/(2(d-1))\}>0 .
 \tag{14}
\]
Thus one local actual-support VC net on this union at absolute threshold η costs at most
\[
 C Rm\,z^{-\omega}(1+\ln z)
 \tag{15}
\]
(points chosen in the restricted support), since the mass is also ≤m. If its union mass is too small for any requirement, use zero. No orientation palette cardinality or upper query radius appears in (14).

## 6. Global measure linear bound by reverse-doubling mass integration

Because sphere boundaries have μ-mass zero by (5) for convex balls, any heavy ordinary open ball can be continuously shrunk at its own center to an inside ball of mass exactly η; it suffices to hit the exact η family.

Use all dyadic radii r=2^(−j), j=1,2,..., with bands [r,2r), plus a terminal band ρ≥1. For each band partition support into half-open chart cells Q of side r/K_d. Around each occupied Q use fixed enlarged grid block T_Q (neighbor index distance a sufficiently large dimensional constant) containing the whole trace of any band ball that hits Q, as in 102; two points of such a ball are at distance ≤4r. Choose a fixed support center \(x_Q\in Q\), put \(D_Q=B(x_Q,C_d' r)\) large enough as in Section 5, and \(m_Q=\mu(D_Q)\). All these are predetermined from the law and radius scale. If an exact η ball hits Q then its support trace lies in D_Q, so m_Q≥η. For each Q take F_Q to be all exact η balls of that band hitting Q in the support. Use (15) if nonempty. Its local net on the union of those ball traces hits every band ball assigned there. Empty families require nothing, so overestimate using all occupied Q with m_Q≥η.

We show the radius and block sum costs O(R), rather than O(R ln R). For each fixed scale, the D_Q have dimensional bounded overlap because their centers lie in distinct chart cells of comparable mesh r/K_d and each radius is C_d' r. For any x∈D_Q∩S, doubling yields
\[
 D^{-1}m_Q\le M(x,r):=\mu(B(x,C_d' r))\le D m_Q
 \tag{16}
\]
by mutual inclusion of the balls after doubling their radii. Hence summing each \(m_Q\) times a nonnegative weight of \(z_Q=R m_Q\) can be written as an integral over D_Q and estimated by comparable weights of \(Z(x,r)=R M(x,r)\), times the fixed overlap count. For the weight in (15) on z_Q≥1, use a comparable function of Z on \(Z\ge1/D\): bounded on [1/D,1] and of order \(Z^{-\omega}(1+\ln Z)\) for Z≥1.

From reverse doubling (6) there is a fixed integer J₀ and θ<1 such that, for all support centers and all sufficiently small dyadic r,
\[
  M(x,2^{-J_0}r)\le \theta M(x,r).
 \tag{17}
\]
In each residue class of dyadic indices modulo J₀ the mass decreases by at least this fixed factor as radii decrease. Therefore the number of occurrences of Z(x,r) in any fixed-factor mass ratio interval \([2^v,2^{v+1})\) is uniformly bounded, and the same holds for the finitely many r where (17) is not available by a law-dependent constant. In particular the sum of the above weight over all r is bounded by
\(C\sum_{v\ge0}2^{-\omega v}(1+v)\)
plus a constant, uniformly in x,R. This argument allows mass ratios to skip intervals; it does not require any lower bound on how fast they change. Integrate over the probability μ and use (16), bounded overlap and (15). This yields O(R) for the union of all dyadic band nets. The number of active bands is actually finite at each exact threshold, since uniform small-ball upper from (6) makes \(m_Q<\eta\) at all sufficiently tiny r. Even without that observation the sum is finite.

For the terminal family with arbitrary radius≥1 use a single block containing the whole compact support, m=1 and z=R, and apply (15) with r=1. Its cost is \(C R R^{-\omega}(1+\ln R)=O(R)\). The local atlas works for unbounded upper radii, so this loses no query. The upper bound of (1) follows.

We record a consequence of the same integration, used below. For the complete dyadic occupied-block inventory, all of the following sums are bounded by a law-dependent constant uniformly in R:
\[
 \begin{split}
 &\sum_{Q:\,z_Q<a} m_Q z_Q,\qquad
   \sum_{Q:\,a\le z_Q<1}m_Q,\\
 &\sum_{Q:\,z_Q\ge1}m_Q z_Q^{-\lambda}(1+\ln z_Q)^p
 \qquad(\lambda>0,\ p\ge0\text{ fixed},\ a\in(0,1)\text{ fixed}).
 \end{split}
 \tag{18}
\]
The Q sums include all bands. In the first case use (16) to compare a weight Z on \(Z\le Da\) and sum the geometric small ratios; the middle case has a fixed bounded ratio interval \([a/D,D]\); the last uses the large ratios and their summable polynomial-in-log weights just discussed. Terminal m=1 may be added as a single extra term. In particular the number of inventory blocks with z≥1 is at most CR by using \(1=Rm_Q/z_Q\).

## 7. IID all prefixes: finite scale inventory without assuming empirical doubling

We now work on the realized actual finite stock. By nonatomicity labels are distinct almost surely. Equation (6) gives a uniform polynomial upper on every support-centered small ball mass. Choose fixed A_sep so large that
\[
 \Pr(\text{some two of the N iid labels are at distance }\le N^{-A_{\rm sep}})
 \le C N^2 N^{-A_{\rm sep}\delta}
\]
is summable over N (condition on the first label in each pair). Then almost surely the stated separation lower holds eventually for every prefix. Whenever k≥2, any actual exact-k ball has radius greater than half the least pair separation. It is therefore enough to use only the deterministic dyadic bands down to
\(r_{\min}=2^{-\lceil A_{\rm sep}\log_2 N+3\rceil}\),
plus the terminal; there are O(log N) bands. The case k=1 uses the trivial net of all N labels, satisfying (2). A k-heavy finite ball reduces to a true exact-k subtrace by strictification, a tiny center perturbation avoiding finitely many distance-tie planes, and radial shrink as in 102. No original query location restriction is introduced.

For each N,k≥2 put R=N/k and η=1/R. Form deterministic support grids and blocks from Section 6 at these finitely many scales, \(\widetilde T_Q\) as the fixed rectangular statistical block of Section 5. It contains the whole support trace of any band ball that hits its assigned Q and all fine-grid cells used to cover its local atlas; its true μ-mass is at most m_Q by definition of the enclosing D_Q. These half-open grid blocks can be colored into a fixed number of classes with disjoint blocks in each class at each physical scale (take cell indices modulo a constant larger than their fixed widths). The terminal needs just one block. Use the fixed true mass ratio \(z_Q=R m_Q\), not the empirical count ratio, to separate three local regimes. We will not require the actual empirical measure to be doubling, diffuse, or Ahlfors regular.

For probability estimates at fixed N,k independently adjoin a Poisson(2N) number of iid labels from the iid law. It dominates the N-prefix with probability at least \(1-e^{-cN}\) under the standard coupling. Counts in disjoint fixed blocks then are independent Poisson variables. All random upper bounds below are monotone under adding sample labels; hence, on the dominance event, they also bound the N-prefix. The actual exact-k families themselves are still defined on that N-prefix, not on the Poisson sample.

### Low true-mass blocks

Choose a sufficiently small fixed a∈(0,1) so that \(2e^{3/2}a<1/2\). If 0<z=z_Q<a, take a local ordinary VC net on the entire actual \(\widetilde T_Q\) at threshold k when its count W≥k, otherwise none. Its cost is bounded by \(C_d X/k\), where
\[
 X=W(1+\ln_+(W/k))\,\mathbf1_{W\ge k}.
\]
For a Poisson count of mean λ≤2N m_Q=2kz and b≥k, \(P(W=b)\le(eλ/b)^b\). Thus at exponent 1/2,
\[
 \mathbb E e^{X/2}
 \le1+\sum_{b\ge k}(2e^{3/2}z\, (k/b)^{1/2})^b
 \le1+C(C_0z)^k
 \le1+C k z^2,\qquad k\ge2,\ z<a .
 \tag{19}
\]
The last inequality absorbs the fixed factor C₀² and uses \(C_0z<1/2\); k≥2 is essential and k=1 was already handled. Taking logs gives a bound \(CN m_Q z\). Blocks with true mass zero have no sample labels almost surely and are omitted. Within a disjoint color at this scale, multiply these moments, then Markov: their sum of X is at most
\[
 C\left(N\sum_{\text{group}}m_Q z_Q+\ln N\right)
 \tag{20}
\]
except with probability N^(−D_1) for any fixed desired D₁, adjusting C. The same holds for actual prefix counts on Poisson domination. The first sum in (18) bounds the integrated cost after summing scales and colors. No enumeration of possible very-low-mass overfull cells is needed.

### Intermediate blocks

If a≤z<1, again use the whole-block local net for actual count W≥k. Now for a Poisson mean ≤2k the log of the same exponential moment is at most Ck, hence at most \(C_a Nm_Q\). To check it, split integer b at Bk for a sufficiently large fixed B. For b≤Bk the exponent X/2 is at most a fixed C_B k; for b>Bk the factorial bound makes the terms decay at least geometrically in b since the power \((k/b)^{1/2}\) tends to zero. This bounds the total moment by \(e^{C_B k}+1\). Independence within colors gives a group bound analogous to (20) with \(N\sum m_Q+\ln N\). The second sum of (18) pays this part.

### Large true-mass blocks and adaptive strip subsets

If z≥1, use Section 5's mesh \(h=r z^{-1/(2(d-1))}\) on the actual family of all exact-k prefix balls in this band that hit the assigned Q in a sample label. Their entire prefix trace is in T_Q; it lies in the truth-based set cover of Section 5 even though these balls need not have small true μ-mass. In (12) the strip mass estimate was independent of the balls' own masses. The realized label union of the family, of cardinality u_Q, is consequently covered by at most C√z actual member balls each with exactly k labels, plus at most C√z fixed fine-grid cells whose **true aggregate μ-mass** is ≤\(C m_Q z^{-\kappa/(2(d-1))}\). Also the union is within \(\widetilde T_Q\). Put β'=\(\kappa/(2(d-1))\).

Define \(Z_Q\) as the maximum count in the union of any subset of these candidate fine-grid cells satisfying both size ≤C√z and true probability ≤C m_Q z^(−β'), including the empty subset. This is a maximum over a deterministic finite family given the law, N,k and Q. Every adaptive strip subset is among its candidates. The number of candidates is at most
\[
 \exp(C\sqrt z(1+\ln z))
\]
because the total possible grid cells are≤\(C z^{d/(2(d-1))}\), and the subset size is bounded by C√z; use the binomial count, or 2^q when q is smaller than that size bound. Integer ceilings do not change the bound for z≥1. Under Poisson(2N), the exponential moment of the count of any fixed allowed union is at most \(\exp(CN m_Q z^{-\beta'})\). Since the exponential of a maximum is bounded by the sum of the exponentials, it follows that
\[
 \ln\mathbb E e^{Z_Q}
 \le C[\sqrt z(1+\ln z)+N m_Q z^{-\beta'}].
 \tag{21}
\]
All counts here involve only the Poisson sample in the fixed enlarged statistical block \(\widetilde T_Q\), so independent across differently located disjoint blocks in a color.

For the actual N-prefix, let W_Q be its whole-block count, and Z_Q its corresponding admissible maximum. We have pointwise
\(u_Q\le C k\sqrt z+Z_Q\), and \(u_Q\le W_Q\).
Use a local finite VC net of threshold k on this actual union, zero if u_Q<k. Let \(K_Q=C_1 k z\) so the whole-block Poisson mean is≤K_Q/e³. The local cost is at most
\[
 \frac{C}{k}
 \big[(1+\ln z)(C k\sqrt z+Z_Q)+
                  W_Q\ln_+(W_Q/K_Q)\big] .
 \tag{22}
\]
This follows from the VC log factor using \(\ln_+(u_Q/k)\le\ln(K_Q/k)+\ln_+(u_Q/K_Q)\) and monotonicity of the last convex residual, exactly as in 102.

For large z subdivide each physical-scale/color group into integer buckets \(v=\lfloor\log_2 z\rfloor\). There are O(1+ln N) buckets since z=Rm_Q≤N. Within a group the weights \(1+\ln z\) are comparable to 1+v. Multiplying (21) over its disjoint blocks, Markov bounds their total Z_Q by
\[
 C\left[\sum_{\rm group}
       \big(\sqrt z(1+\ln z)+Nm_Q z^{-\beta'}\big)+\ln N\right]
 \tag{23}
\]
except with probability N^(−D₁). Multiplying this bound by C(1+v) controls the weighted sum of Z_Q in that group. Separately for each block's convex residual \(W_Q\ln_+(W_Q/K_Q)\) use the elementary Poisson exponential moment of 102 Section 5, reproduced briefly: for b>K_Q, the factorial bound gives
\(\Pr(W_Q=b)\le \exp[-b(\ln(b/K_Q)+2)]\),
so \(\mathbb E e^{W_Q\ln_+(W_Q/K_Q)/2}\le1+C e^{-cK_Q}\).
Independence across a group and Markov then bound the group residual sum by \(C(\#\text{blocks}+\ln N)\) with the same failure probability. These are two events; dependence between Z_Q and the residual of the same block is immaterial. Both event bounds pass to the original N-prefix by joint monotonicity under Poisson domination.

Summing the main terms of (22),(23) over all high groups uses (18). Indeed
\[
 k\sqrt z(1+\ln z)=N m_Q z^{-1/2}(1+\ln z),
\]
and
\(\sqrt z(1+\ln z)^2\le N m_Q z^{-1/2}(1+\ln z)^2\)
since k≥1, while the other terms are \(N m_Q z^{-\beta'}(1+\ln z)\). Each integrated sum is O(N) by (18). The count of z≥1 blocks is O(R) by (18) and hence contributes O(N) as well. Thus the total numerator from (22) is O(N) apart from logarithmic probability additives.

### Probability quantifiers and the final empirical upper

For a fixed N,k≥2 there are O(log N) actual physical bands in the deterministic cutoff inventory, a fixed number of disjoint block colors, two low/intermediate types, and O(log N) large-z buckets. Thus O((1+ln N)^2) groups in total, independently of the possibly very many actual occupied coarse cells. The additive log N in (20),(23) and the residual bounds, even multiplied by the largest bucket weight O(log N), sums to \(O((1+\ln N)^4)\). This is O(N), uniformly large N. Choose D₁≥8, use a union bound over all groups and all k≤N, and add their Poisson lower-tail probabilities. The total failure over each N is summable in N. Intersect with the almost-sure separation event; Borel–Cantelli then yields simultaneous valid count bounds for every sufficiently large N, all k≥2, and every local family. No event requires measurability of selecting a continuum of ball families: the probabilities were bounded on fixed block counts and deterministic admissible finite subsets of fixed cells.

On this event, combining (20), its intermediate analogue, and (22),(23) gives total local net size at most O((N+(1+\ln N)^4)/k)=O(N/k). Every actual exact-k ball is assigned to a radius band and at least one hit chart cell Q (or terminal); it is hit by the whole-block or union-local net at that Q. Every k-heavy original ball has an exact-k subtrace as established above. All selected points are actual labels. This proves the upper part of (2), without assuming any uniform empirical regularity, or a critical threshold k≥ln N. In particular the rare-overfull low true-mass blocks were explicitly charged by (19) rather than ignored.

## 8. Matching lower order without Ahlfors regularity

For large R choose η'=8/R≤1; every support center x has an ordinary radius t_x>0 with \(\mu(B(x,t_x))=\eta'\), by atomlessness, zero mass on spheres, compactness and continuity in radius. The radii have a uniform upper bound (support diameter plus a constant) and a positive minimum lower bound for this fixed R by the uniform small-ball upper from (6). The elementary 5r covering lemma selects a pairwise disjoint subfamily of these actual balls whose fivefold enlargements cover the support. One may prove this directly by repeatedly selecting a remaining ball of radius at least half the supremum remaining radius and removing intersecting ones; the positive lower radius and disjoint equal masses make the selected family finite, and every removed ball's center is within a fivefold enlargement of its selected neighbor. Denote the selected family size M. Each selected ball has mass η', so M≤1/η', and doubling bounds each fivefold enlargement mass by \(D^3\eta'\). Their cover of the support implies \(M\ge1/(D^3\eta')=cR\). They are genuine disjoint balls of mass ≥1/R, so every strong net needs ≥M points. Bounded R uses one heavy ball containing the support and a constant adjustment. This proves the lower of (1).

For iid at R=N/k use this deterministic disjoint family for each R above the fixed cutoff. Each ball has true mass 8/R and expected actual count 8k. If R≥C₀ ln N, Poissonization with mean N/2 now gives a sample contained in N prefix except with probability e^(−cN); disjoint ball counts are independent with means 4k and success probability of count≥k uniformly bounded below. Chernoff for their success indicators (at least cR independent trials) gives at least c'R successful actual balls except with probability e^(−c''R)+e^(−cN)≤N^(−6) for sufficiently large C₀. If fixed-cutoff≤R<C₀ ln N, then k=N/R≫ln N, and direct binomial Chernoff plus union over at most R/8 balls makes them all k-heavy except with probability N^(−6) for large N. Disjointness forces that many actual selected labels. Union over all integer k≤N and Borel–Cantelli gives the lower of (2) on a common probability-one event, including constant ratios via the trivial bound 1.

## 9. Provenance, scope, and link with the original geometry directions

The concepts of hyperplane-diffuse support and absolute friendliness come from the Diophantine/fractal literature, e.g. the primary paper "Badly approximable vectors and fractals defined by conformal dynamical systems" by Das, Fishman, Simmons and Urbański (primary preprint https://preprints.ihes.fr/storage/BA_C_01_0_1_.pdf, definitions/assumptions). Earlier primary work Kleinbock–Lindenstrauss–Weiss, "On fractal measures and Diophantine approximation" (https://people.brandeis.edu/~kleinboc/Pub/friendlyjournal.pdf) concerns decay and smooth pushforwards. Here we explicitly derived the convex-boundary relative porosity and semiconcave-envelope transfer instead of invoking a theorem for arbitrary smooth hypersurfaces; that distinction is essential because an entire envelope can have nondifferentiable crease sets. A focused literature search for hyperplane diffuseness / convex-boundary mass and for Ahlfors-style linear strong nets found the standard diffuse/absolutely friendly setting and general epsilon-net capacity literature (Kupavskii–Zhivotovskiy https://arxiv.org/abs/1711.10414), not an identified prior theorem with these same unrestricted strong-net conclusions. This limited search is not a guarantee of global novelty.

Ordinary metric epsilon-nets and nearest-neighbor covering nets are different objects; no theorem about them is substituted for strong range hitting nets. The sphere-envelope representatives are always actual members of the supplied query family. No query center restriction, no bit bound, no empirical diffusion assumption, no uniform data covering exponent, and no sample regularity simplification are used. The mechanism is the local porosity of convex boundaries relative to uniform hyperplane diffuseness, then semiconcavity of a shared real sphere envelope, then reverse-doubling mass summation. It explains one broad natural class of laws for which free C1-type logarithmic hardness cannot occur even on any sparse ratio sequence. Uniform diffuseness is a substantive assumption: many smooth lower-dimensional and highly concentrated hierarchical examples fail it. The unrestricted finite C1/C2/C3 originals, and fixed laws without these hypotheses, remain open.
