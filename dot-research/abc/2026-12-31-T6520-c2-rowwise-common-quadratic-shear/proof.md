# C2: rowwise common exact quadratic projection for horizontally dispersed shallow near-line marks

## 1. What this proves, and what is still missing

Fix one real normalized physical cube with coordinates in [-1,1]. Consider a single actual open-ball row with positive normalized score
\[
 f(u)=z-\alpha x-\beta y-\kappa\|u\|^2-\tau>0,
 \qquad 0<\kappa\le1/1000,\quad |\beta|\le2 .
\]
Let its m distinct marked actual hit labels satisfy
\[
      0<f(u)\le\sigma\kappa,\qquad |y-m_*x-b_*|\le w\le\sigma,
\]
where \(\sigma\) is sufficiently small in terms of fixed \(\rho\in(0,1/4)\). Assume any closed x-interval of length ρ contains at most \(\xi m\) marks, for sufficiently small fixed ξ. Use a deletion budget \(s\le\zeta m\) with sufficiently small fixed ζ. There is then a constant \(c_\rho>0\), independent of any coordinate precision or absolute strip width, and a single scalar \(t_*\) for this row, such that for at least \(c_\rho m\) original marked labels p:

* after **any** deletion of at most s other marked labels, there is a convex combination of actual surviving row hits, excluding p, whose exact projection barycenter in
\[
                          X_t(u)=(x,y-t\|u\|^2)
\]
equals \(X_t(p)\) at \(t=t_*\);
* its true Euclidean squared variance about p is at least \(\rho^2\);
* \(|t_*|\le6w/\rho^2\). In particular the prescribed shear can be arbitrarily small and remains within the safe small-shear regime when w is small.

These statements hold simultaneously for all selected p. In the nontrivial ratio-spread case there is even a **single nonempty closed shear interval of positive length** per row on which the matching property holds for all those selected p and all permitted deletions. If the ratio spread is zero, the interval can be a single point. No assumption that the raw marked projections are collinear or that their y-errors have either sign is made.

The theorem is a purely geometric rowwise existence result for actual shallow sphere marks. If a competitor contains at most s of a row's marks besides p, simply delete those actual shared labels; all resulting bracket labels are genuine misses of that competitor. It therefore supplies exactly the competitor-exclusive brackets of the preceding quadratic-shear curvature-anchor theorem, **except that the scalar t_* is chosen per row**. A global common-shear/grouping/coding argument is still necessary for a general near-line ball bank. This packet does not assert that those per-row t_* choices agree or that their precision cost is already removed. It also does not address the absence of horizontal dispersion in the extreme spatial-comb case.

## 2. Four-dimensional virtual anchors survive all permitted deletions

Use the true feature vectors
\[
                                \Psi(u)=(x,y,z,Q(u)),\quad Q(u)=\|u\|^2 .
\]
For any subset C of original marked labels with \(|C|>5s\), there is a single fixed virtual feature vector \(v_C\) contained in the convex hull of the remaining C features after every deletion of up to s labels. Indeed every five such convex hulls intersect: their deleted-label union has at most 5s labels, so some one original feature belongs to all five. Helly's theorem in R⁴ gives a common point of the entire finite family. This argument also allows repeated feature coordinates (deletions count actual labels). For each later deletion we can choose any surviving convex representation of this same anchor, so its four feature coordinates are deterministic and do not change with the competitor.

Order marks by x, using a fixed tie-break. Take the first floor(m/8) and last floor(m/8) labels as endpoint sets, and choose their virtual feature anchors A,B. Let C_mid be the central ranks from ceil(m/4) through floor(3m/4). With \(\xi<1/32\) and sufficiently large m, every p in C_mid has its x-coordinate separated by at least ρ from both virtual x-coordinates x_A,x_B, on their opposite sides. To see this, if a central rank and a near-endpoint rank were within ρ, their intervening ranks would already exceed ξm, violating horizontal nonconcentration. Convex averaging cannot move x_A or x_B beyond their endpoint set's x range.

We will always choose the virtual endpoint and quantile sets below to have more than 5s labels, by taking ζ sufficiently small (e.g. ζ<1/1000 for all sufficiently large m). The central p to be represented belongs to none of those sets.

## 3. Any virtual bracketing chord with distant mean x-values has positive quadratic variance

