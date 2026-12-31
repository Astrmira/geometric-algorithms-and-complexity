# C1: Ridge-free smooth nonumbilic surface area laws have no leading logarithmic ball-net hardness

This packet removes the analytic Noetherian / o-minimal hypotheses of the earlier curvature-line theorem (packet 70), on a natural generic smooth locus. It also gives a simpler treatment of the negative transverse Hessian via a genuine inward cell. Its new ingredient is a closed scalar differential equation for the **clipped** valley envelope; infinitely many clipping-mode changes cause no problem. The result is only for the ridge-free locus, not a general arbitrary C² surface theorem.

## 1. Statement and scope

Let X:D→R³ be a fixed regular injective C³ curvature-line chart on a neighborhood of a compact nondegenerate parameter rectangle D. The first and second fundamental forms are diagonal in (x,y). Choose a continuous unit normal n, with principal curvatures K_x,K_y. Suppose on the chart:
- K_x≠K_y everywhere;
- ∂_x K_x and ∂_y K_y are both nonzero everywhere.

By compactness these inequalities are bounded away from equality; local assertions can always be cut to compact rectangles. Let μ=X_*(f dx dy) be any probability with f integrable and nonnegative, without definability or bounded-density assumptions. Then for actual unrestricted Euclidean balls in R³, both open and closed,
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,
\quad
 \lim_{D_0\to\infty}\limsup_{N\to\infty}
 \max_{k:\,N/k\ge D_0}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0\quad\text{a.s.} \tag{1}
\]
In particular the result applies to arbitrary fixed area-density laws on a C⁵ embedded surface whose nonumbilic ridge-free locus carries the whole law. Indeed the principal direction fields are C³ on the nonumbilic locus. The local transverse C³ foliations give C³ curvature-line charts by local flow coordinates; cover the open ridge-free locus by countably many compact interior rectangles and disjointly assign the law to them. A finite high-mass collection plus the ordinary VC net of the remaining mass gives (1), as in the earlier restricted-law mixture lemma. Thus only an area-null ridge/umbilic exception is required in this formulation. More generally one can explicitly assume the law charges only the union of such coordinate charts. Neither the C³ chart assumption nor the derivatives of its two principal curvatures are inferred from a merely C² immersion.

We use packet 73, the local rectangle-occupancy transfer (proxy family need not be definable), to convert the geometric inner/outer approximation into (1). In particular for each fixed ε,κ>0 the eventual iid bound for all k≥κ ln N is O_{ε,κ,law,X}((N/k)[1+ln ln(4+N/k)])+C ε(N/k)ln(2+N/k)+o(N/k). All proxies below are subsets of actual balls.

## 2. Spherical identities and local finite type

Use the same true spherical-power normalization as packet 70:
\[
 F=a|X|^2-2b\cdot X+d,
 \quad (a,b)=\frac{(1,c)}{\sqrt{1+|c|^2}},
 \quad d=a(|c|^2-r^2).
\]
Thus a²+|b|²=1, a>0, and F<0 or F≤0 is the actual trace. Include a=0 at compact normalized parameter limits. Empty/full traces outside a fixed bound for |d| may be ignored, since derivatives are independent of d and a full trace is caught by any purchased label. Write G_i=|X_i|²>0. The exact mixed identity, from X_xy tangential and X_x·X_y=0, is
\[
 F_{xy}=\Gamma_x F_x+\Gamma_y F_y, \tag{2}
\]
where Γ_x,Γ_y are fixed C¹ bounded functions of the C³ chart. At a stationary point in the chart, b−aX=t n, and
\[
 F_{ii}=2G_i(a-tK_i). \tag{3}
\]
If both diagonal entries vanished, the nonumbilic assumption gives t=a=b=0, impossible. Consequently there is a fixed λ>0 such that at every sufficiently near-stationary point max_i |F_{ii}|≥4λ (decrease λ freely).

