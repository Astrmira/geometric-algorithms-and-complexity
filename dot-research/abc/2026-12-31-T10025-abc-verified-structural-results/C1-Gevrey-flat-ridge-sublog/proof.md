# C1: A subcritical Gevrey condition removes the non-atomic focal-ridge obstruction on nonumbilic surfaces

This is independent of the conditional-atom theorem 127. It treats even non-atomic infinitely flat curvature-sphere scatter, provided its regularity gives sufficiently few geometric channel approximations at polynomial accuracy. Every reference chart is a true ordinary sphere-envelope channel, and its actual inner spherical trace is transferred with strict power margin to the original surface. A joint empirical tiny-slab argument controls all remaining original hits. No finite-stock or unrestricted C1/C2 critical claim follows.

## 1. Theorem and precise regularity

Let X:D→R³ be a fixed smooth, injective regular curvature-line chart on a neighborhood of a compact rectangle. Its principal curvatures K_x,K_y are distinct throughout that neighborhood and n is its smooth oriented unit normal. Assume that on a slightly larger compact chart both homogeneous curvature-sphere maps
\[
 \Phi_i=(K_i,\ K_iX+n,\ K_i|X|^2+2n\cdot X),\qquad i=x,y,
\]
obey fixed Gevrey bounds
\[
       \|\partial^\alpha\Phi_i\|_\infty\le C A^{|\alpha|}(|\alpha|!)^\sigma,
             \qquad 1<\sigma<\tfrac32.                              \tag{1}
\]
This explicit chart hypothesis is primary. In particular it holds if the regular curvature-line parametrization itself is Gevrey of that order (differentiation, products, reciprocal of nonzero quantities, and analytic composition preserve a fixed Gevrey order; for these maps the metric, normal and signed distinct principal curvatures are obtained by those operations on the chart and its first two derivatives). No claim is required here about constructing Gevrey curvature-line coordinates starting from arbitrary weaker manifold data.

For any fixed probability μ=X_*(f dxdy) with integrable density f≥0, both the deterministic and iid leading full-log coefficients h,h_iid of unrestricted true Euclidean ball strong nets from 113 vanish, for open and closed balls. That is,
\[
\begin{split}
 &\lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,\\
 &\lim_{D_0\to\infty}\limsup_{N\to\infty}
   \max_{k:N/k\ge D_0}\frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0
          \quad\text{a.s.}                                         \tag{2}
\end{split}
\]
The same holds on a countable union of such compact interior charts by fixed-law mixture. In particular the theorem imposes **no atomicity** on the non-open ridge sets of 127. It does not treat umbilic portions and does not assert that σ=3/2 is a natural sharp transition. That numerical threshold comes from the number of squares in the proof.

## 2. All-order flatness gives polynomial accuracy with only polylogarithmically many squares

For a fixed direction i=x, let E_x be the density-point flat part of the zero set of ∂_xK_x. It carries all of that zero-set area up to null sets, by 115 section 2: at a density point of a smooth function's zero set all its derivatives vanish. The exact Weingarten identity
\[
                  \partial_x\Phi_x=(\partial_xK_x)(1,X,|X|^2)
\]
shows that at any p∈E_x **every** derivative of Φ_x of positive x order vanishes. The other direction is identical.

Write θ=σ−1∈(0,1/2). For a large target quotient R put q=2^{floor(log₂R)} so q≤R<2q; all approximation charts are chosen once for each such q, independently of a sample. Set
\[
                      h_q=c_0(\ln q)^{-\theta},                    \tag{3}
\]
with c_0>0 a sufficiently small fixed constant. Partition the original parameter rectangle into axis-aligned squares of side h_q. After removing a fixed thin outer chart strip no good point can lie in a truncated edge square for large q; use only full squares, each enlarged concentrically by a fixed factor 5 inside the larger chart. For every square Q meeting E_x at a retained point p=(x_0,y_0), choose any such p before the sample and define the smooth sphere coefficient section φ_Q(y)=Φ_x(x_0,y). For the present construction it is enough to use E_x itself in the chart interior; the later choice of the density core need not determine these reference sections. There are at most
\[
                    J_q=C h_q^{-2}=O((\ln q)^{2\theta})             \tag{4}
\]
squares, for both directions together after a harmless factor two.

