# Quantitative upgrade: a square-log budget for the diameter and radius-window tests

Use [arbitrary-radii](arbitrary-radii.md): site diameter D≤1,
center diameter A≤1, clearance η, allowed radii S⊂[1,2], P=DA,
h=η/D² and K the local h-packing number in a window of length A.
For d≥1 put L=d². The **entire** 2^d by 2^d dyadic incidence table,
including odd blocks, is realizable at the given clearance if either

* P²/η ≥ 2^(1024 L), with **any one** allowed radius, or
* K ≥ 2^(1024 L), for a palette that is an interval or an arithmetic
  progression.

In particular, for intervals and grids the finite sufficient condition
at R≥2 is now

    log₂(2+P²/η+K) ≥ C (log₂ R)²  ⇒  sup τ ≥ R log₂(R)/9.

Here C is absolute; take the depth in [arbitrary-radii](arbitrary-radii.md)
and apply the public Proposition 2.3 to the even rows. The old
arbitrary-palette threshold for K used log₂ K ≥ 256·8^d. No matching
necessity of a square logarithm is claimed. For constant-factor gap
ratios the second assertion also holds after increasing 1024 by a
constant depending only on that ratio.

The improvement comes from using the quadratic vertical score of
[Note 48](../../../notes/48_short_integer_ball_grid.md), not the
earlier common-tangent ellipse grid. The two branches implement the
**same** reciprocal-square coefficient: from a center's angular
motion with radius fixed, or from radius variation when angular
motion is too small.

## 1. Normalize the finite table

Let H=4^d, B=4096 H², b=B^(−d), and [s]_B denote base-B reading of
the binary digits. Put a=b[s]_B, T_t=(H+[t]_4)/H. For a level-i
row starting at (v,w), use m as in [Note 48 §2](../../../notes/48_short_integer_ball_grid.md)
and set

    θ=b B^i/16,         X=b[v]_B+θ m/H.

The target score is

    J=(X−a)²+θ²(T_t²−2T_t T_w).

By the comparisons in Note 48 §§2–3 **before** its final small
site-square penalty, J is negative exactly for hits and
|J|≥θ²/(16H²)≥2^(−48L). Indeed for correct horizontal blocks,
the normalized perturbation there is <1/32, leaving >1/16 on
either side even without that penalty. The size bound uses
θ≥2^(−16L−4), H=2^(2d). We have 1≤T_t<4/3 and 0≤a,X≤1.

## 2. One lift with two ways to pay for its leading coefficient

Use r₀∈[1,2], σ=2^(−128L)D, a scale β>0 and a coefficient l>0.
Take Y=θ²T_w, λ=1/T_t²,

    U=2σ²β Y/l,     Z=√(r₀²−σ² X²−U²+σ² β θ²),
    x=(σX,U,Z),      c=(σβ λ a,l/(2T_t),z),
    z=r₀−√(r²−σ²β²λ² a²−l²/(4T_t²)+σ² β λ a²).

Use the following two choices.

1. **Fixed radius.** Set r=r₀∈S, l=2^(−128L) A,
   β=l²/(8r₀²).
2. **Dense palette.** Let [r₀−W,r₀]⊂[1,2] have length W≤A,
   W/h≥2^(900L), and mesh ≤2^(−900L) W in S. Set
   β=l=2^(−128L) W. Choose a permitted radius r with

       |r−r₀(1−βλ)| ≤ 2^(−899L)W.

   The target is inside the window. For grids use the span of
   a maximum local h-packing: W/h≥K−1 and mesh ≤W/(K−1).
   For an interval use the same span, with zero mesh. For
   adjacent gaps between Δ and C₀Δ, mesh is ≤C₀W/(K−1).

In both cases |U|≤4σ², |Z−r₀|≤3σ². Crucially

    |z−r₀βλ| ≤ 100 β · 2^(−128L).

Indeed writing the radical for z as √(r₀²+v), we have
v=−2r₀²βλ+E, |E|≤20 β·2^(−128L). The main term is −l²λ/4
in the first case and comes from r²−r₀² in the second.
Rationalization (or Taylor with quadratic remainder ≤v²)
gives the stated estimate. Thus the sites lie within 3σ of
(0,0,r₀), the centers within 5·2^(−128L) A of zero. All balls
contain zero strictly and the diameter bounds hold.

As in [the arbitrary palette lift](arbitrary-radii.md), exact
cancellation gives

    (‖x−c‖²−r²)/(σ²β)
       = θ²−2λaX−2Y/T_t+λa²
         + [2z/(β(r₀+Z))] (X²+U²/σ²−βθ²).

The bracket differs from λ by at most 256·2^(−128L); hence the
whole expression differs from λJ by at most 1024·2^(−128L).
It has the correct sign and magnitude ≥2^(−48L−2).
After dividing by the bounded sum of radius and distance (≤6),
the physical clearance is at least 2^(−48L−5) σ²β. In case 1
this is ≥2^(−580L)P². In case 2 it is ≥2^(−440L)D² W. Both
exceed η. The powers of two are generous so the same proof
covers both extremely unequal diameter orders.

Run `python3 -B radius_grid.py | diff -u RADIUS-GRID-CHECK.txt -`
for exact interval checks. The assertion is about the two
specified scales, not that a rounded radius grid necessarily
has short rational coordinates.
