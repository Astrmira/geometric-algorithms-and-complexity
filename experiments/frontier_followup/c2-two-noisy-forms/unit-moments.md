# Unit balls: sharp moment powers and the diameter–margin transition

Fix dimension d≥2 and q>0. There are N labelled sites in ℝ^d. All
queries are **open balls of radius exactly one**, and for every query
center c and every label x assume the physical clearance

    | ‖x−c‖ − 1 | ≥ η,                   0 < η ≤ 1/64.

Let τ be the minimum number of original labels hitting every trace of
size ≥N/R, R≥2. Put V_q=inf_y (Σ_i ‖x_i−y‖^q/N)^(1/q). In the
bounded version all sites must lie in the unit ball about zero;
centers need not. In the free version the sites have no bound.

**Theorem.** Under V_q≤Kη^p for fixed K,p>0, take the supremum at
each R over all instances and clearances. Put a=(d−1)/2. The orders
are as follows (all entries are Θ).

| dimension | condition | bounded sites | free sites |
|---|---|---|---|
| 2 | 0<p<1 | R | R |
| 3 | 0<p<1/2 | R log R | R log R |
| 3 | 1/2≤p<1 | R | R |
| ≥4 | 0<p<1 | R log R | R log R |
| all d≥2 | p≥1 | R^(a/(a+pq)) | R^(d/(d+q)) |

In particular in 3D, p≥1 gives **R^(1/(1+pq)) versus R^(3/(3+q))**.
The second is driven by arbitrarily distant outliers even at fixed
clearance. No pointwise radius bound follows from a small moment.
The same orders hold for absolute unit-ball **power** clearance
|‖x−c‖²−1|≥η instead. Physical clearance implies power clearance;
the converse gives physical clearance ≥η/3 for these η.

For a general budget V_q≤b(η), a uniform linear bound in d=3 is
equivalent to b(η)=O(√η) at zero; in d≥4 replace √η by η. Failure
gives full logarithmic order, even in the bounded version. In d=3
the lower construction puts the **sites in a shrinking patch of
radius O(σ) while retaining distance margin Ω(σ²)**. Its constants
depend on the finite hard table. In particular this says nothing
about logarithmic coordinate bit length.

## 1. Packing the k-threshold witnesses using only d−1 parameters

Suppose n labels lie in a ball of radius D>0, and the absolute
threshold is t with 0<t≤n. Put r=n/t. We prove

    H(D)=η^(−a)(D^a+D^d),
    τ_group(t) ≤ C_d min{ 1+H(D), r log(2+(1+H(D))/r) }.             (1)

First assume 0<D≤1/16 and translate the patch center to zero.
Any nontrivial test has center at distance between 1−D and 1+D.
By a bounded list of rotations we can work in charts where the center
is (w,z), ‖w‖≤1/4, z>1/2. A label x=(v,h) is hit just when

    f_x(w) = h + √(1−‖w−v‖²) − √(1−‖w‖²) > z − √(1−‖w‖²).

This comparison has absolute gap ≥η: moving the center vertically to
equality reaches the unit sphere about x, hence travels at least the
shortest distance to that sphere. Throughout the parameter ball,
f_x and its derivatives through order two are O_d(D), by bounded
third derivatives of the square root on ‖w‖≤1/2.

Write k=⌈t⌉. For each k-subset J put

    g_J = (Σ_{x∈J} f_x)/(kD) + A ‖w‖²,      g=max_J g_J.

