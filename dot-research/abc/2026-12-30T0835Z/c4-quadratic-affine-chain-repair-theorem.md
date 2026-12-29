# Quadratic global Minkowski-chain repair of the near-outer affine ellipse law

This gives a genuine *linear strong-net* result for all robust traces of the unbounded affine shape law, under a sharp-order uniform chain-repair clearance. In contrast to the earlier approximate chain bound, its error does not depend on total parameter span, and it is quadratic in distance to the outer critical slope.

Normalize the law a_s=e^{(λ+1)s}, b_s=e^{(λ−1)s} (fixed common scale is irrelevant). Assume 1<λ<3; the negative-slope case follows by exchanging axes and reversing s. Write T_s=diag(a_s,b_s), K_s=T_s(unit disk). Define
    u0=sqrt((λ−1)/2),
    c=4u0=2 sqrt(2(λ−1)),
    α_λ=1−c/(λ+1)
       =(sqrt(2)−sqrt(λ−1))²/(λ+1)
       =(3−λ)²/[(λ+1)(sqrt(2)+sqrt(λ−1))²].
In particular for 2≤λ<3, α_λ=Θ((3−λ)²) with absolute constants.

**Theorem.** There is an exact Minkowski-summand increasing chain of centered convex bodies K̃_s, for all real s simultaneously, satisfying
    (1−α_λ)K_s ⊆ K̃_s ⊆ K_s.                                      (1)
The chain is equivariant: K̃_s=T_s V for one fixed centrally symmetric convex body V. The displayed loss α_λ is attained along the long-axis support of this constructed chain.

Consequently every ellipse trace on a finite stock whose included sites have relative inside clearance δ>α_λ is preserved by a suitably tiny common shrink of K̃_s and, if desired, finite smooth chain-preserving approximation. No outside clearance is required beyond original nonmembership. The entire robust primal family has strong ε-nets of size O(R), independent of the infinite parameter span. The dual analogue holds for finite robust deep-point incidence witnesses (or the subproblem of covering only such deep points), not for arbitrary continuous-plane boundary incidences with no clearance promise.

For 2≤λ<3 the quadratic order of uniform inscribed exact-chain repair is sharp: there is no such chain squeezed between (1−o((3−λ)²))K_s and K_s simultaneously for every s. This lower concerns chain approximation/trace-preserving transfer, not a proof that the robust strong-net order itself needs a logarithm below this margin.

## Infinitesimal support envelope

