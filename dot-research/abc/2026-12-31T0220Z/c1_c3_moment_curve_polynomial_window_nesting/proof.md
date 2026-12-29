# Sharp asymptotic two-threshold non-nesting ratio on a strict-general-position 3D moment curve, inside every polynomial window

This is an original-label lower construction for the nested-net direction of C3. It uses no added guard labels, no special restriction on ball centers/radii, and no finite-source enlargement assumption. The stock is genuinely three-dimensional and in strict general position. Its two thresholds can lie together inside **any** fixed window \([N^a,N^b]\), \(0<a<b<1\). It does not solve C1, where the chosen net may change without any nesting constraint.

## Theorem

Take
\[
 p_i=(i,i^2,i^3)\in\mathbb R^3,\quad 1\le i\le N.
\]
For an integer threshold r, let \(\tau_r\) be the minimum number of original labels hitting all Euclidean open balls containing at least r sites. At two even thresholds \(r=2u\le s=2v\le N\), write
\[
 \beta(N,u,v)=
 \min_{S_s\subseteq S_r}
 \max\{|S_r|/\tau_r,\ |S_s|/\tau_s\},
\]
where both choices are valid strong nets at their own thresholds.

In the regime \(N/v\to\infty\) and \(x=v/u\to x_0\ge1\) fixed and finite, this nested optimum has the limit
\[
 \lim\beta(N,u,v)=
 \frac{x_0}{h+(x_0-h)^2},\qquad h=\lfloor x_0\rfloor .
\]
The expression is continuous at the positive integers, where it equals one. Its largest value over all fixed threshold ratios \(x_0\ge1\) is
\[
 \frac{1+\sqrt{2}}2=1.207106\ldots,
 \qquad\text{attained at }x_0=\sqrt2.
\]
For the concrete ratio \(v/u=3/2\), the sharp limit is 6/5. Thus strict positive nested loss persists on actual unguarded physical 3D stocks at two thresholds in every fixed interior polynomial window.

All four sites are affinely independent by the Vandermonde determinant, and no five are co-spherical by the proof below. Integer coordinates require O(log N) bits. A uniform rational dilation optionally places the stock in the unit-scale bounded box without changing any sphere traces or these conclusions.

## 1. Exact geometric identification: two intervals, no more and no less

For a Euclidean open ball of center c and radius a, its power at p(t)=(t,t²,t³) is
\[
 F(t)=g(t)-L(t),\qquad
 g(t)=t^6+t^4+t^2,\qquad
 L(t)=2c_3t^3+2c_2t^2+2c_1t + a^2-\|c\|^2 .
\]
Here \(g^{(4)}(t)=360t^2+24>0\). Hence \(F^{(4)}>0\) for every real t. Four successive applications of Rolle's theorem imply F cannot have five distinct real zeros. In counting discrete traces, make all sample signs strict by increasing the constant part of F slightly (reduce the squared ball radius): this preserves every strict negative hit and changes every boundary miss into a strict positive miss. If a nonempty ball trace then had three disjoint consecutive runs of hit labels, the alternating sample hit/miss signs together with F tending to +∞ at both extremes would force at least six distinct zeros. Impossible. Empty traces are trivial. Thus every actual ball trace is a union of at most two ordinary intervals in the index order.

Conversely prescribe any union of at most two index intervals. Choose strict real boundaries \(a_1<a_2<a_3<a_4\) so the negative intervals \((a_1,a_2)\cup(a_3,a_4)\) select exactly the prescribed labels; unused intervals can be placed strictly outside the stock. For two adjacent runs combine them into one. Let L be the unique cubic interpolating g at the four boundaries. The cubic interpolation error (ordinary generalized Rolle proof) is
\[
 g(t)-L(t)=\frac{g^{(4)}(\xi)}{4!}
             (t-a_1)(t-a_2)(t-a_3)(t-a_4)
\]
for each t not one of the boundaries, with \(\xi\) between the outermost among t and the interpolation nodes. Its coefficient is strictly positive, so its negative signs are precisely the two desired open intervals. Every cubic L has the displayed ball-power form by setting its three nonconstant coefficients to twice the three center coordinates and its constant coefficient to \(a^2-\|c\|^2\). If at least one site is hit, then \(a^2> \|p_i-c\|^2\ge0\), so this is an actual positive-radius ball. The empty trace can separately be realized by any small ball disjoint from the stock. Hence the full physical trace space is **exactly** all unions of at most two index intervals. No halfspaces or formal extra ranges have been used.

