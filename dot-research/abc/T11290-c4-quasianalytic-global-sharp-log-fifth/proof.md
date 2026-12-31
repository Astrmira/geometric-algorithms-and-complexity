# Sharp log-fifth theorem beyond analyticity: quasianalytic regularity classes

## Result

The sharp global analytic nonellipse physical pair-palette theorem extends to a broad class of **quasianalytic** curves, not just real-analytic ones. Let Q be a local quasianalytic differentiable class with the following standard properties: local subalgebras of C-infinity functions containing analytic functions, closed under composition, differentiation, local inverse/implicit functions, and division by a coordinate when the function vanishes identically on that coordinate hyperplane; zero full Taylor jet implies identically zero germ. In particular this includes the quasianalytic Denjoy–Carleman classes with the usual logarithmic-convexity/derivative-closure/Carleman divergence assumptions specified in §1. Let Gamma be a FIXED regular positively curved compact nonelliptic oval whose local regular parametrizations are of class Q, and mu a fixed arclength-comparable iid law. Then its complete actual free-SPD strict pair palette satisfies

    E[E(P_n)] = Theta_(Gamma,mu)( n^(6/5)/(log n)^(1/5) ),

with lower whp and upper O_p. The stronger every fixed moment order also extends if the separately proved analytic all-moment addendum has been accepted, since its deterministic finite-type prerequisites are preserved below:

    E[E(P_n)^u] = Theta_(Gamma,mu,u)( n^(6/5)/(log n)^(1/5) )^u.

No uniform constants across curves or ultradifferentiable classes are claimed.

This extends the preceding Gevrey-phase discussion's initial conjecture into a theorem for these closed quasianalytic classes. The key subtlety is that at tangency the square-root height variable need NOT belong to exactly the same ultradifferentiable class. We work in its signed square-root coordinate, use coordinate division preserving Q there, and only infer ordinary C-infinity one-sided height jets and finite nonvanishing derivative orders. All physical comparison, scaled geometry, relative Taylor helper sweep, projection small-ball and stochastic cover estimates of the published sharp global theorem require exactly these finite orders and smoothness, not convergence of an analytic series in height. We verify each analytic-to-quasianalytic replacement explicitly.

This theorem addresses the nonflat side of a natural regularity-class dichotomy. The proved Gevrey G^s examples for every s>1 give arbitrary slow zero-atom decay on a nonquasianalytic side. We do not at this point assert arbitrary slow examples in every nonquasianalytic Denjoy–Carleman class or that every smooth nonquasianalytic curve must have slow decay.

## 1. Standard class definition and scope, primary attribution

The hypotheses are the quasianalytic class framework of Bierstone and Milman, *Malgrange division by quasianalytic functions*, Definition 3.1 and §3.1, arXiv:1606.07824. We use only elementary closure/identity assumptions there, not their division or singularity resolution results. Specifically we require a sheaf of local C-infinity function algebras containing local analytic functions, vector component composition, local inverse of a nonsingular class map (hence implicit functions and nonzero reciprocals), differentiation and coordinate division, quasianalytic identity. In the cited framework differentiation follows from coordinate division; we list it explicitly for clarity. Quasianalyticity means the zero full derivative germ entails local zero function. On a connected parameter interval/domain this implies identity propagation: the set of points having a zero-function neighborhood is open and closed if nonempty, because at any limit point all derivatives vanish by continuity and hence has zero neighborhood itself. Analogous for class functions on connected manifold charts with class transition maps. This elementary consequence replaces analytic continuation below.

For explicit Denjoy–Carleman examples let M=(M_k)_{k>=0} positive logarithmically convex with M_0=1, M_1>=1 (so analytic functions included). Its class Q_M consists of local functions with each compact derivative bound C A^|alpha| alpha! M_|alpha| as in the cited Definition 3.3 (using equivalent factorial convention |alpha|! only changes exponential constants in fixed dimension). Their §3.1 states the usual sufficient/standard conditions for the above class closure and quasianalyticity:

    sup_(k>=1) (M_(k+1)/M_k)^(1/k) < infinity,
    sum_(k>=0) M_k / [(k+1) M_(k+1)] = infinity.

