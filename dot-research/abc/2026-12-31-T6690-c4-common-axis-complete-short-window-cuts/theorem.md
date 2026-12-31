# Common-axis interval cuts from the reciprocal angular metric law

This is a necessary-condition theorem for the actual two-metric chord contrast (not a new global G bound). The old chart relaxations allowed independent angular motions. Here every motion simultaneously provides a linearly bounded interval for the **same physical principal axis**.

## Exact tangent enclosure

Use angles in units of π. Let the true reciprocal scaling be r>1, and let R≥r be a rational certified upper bound; α denotes the common principal direction modulo 1. For a chord with midpoint direction x and signed motions u (low) and v (high), a non-axis direction in positive local quadrant 0<x−α<1/2 gives u<0<v. Write a=−u,b=v, L=x+u,H=x+v. There is a lift of α for which βL=L−α and βH=α+1/2−H lie in (0,1/2). Direct substitution of tan θ under diagonal reciprocal scaling gives

 a=f_r(βL), b=f_r(βH),
 f_R(β)=atan(R tan(πβ))/π−β.

The second identity uses the complementary angle for the high metric. For every β∈[0,1/2], f_r(β)≤f_R(β). The derivative is R/(cos²πβ+R²sin²πβ)−1, strictly decreasing in the open interval; f_R is therefore strictly concave on [0,1/2], with endpoint values 0. Consequently every tangent at β0 is a universal upper bound mβ+h. Its slope at rational t=tan(πβ0) is m=R(1+t²)/(1+R²t²)−1, and the intercept h0=[atan(Rt)−(1+m)atan(t)]/π is rounded upward to a rational h. At t=0 take (R−1,0) exactly; at infinity take (1/R−1,(1−1/R)/2). These identities and inequalities are also valid at the endpoints by continuity; no division by zero is used (skip m=0).

For each tangent (m,h) with m>0, the actual α lift is in

    H−1/2 + (b−h)/m ≤ α ≤ L+(h−a)/m.

For m<0, the actual α lift is in

    L+(h−a)/m ≤ α ≤ H−1/2+(b−h)/m.

Thus **any** chosen lower endpoint from all these bounds and **any** chosen upper endpoint give a necessary closed interval for α mod 1. It is allowed that the LP candidate's interval is empty; that is a genuine necessary-condition violation. At t=0 the interval is [x+κv−1/2,x+κu], κ=R/(R−1), with length 1/2−κ(v−u). This improves the previously used unpadded semicircle by an amount proportional to actual angular movement. Negative quadrant (u>0>v) is reflection (x,u,v,α)→(−x,−u,−v,−α), then negate and swap both endpoints. At zero motion and r>1 the chord is exactly on a principal axis. Each sign alternative then contains a suitable congruent lift at an endpoint; branch coverage may also keep sign-zero outright. In the actual strict crossing-contrast model r>1 is necessary, so no r=1 case is needed.

The tangent intercept rational computation uses outward alternating atan estimates after reciprocal and (1−t)/(1+t) reductions, Machin's identity for π, and conservative ceiling of h0. No floating value is used in the exact branch generator.

## Simultaneous crossing constraints

If a genuine crossing pair e,f has e as the low owner, true unrotated midpoint slopes satisfy |tan(θ_e−α)|>|tan(θ_f−α)|. The same strict inequality holds after scaling either common metric. All three unwrapped frames preserve the direction difference sign and its absolute value<1. If s=1 for x_e>x_f and s=0 for x_e<x_f, using the common physical frame angles θ at any one frame, the permitted principal-axis arc is

 [(θ_e+θ_f−s)/2, (θ_e+θ_f−s)/2+1/2] mod 1.

The actual condition is strict interior; the closed interval suffices. This follows from the factorization of the difference of squared sines, valid in homogeneous directions also when one chord is perpendicular. For a sign/order not known from the orientation atlas, include a separate sign reversal alternative in the branch. Both motion and crossing arcs encode the very same α, not independent axes.

## Exact disjointness splits (one, two, or three intervals)

Each interval descriptor stores actual chord or crossing index, sign choice, selected rational tangent endpoint indices, and integer lift. For a physical configuration with the chosen signs, one common α modulo 1 must belong to each selected closed interval.

1. One interval [a,A] cannot have a>A.
2. For [a,A],[b,B], if b>A and a+1>B, then these two intervals are disjoint modulo 1. Indeed select a common lift in [a,A]. Any B-lift with shift k≥0 lies above A; every shift k≤−1 lies below a. No width hypothesis is needed.
3. For [a,A],[b,B],[c,C], suppose c>A, a+1>B, b+1>C. Any common lift in [a,A] then must lie in a B-shift k≥0 and a C-shift j≤−1; those require simultaneously α≥b and α≤C−1<b. Impossible. Again no endpoint order or pairwise intersection assumption is needed. This is a strict only-three-linear-tests obstruction, better than requiring the cyclic order of three arc starts.

Each impossible strict conjunction consists of the chosen sign tests plus the displayed interval endpoint tests, all rational linear expressions. Their weak complements are necessary as a union. The exact checker reproduces a standard prefix cover: child j enforces all prior tests ≥0 and the current test ≤0. This covers equality and all allowed signs without any omitted physical case. The search may choose heuristic candidates, but the verifier only sees literal indices/signs/lifts and exact rational supports. These cuts leave every previous row bank and branch unchanged.

## Scope

This is ordinary simultaneous Euclidean direction geometry. It is stronger than checking each direction motion independently; for example when r≈3.24 and t≈1, the initial padded interval around the true axis is only about 0.05π wide. More tangent supports narrow it further. The independent controls verify real rational slopes for both signs, multiple true scales and all rational tangent supports; verify actual crossing arcs in all three frames; and check the pair/triple no-common-lift argument exhaustively on a finite rational interval inventory. None of these tests alone proves the eight-site global bound at 10.5.
