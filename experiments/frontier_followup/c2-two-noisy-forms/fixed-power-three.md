# The sharp common residual power for fixed Darboux pairs is three

Let F,G be **any fixed independent** quadratic restrictions on S³.
Use the [signed spherical margin γ and threshold N/R](README.md),
with δ the maximum absolute residual of either equation at any row.
For any fixed K,

    δ ≤ K γ³      ⇒      τ ≤ C(F,G,K) min(N,R).

This lowers the [fixed-pair sufficient power four](directional.md)
to the [known lower obstruction three](guarded-scroll.md). More
precisely, a nonnegative budget b(γ) guarantees a linear bound for
**each fixed pair** if and only if b(γ)=O(γ³) near zero. In the
other direction the same fixed doubly rotating example works for
every failing budget, even for bounded open balls, by its cubic
lift and inverse-Ackermann lower bound. We do not require every
individual pair to have critical exponent three. The constant
here is **not uniform over varying pairs**. There is no coordinate
precision hypothesis and no resolution of logarithmic-bit C2.

The proof uses neither a common circle nor the classification on
one. A regular equation reduces the problem to a two-variable germ
whose cubic jet usually suffices. At a simultaneous singularity use
the common squared-radius coordinate as a homogenizing variable:
this gives two ordinary projective quadrics in **four**, not five,
coordinates. At a common line of their leading conics one can afford
a single division by the radial parameter. Details follow.

## 1. Payment rules and a one-variable observation

