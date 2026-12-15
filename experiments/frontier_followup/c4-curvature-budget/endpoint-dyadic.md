# Exact dyadic witnesses on one fixed critical scale law

This strengthens the negative side of the [endpoint dichotomy](endpoint-dichotomy.md).
Rounding the semiaxes independently in that theorem would generally
**leave the fixed law**. Instead we build a law passing exactly through
fine meshes of dyadic semiaxis pairs, before choosing any of the budgets.
All precision statements below are for the physical parameters themselves,
not for a floating evaluation of a log or the description length of a function.

## Theorem

Fix 0<λ<3 and m=6−2λ²/3. There is a single g on a short interval
[0,b] with g(0)=0, g′(0)=−λ, g″(0)=m, −λ≤g′<0, g″ positive strictly
decreasing, and

    |g″(x)−g″(y)| = O(h log(e/h)),      h=|x−y|>0.

The law is smooth away from 0, with third weak derivative in every
finite L^p, p≥1. We do not require this modified law to be analytic.

For any R≥2, J≥1 and budgets S,T≥1 (positive integers or ∞), allow
only log aspects **0<s≤min{b,1/J}**, at most S distinct ratios and
centers on at most T axis-parallel lines, the palette and lines chosen
for the instance. The sharp worst strong 1/R-net sizes for its translates
are, writing U=min{S,T,R},

    Θ(R [1+α(U)]) primal,       Θ(R log(2+α(U))) dual.

Each lower bound has strict witnesses using only **dyadic rational
point coordinates, centers and both semiaxes**, with O(log(RJ))
bits per parameter. This includes e.g. J=R². Vertical center lines
suffice. If T=∞ we can additionally require all ellipses to share an
interior point. Constants can depend on λ. This is not a bound for
every prescribed palette or for arbitrarily specified lines.

Here α and the two net problems are as in the endpoint note.
The upper bounds follow immediately by restriction from
[the joint-budget theorem](../c4-joint-ratio-span-center/README.md)
at fixed span c=exp(2b). For bit necessity, Ω(R) distinct selectable
objects require Ω(log R) bits in the maximum parameter. The semiaxes
stay near one and differ by a positive O(1/J), so a dyadic grid
containing them must use at least log₂ J−O(1) fractional bits.
Hence Θ(log(RJ)) is optimal in this sense.

## 1. A mesh built into the law

Use (3) of [the endpoint note](endpoint-dichotomy.md), starting at a
sufficiently large index and taking

    t_i=2^(−4^i),     δ_i=i t_i.

Subtract s additionally from the right side defining g″. Denote this
initial law by g₀. The proof there applies: 4^i dominates 2^i i^(7/2)
in the modulus check, and the additional s contributes only O(t_i)
to (4). Shrink the interval so that g₀″≥3m/4. On the positive part,
g₀‴≤−1 by monotonicity of the analytic sum.

On every sufficiently late [t,2t], t=t_i, take the full grid of step
t⁹, including both ends. For each grid value v round the semiaxes
exp(g₀(v)±v) to nearest multiples a*,b* of t³². Put

    v*=(log a*−log b*)/2,     z*=(log a*+log b*)/2.

Uniformly |v*−v|+|z*−g₀(v*)|=O(t³²) since semiaxes stay near one.
The intervals of radius t⁹/4 about all v* are disjoint, also across
levels. At each v* add to g₀ a fixed smooth bump of unit central
height, rescaled to this support and multiplied by z*−g₀(v*).
The resulting g hits exactly (a*,b*) at v*. At order j≤3 the
correction is uniformly O(t^(32−9j)), since at most one bump is active.
The correction thus extends C³ with zero derivatives through order
three at 0 (use the derivative limits successively). By starting
late, g‴≤−1/2 away from 0 and g″≥m/2. The unchanged endpoint values,
modulus and remaining bounds follow, shrinking b if necessary.
The law does not depend on R,J,S,T or on any hard table.