For any fixed finite derivative count m_0 and any fixed B>0, reducing c_0 depending on B,m_0 and (1), on each enlarged square
\[
                \|\Phi_x(x,y)-\phi_Q(y)\|_{C^{m_0}}\le q^{-B}.       \tag{5}
\]
Here φ_Q is viewed as a function independent of x. Proof: for each derivative multiindex of bounded order, expand at p to degree M−1. For zero x order, compare the evaluations at (x,y) and (x_0,y); all Taylor terms with positive x power vanish, and the remaining pure-y terms cancel. For positive x order all Taylor terms vanish. With (1), the Taylor remainder in either case is bounded by
C_{m_0}(C' h_q)^M (M!)^{σ−1}(M+1)^{C_{m_0}}; the estimate follows directly from the one-dimensional Taylor formula along the line segment, multinomial expansion, and (M+m_0)!/M!≤(M+m_0)^{m_0}. Choose M a suitably small fixed multiple of h_q^{-1/θ}; using M!≤M^M gives exponential decay exp(−c h_q^{-1/θ}), absorbing the fixed-order polynomial. This is ≤q^{-B} by (3) with small c_0. The derivatives and entire enlarged square are controlled, not just evaluations on E_x.

## 3. Uniform true channel reconstruction, with the same parameter axes

We prove that the whole enlarged square admits a nearby genuine channel chart, not just that its tangent power approximates a channel. Write K=K_x,L=K_y and φ_Q(y)=(a(y),u(y),v(y)). Put
\[
                  S(y,Z)=a(y)|Z|^2-2u(y)\cdot Z+v(y).
\]
For all y, |u|²−av=1, because φ_Q is an actual original curvature-sphere section. For the original Φ_x(x,y) (rather than the section φ_Q), at each original point X the exact equalities in 127 section 3 give
\[
 S=0,\quad S_y=0,\quad \nabla_ZS=-2n,\quad
 \nabla_Z S_y=2(L-K)X_y,\quad S_{yy}=-2(L-K)|X_y|^2.                \tag{6}
\]
In (6) the parameter derivative for the original coefficients is taken at fixed x; these identities hold whether or not ∂_xK is zero. With the section φ_Q in place of the original coefficients, (5) makes the first two residuals uniformly tiny in any fixed C^m norm, and the other quantities differ by the same tiny order. This follows by substituting the bounded chart X and derivatives in the linear coefficient formulas. In particular the gradients remain independent and the last scalar nonzero.

Solve the two true equations S(y,Z)=S_y(y,Z)=0 near each (x,y) by writing
\[
                 Z=X(x,y)+\alpha(x,y)n(x,y)+\beta(x,y)X_y(x,y).
\]
At the unperturbed point α=β=0 the Jacobian of these two ambient equations in α,β for the original coefficients is diagonal with entries −2 and 2(L−K)|X_y|², uniformly bounded away from zero. For the reference section it is a tiny perturbation; derivatives in α,β on a fixed small disk are uniformly bounded, with uniformly invertible matrices near zero. A uniform local inverse/contraction argument (e.g. subtract the equations multiplied by the inverse Jacobian at zero; its derivative has norm <1/2 on a sufficiently small fixed disk and its displacement at zero is O(q^{-B})) gives a unique small solution with |α|+|β|=O(q^{-B}). Uniqueness on overlapping neighborhoods gives smooth functions throughout the enlarged square. Fixed-order derivatives of the correction are also O(q^{-B}) as long as sufficiently many derivatives were included in (5). Indeed the residual at α=β=0 is tiny in those derivatives, the implicit Jacobian inverse uniformly bounded, and repeated differentiation of the implicit equation expresses each next derivative as the uniformly bounded inverse times the tiny residual derivative plus terms containing either a lower-order correction or its derivative. This induction starts with the value estimate and uses uniform bounds on higher fixed-order coefficient/chart derivatives, all independent of the shrinking square size.

The resulting regular chart \(\widetilde X\) is C^m-close to X, uniformly at least through any prescribed fixed order m by choosing m_0 larger. It is injective on these small squares: a fixed orthogonal projection onto the original tangent plane at their center, expressed in the chart coordinates, has derivative uniformly near the invertible center derivative, so integration of the deviation from that fixed linear map along a segment gives a lower Lipschitz bound. The same holds for the perturbed chart. The model's normal is u−a\widetilde X, unit and normal by S=0 and S_y=0. Along each regular leaf y constant, differentiating this normal gives −a\,d\widetilde X, so the leaf is an exact constant-principal-curvature line. The other principal curvature remains distinct by the C² closeness to X. Equivalently the characteristic leaf is the genuine circle/line intersection of the two sphere/plane equations, as in 127, including zero curvature.

The chart \(\widetilde X(x,y)\) is not necessarily orthogonal. Its metric cross-entry \(\tilde g_{xy}\) is O(q^{-B}) with the required fixed-order derivatives, since X was orthogonal. Orthogonalize by holding a new x-like parameter ξ constant and integrating
\[
         \frac{\partial x(\xi,y)}{\partial y}=
            -\frac{\tilde g_{xy}(x(\xi,y),y)}{\tilde g_{xx}(x(\xi,y),y)},
            \qquad x(\xi,y_0)=\xi .                                 \tag{7}
\]
Uniform positivity of the denominator and smallness of the numerator give drift O(q^{-B}h_q), and the enlarged square provides room for all ξ,y in the original full square and a neighborhood. Differentiating the ODE and Gronwall yield \(\partial_\xi x=1+O(q^{-B})\) and all other fixed-order derivatives of \(x-\xi\) small (induction uses the bounded tiny derivatives of the right-hand side). Thus
\[
                    Y_Q(\xi,y)=\widetilde X(x(\xi,y),y)
\]
is a regular exact curvature-line channel chart, with channel direction ξ, satisfying, after renaming ξ to x,
\[
                         \|Y_Q-X\|_{C^3(Q)}\le C q^{-B}.             \tag{8}
\]
Use more derivatives in (5) for the intermediate C^m and ODE estimates if necessary. Its metric, shape gap, derivatives through order three, all constants in the channel equations of 114, and coordinate-speed bounds are uniform over q and Q. In particular on the **same fixed original parameter axes** we can use axis rectangle nets; we do not transfer arbitrary eccentric rectangles through a hidden non-orthogonal coordinate transformation. Construct the analogous y-channel chart on squares meeting E_y. There is no replacement of an original sample label, only an auxiliary map evaluated at its same parameter value.

## 4. Tiny-power mismatch localization and uniform slab bounds

Normalize every actual ball power as
\[
           F(Z)=a_0|Z|^2-2b_0\cdot Z+d_0,\quad a_0>0,\quad
                      a_0^2+|b_0|^2=1.
\]
The normalized d_0 is immaterial for derivative bounds. Empty/full traces outside an enlarged fixed d_0 bound on the compact chart can be ignored by one anchor. For a model square, choose \(\epsilon_q=C_1 q^{-B}\) so (8) gives \(|F(Y_Q)-F(X)|\le\epsilon_q/2\) uniformly for every query. The reference trace
\[
                         F(Y_Q)+\epsilon_q<0                       \tag{9}
\]
is an actual strict ordinary ball trace on the model (or empty if its radius squared became nonpositive). Every corresponding original point is strictly inside the original query, even if the latter was closed. An original hit not in (9) lies in the true power slab \(|F(Y_Q)|\le\epsilon_q\). The shifting does not change any power derivatives.

Every normalized true ball/plane power restricted to these nonumbilic model charts has at every point either a first coordinate derivative or a pure second coordinate derivative of magnitude ≥c>0 uniformly. Indeed at near stationarity the two pure second derivatives have the form 2G_i(a_0−tK_i) plus terms bounded by the gradient, as in 113. At exact stationarity simultaneous vanishing implies a_0=t=b_0=0, impossible. Quantitative bounded metric, distinct curvatures, bounded positions and normalization give uniform c by the same algebra/compactness. The C³ bounds give uniform Lipschitz bounds on these derivatives. For all q large, on each full small square select such a derivative at its center; it has fixed sign and magnitude≥c/2 throughout. On every coordinate segment parallel to its axis the length of \(\{|F|\le\epsilon_q\}\) is O(√ε_q) uniformly. For first derivative this follows by monotonicity; for second derivative split where the monotone first derivative has absolute size≤√ε_q (length O(√ε_q) from the derivative slope), then its two remaining monotone pieces each have derivative magnitude≥√ε_q. This establishes an actual slab area bound ≤C h_q√ε_q≤C√ε_q in each square, valid for every sphere radius/center, including plane limits. This use of nonumbilicity is indispensable; the bound fails on an arbitrary umbilic spherical reference.

Fix a bounded-density good core G (chosen later, but fixed independently of q), with f≤u. For each direction and q define Y_i^q piecewise by Y_Q on its model squares and, say, X elsewhere, and restrict the slab sets to the union D_i^q of the model squares. Use a half-open assignment on grid boundaries; closed charts provide all needed boundary values. Summing the slab estimate over (4),
\[
 \mu\{p\in G\cap D_i^q:\ |F(Y_i^q(p))|\le\epsilon_q\}
          \le C u J_q\sqrt{\epsilon_q}\le q^{-8}                    \tag{10}
\]
for all sufficiently large q, on choosing for example B=24 after (5). The class of these slab sets for each fixed i,q has growth at most (m+1)^{C_2} on any m labels, with C_2 absolute independent of q and the number of model squares. Indeed the point map Y_i^q and G,D_i^q are fixed, and the power slab is an intersection of two affine halfspace conditions on the same four-dimensional paraboloid lift of the mapped points. It suffices to allow all affine halfspaces for the bound. No growth assumption about the individual rectangle proxy choices is made.

For clarity, the iid bound needed for (10) is sharper than an additive O(log N) bound at k≈log N. Here is a many-ghost proof. If a fixed measurable range class has shatter growth ≤(m+1)^v and all its masses≤q^{-8}, draw N actual labels and an independent ghost of M=ceil(N q^4) labels. For ℓ=ceil(η N/(2q)) with fixed η>0 and q large enough, expected ghost count in any fixed range is ≤2N q^{-4}≤ℓ/4. On a bad actual event (some range has at least ℓ actual hits), one can use its chosen witness and the independent ghost, which with probability≥3/4 has at most ℓ hits there by Markov. For measurability one may include a_0=0 plane limits in this slab argument: all estimates hold for them. Whenever a slab has a hit, d_0 lies in a fixed compact interval since all mapped positions are bounded. For a specified finite subset of actual indices the closed slab conditions and compact normalized parameters form a compact feasible set; choose a measurable witness by the usual compact finite-dimensional optimization or universally measurable selection (the point maps and cores are Borel). Equivalently use the standard outer-probability VC proof. No additional restriction on parameters by their true masses is needed, because (10) holds uniformly for every normalized parameter. Condition on the combined multiset and a uniformly random split of its indices. A witness trace of total size m≥ℓ with at least ℓ actual and at most ℓ ghost hits must have at least m/2 of its indices actual. The probability for a particular subset of ceil(m/2) to be actual is at most (N/(N+M))^{ceil(m/2)}, by sampling without replacement; union over at most 2^m subsets bounds the event by (4N/(N+M))^{m/2}≤(4N/(N+M))^{ℓ/2} for q large. Union over traces gives
\[
             \Pr(\exists C: n_C\ge\ell)
                 \le 2(N+M+1)^v(4N/(N+M))^{\ell/2}.                 \tag{11}
\]
If q≤N and k≥κ ln N, R=N/k∈[q,2q), then ℓ≥(η/2)k. For the dyadic q satisfying these relations one has N/q≥κ ln N (or use a weaker factor two). The logarithm of the positive factor in (11) is O_v(ln N), whereas its negative factor is at least c ηκ ln N ln q. Thus for q above a fixed large D=D(η,κ,v) the failure is at most N^-4 uniformly, including slowly divergent q. Union over the at most 1+log₂ N dyadic q and the two directions, then Borel–Cantelli, gives almost surely eventually **at most η k** original good labels in each of the indicated slab sets for every actual query and every k≥κ ln N with q≥D (ceil differences vanish for large k). For the measure case their combined mass is o(1/R) by (10). This is the required actual hit error, not a small mean without uniform control.

## 5. Anchors and actual active pieces with uniform shrinking-square constants

We apply the inward grid-anchor construction of 113 section 6 on the **original** nonumbilic chart, which requires no ridge derivative assumption. Choose desired small mass loss ε>0 and κ>0 for the iid part. In selecting the fixed good core G of mass≥1−ε (up to harmless constant factors in ε), first truncate f as in the strong rectangular differentiation lemma 73, with ℓ_0≤f≤u. Remove a thin outer chart strip. For each direction remove the points with nonzero self-curvature derivative of absolute size below a fixed small c_2>0; this loses arbitrarily small μ mass as c_2↓0. On the zero sets remove the area-null non-flat points, so every retained point in a zero direction belongs to E_i. Finally impose the original-coordinate strong rectangle differentiation property (4) of 73 at the needed small uniform tolerance. This yields a fixed G independent of q; its selection can be made after the uniform geometry constants occurring below, by the same ordering as in 73/113.

Buy original grid anchors at side h_0=e R^-1/2; a cell of sufficient true mass is represented by one original support/sample label, with iid anchor exceptions purchased exactly as in 113. The construction costs O_\epsilon(R). Any good hit of an actual missed ball has original |grad F|≤C h_0 and neither pure Hessian entry less than a fixed negative constant, by 113's gradient and negative-curvature inward moves. In addition
\[
                              F(X(p))\ge-C h_0^2                    \tag{12}
\]
at such a point: otherwise the original grid cell containing this p lies strictly in the ball by the gradient bound and the uniform Taylor quadratic remainder. That grid cell is among the purchased cells by density differentiation at p (and not empty for a nonexceptional iid hit). The constants in this argument are fixed before choosing the fine grid.

By normalization and nonumbilicity at least one pure Hessian entry is bounded positively away from zero at p; select the other direction as horizontal. There are two cases.

* If its original self derivative at p is nonzero (at least c_2), use the fixed macro cover of sufficiently small rectangles in the original chart, where this derivative is bounded away from zero and the transverse Hessian stays positive. The ridge-free finite-type proxy of 113 sections 2–5 applies. This needs only that chosen horizontal derivative condition. These fixed macros contribute a bounded count; their constants may depend on c_2 but not R.

* If its derivative is zero, p∈E_i and belongs to a square with its model Y_Q from section 3. The model transverse pure Hessian is still positive throughout this shrinking square, by (8) and uniform original Hessian continuity. Use the true shifted reference trace (9) in the channel proxy of 114 sections 2–5. The original hit either belongs to it in the common parameter coordinates, or is among the tiny slab exceptions (10),(11). Equation (9) ensures the entire proxy trace lies in the original B at all original parameter points of the square, even outside E_i.

In the second case the relative area and **relative outer rectangle error** constants can be taken uniform even as h_q→0. We justify the latter detail because merely quoting 114 with a fixed height would not suffice. The leaf ODE, finite clipping switch count, interior two-state disconjugacy and relative Markov estimates of 114 sections 3–4 depend only on the uniform bounded geometry, short macro width, positive transverse Hessian and positive metric lower bound. Their proofs give uniform constants in this family, including every horizontal component clipped by the whole square: the oscillator frequencies are bounded; the linear-system compactness/relative Markov proof uses only fixed coefficient bounds and the positive lower metric; and Gronwall chooses a fixed upper bound on macro width. Thus each vertical-interval piece of the actual reference trace has the stated area ratio |T|≥c |K|W with c>0 uniform, and endpoint TV≤C D_*/P_* as in 113 section 5 and 114 section 5, where D_* is its maximum depth, P_*≥√D_*, and
\[
                         W\asymp \min(h_q,D_*/P_*).
\]
The lower width inequality follows from the bounded-relative-Markov fraction of points at depth≥D_*/2 and the same quadratic root comparisons. These arguments hold for the shifted normalized power (9) since its derivatives are unchanged.

If an active square contains a good unhit point as above, then throughout it the original power is bounded below by −C(h_0²+h_0 h_q+h_q²)≥−C' h_q², by (12), the gradient and Hessian bounds, and h_0≪h_q. By (8),(9) the shifted reference power is no smaller than the original point power up to the stated safety margin, so the same depth bound holds. If D_*/P_*≤h_q, the endpoint TV estimate is ≤C W directly. Otherwise \(D_*/P_*\le\sqrt{D_*}\le C h_q\le C'W\). Thus
\[
                        {\rm TV}(\alpha)+{\rm TV}(\beta)\le C W      \tag{13}
\]
uniformly even for the growing number of full squares. This is why the depth anchor (12) and full-square height matter. For a selected active square include its full true trace pieces, not only a neighborhood of one hit; the depth bound uses the single good point to control the whole square. No model square without such a point need be used.

