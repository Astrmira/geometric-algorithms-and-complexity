# Rotated near-isotropic ellipses: sharp five-dimensional exact and approximate metric palettes

This is a geometric extension of the coaxial four-dimensional palette theorem. It is not a statement about the number of points in an epsilon-net.

Normalize a positive definite two-by-two metric by its trace, to Q=[[1+h,k],[k,1-h]], h²+k²<1. A metric palette is a finite set of such Q's; a sample metric may use arbitrary centers and positive radii. On a fixed n-site stock, a palette preserves all traces of a metric domain if every trace from the domain is available at some sampled metric. For approximation at δ it suffices to reproduce each trace within δn symmetric-difference sites. All sign patterns below are strict; open/closed ellipse conventions coincide after changing only the radius slightly on a finite stock.

**Theorem.** For any neighborhood of the identity inside the SPD metrics, the worst-case minimum complete trace-preserving palette over n-site stocks is Θ(n⁵), even when the stock consists of distinct strictly exposed rational points. The same order holds if only traces of size at least αn are demanded, for every fixed 0<α<1 (constant depending on α). Distinct requested traces in the lower family have disjoint feasible metric neighborhoods over *all* SPD metrics, not merely in the specified small neighborhood. For symmetric-difference approximation at 0<δ<1, the sharp worst order is Θ(min(n,1/δ)⁵); the heavy version also holds with constants depending on α. For δ bounded below the lower assertion is interpreted as a constant baseline, i.e. a nonempty requested family needs at least one metric.

Upper: write a trace as the sign of
    x²+y² + h(x²−y²) + 2kxy + l x + m y + c.
The five real parameters (h,k,l,m,c) cut by n affine hyperplanes yield at most sum(C(n,j),j=0..5) cells. Thus choose one metric from the domain per trace. The VC dimension is at most five, so the Haussler symmetric-difference packing theorem (D. Haussler, JCTA 69(2), 1995, pp. 217–232, doi:10.1016/0097-3165(95)90005-4) gives a maximal δ-separated subfamily of O(δ^-5) traces. Maximality gives a δ-cover, with metrics of the representatives. Restricting to heavy traces preserves both arguments.

## Rational five-root construction

For m≥5 set μ=2^(1−3m), t_i=2^(i−3m), 1≤i≤m, T=2^(-2m). Distinct t_i have distance at least μ, and the sums of any distinct subsets are distinct integer multiples of μ. Put
    η=μ⁸/2²⁰, τ=η μ⁸/2²⁰, ε=τ³.
Use the rational unit circle parametrization u(t)=((1−t²)/(1+t²),2t/(1+t²)), D_i=1+t_i². Each base i has two sites
    h_i^s=(t_i⁵+sη)/D_i²,
    p_i^s=(1+ε h_i^s/2) u(t_i+sτ),  s=−1,+1.
We may replace each by arbitrarily many points at parameters within ετ of t_i+sτ, all at that same radial factor. All coordinates are rational when parameters are rational. ε can be decreased arbitrarily with the other constants unchanged.

Every point is strictly exposed by its own radial unit vector. Within one cluster the radius is equal, so the exposure is strict for distinct circle parameters. Across clusters, parameter separation exceeds τ, and the exact identity
    1−u(t)·u(v)=2(t−v)²/((1+t²)(1+v²))
is at least (t−v)² in the parameter range. Each radial factor differs from 1 by at most ε/2, and ε<τ²/4, giving a strict support margin. Consequently the stock is in strictly convex position.

Normalize any actual ellipse score by ε, with its additive constant written −1+ε y0 and its linear and anisotropic coefficients as ε y1,...,ε y4:
    S(p;y)=(||p||²−1)/ε+y0+y1 p_x+y2 p_y+y3(p_x²−p_y²)+2y4 p_xp_y.
This representation exhausts all SPD metrics and all centers and radii, imposing the positive metric condition ε²(y3²+y4²)<1 and a nonempty negative region. The latter is automatic for the witnesses.

At the exact base t_i, D_i² times the five directional features span the polynomials of degrees ≤4. If the coefficient list is c0,...,c4, the change of basis is
    c0=y0+y1+y3; c1=2y2+4y4; c2=2y0−6y3;
    c3=2y2−4y4; c4=y0−y1+y3.
Inverse:
    y0=(3c0+c2+3c4)/8; y1=(c0−c4)/2;
    y2=(c1+c3)/4; y3=(c0−c2+c4)/8; y4=(c1−c3)/8.
The inverse infinity norm is at most one. Define R_i(y)=t_i⁵+Σ c_j t_i^j.

The actual site score differs by a controlled affine perturbation:
    |D_i² S(p_i^s;y) − R_i(y) − sη| ≤ τ+128τ||y||∞. (1)