On that level every ideal shape of **g₀** at s∈[t,2t] is now within
O(t⁹) in semiaxes of an **exactly legal dyadic** shape of g. We will
show this is smaller than the strict incidence margins.

## 2. Sizes of the tables to transfer

We specify the inputs from the repository to keep the quantitative
claim separate from the unquantified compact-window limit. Use the
base-2 construction of [the lacunary-ratio note §§1–2,4](../c4-lacunary-ellipse-ratios/README.md),
before its ellipse conversion or any replication. Its change to cubic
deadlines preserves the common intercept −κ b_j². For primal use
column length q, cut width 2^q, port width 2·2^q. For dual take q=2^p,
cut width p and port width 4p². Let l=q or p respectively. Use V
vertices (rows in the primal, columns in the dual), and denote the
whole column count by L. For sufficiently large l the cited table and
sampling proof give V≥l and a retained subset of the vertices in which
every selection of size ≤V/100000 misses an edge with ≥l/4 retained
vertices. As there, keep the full table for the geometric realization.

After §2 of the endpoint note, we can take a common M≥2 bounding

* L, 8V, |X|, |Y|, |c_j|, |d_j| and 1/β_j;
* the reciprocals of differences of distinct row abscissae in absolute
  value, and of all absolute strict cubic gaps.

All rows have distinct abscissae; empty blocks are dropped. There is
an absolute integer C with M ≤ A_{q+C}(3). To detail this use of
the exponent budget: the cited §2 bounds the magnitudes by
2^(2^poly(L+q)) and propagates positive reciprocal bounds for the
smallest time and for κ (explicit at the root). The same bound holds
for 1/b_j from the active-port estimate b_j/time ≥ λ₁/2 there.
Taking B_* twice an upper bound ≥1 for the b_j, the normalization
uses just products and quotients of controlled numbers. The gap is
multiplied by κ² B_*/x³; row separations acquire κ B_*/(xx′).
Thus the same double exponential with a larger polynomial suffices.
Section 4 there gives L+q, V ≤ A_{q+5}(3) for large q; a fixed number
of additional levels absorbs the bound, using A_{k+1}(3)≥2^(A_k(3))
for k≥3.

Pick the first allowed level i for which 4^i≥4 log₂(RJ). Up to a
fixed factor in the lower bound on t if the initial level is used,

    (RJ)^(−16) ≤ t=t_i ≤ (RJ)^(−4).

For large enough α(U), one can choose q=α(U)−C−7 for primal, or the
largest power of two up to α(U)−C−7 for dual, so that

    M ≤ U,        M^100 ≤ i.                                   (7)

Indeed if k=α(U), then U>A_{k−1}(3)≥2^(2^(A_{k−3}(3))) for large k,
and i≥(log₂ log₂ U)/2. The extra levels absorb the fixed power
and constants. Thus l has the required order on each side. For bounded
α(U) use the baseline below, not a small infeasible sampling parameter.

## 3. Uniform signs on this level

Use the formulas and symbols of §4 of the endpoint note on **g₀**.
We record explicit polynomial losses because the tables now change
with i. On 0≤u≤1−M^(−2), the denominator q_i(1+u) in the profile
lies between 1−u and 1−u+3/(2i). By the mean value theorem and
the gate error ≤2^(−i),

    |P_i(1+u)+F″(u)| ≤ O(M⁵/i),       |F″(u)| ≤ M³.

Earlier levels contribute O(t), later levels O((i+1)^(5/2)t⁴),
and s itself is O(t). Thus the error inside the parenthesis of
(4) is O(M⁵/i). In (5), E=E₀+O(t), w=w₀+O(t), D=D₀+O(t),
D_s=O(1), and w²−U(s)=O(δt M³); here U(s) denotes the intrinsic
slope threshold, not the cardinality budget. Substitution gives
G_ss=C₀δ[F″(u)+O(M⁵/i)], and G_s at t has error O(δt²) from
its stated main term. Also J_s=H+O(t) since its formula uses only
s,g₀,g₀′,w. Consequently the two little-o errors inside the
brackets of (6) may both be replaced by O(M⁵/i).

