# C1: Curvature-line power identity reduces actual focal ball strips on a fixed nonumbilic analytic patch to finite inner rectangles

This proves a substantially broader fixed-law two-dimensional obstruction than analytic surfaces of revolution. It uses differential geometry (the *actual spherical power* mixed derivative identity in curvature-line coordinates), local analytic Noetherianity, and model-theoretic VC density and strong rectangular differentiation from the separate previous packets. It does not claim the unrestricted finite-stock C1 or short-bit C2 theorem, nor a theorem for arbitrary smooth or umbilic charts.

## Main theorem and precise scope

Let \(D\subset\mathbb R^2\) be a fixed compact nondegenerate parameter rectangle, \(X:D\to\mathbb R^3\) an injective regular embedded analytic chart extending analytically to an open neighborhood, given in **curvature-line coordinates**. Assume the two principal curvatures are distinct at every point of \(D\). Such local analytic coordinates exist near every nonumbilic point of an analytic surface, by analytic transverse principal line fields and analytic local flows; only the stated fixed chart is used here. Let \(\mu=X_*(f(x,y)\,dx\,dy)\) be an arbitrary fixed probability absolutely continuous relative to this patch's surface area. In particular \(f\) need not be bounded, positive on the whole rectangle, or definable. The family consists of all actual Euclidean 3D balls, with unrestricted centers and radii, open or closed.

Then the measure and iid strong-net full-log coefficients vanish:
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,\qquad
 \lim_{D_0\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\ N/k\ge D_0}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0
 \quad\text{a.s.} \tag{1}
\]
As in the previous arbitrary-density analytic revolution theorem, for any fixed \(\epsilon,\kappa>0\) the sample bound at all \(k\ge\kappa\ln N\), eventually almost surely on one iid sequence, is
\[
 O_{\epsilon,\kappa,\mu,X}(R[1+\ln\ln(4+R)])
                  +C\epsilon R\ln(2+R).
\]
The measure bound has the same form without \(\kappa\). The \(C\epsilon\) coefficient is absolute. No common buying order across thresholds is intended.

The geometric core is stronger and separate: on any fixed small macrorectangle where one pure curvature-coordinate second derivative of the normalized spherical power is uniformly of one sign and bounded in magnitude away from zero, its actual ball trace (up to parameter-area null parts) admits a uniformly bounded decomposition into vertical-width pieces; every piece has area a fixed positive fraction of its bounding **axis-aligned** rectangle and can be approximated from inside by a fixed number of rectangles with arbitrarily small relative area error. This includes signed transverse-Hessian folds, valleys clipped by the chart boundary, concave bands, full columns and degenerate boundary roots.

## 1. Exact curvature-line identity

Write \(X_x,X_y\) for coordinate tangent vectors. The hypotheses give \(X_x\cdot X_y=0\) and \(n\cdot X_{xy}=0\) for the local unit normal \(n\) (diagonal first and second fundamental forms). Thus
\[
 X_{xy}=\Gamma_x(x,y)X_x+\Gamma_y(x,y)X_y, \tag{2}
\]
with fixed analytic bounded coefficients on the compact chart. For an actual center \(c\), radius \(r\), normalize as in the earlier focal filtration,
\[
 F=a|X|^2-2b\cdot X+d,\qquad
 a=(1+|c|^2)^{-1/2},\quad b=ac,\quad
 d=a(|c|^2-r^2),\quad a^2+|b|^2=1.
\]
Its \(F<0\) or \(F\le0\) trace is exactly the actual ball, even at extreme center/radius sizes. Since \(F_i=2(aX-b)\cdot X_i\), differentiating and using (2) gives the crucial exact identity
\[
 F_{xy}=\Gamma_x F_x+\Gamma_y F_y. \tag{3}
\]
There is no Taylor error, no planar-ball replacement and no assumption on the ball query in this identity. It also holds for normalized limit parameters \(a=0\).

