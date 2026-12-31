# C1: Smooth finite-type focal contacts suffice for a vanishing full-log coefficient; an infinite-order focal mass inverse

This is a nonanalytic extension of the curvature-line result. It uses actual spherical power, its differential identity in curvature-line coordinates, a real finite-contact assumption (not o-minimality or analytic Noetherianity), and the proxy-independent local rectangle-occupancy theorem. The finite-contact assumption is explicit; we do not claim that arbitrary \(C^2\) or \(C^\infty\) surfaces satisfy it.

## 1. Setting and results

Let \(X:D\to\mathbb R^3\) be a fixed regular embedded compact nondegenerate rectangular chart in curvature-line coordinates, extending to a \(C^{m+2}\) chart on a neighborhood, where \(m\ge2\) is a fixed integer. Assume the two principal curvatures are distinct throughout \(D\). In the theorem, arbitrary fixed \(\mu=X_*(f\,dx\,dy)\), \(f\) nonnegative integrable of mass one, is allowed: no boundedness, positivity or geometric regularity of density/support is required. Chart regularity makes this ordinary area absolute continuity.

For actual ordinary ball powers use the familiar normalization
\[
 F=a|X|^2-2b\cdot X+d,\quad
 a=(1+|c|^2)^{-1/2},\quad b=ac,\quad d=a(|c|^2-r^2).
\]
We include normalized halfspace limits \(a=0,\ |b|=1\) when defining the following contact condition; the actual queried ranges remain balls, unrestricted in center or radius.

**Finite positive-focal contact condition.** For every normalized parameter with \(a\ge0,a^2+|b|^2=1\), every \(p=(x_0,y_0)\in D\) where \(F(p)=0,\nabla F(p)=0\), and either curvature coordinate direction with \(F_{yy}(p)>0\) (interchange axes if necessary), let \(m(x)\) be the local stationary vertical branch \(F_y(x,m(x))=0\), \(m(x_0)=y_0\), given by the ordinary differentiable implicit function theorem. Put \(g(x)=F(x,m(x))\). Require that at least one of \(g^{(j)}(x_0),\ 2\le j\le m\), is nonzero. There is no small uniform positive lower bound prescribed in the assumption. If the Hessian in the other direction is nonzero, this is already true with \(j=2\) because at an exact stationary contact the mixed Hessian is zero. Thus the condition specifically restricts finite order at true positive-transverse **focal** contacts.

**Theorem.** Under this finite-type condition, measure strong-net size is \(o(R\ln(2+R))\), and for iid actual label stocks \(P_N\),
\[
 \lim_{L\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\ N/k\ge L} \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0
 \quad\text{almost surely}. \tag{1}
\]
The proof gives, for fixed \(\epsilon,\kappa>0\), all eventual prefixes with \(k\ge\kappa\ln N\) an upper bound \(O_{\epsilon,\kappa,\mu,X}(R[1+\ln\ln(4+R)])+C\epsilon R\ln(2+R)\), using the generic local occupancy transfer. This does not require the geometric proxy families to be definable. In particular the surface can be genuinely nonanalytic.

**Infinite-order focal mass inverse (smooth case).** On a fixed \(C^\infty\) embedded regular nonumbilic surface, let \(Z_{\rm flat}\) be the set of points having at least one normalized exact stationary spherical/halfspace contact above with a positive transverse Hessian and all derivatives of the corresponding stationary envelope equal to zero at the point. This property is invariant under the choice of regular curvature-line coordinates (each coordinate changes by a reparameterization and possible interchange; the stationary branch relative to one curvature foliation and infinite-order vanishing of the envelope are unchanged). For any fixed area-AC law on such a surface (compact or countable patch exhaustion),
\[
 \lim_{L\to\infty}\limsup_N\max_{R=N/k\ge L}
       \frac{\tau_k(P_N)}{R\ln(2+R)}
 \le C\mu(Z_{\rm flat}) \quad\text{almost surely},
 \tag{2}
\]
and the analogous deterministic measure limsup has the same bound. No analyticity is assumed. For a \(C^\infty\) surface with umbilics, the same argument on its nonumbilic open part gives an upper bound by \(C\) times the combined mass of umbilic and flat-focal points (open planar/spherical components can separately be removed from the bad mass if desired). In particular a fixed smooth area-AC law achieving a persistent positive full-log coefficient must put positive mass on these genuine degeneracies. This is a necessary condition, not a demonstrated counterexample or sufficient mechanism.