With ℓ=(C₀/H)δt, W=H t ℓ³, the normalized graph-minus-row gap
therefore differs from the target cubic gap by O(M⁸/i):
the two coefficient errors cost O(M⁵/i)(M²+M³); the slope
perturbation in G,J costs O(ℓ M³+ℓ² M⁴); the fourth-order
remainder costs O(δ M⁴). By (7) this leaves gap at least W/(2M)
in physical height. All contacts tend to the same regular upper
arc, so the absolute normalized implicit ellipse residual is
Ω(W/M) as well, by the derivative in y. As W is a positive
constant times i³ t⁷, this dominates t⁹. Replace the semiaxes by
the mesh shapes of §1 and round each point and center to the grid
of step t³². The implicit residual is locally uniformly Lipschitz
in all these parameters. Every sign persists. Row abscissae are
separated by at least ℓ/M before rounding; columns needed for dual
are distinguished by their full incidence patterns. No general
position or transcendental comparison is used to choose a net.

## 4. Replication and bounded parameters

The realized table uses at most L≤U ratios and center abscissae,
and every log aspect is in (0,3t]⊂(0,1/J]. Make
k=⌊Rl/(8V)⌋ copies by vertical translations at consecutive multiples
of 8 (the initial chart can be taken close to unit semiaxes).
There are no cross incidences and no additional center lines or
ratios. Restrict each copy to the retained vertices. The heavy
threshold is at most kV/R≤l/8; every net must therefore pay more
than kV/100000=Ω(Rl). All parameters have O(log(RJ)) bits,
including the O(R) integer part of the vertical offsets.

If no line budget is imposed, translate instead along the common
tangent direction (1,w) with abscissa spacings c/R, for a fixed
small c>0. Round each translation vector to step t³². To see that
cross incidences remain false, before rounding write a row as
(x,wx+e) with |x|=O(ℓ M)=o(1/R) and
|e|=O(ℓ² M²+WM)=o(1/R²). The j-th upper arc at horizontal offset z
is bounded above by W d_j+w_j z−c₁ z² with c₁>0 uniformly on
the short window. At another copy |z|≥c/(2R), and both
W|d_j| and |w_j−w| are o(1/R²). The quadratic loss thus excludes
the row with margin Ω(1/R²), much larger than all rounding and
mesh changes. Since k≤R, all centers stay within a short neighborhood
of one point, interior to all ellipses. This alternative does not
claim the T-line constraint.

Finally for bounded α(U), use one dyadic mesh shape and
k=⌈R⌉−1 isolated translates, one point per translate. For a common
interior point with no line constraint, place top vertices at
horizontal spacing c/R and the sites just t³² below their respective
top vertices, rounding the center abscissae to step t³² first.
The same strictly concave graph estimate at slope zero separates
copies, and the centers stay close. Both baselines have
1>k/R, as required.

This is an existence and bit-length result. It does not claim a
polynomial-time algorithm to evaluate the fixed law, or that the same
law from the analytic version already contains any exact dyadic pair.

## Finite control

With assertions enabled, run
`python3 -B endpoint-dyadic-check.py | diff -u DYADIC-CHECK.txt -`.
The test uses the finite model patch of
[the transfer check](endpoint-transfer-check.py), not the infinite
staircase. Seven dyadic β values put the nominal parameters exactly
on mesh nodes. Rational Taylor enclosures certify nearest t³²-grid
rounding of both semiaxes. Centers and sites are dyadics from outward
enclosures, and all 5,376 comparisons on replicated pairs evaluate
the physical quadratic inequality by integers after common scaling.
These are finite controls of the mesh and replication mechanics, not
a computation of g or of an Ackermann-size witness.
