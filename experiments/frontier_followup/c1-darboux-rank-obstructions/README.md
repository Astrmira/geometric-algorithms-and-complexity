# C1: lift rank, the singular Darboux locus, and a distinction about inversion

Put q=||p||² and b(p)=(1,p₁,p₂,p₃,q). A Darboux form here is any polynomial

    aq² + (v·p)q + P₂(p),       deg P₂≤2.

These form a 14-dimensional vector space; evaluation rank means the rank on the given N sites in this space. Equivalently they are homogeneous quadratics bᵀA b modulo the null relation L(b)=||b_spatial||²−b₀b₄. Write τ_k for the least number of labels hitting all balls containing at least k sites.

1. At rank ≤12 one has τ_k=O(N/k) **at every threshold**, no bit assumption.
2. If any nonzero vanishing Darboux form has a singular point on the real projective null cone (including infinity), then for rational sites of at most N^C bits, Σ_k τ_k=O_C(N L₀²/J^(1/64)) where L₀=ceil(log₂(2N)), J=log₂(2L₀). Thus the [degree-two obstruction](../c1-uniform-all-quadrics/README.md) extends to one common Möbius image of a quadric, even if the map depends on the sample.
3. At rank 13 there is one vanishing equation up to scaling; a smooth real projective section is **not** addressed by the inversion argument. Rank 14 is unrestricted by these tests.

All statements also hold for strict signs of arbitrary lifted linear functionals. On the original finite sample closed balls may be made strict by enlargement.

## 1. Two independent equations

Take independent nonzero F,G. Eliminate the fourth-order term from one if necessary. If only one quartic remains, any degree-three common factor would force the leading cubic of the other polynomial, a nonzero linear form times q, to divide a multiple of q², impossible. When neither is quartic, a degree-three common factor forces proportionality. Hence the gcd has degree ≤2. Any common irreducible quadratic has leading form proportional to q: this follows by unique factorization from the leading cubic or quartic since q is irreducible over the reals, while two independent equations of degree ≤2 cannot share a quadratic. Thus the shared factors give only planes, spheres, points or empty sets.

After dividing out the gcd the remaining common zero set has dimension at most one. For example, choose a generic vertical axis making both nonconstant polynomials have nonzero constant leading coefficients as polynomials in the last variable. Their nonzero resultant in the other two coordinates cuts out a bounded-degree planar curve, and the vertical fibers are finite of bounded size. A nonzero constant equation leaves nothing. By bounded-format semialgebraic cell decomposition the resulting set consists of boundedly many points and arcs, and every ball cuts each arc in boundedly many intervals and points in its parameter order. The uniformity follows by taking polynomial coefficients and ball parameters as variables, as in [principal §4](../c1-principal-curvature-missing-scale/README.md). Sampling regularly in these orders costs O(N/k) at any fixed fraction of k.

On a sphere, q is affine in p and lifted linear tests restrict to ordinary halfspaces. On a plane, lifting its two coordinates by their squared norm gives halfspaces in R³. Use [Har-Peled, Kaplan, Sharir and Smorodinsky](https://arxiv.org/abs/1410.3154) for linear-size strong halfspace nets. Repetitions cause no issue: perturb the lifted labels after making one representative of each finite halfspace trace strict and return the selected indices. Combining the bounded number of groups proves 1.

## 2. Singular projective section

Represent L also by its invertible symmetric matrix. A point [b] on the real projective cone is singular for the quadratic restriction exactly when A b=λ L b for some real λ: the first variation must vanish on the full tangent hyperplane, and the value then vanishes as well. This criterion is invariant under adding a multiple of L. The point at infinity is [0:0:0:0:1]. In these coordinates the singularity criterion at infinity is precisely the vanishing of the quartic and cubic coefficients.

Every other cone point has a unique representative b(p). If singular at c, write F(c+x)=a||x||⁴+(v'·x)||x||²+H₂(x), with H₂ homogeneous quadratic: the constant and linear terms vanish by singularity. Invert using x=y/||y||². Then

    ||y||⁴ F(c+y/||y||²) = a+v'·y+H₂(y).

This is a nonzero ordinary quadratic of degree at most two. Conversely an inversion image of such an equation after clearing denominators has that singularity. Similarities and inversion act by invertible projective linear maps on b preserving the cone: translations add linear and constant terms to q, orthogonal maps and dilations act directly, and unit inversion at zero interchanges the first and last coordinates up to positive scaling. Thus any common Möbius transform of an ordinary quadric has a singularity somewhere on the real projective cone. Away from an inversion pole the factor is positive, so arbitrary lifted linear tests transfer exactly. Coincident labels at a pole are a separate single group.

To avoid any implicit height assumption on the center or transformed sites, first assign pole labels if needed. At a finite center the other sites transform to finite real points of an ordinary quadric. Apply the common perturbation of [quadratic closure §2](../c1-uniform-all-quadrics/README.md) in the **transformed** coordinates, taking neighborhoods sufficiently small that inverse images remain within 2^(−50(D+1)) of the respective original labels, D the given bit budget. This is possible by continuity at each nonzero transformed site; the neighborhoods need not have any uniform size at this existence stage. The case of infinity needs no inversion. There is now a fixed-dimensional feasibility condition with common unknown center c and common central nondegenerate quadric with distinct signed squared axes. The local unknowns at each nonpole label are a nearby original-space point p' in the prescribed ball and its finite inversion y=(p'−c)/||p'−c||² on that quadric. These conditions have fixed degree after clearing nonzero denominators, and O(D+1) input bits. The [simultaneous CAD lemma](../c1-uniform-rational-meridians/README.md) gives one realization with polynomial-height bounded-degree algebraic witnesses. There is no need to encode the tiny transformed neighborhoods or the initial coefficients.

The margin argument of quadratic closure §2 preserves every original trace as a lifted linear test on the nearby p'. The same signs transfer to y by the common inversion. Apply the uniform central results as in quadratic closure §1 and return the label indices. If few labels survive setting aside the pole, either they number at least √N (then use budget n^(2C) on n surviving labels), or the standard VC cost O(√N log²(2N)) integrated suffices. This proves 2.

## 3. Why this is not all Darboux forms

Use projective coordinates (X₁,…,X₄,T)=(2p₁,2p₂,2p₃,q−1,q+1) on the cone ||X||²=T². The form

    X₁²+2X₂²+3X₃²+4X₄² − (5/2)T²

has a nonempty real section (e.g. X₁=X₄=1/√2, X₂=X₃=0, T=1). Its Lorentz selfadjoint matrix is diagonal with five distinct entries 1,2,3,4,5/2. All eigenvectors are coordinate directions and none is null. It cannot be reduced **as an equation** by a common Möbius transformation to an ordinary quadric. This is an obstruction to that reduction, not to every net bound on this section.

Allowing different Möbius maps per point would impose no geometric restriction (translations alone send arbitrary sites to chosen targets) and does not transport a common functional to another common functional. For example two distinct labels can be sent to the same image, losing a separating trace. No point-dependent inversion claim is involved.