Indeed the exact radial contribution is (||p||²−1)/ε=h_i^s+ε(h_i^s)²/4, whose D_i²-scaled error is <τ. The angular parameter moves by <2τ, the derivatives of u and of its double-angle features have norms at most 2 and 4, respectively. The radial-factor errors add less than τ to each feature; multiplying by D_i²<2 gives the stated bound. This accommodates all cluster points.

Take a selected five-tuple I, and monic polynomial
    W_I(t)=Π_{i∈I}(t−t_i)=t⁵+c4 t⁴+...+c0.
Let y_I be defined by the inverse basis. Since each elementary symmetric coefficient has absolute value at most 5T or 10T² etc., ||y_I||∞≤1. At i∈I, R_i(y_I)=0. At j∉I, |R_j(y_I)|=|W_I(t_j)|≥μ⁵. By (1), η≫129τ and μ⁵≫η+129τ. The ellipse S<0 therefore includes every minus point, excludes every plus point at a selected base, and includes both or neither at other bases according as W_I(t_j)<0 or >0. Its Q is positive definite, and ε may be chosen small enough to fit any neighborhood of identity.

## Uniform metric confinement, not merely distinct witness metrics

Suppose an arbitrary candidate ellipse includes at least one minus and excludes at least one plus point of each selected base i. The strict or weak signs yield
    |R_i(y)|≤η+τ+128τ||y||∞.
The 5x5 matrix of base features is a Vandermonde followed by the fixed basis map. Lagrange denominator products are at least μ⁴, each numerator's coefficient sum is at most (1+T)^4<2. Thus the inverse infinity norm is at most K=10μ^-4. Setting d=||y−y_I||∞,
    d≤K(η+129τ+128τd).
As 128Kτ<1/2 and 129τ<η, we get
    d≤4Kη=:r<μ/100.
In particular its normalized horizontal anisotropy y3 lies in [y_I,3−r,y_I,3+r]. These intervals are pairwise disjoint. In fact
    8y_I,3=−e1(I)+e3(I)−e5(I).
The first elementary symmetric sums of distinct five-tuples differ by at least μ; the difference of the remaining terms is bounded by 2(10T³+T⁵)<μ/2. Hence centers differ by ≥μ/16, while the radii are <μ/100. Even the true anisotropy coordinate h=ε y3 is disjoint. No metric from anywhere in the SPD cone can supply two of the requested traces. There are C(m,5)=Ω(m⁵) requests on 2m points. For arbitrary n use m=floor(n/2) and distribute leftover sites into existing clusters without spoiling strict signs.

## Heavy and approximate palette

The sign of a monic five-root polynomial is negative in its initial, third, and fifth open rank intervals. For any fixed α<1 take w=floor((1−α)m/40) and five disjoint index windows of width w: two straddling floor(m/4), two straddling floor(m/2), and the last w indices. Choose one root from each window. There are w⁵ choices. Only at most 5w nonselected base indices have positive sign, plus one excluded point at each of the five selected bases. Thus the exact traces contain at least α of the original sites for large m; the conclusion remains true with balanced cluster sizes L and L+1, since at most (10w+5)(L+1) points are excluded, n≥2mL, and (10w+5)/m <1−α. This yields Ωα(m⁵) disjoint feasible metric neighborhoods among heavy traces.

For a given n and δ sufficiently small choose m=floor(min(n,1/δ)/8) (a sufficiently large constant threshold depends on α). Distribute n points into the 2m clusters, with sizes differing by at most one. Then L=floor(n/(2m))>δ n; e.g. m≤n/8 implies L≥n/(2m)−1≥3n/(8m)≥3δn. If another ellipse has symmetric-difference distance ≤δn from a requested trace, it must agree with at least one point from each of the 10 selected minus/plus clusters. Otherwise the whole cluster would contribute more than δn errors. The uniform confinement argument applies verbatim. Therefore no metric can approximate two distinct selected traces, giving Ω(min(n,δ^-1)⁵), or Ωα for heavy choices. If m is bounded relative to α, one metric gives the constant-order lower bound. The same argument also works for exact selection if extra sites are placed in clusters.

## Portable independent control

The companion standard-library Python script independently computes actual rational circle positions, ellipse scores, all five-tuples and their traces, verifies strict exposure, disjoint projection intervals and SPD positivity. For small stocks it enumerates the actual five-dimensional polytope vertices of the ten selected halfspaces: throughout the proven bounded box both constraints from a single base cannot be active (the score gap is positive, independently checked), so one from each base gives all 32 candidates. It solves these five-by-five linear systems using exact rational elimination, then checks all inequalities and projection controls. Cluster replay checks a distinct actual collection of near-duplicate sites, not symbolic multiplicities. See replay transcript for exact counts.

Scope: fixed normalized SPD metric (one translation-and-scale family per palette member), arbitrary near-isotropic orientation and aspect. Coaxial-only theorem has exponent four. Neither statement determines strong point-hitting net size or closes the original global affine one-scale-per-aspect law; they concern preservation of *all* traces.

