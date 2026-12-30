# Finite-order curvature zeros determine the exact small-rotation crossing exponent of analytic convex ovals

Let A be a compact full-dimensional planar convex body with regular real-analytic boundary. Define F(φ) as the translation-integrated physical multicross area of A against R_φ A, with multiplicity weight m−1 for 2m actual transverse boundary intersections. By the already proved general rotation correlation identity (including nonsmooth convex bodies), F=2(V(A,R_φ A)−|A|).

**Classification.**
* A circle has F=0 identically.
* A noncircle with everywhere positive boundary curvature has F(φ)∼C φ² with C>0 (the support H² Fourier coefficient from the preceding theorem).
* Otherwise let r be the largest vanishing order of the nonnegative arclength curvature among the finitely many curvature zeros. Then r is a positive even integer and r≥2. Put p=r/(r+1). If the curvature at each maximal-order zero satisfies κ(s_i+u)=a_i |u|^r(1+o(1)), a_i>0, set c_i=a_i^{-1/(r+1)}(r+1)^{-p}. Then the exact asymptotic is
`F(φ) ∼ [J_p Σ_i c_i² / ((2−2p)(3−2p))] |φ|^{3−2p}`,
`J_p=B(1−p,1−p)+2B(1−p,2p−1),`
where the sum is over maximal-order zeros and B is the Euler beta integral. Equivalently the power is 1+2/(r+1). It approaches 1 as finite-order flats become more extreme. This is a genuine analytically regular boundary phenomenon, not a rough or fractal-boundary artifact.

## Proof

A regular analytic convex oval has analytic arclength curvature, locally because its analytic nonzero-speed parametrizations admit analytic arclength inverses. The oriented curvature is nonnegative and cannot be identically zero for a closed regular convex boundary. Thus it has finitely many zeros by analytic continuation/compactness, and their finite positive orders are even. The boundary has no straight segment, and the normal-angle map from arclength is strictly increasing, with analytic positive derivative except at those finitely many parameters. Curvature zeros lead to an integrable density, not to atoms, in the arclength surface-area measure μ on normal angles. Away from zeros the density is w(θ)=1/κ(s(θ)).

At a curvature zero of order r_i and leading coefficient a_i, the angle difference t is
t=(a_i/(r_i+1)) sgn(u)|u|^{r_i+1}(1+o(1)).
Inverting and substituting into κ gives
w(θ_i+t)∼c_i |t|^{-p_i},
p_i=r_i/(r_i+1), c_i=a_i^{-1/(r_i+1)}(r_i+1)^{-p_i}.
Each c_i is the same on both sides; this uses the even order and analytic leading term. In particular every p_i≥2/3 and <1. The absolute-continuity conclusion about μ follows by integrating the inverse derivative on each component between exceptional angles: the mass of each point is zero, and on the finite adjacent intervals the density is locally absolutely continuous/change-of-variables with integrable powers. No singular continuous part can be supported by the finite exceptional set.

The even normal-angle correlation ν=μ*μ_reflected has density g(t)=∫ w(θ)w(θ−t)dθ for almost all t. For each t>0 sufficiently small, this integral is finite: singularities at θ_i and θ_i+t are disjoint, each is locally integrable, and the remaining factors are bounded away from those singularities. Choose disjoint fixed arcs around the flat normals, and require t smaller than their margins. For each arc around θ_i, substitute θ=θ_i+t v and use the local asymptotic. Then its contribution, divided by t^{1−2p_i}, tends to
c_i² ∫_R |v|^{-p_i}|v−1|^{-p_i}dv.
The dominated convergence here is valid on the expanded t^{-1} arcs: the local density has a two-sided pointwise upper bound C|θ−θ_i|^{-p_i}; after the substitution the product is dominated by C²|v|^{-p_i}|v−1|^{-p_i}, integrable at 0, 1, and infinity because 1/2<p_i<1. One may shrink each chosen arc to ensure both density bounds for θ and θ−t, leaving only bounded boundary strips. Any contribution outside these arcs is O(1) (both factors bounded there for small t). Hence only the largest p=max p_i contributes to the leading singular order, and
g(t)∼J_p (Σ_{i:p_i=p} c_i²)|t|^{1−2p}.
Evaluation of J_p splits the line at 0 and 1. The interval (0,1) contributes B(1−p,1−p). On (1,∞), substitute x=1/v to obtain B(2p−1,1−p), and the negative half-line has the same value.