At a stationary point with F_xx=0, differentiate (3) in the following precise fashion. Away from stationarity, express F_xx=2G_x(a−tK_x)+A_x F_x+B_x F_y, with t=(b−aX)·n and fixed bounded differentiable tangential coefficients A_x,B_x from X_xx. At stationarity t_x=0 because n_x is tangential and X_x·n=0. The derivative of the tangential terms vanishes at this focal point: F_x=F_y=0, F_xx=0 and F_yx=0 by (2). Also the differentiated G_x prefactor is multiplied by a−tK_x=0. We obtain
\[
 F_{xxx}=-2tG_x\,\partial_x K_x\ne0. \tag{4}
\]
Indeed t=0 would imply a=0 and b=0. The y version is identical. Compactness of normalized (a,b), D and the nonzero ridge-free derivative assumptions gives a positive lower bound on |F_xxx| whenever F_x=F_y=F_xx=0, and positive neighborhoods in which this persists. If the compact exact focal incidence is empty, the nearby case can simply be excluded.

We now describe the local classification near a good hit p where |grad F| is small and neither diagonal entry is ≤−λ. By (3) and compactness one of the diagonal entries is ≥4λ; call that entry F_yy (interchange coordinates as needed). Choose the fixed macro rectangles sufficiently small, uniformly in normalized query parameters, so a macro containing p has F_yy≥2λ everywhere. There are two possibilities for the other diagonal entry. If |F_xx(p)| exceeds an appropriate small fixed threshold, then throughout this macro F_xx has fixed sign and absolute value ≥a_0 for some a_0>0. Otherwise compactness and (4) ensure F_xxx has fixed sign and |F_xxx|≥a_1 on the entire macro, for some a_1>0. In the latter case choose the near-stationary tolerance and macro diameters also sufficiently small that |F_x| everywhere in the macro is arbitrarily small. All constants are uniform and chosen before any later density refinement or rectangular clipping. The bounds on F_yy, derivatives through order three and Γ are uniform in both cases. This follows by finite-neighborhood compactness, since normalized derivatives are continuous in (a,b,x,y).

## 3. The clipped minimum has a finite-type ODE even with infinitely many mode switches

