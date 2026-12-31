# Exact Veronese–sphere bridge: Danzer–Rogers piercing equals fixed analytic ball-law complexity up to constants

This is a concrete consequence/test of the new invisible-power-rank conjecture (130), not evidence that it is proved. It is stronger than an approximate large-sphere polynomial lift: every arbitrary-oriented ellipsoid on the parameter cube is exactly the trace of a single genuine Euclidean ball on a fixed analytic embedded manifold. Conversely its full ball family on the cube consists of quadratic inequalities, whose nonconvex portions have a lower-face volume certificate. For deterministic support nets on one uniform law this gives a two-sided complexity equivalence with finite Danzer–Rogers piercing. In m=2 the carrier is an analytic surface in R⁴ of codimension two, with no nonzero flat second-order sphere-power jet anywhere.

## 1. The two fixed problems

For each m≥2 let D_m(R) be the minimum number of points of [0,1]^m hitting every compact convex subset of that cube of m-volume at least 1/R. Open/interior versions differ only by a fixed rescaling of the threshold, using an interior scaled copy; we explicitly handle closed and open ball queries below. Put D_0=1 for a singleton face.

We construct one fixed analytic embedded m-manifold chart \(Y:\mathbb R^m\to\mathbb R^{d_m}\), \(d_m=\binom{m+2}{2}-2\), and take μ the pushforward of uniform Lebesgue probability on [0,1]^m, supported on \(Y([0,1]^m)\). This is an area-AC law on the analytic manifold, with positive smooth bounded density relative to the induced area on its compact chart, and support the full image cube (in particular also including its boundary faces). Denote by T_m(R) its true unrestricted ordinary-ball support net size. There are fixed positive constants c_m,C_m such that for large R
\[
                 D_m(c_m R)\le T_m(R)
                   \le C_m D_m(C_m R),                              \tag{1}
\]
equivalently with fixed changes of threshold in the other direction. Open and closed variants are included. Consequently T_m(R)=o(Rln R) iff D_m(R)=o(Rln R), and T_m(R)=O(R) iff D_m(R)=O(R). The deterministic support formulation is important: the upper construction can use parameter boundary face points. We do not claim an iid upper from (1); an actual iid lower implication will be proved separately.

## 2. Exact genuine sphere representation by stereographic Veronese

Write n=m+1, u=(x_1,...,x_m,1)^T, and \(P=u u^T/(u^T u)\). In the real Euclidean space of trace-free symmetric n×n matrices with Frobenius inner product, put
\[
          V=P-I/n,\qquad
          N=e_1e_1^T-I/n,\qquad \rho^2=(n-1)/n.
\]
Both V and N have squared norm \(\rho^2\), since P is a rank-one orthogonal projection of trace 1. N is the point of the same projective Veronese sphere associated with the first coordinate direction **at affine infinity**. V≠N for all finite x since u_n=1. Let t=〈V,N〉/\rho²; then t<1, and stereographically project from N onto its orthogonal plane:
\[
        Y(x)=\frac{V-tN}{1-t}\in N^\perp,\qquad
        V=\frac{2\rho^2Y+(|Y|^2-\rho^2)N}{|Y|^2+\rho^2}.             \tag{2}
\]
Here Y is an actual point in the Euclidean space N^\perp of dimension \(d_m=\dim\mathrm{Sym}_0(n)-1\). The displayed inverse follows directly from orthogonality and V's fixed norm (equivalently |Y|²=\rho²(1+t)/(1-t)). We can identify this matrix space isometrically with the stated ordinary R^{d_m}.

The map x↦P is analytic, injective and regular: P identifies projective lines, and u_n=1 fixes the representative. Its derivative along w=(v,0) is
\[
     \frac{(I-P)w\,u^T+u\,((I-P)w)^T}{u^T u}.
\]
If zero, multiplying by u gives (I−P)w=0, so w is proportional to u; its last component zero forces w=0. Translation by I/n and stereographic diffeomorphism preserve rank and injectivity. This proves the analytic regular chart claim and the area density statement on the compact image cube.