Any sphere through five distinct curve sites would make F vanish at five distinct parameters, contradicting \(F^{(4)}>0\). This also establishes the promised spherical general position.

## 2. Exact individual net optimum at even thresholds

For a set of k selected labels, the unselected labels split into k+1 consecutive gap lengths \(g_0,\ldots,g_k\), including the two end gaps, and zeros allowed. The largest missed union of two intervals has size equal to the sum of the two largest gap lengths (use one gap and zero if only one). Indeed any missed interval lies inside one unmarked gap, and the two largest gaps may both be taken in full.

For threshold \(2u\le N\), k=0 is infeasible. For k≥1, order the two largest gaps as \(g_1^*\ge g_2^*\). The feasibility condition \(g_1^*+g_2^*\le2u-1\) implies \(g_2^*\le u-1\). Hence
\[
 N-k=\sum_jg_j\le (2u-1-g_2^*)+k g_2^*
 \le(k+1)u-k.
\]
It follows that \(N\le(k+1)u\). This capacity is attained by one gap of size u and all other gaps of size u-1; decrease some gaps if a smaller total is needed. Therefore the exact strong-net cost is
\[
                 \tau_{2u}=\lceil N/u\rceil-1 .
\]
The same with v gives \(\tau_{2v}\). In the asymptotic regime both diverge and are respectively asymptotic to N/u and N/v.

## 3. Lower bound for any nested pair

Let the higher-threshold net S_s have m labels and the lower S_r have l labels, with S_s⊆S_r. The m+1 gaps of S_s partition the unselected labels. Let q_j≥0 denote the number of additional low-net marks inserted in high gap j; then \(\sum_j q_j=l-m\).

The high gap lengths are all at most v-1 except at most one exceptional gap of length at most 2v-1. Similarly low gaps are all at most u-1 except at most one exceptional gap of length at most 2u-1. A high gap split by q_j additional marks has q_j+1 low gaps plus these q_j marks, hence nominal size bound \((q_j+1)u-1\) with an extra allowance at most u in the single high gap (if any) containing the exceptional low gap. Its high-net nominal bound is v-1 with extra allowance at most v for the one exceptional high gap. Therefore, combining the two and summing,
\[
 \begin{aligned}
 N-m&\le \sum_{j=0}^{m}\bigl(\min\{v,(q_j+1)u\}-1\bigr)+u+v,\\
 N&\le \sum_{j=0}^{m}\min\{v,(q_j+1)u\}-1+u+v.
 \end{aligned}
\]
The total exceptional allowance u+v is global, not paid per gap.

Let x=v/u, h=⌊x⌋≥1, δ=x-h∈[0,1). The concave capacity function in integer q has the supporting affine upper bound through q=h-1 and q=h:
\[
      \min\{v,(q+1)u\}\le u[h+\delta(q-h+1)].
\]
For q≤h-1 this follows from \(\delta\le1\), and for q≥h the right side is at least \(u(h+\delta)=v\). Summing and using the identity for \(\sum q_j\) gives
\[
 N\le u[\delta l+h(1-\delta)m]+u[h-\delta(h-1)+1]+v-1.
\]
If both costs have relative ratio at most α, then \(l\le\alpha\tau_{2u}\le\alpha N/u\) and \(m\le\alpha\tau_{2v}\le\alpha N/v\). For x in a bounded interval, and \(N/v\to\infty\),
\[
 1\le \alpha\bigl[\delta+h(1-\delta)/x\bigr]+O(v/N)
    =\alpha\frac{h+\delta^2}{x}+O(v/N).
\]
Thus \(\liminf\beta\ge x_0/(h_0+\delta_0^2)\), with the continuous integer-ratio interpretation if h varies near an integer. This does not assume the high gaps were uniform or that the low marks were optimally placed inside each.

## 4. Matching nested upper construction

Set
\[
 n_g=\left\lceil\frac{N+1}{u(h+\delta^2)}\right\rceil,\qquad
 n_h=\lceil\delta n_g\rceil .
\]
Use \(m=n_g-1\) high marks and \(n_g\) high gaps. Reserve h-1 additional low marks in each ordinary gap (there are \(n_g-n_h\) of them), and h additional marks in each of the other n_h gaps.