Consider any two virtual feature vectors represented by true surviving marks of this one row, with mean x-values on opposite sides of p at distances at least ρ. Form their unique convex interpolation with x-coordinate x_p. Flatten both virtual representations to a single convex combination of actual surviving labels. Write \(\bar u=\sum\omega u\), \(\overline Q=\sum\omega Q(u)\) for it, and
\[
                 d=\overline Q-Q(p),\qquad
                 n=\bar y-y_p,\qquad V=\sum\omega\|u-p\|^2.
\]
The weighted actual mean x equals x_p, and Jensen's inequality on the two endpoint groups gives \(V\ge\rho^2\) from their projected x variance alone (the product of the two opposite mean distances). Because every combined mark and p obey the same strip, \(|n|\le2w\).

The **true sphere score identity** for the combined marks is
\[
                       \bar z-z_p=\kappa d+\beta n+(\overline f-f(p)).
\]
The final term has magnitude ≤σκ. Expand \(d=V+2p\cdot(\bar u-p)\). The x displacement is zero, the above formula gives z displacement, and coordinate bounds are one. Therefore
\[
            (1-2\kappa z_p)d\ \ge\ \rho^2-12w-2\sigma\kappa .
\]
Choose σ sufficiently small relative to ρ². The coefficient lies between 0.998 and 1.002, so **every such virtual chord** has
\[
                                   d\ge\rho^2/3>0.              \tag{1}
\]
Also d≤3 since \(\overline Q\le3\) and \(Q(p)\ge0\). The ratio \(r=n/d\) belongs to \([-6w/\rho^2,6w/\rho^2]\). This bound uses real sphere powers of the underlying marked labels, not a fitted planar curve or an assumed exact quadratic physical surface.

These facts continue to hold for representations after deletion: the virtual feature coordinates themselves are fixed, while their representation by surviving actual marks always respects the same original bounds and mean x separation.

## 4. Curvature-ratio quantiles and two robust virtual extreme anchors

Let \(Y_{AB}(x)\), \(Q_{AB}(x)\) denote the affine interpolants of the y and Q feature coordinates of A,B as functions of x on their span. For every central actual mark define
\[
   d_p=Q_{AB}(x_p)-Q(p)>0,\quad
   n_p=Y_{AB}(x_p)-y_p,\quad r_p=n_p/d_p .
\]
By §3 \(d_p\ge\rho^2/3\). Sort the central labels by r_p. Choose their lowest quarter and highest quarter as two disjoint sets C_lo,C_hi, and choose their own fixed virtual anchors (denote the feature vectors by \(C_-,C_+\)). They each have size about m/8, enough for the robust anchor construction of §2. Retain for consideration only the middle half of the central labels in this ratio ordering, so each candidate p is outside all four virtual-anchor sets.

Evaluate \(d_C=Q_{AB}(x_C)-Q_C,\ n_C=Y_{AB}(x_C)-y_C\) at either central virtual anchor C. These are affine functions of its feature coordinates. A convex representation in that quantile set gives \(d_C\ge\rho^2/3\), and
\[
            r_C=n_C/d_C
                 =\frac{\sum\theta_\ell d_{p_\ell}r_{p_\ell}}
                        {\sum\theta_\ell d_{p_\ell}} .
\]
Consequently \(r_-:=r_{C_-}\le r_p\le r_+:=r_{C_+}\) for every remaining candidate p. The values r_-,r_+ are fixed independent of subsequent deletion.

Discard additionally those remaining p with x-coordinate within ρ of either x_C. This loses at most 4ξm marks by covering the two intervals of length 2ρ by four intervals of length ρ. For sufficiently small ξ and large m, at least m/8 candidate p remain.

## 5. Each remaining mark has a large robust interval of exact shear ratios

