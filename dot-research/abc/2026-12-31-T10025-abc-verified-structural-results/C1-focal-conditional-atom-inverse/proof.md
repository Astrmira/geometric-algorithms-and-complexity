# C1: Conditional atoms of focal-sphere parameters are not a source of the full ball-net logarithm

This is a genuine extension of the smooth inverse 115 on **non-open curvature ridges**. It replaces the open channel hypothesis by a measure-theoretic criterion. In particular it allows positive area on a nowhere dense ridge not locally equal to a channel on the original surface. All surrogate channels below contain the retained physical points exactly; this is not a Taylor approximation of their ball signs.

## 1. Statement

Let S be a smooth embedded surface in R³ (C∞ is sufficient), and μ any fixed compactly supported probability absolutely continuous relative to surface area. Use true open or closed Euclidean balls and the strong nets of the original actual support/labels. Write h(μ)=limsup_{R→∞} τ^μ(R)/(R ln(2+R)); for iid labels P_N use
\[
 h_{iid}(\mu)=\lim_{D\to\infty}\limsup_{N\to\infty}\max_{k:N/k\ge D}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}.
\]
The latter is almost sure. Repeat labels, if any, are interpreted as distinct selectable labels in the finite net.

Partition into countably many sufficiently small oriented compact interior charts (disjointly assign overlapping parts of the law). For the nonumbilic portions take smooth curvature-line coordinates (x,y), normal n, principal curvatures K=L_x and L=L_y, distinct. In testing direction x, let
\[
 \Phi_x=(K,U,V)=(K,KX+n,K|X|^2+2n\cdot X).
\]
Restrict to the zero set E_x of the directional self-derivative ∂_x K=0; the locally identically-zero case is included. Since the transverse derivative of Φ_x is nonzero at every nonumbilic point, choose one linear scalar component s of Φ_x with ∂_y s bounded away from zero on this small chart. The coordinates (x,s) are smooth, and may be cut to countably interior rectangles. Regarding the restriction of the law to E_x in this chart, write its density f_x(x,s) in those coordinates (zero outside the assigned domain). In each fixed s row form the pushforward by x↦Φ_x(x,s) of f_x(x,s)dx. Say a point in E_x is **conditionally focal-atomic** if its value Φ_x(x,s) has positive mass in this row. Normalizing the finite nonzero row measure changes no atoms; rows of zero mass carry no law. The test in direction y is made independently, choosing its own transversal scalar and coordinate.

On the umbilic portions let K=L=λ and define the same homogeneous Φ with λ. A point is focal-atomic on this portion if its Φ is an atom of the pushforward of the umbilic chart restriction.

Define bad mass p as the μ-mass of:
- nonumbilic points at which at least one principal self-derivative is zero and that direction fails the conditional focal-atomic test;
- umbilic points failing the focal-atomic test just defined.

Then
\[
                       h(\mu)\le p,\qquad h_{iid}(\mu)\le p\quad\text{a.s.}                 \tag{1}
\]
The sharp coefficient one in (1) uses the previously established universal true 3D ball upper profile in main paper/geometric-transversals/chapters/09-switch.tex, theorem label thm:profile at b=1. With just the ordinary fixed VC bound the conclusion is h,h_iid≤C p instead. In particular if p=0 the vanishing full-log conclusion holds independently of the sharp universal constant.

The atom test admits an intrinsic interpretation: on each nonumbilic zero direction, its atomic part, up to law-null sets, is exactly the part carried by countably many regular smooth channel surface patches whose characteristic sphere curvature/direction equal that principal curvature/direction at the retained points. Thus the zero-versus-nonzero obstruction is not an arbitrary choice of coordinate s. Section 4 establishes this identification. No claim is made that the remaining non-atomic mass actually causes hardness.

## 2. Countable smooth sections carry all conditional atoms