For a sufficiently large fixed A the g_J are convex with uniformly
bounded gradients. At each required w mark w+u in **dimension d−1**
where u=∇g_J(w) for a maximizing J. For two marks we have

    ‖(w+u)−(w'+u')‖² ≥ 2 (w−w')·(u−u')
                      ≥ 2 [g(w)−g_J'(w)].

Indeed the middle scalar product is the sum of two nonnegative
support gaps for g, and the tangent of g_J' underestimates g_J'.
A maximal √(η/D)-separated selection of the marks has size
O_d(1+(D/η)^a) by ordinary volume packing. Its selected subsets
approximate the top k mean of the f_x from below to error ≤η/2.
It suffices to keep one center per trace, so all selections are finite.

For any test having at least k hits, a selected subset therefore has
≥3k/4 hits: pair replacements of the top k with displaced sites;
each replacement outside loses ≥2η, and every other loss is
nonnegative. This is the top-k argument of
[mean-powers §1](mean-powers.md), now applied to curved height
functions. One arbitrary k-subset also handles all-hit queries.

For larger D partition into grid cubes fitting in radius 1/16.
There are O_d(1+D^d) occupied cubes and each unit ball meets at
most L_d cubes. Use absolute threshold t/L_d on each and skip
smaller groups. Thus in both cases we have O_d(1+H(D)) candidate
subsets of size ≥t/L_d, and every heavy query hits at least 3/4
of one. This uses the fixed radius twice: in the height functions
and in the bound on the number of cubes touched.

Taking constant-size local 1/2-nets gives the first bound in (1).
For the second, draw ⌈A' r log(2+(1+H(D))/r)⌉ uniform independent
labels globally within the group. For each candidate subset the
conditional draws there are uniform, and the expected local count
is ≥(A'/L_d) log(2+(1+H(D))/r). A binomial tail and the
[Haussler–Welzl fixed-threshold bound](https://doi.org/10.1007/BF02187876)
for balls (bounded VC dimension by paraboloid lifting) give failure
probability as a local 1/2-net at most C_d(2+(1+H(D))/r)^(−2)
for large A'. Repair each failure with a constant-size local net.
Expected repairs cost O_d(r), proving (1).

## 2. Pointwise-in-budget bounds and matching dilute packings

Fix a finite budget b>0 at the given η. Let D_* be the positive root

    D_*^q H(D_*) = R b^q,                  H_*=H(D_*).

In the free version the worst τ satisfies

    c (1+min{R,H_*}) ≤ sup τ ≤ C (1+H_*).                           (2)

In the bounded version insert η^(−a) in the minimum on the left
and replace H_* by min{H_*,η^(−a)} on the right. Thus these bounds
already match throughout the sublinear range. Constants depend only
on d,q. For b=0 take D_*=0.

For the upper bound split around a minimizing y (it exists by
coercivity). Pay radius D_* by the first part of (1) at half
threshold. Group j≥1 has radii in (2^(j−1)D_*,2^j D_*] and fraction
≤(b/D_*)^q 2^(−q(j−1)). Divide the remaining half of N/R in
proportions 2^(−q(j−1)/2). Each non-skipped group's relative parameter
is at most C_q H_* 2^(−q(j−1)/2), and H(2^j D_*)≤2^(dj) H_*.
Using monotonicity in r of the second part of (1) gives cost at most
C_{d,q}(1+H_*)(1+j)2^(−q(j−1)/2) per group. Sum and, for bounded
sites, also use (1) at radius one.

For the lower bound let D=D_* (capped at 1 for bounded sites).
Inside the D-ball one can place Ω_d(H(D)) individually isolatable
sites with the required margin while also missing the origin, when
D≥4η. Indeed for D≤1/4 use radius D sites D u, with unit directions
at chord separation ≥2√(η/D). Such a packing has Ω_d((D/η)^a)
members by spherical cap area. The isolating center (1+D−η)u
has distance 1−η to the target, and squared distance to D v equal to

    (1−η)² + D(1+D−η) ‖u−v‖² ≥ (1+η)²       (v≠u).

For 1/4≤D≤16 use radius 1/4 instead, losing only dimension-dependent
constants. For D>16 repeat this last cloud at Ω_d(D^d) grid
locations spaced four apart, ≥4 from zero and ≤D−1/4 from it.
All other clouds and zero are missed with slack.

Take N=⌊R⌋; keep J=⌊c min{R,H(D)}⌋ isolated sites, padding by
zero. Then V_q^q≤J D^q/N≤b^q for c small. Each singleton is heavy.
If J=0 or D<4η a one-site example suffices for the stated constant.
Repeating every label uniformly allows arbitrarily large absolute
thresholds. The argument gives (2), not a matching superlinear
estimate at each prescribed ratio.

With b=Kη^p and p≥1, if D_*≤1 then

    H_* ≍ R^(a/(a+q)) η^(aq(p−1)/(a+q)).

For D_*≥1 replace the right side by
R^(d/(d+q)) η^(q(dp−a)/(d+q)). Both are O(R^(d/(d+q))) and a
fixed clearance gives the matching free lower bound via (2).
For bounded sites split at η₀=R^(−1/(a+pq)). Above η₀ use η^(−a);
below, D_*≤O_K(1) so the first formula holds up to constants,
giving O(R^(a/(a+pq))). Taking η=η₀ gives D_* comparable to one,
and (2) yields the matching lower bound.

## 3. The linear and full-log regimes

For d=2 the lift to three-dimensional halfspaces gives linear cost
([Har-Peled et al.](https://arxiv.org/abs/1410.3154)). For d=3,
[power-margin](power-margin.md) gives linear cost when b=O(√η).
For all dimensions (2) or its proof gives linear cost at b=O(η).
Away from zero clearance a fixed fine grid suffices independently
of b: each ball meets boundedly many cubes and all labels of a
cube have identical decisions. For p<1 arbitrarily small η lets
min{1/4,Kη^p}/η become arbitrarily large; §2's single-cloud
packing thus gives Ω(R). Ordinary VC theory supplies O(R log R).

In d≥4 one can realize the strict hard 3D ball tables of
[Cao–Xiao–Zhao v2](https://arxiv.org/abs/2612.15139v2) as strict
halfspaces on the four-dimensional paraboloid. For a finite table
write each test as u·x>t with ‖u‖=1. Send x to σx and take unit
balls centered at (1+σt)u. Squared distance minus one divided by
2σ tends to t−u·x, hence clearance is Ω_table(σ) and V_q=O_table(σ).
So b/η unbounded near zero suffices for full logarithmic order.

In d=3 the sharper conversion below is needed. The same public
paper, [§4](https://arxiv.org/html/2612.15139v2#S4), gives finite
strict full-log tables of

    (X−A)² + v² Y² − 2vY < 0,          v>0.

Writing s=1/v and multiplying by s² gives
F=s²(X−A)²+Y²−2sY. This fits the m=0 pattern in
[Note 91](../../../notes/91_quadratic_table_to_unit_balls.md).
We separate its angular parameter h from the site scale σ, unlike
a one-parameter collapse. Put Q=1+h²s² and use

    P=(σX, σ²hY, σ²(−X²+2h²Y²)/2),
    C=(2σh²As², 2hs M/Q, −(1−h²s²) M/Q),
    M=√(1+2σ²h²A²s²−4σ²h⁴A²s⁴).

For fixed h>0 and small σ, ‖C‖²=1+2σ²h²A²s² and

    lim_{σ→0} (‖P−C‖²−1)/(2σ²h²)
      = A²s² − 2As²X + [s²X²−2sY+(1−h²s²)Y²]/Q.

This tends to F as h→0. First freeze h sufficiently small for
all strict signs, then shrink σ arbitrarily. All sites are within
O_table(σ) of zero, all centers can lie arbitrarily near the
negative third unit vector, and all physical clearances are at
least c_table σ². Thus even a **common interior point** is possible.
If b/√η fails to be bounded near zero choose η arbitrarily small
with this ratio sufficiently large for the given table and take
σ=√(η/c_table). This proves the d=3 necessity and completes
the theorem. The unit-ball sign conversion itself has precedents
in [Note 84](../../../notes/84_one_tangent_to_unit_balls.md) and
Note 91; the quantitative two-scale clearance is what matters here.

Run `python3 -B unit_moments.py | diff -u UNIT-MOMENTS-CHECK.txt -`
for exact regression tests, not a verification of the asymptotic
packing argument.
