# Sharp-order B3 factor-affinity coarsening and its optimal interior bin law

Same planted B3 true conditional report model as the tangent optimizer:
p=13/25, q=12/25, τ=q/p (proof for fixed 1/2≤p<1). Report rows are
conditional on true bit 0/1. The unconditional report posterior ratio
X=U_1/m−1 has law μ on [−1,τ] of mean zero, m=q U_0+p U_1.
The actual two-child conditional factors are 1−xy and 1+τxy by the
installed weights 1−(−τ)^j. Thus ordinary report and actual factor
affinities are G(μ)=E g(X), F(μ)=E φ(XY) for independent X,Y~μ, where

    g(x)=sqrt((1+x)(1−x/τ)),    φ(z)=sqrt((1−z)(1+τz)).

For any possibly stochastic coarsening Z of the report let X'=E[X|Z],
ν=law(X'), v=E X² and v'=E (X')². The exact comparison is

    [τ^(3/2)/(1+τ)] (v²−v'²) ≤ F(ν)−F(μ)
                ≤ sqrt(τ)(v+v') [G(ν)−G(μ)].

These quantify the actual two-child factor loss, not a change of
objective or a mixing assumption. In particular there is a closed
form distribution-free h-bin rule at optimal minimax order h^−2.
For positive smooth interior densities there is also an exact
leading constant and optimal continuous bin spacing.

## Two-sided factor loss comparison

Calculus gives −φ''(z)=(1+τ)²/(4φ(z)³) in the interior and
max φ≤(1+τ)/(2sqrt τ). Thus for fixed y the function φ(xy) has
negative second derivative at least [2τ^(3/2)/(1+τ)]y².
Conversely, φ(xy)²≥τ g(x)² on the whole product domain:
the square is concave as function of y, so check y=−1 and y=τ.
The two differences φ(xy)²−τg(x)² there are respectively

    (1−τ)(1+x)²,
    (1−τ)[1+(1−τ)x+(1+τ+τ²)x²],

both nonnegative (the quadratic has negative discriminant).
Since −g''=(1+1/τ)²/(4g³), the ratio of negative x-curvatures is
at most sqrt(τ)y². Compare the Jensen gaps for any conditional
law X|Z with these two curvature bounds, extending from the
interior by continuity at endpoints (or compare the associated
concave differences there). Then coarsen one of two independent
child reports at a time: the opposing second moment is v on the
first step and v' on the other. Also E Var(X|Z)=v−v'. This proves
both stated bounds without treating a pair of finite-graph
overlapping reports as independent.

## A closed-form uniform bound including singular endpoints

Write t=p(1+x) for actual posterior probability, so g(x)=
sqrt(t(1−t))/sqrt(pq). For n≥1 cut the lower half at
t_j=(j/n)^4/2, j=0..n, and mirror the cuts about 1/2. Output at
most 2n contiguous report bins. In a low-half bin [a,b], the
absolute curvature of sqrt(t(1−t)) is at most 2^(3/2) times
that of sqrt t, since their ratio is (1−t)^−3/2. The largest
possible Jensen gap for sqrt t on that interval equals the
maximal difference from the endpoint chord, namely

    (sqrt b−sqrt a)² / [4(sqrt a+sqrt b)].

This holds even at a=0: with w=sqrt t it is the maximum of
(sqrt b−w)(w−sqrt a)/(sqrt a+sqrt b). In the chosen bin,
sqrt b−sqrt a=(2j+1)/(sqrt 2·n²), and
(2j+1)²/[j²+(j+1)²]≤2. Thus each conditional bin Jensen gap
for sqrt(t(1−t)) is ≤1/n², and the mirror gives the same upper
bound on the other half. Weight by unconditional report mass:

    G(ν)−G(μ) ≤ 1/(sqrt(pq)n²),
    F(ν)−F(μ) ≤ 2τ^(3/2)/(sqrt(pq)n²),

where v+v'≤2τ follows from (X+1)(τ−X)≥0 and mean zero.
For h arbitrary take n=floor(h/2). This is a uniform
worst-channel bound, not just an asymptotic estimate away from
zero posterior probability.

The order is unavoidable for arbitrary h-label channels, even
allowing stochastic encoders. For X uniform on [−a,a] with
0<a<τ, any h reconstruction values have squared error at least
a²/(3h²): at every x, choose the nearest reconstruction and
partition into its interval cells, integrate squared loss at
least ℓ³/12 per length-ℓ cell, and use convexity of ℓ³. A
stochastic rule cannot beat that pointwise nearest choice.
Here v=a²/3, so the factor lower bound is Ω(h^−2). This
posterior law is an actual report channel: dU_1=(1+x)dμ and
dU_0=(1−x/τ)dμ are normalized probability laws. Finite support
suffices uniformly: take a rational N-state midpoint grid of
the same uniform interval, N≥2h. Couple the grid to the
continuous X, with L2 distance a/(sqrt(3)N); triangle inequality
against the same stochastic reproduction gives error at least
a²/(12h²) on the finite grid. Its variance is bounded below
uniformly for N≥2. No abstract unattainable channel is needed.

## Exact leading law for smooth interior posterior scores

Additional scope: μ has continuous density ρ bounded above and
bounded away from zero on a compact interval [l,r] inside (−1,τ);
v>0. Consider best contiguous posterior-coordinate intervals,
not arbitrary reordering of an approximate numeric score. Set

    w(x) = ρ(x) ∫ [y²(1+τ)²/(4φ(xy)³)] dμ(y).

It is continuous and strictly positive throughout. If L_h is
the smallest F-loss of up to h such bins, then

    lim h² L_h = (1/12) (∫_[l,r] w(x)^(1/3) dx)^3.

In particular use cuts with equal accumulated w^(1/3) mass
for the asymptotically optimal construction. To prove it,
on small bin I and conditional mean x_I, Taylor expand the
fixed-other-child response φ(xy) about x_I. The first order
term integrates to zero. Its Jensen gap equals one half
the average negative curvature at x_I times the bin's
probability-weighted squared deviation, up to o(|I|³)
uniformly in the fixed opposing y on the compact set.
The latter deviation is ρ(x_I)|I|³/12+o(|I|³), by uniform
continuity and positivity of ρ. On coarsening the other
coordinate, its already-coarsened opposing measure can be
replaced by μ in the leading curvature, with uniform o(1)
change because each original point couples to its conditional
mean within the maximum bin width. Thus the exact leading
total loss is (1/12)Σ_I w(x_I)|I|³+o(Σ_I |I|³).
Large bins cannot hide in an optimal sequence: the earlier
factor lower bound and strictly positive density force
L_h≥c Σ|I|³ for constant c>0, and equal uniform-width bins
give O(h^−2). Therefore the maximum width of any near-optimal
partition tends to zero and the expansion applies. Hölder
bounds Σ w(x_I)|I|³ from below by h^−2 times the cube of the
Riemann sum of w^(1/3). For equal cumulative w^(1/3) cuts,
continuity and positivity make that bound asymptotically
tight. This proves the constant for this interior class.

No part of the coarsening bound claims that its finite
error remains unamplified over many BP iterations or certifies
a density below 1.514. It supplies a rigorous quantizer error
and an actual factor-optimal asymptotic cut proposal. Future
density checks must independently certify FIT, REACH,
INVARIANT and contraction on their exact scopes.

Run python3 check.py for exact Fraction controls on the
curvature comparison, two-sided Jensen inequalities, rational
fourth-power grid and exact finite midpoint squared error.