There are no curvature atoms, so the exact correlation formula now reads
F(φ)=∫_0^φ sin(φ−t)g(t)dt−2|A|(1−cosφ), for φ>0.
Using sin(φ−t)/(φ−t)→1 uniformly, the leading correlation asymptotic and the integrable power 1−2p>−1 give the first term asymptotic to
J_p (Σ c_i²) φ^{3−2p} ∫_0^1(1−x)x^{1−2p}dx.
The last integral is 1/((2−2p)(3−2p)). The subtracted area term is O(φ²)=o(φ^{3−2p}) since p>1/2. Evenness gives the result for negative angles. If there are no curvature zeros, the support radius is continuous and bounded and h∈H²; the previous Fourier formula supplies the quadratic alternative and strict positivity except for circles.

## Exact explicit analytic family

For any even integer l≥4, the actual body
A_l={ (x,y): x^l+y^l≤1 }
has a compact strictly convex regular real-analytic boundary (the implicit polynomial gradient never vanishes there), with four isolated flat normals on the coordinate axes. Near (1,0) its boundary is x=(1−y^l)^{1/l}=1−y^l/l+O(y^{2l}), and curvature is (l−1)|y|^{l−2}(1+o(1)); arclength differs from y by a factor tending to 1. Thus r=l−2 and a=l−1 at each flat normal. This gives p=(l−2)/(l−1), c_i=1/(l−1), and the exact formula
`F_{A_l}(φ)∼(2 J_{(l−2)/(l−1)}/(l+1)) |φ|^{1+2/(l−1)}.`
This body has analytic boundary yet its support has a singular second derivative, illustrating why smoothness of the physical boundary alone cannot justify the positive-curvature quadratic law.

An independent actual boundary calculation also produces the numerical control. The homogeneous support is the dual q-norm H(a,b)=(|a|^q+|b|^q)^{1/q}, q=l/(l−1); this follows from Hölder's inequality with equality at the explicit maximizing point. On the first octant parameterized by y∈[0,2^{-1/l}], let x=(1−y^l)^{1/l}, v=(y/x)^{l−1}. The actual outer unnormalized normal is (1,v), and arclength is √(1+v²)dy. Hence by degree-one homogeneity and dihedral symmetry
F(φ)=4 ∫_0^{2^{-1/l}} [H(c+s v,−s+c v)+H(c−s v,s+c v)−2H(1,v)]dy,
where c=cosφ, s=sinφ. This integral uses the actual physical boundary and mixed-area formula, independently of the local correlation scaling calculation. The replay splits at the sign-change of −s+c v and nearby cusp-scale locations for accurate high-precision quadrature; the quadrature is numerical, not the proof.

The exact physical crossing existence is checked separately. For a rational tan-half-angle rotation, c,s are rational. Center both actual superellipses at 0. Equality of their two radial distances in projective direction (1,u) is exactly the homogeneous polynomial
(c+s u)^l+(−s+c u)^l−1−u^l=0.
Integer/rational Sturm root counting and polynomial GCD certify four distinct real projective directions, with no root at infinity and no repeated root, hence eight actual transverse intersections, for all 16 controls (l=4,6,8,12 and tan-half-angle 10^−2,10^−4,10^−6,10^−8). The 65-digit independent boundary integral divided by the explicit asymptotic tends to 1; at the smallest angle the four ratios are approximately 0.99766156, 0.99998242, 0.99999787 and 0.99999969. A genuine transverse center is stable under small translations. All numerical controls are clearly scoped to corroborating the rigorous theorem, not used to infer the result or a global crossing count.

As with the earlier rotation/curvature theorem, this resolves a physical C4 regularity-sensitive translation-area question, not the full zero-margin strong-net question.
