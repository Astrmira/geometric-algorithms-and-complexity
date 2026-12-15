# Only the two endpoint speeds matter for the uniform degree bound

Here is a stability refinement of [the parametric degree transition](parametric-degree.md).
Take its definitions, including the bounds a,b on the coordinate
degrees of (P,Q)=(s,g(s)), and put d=max(a,b). Normalize the parameter
affinely to [0,1] with P increasing. For 2≤K≤∞ additionally require

    min{P′(0),P′(1)} ≥ (P(1)−P(0))/K.                            (1)

There is **no constraint on the interior speed**: it can even vanish.
The same orders Θ_λ(R[1+α(X)]) primal and Θ_λ(R log(2+α(X))) dual
hold with the following arguments:

    min(a,b)=1:                         X = min{V,1+d};
    min(a,b)≥2, d≤3:                    X = 1;
    min(a,b)≥2, d≥4:                    X = min{V,d+K}.

As before V=min{R,S,T,1+min(1/γ,L)}. This includes a fixed domain
[0,b₀] and is uniform over shorter intervals for the upper bounds.
Thus even for degrees far above four, keeping just the two endpoint
speeds nondegenerate gives linear bounds for fixed d,K. For quartics
their deterioration in K is sharp. The formulas are also unchanged
if (1) is imposed on the **minimum over the whole interval**, or
if max P′/min P′≤K is required. The last two assertions use that
all lower witnesses have speed ratio at most K. The case K=∞
is already the linked result.

## 1. A monotone rational primitive cannot concentrate in the interior

The reason to work with a primitive, rather than the polynomial
numerator of the curvature, is that dividing by (P′)³ near interior
zeros can lose arbitrary factors. Write

    D=P′,    N=m P P′−Q′,    H(u)=m P(u)−g′(P(u)).

Then D≥0, H is continuous nondecreasing by g″≤m almost everywhere,
and HD=N **also at zeros of D** by the chain rule. Degrees of D
and N are at most 2d. Put A=36 and C=32(1+d)³. We will use:

* On any interval J a nonnegative degree ≤d polynomial has supremum
  ≤C times its mean. This follows from the derivative bound
  4d³ sup/|J| in [the algebraic note §1](algebraic-rate.md).
* For a polynomial of degree ≤n known on an interval of length r,
  any evaluation within distance 6r of **each** point of that interval
  is bounded by A^n times its supremum there. Lagrange interpolation
  at n+1 equally spaced nodes gives (6n)^n 2^n/n! ≤(12e)^n;
  constants are trivial. Here e is the natural base.

Consider any parameter interval J=[u,v] of length l>0. Write J₀
for its middle half and ΔH(J) for the increase across J. We claim

    ΔH(J₀) ≥ ΔH(J)/(2 C K A^(3d)).                              (2)

Unless the claim is trivial, rescale H by an increasing affine map
to have H(u)=0,H(v)=1, replacing N by the same affine combination
of N and D. Let c=H((u+v)/2), Δ=ΔH(J₀) in these normalized units,
and D_*=max_J D>0. On J₀, |N−cD|≤Δ D_*. By polynomial extrapolation
this is ≤A^(2d) Δ D_* throughout [u−l,v+l] intersected with [0,1].

If c≥1/2, seek a point w≤u in that enlarged interval. When u≥l
take a maximizer of D on [u−l,u]. Extrapolating from this interval
to J gives D(w)≥A^(−d)D_*. When u<l take w=0 instead. By (1) and
the global supremum-to-mean bound, D(0)≥D_* /(CK). In either case
H(w)≤0, so |N−cD|(w)≥D(w)/2. This proves (2). If c<1/2 use the
right neighboring interval or w=1, since H(w)≥1 there. We used
monotonicity **outside the tested interval**; merely checking local
variation of a rational function would not suffice.

## 2. Return to physical lengths and the complete deficit

Let I=P(J), with length r. Each of the two outer quarters of J has
D-integral at least r/(4 C A^d). Indeed on each the maximum is at
least D_* /A^d by extrapolation to J, its mean is at least this
maximum divided by C, and r≤lD_*. With

    ρ=1/(4 C A^d),       I₀=I with a fraction ρ removed at each end,

we have P(J₀)⊂I₀. Undoing the normalization of H, (2) says

    ∫_{I₀} f ≥ ξ ∫_I f,      f=m−g″≥0,      ξ=1/(2 C K A^(3d)).    (3)

This follows directly by the fundamental theorem for g′, so
stationary points cause no change-of-variables issue.

The actual deficit h is f+(2/3)(λ+|g′|)q, where q=λ−|g′|≥0.
We have ∫_{I₀} h ≥ c_λ ξ ∫_I h. To see this:

* If max_I q≥2mr, then min_I q≥max_I q/2 by the Lipschitz bound m.
  Hence the middle half captures a constant fraction of the q term.
* Otherwise ∫_I q≤2mr². If ∫_I f≥mr/8, this is at most 16∫_I f
  since r≤1, so (3) suffices.
* In the remaining case the middle half has q≥mr/8. Indeed integrate
  g″=m−f to the two endpoints, each at distance at least r/4, and
  use the bounds on g′. Again the middle half captures a constant
  fraction of the q term.

By the same weighted-mean argument as in
[the rate note §1](critical-rate.md), both intrinsic secant weights
are at least η=c_λ ρ ξ, decreasing the constant if needed.
Reflecting the log aspect preserves the argument by parameter
reversal. Thus 1+log(1/η)=O_λ(1+d+log K); §§2–3 there give the
announced upper bounds after intersecting with the unrestricted
degrees result. In particular no decomposition into speed bands
is needed.

## 3. Sharpness despite bounding all speeds

For a=1 the existing polynomial lower bounds have constant P′.
For b=1 the inverse Bernstein construction has, before affine
normalization, 1≤P′≤3/2. So for any a,b one can always use the
larger degree d and the affine coordinate on the other side to
achieve the argument min{V,1+d}. The constant case uses affine P.

In the quartic regime use the direct or inverse law of
[the parametric note §3](parametric-degree.md), changing only

    i=floor(min{B−1,K}^(1/12)).

Use the table budget min{V,K}. The parameter there is
r=sqrt(v/t+ε)∈[1/i,O_λ(i⁴)]. Its speed ds/dr is 2t r times a
factor in [1,3/2]. Thus the maximum-to-minimum ratio over the
entire interval is O_λ(i⁵)≤K for sufficiently large i. All transfer
estimates hold as before. Between the degree and speed constructions
choose the one with larger available budget (d or K), independently
of R,S,T. Replacing max{d,K} by d+K costs only a fixed change in α.
For small arguments use isolated translates as in the linked note.

## Scope and verification

This is a rate in a parameter regularity constraint, not a criterion
for a given individual law. Neither (1) nor a choice of polynomial
parametrization is asserted to be intrinsic to the graph.

    python3 -B endpoint-speed-check.py | diff -u SPEED-CHECK.txt -

The check exercises (2) on monotone rational primitives including
a stationary point and endpoint layers, certifies the extrapolation
constants at finite degrees and checks both quartic speed ranges.
The primitives in this check need not themselves be full ellipse
laws. The asymptotic argument is analytic.