The first provides differentiation/coordinate division; the second is Denjoy-Carleman quasianalytic criterion; composition and inverse hold in these standard classes (references in cited paper). We take these as class hypotheses, no new class regularity theorem claimed. For example the weight M_k=product_(j=1..k) log(j+e), M_0=1, meets these conditions: successive ratios increasing => log convex, ratio kth root bounded, divergence of sum 1/[(k+1) log(k+1+e)] by integral test, and weights >=1. An entirely integer-ratio example is M_k=product_(i=1..k) (1+floor(log_2(i+1))); its logarithmically increasing ratios and dyadic block lower bounds on the reciprocal Carleman sum verify the same conditions. Thus the formulation is not restricted to analytic weight M_k=1. We do not require an explicit nonanalytic parametrized oval in every such weight class for theorem.

For a class oval, each boundary point has a regular local Q parametrization; overlapping Q parametrizations have Q transition maps by choosing a nonzero coordinate derivative, local Q inverse and composition. We do NOT need the global arclength coordinate itself in Q (some classes may require further closure under antiderivatives); it is ordinary C-infinity with nonzero derivative relative to each local regular parameter. A nonzero finite jet order of a one-variable function is preserved under any smooth local nonsingular parameter change: write leading Taylor term c(t-t0)^k+o(|t-t0|^k), substitute t-t0=a(p-p0)+O((p-p0)²), a!=0. Conversely a flat jet remains flat by smooth chain rules. Therefore physical proofs using arclength can infer finite nonflatness from Q local parameter germs without assuming closure under arclength integration. This avoids a hidden regularity assumption.

Primary source for class axioms/Denjoy-Carleman examples: E. Bierstone and P. D. Milman, *Malgrange division by quasianalytic functions*, https://arxiv.org/abs/1606.07824 , Definition 3.1, Remarks 3.2, §3.1. No use of their more advanced conclusions.

## 2. Interior chord coefficient is Q in line coordinates; reflection characterization remains exact

For a fixed local oriented chord angle theta, unit e(theta), n(theta) are analytic functions hence Q. For an interior height y, each actual boundary intersection is determined in local regular Q curve parameter t by

    n(theta).gamma(t)=y.

At a transverse intersection (every interior chord endpoint of strictly positively curved oval) its t derivative nonzero, so local parameter t(theta,y) belongs to Q by Q implicit/inverse closure. Its x-coordinate e(theta).gamma(t(theta,y)) likewise Q jointly. Thus the chord midpoint sum X_-(theta,y)+X_+(theta,y) and its derivative s(theta,y) are Q locally on all interior heights. Restricted to a fixed theta, s as function of y belongs to Q on the entire connected open support-height range, since locally Q and branches unique. Therefore if s is constant on any interval, Q identity propagation (§1) makes it constant throughout that interior range. The previous affine reflection characterization then holds unchanged: constant s means xsum affine in y, so affine map (x,y)->(a y+b-x,y) preserves every body chord and thus body, with negative eigendirection e; converse same. No analyticity of power series needed, only Q identity propagation.

There are finitely many such reflection directions for any nonelliptic positive-curvature body, by the earlier centroid/covariance normalization to orthogonal symmetries: infinitely many reflections yield infinite closed rotation subgroup and normalized disk, contradiction. This is regularity-independent. Thus if theta is not reflection direction, s(theta,.) is nonconstant Q function of interior height. At any interior y there is finite j>=1 with partial_y^j s(theta,y)!=0: otherwise s-s(y0) has zero full jet, hence locally zero by Q and would make theta reflection. Continuity of that derivative supplies fixed local projective small-ball and helper finite-type fields just as in analytic fixed-separated upper.

For completeness the physical chord coefficient L(p,q) away diagonal is also Q in local regular parameters of p and q: unit chord normalization by positive square root, endpoint tangents normalized after differentiation, ratios with nonzero transverse denominators and algebraic operations. All operations in Q by closure. Its projective determinant D in such local parameters formed by Q derivatives is Q; D vanishing is independent of which regular parametrization used since derivatives multiply by nonzero speed factors. If D vanished on an open pair patch, its local identically-zero neighborhoods propagate across connected ordered off-diagonal pair manifold using Q identity (at boundary use chart with D smooth and local zero-neighborhood points approaching, all derivatives zero at boundary, Q identity). Then D identically zero, forcing ellipse by the C³ nonellipse rank lemma. We may use this argument to obtain a generic subpatch for local lower if needed, though the global lower already holds for every C³ nonellipse without any Q continuation. Thus no hidden use of global analytic determinant in the upper.