Let q(x)=u^T Q u be any real affine quadratic polynomial represented by a symmetric n×n homogeneous coefficient matrix Q. Put \(d_Q=\operatorname{tr} Q/n,\ Q_0=Q-d_Q I\). Then
\[
                    \frac{q(x)}{u^T u}=\langle Q_0,V\rangle+d_Q.
\]
Substitute (2) and multiply by the strictly positive \(|Y|^2+\rho^2\). With \(\Pi\) the orthogonal projection onto N^\perp, the resulting ordinary power polynomial is
\[
 \begin{split}
 F_Q(Y)&=A|Y|^2+2\langle B,Y\rangle+E,\\
 A&=\langle Q_0,N\rangle+d_Q=Q_{11},\\
 B&=\rho^2 \Pi Q_0,\qquad
 E=\rho^2(d_Q-\langle Q_0,N\rangle).
 \end{split}                                                        \tag{3}
\]
The sign identity holds for every actual x:
\[
                     F_Q(Y(x))=\frac{|Y|^2+\rho^2}{u^T u}\,q(x).    \tag{4}
\]
In particular, if q(x)<0 describes a nonempty genuine bounded ellipsoid in the parameter affine space (positive definite m×m quadratic part), A=Q_{11}>0. Thus (3) has a real ordinary Euclidean ball center \(-B/A\) and radius squared \(|B|^2/A^2-E/A>0\); positivity follows by substituting any x strictly inside the ellipsoid in (4). The ellipsoid's exact open/closed trace on the whole affine chart is the actual open/closed ball trace, with the same boundary. There is no limiting large-sphere approximation, and arbitrary rotation and eccentricity are allowed. Selecting N at affine infinity ensured the positive leading coefficient for every such ellipsoid.

Conversely the linear correspondence \(Q\mapsto(A,B,E)\) is invertible: given the latter, solve \(d_Q=(A+E/\rho^2)/2\), \(w=\langle Q_0,N\rangle=(A-E/\rho^2)/2\), and \(Q_0=B/\rho^2+(w/\rho^2)N\). Their dimensions agree, \(\dim\mathrm{Sym}(n)=d_m+2\). Thus **every** actual ambient ball on this surface has a quadratic parameter-space inequality (4) with A>0, although the affine quadratic form need not be positive definite; this is not an equivalence to ellipsoids alone.

Moreover there is no nontrivial homogeneous sphere-power coefficient (also allowing planes) whose value and all first/second jets vanish at a chart point. By (4), multiplying/dividing by a smooth strictly positive factor preserves vanishing of the value and all jets up to order two. Such a power would give an affine quadratic polynomial with zero full two-jet at x, hence the identically zero polynomial, so Q=0 and the power is zero by invertibility. Therefore the space \(I^{(2)}_p\) of 130 is zero for every p of this analytic chart, and \(I^\infty_p=0\) as well. In particular m=2 gives \(d_2=4\), codimension two (the exact spherical Veronese lift uses fewer coordinates than the approximate five-dimensional paraboloid-graph construction).

## 3. Lower direction of (1): inscribed ellipsoids

Every compact convex body K in [0,1]^m of positive volume v contains an ellipsoid E of volume at least m^{-m}v by the usual inscribed John ellipsoid theorem. If the query convention is open, shrink E homothetically about its center by factor 1/2 to ensure a strictly interior ellipsoid of volume at least (2m)^{-m}v, using the open part in its relative full dimension. For the closed convention no shrink is needed; using the smaller constant works for both.

An actual ball support net at threshold \((2m)^{-m}/R\) for μ, by (3),(4), hits every such inner ellipsoid with its original parameter Lebesgue mass. Its inverse parameter points therefore pierce all K of volume≥1/R. Hence
\[
                      D_m(R)\le T_m((2m)^m R).                      \tag{5}
\]
This is a fixed-law implication, never a finite-stock lift of arbitrary nonuniform planar data (though the sign map itself also works on any finite stock).

## 4. Upper direction of (1): nonconvex quadratic sublevels reduce to a boundary face

It would be wrong to assume every ball trace on the Veronese surface is a convex parameter range. For example indefinite quadratics can cut hyperbolic corner regions and a largest inscribed convex piece need not have comparable area. The following elementary boundary projection handles this without such an assumption.

Let C be a Euclidean unit j-dimensional cube, considered in its affine hull, and q any quadratic polynomial on that hull. Suppose \(K=C\cap\{q<0\}\) (or q≤0) has j-volume v>0. If its constant Hessian is positive semidefinite then K is convex. For strict queries, K may not be compact, but the nested compact convex sets \(C\cap\{q\le-1/l\}\) exhaust it, and one has volume≥v/2. For the closed convention K itself is compact convex. This also handles affine and constant powers, including the identically-zero closed case.

