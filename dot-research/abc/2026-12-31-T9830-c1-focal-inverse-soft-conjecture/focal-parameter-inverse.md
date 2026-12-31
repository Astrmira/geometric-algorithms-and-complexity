# C1: Smooth area hardness can only charge infinitely flat curvature-sphere loci

This is a structural inverse assembling 113/114 with an independent differential-geometric compression theorem. It identifies where any leading-log hardness of a smooth area law would have to live; it does not assume that such surviving loci cause hardness. The associated Hessian-nullity conjecture is deliberately kept separate.

## 1. Sharp mass-budget statement

Let S be a C∞ embedded two-dimensional surface in R³ (countably charted), and μ a compactly supported probability absolutely continuous relative to its surface area. Let Σ denote the following **singular zero locus** on S:
- umbilic points not belonging to the interior of the umbilic set;
- nonumbilic points for which at least one principal curvature has zero derivative along its own principal direction, but that derivative is not identically zero on any neighborhood of the point within the nonumbilic chart.

The condition is independent of orientation and the labeling of the two principal directions. The nonumbilic set is open, its principal line fields/curvatures are smooth locally, and the condition of a locally identically-zero directional derivative is open; thus S\Σ is open and Σ is Borel. Put p=μ(Σ). For the leading full-log coefficients of true open (equivalently closed) ordinary ball strong nets in R³,
\[
 h(\mu)\le p,qquad h_{\rm iid}(\mu)\le p\quad\text{almost surely}. \tag{1}
\]
Here h(μ)=limsup_{R→∞} τ^μ(R)/(R ln(2+R)), and the iid coefficient uses the directed large-R limit of the eventual all-prefix/all-threshold maxima as in 113. The coefficient one in (1) uses the already proved sharp finite ball threshold profile in main, paper/geometric-transversals/chapters/09-switch.tex, thm:profile at b=1 (same source as packet 78). With only the usual VC upper one gets the analogous bound with its absolute constant; the localization result is independent of sharpness of this input.

Proof. On every nonumbilic p outside Σ, each principal self-derivative is either nonzero at p (hence bounded away from zero on a sufficiently small compact chart) or identically-zero on a neighborhood. Take a compact local C∞ curvature-line rectangle satisfying the assumptions of 114. On every umbilic point outside Σ a neighborhood is entirely umbilic. The Codazzi identity gives locally constant common principal curvature, so locally the surface lies on a sphere or plane: with n a local normal, λ common curvature, n_i=−λX_i, and therefore λX+n constant when λ≠0, or n constant when λ=0. Such area-supported restrictions have the linear strong-net bound for ordinary balls (actual planar disks or spherical caps; spherical caps are halfspaces on the fixed sphere, whose primal point nets are linear). This is the standard sphere/plane case already used in the earlier analytic mixture theorem 71, including the finite-to-measure transfer via compactness. Their iid arbitrary finite stocks have the same bound.

The open complement S\Σ can thus be covered by countably many compact local charts of these types; partition its μ law into countably many Borel chart restrictions. For any finite collection of components with union carrying all but ε of that conditional law, their h and h_iid vanish by 114 or the sphere/plane bound. The remaining ε-mass uses the ordinary VC O(Rln R) theorem. For a target mass threshold, split between the fixed finite count of chosen components and the ε-tail, e.g. give the tail half the threshold and divide the other half among chosen components; the finite-component contribution is still o(Rln R), and tail coefficient O(ε). For iid the corresponding component subsequences are iid under conditional laws, with SLLN proportions; eventual all-prefix statements apply to those increasing subsequences, and the same finite component splitting with rounded integer thresholds works (small bounded k is directly o(Rln R) in the directed large-R limit). Sending ε→0 proves the normalized good-law h=h_iid=0. Compact supports of restricted chart laws are available by taking the closed chart rectangles; the remaining law's support is contained in the original compact support.

For general p now sharpen the mass budget by dividing good and Σ thresholds asymmetrically. For fixed δ∈(0,1), any ball of mass≥1/R has good mass≥δ/R or Σ mass≥(1−δ)/R. Hitting the good normalized law at R_good=(1−p)R/δ costs o(R ln R). Hitting the Σ normalized law at R_bad=pR/(1−δ) costs at most (1+o(1))R_bad ln(2+R_bad), by the sharp finite 3D-ball upper passed to probability laws exactly as in 78. The union hits original true balls; dividing and taking limsup gives ≤p/(1−δ), then δ→0.