## 3. Tangency coordinates in Q, and ordinary smooth height even if Q loses under square roots

At a local tangency point parameter t, the tangent angle theta(t) (choose local branch) is Q from curve derivatives, velocity normalization and local analytic angle function; derivative nonzero by positive curvature and regularity, so inverse t(theta) Q. Its tangency point T(theta) Q. Relative to T in chord frame, the boundary local graph Y=f(theta,X) belongs to Q jointly via Q implicit/inverse for X coordinate, with f(theta,0)=f_X(theta,0)=0 and positive second derivative. Divide by coordinate X twice in Q (first quotient at X=0 is f_X=0) to obtain f(theta,X)=X² a(theta,X) with a∈Q positive near zero. Its positive square root in Q by local analytic composition. The map r=X sqrt(a(theta,X)) has nonzero X derivative at 0, so the joint inverse X=chi(theta,r) belongs to Q. This is the same analytic tangency atlas construction but now Q, with ordinary C-infinity regularity.

The two chord endpoints at height w=r² for r>0 have X coordinates chi(theta,±r). Define even Q function

    U(theta,r)=chi(theta,r)+chi(theta,-r).

Its partial_r derivative odd, vanishes on hyperplane r=0; divide by coordinate r in Q to define the even Q function

    S(theta,r) = (1/(2r)) partial_r U(theta,r),

with smooth Q extension at zero. At r>0 this is exactly the physical s(theta,w) derivative of midpoint sum in height w=r², since moving support translation independent of w. Thus in signed root coordinates s pulled back is even Q through tangency, not merely C-infinity by cancellation.

We now carefully obtain all needed **ordinary smooth one-sided** height derivatives without assuming that composing an even ultradifferentiable class function with sqrt keeps the SAME class. For any even smooth function in r, operator D_r=(1/(2r)) partial_r sends it to another even smooth function, by odd numerator division; in our Q setting this is in Q as well by coordinate closure. Therefore D_r^m S(theta,r) and their mixed theta derivatives are smooth jointly through zero for every fixed m (also Q). Define for w>=0

    s(theta,w)=S(theta,sqrt w).

For w>0 its m-th w derivative is D_r^m S(theta,sqrt w) by chain. These and all finite mixed theta derivatives extend continuously to w=0 with values D_r^m S(theta,0). Successive one-sided differentiation at zero is justified by mean value theorem or fundamental theorem on [0,w] and continuity of those derivative limits; theta differentiation there directly on smooth theta slices, so all mixed derivatives match. Inductively s is C-infinity up to w=0 (one-sided height neighborhood), with finite derivatives uniformly bounded on compact theta,w regions. We need no extension to negative w and no assertion s itself belongs to Q as function of w. All subsequent Taylor comparisons use intervals w>=0 and ordinary bounded derivatives; implicit angular roots at w>0, with uniform limits/margins from one-sided derivatives.

If all positive w derivatives of s(theta,w) at w=0 were zero for a fixed theta, then smooth one-sided Taylor implies s(theta,w)-s(theta,0)=O(w^b) for every b. Substituting w=r² and using evenness, S(theta,r)-S(theta,0)=O(|r|^{2b}) for every b. Since this is a smooth function of signed r, all derivatives at r=0 zero (otherwise finite Taylor leading term contradicts arbitrarily high bound). But S(theta,r) restricted to fixed theta is Q, hence quasianalytic zero germ implies locally constant. Then s(theta,w) constant for small positive w, and the interior Q-height identity propagation of §2 makes theta a global reflection direction. Consequently at EVERY nonreflection tangent direction some finite j>=1 has positive-height derivative at zero nonzero, exactly the finite-order property needed in the short-chord scaled root proof. This resolves the potential loss of Q class under square-root height composition rather than sweeping it aside.