## 2. Actual power identities and uniform positive-transverse selection

In curvature coordinates \(X_x\cdot X_y=0\) and \(n\cdot X_{xy}=0\). Thus \(X_{xy}=\Gamma_x X_x+\Gamma_y X_y\) for bounded fixed smooth coefficients, and for every actual (or normalized limit) spherical power
\[
 F_{xy}=\Gamma_x F_x+\Gamma_y F_y. \tag{3}
\]
We use precisely this identity, not a sign approximation. In particular for a stationary branch \(F_y(x,m(x))=0\), \(g(x)=F(x,m(x))\),
\[
 g'=F_x(x,m),\qquad m'=-\Gamma_x(x,m)g'/F_{yy}(x,m). \tag{4}
\]

All normalized first and second derivatives of \(F\) are uniformly bounded on compact \(D\), and the Hessian is uniformly equicontinuous because \(d\) disappears from derivatives and \((a,b)\) lie on a compact hemisphere. At a point with \(\nabla F=0\), \(b-aX=t'n\). The two pure Hessian entries in curvature coordinates are \(2G_{ii}(a-t'\kappa_i)\), and \(F_{xy}=0\). If both pure entries were zero, distinct principal curvatures would give \(t'=a=0\), then \(b=0\), contradicting the normalization. Compactness thus supplies fixed \(\gamma,\lambda>0\) such that
\[
 |\nabla F|\le\gamma\ \Longrightarrow\
     \max(|F_{xx}|,|F_{yy}|)\ge4\lambda. \tag{5}
\]
Every remaining estimate uses these fixed constants and uniform chart derivative bounds.

## 3. Uniform finite-jet bounds on shallow stationary branches

We may restrict all near-contact considerations to a bounded \(d\) window: when \(F\) is near zero somewhere on the fixed chart, its formula gives a fixed bound on \(|d|\). Consider for each axis the compact incidence of stationary-branch points on \(D\) with \(F=0,F_y=0,F_{yy}\ge\lambda\) and this normalized compact parameter set. At each point the local stationary branch is \(C^{m+1}\) in \(x\) and parameters via the implicit theorem, with \(g\) derivatives through at least order \(m+1\) continuous and locally uniformly bounded. If \(F_x\ne0\), \(g'=F_x\ne0\). If \(F_x=0\), the finite contact condition gives a nonzero derivative of \(g\) of order \(2,\ldots,m\). Thus
\[
 \max_{1\le j\le m}|g^{(j)}(x)|\ge c_0>0
\]
uniformly on the listed exact incidence by compactness, and with a possibly smaller \(c_0\) on nearby branches with \(|g|\le\gamma_0\), for some fixed \(\gamma_0>0\). Here is the compactness justification: finitely many implicit neighborhoods cover the exact stationary-contact incidence, branch derivatives are continuous in each, and stationary points with \(|F|\downarrow0,\ F_{yy}\ge\lambda\) outside their union would have a converging subsequence to the exact incidence. One may include slightly enlarged compact chart neighborhoods locally or restrict the incidence to \(D\); only branches with their stationary points inside \(D\) are used below.

Use a finite set of smaller implicit neighborhoods with uniformly bounded derivatives through order \(m+1\) and a Lebesgue-number cutoff for their graphs. Along the stationary branches used below, \(m'=-F_{xy}/F_{yy}\) is uniformly bounded whenever \(F_{yy}\ge\lambda\). Thus a sufficiently short branch interval containing one point with \(|g|\le\gamma_0\) is in one such neighborhood; the derivative of one order \(j\in[1,m]\) stays of fixed sign and magnitude \(\ge c_0/2\) there by the derivative bound of order \(j+1\). On that interval, \(g\) crosses any horizontal level at most \(j\) times (Rolle), and \(g'\) has at most \(j-1\) zeros, so there are uniformly finitely many monotone pieces. For \(j=1\) these claims follow directly from the sign of \(g'\).

Every sufficiently short subinterval \(K\) of this interval has the uniform relative Markov estimate
\[
 \|g'\|_{\infty,K}\le C |K|^{-1}\|g\|_{\infty,K}. \tag{6}
\]
To see this without analyticity, take a Taylor polynomial of order \(m\) at the midpoint, rescale \(K\) to \([-1,1]\), and let \(l=|K|\le1\). The derivative lower bound of some order \(j\le m\) implies some polynomial coefficient of magnitude at least \(c' l^m\). Fixed-degree polynomial norm equivalence gives sup norm at least \(c''l^m\). The remainder and its first derivative are \(O(l^{m+1})\), \(O(l^m)\), using the uniform bound through derivative \(m+1\). For small enough \(l\) this gives \(\|g\|_{\infty,K}\ge c'''l^m\) and Taylor polynomial sup comparable above to the sup of \(g\). Polynomial Markov and rescaling then bound its derivative by \(C l^{-1}\|g\|_\infty\); the derivative remainder is smaller than this bound. This proves (6). In particular on a component interval where the valley depth \(d(x)=-g(x)>0\), if \(D_*=\sup d\), then there is a subinterval of length \(\ge c|K|\) where \(d\ge D_*/2\). Use the derivative bound at a maximizer or one-sided endpoint. The function \(d\) has at most \(m\) monotone pieces on the same interval, independent of the tiny depth value. These are finite-type consequences, not analytic cell decomposition.

## 4. Isotropic grid removes negative-transverse contacts; why clipping is avoidable

Work with a large-mass good parameter core \(G\) from the earlier strong rectangular differentiation construction: \(g_{\rm den}=f1_{\{\ell\le f\le u\}}\), \(G\subset\{\ell\le f\le u\}\), and
\[
 \int_Q|g_{\rm den}-f(p)|\le\eta f(p)|Q|
\]
for every sufficiently small parameter axis rectangle \(Q\ni p\in G\), with \(\eta\) chosen below. Remove a fixed outer-boundary strip of probability as small as desired so \(G\) has a fixed positive distance from \(\partial D\). Use an isotropic parameter grid of side \(h=eR^{-1/2}\), buying one support point or actual representative from each occupied selected cell of mass \(\ge\ell h^2/2\). There are \(O_{\mu,G}(R)\) such cells. For sufficiently large \(R\), all fixed-multiple-\(h\) moves from \(G\) below stay in \(D\).

The inward-power grid rule from the earlier focal filtration gives a true selected cell strictly inside the ball close to any good hit with \(|\nabla F|_\infty>Ch\) (move \(3h\) opposite the largest derivative coordinate), or \(F<-Ch^2\) with small gradient (use its own cell). The target cell and \(p\) lie in a rectangle of \(O(h^2)\) area and \(O(h)\) diameter. Choose \(\eta\) sufficiently small that (uniformly for all these moves) the cell mass is \(\ge\ell h^2/2\), since \(\int_{\rm cell}g_{\rm den}\ge f(p)h^2-\eta f(p)|Q|\).

There is an extra useful rule absent from the analytic proof. Suppose a good hit has \(|\nabla F|_\infty\le Ch\) and \(F_{yy}(p)\le-2\lambda\), or similarly in \(x\). By uniform Hessian continuity, on all points within a fixed sufficiently large multiple of \(h\), \(F_{yy}\le-\lambda\) for sufficiently small \(h\). Move in the vertical direction opposite the sign of \(F_y(p)\) (either direction if zero) by \(Mh\), with \(M\) an absolute constant depending on the chart derivative bounds and \(\lambda\). At the moved point \(q\), \(F(q)\le-\lambda M^2 h^2/2\). The linear change from \(q\) within its entire \(h\)-cell is bounded by \(C'(1+M)h^2\) using uniform gradient/Hessian bounds and the initial small gradient; the quadratic remainder is \(O(h^2)\). Choose \(M\) sufficiently large that the negative quadratic term dominates both. Then the entire actual target cell is strictly inside the ball, at a fixed-multiple index-distance of the cell of \(p\), again of mass \(\ge\ell h^2/2\) from good-core rectangular differentiation after decreasing \(\eta\) further. This is a true inward move in curved parameters, not replacement by a planar query. Thus negative-transverse near contacts already give cheap grid hits.

For sampled stocks, buy every exceptional good label whose own cell has at least \(k\) good labels, or has any selected neighboring cell (within the largest fixed index cutoff above) empty. As in the nonumbilic analytic theorem, conditional binomial Chernoff and empty-cell tails give per-label probability \(C e^{-c k}\) uniformly: choose \(e\) small so the own-cell mean of other good points is \(\le k/16\) since density on \(G\) is \(\le u\); every selected cell has mass \(\ge c_\mu/R\). Thus expected exception count is \(O(N e^{-c k})=O(R)\). Its replacement sensitivity is \(O(k)\) by the crowd threshold and boundedly many neighbor flags in uncrowded cells. McDiarmid at deviation \(R\) for \(k\le D\ln N\), direct conditional label union for larger \(k\), and Borel–Cantelli give almost surely eventually \(O(R)\) exceptions on all prefix thresholds. This is the same explicit concentration as in the earlier focal grid proofs. The crowd flag is present just for bounded sensitivity.

Therefore if a true ball misses the grid/exception purchases, every surviving good hit \(p\) satisfies
\[
 -Ch^2\le F(p)\le0,\quad |\nabla F(p)|_\infty\le Ch,
 \qquad \text{at least one pure Hessian entry }\ge4\lambda. \tag{7}
\]
Indeed (5) applies for small \(h\), and any pure entry \(\le-2\lambda\) would have supplied the negative-transverse inward cell. For measure nets the same implication holds with no random exceptions.

## 5. Local shallow valleys have a fixed-area bounding rectangle and controlled endpoint variation

Cover the good core by a fixed grid of inner small squares of side \(l_0\), with their concentric threefold enlarged outer squares still in \(D\) (restrict to inner squares meeting \(G\); the core was removed a positive distance from \(\partial D\)). Choose \(l_0\) sufficiently small in terms of uniform derivative and finite-type constants; smaller choices will later allow the strong-differentiation diameter condition. The outer squares have uniformly bounded overlap, independent of the number or side length of inner squares. For a ball missed by the grid, consider each inner square containing at least one of the good hits of (7), and take any such point \(p\) as anchor. A deterministic tie rule is not necessary: the rectangle-occupancy transfer theorem works even for sample-dependent choices. Select its positive transverse direction, say \(y\). Throughout the enlarged square \(F_{yy}\ge2\lambda\) by (7) and uniform Hessian equicontinuity, on sufficiently small \(l_0\). Other good hits in that same inner square may use this same direction.

There exists a unique stationary root \(m(x)\) of \(F_y(x,\cdot)=0\) across the full horizontal interval \(I_x\) of this inner square, lying strictly inside the outer vertical interval with a fixed margin \(\ge l_0/2\). Here is the quantitative existence argument, avoiding a hidden boundary case. Along the line \(y=p_y\) as \(x\) varies across the inner interval, \(|\nabla F|\le C h+C' l_0\) by uniform Hessian boundedness. By (3), \(|F_{xy}|\le C''(h+l_0)\) there. Since \(|F_y(p)|\le Ch\), integrating horizontally gives
\[
 |F_y(x,p_y)|\le C_2 h+C_3l_0(h+l_0).
\]
Choose \(l_0\) so small that the \(l_0^2\) term is \(<\lambda l_0/4\), and after this fixed choice take \(h\) sufficiently small relative to it so the remaining terms are \(<\lambda l_0/4\). Vertical shifts of \(\pm l_0/2\) remain in the outer square, and since \(F_{yy}\ge2\lambda\) the two endpoint derivatives have opposite signs. The unique root is between them, and since \(p_y\) was in the inner square, it has the stated fixed margin. This proves existence and uniqueness across the entire inner horizontal interval. Ordinary IFT gives the continuous differentiable branch.

For any residual good hit \(q=(x,y)\) in that inner square, \(|F_y(q)|\le Ch\) and \(F_{yy}\ge2\lambda\) on the segment to \(m(x)\), so \(|y-m(x)|\le Ch/(2\lambda)\). Since \(F(q)\le0\) and the vertical minimum is \(g(x)=F(x,m(x))\), Taylor upper and lower bounds from the minimum and (7) show
\[
 0\le -g(x)\le C_4 h^2. \tag{8}
\]
Use \(d_h=C_4 h^2\) as fixed shallow-depth cutoff (increase \(C_4\) if desired). At the anchor point in particular \(|g|\) is small. Choose the fixed macro size still smaller to meet the branch interval cutoff of Section 3; for small \(h\), the presence of a near-zero anchor supplies a fixed-sign finite-order derivative on \(I_x\). Hence the open shallow-depth set \(\{x\in I_x:0<-g(x)<d_h\}\) has uniformly finitely many component intervals \(K\), because both level equations \(g=0,-d_h\) have at most \(m\) roots in the interval. Neither can be identically satisfied on an interval (some derivative in orders \(1,\ldots,m\) has fixed sign). Residual hits at \(g=0\), \(g=-d_h\), or horizontal cell endpoints are covered by the finitely many degenerate vertical rows. This treats sample labels exactly on adaptive boundaries.

On any such component \(K\) with \(d(x)=-g(x)>0\), the **entire true vertical spherical interval** around \(m(x)\) has two roots \(y_-(x),y_+(x)\) lying within the outer rectangle; indeed Taylor gives
\[
 \lambda(y-m)^2\le F(x,y)-g(x)\le C(y-m)^2.
\]
Root distances are comparable to \(\sqrt{d(x)}\le\sqrt{d_h}=O(h)\), smaller than the fixed outer margin for sufficiently large \(R\). Intermediate value follows since at \(\pm C\sqrt d\) the power is nonnegative, continuity and strict convexity give unique roots on each side. Thus the true inside strip \(T=\{(x,y):x\in K,\ y_-(x)<y<y_+(x)\}\) (or closed-root version) contains every relevant good hit in this shallow component. No boundary-clipped valley model is required: the selection of inner and enlarged rectangles has avoided it while keeping only actual-contained rectangles in \(D\).

Put \(D_*=\sup_K d(x)\le d_h\). The exact branch ODE (4) and the at most \(m\) monotonic pieces of \(d\) give
\[
 {\rm TV}(m;K)\le C{\rm TV}(d;K)\le C_m D_*.
\]
The strip's whole bounding rectangle has vertical range at most \(C\sqrt{D_*}+C_m D_*\le C'\sqrt{D_*}\) for small \(h\). Its area is at least \(c|K|\sqrt{D_*}\), by (6): on a fixed positive fraction of \(K\), \(d(x)\ge D_*/2\), so its true vertical width is at least \(c\sqrt{D_*}\). Thus (uniformly over all macro refinements, chart queries and shallow components)
\[
 |T|\ge c\,|Q_T| \tag{9}
\]
for its bounding axis rectangle \(Q_T\). Also the vertical bounding rectangle contains a section of width comparable to \(\sqrt{D_*}\) (by the same peak argument), so its vertical span is comparable above and below to \(\sqrt{D_*}\).

We now control the true root endpoint variation **without** any definability or finite number of their oscillations. At a root \(y_\pm\), the transverse derivative is nonzero, with \(|F_y|\asymp |y_\pm-m|\asymp\sqrt d\). Solve the exact linear equation in \(y\)
\[
 \partial_y F_x=\Gamma_x F_x+\Gamma_y F_y
\]
from \(m=m(x)\), using \(F_x(x,m)=g'(x)\). Variation of constants and bounded coefficients give
\[
 |F_x(x,y_\pm)|\le C\left(|g'(x)|
                  +\int_{m\wedge y_\pm}^{m\vee y_\pm}|F_y(x,t)|\,dt\right)
                  =C(|g'|+d),
\]
since along either side of the strict vertical minimum \(F_y\) has constant sign and the power increment from \(g=-d\) to the root equals \(d\). Implicit differentiation at the true root yields
\[
 |y_\pm'(x)|=|F_x/F_y|\le C(|d'|/\sqrt d+\sqrt d). \tag{10}
\]
Since \(d>0\) and has at most \(m\) monotone pieces, integrating \(|d'|/\sqrt d\) on each gives \(2\) times the variation of \(\sqrt d\), in total at most \(C_m\sqrt{D_*}\). The other term integrates to at most \(|K|\sqrt{D_*}\), bounded by the chart length times \(\sqrt{D_*}\). At endpoints where \(d\to0\), the two roots converge to \(m\), and the displayed integrals remain finite by monotonicity. Thus
\[
 {\rm TV}(y_-;K)+{\rm TV}(y_+;K)\le C\sqrt{D_*}
\]
even if endpoint functions themselves oscillate many times. This is a second exact consequence of the curvature-line identity. In particular the TV bound is a fixed multiple of the vertical bounding span. No o-minimal argument, Noetherian relation, or analytic endpoint approximation is used.

The local rectangle-occupancy transfer's deterministic strip lemma now supplies a uniformly finite number of true inner rectangles and true outer error rectangles of total area \(\le\zeta|T|\) for each desired fixed \(\zeta>0\), using equal subdivisions in \(x\) and endpoint oscillation strips. It covers all missed actual sample labels, including adaptive subdivision rows. Isolated level rows in this macro are covered by its bounded number of degenerate vertical rectangles. Distinct shallow components in one macro have disjoint interiors; overlap between different outer macros is bounded by the fixed regular square-cover multiplicity. The constants in (9),(10) and the number of components depend only on the fixed chart and finite-type bounds, not on how small the inner macro squares have been chosen; further refinement only improves the local derivative and branch-existence cutoffs. Therefore all geometric hypotheses of the proxy-independent occupancy transfer are satisfied.

## 6. Finish the theorem and derive the smooth mass inverse

To check parameter-choice order, first choose small \(\epsilon\) and truncate the given density to \([\ell,u]\), choose the desired \(\kappa\) and the original-ball mass/count constant. The geometric relative bounding fraction \(c\), overlap constant, derivative and jet constants are independent of macro refinement. Choose the proxy-area error tolerance and the good-core relative density tolerance \(\eta\) accordingly, with \(\eta\) also small for the longest inward-grid move. Then choose the large good core and its uniform strong-differentiation scale, and refine inner/outer square cover to fit this scale and the fixed geometric smallness cutoffs. For all sufficiently large \(R\), \(h=eR^{-1/2}\) is smaller than all fixed macro margins and the actual spherical near-contact operations above are valid. Bounded \(R\) is absorbed by the universal VC bound. The transfer theorem of c1_local_rectangle_occupancy_transfer applies, because residual misses have true-contained positive-area pieces and a finite outer rectangular error cover at arbitrarily small relative area. Its original-ball VC estimate requires no proxy definability, and the local occupancy failure fraction is summable over dyadic prefixes. This proves (1) and the claimed quantitative bounds. The same proof of the measure part uses strong rectangular differentiation and the deterministic rectangle measure-net theorem, no sample uniformity.

For the smooth mass inverse, note at an infinitely flat focal contact \(g''=0\), the other pure Hessian vanishes because \(F_{xy}=0\) at exact stationary points. Thus at least one pure Hessian is strictly positive, the other exactly zero, and the positive eigenvalue is uniformly bounded away from zero on any compact nonumbilic chart by the same normalization/compactness argument as (5). In a neighborhood of any nonumbilic point, the flat-focal set \(Z_{\rm flat}\) is closed relative to the nonumbilic chart: a convergent sequence of such points, their normalized contact parameters and a fixed chosen axis (pass to a subsequence) has bounded \(d\), positive transverse Hessian bounded away from zero, and hence the stationary branch derivatives of every fixed order vary continuously by a compact implicit neighborhood. At its limit all derivatives vanish, giving another flat-focal contact. This proves closedness, and in particular measurability of the set. If a nonumbilic point is outside \(Z_{\rm flat}\), every exact normalized stationary contact with transverse entry bounded below has some finite-order nonzero envelope derivative. Compactness of this contact-parameter set at the point, and continuity of the jets, give a finite \(m\) and a small neighborhood in which the finite-type property for the relevant transverse entries (\(\ge\lambda\)) holds uniformly. Equivalently choose \(m\) by a contradiction sequence with increasing vanishing order and a limit flat-focal contact. The theorem's proof only needed this property at entries bounded below by the local \(\lambda\) from (5); it never needed contact control for an arbitrarily small positive transverse entry. It is therefore applicable on a sufficiently small compact subchart. Smooth principal-direction fields give smooth curvature-line charts as before. The smooth chart is \(C^{m+2}\) for each such finite \(m\).

Cover the complement of \(Z_{\rm flat}\) in the nonumbilic smooth surface by countably many small compact patches of this finite type and partition the density measurably into them. It has the vanishing full-log coefficient by the countable mixture argument in c1_countably_analytic_rectifiable_corollary (for these pieces we now use (1), not analyticity). More directly, retain finitely many finite-type pieces of total mass \(\ge1-\mu(Z_{\rm flat})-\epsilon\), and use a generic VC ball net on residual mass \(\le\mu(Z_{\rm flat})+\epsilon\) at half the absolute heavy threshold. The finite normalized component laws have little-o nets at the corresponding effective ratios, while the residual costs at most \(C(\mu(Z_{\rm flat})+\epsilon)R\ln(2+R)\) in measure and, by iid labels with component tags and SLLN, eventually on all sample prefix thresholds (the same exact mixture quantifiers as the earlier corollary). Send \(\epsilon\downarrow0\). This proves (2). If there is umbilic mass, put it into the residual; this specific theorem concerns only the nonumbilic open part. The conclusion remains necessary rather than sufficient: a flat-focal point mass may or may not support a genuinely difficult law.

## 7. Scope and independent controls

This proof complements rather than supersedes the analytic theorem: it treats arbitrary smooth finite-type contact geometry, or almost-all finite type in the infinite-smoothness mass inverse, using no analytic Noetherianity or o-minimal proxy count. It allows **all actual physical radii**, including focal radii and limits, via the explicit normalized contact condition. Generic smooth-surface Delaunay results form a different sufficient class and are not used. We have not proved that a fixed arbitrary \(C^2\) rectifiable law is of finite type, or that positive infinite-order focal mass actually lets a fixed law attain the full-log lower bound. Smooth curvature line coordinates themselves may fail at umbilic or lower-regularity points. The deeper conjecture remains open there.

The check separately verifies the exact *positive transverse shallow-valley* and negative-transverse inward-control equations on actual rational nonumbilic cylinder coordinates and the root derivative integral identity on true polynomial radial-profile sphere cuts. The independently frozen inverted-torus and triaxial-ellipsoid controls from the analytic theorem already verify the true power PDE, signed stationary Hessians, and rank-one focal contacts; they are dependencies of the geometric control, not fresh evidence of finite type. No simulation substitutes for the finite-contact compactness, TV integral, strong density, or sample assertions.
