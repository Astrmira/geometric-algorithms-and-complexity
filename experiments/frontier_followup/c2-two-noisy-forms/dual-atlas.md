# Local palette packing: exact guaranteed cost for dual 3D ball nets

Use the **dual** direction of [dual-palette](dual-palette.md): from N
input open balls choose a subset covering every query point originally
covered by at least N/R balls, R≥2. Radii belong to a given nonempty
S⊂[1,2], centers have diameter ≤A and queries diameter ≤D (0<A,D≤1).
Every pair has physical gap |‖x−c‖−r|≥η, 0<η≤1/64. Let F be the
supremum of the minimum number needed **over instances at these
fixed budgets and this fixed palette**. Write

    H=AD/η,     h=η/D²,    K(b)=max size of a b-separated subset of S of span ≤A,
    K=K(h),     f(R,k)=min{k, R log(2+k/R), R log(2R)}.

**Theorem 1 (arbitrary palette).** For every integer k≥1,

    inf_{A,D,η,S : K≥k} F = Θ(f(R,k)).                                   (1)

The same order holds for K=k and even if (AD)²≤η is additionally
required. Thus K≥R^(1+δ) for **any** fixed δ>0 forces full logarithmic
order, while a promise only of K≥R^(1+o(1)) cannot force it. At
K of order R times a positive fixed power of log R the guaranteed
order is R log log R. This improves the sufficient exponent 384
in [dual-ordered](dual-ordered.md) for *net cost*, not for its single
unbroken incidence table. It does not say K must be large for a
particular palette to work.

**Theorem 2 (designed palette).** In the opposite direction, for
every real H>0 and integer k≥1,

    sup_{A,D,η,S : AD/η=H, (AD)²≤η, K≤k} F
       = Θ(min{1+H, R log(2+(1+H)/R), R log(2R), kR}).                   (2)

The answer is unchanged for |S|≤k in place of K≤k. In particular
the radius-count bound of [dual-short-grid](dual-short-grid.md)
can be attained up to constants even when the clearance-to-size
budget is prescribed, subject to the other two size cutoffs in (2).
The sparse witness uses only one radius per level, shared by all
copies. Neither theorem concerns selecting points or the precision
question in that direction.

## 1. A local copy costs only its share of area

Let M≥1, d≥1 be integers. Write n=2^d, m=⌈√M⌉ and

    t = D/(2^20 m),           h' = η/t² ≤ 2^42 M h.