The pair-coordinate atlas (theta,r)-> actual two endpoint local arclength parameters is now ordinary smooth (or Q in original regular curve parameters); at r=0 its Jacobian is the same nonzero one of previous analytic proof using opposite endpoint derivatives and tangent-angle inverse. Smooth arclength reparam multiplies by positive speed, harmless. Compact angle charts give uniform inverse/derivative bounds for small r. Hence physical chord L matrix as function of actual pair p,q extends smoothly across diagonal via this even S and signed r atlas (swapping orientation changes e,n signs jointly, L unchanged). All fixed needed p,q derivatives bounded on compact pair domain. For short chord ordered positive branch r>0, chord length and arclength separation comparable r, w_q=O(r), and (theta,w) pair Jacobian factor comparable 1/r, unchanged. The base exact physical comparator itself only required C² positive curvature, so outer-point and one-sided sufficiency carries over verbatim; no Q regularity in that step.

## 4. Finite angular factor at reflection direction in Q, both separated and near tangency

At a reflection angle theta0 and fixed separated interior height y0, fix y_*=y0 and consider local joint Q function

    J(theta,y)=s(theta,y)-s(theta,y_*).

It vanishes identically on hyperplane theta=theta0 near y0 by reflection. There is a finite least integer k>=1 such that partial_theta^k J(theta0,.) is not the zero **germ** in y at y0. Indeed if every such derivative restriction zero as germ (neighborhood may initially depend on k), then every mixed theta/y derivative at (theta0,y0) zero. Joint quasianalyticity of J would imply zero germ in both variables. Then for a whole open angular interval s(theta,.) locally constant in height, hence every angle there reflection by §2, contradicting finiteness/nonellipse. For all j<k restrictions vanish on a common sufficiently small y interval since finite j, so repeated division by coordinate theta-theta0 in Q gives

    J(theta,y)=(theta-theta0)^k H(theta,y)

with H∈Q locally; quotient's value at theta0 is (1/k!) partial_theta^k J, nonzero germ in y. Also H(theta0,y_*)=0 since J(theta,y_*) identically zero and smooth extension. Thus H(theta0,.) nonconstant Q germ. At y=y0 some finite positive derivative order j nonzero by quasianalyticity, so shrink neighborhood to uniform derivative lower and finite upper bounds. This reproduces exact factor and nonflat height in separated reflection proof. In the analytic proof this step used minimal convergent Taylor coefficient; coordinate division plus joint quasianalyticity replaces it exactly.

At reflection tangent angle theta0 use SIGNED r coordinate and even Q function S from §3. Consider

    J_root(theta,r)=S(theta,r)-S(theta,0) ∈ Q.

It vanishes identically for theta=theta0. Same least finite k logic with mixed theta/r jets at (theta0,0) yields Q factorization

    J_root(theta,r)=(theta-theta0)^k H_root(theta,r),

since if all theta derivative germs in r vanished, joint quasianalyticity yields locally zero J_root, continuum reflection directions by positive heights and §2, contradiction. H_root belongs to Q after repeated coordinate division; its restriction at theta0 nonzero germ, even in r (J_root even and quotient at theta≠theta0, then continuity), H_root(theta,0)=0. Thus define H(theta,w)=H_root(theta,sqrt w) on w>=0. It is ordinary C-infinity up to boundary by even Q iterative D_r division argument of §3, all finite derivatives jointly continuous. At theta0 if all positive w derivatives at zero vanished, H_root(theta0,r) would be flat zero as before; Q quasianalyticity contradicts its nonzero germ. Thus some finite j>=1 with partial_w^j H(theta0,0)!=0. We obtain exact one-sided smooth factor

    s(theta,w)=b(theta)+(theta-theta0)^k H(theta,w),
    b(theta)=s(theta,0),

and j-th height derivative lower uniformly on a small angular × w>=0 neighborhood. Nothing demands H itself class Q in w; indeed loss might be unavoidable, but proof only uses smooth derivative bounds. Compact finite angular/tangent atlas and finite reflection directions give a finite collection of such charts plus nonreflection charts (k=0,H=s), common fixed height ceiling and positive derivative orders as in the analytic global theorem. Choosing small uniform chord-scale ceiling, all root geometry and dyadic patches fit these fixed charts.

This is the central regularity extension: existence of finite height nonflat orders and finite angular factor k follows from quasianalyticity in the original/signed-root class coordinates even if positive height coordinate loses class. It is not an appeal to a generic o-minimal/semianalytic power inequality without tracking derivative orders.
