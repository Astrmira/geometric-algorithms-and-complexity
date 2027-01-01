# Exact counterexample to intended Čech support-preserving radial projection in Bush Question 3.2.5

Status: independent rational verification of candidate independently obtained and checked, with theoretical separation proof. This is NOT a counterexample to the now-proved Conjecture 3.2.1 Čech homotopy type, and NOT a claim about Rips. It refutes a particular stronger intended pointwise support condition sufficient for that homotopy theorem.

## Original wording and precise convention

Bush 2021 PhD thesis, primary PDF https://people.clas.ufl.edu/henry-adams/files/JohnBush_PhdThesis2021.pdf , Question 3.2.5 at PDF P54 (printed p.47), asks for ν in the closed Čech metric thickening in the phase 2π(k−1)/k≤r<2πk/(k+1) whether supp(ν)∪supp(ι∘p∘M_{2k}(ν)) lies in B(x;r) for some x and explicitly calls B(x;r) the closed ball of radius r. However in the thesis's Čech convention, r is TWICE ball radius (a support arc of length r). For k>=2, the literal radius r>=π ball is already the whole circle, so that literal statement is vacuous. Their implication Theorem3.2.6 requires the union to be in an actual admissible support arc, i.e. radius r/2, for the proposed linear homotopy to stay in the metric Čech thickening. Our exact example refutes this **intended radius-r/2 witness-preservation condition**, not the vacuous literal radius-r formulation. The earlier full homotopy proof and canonical inclusion/retraction showed this condition is not necessary.

## Actual support, unique admissible arc

Work with unit circle of circumference 2π, k=2 and
 a=arccos(−12/37),       r=2a∈(π,4π/3).
Define three actual distinct rational unit points
 p1=(−12/37, −35/37), p2=(12/13, −5/13), p3=(−12/37, 35/37),
and μ=(3/4)δ_{p1}+(1/8)δ_{p2}+(1/8)δ_{p3}.
All points lie in the closed arc K={cos θ≥−12/37}, of length r, with p1,p3 its endpoints.

This is the **unique** allowable closed r-arc containing μ's entire support. In the CCW order p1→p2→p3→p1, each gap is strictly shorter than π: the first has positive dot and positive cross product; the second has p2×p3=360/481>0 and the CCW angle in (0,π); the third is the arc through the negative horizontal axis between the two points with negative x-coordinate, also length<π (cross p3×p1 positive). Their dot products are
 p1·p2=31/481,
 p2·p3=−319/481,
 p3·p1=−1081/1369.
Since −1081/1369<−319/481<31/481, the last gap is strictly largest (cos is strictly decreasing for these angles); it is exactly 2π−r. Thus the only open complementary gap of length 2π−r disjoint from the support is that unique full gap, giving exactly K as required.

## Moment radial projection, exact positive definite test

Use complex coordinates z=x+iy and the first/second Fourier moments m1=∫z dμ, m2=∫z² dμ. Direct exact arithmetic gives
 m1=−81/481−(615/962)i,
 m2=−139489/231361+(68190/231361)i.

The degree-two trigonometric moment convex hull C4 consists of moment pairs of probabilities on S¹. We show its radial endpoint in direction (m1,m2) is λ*(m1,m2) with λ*>29/20 by a strict Toeplitz test. For complex moments a,b set a 3×3 Hermitian Toeplitz matrix
 T=[[1, conjugate(a), conjugate(b)], [a,1,conjugate(a)], [b,a,1]].
Its leading minors are
 1, 1−|a|², 1−2|a|²−|b|²+2 Re(a² conjugate(b)).
At a=(29/20)m1,b=(29/20)m2 these are exactly
 1,
 2309167/28475200 > 0,
 1906441749/5067731344000 > 0.
Thus T is positive definite by Sylvester's criterion.

For completeness strict positive definiteness implies the moment vector lies in the ordinary interior of C4. Any real trigonometric polynomial of degree≤2 nonnegative on the circle has a Fejér–Riesz factorization f(z)=|c0+c1 z+c2 z²|² on |z|=1 (degree smaller allowed). One elementary proof multiplies a nonconstant degree-d Laurent polynomial f by z^d; its nonzero roots are paired by conjugate reciprocation due to reality on the circle, and each unit-circle zero has even order from nonnegativity, so selecting inside roots and half the boundary multiplicities gives the factor, with positive constant fixed by the sign of f. Constant case immediate. A positive definite Toeplitz matrix assigns every nonzero such square a strictly positive evaluation (with conjugation convention adjusted by transposing coefficients), hence every nonzero nonnegative trig polynomial evaluates positively. If the moment pair were outside or on the boundary of C4, affine separation or support would give just such a nonnegative nonzero polynomial on the trigonometric curve, evaluating nonpositive at the pair; contradiction. Full dimension of C4 follows from independent Fourier functions. This proves interior membership without merely asserting feasibility of a numeric PSD eigenvalue.

Thus scaling by λ=29/20 lies strictly inside C4. The origin itself is interior, the moment direction is nonzero and C4 compact convex, so the unique radial endpoint parameter λ* is strictly larger than 29/20. Bush's radial projection p produces exactly this moment pair λ*(m1,m2); its boundary representation ι is unique (supported on at most two points) by the trigonometric moment-body argument independently proved in the full circle theorem packet.

## Separating actual support arc and radial endpoint

The explicit real trig polynomial
 F(θ)=(cos θ+12/37)(1+sin θ)
is nonnegative at every point of K, since both factors are nonnegative there. Its degree≤2, with expansion
 F=12/37+cos θ+(12/37) sin θ+(1/2) sin(2θ).
Thus its moment evaluation on the radial endpoint measure μ* = ι p M_4(μ) is exactly
  ∫F dμ* = 12/37 − λ* (1428/6253).
Indeed the coefficient m1.real+(12/37)m1.imag+(1/2)m2.imag from the exact numbers above equals −1428/6253. At λ=29/20 its value is already −213/31265<0; the zero crossing occurs at λ=169/119<29/20 and slope strictly negative. Because λ*>29/20, the actual evaluation is strictly negative. Consequently μ* has some positive-mass support point outside K (otherwise nonnegative integrand yields nonnegative integral).

Since μ had unique admissible radius-r/2 witness arc K, the union supp μ∪supp μ* is not contained in ANY allowable arc of length r. Hence this exact rational physical support refutes the intended witness-preserving condition. The two moment maps still are homotopy inverses by the previous complete Bush Čech theorem; the particular suggested straight probability interpolation need not be legal, which is exactly what this example illustrates.

## Scope

k=2, first noninitial Čech phase, strict interior scale r∈(π,4π/3), three actual rational input support points with positive rational weights. No claim about literal radius-r vacuous version, other pointwise variants, Rips, or unrestricted finite C5 original question.
