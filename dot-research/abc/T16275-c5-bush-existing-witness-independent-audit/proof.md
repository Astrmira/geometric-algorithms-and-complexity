# The natural moment-ray retraction fails to preserve the same closed Čech scale

## Scope and source

Johnathan E. Bush, *Topological, geometric, and combinatorial aspects of metric thickenings*, Ph.D. thesis 2021, primary mirror https://people.clas.ufl.edu/henry-adams/files/JohnBush_PhdThesis2021.pdf, Question 3.2.5, printed p.47 (PDF page index 54), proposes a support-union condition sufficient for the straight-line homotopy from a probability to its Carathéodory moment radial projection. The text literally writes B(x;r) of radius r; however its Čech scale is the radius-r/2 convention (§2, p.12, PDF index 19), and the claimed deduction in Theorem 3.2.6 requires preserving that same scale. In k≥2 the literal printed radius r is at least π on the circumference-2π geodesic circle, so it is vacuous. We refute the intended radius-r/2 preservation, not the literal vacuous version, and not the topological Conjecture 3.2.1. No statement about the Rips version is made.

## Exact construction

Take the unit geodesic circle with circumference 2π. Label three points
A=(-12/37,-35/37), B=(12/13,-5/13), C=(-12/37,35/37)
and the probability ν=(3/4)δ_A+(1/8)δ_B+(1/8)δ_C. All three points have squared norm one. Put α=arccos(-12/37) and r=2α. Then π/2<α<2π/3 and π<r<4π/3, in the k=2 scale interval. The arc K from angle −α to α is a closed geodesic ball of radius α centered at (1,0).

K is the unique arc of length r containing A,B,C. Indeed the three successive gaps are each less than π: A and B are in the lower half, B to C is positive angular difference less than π, C to A via the left endpoint is less than π. The B-to-C bound also follows from det(B,C)=360/481>0. Compare cosines on (0,π). The outside C-to-A gap has cosine A·C=−1081/1369, smaller than B·C=−319/481 and A·B=31/481. Thus it is strictly the largest gap, and the complement of any length-r arc containing the three labels must be exactly this unique open gap.

Write z=x+iy for the circle coordinate, m_j=∫z^j dν. The four-dimensional moment is (m1,m2) in complex notation:
m1=−81/481−(615/962)i,
m2=−139489/231361+(68190/231361)i.

The moment body C4 is the convex hull of (z,z²) for |z|=1, with 0 an interior point (uniform average zero; every nonzero mean-zero real trigonometric polynomial has both signs, so no supporting hyperplane at 0). Let λ* be the positive boundary radius along (m1,m2). This is finite since C4 is compact and m1≠0. For λ0=29/20, the Hermitian Toeplitz matrix with diagonal 1, first and second complex moments λ0 m1 and λ0 m2 has leading principal minors:
1,
2309167/28475200,
1906441749/5067731344000.
They are positive. To see that this implies (λ0m1,λ0m2) is strictly interior to the moment body, any nonzero real trigonometric polynomial of degree ≤2 nonnegative on the circle factors as |a0+a1 z+a2 z²|² by the classical Fejér–Riesz theorem. Its moment-functional value is a strictly positive Hermitian quadratic form in the nonzero coefficient vector. Therefore no nontrivial affine separator can be nonnegative on C4 and nonpositive at this test moment, so strict interior follows. Hence λ*>29/20.

The unique radial-projection probability ι(p(M4(ν))) exists on the boundary moment: a nonzero nonnegative supporting degree-2 polynomial has at most two distinct roots; its representing probability must be supported on them, with weights uniquely determined by m1. This is also the thesis's Carathéodory boundary inverse. Denote it by ν*.

Now consider
F(t)=(cos t+12/37)(1+sin t).
It is nonnegative on K. Its expectation at the boundary ray moment is exactly
12/37+λ* [Re(m1)+(12/37) Im(m1)+(1/2) Im(m2)]
=12/37−λ*1428/6253
<12/37−(29/20)1428/6253=−213/31265<0.
Consequently ν* has some positive support outside K. Since K was unique, no closed ball of radius r/2 contains supp ν ∪ supp ν*. Every strict-time mixture (1−t)ν+tν*, 0<t<1, has exactly that union support and lies outside the original closed Čech thickening at scale r. The intended moment-ray straight-line homotopy fails even for three rational atoms at k=2.

The literal k=1 Čech support clause is true: r<π means the starting support lies in a unique or nonunique arc shorter than a semicircle, its nonzero first moment direction lies in that same sector, and projection to the unit circle remains in the arc. At k≥2 literal B(x;r)=S¹. Hence the refutation is explicitly only of the nonvacuous same-scale hypothesis implied by the thesis's proof intent. It does not refute the homotopy equivalence itself, and the different incidence-measure proof of the entire closed Čech circle phase theorem is unaffected.

Exact fractions independently recomputed by arbitrary-integer arithmetic and provided in check.py.