Apply 73 section 2 with any fixed ζ>0. Equations (13) and the uniform area ratio yield a bounded (depending on ζ but not q,Q) number of true model inner axis rectangles and actual outer error rectangles, with total error area ≤ζ times the piece area. When (9) is strict there is no trace on an identically zero minimum; any remaining boundary/subdivision labels are covered by the prescribed degenerate rectangles. In the original fixed-macro case use its earlier finite proxy including any isolated closed-boundary rows. Every purchased label in an inner rectangle is strictly or appropriately actually contained in the original ball, by (9) or the original proxy proof. We can use the rectangles directly in the original parameter chart, with no approximate pullback. The total number of both inner and outer rectangles for a query is O_{\zeta,\epsilon}(1+J_q). The multiplicity of original physical positive-area pieces in both collections and the fixed macros is bounded (each direction's square partition has disjoint interiors; the fixed cover has bounded multiplicity), independently of q.

## 6. Growing-proxy transfer and conclusion

We give the small modifications to 73 section 3 that allow the growing count. All pieces just constructed, in their original parameter coordinates, are actual subsets of B. For each piece T with a good point and relative area ratio c, its bounding rectangle Q_T is contained in a sufficiently small macro, so original-coordinate strong differentiation at that point gives μ(T)≥(ℓ_0/2)|T|. This works even when the model channel set only approximates the original sheet, because (9) is a strict true subset of the original query on the entire square, and the density is evaluated in the fixed original parameter coordinates. The constants c used in setting the density differentiation tolerance are uniform as just proved; fixed ridge-free macro constants are chosen before macro refinement. Therefore
\[
          \sum_{T\ {\rm with\ good\ point}} |T|\le C\mu(B)         \tag{14}
\]
using bounded overlap. This step has no dependence on q. Degenerate rectangles carry zero area, but are not silently omitted from counting actual labels.

For iid buy the generic ball nets at absolute threshold ceil(k/8) for the bad-core labels and independently for the exceptional good labels of the rectangle-occupancy lemma 73. The first cost is ≤Cε Rln(2+R) by SLLN; the second o(R) on all eventual prefixes (choose exception exponent >2). Include original anchors and their anchor exceptions, O(R). A ball missed by these with n_B≥k has a large fixed fraction of good nonexceptional labels. From (11), uniformly for k≥κ ln N and all sufficiently large q, at most k/16 good labels in each direction are lost at the mismatch stage (choose η=1/16). For each outer proxy error rectangle that contains an omitted nonexceptional good label, apply the occupancy upper bound (1) of 73 in original coordinates, summing only over pieces with such a point. By (14), the total number of further omitted good nonexceptional labels is at most
\[
          C u\zeta N\mu(B)+C_{\epsilon,\zeta} (1+J_q)\ln\ln(4+N).
                                                                        \tag{15}
\]
The first term is ≤n_B/8 after fixing ζ sufficiently small depending on κ, using the ordinary original ball bound μ(B)≤A_κ n_B/N from (3) of 73. The second term is o(k) uniformly for k≥κ ln N: by (4) and q≤N, \(J_q=O((\ln N)^{2\theta})\) with 2θ<1. Thus at least a fixed positive fraction of the original heavy hits lies in the union of actual inner rectangles for the two directions and the fixed macros. There are at most C_{\epsilon,\zeta}(1+J_q) of them.

Buy a single strong net for all axis-parallel rectangles on the original coordinate labels at threshold ceil(c k/(1+J_q)) with the constant sufficiently small. The planar rectangle theorem used in 73 gives cost
\[
                   O_{\epsilon,\kappa}(R(1+J_q)
                                  [1+\ln\ln(4+R(1+J_q))])
                            =o_{\epsilon,\kappa}(R\ln(2+R)).        \tag{16}
\]
For k≥κ ln N and large R the threshold tends to infinity uniformly, though the standard finite rectangle bound with rounding also suffices. This net hits one of the actually heavy inner rectangles of every remaining ball. All point purchases throughout are actual original labels. For k<κ ln N, τ_k≤N and k/ln(2+R)≤κ+o(1). Hence on an intersection of the probability-one events for a countable sequence of ε,κ↓0, taking the directed limit in (2) proves h_iid=0.

For the deterministic measure version buy the bad-core generic support net at mass threshold 1/(8R), and original anchors. The mismatch mass in (10) is o(1/R). Use the true area outer rectangles and original good-core density differentiation as in 73: on each actual piece with a good point the omitted good mass is at most \((\zeta+\eta/c)f(p)|T|\), with differentiation tolerance η and area ratio c, while μ(T)≥(1−η/c)f(p)|T|. The bound summed over pieces is a small fixed fraction of μ(B), independently of their growing count, by bounded overlap. Choose η,ζ sufficiently small before the final proxy count, after the uniform area ratio; the chart boundary exclusion and fixed macro sizes can be selected as in 73. A fixed positive fraction of the missed heavy mass is then in one of the O(1+J_q) actual inner rectangles, so the measure version of the rectangle net bound gives (16). The bad mass costs O(ε Rln(2+R)), and ε↓0 proves h=0.

The proof of (4),(16) uses two parameter axes and the planar rectangle strong net theorem, not a dimension-dependent heuristic. With this construction the prefactor \(J_q\) growing as \((\ln q)^{2(\sigma-1)}\) must be o(ln q/lnln q); the strict σ<3/2 assumption guarantees it. The Gevrey endpoint, arbitrary smooth flat scatter, and umbilic non-atomic focal parameters remain open here. Finite laws on even a nonumbilic analytic patch can be critical-hard; (2) concerns one fixed area-density law only, not a worst-case finite stock on that patch or laws depending on R.

## 7. Controls and provenance

This theorem uses the previously frozen true plane/ball and proxy machinery: 113 ridge-free negative/gradient anchor and positive transverse pieces; 114 exact channel Darboux and two-state valley with true inner/outer rectangles; 115 density-flat jets; 73 local rectangle occupancy and rectangle-net transfer. The growing-model reconstruction, Gevrey compression (3)–(5), uniform shrinking-square endpoint TV (13) and fixed-growth tiny-power mismatch argument (11) are the new bridges. No open problem is claimed solved outside its explicit fixed-law range.

The separate native control checks flat finite-order radial perturbations of genuine rational circular cylinders and the corresponding exact shrunken physical model ball signs. It also checks the uniform two-derivative nonflat algebra at true normalized powers on a nonumbilic cylinder, independent finite hypergeometric inequalities for the many-ghost split, and the depth-anchor-to-full-square bound on actual polynomial power charts where it is evaluated exactly. These controls do not replace the analytical Gevrey/IFT/empirical arguments.

## 8. A genuinely non-atomic Gevrey example

The theorem applies beyond the atomic-carrier condition of 127. Fix any σ∈(1,3/2) and a fat nowhere dense Cantor set A of positive length in a small angular interval. Choose integers a,b so large that 1+1/a+1/b<σ. There is a nonnegative Gevrey-(1+1/a) bump ψ supported on [0,1], positive on (0,1), with all endpoint jets zero, e.g. the product of exp(−t^(−a)) and exp(−(1−t)^(−a)) on (0,1), extended by zero. Here is a direct bound: around a positive real t choose a complex disk of radius c_a t where Re(z^(−a))≥c'_a t^(−a). Cauchy's derivative bound is n! (c_a t)^(-n) exp(−c'_a t^(−a)). Optimize the factor t^(−n) exp(−c'_a t^(−a)) to bound it by C^n(n!)^(1/a), using elementary factorial estimates. Thus the single-endpoint exponential is Gevrey of this order, flat at its endpoint, and the product has the same order by Leibniz.

For each complementary gap (l,l+w) of A in the interval place a positive bump \(\exp(-w^{-b})\psi((t-l)/w)\). Their sum g_0 is zero and flat on A and strictly positive in every gap. Indeed derivative estimates on each gap are bounded by C^n(n!)^(1+1/a) w^{-n} exp(−w^{-b}); optimize over w to gain at most C'^n(n!)^(1/b). At a point of A all jets extend by zero: for a fixed order the estimates tend to zero on gaps of widths tending to zero, and on the endpoints of any fixed gap the bump is flat. These piecewise derivative extensions are the actual derivatives, either by the mean value theorem from the adjacent gap endpoint to the point in that gap (the distance to the fixed point of A is at least the distance to that endpoint), or directly by induction. Thus g_0 is globally Gevrey of order <σ on this compact interval. Its integral g is strictly increasing, since every nonempty interval meets some open gap, yet all positive-order jets of g vanish on A.

Let r(t)=1+δ g(t) with fixed sufficiently small positive δ, and define the true surface
\[
                     X(t,z)=(r(t)\cos t,r(t)\sin t,z).
\]
The (t,z) chart is exactly curvature-line; it is Gevrey of order σ and nonumbilic for δ small in C² on the compact chart (the planar cross-section curvature remains bounded away from zero, the straight-axis curvature is zero). On A all positive derivatives of r vanish, and the angular signed curvature for outward normal is K=-1/r(t). The angular curvature-sphere map's axial U component is s=K z with ∂_z s=K nonzero there. Use the compact law with density a positive constant on A×J0 for an interior z interval J0, zero elsewhere, normalized to a probability. This is area AC. Conditional on the transverse scalar s in 127, its row distribution in t is absolutely continuous by the regular coordinate change; the function K(t) is injective on A. Thus for almost every s its angular Φ value distribution has **no atoms**, since any specific value confines t to at most one point. The angular self-derivative vanishes on A, so the whole law can contribute to the bad budget of 127, while the axial direction is an exact channel. Nevertheless this Gevrey theorem proves h=h_iid=0. The example does not require the previous special lacunarity of packet 77, and is not a counterexample to 127 (whose budget was one-sided).