Otherwise take a unit direction w where the Hessian is negative. On each line parallel to w intersecting K, its segment in C has at least one endpoint in K∩∂C: the restriction of q is concave, so if q is negative at an interior point then at least one endpoint is no greater (strictly negative as required); the same for q≤0. A line meeting only a boundary hit already has such an endpoint. Orthogonal projection onto w^\perp thus maps K into the union of the projections of K's face intersections. Fubini gives
\[
        v\le \sqrt j\,|\operatorname{proj}_{w^\perp}K|_{j-1}
         \le \sqrt j\,\sum_{F\ {\rm facet\ of}\ C}|K\cap F|_{j-1}.
                                                                        \tag{6}
\]
The first inequality is the upper bound √j on fiber lengths; the second follows by projection being 1-Lipschitz on each facet and the finite face union (the measurable sets here are quadratic semialgebraic). Hence some facet has (j−1)-volume≥v/(2j√j). On that facet restrict the same quadratic. If it is still nonconvex in its smaller affine hull, repeat (6). The dimension eventually falls to a face with positive-semidefinite Hessian, or to a nonempty vertex. With constants depending only on m, every original quadratic trace of m-volume≥v on the cube therefore contains a compact convex subset of some face F with intrinsic \(\dim F\)-volume≥c_m v (or contains a vertex), using the last 1/2 mass shrink for open traces. This is a statement about actual contained face sets, not points outside the cube or arbitrary convex approximation of a shell.