For unit direction n' with u=|n'_x|, the support-rate of the normalized ellipse flow at the unit disk is
    f(n')=λ+cos(2θ)=λ−1+2u².
As a directional function f has curvature radius f+f''=λ−3cos(2θ); it fails to be a convex support near the long-axis normals when λ<3. Its greatest convex support minorant is
    g(n')=f(n')     if u≤u0,
           c u      if u≥u0.                                    (2)
Here the formula is invariant under signs of both coordinates. At u0 the values and derivative in u match because λ−1=2u0² and c=4u0. On the untouched branch, f+f''=λ+3−6u²≥λ+3−6u0²=2(3−λ)>0, while the replaced tip branch is the support of a point on the horizontal axis and has zero curvature. The C¹ piecewise function therefore has nonnegative curvature measure and is the support of a centered convex body G by the explicit support-curve argument used earlier. It is at most f, with exact pointwise deficit f−g=2(u−u0)² on the tip branch.

For completeness it is the greatest support minorant: at each of the two normals n±=(u0,±sqrt(1−u0²)) the constraint h≤f gives h(n±)≤c u0. Every upper right/left tip normal is a positive linear combination of the two corresponding boundary normals. Sublinearity of a support function therefore bounds it there by c|n_x|. Side directions already have the upper bound f. This confirms (2), not necessary for the chain construction but clarifies the envelope.

The relative deficit on the modified branch is largest at u=1: g/f=c u/(λ−1+2u²) has derivative c(λ−1−2u²)/f²≤0 for u≥u0. Hence
    (1−α_λ) f ≤ g ≤ f
globally. For λ≥3 the unmodified f itself is a convex support and exact Minkowski chain needs no loss.

## Integrating a valid Minkowski increment

For any n≠0 put h_s(n)=||T_s^T n|| and n'_s=T_s^T n/h_s(n). Differentiating the actual ellipse support gives
    ∂_s h_s(n)=h_s(n) f(n'_s).
Instead of this derivative, use the valid support increment G_s=T_s G, whose support is h_s(n)g(n'_s). Integrate from the vanishing-body end:
    H_s(n)=∫_{−∞}^s h_t(n)g(n'_t) dt.
This integral converges for every direction uniformly on the unit circle because both powers λ±1 are positive, and g is bounded. It is the support of a centered compact convex body K̃_s, being a uniform limit of positive Minkowski sums. For s2>s1 the difference H_{s2}−H_{s1} is the positive integral over that finite interval, hence a convex support function: this is the exact chain property. Integrating the relative bound on g yields (1−α_λ)h_s≤H_s≤h_s because h_−∞=0. The uniform shape error accumulates *without* growing with the span. Finally T_t=T_s T_{t−s}, so H_s(n)=H_0(T_s^T n), proving equivariance. Along n=(1,0) the increment is c a_t and H_s=c a_s/(λ+1) exactly, attaining the lower support ratio.

An explicit closed form is also available. Let X=a_s|n_x|, Y=b_s|n_y| and p=(λ+1)/2. If X/sqrt(X²+Y²)≤u0, H_s=sqrt(X²+Y²), because all past normalized directions remain on the untouched branch. Otherwise the transition time t_c satisfies e^{2(t_c−s)}=u0 Y/(sqrt(1−u0²) X), and before t_c the increment is the actual derivative, after it the increment is c a_t |n_x|. Hence
    H_s=(1−α_λ) X + C X^(1−p)Y^p,
    C=(1/u0−(1−α_λ)) (u0/sqrt(1−u0²))^p                     (3)
on the tip branch, with the axis case Y=0 by continuity. The added mixed-power term is independent of s for each fixed n, as a further check of the derivative. At λ=2 this reduces to
    H_s = (2 sqrt(2)/3) X + (sqrt(2)/3) Y^(3/2)/X^(1/2)        if X≥Y,
          sqrt(X²+Y²)                                        if X≤Y.
Thus the normalized V at λ=2 has a simple explicit boundary in the first quadrant:
    0≤y≤1/sqrt(2): x_max=2 sqrt(2)/3−(2/3)y³,
    1/sqrt(2)≤y≤1: x_max=sqrt(1−y²),
and all reflected quadrants. This follows by differentiating the homogeneous support with respect to X,Y to parameterize its support point; at the join the value and tangent agree. This cap is a convex inward replacement of the unit disk.

## Robust trace to linear point nets

Suppose every trace counted on a fixed point stock has a witness centered at c with its included sites in c+(1−δ)K_s, where δ>α_λ. Its excluded sites need only be outside the original ellipse under its chosen open/closed convention. Select a common tiny shrink factor τ<1 such that τ(1−α_λ)>1−δ. Then every included site is strictly in c+τ K̃_s, and every excluded site (even a boundary excluded under an open convention) is strictly outside because τ K̃_s⊂int K_s. Shrinking every member by the same factor preserves summand order. For finitely many witnesses one may smooth their support functions by the same narrow nonnegative angular convolution and add a common tiny disk; this preserves support differences that were convex support functions (rotation averaging and common disk addition) and all the strict site tests by choosing the perturbation small enough. Thus all retained traces are available to a smooth true Minkowski chain of convex bodies. Such chains give linear strong point nets by the pseudodisc / shallow-trace proof in c4-general-convex-shape-width-net-theorem.md with w=1. Arbitrary infinite families reduce to finitely many witnessed traces on the given finite stock.

For dual depth, use any finite set of points whose incidence traces to the original input shapes have the same inside margin (excluded boundary conventions require no margin). The same replacement retains all those incidence patterns, and the chain linear dual bound covers them. There is no claim about covering every original deep point if its incident shapes have zero or arbitrarily tiny inside margin.

## Sharpness of the order of uniform inscribed chain repair

The near-critical singleton clearance theorem supplies, at two parameters separated by T=1 and E=3−λ, four actual sites for which the larger ellipse L has a strict singleton trace with relative inside/outside clearance ≥c_0 E², but the normalized smaller unit ellipse K is blocked. More strongly every candidate center of a K translate containing that target (including target on boundary) contains an outsider with squared metric-distance at most 1−c_1 E², by the explicit uniform circle-cover proof. Hence there is an absolute c_2>0 such that if α<c_2 E², *any* inscribed convex replacement with (1−α)K⊆K'⊆K still cannot realize that singleton: a center containing it is within the original K-center disk, so the indicated outsider lies in its (1−α)K subset. Meanwhile any inscribed L replacement with (1−α)L⊆L'⊆L retains its successful singleton at the original center since the target has strict relative clearance ≥c_0 E². If these two replacements belonged to an increasing summand chain, L'→K' would hold for all singleton traces by the exact Minkowski singleton implication, contradiction. This proves a universal Ω(E²) required inscribed-chain approximation error, matching the upper order. The argument does not determine the exact best constant nor rule out a linear net by another mechanism at smaller margins.

## Independent exact controls

The companion script checks the piecewise algebraic support derivative identities and inequalities for multiple rational λ approaching three, evaluates the closed-form λ=2 support H_s at actual rational scaling parameters q=e^s and rational normal directions, and verifies the support-sandwich and nonnegative incremental inequalities with exact symbolic algebra. It also checks actual rational stock incidence using the explicit normalized cubic-cap membership formula above, under a relative inside margin exceeding α_2, for four widely varying ellipse shapes/translations. These exact controls verify physical membership, not only the differential formula.