In particular in a fixed region where \(F_{yy}\) is bounded away from zero, any interior stationary vertical branch \(m(x)\) with \(F_y(x,m(x))=0\) has envelope \(g(x)=F(x,m(x))\) and
\[
 g'(x)=F_x(x,m(x)),\qquad
 m'(x)=-\Gamma_x(x,m(x))\,g'(x)/F_{yy}(x,m(x)).
 \tag{4}
\]
Thus the valley/ridge center motion is tied to the depth derivative, not an arbitrary small-slope curve. At a fixed lower/upper chart boundary \(y=y_b\), let \(g=F(x,y_b)\) and \(p=\sigma F_y(x,y_b)\), \(\sigma=+1\) for lower, \(-1\) for upper. Then
\[
 p'=\sigma\Gamma_x g'+\Gamma_y p. \tag{5}
\]
These are genuine normalized spherical identities.

## 2. Uniform local relative Markov inequality for analytic stationary envelopes

We need a uniform local inequality \(\|g'\|_{\infty,K}\le C|K|^{-1}\|g\|_{\infty,K}\) on arbitrarily short intervals along the stationary branches, including parameters where the envelope becomes identically zero. A naive bounded-derivative estimate does not suffice for peaks that vanish to high order.

For any jointly real analytic function \(g(x,\vartheta)\) on a neighborhood of a fixed point, the classical Noetherian property of the ring of real analytic germs (convergent power series; follows from Weierstrass division by induction) applied to the ascending ideal chain \((g),(g,g_x),\ldots\) gives a finite \(q\) and a local analytic identity
\[
 g^{(q+1)}=\sum_{j=0}^q A_j(x,\vartheta)g^{(j)}. \tag{6}
\]
Here every derivative is in the \(x\) variable. This is a *homogeneous* relation, also on parameter values where all the lower derivatives vanish. On a smaller neighborhood all \(A_j\) are bounded. Fix parameters and a short interval \(K\) contained in that neighborhood. The jet vector through order \(q\) obeys a bounded-coefficient linear homogeneous system. Gronwall gives an upper bound throughout \(K\) in terms of its jet norm \(J_0\) at the midpoint; if \(J_0=0\) the function is identically zero there. Scale the Taylor polynomial of degree \(q\) to \([-1,1]\) on \(K\), \(\ell=|K|\le1\). Some polynomial coefficient has magnitude at least \(c_q J_0\ell^q\). Its scaled sup norm is at least a fixed multiple of this by norm equivalence in degree \(q\); its remainder is \(O(J_0\ell^{q+1})\) by (6) and Gronwall. For sufficiently small \(\ell\), \(\|g\|_{\infty,K}\ge cJ_0\ell^q\), and the polynomial sup is \(O(\|g\|_{\infty,K})\). Its derivative is \(O(\ell^{-1}\|g\|_{\infty,K})\) by ordinary polynomial Markov and rescaling. The derivative remainder is \(O(J_0\ell^q)=O(\|g\|_{\infty,K})\). This proves the uniform relative bound locally. A finite collection of analytic neighborhoods with bounded coefficients gives uniform constants and a uniform small interval cutoff.

To apply this, fix a macrorectangle \(I_x\times I_y\) and the compact normalized parameter window \(a^2+|b|^2=1,\ a\ge0,\ |d|\le D_*\). We can restrict to this window because outside a sufficiently large bound depending only on the chart, \(F\) is strictly positive or strictly negative throughout \(D\) (empty/full traces). Consider the compact stationary incidence set
\[
 \{(x,y,a,b,d): (x,y)\in I_x\times I_y,\ F_y=0,\ |F_{yy}|\ge\lambda\}
\]
with a fixed \(\lambda>0\). At each such point the analytic implicit function theorem constructs an analytic local stationary branch \(y=m(x,\vartheta)\) in an ordinary open neighborhood of \((x,\vartheta)\) (also across chart boundary if needed). Its envelope \(g=F(x,m,\vartheta)\) is jointly analytic. Apply (6) to each branch locally, and cover the compact incidence set by finitely many smaller neighborhoods where the relation and uniform coefficient bounds hold. For any fixed query with \(F_{yy}\) of one sign and \(|F_{yy}|\ge\lambda\) throughout the macrorectangle, the interior stationary branch is unique there. It is uniformly Lipschitz in \(x\), since \(m'=-F_{xy}/F_{yy}\), with uniformly bounded \(F_{xy}\). Consequently after a fixed sufficiently fine subdivision of the horizontal coordinate, any interval of the interior branch contained in one subdivision has graph inside one of the analytic neighborhoods (use a Lebesgue number of the finite cover and the Lipschitz bound). Select subdivisions finer than the previous local Markov cutoff too. We obtain a uniform relative Markov inequality on every subinterval of any such short interior branch.

Boundary evaluations \(F(x,y_b)\) also obey this uniform relative Markov bound, either by the same finite analytic-germ argument or the elementary fixed finite-dimensional analytic function-space proof of the analytic revolution theorem. We can uniformly subdivide horizontally for both. In particular on any resulting component interval \(K\) where a depth \(D(x)=-g(x)>0\), a subinterval of length \(\ge c|K|\) has \(D(x)\ge\tfrac12 D_*\), \(D_*=\max_{\overline K}D(x)\). The interval may end at a mode change, since the appropriate g branch extends analytically to a neighborhood of each endpoint as above.

All ranges, stationary branches, minima/maxima, boundary conditions and endpoints in this discussion are uniformly definable in the restricted-analytic o-minimal structure \(\mathbb R_{\rm an}\), because \(X\) is analytic on a neighborhood of a compact chart, and extrema and graph roots are expressible by real quantifiers. Uniform monotonicity and cell decomposition therefore give a fixed finite number of component intervals and monotone pieces for each indicated one-variable function on its actual domain, independently of query parameters. In particular for \(g(x)\le0\) on such a component, \({\rm TV}(g)\le C D_*\), even when its derivative is oscillatory. We only use finite subdivision/monotone counts, not any unjustified uniform bound on frequency outside these definable domains.

## 3. Geometry on a macrorectangle with \(F_{yy}\ge\lambda>0\)

Let \(L_y=|I_y|>0\). Throughout the whole macrorectangle assume \(\lambda\le F_{yy}\le\Lambda\) with fixed \(\Lambda<\infty\). At fixed \(x\), the sublevel set in \(y\) is an interval, perhaps empty, closed/open relative to the real-ball convention. Its unique minimizer \(m(x)\) on the closed interval \(I_y\) is either interior, the lower boundary, or the upper boundary. Split horizontal coordinates into the uniformly finitely many domain intervals where the mode is fixed and the minimum value \(g\) is negative; subdivide by the fixed horizontal small mesh above. Isolated rows and pieces with negative width zero have parameter area zero and can be omitted. At \(g=0\) a strict trace is empty and a closed trace is only the minimizer graph (area zero).

In each positive-area piece let \(d(x)=-g(x)>0\), \(D_*=\max_{\overline K}d(x)>0\), and let \(w(x)\) be its actual vertical width. There are constants, uniform within the macrorectangle class, as follows.

**Interior minimizer.** From Taylor in \(y\),
\[
 \lambda(y-m)^2/2\le F(x,y)-g(x)\le \Lambda(y-m)^2/2.
\]
Thus \(w(x)\le C\min(L_y,\sqrt{d(x)})\) and \(w(x)\ge c\min(L_y,\sqrt{d(x)})\) after intersecting with \(I_y\); at least one side of the minimizer has available length \(L_y/2\), which proves the lower bound even with severe boundary clipping. By (4) and uniform \({\rm TV}(g)\le C D_*\), the minimizer's excursion over \(K\) is at most \(C D_*\). All vertical trace endpoints lie within \(C\sqrt{D_*}\) of some minimizer, and also within \(I_y\). Hence the vertical span \(W_Q\) of the piece's bounding rectangle is at most
\[
 \min(L_y,C[\sqrt{D_*}+D_*])\le C'\min(L_y,\sqrt{D_*}), \tag{7}
\]
where the last inequality follows separately for \(D_*\le1\) and \(D_*\ge1\) (the fixed \(L_y\) is bounded). On a subinterval of length \(\ge c|K|\), \(d(x)\ge D_*/2\) by Section 2. There \(w(x)\ge c\min(L_y,\sqrt{D_*})\). This proves the area of the actual piece is at least \(c |K|W_Q\).

**Boundary minimizer.** Suppose the minimizer is at \(y_b\), with inward direction \(\sigma\). Let \(p=\sigma F_y(x,y_b)\ge0\), \(g=F(x,y_b)<0\). The true interval extends inward from this fixed boundary until its first root, or fills the whole vertical interval. Taylor along the inward displacement \(u\in[0,L_y]\) gives
\[
 g+p u+\tfrac12\lambda u^2\le F(x,y_b+\sigma u)
                       \le g+p u+\tfrac12\Lambda u^2.
\]
It follows that
\[
 w(x)\asymp\min\{L_y,d(x)/(p(x)+\sqrt{d(x)})\}, \tag{8}
\]
with constants depending on \(\lambda,\Lambda\). Indeed the root of \(p u+B u^2=d\), \(B\) in a fixed positive interval, is \(2d/[p+\sqrt{p^2+4Bd}]\), comparable to the displayed quotient, with clipping handled by the minimum. By (5) and variation of constants along \(K\), for any \(x,x'\in K\),
\[
 p(x)\le C[p(x')+{\rm TV}(g;K)]\le C[p(x')+D_*].
\]
The coefficient \(\Gamma_y\) and interval lengths are bounded; this follows directly by integrating the inhomogeneous linear first-order equation, using \(p(x')\ge0\) and absolute forcing variation. The same inequality holds with \(x,x'\) exchanged. If \(D_*\le1\), it shows comparability of \(p(x)+\sqrt{D_*}\) throughout \(K\). If \(D_*\ge1\), \(p\) has a fixed upper bound from normalized first derivatives, so the same comparability holds. The function \(d/(p+\sqrt d)\) is nondecreasing in \(d\) for fixed \(p\ge0\). Evaluate (8) at any maximizer or approximating supremum of \(w(x')\) and compare with each \(x\) having \(d(x)\ge D_*/2\). Then \(w(x)\ge c\sup_K w\). The relative Markov lower bound yields such \(x\) on a fixed fraction of \(K\). Here the vertical span of the piece is exactly \(\sup w\), because one endpoint is the fixed chart boundary. Thus again area is at least \(c|K|W_Q\).

## 4. Geometry on a macrorectangle with \(F_{yy}\le-\lambda<0\)

Now \(F\) is strictly concave in \(y\). At each \(x\) let \(m(x)\) be its unique maximum, clipped to the closed vertical interval. Let \(g_{\max}(x)=F(x,m(x))\). There are uniformly finitely many component intervals with each of \(g_{\max}<0,\ g_{\max}=0,\ g_{\max}>0\), by definability; isolated rows are area-null. Subdivide at the preceding fixed horizontal mesh if needed.

If \(g_{\max}<0\), the entire column is inside the true open and closed ball; these strips are already rectangles. If \(g_{\max}=0\), the entire column is closed trace. For an open trace over a nondegenerate interval where \(g_{\max}=0\), split if necessary into interior and fixed-boundary maximizer modes. On the interior mode (4) gives \(m'=0\) because \(g_{\max}\equiv0\); boundary modes are constant too. The open trace is thus one or two rectangles separated by a **fixed** horizontal level \(y=m\), after the finite mode subdivision. No proxy includes the excluded maximizing line. If equality holds only at isolated \(x\), it has zero area.

When \(g_{\max}>0\), the inside trace is the union of a potential lower interval from the lower boundary and a potential upper interval from the upper boundary, outside the open/closed positive middle segment. Treat each side separately, only on components where its boundary value \(g=F(x,y_b)<0\) (zero boundary value gives an area-null side if there is a positive maximum, since strict concavity forces interior increase from that side). The true interval from that boundary extends until the first root before the maximum. Put \(d=-g>0\), \(p=\sigma F_y(x,y_b)\) in the inward direction. Necessarily \(p>0\) and the root distance \(w>0\) satisfies \(w\le p/\lambda\): the derivative decreases at rate at least \(\lambda\) and stays nonnegative up to this first root. Also
\[
 d=\int_0^w \sigma F_y(x,y_b+\sigma u)\,du\le p w
 \quad\text{and}\quad d\ge c p w. \tag{9}
\]
For the lower bound, if \(w\le p/(2\Lambda)\), the derivative is \(\ge p/2\) throughout this part. If \(w>p/(2\Lambda)\), integrate just up to \(p/(2\Lambda)\) to get \(d\ge p^2/(4\Lambda)\), and use \(w\le p/\lambda\). Thus \(d/p\le w\le C d/p\). Moreover \(d\le p^2/\lambda\) by the upper bound and \(w\le p/\lambda\), so \(p\ge\sqrt{\lambda d}\). Hence (8) still holds up to constants, with the minimum selecting the same scale since \(w\le L_y\). Boundary ODE (5) and relative Markov for \(g\) give exactly the same comparability of \(p+\sqrt{D_*}\) and width lower bound on a positive fraction of \(K\). Consequently these pieces have fixed-fraction bounding area as well. This separately handles negative definite transverse sign, not an application of the positive-valley argument to a complement without accounting for clipping.

## 5. Inner-rectangle approximation with relative area and fixed parameter complexity

In all the cases above each resulting nonzero-area piece has horizontal interval \(K\), and true vertical interval between definable lower and upper endpoints \(\alpha(x),\beta(x)\). Up to boundary inclusion differences its parameter-area is \(\int_K(\beta-\alpha)\). Let \(Q_T\) be its bounding axis-aligned rectangle, of width \(|K|\) and vertical span \(W_Q=\sup_K\beta-\inf_K\alpha\). The geometric inequalities proved above give
\[
 |T|\ge c\,|Q_T|=c |K|W_Q \tag{10}
\]
with a fixed positive constant, uniformly for every nonzero-area piece for all selected normalized parameters and, in particular, all tangential degeneracies included in the cases. In the full-column and fixed-horizontal-cut cases it holds directly. Uniform definable monotonicity of the two endpoints on their actual intervals gives total variations at most \(C W_Q\) (endpoints stay in the bounding rectangle). Divide \(K\) into \(q\) equal intervals, and on each choose the open rectangle between the supremum of \(\alpha\) and infimum of \(\beta\) on that interval, discarding it if its width is nonpositive. One may use one-sided limits at endpoints; since the rectangle is open in \(x\) neither boundary row is needed. All such rectangles lie in the actual chosen strict trace for the positive-width roots, or in its actual specific closed trace when using whole closed-column equality cases. Their uncovered area is at most
\[
 \frac{|K|}{q}\,[{\rm TV}(\alpha)+{\rm TV}(\beta)]
       \le (C'/q)|T| .
\]
For example on a subinterval, the area loss is bounded by its length times the sum of endpoint oscillations, even when the two extrema cross and the chosen rectangle is empty. This proves a uniform bounded-piece **true** internal approximation for every desired relative area error. All partitions (modes, positive components, full/equality cases, horizontal fixed subdivision) can be indexed in increasing order, and all endpoint suprema/infima are definable functions of the original normalized parameters. No free parameters are introduced. If the nondegenerate transverse derivative is \(F_{xx}\) rather than \(F_{yy}\), interchange coordinates; all rectangles remain axis-aligned in the same curvature coordinates.

## 6. Why all near-stationary good hits are in transverse-nondegenerate macrorectangles

At any exact stationary point, \(b-aX=t'n\). In curvature coordinates, where \(G_{ii}>0\) are the diagonal metric entries, the diagonal Hessian entries of the normalized power are \(2 G_{ii}(a-t'\kappa_i)\). If both vanish then \(t'(\kappa_1-\kappa_2)=0\), so by nonumbilicity \(t'=0,a=0\). Then \(b=aX+t'n=0\), contrary to \(a^2+|b|^2=1\). Compactness of \(D\) and normalized \((a,b)\) therefore gives constants \(\gamma,\lambda>0\) such that
\[
 |\nabla F|\le\gamma\quad\Longrightarrow\quad
             \max(|F_{xx}|,|F_{yy}|)\ge2\lambda. \tag{11}
\]
Otherwise a convergent sequence with decreasing gradient and maximal second derivative would yield the impossible stationary case. All derivatives except the power value are independent of \(d\). This also applies to normalized infinity limits \(a=0\); no uniform positive lower bound on \(a\) was used. Partition \(D\) once into sufficiently small fixed macrorectangles so that both diagonal Hessian entries vary by at most \(\lambda/2\) on any one, uniformly for all \(a,b\), as allowed by compactness and analyticity. A macrorectangle containing a near-stationary point of (11) therefore has one pure second derivative of fixed sign and absolute value at least \(\lambda\) throughout the rectangle. A macrorectangle is called **active** for a given query if it has any such uniform sign bound on either pure derivative; select a deterministic first applicable axis/sign from a fixed list. This is definable by quantifying on the compact macrorectangle. Every macrorectangle containing a near-stationary point is active. Thus the rectangle approximation of Sections 3–5 applies to every active macrorectangle; other macrocells need no trace proxy.

## 7. Putting the density law, isotropic inward grid, and actual proxy back together

The steps here adapt the earlier strong rectangular differentiation and many-ghost fixed-law proofs; we spell out the extra isotropic-grid filtration because simply pretending all macrorectangles are active would be wrong.

Fix \(\epsilon>0\) and desired small relative omitted-good tolerance \(\delta>0\). Truncate the arbitrary parameter density to \(g=f1_{\{\ell\le f\le u\}}\) and select a Borel set \(G\) of mass \(\ge1-\epsilon\) as in the previous arbitrary-density analytic revolution theorem, with \(f(p)=g(p)\ge\ell>0\) and the strong small-rectangle differentiation estimate
\[
 \int_Q |g(x)-f(p)|dx\le\eta f(p)|Q| \qquad
 (p\in G,\ Q\ni p,\ \operatorname{diam}Q\le\delta_0). \tag{12}
\]
Here \(g\in L^2\), so (12) uses strong rectangular differentiation at all aspect ratios, by the one-dimensional strong-maximal-operator composition argument given previously. Also remove a narrow fixed outer-boundary strip of the chart, of probability as small as needed, so every \(G\) point is a fixed positive distance from the boundary of \(D\); this is possible because parameter Lebesgue measure of the boundary is zero and \(f\) integrable. For convenience one can first choose truncation/core of mass \(\ge1-\epsilon/2\), then strip removal of mass at most \(\epsilon/2\).

Refine the fixed macrorectangles in Section 6 to diameter less than \(\delta_0/2\). The constants in the true area ratio (10) may depend on the chosen macrorectangles; to avoid a circular choice of \(\eta\), the constants needed in (10) can be chosen **uniform over arbitrarily further subrectangular clippings of the original fixed macros**. Indeed \(\lambda,\Lambda\), analytic local-Markov neighborhoods and their horizontal cutoff, derivative bounds on \(\Gamma\), and uniform monotone-piece counts can all be taken on the original macros, treating the clipped vertical boundary coordinate as one extra compact parameter for the boundary profiles. Interior implicit branch neighborhoods are unchanged, since their incidence set allowed every \(y\) in the original rectangle. Formula (7) is uniform for every decreased \(L_y\), and (8),(9) are uniform too. Clipped horizontal intervals are already permitted in the Markov bound. O-minimal finiteness bounds on endpoint monotonicity in arbitrary clipping subrectangles follow by treating the four clipping endpoints as additional variables in that auxiliary uniform-count argument (after clipping fixed for the final proxy, they are no query parameters). Thus first obtain a positive uniform area fraction \(c\) for all such rectangular clippings from the original macro chart and fixed \(\lambda\). Next choose \(\eta\) and proxy area error sufficiently small in terms of this \(c,\delta\) (and \(\eta\le1/100\)); then take \(G,\delta_0\) and the macro refinement. This does not make the required density tolerance depend on a yet finer partition.

For each ball, let \(U_B\) be the union of all its finite inner-rectangle proxies on active macrorectangles. The construction gives a fixed finite number \(L_{\epsilon,\delta,\mu,X}\) of actual-contained rectangles. For each positive-area piece \(T\) of an active macrorect with bounding rectangle \(Q_T\), if it contains \(p\in G\), use (12) and (10) exactly as in the previous density-hole theorem: \(\int_Tg\ge(1-\eta/c)f(p)|T|\), and omitted-good mass at most \((\zeta+\eta/c)f(p)|T|\) when proxy area error is \(\zeta\). If no good point exists the omitted-good mass is zero. Summing,
\[
 \mu(D_B)\le\delta\mu(B),\quad
 D_B=(B\setminus U_B)\cap G\cap(\text{union of active macrorectangles}). \tag{13}
\]
Area-null pieces have zero mass, including isolated rows and deterministic macro boundaries. The active predicate and the proxies are uniformly definable with original four actual ball parameters \((c,r)\); normalized \(a,b,d\) are definable functions of them, not five extra independent parameters. Hence the o-minimal VC-density theorem gives shatter exponent at most 4 for both ordinary ball traces and the unmasked omitted-active family. The fixed \(G\) mask preserves the shatter bound. As in the preceding theorem, finite-sample split events stay Borel by splitting into the finitely many fixed \(G\)-membership patterns and projecting definable events. No assumption that \(f\) is definable is made.

It remains to catch good hits in *inactive* macrorectangles. Use one isotropic parameter grid of side \(h=eR^{-1/2}\), where \(e>0\) will be small (fixed for \(G,\epsilon\)). For all sufficiently large \(R\), \(5h\) lies below the outer-boundary exclusion distance and all rectangles of diameter \(<10h\) satisfy (12). Buy one support point (or one actual sample label if occupied) from each selected parameter grid cell having mass at least \(\ell h^2/2\). There are at most \(2/(\ell h^2)=O_{\epsilon,\delta,\mu}(R)\) such cells. For a good hit \(p\in G\) with \(|\nabla F(p)|_\infty>Ch\), the true inward-power lemma of the earlier focal filtration gives an entire cell strictly inside the ball, index distance at most 4 from the cell of \(p\). The bounding rectangle of that cell and \(p\) has area at most \(36h^2\), diameter \(<10h\). By (12) the cell has mass at least \(f(p)h^2-36\eta f(p)h^2\ge\ell h^2/2\). Thus it is one of the selected cells. Choose \(h\) also small enough that \(Ch\ll\gamma\) in (11). Consequently a good hit in a ball that misses the grid must either have near-zero gradient (and hence lie in an active macrorectangle), or, in the sample case, have a selected neighboring cell empty.

For samples, buy every exceptional good label whose cell has at least \(k\) good labels, or for which any selected neighboring grid cell within index 4 is empty. The crowding flag is introduced only for bounded replacement sensitivity. Because \(G\) has density at most \(u\), choose \(e\) so \(u h^2N\le k/16\). Conditional on a fixed good label, its chance of a crowded cell is \(O(e^{-c k})\) by Chernoff (enlarge constants for small \(k\)); the neighboring selected cells have mass at least \(c_\epsilon/R\), giving the same tail for each empty flag. Thus the expected exceptional count \(T\le C N e^{-c k}=O(R)\). Replacement changes that count by \(O(k)\): it changes two good-cell counts by one, with threshold crossings affecting at most \(k\) labels; it changes emptiness in at most two cells, each affecting finitely many neighbors, whose count is below \(k\) whenever not already crowded. McDiarmid at deviation \(R\), for \(k\le D\ln N\), and conditional per-label exponential-tail union for larger \(k\), are summable across thresholds and prefixes exactly as in the earlier focal filtration. Hence \(T=O(R)\) almost surely eventually at every threshold, with law/core-dependent constants. All purchases are actual labels. If a heavy ball misses grid/exception purchases, then **every** good sample hit is in an active macrorectangle, not just a continuum of possible near-stationary points. The analogous measure claim needs no exceptions.

Finally add a generic ball net of the bad \(G^c\) substock at absolute threshold \(\lceil k/2\rceil\), or absolute measure \(1/(2R)\). Its expectation and almost sure cost are \(\le C\epsilon R\ln(2+R)\) (adjust \(C\) by two for the SLLN event), exactly as before. Any missed heavy ball has at least half its mass/labels good, and those good hits are all in active macrorectangles. In the measure version (13) with \(\delta\le1/4\) implies at least one true contained rectangle of mass \(\ge1/(4LR)\); generic rectangle measure nets cost \(O_L(R[1+\ln\ln(4+R)])\) by finite empirical approximation and the known actual rectangle strong-net theorem.

In the sample version fix \(\kappa>0\). Apply the two many-ghost lemmas of the analytic revolution theorem: eventual true-ball \(\mu(B)\le A_\kappa n_B/N\) for \(n_B\ge\kappa\ln N\), and no omitted-active mask range \(E\) with \(n_E\ge\kappa\ln N/4\) has measure \(\le4A_\kappa\delta n_E/N\), for sufficiently small fixed \(\delta\). The decay exponent in these lemmas depends on the fixed parameter exponent 4 and the selected \(\delta\), not the family prefactor. If a heavy ball had \(\ge n_B/4\) missed good labels, they would lie in \(D_B\) by the grid filtration and hence contradict (13) and the latter rare-event lemma. Consequently at least \(k/4\) actual labels are in \(U_B\), and one of its at most \(L\) true inner rectangles has at least \(k/(4L)\) labels. The planar axis-parallel rectangle strong-net theorem of Aronov–Ezra–Sharir supplies \(O_L(R[1+\ln\ln(4+R)])\) actual labels hitting all such parameter rectangles. This proves the stated sample bound uniformly at \(k\ge\kappa\ln N\); bounded \(R\) is absorbed by the universal \(O(R\ln(2+R))\) estimate. For \(k<\kappa\ln N\) use \(\tau_k\le kR\), and then take countable \(\epsilon,\kappa\downarrow0\) as in the earlier proof. The measure limit follows with \(\epsilon\downarrow0\).

## Scope and independent controls

The new pieces are (3)–(5) and the signed transverse-Hessian rectangle lemma, supported by the analytic local homogeneous ODE bound (6). The preceding strong density-differentiation and many-ghost results are used as proven modules (c1_analytic_revolution_fixed_law_sublog and c1_analytic_revolution_arbitrary_density). No general analytic umbilic-chart theorem is asserted in this packet, nor any nonanalytic extension of the analytic Noetherian/monotonicity steps.

check.js independently constructs true rational points on an off-axis inverted torus, preserving curvature-line coordinate directions, and computes exact rational first and second derivatives via second-order jets. It verifies orthogonality, tangential mixed derivative, the actual mixed ball-power identity, stationary branch derivatives for signed positive/negative transverse Hessians, and one exact focal Hessian zero with nonzero other diagonal at actual normal centers. The control also checks exact quadratic convex-root and concave-first-root width inequalities (20,000 cases). These are arithmetic local controls of the geometric mechanism, not evidence used to assert analytic finiteness, uniform density, or the asymptotic theorem.
