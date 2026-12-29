# Sharp rotated actual-shape palettes with joint Minkowski width and center-line budgets

For arbitrary rotated planar ellipses, sampling an actual shape fixes its normalized positive definite metric and radius; only translations may be varied. Impose source shape-family Minkowski-summand width ≤w and centers on a prescribed set of at most t horizontal or vertical lines. On n stock sites the sharp worst complete shape-palette order is
    Θ(min{w n³, t n⁴, n⁵}) = Θ(n³ min{w, t n, n²}).
For heavy fraction 0<α<1 the same order holds depending on α. For δ symmetric-difference approximation with b=min(n,1/δ), replace n by b. Drop an infinite budget from the minima. The lower uses actual centers on shared horizontal lines. Moreover its target shapes are incompatible even against arbitrary replacement ellipse orientations and arbitrary replacement centers, so no extra restriction on redesigned replacement lines is needed for the lower (unlike the co-axial lower's same-line localization).

This contrasts with the sharp co-axial axis-parallel-line formula n² min(w,n) min(t,n). The oblique-center single-chain cubic example is the one-shape-chain special case of the new construction.

## Upper

As before, each Minkowski chain of planar actual convex shapes contributes O(n³) point traces by VC≤3; a finite witness list splits into at most w chains. For a fixed horizontal center line V, a rotated normalized-metric ellipse score
    P(p)=(1+h)(p_x−H)²+2k(p_x−H)(p_y−V)+(1−h)(p_y−V)²−M
is a polynomial of degree at most three in the four unknowns h,k,H,M. Thus the number of strict sign patterns at n sites is O(n⁴) by the classical Warren sign-pattern bound, with four variables and fixed degree. Reference: H. E. Warren, *Lower Bounds for Approximation by Nonlinear Manifolds*, Trans. Amer. Math. Soc. 133(1), 1968, 167–178, [DOI 10.1090/S0002-9947-1968-0226281-1](https://doi.org/10.1090/S0002-9947-1968-0226281-1), whose theorem bounds strict signs of fixed-degree polynomial lists by a constant times n to the number of variables. Vertical lines follow by exchanging axes. Closed/open traces can be made strict while counting by a tiny radius increase/shrink at the same center; this is only a counting upper over all shapes on one line. Finally the five-variable affine normalized metric score gives O(n⁵) globally. These yield hereditary trace growth ≤O(min(w n³,t n⁴,n⁵)); VC≤5 and the packing proof already supplied yield the stated δ approximation cap. Restricting to heavy traces only decreases the family.

## A contact decomposition leaving two product anchor coordinates

Take the rational local unit direction n=(c,s)=(12/13,5/13) and tangent (-s,c). Define
    L=(c²−s²)/s,
    D_h=−(1+2c²), D_k=2c³/s>4, D_V=−2/s,
    B_h=8s², B_k=−4c(c²+3s²)/s<0, B_V=4/s,
    u_h=−B_h/B_k, u_V=−B_V/B_k.
In particular u_V≠0. Consider a general score with Q(h,k)=[[1+h,k],[k,1−h]], center (H,V) and squared radius M. The first-order expression at the reference unit circle contains anisotropy h(p_x²−p_y²)+2k p_xp_y, center terms −2H p_x−2V p_y and constant −(M−1). Cancel its contact value and derivative at n by setting
    H=2c h−L k+(c/s)V+H1,
    M−1=D_h h+D_k k+D_V V−2cH1−εY0.
Define
    R_h(p)=p_x²−p_y²−4c p_x−D_h,
    R_k(p)=2p_xp_y+2L p_x−D_k,
    R_V(p)=−2(c p_x+s p_y−1)/s.
Each has zero value and first derivative on the unit circle at n; their quadratic coefficients in the rational circle argument t are exactly B_h,B_k,B_V. (Expand the local unit-circle angle 2arctan(t), or substitute the rational parametrization.)

Now set h=μ z_h, V=μ z_V and
    k=u_h h+u_V V+εY2/(B_k κ²), H1=εY1/(4sκ),
    A(p)=R_h(p)+u_h R_k(p), B(p)=R_V(p)+u_V R_k(p).
Thus A and B vanish through order two on the local unit-circle patch. The exact actual score is
    P(p)=||p||²−1+h A(p)+V B(p)
              +ε[Y0+Y1(c−p_x)/(2sκ)+Y2 R_k(p)/(B_k κ²)] + N(p),
where N is the nonlinear center correction
    N=(H,V)^T Q(H,V)−2h(H p_x−V p_y)−2k(V p_x+H p_y).
Its magnitude on bounded sites is O((|h|+|k|+|H|+|V|)²). The five coordinates (z_h,z_V,Y0,Y1,Y2) parameterize all actual physical ellipse parameters h,k,H,V,M through an invertible affine map. Thus we can localize arbitrary candidate orientations and centers, accounting for N separately.

At the two distant product anchors e_top=(0,1), e_bottom=(0,−1), the exact feature matrix for (A,B) is
    T = (1/73) [[96,−16],[96,276]],
which is invertible. This yields independent joint metric/center-line anchors far from the local cubic patch. It is important that the line parameter is V itself, not a linear score coefficient depending on the metric.

## Polynomial-height roots and actual anchor catalogs with shared center lines

Choose m distinct positive variable roots x_i≤1/4 with gaps and distinct triple-sum gaps ≥g, using the previous no-carry finite-field encoding and g=1/(4 max A_i). Set
    η=g⁸, τ=ω=θ=g²⁰, κ=g⁴⁰, μ=g²⁰⁰, ε=μκ³/θ=g³⁰⁰,
    ζ=1000 μ.
The variable sites are actual rational points
    p_i^σ=(1+ε(x_i³+ση)/2) U_n(κ(x_i+στ)),
where U_n is the rotation of the rational circle parametrization U(t)=((1−t²)/(1+t²),2t/(1+t²)) by n.

Choose integer a,b with 1≤a,b≤m and a b≤w, b≤t. The product target inventory is
    z_h=iΔ, z_V=jΔ, Δ=1/(100m),
    i=0,...,a−1, j=0,...,b−1.
It has exactly b shared prescribed horizontal center lines V=μ jΔ. At product anchor type J∈{top,bottom}, the requested level is Z=T_J·(z_h,z_V). Form a catalog of all distinct such levels, and for each make two actual sign sites in a tiny angular patch near that anchor, each with radial factor 1+μ(−Z+ση)/2. The catalog lengths are O(a+b), not a b: both linear responses are fixed rational/integer combinations of i,j, with fixed denominators; their integer ranges have length O(a+b). Distinct levels are separated by at least Δ/73. Each anchor pair is angularly split using distinct rational chart arguments in [0,ω], with spacing at least ω/[4(catalog length+1)].

Additionally use five common anchor directions U(t) with t=−2,−1/2,0,1/2,2, distinct from the local patch and the two product anchor directions. Give each common base sign copies with radial multipliers 1±ζ/2 and angular shifts ±ω in its local rational chart. Their five feature rows (p_x²−p_y²,2p_xp_y,p_x,p_y,1) are linearly independent (multiply by (1+t²)² to obtain an invertible polynomial basis through degree four). All sites are strictly exposed and rational: same-cluster radii agree, while intercluster squared angular separations dominate O(ζ), since even the smallest variable gaps are of size κτ and ζ≪(κτ)². Extra distinct cluster sites within one quarter of existing angular separations preserve all signs. All parameters and coordinates have O(log m+log cluster count) bits.

## Common-anchor global bound and local/product error estimates

Write any actual candidate's score in the normalized affine metric features as
    ||p||²−1+h A_0(p)+k B_0(p)+l p_x+m p_y+c_0,
where A_0=p_x²−p_y², B_0=2p_xp_y, (l,m)=−2Q(H,V), c_0=(H,V)^TQ(H,V)−(M−1).
Matching the ten common anchor signs (or one representative per sign cluster) confines these five coefficients uniformly by the fixed invertible matrix, independently of initial magnitude: if K0 is its inverse infinity norm, the radial bands and tiny feature error give
    max(|h|,|k|,|l|,|m|,|c_0|) ≤ B0=4K0 ζ.
Indeed the base radial signs constrain row evaluations by ζ+ζ² plus the row perturbation times the unknown norm, and that perturbation multiplied by K0 is <1/2. Q is therefore close to I, so |H|,|V|,|M−1|=O(B0) by completing squares. In particular |N|≤1000 B0² globally on all sites, smaller than ε times any needed polynomial sign gap.

Recover the three Y coordinates from the given physical h,k,H,V,M by the affine formulas, and z_h=h/μ,z_V=V/μ. They may at first be large, but the precise scaled coefficient estimates now give, with e=10⁶g²⁰:
    |P(p_i^σ)/ε − [x_i³+ση+Y0+Y1 x_i+Y2 x_i²]| ≤ e(1+||Y||∞+||z||∞)       (1)
at a variable site. On U_n(t) the two residuals A,B are O(t³), while p_y,p_x local offsets have the stated jets; hence their metric scaled size is O(θ). The free feature errors from the chart perturbation are O(τ+κ+ε/κ²), and the radial score error O(ε). The nonlinear error B0²/ε is negligible by the displayed powers. At a product anchor type J with level Z, similarly
    |P(p_(J,Z)^σ)/μ − [−Z+ση+T_J z]| ≤ e(1+||Y||∞+||z||∞).                 (2)
This uses continuity of the bounded polynomial anchor features under O(ω+μ) shifts, and the free feature contribution after scaling ε/μ is at most a constant times κ/θ. All constants are absolute fixed by the rational n and anchor positions; the chosen conservative e covers them. The companion exact script checks the actual coefficientwise bounds and the nonlinear budget.

For any selected triple I, choose Y=Y^I as the coefficient vector of W_I(x)=Π_{i∈I}(x−x_i), and choose one product target z=(iΔ,jΔ). The formula gives a true ellipse with center line V=μ jΔ and small h,k,H,M−1. The common anchor signs hold because their radial ζ greatly dominates these O(μ) witness coefficients. Estimates (1)–(2) yield the full strict requested trace: root pairs and chosen product anchor pairs split minus-in/plus-out; unchosen variable bases follow W_I signs of magnitude ≥g³ and unchosen anchor levels follow T_J z−Z signs of magnitude ≥Δ/73. Included root sites ensure positive actual radius.

For any matching-sign candidate of the full selected common/variable/product anchor pairs, the common bound already applies. Three variable bands invert by the Vandermonde norm ≤6g^-2; the two product bands invert by the fixed ||T^(-1)||∞. With J0=max(6g^-2,||T^(-1)||∞) and D0=max(||Y−Y^I||∞,||z−(iΔ,jΔ)||∞), we obtain
    D0 ≤ J0[η+e(3+2D0)] ≤4 J0 η<g/100.
This uses 3e<η, 2J0 e<1/2 and target norm≤1. It gives global sign-constrained localization of arbitrary actual ellipse candidates. The root triple y2 coordinates are separated by ≥g; target h/V normalized coordinates by Δ≫g.

## Actual shape incompatibility even under redesigned replacement center lines

An actual centered shape has uniquely normalized Q(h,k) and M, independent of center. Suppose the same shape realizes two requested traces. Identical h forces identical z_h, so the global bands imply the two h targets i are the same. If their vertical targets j differ, their actual V values differ by at least μΔ/2, whereas their equal k values obey
    u_V ΔV = −ε ΔY2/(B_k κ²)
since h is the same. Here u_V is a fixed nonzero constant and |ΔY2|≤4 by localization; thus |ΔV|≤constant·ε/κ²=constant·μκ/θ≪μΔ, impossible. This does not depend on the candidate V lying on any prescribed line.

If both product targets agree but selected triples differ, equality of both M and h,k yields
    D_V ΔV = 2c ΔH1+ε ΔY0.
Here D_V≠0 and H1=εY1/(4sκ), so |ΔV|≤constant·ε/κ. Combining with equality of k again gives |ΔY2|≤constant·κ, contradicting the distinct triple sum bands separated by at least g−2(g/100). Therefore every requested trace requires a distinct actual shape even under arbitrary replacement ellipses and arbitrary translation centers. The same argument holds for any candidate matching one representative per required clustered sign.

## The source shape width is at most a b

For each fixed product target h,V, vary the selected root triple. The perturbation k varies injectively with Y2, so sort those shapes by k. Their squared radius increments obey
    ΔM=D_k Δk−2c ΔH1−ε ΔY0.
Distinct k values differ by at least εg/(|B_k|κ²), while the latter corrections divided by Δk are O(κ/g). Thus ΔM≥3.9Δk when Δk>0, and M is close to one. This scale gain is strictly above the curvature comparison threshold even though the principal directions now rotate as k varies with fixed h.

For two such shapes, normalize the first to the unit disk. Their relative support matrix is conjugate to
    (M2/M1) [I+Q1^(-1/2)(Q2−Q1)Q1^(-1/2)]^(-1).
The central perturbation has spectral norm ε0≤|k2−k1|/(1−sqrt(h²+k1²))≤1.01Δk since the witness Q values are close to I. The relative squared-axis eigenvalues are therefore between R0/(1+ε0) and R0/(1−ε0), R0=M2/M1. Their smallest² divided by largest is at least R0(1−ε0)/(1+ε0)²>1. Indeed R0−1≥3.8Δk and the required right-hand threshold (1+ε0)²/(1−ε0) is at most 1+3.1Δk for these small increments. The normalized minimum curvature radius is strictly greater than the unit circle's, proving strict Minkowski comparison. Thus each product target forms one exact strict shape chain. The union of all witness shapes has width at most a b≤w. It uses precisely b shared source center lines, and can be restricted to a finite source family consisting of these witness shapes alone.

## Counting and approximate/heavy variants

There are binom(m,3) a b incompatible actual shape requests. The stock size is O(m+a+b): the anchor level catalogs are linear rather than quadratic in those counts, plus constant common anchors. Choose m proportional to n (with a sufficiently small constant), a≤m, b≤min(t,m), a b≤w, with a b within a constant factor of min(w,m min(t,m)): take a=min(w,m), and if w>m choose b=min(t,m,floor(w/m)). Thus the exact lower matches Θ(n³ min(w,tn,n²)). Any extra sites can be placed in the existing clusters.

For heaviness choose three root windows giving nearly all variable signs negative, as before, and restrict a,b≤c_α m with c_α sufficiently small depending on the fixed anchor-catalog coefficient constants and α. Even excluding all product anchors leaves the desired α fraction. The number of chosen roots and the product target inventory lose only α-dependent constants, including balanced cluster multiplicities. For δ approximation choose m a sufficiently small constant times min(n,1/δ), and distribute n sites among the O(m+a+b) sign clusters with each cluster size greater than δn. Then any approximate trace must match at least one representative of each selected common/root/product sign; the same global localization and actual shape incompatibility apply. This supplies the stated approximate order even with unrestricted candidate orientations and centers. Bounded regimes use the nonempty constant lower baseline.

## Exact independent controls

The standard-library Fraction script constructs all local, common, and product anchor patches, checks actual convex exposure and exact global feature errors, five-anchor inverse bounds, nonlinear center budget, and every strict physical quadratic sign at the actual transformed witnesses. It calculates each actual covariance and verifies strict within-group summand comparisons using the exact radical-free trace/determinant inequality. The stock has 36 real sites, four source shape chains, two shared horizontal center lines and 40 target shape requests, with 36 strict exact adjacent comparisons and 1,440 actual signed incidence tests. The analytic global localization and conditional same-shape contradiction above prove incompatibility over arbitrary replacements. No optimization or tolerance is used in the replay.