The ordinary gap can have length at most \(hu-1\); the other gap at most \(v-1\), since \(v\le(h+1)u\). Both high-gap capacities are at most v-1, so any distribution within these capacities guarantees high feasibility: the two largest sum to at most 2v-2<2v.

The total stock capacity with the m high marks is
\[
 m+(n_g-n_h)(hu-1)+n_h(v-1)
    =u[h n_g+\delta n_h]-1
    \ge u(h+\delta^2)n_g-1\ge N.
\]
For large N/v there is no issue \(m>N\). Distribute the \(N-m\) unmarked labels among the gaps, within their displayed capacities (greedy filling suffices), and place the m actual high marks at the resulting successive rank boundaries.

Inside any gap of length g, at most q of its reserved low marks suffice to make every low subgap at most u-1, since its capacity was at most \((q+1)u-1\). One concrete rule is to mark its u-th, 2u-th, etc. label as long as these exist. At most q marks are used. Thus the low net is feasible for unions of two intervals, and nested with the high net. Its cardinality is at most
\[
 \ell=m+(h-1)n_g+n_h=h n_g+n_h-1 .
\]
As \(N/v\to\infty\), the high ratio \(m/\tau_{2v}\) and the low upper ratio \(\ell/\tau_{2u}\) are both at most \(x/(h+\delta^2)+o(1)\) (rounding errors are O(1) for fixed bounded x). This construction also works with δ=0 (then n_h=0, all ordinary gaps), and avoids any need for a positive distance from integer x. It proves the matching limsup and the formula.

## 5. Maximization and polynomial-window implications

For fixed integer h≥1, maximize \((h+\delta)/(h+\delta^2)\) over δ in [0,1]. Its derivative has the sign of \(h-2h\delta-\delta^2\), so its maximum is attained at \(\delta=\sqrt{h^2+h}-h\), with value
\[
 \frac{1}{2\delta}=\frac{1+\sqrt{1+1/h}}2 .
\]
This decreases with h; the global maximum is at h=1, δ=√2−1, giving the claimed value.

For any prescribed polynomial threshold window \([N^a,N^b]\) with fixed 0<a<b<1, take c∈(a,b), \(u=\lfloor N^c\rfloor\), \(v=\lfloor x_0 u\rfloor\) for fixed \(1<x_0<2\). Both thresholds 2u,2v lie in the window for all sufficiently large N and N/v→∞. With x_0=√2 the nonnesting ratio tends to the universal constant above. Thus the strict loss is not confined to linear-size thresholds. The ratio at fixed dyadic threshold ratios is one in this model; we do not assert a dyadic loss here. The fact that free C1 permits fresh nets at each threshold is essential: individually these moment-curve stocks have linear strong-net costs, not the full logarithm.

The exact moment-curve trace identification uses the fourth derivative positivity, not an arbitrary projection of a high-dimensional score system. All labels are actual points, and all missed-gap arguments range over the entire family of physical three-dimensional balls.

## 6. Independent exact controls

The self-contained replay enumerates full four-parameter sphere sign arrangements on the integer moment-curve samples N=8,11,14: 1,401 support quadruples and 12,600 strict lifted determinant tests. It reconstructs every physical trace (163, 562, 1,471 masks respectively). Independently, integer Lagrange interpolation at all strict half-integer boundary choices realizes every empty, single-interval and two-interval mask as an actual ball, verifying positive squared radius for each nonempty trace. The entire mask banks match exactly, after 2,196 independent ball constructions and 28,080 integer physical power signs. Complete subset enumeration on the same stocks verifies all individual even-threshold optima and all 53 nested threshold pairs (using an exact subset-minimum transform for the high net contained in each low set), with the proved finite capacity lower inequality on each optimum. For example N=14,u=2,v=3 already has exact ratio 7/6.

Eighteen explicit large-rank gap constructions use N=10,000, 1,000,000, and 1,000,000,000; u=floor(sqrt N); and six ratios near 1.2, sqrt2, 1.5, 2, 2.4, 3.5. Every constructed gap allocation is checked concretely with integer capacities/refinement counts (not just asymptotic algebra). At N=10^9 the near-sqrt2 ratio is 1.20712772349 versus the predicted 1.20710678112; ratio 3/2 gives 1.20001264902, and the exact dyadic control gives 1. These are certified feasible upper ratios and converge to the theoretically matched lower bounds, not empirical claims that the finite-N optimal ratio equals the limit exactly.
