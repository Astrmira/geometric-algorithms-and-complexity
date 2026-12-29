# Near-rank-one precision collapse: a simpler extreme-aspect theorem including angular clusters

For B-bit rational planar stock points let D=2^B. Consider any actual ellipse whose positive definite quadratic equation, after dividing by its positive y² coefficient, is
   y² + γx² + 2βxy + Cx + Fy + E <0   (or ≤0),
   γ>β².                                                (1)
If γ+2|β|≤2^{−200(B+1)}, then every such actual trace, regardless of center, size or remaining coefficients, belongs either to a class of at most three intervals in one fixed stock order, or to the unions of at most two open halfspace traces on the lift (x,y,y²). Consequently the whole class admits O(R) primal strong nets and O(R) dual strong nets restricted to this same finite-bit witness stock. This generalizes and simplifies the previous high-axis-ratio aligned ellipse theorem: only two range classes are needed, with no radius condition or disk-snapping intermediate case. All signs are the exact original zero-margin signs.

## 1. Small linear x coefficient gives at most two exceptional rows

Use δ=2^{−2B} as a lower bound on any distinct stock ordinate gap, handling a single ordinate separately. The perturbation q(x,y)=γx²+2βxy in (1) has absolute value ≤η=(γ+2|β|)D². If |C|≤δ²/(8D), the overall range width of X(x,y)=q(x,y)+Cx on the stock bounding box is at most
   2η+2D|C|≤δ²/2,
where the coefficient-smallness condition ensures η≤δ²/8. This width estimate does not require X to be independent of y. Subtract its extrema from the univariate Y(y)=y²+Fy+E. As in the exact stock-tail theorem, all rows with Y plus the maximum of X strictly negative are fully contained; all possibly exceptional rows lie in the inverse image of a band of the displayed width under Y, consisting of at most two intervals of width ≤sqrt(δ²/2)<δ. Thus there are at most two exceptional stock rows. On each row, the actual ellipse (1) is a convex interval in x, so its trace is consecutive. All full rows form a consecutive band. Hence the total exact trace is at most three intervals in lexicographic order (y,x), and a single equally spaced O(R) point net handles these queries. Boundary equality is assigned to the two possible exceptional rows and causes no failure.

## 2. Large linear x coefficient gives the exact parabolic snap

If |C|>K_lo=δ²/(8D), apply the earlier parabolic rank-snap proof with homogeneous rows (x,y,y²,1) and base l=(C,F,1,E). Perturbation size is η as above. The rational row-conditioning bound H=2^{22(B+1)} and five thresholds τ_j=(4H)^jη guarantee stabilization with row rank at most three, since
   H(4H)^4 η < min(1,K_lo)/2.
This follows immediately from the fixed exponent 200 in the coefficient condition. Orthogonally project l off the stabilized uncertain row span as before. All stock points off the snapped functional's zero set have their original true/false signs preserved strictly, because their original base evaluation exceeds the larger threshold and both actual perturbation and projection errors are smaller. The snapped functional has coefficients l₀=(C₀,F₀,A₀,E₀) with |C₀|≥K_lo/2 and A₀≥1/2. Thus its zero set is a genuine parabola x=−(A₀y²+F₀y+E₀)/C₀.

On that tie parabola, the exact original residual equals q(x,y)+(l−l₀)⋅(x,y,y²,1). It is a polynomial of degree four in y with strictly positive leading coefficient γ(A₀/C₀)²; positive definiteness gives γ>0, and the cross term 2βxy contributes at most degree three. Consequently actual selected ties consist of at most two intervals in y order, including possible singleton components under a closed convention, by the same root-multiplicity count. Unlike a tail approximation, this handles every exact tie without dropping its cross term.

As in the earlier theorem, select each tie interval by a tiny quadratic-in-y perturbation of l₀, preserving every strict off-tie sign. These perturbations represent the exact original trace as the union of at most two open halfspace traces on (x,y,y²)∈R³. A single O(R) strong halfspace net at relative threshold 1/(2R) suffices for all such heavy unions. This proof depends only on the small normalized quadratic coefficients, not on the ellipse area, the gap between r and a curvature radius, or the sizes of C,F,E.

Together Sections 1 and 2 prove the uniform linear primal bound. For the finite-witness dual, partition the ellipse labels into these two types, represent each parent trace by at most three original-order intervals or at most two lifted halfspaces, and use the corresponding linear dual interval/halfspace nets at the constant-factor reduced absolute threshold. Map selected pieces back to parents, since every piece is an actual subset of its parent trace on this witness stock. This is the same labelled-incidence argument from the earlier ultra-narrow circular theorem.

## 3. Angular-cluster consequence and rational reference directions

For an ellipse whose long axis makes its small angle θ with the x-axis, set r=(b/a)²∈(0,1]. Its positive definite form, normalized by its maximum eigenvalue, is
   q_xx=r cos²θ+sin²θ,
   q_yy=r sin²θ+cos²θ,
   q_xy=(r−1) sinθ cosθ.
For |θ|≤1/4 we have q_yy≥1/2, q_xx≤r+θ², |q_xy|≤|θ|. After dividing by q_yy, the coefficients in (1) satisfy γ+2|β|≤2r+6|θ|. Thus, for example,
   a/b ≥ 2^{101(B+1)},   |θ|≤2^{−203(B+1)}
implies the preceding rank-one precision regime. No orientation-dependent transcendental arithmetic is needed in the proof because the stock lift remains in the original rational physical coordinates and only the small coefficient bounds are used.

More generally fix a nonzero integer reference vector (p,q) of bounded bit length B_dir. Rotate/scale by the rational similarity x'=px+qy, y'=−qx+py. It preserves aspect ratios and ordinary angular deviations from the reference axis, and transforms the stock to rational coordinates of bit length O(B+B_dir). Applying this theorem there proves the analogous linear result for all sufficiently extreme ellipses in a sufficiently narrow angle cluster about that reference direction. The y-axis case is obtained by coordinate interchange. This is a finite precision angular-cluster collapse, not a linear result for arbitrary many unrelated orientations.

For the original axis-aligned problem the theorem gives the universal extreme-aspect zero-margin conclusion from the previous theorem directly with just the two range classes. In particular arbitrary common scale c never enters. Its advantage over the earlier curvature-radius case split is that it also handles a small mixed quadratic coefficient exactly.

## 4. Independent exact physical tests with mixed quadratic terms

The companion Fraction replay uses actual positive definite matrices [[γ,β],[β,1]] with five exact near-rank-one choices, including nonzero β of both signs and cases |β|≫γ. It obtains their actual physical centers and positive radius levels by completing the square, independently evaluates all squared-distance residuals, then uses rational Gram-matrix projection and exact halfspace perturbation on the parabolic lift. On 270 open/closed actual near-rank-one traces all 10530 physical form signs and 12402 representing halfspace signs match. All stabilized row ranks 0,1,2,3 occur, and 48 actual tie selections have two separate intervals. An additional 78030 exact physical signs in the small-linear-C row-tail case verify the three-interval lex conclusion, including 166 genuinely mixed rows. No floating sign, approximate input ellipse or unverified tangent cancellation is used.