Fix any remaining p and one central virtual anchor C. If x_C>x_p, chord-interpolate between A and C to match x_p; if x_C<x_p, use C and B. Both endpoint mean x distances are ≥ρ by construction, and the weight θ of C in this chord is at least ρ/2 (opposite endpoint distance ≥ρ, total x span ≤2). By §3 its new quadratic variance \(d'=R_Q(x_p)-Q(p)\) is positive and at most 3. Since the other endpoint lies on the AB interpolant, elementary affine interpolation gives
\[
          d'=d_p-\theta d_C,\qquad n'=n_p-\theta n_C .
\]
Hence its ratio satisfies the exact identity
\[
         r'=\frac{n'}{d'}=r_p+
                      \frac{\theta d_C}{d_p-\theta d_C}(r_p-r_C).
\]
The coefficient in front of \(r_p-r_C\) is at least \(c=\rho^3/18\), using θ≥ρ/2, d_C≥ρ²/3 and d'≤3. With C_- this chord gives ratio at least \(r_p+c(r_p-r_-)\); with C_+ it gives at most \(r_p-c(r_+-r_p)\). Consequently the entire closed interval
\[
          I_p=[r_p-c(r_+-r_p),\quad r_p+c(r_p-r_-)]             \tag{2}
\]
is attainable by convex combinations of the two virtual chords: both chords match x_p, both have positive quadratic variance, and the ratio of the mixture varies continuously between the two actual endpoint ratios. More explicitly, for any target t between them, the linear expression \(n-td\) changes from nonpositive to nonnegative between the chords, and an intermediate convex weight makes it exactly zero. Since both true Euclidean variances are ≥ρ², the resulting mixture also has variance ≥ρ² by linearity in the convex weights. Its barycenter then matches \(X_t(p)\) exactly. All underlying real labels are surviving original row hits, and every one is distinct from p by the four disjoint anchor-set choices.

This proof works after **any** permitted deletion: substitute surviving convex representations of A,B,C_-,C_+, which have exactly the same four feature coordinates. The attainable intervals, interpolation weights and target shear are invariant; only the representations by physical labels can change.

## 6. Choose one shear (indeed one interval) for a positive fraction of all row marks

Put \(D_r=r_+-r_-\ge0\). If it is zero, every candidate p has r_p=r_- and that single t works for all. Otherwise each interval (2) has length \(cD_r\); take its middle half \(I'_p\), of length \(cD_r/2\). All these intervals lie within \([r_--cD_r,r_++cD_r]\), of length \((1+2c)D_r\). Integrating the number of covering intervals over this latter interval shows there is some t_* covered by at least a \(c/[2(1+2c)]\) fraction of the candidate \(I'_p\)'s. Since there were ≥m/8 candidates, this is \(c_\rho m\) for a positive constant depending only on ρ. For every selected label its full feasible I_p contains the common interval
\[
                             [t_*-cD_r/4,\quad t_*+cD_r/4].
\]
Every t in it therefore works simultaneously for all selected p against any deletion. All actual endpoint ratios are bounded \(|r|\le6w/\rho^2\) by §3, so in particular |t_*| obeys that bound. Taking w sufficiently small keeps this interval within the prior fixed-shear theorem's safe effective-curvature regime.

The argument makes no use of any finite-bit assumption and does not select among an absolute dyadic aspect or curvature scale list. It supplies robust **exact** sheared barycenters from arbitrary true shallow near-line row marks with horizontal dispersion, which were missing in the earlier exact-line flattening. The remaining bank-level problem is to share or encode the resulting individually chosen t intervals at sufficiently low cost, or exploit actual exterior misses between distinct-shear rows directly. If \(D_r=0\), the row can have a single exact feasible shear value of arbitrarily high precision, so a naive finite common-angle rounding does not follow.

## 7. Independent actual curved/zigzag sphere control with robust deletion

The replay constructs a genuine ordinary ball, not a fitted paraboloid, and 129 distinct real rational marks. Their x coordinates are uniform, their y coordinates have deliberately irregular small zigzag residuals from one straight strip, and their real z coordinates are found by integer-grid bisection of the actual sphere score to have strictly positive tiny normalized power. All 129 true hit signs and strip conditions are independently checked.

For a compact robust-deletion control with s=1, each of the four virtual anchors is constructed from six real four-dimensional feature points by exact Radon linear algebra. Its two disjoint positive convex representations are found by a rational nullspace calculation, checked equal in every feature coordinate, and independently verified to survive deletion of any one of their constituent labels. This is a real convex-combination robustness witness, not an approximation to the general Helly construction. The true feature values are \((x,y,z,\|u\|^2)\) from actual ball hits.

The replay checks 119 actual positive quadratic-curvature chord variances, 56 exact ratio interpolation identities and all 28 candidate guaranteed intervals. The conservative universal \(c=\rho^3/18\) bound guarantees one mark in this small example (as expected for such a pessimistic constant); computing the actual available endpoint ratios independently gives 15 distinct selected real marks sharing one nonzero rational shear and a nondegenerate shear region. All 15 exact sheared barycenters and true Euclidean variance bounds pass. Their 75 actual surviving-label convex reconstructions include one representative deletion in each anchor group per mark (each anchor was independently checked for every one-label deletion). In addition 15 concrete other ordinary balls centered near the respective selected p labels are tested against all 129 original sites, giving 1,935 actual competitor signs, and all realized bracket labels genuinely miss the tested competitor. Thus there is a real sphere exclusivity control, not just virtual feature interpolation.

This finite interface check uses exact rational geometry and a small robust-deletion budget; the theorem for general deletion counts follows from the four-dimensional Helly anchor argument. It does not establish a common shear across different rows; that remains the precise bank-level obstruction.