For iid, let N_good,N_bad be actual label counts of the two fixed measurable sets, with proportions→1−p,p almost surely. Buy good-label nets at k_good=ceil(δ k) and bad-label nets at k_bad=ceil((1−δ)k), ignoring a purchase if threshold exceeds that substock. If neither part is heavy, total count is at most ceil(δk)+ceil((1−δ)k)−2≤k−1. For p∈(0,1), whenever R=N/k tends large, N_good/k_good is comparable to R with fixed δ,p; the eventual directed h_iid=0 good-subsequence bound yields o(Rln R) uniformly in the required prefix and threshold limits. The bad quotient N_bad/k_bad≤(p+o(1))R/(1−δ); its sharp universal bound gives leading coefficient at most p/(1−δ). (Bounded bad quotients use a bounded net cost and do not affect the large-R leading term.) At p=0 or1 discard the null part a.s.; those two cases already follow from the good-law result or the universal upper. This proves (1).

## 2. A density-zero derivative lemma with full-order jets

Let F be any scalar C∞ function on an open R^m chart, and E={F=0}. At every Lebesgue density-one point z of E, every derivative of F is zero. Indeed if a finite-order derivative is nonzero, take the first nonzero Taylor order q. The rescaled Taylor polynomial is a nonzero homogeneous polynomial P_q, and F(z+r v)/r^q→P_q(v) uniformly for v in the unit ball. The zero-family proportion is bounded by the volume proportion of {|P_q|≤ε} for all sufficiently small r. A nonzero real polynomial has zero set of Lebesgue measure zero (elementary induction on dimension using Fubini and univariate roots), so this upper proportion tends to zero as ε↓0, contradicting density one. This argument also applies to the finitely many entries of a smooth tensor, if their common zero set has density one. By Lebesgue differentiation and area absolute continuity, the zero sets in section 1 are supported, up to μ-null sets, at points where the relevant defining function or tensor is flat to **every** derivative order, not merely its first jet.

## 3. Nonumbilic flat ridges compress the curvature-sphere parameter image to upper box dimension at most one

Use a fixed smooth curvature-line chart on a compact interior rectangle, with K the x-principal curvature, n the local normal. Define the homogeneous curvature-sphere map
\[
 \Phi_x(x,y)=\big(K,\ U=KX+n,\ V=K|X|^2+2n\cdot X\big)\in\mathbb R^5. \tag{2}
\]
It is defined and smooth even at K=0. At every actual point it gives the genuine sphere/plane equation K|X|²−2U·X+V=0 with gradient −2n; in particular it is not an arbitrary polynomial surrogate. Differentiating by x exactly, by Weingarten and n·X_x=0,
\[
 \partial_x\Phi_x=(\partial_x K)(1,X,|X|^2). \tag{3}
\]
This is the local identity behind the channel theorem 114. At every density-one point of the zero set of ∂_xK, section 2 implies all derivatives of ∂_xK vanish. Hence all derivatives of Φ_x whose multi-index has positive x-order vanish there, by (3) and Leibniz. Call this full-jet ridge set E_x; up to surface area null sets it carries all zeros of the self-derivative (including the singular non-open ones).

Let A ⊂ E_x be any compact subset of this fixed chart interior. Then the joint image
\[
 \{(y,\Phi_x(x,y)):(x,y)\in A\}
\]
has **upper box dimension at most one**, and for each fixed y its compact single-leaf Φ_x image has upper box dimension zero.

Proof: fix any positive integer m. Partition the compact coordinate rectangle into cells of x-side r and y-side r^m. There are O(r^{−m−1}) cells. For any two A points in one cell, apply Taylor through degree m−1 to Φ_x at the first point, with uniform derivative bounds on a compact neighborhood of the chart. Every nonconstant term containing Δx vanishes by the full-jet property; all nonconstant pure y terms have total size O_m(r^m) since |Δy|≤r^m. The remainder is O_m(|Δ(x,y)|^m)=O_m(r^m). The same diameter bound trivially holds for the y coordinate. So the joint image is covered by O(r^{−m−1}) balls of radius C_m r^m. This is an all-small-r bound, giving upper box dimension ≤(m+1)/m; send m→∞. If y is fixed use only O(r^−1) horizontal cells, no pure y terms, and obtain upper box ≤1/m for every m. This controls the whole image of the compact set, not just an almost-everywhere local dimension or a liminf along selected scales. The y-direction version holds symmetrically. One may also take fixed compact chart closures contained in coordinate domains; all Taylor segments remain in a chart rectangle on which the uniform derivative bounds hold.