We realize **M disjoint copies** of the entire depth-d grid in
[dual-ordered](dual-ordered.md), with no cross incidences, all
radii exactly from S and all balls containing the origin, if

    K(h') ≥ 2^(384d).                                                   (3)

This holds in particular if K≥2^(384d+42) M, by taking every
2^42 M-th packing entry starting at the first. More generally,
(3) can be used directly, without this thinning loss on sparse
palettes.

For a single copy with north axis e, write p,c for its query
points and centers and use subscripts ∥,⊥ relative to e. We need

    ‖p−P e‖ ≤ 10t for some common 1≤P≤3,
    |c_∥|≤A/8,       ‖c_⊥‖≤At,         ‖p−c‖²−r² ≥ −At²                (4)

for all pairs, in addition to the local signs and clearance.
Just running a construction with query diameter t need not give
the transverse *center* bound: even a single center with transverse
coordinate of order A would pose a problem. The last bound also
prevents a local hit from being too deep to remove in another copy.

Apply [dual-ordered §1](dual-ordered.md) at spacing h', writing
g=2^(256d) h'. It gives either radii approaching a pivot from
below, or the ordered list whose next gap dominates the span of
each aligned block having a successor.

### 1a. Approaching from below

Use [dual-ordered §2](dual-ordered.md) as written with ρ=t/64
and north the first axis. For clarity, its hypotheses are d+1 radii
r_i=R₀−m_i, with R₀∈[1,2], m_0≤A/64, m_i/m_(i+1)≥2^23 and m_d≥g.
Here P=R₀+m_0, and the local query deviation is ≤10ρ.
The centers have norm ≤3A/64, with their last two coordinates
bounded in norm by 2(3A/64+2A/64)ρ/31 from the formula for S(v)
and the arguments bounded by ρ/31. The power is at least −α_i
where α_i≤ρ²m_i, by the nonnegative chord terms in that formula.
This proves (4). The same proof gives the local physical gap

    ≥ min_i α_i / 24 ≥ ρ² m_d / 96 ≥ t² m_d / 2^20.                     (5)

Here α_i=ρ² 32^(2(d−i)) L_d with L_d>m_d/4. In particular, in
this case the assumption m_d≥g can be weakened all the way to
t²m_d≥2^20 η. We will use this version for (2), without (3) or
any extraction.

### 1b. The ordered list: reciprocal transverse coordinates

Follow [dual-ordered §§3–4](dual-ordered.md), now taking north
the last axis. Put σ=t·2^(−16d), b=2^(−32d), so σ²/t²=b.
Keep the two digit scales, digits a,V, slopes q_k and heights
H_k,G_k as there, except that in (4) of that note use

    F₀(q)=R₀²(1+q)² + t² q²/4.

The slope increment bounds Δr/6≤Δq≤3Δr hold unchanged: in the
factor multiplying Δq the coefficient 1/4 is now t²/4, leaving
the same lower and upper estimates. Thus q_k≤3A/64, 0≤G_k≤b q_k.
For each block [l,u] in the vertical direction, with horizontal
start X, define p₀=max{g/6,q_u−q_l}, α=p₀ v_i and λ=α/x_j²,
using x_j=256^(−j), v_i=b 256^(−i), j=d−i. Its score remains

    J=λ(a−X)²+G_k−q_u V+H_u−α/64.

The convex graph test there uses only the spacing and increment
bounds, so J has the correct sign, |J|≥α/100 and J≥−α/64.
Also λ≤2^(−16d) p₀ and p₀≤3A/64.

For the query of digits a,V (vertical index k) solve for T:

    T=a²+σ²[(T−V)²/t²+T²/(4R₀²)]−G_k,
    z=(σa, σ²(T−V)/t, R₀−σ²T/(2R₀)).

On [−1,1] the right side maps into itself and has derivative
bounded by 5b<1/2 (use |a|≤1/255, 0≤V≤b). Thus |T−a²|≤4b,
‖z‖²=R₀²+σ²G_k and ‖z−R₀ e‖≤3σ. Now choose

    c=(σλX, −t q/2, R₀(λ−q)),
    R₀²(1−λ+q)² + t² q²/4 + σ² λ² X² =
        r_u² + σ²(λ X² + H_u − α/64).

As in equation (6) there, at q=q_u the residual is in [−10λ,0)
by cancellation of F₀(q_u), and the derivative for q≥q_u is
≥3/2. Hence q∈[q_u,q_u+8λ] exists, and q≤4A/64. We obtain
|c_∥|≤A/8 and ‖c_⊥‖≤At. The two reciprocal factors t,1/t give
**exactly** the old power identity

    (‖z−c‖²−r_u²)/σ² = J + λ(T−a²) − (q−q_u)V.

The errors sum in magnitude to ≤12 b λ≤α/4096 since
x_j²≥2^(−16d). The power is ≥−σ²α≥−At² and has magnitude
≥σ²α/128 with the correct sign. Physical clearance is at least

    σ²α/768 ≥ t² 2^(−72d) g / 4608 > η.

This proves (4) for both alternatives, independently of how
small t is compared to A and of the ratios of adjacent gaps.

## 2. Rotate the patches; check all off-diagonal pairs

Translate each copy by (A/4)e, including **both** centers and
queries. Then rotate it so its north vector is one of the unit
vectors

    n(v)=(2v, 1−‖v‖²)/(1+‖v‖²),     v=(a,b)D/(64m),     0≤a,b<m

for integer a,b, using any M of them. Here we have first put e
last by a common rotation. They lie within D/16 of e. For different
copies the chord δ=‖n_i−n_j‖ is at least D/(64m)=2^14 t by the
stereographic chord formula. All queries lie within
10t+(P+A/4)D/16<D/2 of (P+A/4)e. Centers have norm ≤3A/8+At<A/2.
Thus both diameters fit and the balls contain zero.

Fix a query in copy i and corresponding versions of any ball in
copies i and j. Write their coordinates after the motions as

    p_i=L n_i+v_i,        c_k=U n_k+w_k      (k=i,j),

where each transverse vector is orthogonal to its own north.
By (4), 1/2≤L≤4, A/8≤U≤3A/8, ‖v_i‖≤10t, ‖w_k‖≤At. Since
‖c_i‖=‖c_j‖, the difference in squared distance is

    ‖p_i−c_j‖²−‖p_i−c_i‖²
        = LU δ² − 2L n_i·w_j − 2U n_j·v_i − 2 v_i·(w_j−w_i)
        ≥ A (δ²/16 − 16t δ − 40t²) ≥ A δ²/32.

The middle terms use orthogonality to gain one power of δ.
Even after the loss At² in (4), the power exceeds 6η because
At²≥η by (3) or (5). Distance plus radius is ≤6 by the bounds
above, so every cross pair is a miss with clearance ≥η. This
proves the disjoint-copy assertion. The local radii are **reused**,
not shifted or replicated as M disjoint subpalettes.

## 3. Transfer and both extremal laws

For 1≤d≤⌊log₂ R⌋ put n=2^d, M=⌊R/n⌋. In each copy retain only
the even-indexed dyadic blocks of
[Cao–Xiao–Zhao v2 §2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2).
If each copy has N₀ input balls, a query with >N₀/n hits there
has >M N₀/R globally. Other copies cannot supply those hits.
By (6) of that proposition at ε=1/n, each copy costs ≥N₀/2,
where N₀=n(d+3)/4. Thus the global lower bound is Ω(R d),
also at strict threshold. The VC dimension on the listed queries
remains two: any shattered triple would have to occur together,
hence in one copy, and the nested-interval obstruction to the
extreme pair there does not depend on the empty trace.

For (1), the singleton construction of [dual-palette](dual-palette.md)
always gives Ω(min{1+H,R}), and K≤1+AD²/η≤1+H. When k/R
is sufficiently large use

    d=min{⌊log₂ R⌋, ⌊log₂(k/R)/512⌋}.

For k/R≥2^512 this is positive and 2^(384d+42) M≤k. The
copy result gives Ω(R min{log(2R),log(2+k/R)}); smaller ratios
are covered up to absolute constants by singletons. Conversely
choose D=1, η=1/(128 k²), A=kη and S={1+jη:0≤j<k}. Then
K=k, H=k, (AD)²≤η. The fixed-budget top-k mean upper bound
[dual-palette §1 (2)](dual-palette.md) and the VC bound give
O(f(R,k)), proving sharpness. In fact for **any** budgets with
1+H=O(K), these upper and lower bounds agree in order at K.

For (2), the same top-k bound, VC bound and the radius-group
upper [dual-palette (1)](dual-palette.md) give the four stated
terms. Singleton witnesses supply Ω(min{1+H,R}) with one
radius: for feasibility use D=1, A=min{H,1/H}/128 and η=A/H.
For k≥2 and H/R≥2^128 put

    d=min{k−1, ⌊log₂ R⌋, ⌊log₂(H/R)/128⌋}.

Keep these same budgets and use only the d+1 radii of §1a,
with R₀=3/2, m_i=A·2^(−6−24i). They satisfy all ratio conditions
and t² m_d≥2^20 η since H≥2^(68+24d)M. The construction and
transfer give Ω(R d), matching (2); all other cases follow from
the singleton bound. If H is a power of two in this large-ratio
regime, all the displayed radii are dyadic. Rounding each final
coordinate down at mesh η/16 preserves the conclusions: (5)
has spare factor 2^20/(96·64²)>2, the cross gap has much more,
and both diameters have constant slack. This takes O(log H)
bits per number, hence O(log R) for polynomial H. No such claim
is made for arbitrary S.

## Reproduction

Run `python3 -B dual_atlas.py | diff -u DUAL-ATLAS-CHECK.txt -`
in this directory. The checker imports arithmetic and block helpers
from `dual_ordered.py`. It builds both local alternatives and
certifies the final rounded, rotated coordinates, including all
ordered pairs of distinct patches, by integer squared distances.
The trials start with explicit sublists, not 2^(384d) radii, and
exercise unequal diameters, a 511-bit jump, and nonsquare counts.
They do not replace the proof of extraction or of either asymptotic
bound.
