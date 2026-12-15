# Two gates for arbitrary prescribed radii, selecting points

Use the **primal** model of [arbitrary-radii](arbitrary-radii.md).
The data are points of diameter ≤D in three dimensions. Queries
are open balls with radii in S⊂[1,2] and center diameter ≤A. Every
pair must have physical clearance |‖x−c‖−r|≥η. Assume 0<A,D≤1
and 0<η≤1/64. Let

    h = η/D²,   K = maximum size of an h-separated subset of S of span ≤A.

For d≥1 set n=2^d and b_d=4d²+51d+34.

**Theorem.** If log₂ K ≥ 18n + b_d + 7, then the following table
is realizable. For each of the n² cells (s,t), 0≤s,t<n, there
is one ball. For each horizontal binary prefix I (including
the empty prefix) and **every nonempty consecutive** vertical
interval J there is one point. Membership is exactly

    point(I,J) in ball(s,t)    iff    s∈I and t∈J.

Here I denotes the full set of d-bit indices with that prefix.
The table uses n radii from S, one per t. The points are distinct
and all the balls contain zero strictly. More directly, the same
conclusions hold if S contains

    r_t = R₀ − e u_t,   0≤t<n,     R₀∈[1,2],     e∈{1,−1},
    u_0 ≥ 2^(b_d) h,   u_(n−1) ≤ A/128,   u_(t+1) ≥ 256 u_t.       (1)

R₀ need not be an allowed radius. The ratios in (1) have **no
upper bound**. In particular (1) can use a palette of size just n.

