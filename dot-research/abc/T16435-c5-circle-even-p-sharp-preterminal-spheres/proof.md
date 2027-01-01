# Sharp terminal and preterminal intrinsic Čech phases of the chordal circle for every even p

## Exact results

Let X=S¹ with Euclidean chord distance, p=2s with integer s≥2, and B_s=binom(2s,s). Let h=r^{2s} be the intrinsic Čech energy threshold. For both finite-support and all-Radon probabilities:

1. Strict 0<h≤2^s has homotopy type S¹; closed 0≤h<2^s likewise.
2. There is ε_s>0 for which both strict and closed levels h∈(B_s−2−ε_s,B_s−2) have homotopy type S^{2s−3}. At the exact strict endpoint h=B_s−2 the type is also S^{2s−3}.
3. Strict B_s−2<h≤B_s, or closed B_s−2≤h<B_s, has type S^{2s−1}.
4. Strict h>B_s or closed h≥B_s is contractible.

The phase interval in (2) is positive but no explicit lower endpoint is claimed. For s=2 the companion p4 theorem gives the entire all-scale answer; for s≥3 this establishes exact terminal and preterminal critical behavior as well as initial sphere, not all intermediate scales.

## 1. Circle moment body and canonical boundary reduction

For μ write complex moments m_j=∫ z^j dμ(z), 1≤j≤s, and y=(m_1,...,m_s)∈C^s. The image body is K_s=conv{(z,z²,...,z^s): |z|=1}, a compact convex set of full real dimension 2s. Zero is interior: a nonzero mean-zero real trigonometric polynomial cannot be nonnegative everywhere, since its integral against Haar probability is zero. This rules out any supporting hyperplane at zero and proves full dimension.

Every boundary point of K_s has a unique representing probability supported on at most s distinct circle points. Indeed there is a nonzero nonnegative real trigonometric supporting polynomial of degree≤s whose moment value is zero. Its zero set contains at most s distinct points: multiply by z^s to get a polynomial of degree≤2s, and a real nonnegative analytic function's circle zeros have even multiplicity. Every representing probability is supported on these zeros; its weights are uniquely determined by the first s moments and mass by the Vandermonde matrix. Conversely any probability supported on q≤s points z_j is represented on the boundary, since the polynomial ∏_{j=1}^q |z−z_j|² is nonnegative of degree q and vanishes on the support, so defines a proper supporting hyperplane. Consequently the moment map restricts to a continuous bijection from the compact space of probabilities with ≤s atoms (parameterized by a finite simplex times (S¹)^s) onto ∂K_s. Its inverse σ_∂ is continuous.

Write g(y)=min_{|w|=1}∫|w−z|^{2s}dμ(z). It depends only on y by the finite Fourier expansion, is continuous concave (minimum of affine center-cost forms), and g(0)=B_s. The uniform average over centers is B_s for every y; hence g≤B_s. In every strict level h≤B_s or closed h<B_s, moment zero is excluded. Radial projection R(y) from zero to ∂K_s is continuous, fixes boundary, and its outward segment stays admitted by concavity: if y=(1−u)0+u y', g(y)≥(1−u)B_s+u g(y'), forcing the admitted inequality for the farther y'. Therefore
  μ → (1−t) μ+t σ_∂(R(y(μ)))
is a continuous strong deformation retraction to the admitted part of the boundary's representing measures, preserving finite support. Its moments run exactly along the outward segment and use no globally chosen interior moment section. It fixes every already-boundary probability because the representation there is unique. In particular every such thickening is homotopy equivalent to the corresponding sublevel on the ordinary boundary sphere ∂K_s≅S^{2s−1}.

## 2. Sharp polarization boundary threshold

The exact crucial numerical bound is the recent primary theorem of Haiying Li, Yijia Zhao, Yongjin Li, *Jarosz Constants of Complex Banach Spaces and Sharp Weighted Polarization on the Circle*, arXiv:2612.28383 (submitted 17 December 2026), https://arxiv.org/pdf/2612.28383, Theorem3.2, PDF pp.9–10. It applies to every real signed measure of mass one on at most s circle points; the minimum potential of its chordal power 2s is at most B_s−2, with equality exactly for equal weights on a rotated regular s-gon. We acknowledge this source rather than claiming the extremal inequality as new. An independent compact verification of the needed positive-probability case follows, using the same Fourier/spectral-factor mechanism.

The coefficient of frequency j in |1−z|^{2s} has magnitude b_j=binom(2s,s−j), for 0≤j≤s, and alternating sign. For a normalized coefficient vector v=(v_0,...,v_s), ∑|v_i|²=1, write r_j(v)=∑_{i=0}^{s−j}v_{i+j} conjugate(v_i). Then
  A(v)=∑_{j=1}^s |r_j(v)|²/b_j ≤1/4,
with equality precisely when v_1=...=v_{s−1}=0 and |v_0|²=|v_s|²=1/2.
Here is a direct bound. By Cauchy,
  |r_j(v)|²≤(s+1−j)∑_{i=0}^{s−j}|v_{i+j}|²|v_i|².
For j=s the prefactor divided by b_j is one. For j<s, put l=s−j≥1; (l+1)/binom(2s,l)≤1/s: equality at l=1 and for 2≤l≤s−1 use binomial monotonicity and binom(2s,2)=s(2s−1)≥s(l+1). Write p_i=|v_i|² and u=∑_{1≤i≤s−1}p_i. Then
  A(v)≤p_0p_s+(1/s)∑_{i<j,(i,j)≠(0,s)}p_i p_j.
