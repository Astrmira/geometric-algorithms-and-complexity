# Oblique center lines restore sharp cubic actual-shape palettes even for one fixed orientation and one exact Minkowski chain

The quadratic one-line result for co-axial ellipses with centers along an axis is genuinely directional. There are finite families of ellipses all with the *same* principal directions (+45° and −45° to the prescribed horizontal center line), all forming a single strict Minkowski-summand chain, for which retaining the full traces requires Θ(n³) actual shapes. All original query centers lie on that same horizontal line. The construction works for heavy traces and symmetric-difference approximation with the corresponding cubic order. Replacement samples are from the source shape family, or more generally can be any ellipses with the same fixed principal directions and the same allowed center line. It does not purport to localize candidates allowed arbitrary new orientations or center lines.

Thus for rotated ellipses with w=1 and t=1 the general planar chain VC upper O(n³) is already sharp. One cannot extend the co-axis/axis-parallel-center quadratic bound to oblique center lines.

## Contact jet with favorable scale-versus-anisotropy ratio

Take the rational circle direction n=(c,s)=(12/13,5/13), tangent (-s,c). Set
    L=(c²−s²)/s, D=2c³/s>4,
    B2=−4c(c²+3s²)/s<0.
Use the fixed-orientation normalized metric Q(k)=[[1,k],[k,1]], |k|<1, with center (H,0) on the horizontal line, and squared radius M. Its power score is
    P(p)=(p_x−H)²+p_y²+2k(p_x−H)p_y−M.
Choose three parameters y=(y0,y1,y2) and map to shape/center:
    k= ε y2/(B2 κ²),
    H1= ε y1/(4sκ), H=−Lk+H1,
    M=1+Dk−2cH1−ε y0.
Expand around the unit circle:
    P(p)=||p||²−1 + k[2p_x p_y+2L p_x−D]
                    + 2H1(c−p_x)+ε y0 + H²−2kH p_y.
On the rational circle patch U_n(t)=n U_x(t)+n_perp U_y(t), U(t)=((1−t²)/(1+t²),2t/(1+t²)), the first bracket has constant and first derivatives zero and exact quadratic coefficient B2. This follows from the angular form sin(2(θ+φ))+2L cos(θ+φ)−D at cosθ=c,sinθ=s, with φ=2 arctan(t). The second bracket has linear coefficient 4sH1 t. Thus for t=κ x the score's three leading free terms are ε(y0+y1 x+y2 x²), while the nonlinear H²−2kH p_y is second-order small. Crucially D>4: the leading changes of actual squared radius dominate three times the normalized metric perturbation, leaving strict Minkowski-chain comparison slack. This is what fails in the axis-normal co-axial one-line geometry.

## Rational variable and common anchor sites

Choose m finite-field-encoded positive roots x_i≤1/4 with minimum gap g and distinct triple sums separated by ≥g (same polynomial-height no-carry construction as in the prior cubic palette). Use
    η=g⁸, τ=g¹², κ=g²⁰, ε=g²⁰⁰,
    ζ=1000 ε/κ², ω=κτ.
At each variable base place two actual rational points with sign σ:
    p_i^σ=(1+ε(x_i³+ση)/2) U_n(κ(x_i+στ)).
In addition take four common anchor base directions
    (0,1), (0,−1), (1,0), (3/5,4/5)
with two sign copies radially multiplied by 1±ζ/2, angularly split by ±ω in their respective rational circle charts. The anchor feature rows (u_x u_y,u_x,u_y,1) are affinely independent: the first three have xy=0 and noncollinear x,y positions, while the fourth has xy≠0. All anchor directions are separated from the tiny main patch. As in the preceding constructions, every actual point is strictly exposed because the minimum squared angular gaps dominate the radial deviations; here ζ=1000g¹⁶⁰ is much smaller than (κτ)²=g⁶⁴. Cluster perturbations of angular arguments within a quarter of the original gaps preserve this and the error estimates below.

For any chosen triple I, use the coefficients y^I of W_I(x)=Π_{i∈I}(x−x_i)=x³+y2^I x²+y1^I x+y0^I. The actual metric, radius and center above realize the strict requested trace: selected variable pairs minus-in/plus-out, all other pairs follow W_I's sign, and all four common anchor pairs also split minus-in/plus-out. The local coefficient error is smaller than η/2 (details below); unselected |W_I(x_j)|≥g³. Anchor witness coefficients are O(ε/κ²), so the deliberately larger radial ζ guarantees their strict signs. Each shape has its center exactly (H,0), and is a positive-radius ellipse all with the same ±45° principal directions.

## Global candidate localization for h=0 and center on the prescribed line

For an arbitrary candidate of this same principal-direction family centered on the horizontal line, the power score beyond ||p||²−1 is affine in the four features (p_xp_y,p_x,p_y,1), with coefficients
    w=(2k,−2H,−2kH,H²−(M−1)).