Taking only the dyadic blocks of dimensions 2^i by 2^(d−i),
0≤i≤d, and then only the even-indexed ones, gives the hard table of
[Cao–Xiao–Zhao v2 §2](https://arxiv.org/html/2612.15139v2#S2).
Their Lemma 2.2 and Proposition 2.3 give VC dimension two on
that restriction and strong-net cost at least R log₂(R)/9 even
at strict threshold N/R, using 2^(d−1)≤2R/3<2^d, R≥2.
Thus for **arbitrary** S the sufficient lower bound on log₂ K
for this conclusion drops from O(R³) to O(R). Specifically, the
old [arbitrary-radii](arbitrary-radii.md) construction required
256·8^d in place of 18·2^d + O(d²). For the separate hypothesis
(1) even the loss in clearance relative to D²u_0 is just a
square logarithm in the exponent, not a power of n.

This does not replace the better [polynomial-spread guarantee](radius-packing.md)
in its domain, or imply necessity of the packing threshold. It
also differs from [dual-ordered](dual-ordered.md), where the
selectable objects are balls. No short-bit assertion is made for
arbitrary reals in S.

## 1. Extraction

Subdivide a witnessing window in K into 128 equal parts and
keep a largest part, with ties at boundaries assigned once.
Taking every 2^(b_d)-th entry starting with the first leaves at
least 2^(18n) entries of span ≤A/128 and gaps ≥2^(b_d)h.

At each of 18n steps bisect the current span and retain a half
with at least half the entries (assign midpoint ties consistently).
Record the opposite extreme. The set is still nonsingleton before
the last step. Choose a final survivor R₀. At each step the
distance of the recorded extreme from R₀ lies between half and
all of the then-current span. Take steps 1,10,19,…,18n−8,
giving 2n offsets, each at least 256 times its successor by
span halving. At least n of their signs agree. Reverse n of that
sign to obtain (1), with the minimum gap inherited from thinning.

## 2. A slope chosen for each cell

Fix (1). Read d binary digits, most significant first, as a
base-B fraction a_s, B=4096n. Set

    θ_* = B^(−d)/16,    σ = D θ_* /(16n),    W_t = 5 − t/n.

For a cell write a=a_s, W=W_t, u=u_t, r=r_t, L=1+eW.
Choose λ in [u/16,u] to satisfy

    R₀² (1−Lλ)² + W² λ²/4 + σ² a² λ(λ−1) = r².                     (2)

Indeed 3≤|L|≤6 and sign L=e. On [0,u] the left side has
derivative of sign −e, since its derivative at zero differs from
−2R₀²L by ≤σ² and its change in derivative is at most
2(36R₀²+8)u, with u≤1/128. At λ=u/16 the change from R₀²
has magnitude ≤(12R₀²+σ²)u/16+(36R₀²+8)(u/16)²<1.6R₀u.
At λ=u its magnitude is ≥(6R₀²−σ²)u−(36R₀²+8)u²>4R₀u.
The target change is of sign −e and magnitude in [1.9,2.1]R₀u.
This proves existence and uniqueness in the stated interval.
Use the center

    c = (σ λ a, −W λ/2, R₀ L λ).

It has norm ≤16u≤A/8, proving the center and common-point claims.
Equation (2) is equivalent to

    ‖c‖² − 2R₀ c₃ + R₀² − r² = σ² λ a².                          (3)

The choice of λ may depend on s, but the radius does not.

## 3. Two independent interval endpoints

Take a horizontal prefix of length j with first index v and
J=[w,w+p−1] with p≥1, not necessarily dyadic. Set

    θ = B^(−j)/16,        Y = θ²,
    m = √(5−(w+p−1/2)/n),   X = a_v + θ m,
    G = Y u_w p/(64n).

The square of the horizontal shift m tests the **last** vertical
index via W_t. The norm increment G tests the **first** via u_w.
Choose T∈[−1,1] by

    T = X² − G + σ² H(T),     H(T) = (−eT−Y)² + T²/(4R₀²),

and use the point

    x = (σX, σ²(−eT−Y), R₀−σ²T/(2R₀)).

Here X≤1/2, G≤1/128, H≤5 and |H'|≤5 on that interval. Thus
the right side is a contraction into the interval, and x is within
3σ of (0,0,R₀). This proves the diameter bound. Exactly

    ‖x‖² = R₀² + σ² G.

Put y=(a_s−a_v)/θ. Using (3), the normalized signed power is

    (‖x−c‖²−r²)/(σ²λ Y)
        = (m−y)² − W_t + (1−λ) u_w p/(64 n λ) + σ² H(T)/Y.         (4)

In particular the T terms from the two center coordinates combine
to λT before division by λ. The term −G in T does not need to
be small relative to the margin: it supplies the factor 1−λ.
Also 0≤σ² H(T)/Y≤5/(256n²)≤1/(32n).

Outside the horizontal prefix, first disagreement and the geometric
tail give |y|≥16(1−1/(B−1))>15. This gives a positive value
above 1 in (4). Within the prefix, |y|≤16/(B−1)≤1/(255n);
thus |(m−y)²−m²|≤1/(32n). It remains to compare

    m²−W_t = (t−w−p+1/2)/n,       Z=(1−λ)u_w p/(64nλ).

* For t≥w+p the first term is ≥1/(2n) and Z≥0.
* For t=w−k, k≥1, (1) and λ≤u_t give
  Z≥(127/128) 4·256^(k−1) p/n ≥ (p+k)/n.
  Their sum is again ≥1/(2n).
* For t=w+k, 0≤k<p, λ≥u_t/16 gives
  Z≤p/(4n·256^k)≤(p−k)/(4n), since p/(p−k)≤k+1.
  The first term is ≤−(p−k)/(2n). This leaves at least 1/(4n)
  of negative gap.

The absolute value of (4) is therefore ≥1/(8n) with the required
sign. Dividing the power by distance plus radius (≤6), the
physical gap is at least

    σ² u_0 θ_*² / (768 n) = D² u_0 θ_*^4 / (196608 n³)
       ≥ 2^(−b_d) D² u_0 ≥ η.

Distinct blocks have different traces on the cells and thus
different point coordinates. This proves the theorem.

## Reproduction

Run `python3 -B primal_gates.py | diff -u PRIMAL-GATES-CHECK.txt -`.
The standard-library checker uses dyadic floors of the radical
solutions and then checks the actual rounded coordinates by integer
squared-distance comparisons, retaining the exact prescribed radii.
It checks **all** prefixes and intervals, including both orientations,
unthinned ratio 256, and a gap with another 1201 binary orders.
The finite checks do not substitute for the proof above.