For s≥3 this is at most
  (1−u)^2/4 + [u(1−u)+u²/2]/3
  =1/4−u/6+u²/12 ≤1/4−u/12.
For s=2 there is just one interior index, giving
  A(v)≤(1−u)^2/4+u(1−u)/2=1/4−u²/4.
This proves the stated equality condition.

Now let μ have≤s atoms and choose a degree≤s polynomial V vanishing on its support, normalized coefficient norm one. Since ∫|V|²dμ=0, and its constant Fourier term is one, the nonconstant terms give
  1≤2∑_{j=1}^s |r_j(v)| |m_j|.
Write P(θ)=∫|e^{iθ}−z|^{2s}dμ(z), L=B_s−min P. The moments cannot all vanish by the preceding inequality, so L>0. The polynomial Q(θ)=1+(P(θ)−B_s)/L is nonnegative, degree≤s, mean1. Fejér–Riesz gives Q=|∑ a_j e^{ijθ}|² with coefficient norm one, so comparing Fourier magnitudes yields b_j |m_j|=L |r_j(a)|. Therefore
  1 ≤2L∑ |r_j(v) r_j(a)|/b_j
    ≤2L√(A(v)A(a)) ≤L/2.
Thus L≥2, or g(y)≤B_s−2. If equality holds, both normalized coefficient vectors attain the sharp A bound. V has only its first and last coefficients and thus its zero set is the regular s-gon (up to rotation). The factor a containing only first and last coefficients implies m_1=...=m_{s−1}=0. The mass-one weights on these roots must be all equal by the discrete Fourier transform. Conversely that regular uniform measure has exactly vanishing lower moments and |m_s|=1, so its potential has minimum B_s−2 by the kernel expansion.

The precise equality locus on ∂K_s is therefore
  E_s={(0,...,0,z): |z|=1}⊂C^s.
This is an actual embedded circle, not merely a set of rotations modulo labeling; regular-gon rotational quotient is represented exactly by the last moment.

## 3. Topology at and above the sharp threshold

At strict h=B_s−2, the admitted boundary is ∂K_s\E_s. The radial homeomorphism from ∂K_s to the ordinary S^{2s−1} sends E_s to the standard unit circle in the last complex coordinate plane (its points already have Euclidean norm one). Its complement deformation retracts onto S^{2s−3} in the perpendicular coordinate space: for a point (v,w) with v∈C^{s−1} nonzero, shrink the final coordinate w to zero and renormalize. This produces the exact critical strict homotopy type.

For strict B_s−2<h≤B_s, the entire ∂K_s is admitted, so the sphere is S^{2s−1}. Closed B_s−2≤h<B_s likewise. At strict h>B_s and closed h≥B_s all probabilities are admitted, hence contractible.

To obtain a positive preterminal interval below B_s−2, the body K_s is semialgebraic: by Carathéodory every moment vector is a convex combination of at most 2s+1 points on the polynomially parametrized real unit circle, and projection of these polynomial equations/inequalities is semialgebraic. The boundary is semialgebraic, and g is semialgebraic by expressing its minimum over the compact unit circle through first-order real polynomial quantifiers. Apply the semialgebraic triviality theorem (Hardt) to g restricted to the compact boundary. There is ε_s>0 such that this map is semialgebraically trivial over the interval (c−ε_s,c), c=B_s−2. Fix any s_0 in that open interval. On ∂K_s∩{g<c}, keep all g≤s_0 points fixed and slide each point of g>s_0 along its coordinate in the trivialization from its current value to s_0. This is continuous at s_0 inside the trivializing interval, defines a strong deformation retraction to g≤s_0, and never crosses the excluded level c. For any strict h in that interval choose s_0<h; for any closed h in the interval choose s_0≤h. The same deformation stays within their sublevels. Thus both their homotopy types equal the critical strict c type S^{2s−3}. This proves a genuine open phase interval, without extrapolating to earlier scales.

## 4. Initial sphere phase, valid on all chordal spheres and p≥2

More generally on any unit sphere S^{k−1} with chord metric and p≥2, set α=p/2≥1. For any μ and actual center z, Jensen yields
  ∫(2−2x·z)^α dμ(x) ≥ (2−2m·z)^α,
where m=∫x dμ. Thus if strict h≤2^α, or closed h<2^α, every admitted probability has a feasible center with m·z>0, so m≠0. Its normalized mean u=m/||m|| satisfies u·z≥m·z, so δ_u's cost to z is no larger than the original by the displayed inequality. Straight mixing to δ_u stays admissible at the same center, giving a strong deformation to the Dirac sphere (finite-support preserving). This is a direct initial-phase result for every p≥2 at radius r≤√2 strict (r<√2 closed). On a circle with p=2s it gives h=2^s. No closed equality claim for general p is made here.

## 5. Scope

The earlier generic harmonic theorem established a nonexplicit terminal Čech sphere interval on chordal spheres. Here the exact terminal boundary threshold B_s−2 and the immediately preceding distinct sphere S^{2s−3} for circles follow from the cited new extremal theorem plus the boundary moment topology. For s≥3, 2^s<B_s−2, so the initial and preterminal phases are separated. The original Adams–Mémoli–Moy–Wang 2024 Q5 asks all-scale p≠2 sphere thickenings; this is a sharper even-p circle terminal/preterminal answer, not a complete classification for s≥3. The underlying sharp polarization inequality is attributed to Li–Zhao–Li; the topological reduction and consequences are the contribution of this packet. No priority claim is made.