The eight common anchor signs imply |Aw|≤2ζ+e_A ||w||∞ on their four base rows, with e_A the maximum total row displacement, less than 100(ω+ζ). Since A is a fixed invertible matrix and ||A^(-1)||∞ is an absolute constant, sufficiently small g forces
    ||w||∞≤4 ||A^(-1)||∞ ζ.
This is a global bound with no small-parameter assumption. In particular |k|,|H|=O(ζ) and the nonlinear terms H²−2kH p_y have magnitude O(ζ²). The three model parameters y can be recovered uniquely from k,H,M by the invertible formulas above (for example H1=H+Lk).

On the actual variable sites, divide the reorganized power score by ε. The local coefficients (c−p_x)/(2sκ) and [2p_x p_y+2L p_x−D]/(B2 κ²) approximate x_i and x_i² respectively with errors O(τ+κ+ε/κ²), by the Taylor cancellation at n and the stated angular/radial shifts. The nonlinear anchor-bounded error is O(ζ²/ε), and the radial score error O(ε). All fit a conservative bound
    |P(p_i^σ)/ε − [x_i³+ση+y0+y1 x_i+y2 x_i²]|
                    ≤ e(1+||y||∞),     e=10⁴ g¹²
for the chosen sufficiently small g and constants. The companion replay checks the actual coefficient and nonlinear-budget bounds rationally. Since the selected variable sign representatives at three roots give Vandermonde bands, the inverse bound J=6g^-2 yields
    ||y−y^I||∞≤4Jη<g/100
by the same global rearrangement as the cubic palette proof. This uses matching representatives in every common anchor pair and selected root pair, so works unchanged for clustered approximate traces. All metric k neighborhoods of different triples are disjoint because y2^I=−Σ x_i are separated by ≥g and k=ε y2/(B2 κ²) is injective. Thus one shape cannot realize two requests (indeed not even the same normalized metric with a different radius and center among this principal-direction/line class).

## The entire requested shape family is a strict Minkowski-summand chain

Sort the finite witness shapes by increasing k. Distinct k differ by at least εg/(|B2|κ²). For shapes with k_2>k_1 their squared radii satisfy
    M_2−M_1=D(k_2−k_1)−2c ΔH1−ε Δy0.
Since |ΔH1|≤ε/(2sκ) and |Δy0|≤2, the last two terms divided by Δk are O(κ/g) and negligible. Hence M_2−M_1≥3.9 Δk, say, while M_i remain within 0.01 of one and |k_i|≤0.001. In the fixed principal axes the two relative squared semiaxis ratios are
    A=(M_2/M_1)(1+k_1)/(1+k_2),
    B=(M_2/M_1)(1−k_1)/(1−k_2).
The sufficient strict curvature comparison after normalizing the earlier shape is min(A,B)²>max(A,B). Since A≤B when k_2>k_1, this is
    M_2/M_1 > ((1+k_2)/(1+k_1))² ((1−k_1)/(1−k_2)).
The right side is at most (1+1.002 Δk)³≤1+3.02 Δk when Δk≤0.002. The left side is at least 1+(3.9/1.01)Δk. Therefore the inequality is strict for every pair, proving actual Minkowski ordering of all the source shapes. This is not just nestedness or an empirical ordering. All of these shapes can be taken arbitrarily close to the reference disk.

The source family can be just this finite chain of binomial(m,3) actual shapes, with arbitrary translated centers on y=0. The stock has 2m+8 sites, and all these requests need different shape samples, giving Ω(n³). The previous planar chain VC≤3 upper bounds the order by O(n³).

Heavy triples are chosen from two root windows near rank m/4 and a final root window so their monic cubic is negative on almost all variable bases; the four common anchor pairs add only a constant number of exclusions. Use window widths proportional to (1−α)m for fixed α<1. The same lower Ω_α(n³) holds, with balanced clusters if needed. For δ approximation choose m proportional to min(n,1/δ) with small constant, distribute n sites over the 2m+8 clusters, each size greater than δn, and apply the global localization to every matching sign representative. Thus even approximate palette size is Ω(min(n,1/δ)³), matching the general chain packing upper.

## Exact independent controls

The standard-library Fraction replay checks actual rational circle patch and anchor sites, strict exposure, every physical feature coefficient error, common-anchor invertibility/nonlinear budget, actual power signs for all traces under actual centers on the shared line, and each adjacent actual shape's exact relative squared-axis curvature condition min(A,B)²>max(A,B). Stocks of 18 and 22 actual sites give 10 and 35 distinct metric/scale shapes in one strict chain, all centers exactly y=0, with 950 strict actual power tests in total. This is fixed orientation (only metric eccentricity changes), so the contrast to the axis-aligned-line quadratic result is not caused by freely rotating every shape.