We first record an elementary Fubini fact. Let f(x,s)≥0 be an integrable Borel density on a bounded rectangle, and G(x,s) a smooth map into a finite-dimensional Euclidean space. Restrict if necessary to an arbitrary Borel subset by setting f=0 off it. For each fixed s, call g an atom if
\[
                 \int 1_{\{G(x,s)=g\}} f(x,s)\,dx>0.                  \tag{2}
\]
The mass function of (s,g) is Borel by integrating the jointly Borel indicator; hence the set of points whose values are atoms is Borel. Each finite row measure has only countably many atoms. A positive atom has a preimage of positive Lebesgue x length.

Choose an iid infinite sequence x_j uniformly on the x interval. For each fixed s, with probability one every atomic preimage intersects the countable set {x_j}: a given positive-length preimage is missed forever with probability zero, and there are only countably many atoms in that row. Equivalently for every fixed (x,s) satisfying (2) the value matches some G(x_j,s) almost surely. Fubini for the joint law f(x,s)dxds gives **one deterministic countable sequence** x_j such that almost every point of the conditional atomic part belongs to
\[
                       A_j=\{(x,s):G(x,s)=G(x_j,s)\}.
\]
No enumeration of parameter-dependent atoms is necessary; the sections may be chosen from the whole chart, not necessarily from the original zero locus. If the coordinate domain is not rectangular, first disjointly assign it to countably interior rectangles and apply the statement with the restricted density there. Restriction neither manufactures nonzero atoms from row-null fibers nor removes a positive atom from any positive-mass part of its fiber, up to law-null points, by Fubini and the countability of the atoms.

