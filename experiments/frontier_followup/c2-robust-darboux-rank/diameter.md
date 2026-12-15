# A uniform sharp power after normalizing the sample diameter

The gap for varying forms in a fixed, possibly very contracted spherical
frame disappears with a data-only choice of frame. Throughout, distances
and diameter on S³ are Euclidean chord distances.

**Theorem.** Suppose the labelled spherical sample has diameter ≥1/4.
For **every** quadratic restriction F of sup norm one, including forms
depending on the sample, and all γ-separated traces as in the
[main note](README.md), residual at most

    max_i |F(x_i)| ≤ 2^(−50) γ²                                      (1)

implies the strong-net upper bound (2) there. The exponent two is sharp
even for bounded 3D balls and one fixed sign-changing form.

Indeed take μ and a minimizing t,a of [the fixed-form note](fixed-form.md).
If μ≤1/2 then |t|≥1/8. Some site has distance at least 1/8 from a,
so 1−a·x_i≥1/128. Consequently μ+2^(−50)γ²≥2^(−17), giving
μ≥2^(−18). This last conclusion is automatic when μ>1/2. The
fixed-form bound 2^(−32)μγ² proves (1). Importantly it is the
**whole sample's** diameter, not the diameter of the flat class,
that suffices by this argument.

For sharpness take the horn-torus example of that note with W increased
by a factor 64, and add one site p_*=(1/2,1/2,0). It satisfies the
equation exactly and its spherical image (2/3,2/3,0,1/3) has distance
>1 from the north pole. All other sites have Cartesian norms <1/64,
giving the required diameter. Centers and radii have norms or values
<1/64 too, so the added site misses every ball with absolute test power
>1/4. Its absolute spherical score is therefore >1/12. None of the
witness margins decrease below the chosen γ. With R=M the grid size
increases from N to N+1; an integer hit count >N/M is still ≥(N+1)/M.
Projecting any selection to the old sites proves the same Ω(R ln R)
net cost. Thus for every β<2 the result fails at o(γ^β) even at
constant diameter.

## One normalization works for every trace simultaneously

A singleton location needs only one label. For 0<D=diameter<1/4 rotate
one endpoint of a diameter to the north pole, use p=x₁:₃/(1+x₄), and
replace each p by p'=p/D before lifting it again. The endpoint at
distance D now has ‖p'‖=1/√(4−D²)≥1/2, so the new diameter is ≥2/√5.
Every site has ‖p'‖≤1. For D≥1/4 use the identity.

This enlargement does **not** cost any signed spherical margin. Take
a score a·x₁:₃+b x₄+d having both signs on the data, ‖(a,b)‖≤1.
Then |d|≤1 and |b+d|≤D, by the opposite sign within D of the north
pole. Use the new score

    (1/2)[ a·x'₁:₃ + (b+d)/(2D) (1+x'₄)
                         + D(d−b)/2 (1−x'₄) ].

Its linear norm is ≤1 (the coefficient inside the brackets on x'₄
has absolute value ≤1/2+D). The new value is the old value times

    (1+D²‖p'‖²) / [2D(1+‖p'‖²)] ≥ 1/(4D) > 1.

For constant traces simply use constant scores. Thus one may first
normalize, then use (1) with **the original guaranteed margin**.
Darboux evaluation rank is invariant: the homogeneous transformation
of (x,1) is invertible linear up to positive row scaling, so the
quadratic restriction columns undergo an invertible change of basis
and nonzero row scalings. More generally, any frame maximizing a
nontrivial common positive margin over spherical rotations and Möbius
changes, if attained, cannot have diameter <1/4, by the strict
improvement just proved.

**Distinction.** For contracted data the residual in (1) must be
measured **after** the transformation, with the transformed quadratic
normalized on the whole sphere. Its old sup-normalized residual need
not be preserved. Neither this result nor the fixed-form result gives
a uniform power two for arbitrary unnormalized frames. The images of
a set of bounded balls need only be affine spherical signs for the
upper bound, not bounded balls in the new Cartesian chart.

Run `python3 -B diameter.py | diff -u DIAMETER-CHECK.txt -` beside
the main check script for rational identities and the distant anchor.
