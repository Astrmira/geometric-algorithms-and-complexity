# Which fixed zero sets require power two?

The [fixed-form bound](fixed-form.md) is sharp as a class. Here are
sharper **individual-form** results for γ-separated affine signs on S³,
including the transition at a nondegenerate saddle. Use the normalization
and net bound (2) of [the main note](README.md). Call b sufficient for
a fixed F if residual at most c_F γ^b suffices for (2), c_F>0 independent
of N,R,γ. Lower bounds below fail (2) at **every** smaller power, even
with arbitrary positive prefactors.

Assume F has a zero; otherwise its minimum absolute value is positive
and the question vacuous. At a singular zero move that site by rotation
to the north pole and use the stereographic chart x(p) of the main note.
Then exactly

    (1+q)² F(x(p)) = pᵀC p + (v·p) q + a q²,    q=‖p‖².              (1)

The constant and linear terms vanish, and C is symmetric. Its rank and
signature are those of the tangent Hessian, up to a positive factor.
The following cases are listed in order of precedence.

* If at **any** singular zero there is a unit e with Ce=0 and v·e=0,
  the sharp power is **2**. This includes every zero of Hessian corank
  at least two, and any corank-one zero whose cubic along its null
  direction vanishes.
* Failing that, if there is any singular zero of corank one, power
  **7/4 suffices** and every power below **3/2 fails**. We do not
  close this interval. The remaining local type has nonzero cubic in
  the null direction.
* Otherwise all singular zeros are nondegenerate. If there is at least
  one indefinite such zero, the sharp power is **3/2**.
* If all zeros are regular or nondegenerate definite, the sharp power
  is **1**, including smooth zero sets and isolated definite zeros.

When the zero witnessing a lower bound is not the omitted spherical
pole, these lower bounds can also use actual bounded 3D ball traces in
the original Cartesian frame. No genericity of coefficients is required.

## Upper bounds via flat labels

As in §§1–3 of the main note, level classes already cost (2) and flat
sites satisfy

    |F(x)|≤δ,       ‖∇_{S³} F(x)‖ ≤ C₀ δ/γ.                         (2)

Here δ=c_F γ^b, with c_F to be taken sufficiently small. On any compact
part of the sphere containing no singular zero, |F|+‖∇_{S³}F‖ has
positive minimum. There are therefore no flat sites there for b≥1.

The first case uses the fixed-form theorem directly. In the remaining
cases the singular zeros are isolated. For a nonsingular C this follows
from the invertible Hessian. For corank one write p=(t,u) along the
kernel and its two-dimensional orthogonal complement and G for the
right side of (1). Then D=C restricted to that complement is invertible,
v=(v₀,v'), v₀≠0. Writing r=‖p‖ near zero,

    G = uᵀD u + v₀ t³ + O_F(r²‖u‖+r⁴),
    ∂_u G = 2D u + O_F(r²).

In particular for sufficiently small r there is c>0 such that

    |G| ≥ c r³    or    ‖∂_u G‖ ≥ c r^(3/2).                        (3)

Indeed at ‖u‖≥ε r^(3/2) the second holds by invertibility for any
fixed ε>0, while below it |t|/r tends uniformly to one and the
quadratic contributes at most ‖D‖ ε² r³. Choose ε small first. At
a zero, ∇G=0 is equivalent to vanishing spherical gradient. Thus this
case too has isolated singular zeros. Compactness now gives only
finitely many of them: their set is closed.

On small fixed charts about these zeros (2) implies |G|≤C_F δ and
‖∇G‖≤C_F δ/γ, by the product and chain rules. It is enough to put
each such flat group in r<√γ/4: the tangent hyperplane at its singular
point is within 2r²/(1+r²)<γ/8, so projection preserves all signs.
For r≥√γ/4 the following contradictions apply with small c_F:

* definite C gives |G|≥c r², excluding b≥1;
* invertible C gives ‖∇G‖≥c r, excluding b≥3/2;
* for the corank-one cubic case (3) requires |G|≥c' γ^(3/2) or
  ‖∇G‖≥c' γ^(3/4), excluding b≥7/4.

Use linear nets on those finitely many projected groups. The net
constant here may be taken absolute: the number of isolated singular
zeros has an absolute bound by fixed-degree semialgebraic finiteness
on S³ with coefficients as parameters. Only the residual coefficient
c_F needs to depend on the fixed form. Equivalently without that
uniformity observation the same orders hold with a form-dependent
constant.

## Lower bounds by aligning the long axis

Choose any zero for the last case, or one of the stated witnessing
zeros in the other cases. Rotate spherical coordinates so the chosen
zero is the north pole. Use the hard family from [the fixed-form
appendix](fixed-form.md), with its long axis pointing in a chosen
unit direction e in the Cartesian chart. Thus each site has

    p'=σ s e+σ² w,      w⊥e,       |s|,‖w‖≤1.

All spherical sign margins are at least γ=σ²/(16384 D²W²), and
N=(d+3)2^d/4, R=2^d, τ≥N/2 as there. The residual orders are:

* At any zero choose e annihilating the linear term of the local
  numerator (automatic at a singular zero). Then F=O_F(σ²).
* At an indefinite nondegenerate zero choose e with eᵀCe=0; at a
  corank-one zero use e in its kernel. Formula (1) gives O_F(σ³).
* With Ce=0 and v·e=0, the quadratic begins at σ⁴ and (v·p')q
  also has order at least four. Thus F=O_F(σ⁴).

For each order j, take any β<j/2 and σ=2^(−K d²) with K sufficiently
large depending on β and j. The residual is o(γ^β), while the
putative bound gives O(R ln ln R) rather than Ω(R ln R). Rotations
preserve affine sign margins, giving the asserted results in the
original frame.

If the chosen zero is away from the omitted pole, the caps may be made
to miss the pole strictly. In the construction increase W by a fixed
integer factor, depending on the original zero's distance to that pole.
Both the centers and radii after anisotropic scaling are then bounded
by the reciprocal of that factor. The whole closed spherical cap is
within four times its reciprocal of the chosen zero, by the chart
formula. After rotating back it misses the pole; projection therefore
gives a bounded 3D ball (the pole's strict exclusion makes the quadratic
coefficient positive for the negative-inside convention). The fixed
factor has no effect on any exponent.

These are power statements about a **residual**, not a classification
of the intrinsic net costs on exact algebraic zero sets. For instance
the smooth test F=x₂ has sharp residual power one although its exact
zero set admits linear nets. The Morse saddle model
F=(x₂²+x₃²−x₁²) has just the two polar singular zeros, both indefinite
and nondegenerate. The horn torus of the fixed-form appendix has a
null Hessian direction with vanishing cubic and so is in the first case.
See `python3 -B zero_types.py | diff -u ZERO-CHECK.txt -` for exact
local models and order checks; the asymptotic arguments are above.
