# C6: convexification certificate for two-sided kinetic edges and reciprocal independence for arbitrary local banks

This is a generalization in application, and an alternative constructive proof of the two-sided outerplanarity obstruction c6-kinetic-symmetric-intersection. Here the local banks may differ arbitrarily and reciprocal pairs need not have the same labels.

## 1. Sparse supergraph from one convexification sweep

Take any distinct real abscissas b_1<...<b_k and arbitrary real β_b,γ_b, and kinetic heights
\[
 H_b(v)=b^2v^2+\beta_b v+\gamma_b.
\]
Fix any real cut v_0. Write E_- (respectively E_+) for the pairs occurring as strict lower hull edges at any v<v_0 (respectively v>v_0). Consider the auxiliary two-parameter heights \(H_b(v,y)=b^2y+\beta_bv+\gamma_b\).

For any pair, all conditions that other points lie strictly above its secant are linear inequalities in (v,y), so its strict exposure region is convex. If it occurs at v_1<v_0<v_2 on the parabola y=v², it occurs strictly at the convex combination with first coordinate v_0 and second coordinate y_*=v_0²+(v_0−v_1)(v_2−v_0)>v_0². Thus E_-∩E_+ is contained in the union graph J of strict lower hull edges for the fixed-v_0 auxiliary heights
\[
 b^2y+d_b,\qquad d_b=\beta_b v_0+\gamma_b,\qquad y\ge v_0^2.
\]

In this auxiliary family the lower hull vertex set only grows with y. The endpoints are permanent vertices. For an interior label b, being strictly below every chord through a<b<c is the criterion for being a strict lower hull vertex. The chord residual is
\[
 d_b-\operatorname{lin}_{a,c}(d_a,d_c)(b)
 -y\, (b-a)(c-b).
\]
Every such residual is strictly decreasing in y. Hence the insertion threshold of b is
\[
 y_b=\max_{a<b<c}\frac{d_b-\operatorname{lin}_{a,c}(d_a,d_c)(b)}
 {(b-a)(c-b)}.
\]
The criterion follows also from the one-dimensional lower convex hull construction: all chords joining points on opposite sides of b must lie above b iff the slopes from the left to b are strictly less than the slopes from b to the right; a slope strictly between the largest left slope and the smallest right slope is a supporting-line slope.

Computationally, insert each vertex at its threshold, starting at y≥v_0²; process tied thresholds in one group. Strict lower edges only join consecutive active hull vertices. At the instant of a tied insertion there is weak collinearity, and an edge containing such an inactive collinear point cannot be strict; no extra strict edges appear only at the event. Consequently J is explicitly obtainable from O(k³) arithmetic threshold comparisons and a path refinement, with at most 2k−3 edges: starting from the edge on the two endpoints, each insertion replaces one edge by two edges and adds at most two new edges to the accumulated graph. Simultaneous insertion only decreases that bound.

Also J is noncrossing. If a<b<c<d and ac occurs strictly at some y_1, that time has c as strict hull vertex and b is not one. If bd occurs strictly at y_2≥y_1, then c is still a hull vertex and cannot lie between two consecutive hull vertices b,d, contradiction. Reverse the order of y_1,y_2 for the other contradiction. Thus J is outerplanar, hence three-colorable, and E_-∩E_+ is contained in an explicitly computable outerplanar graph. This proof does not require general position or generic time.

## 2. Arbitrary different banks, different pairs

Suppose m distinct macros are ordered on one real axis. Each macro i has its own bank of k labels with heights of the displayed form (abscissas and coefficients can vary arbitrarily between macros), with its parameter at another macro j equal to the real macro coordinate u_j. Equivalently any independently chosen nonconstant affine reparameterization is permitted, since its square leading coefficient is a common positive factor times b²; rescaling the entire local height by a positive factor returns the displayed form. For each unordered macro pair, designate a 2+2 hyperedge whenever the two chosen local pairs are each strict lower hull edges at the parameter of the other macro.

For each macro cut at its own u_i. The ambiguous pair graph E_-∩E_+ has an independent set of at least s=ceil(k/3) labels by its outerplanar supergraph J. Among these labels, every exposed pair is exposed on at most one side of the cut. Color every possible pair red or blue according to that unique side, assigning either color arbitrarily to a pair never exposed. Define
\[
 r=1+\lfloor\log_4 s\rfloor.
\]
By the elementary two-color Ramsey bound \(R(r,r)\le\binom{2r-2}{r-1}\le4^{r-1}\), there are at least r labels of one pair color; in that subset every exposed pair points to the same side of the macro cut. The cited finite Ramsey bound follows from the recurrence R(p,q)≤R(p−1,q)+R(p,q−1) and boundary R(1,q)=R(p,1)=1, so no nonconstructive external assumption is needed.

At least ceil(m/2) macros have the same chosen direction. Retain their homogeneous subsets and discard all other macros. Between any two retained macros, one local direction points away from the other macro, so no reciprocal designated 2+2 hyperedge is wholly retained. Therefore
\[
 \alpha_{\rm designated}\ge \left\lceil m/2\right\rceil
 \left(1+\left\lfloor\log_4\lceil k/3\rceil\right\rfloor\right)
 =\Omega(m\log(2+k)).
\]
Unlike the earlier identical-bank same-edge obstruction, this allows all reciprocal pairs, different banks, and individual affine parameter changes. Unlike the special geometric-sequence model c6-geometric-kinetic-complete, it guarantees only a logarithmic local subset, not a positive fraction. It does not bound the independence number of the full geometric polytope when other facets occur. Nor does it rule out a polynomial saving in the designated hypergraph itself when k grows polynomially with total N.
