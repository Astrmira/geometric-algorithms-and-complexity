# Constant image with an indefinite normal equation

Keep the hypotheses of [quadratic-scroll §4](quadratic-scroll.md)
except that Q is now **indefinite**. The equations on S³ are

    F=H A(C,D)+B E(C,D)+q(H,B),       G=Q(H,B),

where A,E are nonproportional affine functions on the unit circle
and have no common zero there. A contact is a point of the circle
where the transverse kernel of F is a null line of Q. There are at
most four contacts, because each fixed normal line tests a nonzero
affine function on the circle.

At a contact rotate the normal coordinates to put its null line at
H=0, writing A,E,q again for the new coefficients. Call it flat
if both E has a double zero on the circle and q(0,1)=0.
Use the [budget conventions and orders](fixed-kernel.md). Then

| Condition | ℓ | β |
|---|---:|---:|
| No contact | 1 | 2 |
| At least one nonflat contact | 3/2 | 2 |

Thus the worst strong-net orders are linear at b(γ)=O(γ^β),
full logarithmic Θ(R ln R) when b(γ) is not O(γ^ℓ), and
Θ(R α(R)) in between. Even with only flat contacts the sharp
linear power is 2 and the middle order holds at least for budgets
O(γ^(3/2)) but not O(γ²). The full-log transition in that exceptional
case is **not** asserted; nor is this a result for a rank-one Q.

## Upper bounds

Write r=‖(H,B)‖. The two null factors of Q are independent, so
the larger absolute factor is ≥c r. Power two gives the usual
slabs. At residual δ=O(γ^(3/2)), all rows with r≥√γ have their
smaller factor O(γ), again slabs. On the remaining rows r²≤γ and
|F|=O(γ), exactly the two estimates used in [quadratic-scroll §4](quadratic-scroll.md)
to project to the pencil. This gives O(R α(R)) independently of
the contact types.

With no contact the same bound holds at δ=O(γ). Away from r=0
use the factor estimate again. Near the circle, r²=O(δ): otherwise
a sequence with r→0 and δ/r²→0 would give a contact by taking limits
after dividing F by r and G by r². This proves the stronger assertion
by the same projection.

## Lower bounds

The height-scaled pencil construction in [quadratic-scroll §4](quadratic-scroll.md)
uses only that G is quadratic to give residual O(σ²) and margin
Ω_table(σ). Thus it still proves sharpness of power two and supplies
the middle lower bounds. The power-one ellipse witness there also
works without definiteness.

For a nonflat contact, put it at stereographic origin with coordinates

    (H,B,C,D)=(2h,2b,1−L,2t)/(1+L),         L=t²+h²+b².

Then A(1,0)≠0 and E(1,0)=0. Solve F=0 exactly for h. At
t,b=O(σ), its expansion gives

    h=U(t,b)+O(σ³),
    U=−[2 E_D tb+2q(0,1)b²]/A(1,0),         L=t²+b²+O(σ⁴),

where E_D is the linear coefficient of D. In particular U is
not zero, by the nonflat condition, and its eigenvalues ρ₁<ρ₂
satisfy ρ₁≤0≤ρ₂. Since Q is divisible by H, the residual is
O(σ³). Use orthonormal eigen-coordinates (σX,σY) for (t,b).
For each positive diagonal quadratic I X²+J Y² one has

    σ²(I X²+J Y²)=λ(t²+b²)+μ U,
    λ=(ρ₂ I−ρ₁ J)/(ρ₂−ρ₁)>0,       μ=(J−I)/(ρ₂−ρ₁).

Thus λ L+μ h plus σ times the corresponding linear form in t,b
and σ² times the constant realizes every fixed strict hard ellipse
table with margin Ω_table(σ²). All coefficients remain bounded
for that table.

One fixed omitted pole suffices for both lifts. For the cubic pencil
choose the common limiting denominator in its local transfer to be
the nonzero polynomial induced by the H coordinate: it is nonzero
since E is not identically zero. Work at a regular parameter where
that polynomial does not vanish. In the transfer one may use
L=1+u₁x+u₂x² instead of 1+u₂x², since M/L=x+O(x²) still holds.
One may also negate the limiting normal coefficient and all heights
together. Thus the height-scaled signs are positive at any one fixed
pole with suitably signed nonzero h, for sufficiently small transfer
and height scales. For the ellipse lift, take b=0, h=±1 and t
sufficiently large fixed. If both eigenvalues are nonzero, |μ|/λ
is bounded uniformly in I,J. If one eigenvalue is zero, choose h
with the sign of the nonzero eigenvalue; then μ h/λ is bounded
below independently of I,J. In either case λ L+μ h is strictly
positive there. The usual [arbitrary-budget substitution](fixed-kernel.md)
finishes the proof.

For explicit examples take Q=HB. With A=2+C, E=2+D, q=0 there
is no contact. With A=1, E=D, q=0 both contacts are simple.
With A=1, E=1−C, q=B² the unique contact is tangent but nonflat;
changing q to zero makes it flat.