We use the [common-error rule](rotating-circle.md#1-normal-form-and-exact-second-curve).
A bounded number of O(γ) slabs about affine 3-flats costs O(R) by
[linear 3D halfspace nets](https://arxiv.org/abs/1410.3154). A bounded
number of O(γ) neighborhoods of fixed-format one-parameter
semialgebraic graphs also costs O(R), by strides in parameter order
since every affine sign has boundedly many runs. Indeed translate
approximants by finitely many representatives of the site errors in
units of γ, so the remaining error is <γ/2. Use original labels
and divide the threshold by the number of groups. Throughout,
bounded counts and implied constants may depend on the fixed pair
and K. Margins bounded away from zero are trivial by a finite mesh.

At a common zero rotate and use stereographic coordinates
p=(p₁,p₂,p₃), L=|p|², with spherical coordinates (2p,1−L)/(1+L).
Linear chart forms in 1,p,L become affine spherical forms after
division by 1+L. The equations, multiplied by (1+L)², are arbitrary
linear combinations of p_i,p_i p_j,L p_i,L² since the constant
terms vanish. Fixed changes of basis affect only constants. If
**any** nonzero combination is a product of two real linear chart
forms, the smaller factor is O(√δ), a slab. The same conclusion
holds for a nonzero binary quadratic in two independent linear
chart forms: it factors or is definite up to sign. Exclude such
combinations from now on. By compactness it suffices to treat
neighborhoods of individual common zeros, taking a finite subcover
and excluding the compact complement for small δ.

Here is the root rule used repeatedly. Let f(z,t) be fixed analytic
semialgebraic on a compact parameter box, and suppose
|∂_z^m f|≥a>0 there. At each t, all z with |f(z,t)|≤d(t) lie
within O(d(t)^(1/m)) of one of m semialgebraic choices z_j(t).
Indeed choose a minimizer of |f| on the z interval (leftmost on
ties), pass to the divided difference at that node, and iterate.
The new top derivative has constant sign and magnitude ≥a/m by
the integral divided-difference formula. At each step twice the
old absolute value bounds the distance to the node times the new
absolute value from above. Thus the product of the m distances is
≤2^m m! |f|/a. The choices and divided differences, including their
continuous values, are semialgebraic. This works without real roots.

In particular two analytic semialgebraic equations in two unknowns
with one additional parameter may be treated near a limiting zero
by solving one regular equation first. This costs O(d) for residual
O(d) by the implicit function theorem and leaves residual O(d) in
the other equation. If its restriction has finite order m≥1 in
the remaining unknown at the limiting parameter, the rule gives
O(d^(1/m)) proximity to boundedly many graphs in that parameter.
Use small closed boxes inside implicit charts, enlarging slightly
to permit the first move. All limits below use fixed compact
rescaled boxes and finite subcovers. Positive powers such as
the square and cube roots of one parameter do not introduce a
second parameter.

## 2. At least one nonzero differential

Use p=(x,y,h), with F=h+terms of order ≥2, and eliminate the
linear h term of G. If G still has a linear term, the common
set is locally a regular curve and distance is O(δ). Otherwise
move h by O(δ) to F=0, solving h=h(x,y) analytically. Write
h₂(x,y) for its quadratic term, Z=x²+y². If g=G restricted
to this solution has a nonzero jet through degree three, choose
a direction with nonzero derivative of its lowest order m≤3.
Use the root rule with the other coordinate as parameter:
δ^(1/m)=O(γ).

Suppose that jet vanishes. The pure x,y quadratic of G is zero,
and its cubic restriction gives

    h₂ l + Z v = 0

for the linear forms l,v in the terms h l+L v of G. Unless h₂
is proportional to Z, irreducibility of Z over the reals forces
l=v=0, leaving only a binary quadratic in h,L, already excluded.
If h₂=κZ put H=h−κL. Then exactly

    F=H a+L u+c L²,        G=H l+Q(H,L),                              (1)

where a is linear in 1,x,y,h,L with a(0)=1, u,l are linear
homogeneous in x,y, and Q is binary quadratic. Indeed substitute
h=H+κL; in F the pure quadratic cancels by Z=L−h² and the
definition of h₂, and in G the L v term cancels by the cubic
identity. The case l=0 is excluded. If u=0, either F factors
or subtracting a multiple of F makes G divisible by H; so
u and l are both nonzero.

On F=0, H=O(|(x,y)|³). Hence |(x,y)|≤γ^(1/3) gives a slab.
Outside, take |x|≥|y|, swapping axes if necessary, and set
y=x z. The analytic function g(x,xz)/x⁴ extends to x=0 as

    (1+z²) [ Q(0,1)(1+z²) − u(1,z)l(1,z) ].

The bracket is a nonzero polynomial of degree at most two:
a product of real linear forms cannot be a nonzero multiple of Z.
Use compactness on |z|≤1 and the root rule near its zeros, with
parameter x. Elsewhere the residual divided by x⁴ tends to zero
so no rows occur. The z error is O(√δ/|x|²), hence the position
error is O(√δ/|x|)=O(γ). This proves the theorem whenever no
common zero is singular for both forms.

## 3. A simultaneous singularity: keep the radius as parameter

Now neither equation has a linear term. Write them

    F=P(p)+L D(p)+k L²,       G=Q(p)+L E(p)+u L²,                       (2)

with P,Q homogeneous quadratic, D,E homogeneous linear. The leading
forms P,Q are independent: otherwise a combination is divisible
by L. Use a slab L=O(γ) for |p|≤√γ. On each remaining directional
chart write p=t v where v has one component 1 and the other two
bounded, and put

    c=L/t=t |v|²,     ε=γ/|c|.

Here |c| is comparable to |p| and ε≤|c|. In coordinates v the
residuals, after dividing (2) by t², are

    P(v)+cD(v)+k c²,       Q(v)+cE(v)+u c²,          O(|c| ε³).         (3)

Thus, throughout §§4–6, we need only O(ε) errors in the two free
coordinates of v with **c fixed**: the inverse map p=c v/|v|²
has derivative O(|c|) on these charts. Graphs over c then give
the required one-parameter payment. Linear changes of homogeneous
coordinates in p, or a different nonzero linear denominator t,
work identically on small charts with bounded v bounded away
from zero (the norm in the inverse is the original Euclidean one).
Only neighborhoods of real projective common zeros of P,Q matter.
Use either sign of c separately. In rescalings let s=|c|.

## 4. Directions with a regular leading conic and no common component

Suppose P,Q have no common projective line. At a real common
direction with at least one regular leading conic, use local affine
coordinates x,h centered there. If the gradients are independent,
(3) is regular. Else, changing basis and coordinates, at c=0 the
two polynomials are

    h+αx²+βxh+λh²,       a x²+b xh+d h².

Here α≠0 if the second polynomial is divisible by h, since a
common h factor is excluded. Solve the first equation for h,
also for small c. At c=0 the second restriction then has
order two if a≠0, three if a=0 and b≠0. Both suffice by §1
with d(t) there of order s ε³.

The remaining order-four case, rescaling the second equation, is

    g=h(x,c)²+c(A+B x+C h(x,c))+k' c²,
    h(x,c)=−αx²+O(|x|³+s),          α≠0.

At least one of A,B is nonzero: otherwise a combination of the
original equations is binary in the linear forms corresponding
to h and c (multiply by t² to recover them). If A≠0, |g|=O(s ε³)
implies |x|=O(s^(1/4)), since outside that scale h² dominates.
Set x=s^(1/4)X and divide by s; the analytic limit in the new
scale is α²X⁴+sign(c)A, with only simple real zeros if any.
Residual O(ε³) suffices by §1. If A=0, B≠0, likewise
|x|=O(s^(1/3)): for larger x the fourth power dominates
s|x|+s x²+s² and the residual (ε≤s). Set x=s^(1/3)X and
divide by s^(4/3). The limit α²X⁴+sign(c)B X again has only
simple real zeros. The X error O(ε³/s^(1/3)) costs O(ε³) in x.
All displayed rescaled restrictions extend analytically at
scale zero by their Taylor expansions. Recovering h by the
first equation has bounded cost. This gives O(ε) as required.

## 5. Two singular leading conics without a common component

At such a direction, in local coordinates z=(x,y) the leading
forms are homogeneous binary quadratics P₀(z),Q₀(z). They have
no common nonzero real zero, since that would give a common line.
Thus their joint norm is at least a positive constant times |z|².
Write (3) as a vector

    U(z)+c(w+V(z))+c² b,        U=(P₀,Q₀),    V linear.

If w≠0, then |z|=O(√s). Put z=√s Z and divide by s, leaving
residual O(ε³). At a limiting zero of U(Z)+sign(c)w, Z≠0.
One combination has nonzero radial derivative by homogeneity.
An independent combination killing w is a nonzero homogeneous
binary quadratic, vanishing to order at most two in the
projective direction. In a local chart with radius a nonzero
coordinate and angle the ratio of the other coordinate to it,
solve the radial equation and use §1 with m≤2. This costs
O(ε^(3/2)) in Z.

If w=0, then |z|=O(s) since s ε³≤s⁴. Put z=c Z and divide by
c². The resulting fixed affine conics U(Z)+V(Z)+b have residual
O(ε³/s). At a regular leading equation of this new pair use
the same two-variable calculation as §4 at parameter zero:
order at most three, since order four would make a combination
a **square of an affine form in Z**. Homogenizing back by c² and
t² would give an excluded square of a linear chart form. There
is no common line, since its leading part would divide both
P₀,Q₀. If both differentials vanish at a common zero, translating
there leaves U alone, giving the square-root bound. In either
case the error after returning to z is at most
O(s(ε³/s)^(1/3))=O(ε). This argument also supplies constant
choices of Z at the finitely many limiting zeros.

## 6. A shared line of the leading conics

Independence implies any common complex line is real, as otherwise
its conjugate also divides both. Write P=H A, Q=H B for homogeneous
linear forms on p, with A,B independent. In (3) use these letters
also for their values on v.

First suppose H,A,B are independent. Away from H=0 the only
possible limiting direction A=B=0 has independent gradients.
On H=0 one of A,B is nonzero, say A. Solve the first equation
for the H coordinate. Since the left sides in (3) are small,
so is their combination after dividing by c:

    B D−A E+c(k B−u A)=O(ε³).                                         (4)

Restricted to H=0 at c=0 this is a nonzero homogeneous binary
quadratic. Indeed identically zero would imply D=λ A and E=λ B
modulo H by independence. Then the original equations could be
written as (H+λ L) times linear forms plus multiples of L²;
cancel the latter to obtain an excluded product. Thus (4) has
order at most two in the remaining chart variable and §1 applies.
The first move costs O(s ε³), harmless also in (4).

Otherwise choose B=H by a basis change, with A independent of H.
Now E is not a multiple of H, or the second equation of (2)
would be binary in H,L. On H=0 with A≠0 the same argument applies
to (4), whose restriction is −A E. Only H=A=0 remains. Use
h=H,a=A on an affine chart there. In (3) we have

    h a+c(d₀+d₁h+d₂a)+k c²,       h²+c(e₀+e₁h+e₂a)+u c²,             (5)

each O(s ε³), with (e₀,e₂)≠(0,0).

* If e₀≠0 then |h| is comparable to √s by the second equation,
  and a=O(√s) by the first. Put (h,a)=√s (X,Y) and divide
  by s. At every limiting zero of XY+sign(c)d₀, X²+sign(c)e₀,
  the gradients are independent since X≠0. The rescaled error
  is O(ε³).
* If e₀=0, e₂≠0 and d₀≠0, then |ha| is comparable to s by
  the first equation; in particular |h|/s and |a|/s tend to
  infinity as h,a tend to zero. The second now gives h²
  comparable to s|a|: its error terms O(s|h|+s²+s ε³)
  are o(h²). Hence |h| is comparable to s^(2/3), |a| to
  s^(1/3). Substitute h=s^(2/3)X, a=s^(1/3)Y and divide
  by s and s^(4/3) respectively. The limiting equations are
  XY+sign(c)d₀ and X²+sign(c)e₂Y. Their Jacobian determinant
  at a zero is −3X²≠0. The rescaled error O(ε³/s^(1/3))
  costs O(ε³) after returning.
* If e₀=d₀=0, e₂≠0, then h,a=O(s). Otherwise along a
  subsequence |a|/s→∞ (the second equation implies bounded
  |h|/s for bounded |a|/s). The first would give h=O(s)
  by dividing by a and absorbing the h term, contradicting
  the second. Put h=cX, a=cY and divide by c². Residuals are
  O(ε³/s). Solve the second affine-in-Y equation exactly for Y.
  Substituting into the first gives a cubic in X with leading
  coefficient −1/e₂. Thus the original-coordinate error is
  O(s(ε³/s)^(1/3))=O(ε).

This exhausts the directions in (3). All coordinate changes and
graph choices on the finite subcovers are semialgebraic, with
no dyadic decomposition or growing number of directions. Section 1
now proves the upper bound. The matching worst-pair exponent uses
the branch's [cubic witness](guarded-scroll.md), not a claim of the
[public unrestricted ball-net theorem](https://arxiv.org/abs/2612.15139v2).

Run `python3 -B fixed_power_three.py | diff -u THREE-CHECK.txt -`
for arithmetic regression checks on the exceptional local forms.
These finite checks are not a formal verification of the proof.
