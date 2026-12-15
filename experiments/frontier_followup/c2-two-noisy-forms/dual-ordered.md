# Dual nets: polynomial local packing suffices for every prescribed radius set

Use [dual-palette](dual-palette.md). Select input open balls of
radii in a prescribed nonempty set S⊂[1,2], center diameter ≤A.
Query points have diameter ≤D, with 0<A,D≤1 and physical clearance
|‖x−c‖−r|≥η on **every** pair, 0<η≤1/64. Put

    h = η/D²,    K = maximum size of an h-separated subset of S of diameter ≤A.

**Theorem.** For every integer d≥1,

    K ≥ 2^(384d)

suffices for the entire depth-d incidence table: n=2^d, points
indexed by cells of an n by n grid, balls indexed by all (d+1)n
aligned blocks of side lengths 2^i, 2^(d−i), 0≤i≤d. A ball contains
a point exactly for a cell in the block. The radii are used **as
given**, with at most n distinct values; the balls contain zero.
There is no upper bound on the ratio of largest to smallest gap.

Thus K≥R^C for a sufficiently large absolute C already forces
worst-case dual cost Θ(R log R) at the given budgets. Take depth
2^(d−1)≤2R/3<2^d for R≥2, keep blocks with both indices even,
and apply [Cao–Xiao–Zhao v2, §2](https://arxiv.org/html/2612.15139v2#S2).
Selecting fewer than R log₂(R)/9 balls misses a query covered by
more than N/R of the N retained balls. The finite query family on
the labels has VC dimension two. The upper is ordinary VC theory.

The previous sufficient condition in [dual-palette §2](dual-palette.md)
was K≥2^(256·8^d). The [short grid](dual-short-grid.md) needs
only d+1 radii, but chooses their values. Here the only parameter
of the *arbitrary given palette* is local packing. For example, given
an arithmetic progression, or any irregular list in the window with
minimum gap ≥h, polynomially many radii suffice. This is not a lower
bound on K required, nor a short-bit claim about arbitrary reals,
nor a result for selecting points.

The proof uses two alternatives. Approaching a pivot from below,
a patch on a surface of revolution handles ratios with no upper
bound. In the other case an ordered subsequence has large enough
gaps **after** each aligned block. A convex polygonal graph then
separates its vertical blocks. Both the heights and the sphere
parameters must be corrected: an error small relative to the whole
radius span could still swamp the smallest gap.

## 1. A one-sided extraction lemma

Select a packing witnessing the hypothesis. Split its window into
64 equal parts and keep a largest part; retain every 2^(256d)-th
element there, starting with the first. The resulting list has at
least 2^(116d) entries, span ≤A/64 and minimum gap at least

    g = 2^(256d) h.

Recursively split each nonsingleton list at the midpoint of its
current span (ties left). Each child is nonempty and has span at
most half that of its parent. If any root-to-leaf path takes ≥24d+1
**right** turns, let R₀ be its leaf. Use the minimum of the parent
list at the 1st, 25th, …, (24d+1)st right turns as the d+1 radii.
At a right turn R₀ lies at distance between half and all of the
current span from that minimum. Thus

    r_i = R₀−m_i,      m_0≤A/64,     m_d≥g,     m_i/m_(i+1)≥2^23.    (1)

This is the case of §2.

Otherwise we can find n increasing entries r_0,…,r_(n−1)
satisfying, for **every** aligned binary block [l,u] of indices
with u<n−1,

    r_u−r_l ≤ r_(u+1)−r_u.                                           (2)

To prove this, for any sublist P in the tree let M(P) be the
maximum power-of-two subsequence length satisfying (2), and let
a(P) be the maximum number of right turns from P. We show

    |P| ≤ 17^a(P) M(P)².                                              (3)

For a nonsingleton, follow its left spine to the minimum. Apart
from this one leaf all entries partition into right sibling lists
P_j at spine depths j=0,1,… . For each parity separately take the
siblings in **decreasing** j (increasing numerical order). Each
new sibling is separated from all earlier siblings by at least
their combined span: relative to the current parent interval of
length L they are in its first quarter, the new sibling in its
right half.

Start at length b=0 and process each such sibling with m=M(P_j):
truncate the accumulated list to length m⌊b/m⌋ and append a whole
witness of length m. The length strictly increases. The result
satisfies (2) on all aligned blocks followed by a next entry:
old internal blocks keep their gaps, any block ending at the
junction has its gap by separation, and an aligned block ending
strictly inside the new chunk has length <m and lies wholly in
that chunk by alignment. This reasoning also applies after any
prefix truncation. For final length B the largest power-of-two
prefix gives B≤2M(P). There are ≤B/m uses of any fixed m since
⌊b/m⌋ increases on each such use and never decreases. Consequently

    Σ_j M(P_j)² ≤ B Σ_(dyadic m≤B) m ≤ 2B² ≤ 8M(P)²

for that parity. Both parities together cost at most 16M(P)².
Each sibling has a(P_j)≤a(P)−1, so induction, including the one
minimum leaf, proves (3); singletons are immediate. Since here
a(P)≤24d and |P|≥2^(116d), this yields M(P)≥2^d. Take a prefix
as needed. No bound on the height of the tree is used.

## 2. A surface of revolution for (1)

Use ρ=D/64, T=m_0, and e_i such that

    L_i=4^(−e_i) ≤ m_i < 4 L_i.

Thus e_(i+1)−e_i≥11. Set j=d−i and define the horizontal and
vertical digit scales, also including dummy scales for prefix zero,

    x_j=ρ 32^j √(L_d/L_i),     y_i=ρ 32^j √(L_d/L_0),
    α_i=ρ² 32^(2j) L_d = L_i x_j² = L_0 y_i².

Both scale sequences decrease in their own indices by factors ≥32,
and x_0,y_0≤ρ. For grid indices s,t read their d binary digits
most significant first with weights x_1,…,x_d and y_1,…,y_d,
giving a,b. Write X,Y for their counterparts at a block's first
cell. In the correct prefix of length j, |a−X|≤x_j/31; outside
that prefix |a−X|≥30x_j/31 by first disagreement. Similarly for
b at length i.

Let C(v)=(1−v²)/(1+v²), S(v)=2v/(1+v²), and set

    Φ(k,a,b) = ((T+k C(a)) C(b), (T+k C(a)) S(b), k S(a)).
    query p = Φ(R₀,a,b),    center c = Φ(u,X,Y),   u=m_i+α_i/4.

For radius r_i the power is **exactly**

    (r_i−α_i/4)²−r_i²
    + 4R₀ u (a−X)² / [(1+a²)(1+X²)]
    + 4(T+R₀ C(a))(T+u C(X)) (b−Y)² / [(1+b²)(1+Y²)].

Indeed the last term accounts for the azimuthal difference;
in a common meridian the first two terms are the cosine law.
Here α_i≤ρ² m_i, u≤1.001 m_i, all arguments ≤ρ/31, T≤1/64.
The two squared-difference coefficients lie in [3m_i,9m_i] and
[3T,18T], respectively. The constant is between −α_i and
−0.49α_i. Thus on hits the added terms sum to at most
108α_i/31²; on misses one contributes at least
3(30/31)²α_i. The power gap is ≥α_i/4. Since distance plus
radius is ≤6 and α_i≥ρ² g/4, the physical clearance exceeds η.
Centers have norm ≤T+u≤3A/64, and a query is within 10ρ of
(T+R₀,0,0) by the chord formula, so the diameters fit. This
case uses exactly d+1 radii.

## 3. Last-index slopes for (2)

Now use the n selected radii of (2), zero-based. Write R₀=r_0,
and put

    σ=D·2^(−16d),     b=2^(−32d),      x_j=256^(−j),     v_i=b 256^(−i).

As in §2, read horizontal and vertical digits with weights
x_1,…,x_d and v_1,…,v_d, obtaining a_s and V_t; bounds for a prefix
are now 1/255 inside and 254/255 outside, in the corresponding
scale. Put F(q)=R₀²(1+q)²+q²/4.

Construct increasing slopes q_t and conjugate heights H_t starting
with q_0=H_0=0. Require

    F(q_t)−σ² H_t = r_t²,
    H_(t+1)−H_t = (q_(t+1)−q_t)(V_t+V_(t+1))/2.                     (4)

At each step the substitution in the first equation gives a
strictly increasing quadratic for q_(t+1)≥q_t with unique solution.
The slope increments satisfy

    Δr/6 ≤ Δq ≤ 3Δr.

Indeed Δq multiplies 2R₀²+(R₀²+1/4)(q_t+q_(t+1))−σ²(V_t+V_(t+1))/2
to give Δ(r²). The factor is ≥2−σ² b, so q_t≤3A/64 throughout
and the factor is then ≤9. Let G_t=q_t V_t−H_t. Then G_0=0,
the successive chord slopes of G against V are (q_t+q_(t+1))/2
and 0≤G_t≤q_t b.

Consider a block with vertical indices [l,u], level i, j=d−i,
horizontal first value X. Use the slope q_u and radius r_u of
the **last** vertical index, not an interpolated radius. Put

    p=max{g/6,q_u−q_l},      α=p v_i,        λ=α/x_j²,
    E_t=G_t−q_u V_t+H_u.

All E_t are nonnegative by convexity and E_u=0. For t∈[l,u]
the slopes differ from q_u by at most p, so E_t≤α/255. To the
left of l the slope deficit is ≥p/2, since the adjacent q gap
is ≥g/6. To the right of u the slope excess is ≥p/36: by (2),
q_u−q_l≤3(r_u−r_l)≤18(q_(u+1)−q_u). Therefore outside the
block E_t≥(254/255)α/36, using prefix separation from the nearest
endpoint. Missing sides require no bound. In particular

    J = λ(a_s−X)² + E_t − α/64                                        (5)

is negative on hits and positive on misses with |J|≥α/100.
Note p≤3A/64 and λ≤2^(−16d) p. No global ratio of spans enters.

## 4. Exact cancellation and the true balls

For each query abbreviate a=a_s, V=V_t, G=G_t. Choose T∈[−1,1]
solving

    T = a² + σ²[(T−V)² + T²/(4R₀²)] − G,

and use the point

    z = (σa, σ²(T−V), R₀−σ² T/(2R₀)).

The right side maps the interval into itself with derivative below
1/2 in magnitude; |T−a²|≤3σ²+b. By construction ‖z‖²=R₀²+σ²G.
The key is that the **same** T appears linearly in the second
and third coordinates. It will be multiplied only by λ, never by
a possibly much larger background slope.

For this block take the center and its scalar equation

    c=(σλX, −q/2, R₀(λ−q)),
    R₀²(1−λ+q)² + q²/4 + σ² λ² X² =
        r_u² + σ²(λ X² + H_u − α/64).                                (6)

Choose the solution q∈[q_u,q_u+8λ]. At q=q_u the left side
minus right is negative and ≥−10λ by (4), α≤λ and X≤1.
The derivative for q≥q_u is ≥3/2. Hence the indicated root exists.
Now expanding gives

    (‖z−c‖²−r_u²)/σ² = J + λ(T−a²) − (q−q_u)V.

The two errors sum in magnitude to ≤λ(3σ²+9b)≤α/4096 since
x_j²≥2^(−16d). This proves all signs and absolute power ≥σ²α/128.
We have q≤4A/64 and ‖c‖≤3·4A/64. All queries are within 3σ of
(0,0,R₀). Thus diameters fit, every ball contains zero, and
distance plus radius is ≤6. Finally

    σ² α / 768 ≥ D² 2^(−72d) g / 4608 > η.

Equation (4) paid the height correction in advance. Dropping its
σ²H_t term would create an uncontrolled slope shift on tiny gaps.
All blocks have different traces on the grid, so the input balls
are distinct before as well as after the even-index restriction.

## Reproduction

Run `python3 -B dual_ordered.py | diff -u DUAL-ORDERED-CHECK.txt -`.
The program checks the extraction invariant on finite lists and
exact squared distances for explicit instances of both lifts, with
all blocks before parity filtering. For §4 it rounds to a fine
dyadic mesh and certifies the resulting actual coordinates using
integer comparisons. The asymptotic result is by the proof, not
by extrapolation of those computations.