For a fixed j, for almost every point of A_j relative to Lebesgue measure (therefore also to f dxds), the two s derivatives of G(x,s) and G(x_j,s) agree in addition to the values. Indeed for almost every fixed x, almost every s of the equality set is a density point of that one-dimensional set. The difference of the smooth vector functions of s vanishes on it. If its first nonzero Taylor coefficient at such a density point had any finite order, its zero set nearby would have density zero (Taylor's formula in one variable). In particular the first and second derivatives agree. The density in this argument can be taken on A_j itself, so even a merely measurable law restriction is harmless.

## 3. Exact envelope of a selected smooth curvature-sphere section

Work in the direction x above. We use unnormalized homogeneous power coefficients, including K=0 without division by curvature. At every original point,
\[
 |U|^2-KV=1,\quad
 K|X|^2-2U\cdot X+V=0,\quad
 2(KX-U)=-2n.                                                        \tag{3}
\]
In the original curvature-line coordinates, the Weingarten equations give
\[
 \partial_y U=K_y^{der}X+(K-L)X_y.
\]
If the derivative of the first parameter K is zero, the second term still does not vanish, as K≠L. Thus ∂_yΦ_x never vanishes and the choice of scalar s is possible locally. In the new (x,s) coordinates, at fixed x one has X_s=y_s X_y, a nonzero vector in the transverse principal direction. The same identities now read
\[
 U_s=K_sX+(K-L)X_s,\qquad
 \frac{d}{ds}n=-L X_s.                                               \tag{4}
\]
The new parametrization does not need to be curvature-line in x; only the s derivative at fixed x is used.

Apply section 2 to G=Φ_x and the area law on E_x. For each fixed selected x_j, put φ(s)=(a(s),u(s),v(s))=Φ_x(x_j,s), a genuinely smooth coefficient curve, satisfying |u|²−av=1 for all s by (3). Define in ambient R³
\[
                 S(s,Z)=a(s)|Z|^2-2u(s)\cdot Z+v(s).
\]
At a retained equality point (x,s) where φ,φ',φ'' match the original Φ_x and its derivatives, its actual Z=X(x,s) satisfies
\[
 \begin{aligned}
 S&=0, & \nabla_Z S&=-2n,\
 S_s&=0, & \nabla_Z S_s&=2(L-K)X_s,\
 S_{ss}&=-2(L-K)|X_s|^2\ne0 .                                        \tag{5}
 \end{aligned}
\]
Proof: the first line is (3). Differentiate the original identity in s; its ambient gradient is normal and the original X_s tangential, so the parameter derivative is zero. Its ambient gradient is 2(K_s X−U_s)=2(L−K)X_s by (4). Differentiate the original parameter-derivative identity once again to obtain the last line. Matching the two s jets transfers these exact equalities to φ.

Since S_ss≠0, the implicit function theorem solves S_s=0 locally for a smooth s=s(Z). The equation S(s(Z),Z)=0 has gradient ∇_Z S≠0, so defines a smooth regular surface M containing the actual retained point. All nearby retained equality-jet points of the same section lying in this IFT neighborhood, with s in its chosen uniqueness interval, belong to M exactly. The implicit transverse variable has
\[
                  d s(X_s)=-\nabla_Z S_s\cdot X_s/S_{ss}=1
\]
at the retained point, hence gives a regular transverse coordinate on M locally.

On M, the vector n_M=u(s)−a(s)Z has norm one by |u|²−av=1 and S=0; it is the smooth chosen unit normal. Along a regular leaf s constant, d n_M=-a dZ. This leaf is therefore a principal curvature line of constant curvature a(s). The two equations S=S_s=0 at fixed s are genuine quadratics with scalar leading coefficients, and their independent ambient gradients at the retained point show that the local regular leaf is a real circle or a line. More explicitly, if both leading coefficients vanish, the equations are independent planes. Otherwise eliminate the quadratic term, intersect the resulting plane with the remaining genuine sphere; their independent gradients force positive circle radius. This covers K=0 and K'=0 or nonzero without taking any limit.

At the retained point the model normal is the original normal. Its tangent plane is the original tangent plane; along the original X_x principal direction one has d s(X_x)=0 from (5) and the orthogonality of the original directions. Thus the first model principal curvature/direction is exactly K and that original direction. For the original X_s direction d s(X_s)=1 and (4) give
\[
                    d n_M(X_s)=u'-a'Z-aX_s=-L X_s.
\]
The second principal curvature/direction also agrees exactly. Nonumbilicity persists in a neighborhood. In particular M has a local smooth curvature-line chart with one **exact channel direction**, its self-derivative identically zero on this model chart, regardless of whether the original surface had a neighborhood of that identity.

For each j use countably many local IFT branch neighborhoods in the (s,Z) solution incidence, and corresponding compact interior curvature-line charts of M. Such countable subcovers exist by second countability. To be precise one first chooses an s-interval and ambient ball where the unique implicit solution is defined, next a smaller open neighborhood of the retained point in the actual parameter domain, and then model coordinate rectangles compactly contained in that solution branch. The true retained points assigned here lie on that very model branch by uniqueness in the chosen s-interval. Repeating for the countably many j covers the entire conditional atomic part up to μ-null sets. A law restriction concentrated on physical points of a smooth model chart is area absolutely continuous there: both area measures are restrictions of the same ambient two-dimensional Hausdorff measure, and a model chart has regular Jacobian. The model has not replaced any point or any query by nearby ones.

## 4. Intrinsic carrier interpretation and the umbilic part

Conversely suppose a law restriction on E_x is carried by countably many smooth regular channel patches with their channel principal curvature/direction matching this original direction at its retained points (orient normals consistently locally). On a single such patch its homogeneous curvature-sphere map is a smooth curve along the transverse coordinate and constant on leaves, by differentiating Φ in the channel direction: ∂_leaf Φ=(∂_leaf K)(1,X,|X|²)=0. At almost every retained point the derivative of its selected scalar s transversely is nonzero. One way to see the matching derivative is to use density points of the overlap on the original chart. Locally each surface is a regular graph over their common tangent plane. Their graph functions agree on the overlap; at almost every overlap point all finite jets agree by the polynomial density/Taylor argument (115 section 2). This includes the derivative of the principal curvature-sphere map as the curvatures are distinct. Thus the scalar with nonzero original transverse derivative has nonzero model transverse derivative. Alternatively it follows from an explicit matching envelope chart as in (5). Cutting countably to such neighborhoods, the model curvature-sphere curve is a graph of a smooth function of s. Consequently for a.e. s the retained row distribution is supported on countably many values of Φ_x. Any finite measure concentrated on a countable set is atomic, modulo zero-mass values. Fubini gives the conditional atomic criterion for the whole restriction.

Together with section 3, this proves the stated countable-channel interpretation of the directional atomic part (up to null sets, locally). In particular it is invariant under changing the admissible transverse scalar and subdividing charts, in the sense of which law mass admits such a countable carrier decomposition. Where the original ∂_xK is identically zero on a neighborhood the original patch itself is included.

For an umbilic chart no envelope is needed. Every atom Φ=(a,u,v) of its pushforward has its whole retained fiber on the exact sphere/plane a|Z|²−2u·Z+v=0 with |u|²−av=1. If a≠0 it is a genuine sphere of radius 1/|a|; if a=0 it is a plane with unit u. Each (normalized) restriction has linear ordinary-ball strong nets, and the same for arbitrary iid finite stocks on that sphere/plane (actual disks or spherical caps, the standard linear halfspace net in three dimensions). Countably many atoms can be handled by the finite-high-mass mixture argument below.

## 5. Directional channel models suffice for the physical rectangle transfer

We must not assume both directions on a given model are good. Instead the following finite-model consequence of packets 113,114 and 73 allows two different exact local surfaces carrying the same law restriction.

Let μ_0 be an area-density probability carried on a physical set E contained in two fixed compact interior nonumbilic curvature-line charts M_1,M_2. Assume at every retained point their tangent planes, unit normals and both principal curvatures/directions coincide, designating the two different horizontal directions. It is enough for this to hold almost everywhere under μ_0, in which case remove the null set first (the support for measure nets can be enlarged by closure, but all actual purchases may be taken on the retained full-measure set as in 73). For each i independently, require just its chosen **horizontal** principal direction either to have self-derivative bounded away from zero on its chart, or to be an exact channel direction there. There is no hypothesis on the other principal self-derivative of that model.

We claim h(μ_0)=h_iid(μ_0)=0 for unrestricted true balls. Here are the specific modifications to the already proved transfer. Apply the density truncation and rectangular differentiation core in each model (the two coordinate representations of μ_0 are both area AC). Choose good cores G_i with mass≥1−ε each and intersect physically. Refine each chart into its fixed finite macro rectangles after the geometric constants, before proxy accuracy, exactly as in 113 section 6 and 73 section 3. Buy each model's isotropic inward grid anchors of side e_i R^(-1/2), including the sample anchor exceptions of 113. Both are actual support/sample labels and each costs O(R). Also buy the generic ball nets for the union of the bad-core labels and the two rectangle-occupancy exception sets from 73, at constant fractions of k (respectively thresholds of mass 1/R in the deterministic version). Initial ε can be made arbitrary. The former cost O(ε R ln(2+R)), the latter o(R); for iid the all-prefix probability-one events from the two models have a probability-one intersection.

A good hit of a ball missed by the anchors is near-stationary in each model and has no negative pure Hessian entry of fixed absolute size, by the ridge-independent physical inward anchor. Use the common normalized power F=a|Z|²−2b·Z+d. Near stationarity at such a point, with t=(b−aZ)·n, its pure Hessian entries in either chart are 2G_j(a−tK_j) plus uniformly bounded linear terms in the small tangential gradient. The curvatures/directions and normal agree at E; the positive metric entries G_j may differ by uniformly bounded positive factors. Compactness and nonumbilicity give a fixed c>0 such that at least one |a−tK_j|≥c at all sufficiently near-stationary retained points: at exact stationarity both zero would imply t=a=b=0, contradicting normalization a²+|b|²=1. The negative anchors exclude the large negative alternative. Thus at least one principal direction has strictly positive transverse Hessian bounded below by a fixed constant. Use the model whose designated horizontal direction is the *other* direction. On its sufficiently small macro rectangle the transverse Hessian remains positive. Its horizontal direction is either ridge-free (use 113's positive-transverse finite-type and clipped-valley sections 2–5) or channel (use 114's sections 2–5). Those proofs of actual inner/outer rectangle proxies use only the indicated horizontal condition and positive transverse Hessian, **not** any assumption on the transverse self-derivative. The active model/macro may vary with the query and the hit.

Accordingly all still-unhit common-good hits belong to actual true-ball pieces in the union of the two finite collections of active macros, with finite true inner rectangles and outer error rectangles as in 73. Each model's piece area ratio and count are uniform, independently of its density-dependent macro refinement; its finite cover has bounded multiplicity. Within each model sum areas only for pieces containing one of its good points, using its own coordinate density differentiation, giving bound C_i μ_0(B) as in (5) of 73. Since the two representations refer to the same physical law, this is at most a fixed total constant times μ_0(B); overlap causes no problem for an upper count. For iid apply each model's rectangle occupancy bound to its outer rectangles that contain an omitted nonexceptional good label in that chart. The total omitted count is at most Cζ N μ_0(B)+J C_b ln ln(4+N), with ζ as small as needed and J fixed after selecting macro cover and ζ. The only relative count-to-mass inequality required is for the **original actual ball class**, as in (3) of 73. For k≥κ ln N, first choose ζ to make the area term a small constant fraction of n_B, then the fixed J term is o(k). For measure use each model's rectangular differentiation error bound directly. Constant-fraction bad-mass/exception purchases can be arranged by using thresholds k/8 (round up) for the bad union and exception union, and for measure 1/(8R); for large k all these losses total less than half of the heavy mass. Anchors are directly purchased. Any remaining missed heavy ball must have a fixed positive fraction of its original mass/labels in one of the fixed finite number of inner rectangles across both models. Buy the usual planar rectangle strong nets separately in the two coordinates at the corresponding constant fraction threshold; their combined cost O_{ε,κ}(R[1+ln ln(4+R)]) by the planar rectangle theorem used in 73. All purchases are original physical points/labels and all inner rectangles really lie in B on their model, hence a hit is a hit on the original law.

This proves the iid bound O_{ε,κ}(R[1+ln ln(4+R)])+Cε Rln(2+R)+o(R), uniformly eventually all prefixes for k≥κ ln N. Smaller k use τ_k≤N and k/ln(2+R)≤κ+o(1); then send countable ε,κ↓0 in the directed limit. For measure the same finite-model proof costs a sublog rectangle term plus O(ε Rln(2+R)); send ε↓0. This is precisely a finite-two-model version of 73, with the needed quantitative outer rectangles, not an assertion that two arbitrary model-dependent proxies cover the original ball by area alone.

## 6. Assemble the sharp mass bound

At every nonumbilic point outside the bad mass, each direction either has nonzero self-derivative on a local compact original patch (chosen bounded away from zero), or lies in the atomic part and is carried by one of the exact channel model patches from section 3. In the first case use the original patch as that direction's model. In the second use its assigned channel patch. All models for retained points match tangent planes, normals, both principal eigenvalues and the corresponding directions at those points, by (5) and its consequences. Partition the good law into countably many measurable restrictions according to the two chosen model charts (use countable covers and disjoint assignment). Each restriction is area AC on both and section 5 applies (the two charts may be the very same original/model surface). With the linear umbilic atomic patches of section 4, this describes the whole good law.

For a countable mixture of fixed zero-coefficient restrictions, take a finite subcollection carrying all but ε mass, split a constant fraction of the target threshold among its finitely many components, and hit the ε tail by the generic ball net at the remaining constant fraction threshold. This yields h=h_iid=0 for the good conditional law, on sending ε→0; iid subsequences of each component are iid under their normalized conditional laws, proportions converge by SLLN, and their eventual all-prefix/all-threshold events hold simultaneously for the countably many components. Threshold rounding as in 115 preserves a missed heavy count (if all component counts are below their ceiling thresholds the sum is smaller than k). Very small thresholds are covered by the same trivial directed estimate, not a uniform assertion at fixed k/R.

Finally for fixed 0<δ<1, buy for the good law at absolute threshold δ/R and the bad law at (1−δ)/R. The good conditional contribution is o(Rln R); the sharp universal upper gives bad contribution at most (1+o(1))pR ln(2+pR/(1−δ))/(1−δ). If either component is absent discard it. The iid version buys at absolute ceiling thresholds ceil(δ k),ceil((1−δ)k); SLLN counts imply respective ratios (good ratio comparable to R when mass>0, bad ratio≤(p+o(1))R/(1−δ)), and a heavy trace must meet at least one threshold since ceil(δk)+ceil((1−δ)k)−2≤k−1. Bounded local ratios have bounded cost. Divide by Rln(2+R), take the directed limit and δ↓0 to get (1).

The theorem removes the conditional atomic part of flat non-open ridge distributions from the old upper budget of 115. It does not treat every smooth surface or every smooth area law. In particular a conditional **non-atomic** focal scatter may have zero-dimensional image for each fixed transverse coordinate, as proved in 115, yet no countable set of smooth channel carriers. Its effect remains open. Non-atomicity is necessary in the remaining candidate mass, not asserted sufficient.

## 7. Strictness and example mechanisms

Take a fat nowhere dense compact Cantor set A inside a small angular interval, and a positive smooth radial function r(θ)=1+f(θ) with f flat and zero on A but smooth nonzero bumps on every complementary interval. Such f exists by making the bump coefficients sufficiently small compared with every power of gap lengths (standard derivative estimates on a scaled bump); f can be made arbitrarily C^l-close to zero for each fixed l. Choose a bump in each gap varying the planar cross-section curvature, e.g. a small positive bump with an appropriately nonzero second derivative in its interior, so that cross-section curvature is not identically the circle curvature on any entire gap. Indeed a regular plane constant-curvature arc meeting the unit circle with the same tangent and curvature at a gap endpoint would be that same circle. The smooth surface X(θ,z)=(r(θ)cosθ,r(θ)sinθ,z) is nonumbilic on a compact such chart when the perturbation is sufficiently C²-small. On A×J the two principal fields/curvatures match the ordinary circular cylinder exactly, so the angular self-curvature derivative is zero there but is not identically zero in any neighborhood of an A point. The original smooth inverse 115 need assign this whole law to its unresolved singular zero locus. Yet an arbitrary area-density law concentrated on A×J satisfies our conditional atom test: the angular curvature-sphere parameters equal those of the circular cylinder for each height z; choose the scalar s as the axial component of U (nonzero constant multiple of z). The axial direction is an exact straight-line channel. The good law is already physically on a true cylinder, so no hard behavior is expected; here it demonstrates strictly different mass accounting on a genuine non-open ridge.

Conversely the earlier lacunary radial fat-Cantor example (packet 77) can have genuinely non-atomic angular curvature-sphere scatter conditioned on a transverse scalar (the radial parameter distinguishes the Cantor values) yet its h,h_iid vanish via its independently proved cylinder comparison. Thus neither conditional non-atomicity nor infinite-order flatness alone is a characterization of positive hardness. This remains compatible with the separate bold two-soft-direction and scenery conjectures. No finite-stock/uniform-over-laws or free C1/C2 critical claim follows from (1).

## 8. Independent controls

The native arithmetic replay checks section 3 on genuine rational ordinary circular cone, torus and cylinder envelopes, plus a family whose characteristic circle has exactly zero principal curvature at a sphere-to-plane parameter transition. It verifies the two actual equations, homogeneous unit normal, gradient identities and nonzero second parameter derivative, as well as matched shape eigen-directions and normalized true physical power Hessian at stationary centers. These are exact local checks of the envelope construction, not numerical evidence for the Fubini or net asymptotics.