For each face of [0,1]^m including the full cube, take a convex piercing net at threshold c_m/R in that face, and include all vertices. The finite number of faces depends only on m. Their union hits every quadratic trace on the cube of volume≥1/R, by the preceding certificate, and hence every actual ambient ball trace on the chart by (4). At any j≤m, \(D_j(S)\le D_m(S)\): lift each j-dimensional convex set K to K×[0,1]^{m−j} of the same volume, and project an m-dimensional piercing net onto the first j coordinates. Thus the union's size is at most C'_m D_m(C'_m R), proving the upper bound of (1).

Crucially these face points are real points of the support \(Y([0,1]^m)\) even though a continuous area law samples no boundary points. The deterministic support-net assertion legitimately uses them. A uniform iid analogue of this face upper is not asserted; replacing boundary points by nearby random sample labels at changing thresholds is another problem.

## 5. Actual-label iid lower and exact implication of the conjecture

There is also a direct lower transfer from D_m to iid ball nets. For a chosen deterministic sequence R_j→∞, draw actual μ-label prefixes of deterministic sizes N_j increasing fast enough that, with summably small failure probability, all genuine ellipsoid traces of uniform parameter mass≥(2m)^{-m}/R_j contain at least half their expected-threshold count. This follows from the standard finite-VC uniform additive approximation (choose absolute error \((2m)^{-m}/(4R_j)\), N_j arbitrarily large); the ellipsoids have fixed finite VC by lifting all monomials of degree≤2. Choose N_j/R_j→∞ and k_j=floor((2m)^-m N_j/(2R_j)), positive. Borel–Cantelli gives simultaneous success on these prefixes almost surely eventually. John inner ellipsoids and (4) then imply that any k_j-net of actual labels projects to a piercing net for all original convex K of volume≥1/R_j; its size is at least D_m(R_j). With N_j/k_j asymptotic to a fixed multiple of R_j, any positive leading limsup of D_m(R)/(RlnR) yields a positive actual-label h_iid of this fixed analytic μ. This is a lower implication, not the deterministic boundary upper transferred to samples.

The invisible-power-rank conjecture 130 says h=0 whenever \(I_p^\infty\) is zero a.e. (indeed whenever its dimension is ≤3). Our fixed analytic carriers have \(I_p^\infty=0\) everywhere, so **that conjecture in this explicit family is equivalent to** D_m(R)=o(RlnR) for its deterministic measure portion, by (1). The conjecture for all manifolds would establish this in every dimension m≥2. Conversely if even one dimension's finite Danzer–Rogers piercing has unavoidable positive leading log coefficient, this one completely analytic manifold law would refute the conjecture; no nonanalytic flat scatter would be needed. In m=2 the test is especially strong: the carrier lies in only R⁴, codimension two, no invisible second jets, and every rotated planar ellipse is represented exactly. This is related to, but is not, the original free ordinary 3D ball questions.

## 6. From little-o finite piercing to little-o global Danzer growth, and conversely

We spell out the growth implication without needing an unstated regularity assumption on a function g in a Danzer equivalence. A Danzer set in R^m is a locally finite set meeting every compact convex body of volume one. Its growth is the number of points within distance T of the origin, measured by a Euclidean ball or a comparable cube.

Suppose D_m(R)=o(RlnR). For j≥2 partition the cube annulus \(Q_j\setminus\operatorname{int}(Q_{j-1})\), \(Q_j=[-2^j,2^j]^m\), into the fixed 4^m−2^m axis cubes of side \(2^{j-1}\) given by the outer 4-grid minus the inner 2-grid. On each such cube S place a scaled unit-cube convex piercing net that hits all convex bodies contained there of volume ≥v_*, for a small fixed v_*>0 chosen below. It has at most \(D_m((2^{j-1})^m/v_*)=o(2^{jm}j)\) points. Also place a finite piercing net for bodies of volume≥v_* in the base cube Q_1.

Given any compact convex body K of volume one, let M=max_{x∈K}||x||_∞, achieved at v∈K. If K lies inside Q_1 it is hit there. Otherwise \(K'=(3/4)v+(1/4)K\subset K\) has volume 4^-m and lies in the norm annulus \([M/2,M]\): in a coordinate attaining ±M at v, each point of K' has the same sign and magnitude≥M/2, while all coordinates have magnitude≤M. Choose j with \(2^{j-1}<M\le2^j\). That annulus is contained in the union of at most two of the dyadic cube annuli (and possibly the base cube for small j); it is covered by at most a fixed number C_m of the above cubes and the base cube. Intersect K' with these convex cubes. At least one compact convex intersection has volume≥4^-m/C_m. Fix v_* no larger than this positive constant. The relevant planted finite net hits it, hence hits K. This is a true Danzer set; local finiteness follows because shell cubes are separated from the origin at increasing radii (overlapping finite boundary assignments are harmless).

Its growth is at most the sum of the shell counts up to radius-logarithm j=log₂ T+O(1), hence o(T^m ln T). To check the little-o, given ε>0 bound every large j term by ε 2^{jm}j, sum the geometric series, and let ε↓0 (finitely many early shells contribute O(1)). No monotonicity beyond the definition of D_m is used. If a global Danzer set has growth o(T^m ln T), conversely take a cube of side \(R^{1/m}\), restrict the set to it, and scale to the unit cube. Every convex K of volume≥1/R expands to volume≥1 and contains a compact convex body of volume exactly one (homothety inside it), so the restricted set hits it. The count is o(RlnR). Thus the little-o finite and global growth properties are exactly equivalent, as is the corresponding O-linear pair by the same argument.

For context and provenance, [Pach and Tardos, Piercing quasi-rectangles — On a problem of Danzer and Rogers](https://doi.org/10.1016/j.jcta.2012.03.011) describe the classical linear finite rectangle-piercing question and prove Θ(RlnR) for quasi-rectangles; their bent regions are not the actual quadratic ellipsoids or convex sets used in this bridge. [Solomon and Weiss, Dense forests and Danzer sets](https://doi.org/10.24033/asens.2303) prove the finite/global connection in a general growth-rate form and obtain the classical O(T^m lnT) global upper. The deduction above is an elementary self-contained shell proof for the exact little-o form needed here. Proving the unrestricted area-law invisible-rank conjecture would therefore yield a sublogarithmic improvement over that classical upper in every dimension, not merely another restricted geometric net theorem. It would not by itself yield the sought O(T^m) Danzer set.

## 7. Independent controls and limits

The native arithmetic replay works in rational symmetric matrices with the Frobenius Euclidean inner product (isometrically the stated real R^{d_m}). It checks exact stereographic sphere and inverse identities, the invertible map between homogeneous Q and actual spherical powers across several dimensions, positive radius and exact open/closed signs for true rotated ellipsoids, arbitrary actual ball inverse Q including nonconvex quadratic examples, and the finite second-jet zero criterion via polynomial coefficients. It also checks exact physical lower-face projection representatives for negative quadratic directions, plus dyadic shell homothety bounds. These are independent controls of the exact geometric bridge; they do not claim any new Danzer upper bound or a proof of the preceding conjecture.