Thus singular ridge mass, even if spread over a positive area subset of a chart, is associated to an at-most-one-dimensional curvature-sphere pencil image after recording the transverse coordinate, and a zero-dimensional image within every individual principal leaf. The non-open ridge case need not have a single exact curvature sphere per leaf; (3) is flat only on the density-point set. No false channel identity on the gaps is inferred.

## 4. Flat umbilic loci collapse the entire sphere parameter image to upper box dimension zero

At an arbitrary smooth chart, including umbilic points where no principal coordinate system is assumed, let S_shape be the shape operator and λ=(tr S_shape)/2. Put A=S_shape−λ I, the trace-free shape tensor. At density-one points of its zero set every derivative of its coordinate entries is zero by section 2. Codazzi, contracted on a surface, gives div S_shape=grad(tr S_shape)=2 grad λ, and div(λ I)=grad λ. Therefore
\[
 \operatorname{grad}\lambda=\operatorname{div} A. \tag{4}
\]
All positive-order derivatives of λ at such a point are zero: its first derivatives are linear combinations of A's first derivatives and entries with smooth chart/metric coefficients by (4), and repeated differentiation retains factors of jets of A.

Define the genuine homogeneous curvature-sphere map using λ,
\[
 \Phi=(\lambda,\ \lambda X+n,\ \lambda|X|^2+2n\cdot X).
\]
At all actual points the selected equation passes through X with gradient −2n, regardless of whether it osculates in every direction; at umbilic points it is the common curvature sphere/plane. In any chart direction,
\[
 \begin{split}
 \partial_i(\lambda X+n)&=(\partial_i\lambda)X
                         -dX(A\partial_i),\\
 \partial_i(\lambda|X|^2+2n\cdot X)&=(\partial_i\lambda)|X|^2
                         -2X\cdot dX(A\partial_i).
 \end{split} \tag{5}
\]
Use Weingarten n_i=−dX(S_shape ∂_i), including λ=0. At flat umbilic points, (4),(5) imply **every strictly positive derivative** of Φ vanishes. For any compact subset of such points in a fixed interior chart, Taylor with all positive jets zero gives |Φ(p)−Φ(q)|≤C_m |p−q|^m for every fixed m and sufficiently close points on this compact set. Cover the chart by O(r^−2) squares of side r; the image diameters are O_m(r^m). Upper box dimension is at most 2/m for all m, hence zero. This includes zero curvature and does not normalize by λ.

The maps in sections 3 and 4 are different restrictions of a common actual curvature-plane/sphere parameter principle. Area law absolute continuity, chart countability and inner regularity allow the relevant positive-mass full-jet sets to be exhausted in measure by compact subsets, so these dimension statements constrain the geometric carriers of the whole possible hard mass in (1). They do not imply that the support itself has dimension one/zero: the compression concerns the focal sphere parameters, and the actual surface coordinates may still carry two-dimensional area. Nor does zero-dimensional parameter image imply zero parameter entropy under arbitrary fine rescalings or guarantee a net by itself.

## 5. Consequence and limit

For a fixed smooth area law, any positive leading coefficient h or h_iid must be paid for by positive mass in the singular ridge/umbilic loci of (1). Almost every such point has genuinely infinite-order freezing of the appropriate curvature-sphere parameters in the corresponding principal direction, or all directions at an umbilic point. An open patch of exact channel identity or an open spherical/planar patch contributes nothing. A finite nonzero-order generic ridge set with zero planar area cannot support the obstruction under an area density.

The packet identifies a precise differential inverse; it does not prove that the surviving singular loci actually realize a positive coefficient, nor a universal theorem for arbitrary C² surfaces or singular laws. This is complementary to the prior true zero-dimensional curve hardness (78), whose measure is not area absolutely continuous, and to the measure-scenery conjecture. The separate conjecture note explores whether rank deficiency of focal contact, rather than arbitrary infinite-order flatness, is the decisive obstruction.
