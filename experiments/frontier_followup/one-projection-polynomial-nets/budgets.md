# Mean precision, adaptive axes and local crowding

This is a consequence of [the one-projection theorem](README.md), with
the same conventions. In particular the cylinder means (x,y,y²/2)
and only x,y are counted. The exponent in any Ω below is not a
claim about a fixed embedding of a particular binary grid.

## 1. Even a power tail on the cheaper coordinate suffices

Charge each point P the smaller b(P) of the two rational coding lengths
of x and y, where a length is the maximum bit length of numerator
and denominator, at least one; charge infinity for an irrational
coordinate. The short axis can be different at every point. For
B≥1, α>0 fixed, suppose only that

    #{P : b(P)>tB} ≤ N t^(−α)      for all real t≥1.             (T)

This includes the moment assumption mean b(P)^α ≤ B^α, in particular
an **average** budget B at α=1. No pointwise maximum and no common
short axis need be supplied. For the polynomial family (fixed d≥2),
ellipses, and arbitrary balls on the parabolic cylinder, the worst
strong-net cost under either the moment or tail assumption is still

    Θ_{d,α}(min{N, R [1+ln min(R,B)]}).

The lower bound already uses only one predetermined axis at all sites.
For the upper bound assume B≤R, using ordinary VC sampling otherwise.
Split into layers j=0 with b≤B and j≥1 with
2^(j−1)B<b≤2^j B. Split each further by which axis is cheaper.
For a nonempty part i=(j,axis) of mass μ_i (fraction of N), write

    w_i = 1 + ln(2^j B),    Z = Σ_i sqrt(μ_i w_i),
    λ_i = sqrt(μ_i w_i)/Z.

Hit everything with at least λ_i N/R points in that part. A query
of size ≥N/R must pass at least one of these thresholds. The local
inverse fraction is A_i=μ_i R/λ_i. If A_i<1 there is no local
obligation; otherwise apply the main result with max{2,A_i} and
the indicated projection. The per-part cost is O_d(A_i w_i), and
the total is O_d(R Z²). By (T),

    Z ≤ 2 sqrt(1+ln B)
         + 2 Σ_{j≥1} 2^(−α(j−1)/2) sqrt(1+ln B+j ln 2)
      = O_α(sqrt(1+ln B)).

All choices project to original input points. This is not the cost of
an encoding of the entire point: one coordinate can remain arbitrary.

More generally the proof works for any finite nonempty-part partition
with local spread parameters H_i and w_i=1+ln H_i. In particular one
can charge a real site a geometric cost: in each projection take
1+ceil(log₂(diameter / distance to nearest **distinct value**)),
or one if the projection is constant, then take the cheaper axis.
Every subset charged on a given axis at cost ≤L has H≤L. The same
tail upper bound holds. These costs are invariant under separate
changes of units and translations. They are not rational bit lengths.

## 2. What a full logarithm forces

Suppose τ≥c R ln R, fixed c>0 and large R. For any threshold B,
put η=#{P:b(P)>B}/N. Split the other points into the two choices of
axis and give each of these three parts threshold N/(3R). As above,
skip impossible thresholds. Using ordinary VC sampling on the tail,

    τ ≤ C_d R [1+ln B + η (1+ln R)].

Taking B=R^δ with δ>0 sufficiently small in terms of c,d forces
η≥c'_{c,d}>0. Thus **linearly many sites simultaneously need high
precision in both coordinates**, not just two outliers separately.
The same conclusion applies to the geometric costs above.

There is a stronger crowding test even when equal coordinates occur.
Fix L≥1, and on each axis with diameter D>0 count, for a site P,
the number of distinct projected values (including its own) within
distance D·2^(−L). A constant projection has count one. Call η_K
the fraction with both counts >K, K a positive integer. Then

    τ ≤ C_d R [K (1+ln(1+L)) + η_K (1+ln R)].

Indeed put sites with first count ≤K in an x class, the remaining
ones of second count ≤K in a y class, and keep the tail. On each
class the graph of distinct projected values joined at distance
≤D·2^(−L) has maximum degree ≤K−1. Color greedily with K colors,
keeping equal values together. Each color has H≤1+ceil(L). Give
the tail threshold N/(2R) and each of the ≤2K colors N/(4KR).
The one-projection cost summed over the colors proves the claim.

In particular, at **every fixed polynomial resolution** L=A log₂ R,
A>0 fixed, a full logarithm forces a positive fraction of sites to
have Ω_{c,d,A}(ln R/ln ln R) distinct nearby coordinate values on
**each** axis, by taking K a small constant times that ratio.
The x and y neighbors need not be the same points. No Euclidean
nearest-neighbor conclusion or free-ball result is asserted.

Run `python3 -B budgets.py | diff -u BUDGET-CHECK.txt -` for finite
tests of the partition and coloring argument; the inequalities with
asymptotic constants come from the proof, not from fitting these data.
