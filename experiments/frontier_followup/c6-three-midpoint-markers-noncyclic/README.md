# Crossing the cyclic barrier: three complete matchings by literal 3D spheres

Let p≥5 be an odd prime. Take **every** endpoint label at x=0,2
and three midpoint labels at x=1 in nonconstant arithmetic progression.
For every one of the p² affine queries y=c+jx mod p there is a rational
center and rational squared radius with all required sites on the sphere
and all other sites strictly outside. A small expansion realizes the
same strict open-ball menu. Coordinates and squared radii cost O(p)
bits. The construction also works after any restriction of the queries
or sites. It does not solve the menu with all p midpoint labels or
with many full columns.

This crosses a genuine cyclic-order barrier. Each of 3p requested
triples consumes a distinct adjacency if every triple contains an
adjacent pair: no pair of labels occurs in two triples. Only 2p+3
circular adjacencies exist. For example a strict affine test on the
4D moment curve selects at most two circular runs (degree four);
a strict ball on (t,t²,t³) also does, by positivity of the fourth
derivative of its squared-distance polynomial. Three singleton runs
would require six changes. The new construction moves **one site**
off the cubic curve and works for all three matchings simultaneously.

## Layout

A uniform affine relabelling of y reduces the midpoint labels to
0,±1/2 in F_p. Denote the endpoint sites by A_i at label i and B_j
at label −j, using representatives 0,…,p−1. The midpoint is (i−j)/2.
Let X(t)=(t,t²,t³) and set

    T_i=32^(i−p−1),     u=T₀/32.

For i even put A_i=X(T_i), B_i=X(−T_i/2); for i odd interchange
those two locations. Put D₊=X(u), D₋=X(−u) at midpoint labels
+1/2,−1/2 respectively. Put D₀=(0,1,0) at midpoint label zero.
The two side matchings use neighbors along the positive and negative
chains. The wrap pairs (0,p−1) and (p−1,0) have D₊ next to A₀ and
D₋ next to B₀, respectively.

## Reading a coefficient with a physical point

For a monic quartic P=t⁴−e₁t³+e₂t²−e₃t+e₄ with four real roots,
divide f=t²+t⁴+t⁶ by P to get

    f=P Q+R,  Q=t²+e₁t+1+e₁²−e₂,    R=r₀+r₁t+r₂t²+r₃t³.

Q>0 everywhere: e₁²−e₂=(e₁²+sum of squared roots)/2.
The sphere centered at (r₁,r₂,r₃)/2 with squared radius r₀ plus
the squared center norm has residual (squared distance minus squared
radius) P(t)Q(t) on X(t). All uses below have two distinct zeros
on the curve, so the radius is real and positive.
At D₀ the same residual is

    1−r₂−r₀ = (1+e₁²−e₂)e₂−e₁e₃+(2+e₁²−e₂)e₄.

For maximum absolute root M≤1/512 this differs from e₂ by at
most 180 M⁴, since |e_j|≤binom(4,j) M^j. Hence |e₂|≥M²/64
suffices to read its sign at D₀.

## Sphere choices

* **No midpoint marker.** Use roots a,a,b,b for the requested
  endpoint parameters. Then e₂=a²+4ab+b². The two indices differ
  so the smaller magnitude is at most M/16. Hence e₂≥3M²/4.
  Both endpoints are hit and every other site is outside.

* **Side marker, not wrapping.** Use the two adjacent same-sign
  endpoint parameters a,b as simple roots and the marker parameter
  d as a double root. On the sampled curve sites this is nonnegative
  with only the desired zeros. Here e₂=ab+2d(a+b)+d², ab=M²/32.
  Since |d|≤M/512,
  e₂≥M²/32−4M²/512>M²/64.

* **Side marker, wrapping.** Use the neighboring small endpoint and
  its marker as simple roots and the large endpoint as a double root.
  Both small roots have magnitude ≤M/32; thus
  e₂≥M²(1−4/32−1/1024)>M²/32. Again all outsiders are strict.

* **Central marker, i=j.** With T=T_i use the two quartics with roots

      T, −T/2, 2T, −vT,     v=1/10 or 3/10.

  Neither interval (T,2T) or (−T/2,−vT) contains any other
  sampled parameter, and the extra roots are not sites. The
  residual is positive at every other curve site. Now
  e₂=(1/2−5v/2)T²=±T²/4=±M²/16, so the two residuals have
  opposite signs at D₀. Take their unique positive convex mixture
  vanishing there. A convex mixture of monic sphere residuals
  is again a monic sphere residual; read its center and squared
  radius from the affine coefficients. The two distinct endpoint
  zeros still ensure positive radius, and every outsider remains
  strict.

All roots satisfy M≤2T_{p−1}=1/512, and 180/512²<1/64.
A bounded number of arithmetic
operations on the rational parameters suffices per sphere, proving
the bit bound. A single common positive half-minimum of all outsider
residuals works for strict expansion.

Run python3 check.py for an exact rational physical replay; it also
checks strict signs after expansion. No approximate coordinates,
large-p extrapolation or external geometry software are needed.