On any such macrorectangle I×J (or any further rectangular clipping thereof), assume F_yy≥λ>0. For each x, let m(x) be the unique minimum of F(x,y) on the closed vertical interval J. It is the stationary point when interior, otherwise the appropriate endpoint. It is uniformly Lipschitz: the strictly increasing derivative F_y with slope ≥λ and its uniform Lipschitz dependence on x imply |m(x)−m(x')|≤C|x−x'|, also for clipped minimizers by the monotone root comparison. Let g(x)=F(x,m(x)). The function g is C¹ with g'=F_x(x,m(x)). For example the two comparison inequalities using m(x) and m(x') squeeze the difference quotient between horizontal F increments at these minimizers, whose limit is F_x by continuity. In the interior m'=-F_xy/F_yy=−Γ_x g'/F_yy by (2). On the endpoint-level sets m'=0 almost everywhere, including arbitrary accumulations of switching points (a Lipschitz function has derivative zero almost everywhere on every fixed level set). Consequently |m'|≤C|g'| a.e., and
\[
 g''(x)=A(x)-B(x)(g'(x))^2\quad\text{a.e.},\qquad
 A(x)=F_{xx}(x,m(x)),\quad
 B(x)=1_{\{m\in\operatorname{int}J\}}\frac{\Gamma_x^2}{F_{yy}}. \tag{5}
\]
Here g' and A are Lipschitz, B is bounded nonnegative measurable. Importantly no bound on the number of clipping transitions is asserted or needed.

In the nonfocal class A has fixed sign with |A|≥a_0. In the focal class A' = F_xxx+F_xxy m' a.e.; |F_x| small and |m'|≤C|F_x| guarantee A' has fixed sign and |A'|≥a_1/2. Thus A is strictly monotone in the latter class. Always |A|,|A'|,|g'|,|B| are bounded by uniform geometric constants. Let y=g' and I(x)=exp(∫ B y dx)>0. Equation (5) gives (I y)'=I A a.e. Hence I y is strictly monotone, or strictly monotone on the at most two portions separated by the unique possible zero of A. It follows that g' has at most two zeros, g has at most three zeros, and on each component where g<0,
\[
 \operatorname{TV}(g)\le C D_*,
 \qquad D_*=\max_{\bar K}(-g)>0, \tag{6}
\]
because g has at most three monotone pieces. Isolated closed-ball zero-minimum rows are a fixed finite number of degenerate axis rectangles. Unlike in packet 70, one has no interval of identically zero minimum under these hypotheses.

## 4. Relative Markov without analyticity

There is a constant C, uniform under all further interval clippings K of these macros, such that
\[
 \sup_K |g'|\le(C/|K|)\sup_K |g|. \tag{7}
\]
Here is a compactness proof that fully accommodates the measurable coefficient B and all narrow axial intervals. Write ℓ=|K|≤1 (initial macros may be chosen this small), x_0 its left endpoint, and s=(x−x_0)/ℓ∈[0,1]. In the nonfocal and focal classes, respectively, put
\[
 S=|g(x_0)|+\ell|g'(x_0)|+\ell^2,
\quad\text{or}\quad
 S=|g(x_0)|+\ell|g'(x_0)|+\ell^2|A(x_0)|+\ell^3.
\]
Define U(s)=g(x)/S, V(s)=U'(s)=ℓg'(x)/S and Q(s)=ℓ²A(x)/S. They satisfy
\[
 V'=Q-LV,\qquad L(s)=\ell B(x)g'(x),
\]
with L uniformly bounded; U(0),V(0) bounded by one. In the nonfocal class Q is uniformly bounded Lipschitz by ℓ²/S≤1 and the bounds on A,A'. In the focal class |Q(0)|≤1 and its Lipschitz constant is bounded by Cℓ³/S≤C. Gronwall then gives uniformly bounded V and a uniform Lipschitz constant for V. This yields \sup|U'|≤C independently of ℓ and clipping.

We claim \inf \|U\|_∞>0. If not, along a sequence U→0 uniformly; the equi-Lipschitz V and Q admit uniformly convergent subsequences. Since U'=V, V's limit is zero via integration. The integral form V(s)−V(0)=∫_0^s(Q−LV) gives a zero limit integral for Q and hence its continuous limit must also be zero. In the nonfocal class |A|≥a_0 forces ℓ²/S→0, contradicting the definition of S together with U(0),V(0)→0. In the focal class |Q(1)−Q(0)|≥(a_1/2)ℓ³/S, by the fixed sign of A'; thus ℓ³/S→0, and |Q(0)|→0 forces ℓ²|A(x_0)|/S→0. Again all ratios in the definition of S would tend to zero, impossible. This proves the claim and (7) by undoing the scaling. In particular on a fixed fraction of every positive-depth component K of g<0, the depth d(x)=−g(x) is at least D_*/2: take one side of a maximum and use (7) to keep its depth above half on an interval comparable to |K|. This includes maxima attained at endpoints by continuity.

## 5. Uniform relative area and finite inner/outer approximation

Let J=[y_-,y_+] have length H>0. For a positive-depth component K of g<0, the true ball trace at x is one interval (up to the specified boundary convention), with endpoints α(x),β(x) clipped to J. Let w(x)=β−α, p(x)=|F_y(x,m(x))|. This nonnegative Lipschitz p equals zero at an interior minimum; at a boundary minimum it is the inward derivative. At almost every point on the boundary-minimum sets, (2) gives p'=σΓ_x g'+Γ_y p with σ=±1 depending on side. At its zero set p'=0 a.e. Therefore |p'|≤C(|g'|+p) a.e. independent of any switching count. By (6) and Gronwall, for any x,x'∈K,
\[
 p(x)\le C[p(x')+D_*],\qquad
 |m(x)-m(x')|\le C D_*. \tag{8}
\]
In the second inequality integrate |m'|≤C|g'|. Set p_*=min_{\bar K}p(x), P_*=p_*+\sqrt{D_*}. The latter is positive and uniformly bounded for the compact actual power parameter window. By (8), p(x)+sqrt(D_*) is comparable to P_* throughout K; use D_*≤C sqrt(D_*) from boundedness of D_*.

For each interior minimum, Taylor along y with λ≤F_yy≤Λ gives w comparable to min(H,√d) even with clipping: at least one side has available length ≥H/2. For boundary minimum, compare the inward root with p u+λu²/2=d and p u+Λu²/2=d, giving uniformly
\[
 w(x)\asymp\min(H,d(x)/(p(x)+\sqrt{d(x)})). \tag{9}
\]
This formula also covers the interior case p=0. The endpoint distance from m is bounded above by C d/(p+sqrt d). For each fixed p≥0 the quotient is nondecreasing in d, so all endpoint distances are ≤C min(H,D_*/P_*). By (8), m's total excursion is O(D_*), and D_*≤C D_*/P_* by boundedness of P_*. Hence the vertical span W of the entire piece's bounding rectangle satisfies W≤C min(H,D_*/P_*). On a fixed fraction of K, (7) gives d≥D_*/2, and (8),(9) give w≥c min(H,D_*/P_*). It follows that
\[
 |T|=\int_K w(x)dx\ge c,|K|W=c|Q_T|. \tag{10}
\]
The constant c is uniform even for arbitrary further rectangular clippings, as required for the strong density differentiation transfer. In particular it is chosen before that refinement.

We must also control the endpoint variation and actual omitted labels. At a nonclipped root y of the trace, λ≤F_yy≤Λ and Taylor imply |F_y(x,y)|≥c(p+sqrt d), using again the quadratic root comparisons (interior roots p=0; boundary root derivative grows inward from p). The mixed identity (2), now integrated in the vertical direction as a linear inhomogeneous ODE for F_x, yields
\[
 |F_x(x,y)|\le C\bigl(|g'(x)|+d(x)\bigr). \tag{11}
\]
Indeed start at m where F_x=g', and throughout its segment to the root F_y has constant sign, with integral of its absolute value exactly F(x,y)−F(x,m)=d. The integrating factor for the bounded coefficient Γ_x and forcing coefficient Γ_y gives (11), whether root is above or below m. Implicit differentiation bounds either unclipped endpoint derivative in absolute value by C(|g'|+d)/(p+sqrt d). Clipped endpoints have derivative zero a.e. This remains legitimate on any compact subinterval of K where d has a positive lower bound: the roots meeting the chart endpoints are ordinary nondegenerate implicit graphs extending locally and their clipping is Lipschitz; if no root is nearby the endpoint is fixed. Hence the actual clipped endpoints are locally absolutely continuous on K.

If p_*≥sqrt(D_*), integrate this derivative using denominator≥p_* and (6), obtaining ≤C D_*/p_*≤C' D_*/P_*. Otherwise integrate using denominator≥√d. Since d has at most three monotone pieces, ∫_K |g'|/√d ≤C√D_*, even if d vanishes at endpoints; the integral of √d is also ≤C√D_*. This is ≤C' D_*/P_* in the present case. Both endpoints therefore have total variation on the entire component ≤C D_*/P_*, and well-defined one-sided limits. When D_*/P_*≤H this is O(W) by the width lower bound. When D_*/P_*>H it is O_H(W), since D_*/P_*≤√D_* is uniformly bounded and W≥cH. The latter factor may depend on the **fixed final macro's** height H; unlike the area-ratio constant, the approximation-count constants in packet 73 may depend on the final finite macro cover. Thus for each final macro we have uniform TV(α)+TV(β)≤C_H W.

Apply packet 73 section 2: partition K into q equal intervals, choose the actual inner rectangle between the endpoint sup/inf in each interval, and cover ALL omitted trace labels by the lower/upper endpoint-oscillation rectangles plus degenerate subdivision rows. The total outer error area is ≤(|K|/q)[TV(α)+TV(β)]≤C_H |T|/q. Take a fixed sufficiently large q for desired relative error. Every inner rectangle is a true open subset of the original spherical trace, also valid for closed queries. Equal-endpoint rows when g=0 and the macro boundaries, if excluded from interior proxies, are a uniformly finite number of degenerate axis rectangles. Bound (5) ensures the number of components and zero rows is uniformly finite, though the minimizer may switch clipping modes infinitely often. There is no appeal to definable monotonicity or analyticity.

## 6. Anchor catches true negative transverse curvature

We justify that the remaining good hits of any missed ball are indeed in macros of the class above. This step replaces the earlier concave transverse proxy by an actual inward cell. Use an isotropic parameter grid of side h=e R^(−1/2), with e fixed sufficiently small on the selected density core. The normalized F has a uniform bound M on the Hessian, and uniform Hessian continuity on the compact parameter domain. As in packet 70's anchor argument, any good hit p with |grad F(p)|_∞>C h has an entire grid cell strictly inside the true ball within fixed index distance K_0 from its own cell. For completeness, displace by −8h times the signed coordinate direction attaining the largest absolute derivative. In the cell containing the displacement target, all offsets from that target are at most h in each coordinate. The linear power change is at most −6h|grad F(p)|_∞ (or any smaller fixed negative multiple), while the Taylor remainder is O(Mh²); a fixed sufficiently large C makes the whole cell strictly inside. The chosen core is away from the chart boundary so these displacements remain in it for small h.

Now suppose |grad F(p)|_∞≤C h but F_ii(p)≤−λ for some coordinate i. Choose the sign of that coordinate so its linear contribution is nonpositive under displacement t h, for a fixed sufficiently large t. For an arbitrary point of the grid cell containing that displaced target, the offset from the target has coordinates at most h. In Taylor about p, the linear term is at most 2C h². The quadratic term contains −λ t²h²/2, and cross/offset terms O(M(t+1)h²). Uniform Hessian continuity for fixed t makes the remaining Taylor error at most λ t²h²/8 for all sufficiently small h (decrease h as needed). Choose t large relative to C,M,λ so the sum is strictly negative. Then the whole cell is truly inside even if the original p is a closed-ball boundary hit. Its index distance is bounded by a fixed K_1. Only geometry constants determine K_0,K_1, chosen before the density core.

Truncate f and select the strong rectangular differentiation good core G as in packet 73, with ℓ≤f(p)≤u on G and mass≥1−ε; choose the differentiation tolerance small relative to the area-ratio constant c and (max(K_0,K_1)+3)², and exclude a thin outer chart strip. At fine h every grid cell within that bounded index distance of a good p has true mass ≥ℓ h²/2 by the rectangle differentiation bound applied to the bounding rectangle of p and the cell. Purchase one support/actual sample label from each occupied selected cell of mass≥ℓh²/2. There are O(R) such cells. The measure case needs no occupancy exceptions. For iid use exactly the anchor exception argument of packet 70 section 7: mark all good labels in cells of ≥k good labels, or whose bounded list of selected neighboring cells includes an empty cell; choose e with u e²≤1/16. Conditional on a label each event has probability O(e^{−c'k}), since selected cell mass≥ℓe²/(2R) and expected good-cell occupancy ≤k/16. Buying these exceptions costs O(R) eventually almost surely all prefixes/all k by the same fixed-neighbor bounded-replacement estimate and McDiarmid for k=O(ln N), and summable conditional-label union for larger k. More explicitly replacement alters only two good-cell counts by one, affecting O(k) labels at crowding threshold crossings; at most two cell emptiness flags can change, affecting at most O(1) adjacent cells, with <k good labels if not already crowded. Thus bounded difference O(k) gives exponentially summable failure for deviation R in the O(ln N) regime. Small bounded R can instead use the universal net bound. All purchases are actual labels.

Consequently every good hit of a ball missed by anchors is near stationary, |grad F|_∞≤Ch, and neither diagonal Hessian entry is ≤−λ. For all sufficiently large R this lies in the near-stationary tolerance chosen in section 2. The fixed macro containing that hit therefore has a positive transverse derivative F_yy≥λ or F_xx≥λ and one of the two finite-type classes in that section. Choose a deterministic applicable axis/type from the finite possibilities (no definability required). Call such macros active; it is harmless to proxy all macros satisfying one of these fixed sufficient conditions. They partition the parameter rectangle with only boundary overlap. Every remaining good hit lies inside their genuine pieces or degenerate rows.

## 7. Conclusion

Sections 3–6 establish every geometric/anchor hypothesis of the proxy-independent transfer of packet 73. In particular (10)'s constant is independent of the final diameter refinement, and the true inner/outer approximation covers omitted labels by a bounded number of finite rectangles, not just an assertion of small Lebesgue measure. The fixed count is allowed to depend on the final cover and desired proxy error. The only VC estimate in the transfer is for the original ordinary ball class. It handles arbitrary densities and sample-selected true queries, even after arbitrary infinitely oscillatory clipping modes. The conclusion (1) and the stated quantifiers follow exactly from that theorem. To pass to countably many charts, take a finite collection carrying all but ε of the law, use their normalized restriction nets at threshold 1/(fixed count times R) or the corresponding integer absolute threshold, and a generic VC net for the ε tail. For iid the chart subsequences are iid under their corresponding conditional laws and SLLN gives the proportions; any component contributing enough labels is handled by its eventual all-prefix/all-k theorem. Finite component terms remain little-o after fixed rescaling, and the tail bound is C εRln(2+R); ε→0.

This proves a generic-smooth analogue of the analytic transverse-valley theorem, not an arbitrary nonanalytic extension. In particular positive mass carried by a smooth ridge set where ∂_iK_i=0 can invalidate the finite-type classification (4); the proof neither declares such mass negligible nor substitutes a planar approximation for its true spherical powers. The closed-form ODE and negative-curvature anchor isolate precisely where this obstacle remains.

## 8. Independent exact controls

The replay uses degree-three rational Taylor jets. In fifteen actual off-axis inverted torus sites it verifies the curvature-line identities, unit normal and Weingarten derivative, and the true focal sphere cubic identity. These are deliberately **Dupin zero-derivative controls**, not ridge-free evidence: inversion preserves that the self-principal curvature derivative vanishes. For genuine nonridge controls, eighteen polynomial graph germs with diagonal distinct Hessian and two nonzero pure cubic jets give 36 actual focal spheres, of which 24 have positive other transverse derivative. At each origin the parameter plane has identity metric and zero first metric derivatives, so the two principal curvature directional derivatives are precisely the pure third normal jets. Converting to local curvature-line coordinates with the same initial tangent does not change the third spherical-power derivative: gradient and the corresponding Hessian row both vanish, so all chain-rule acceleration/jerk corrections vanish. Mixed cubic graph coefficients are nonzero and checked focal identities are exact.

Separately six non-spherical synthetic vertical quadratic families with alternating polynomial valleys and 82 clipping transitions verify the algebra of (2),(5),(8) at 176 parameter locations, including arbitrary vertical positions. This is only an independent scoped differential-algebra control; the analytical argument for unbounded or infinitely many mode switches and the actual ball-net theorem is the proof above, not empirical extrapolation.
