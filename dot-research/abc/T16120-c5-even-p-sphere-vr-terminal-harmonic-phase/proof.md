# Exact terminal higher-sphere phase of 2s-Vietoris–Rips metric thickenings of all round spheres

Status: analytic theorem, internal independent audit passed. Extends the complete p=4 VR sphere theorem to a uniform positive-width terminal phase for EVERY even p=2s. These are metric thickenings with Euclidean chord distance, not abstract simplicial complexes, geodesic metric or intrinsic p-Čech.

## 1. The theorem

Let X=S^(k−1)⊂R^k, k≥2, unit sphere with chord distance, p=2s with s positive integer. Define energy E(μ)=∫∫||x−y||^(2s) dμ(x)dμ(y). Let μ₀ be rotationally uniform probability and
             A₀=E(μ₀)=4^s [((k−1)/2)_s]/[(k−1)_s],
where (a)_s=a(a+1)...(a+s−1). Let L be the largest odd integer ≤s, and N_−=binom(k+L−1,L). There exists explicit Δ>0 such that:
- For original strict VR_p at R>0 with A₀−Δ<R^p≤A₀, BOTH all- and finite-support metric thickenings have exact homotopy type S^(N_−−1). Every scale inclusion within this terminal phase is an equivalence.
- For R^p>A₀ they are contractible.
- CLOSED convention has S^(N_−−1) for A₀−Δ≤R^p<A₀, and contractible at R^p≥A₀.
- The finite→completed inclusion is a homotopy equivalence throughout these prescribed intervals, with a common finite-support sphere model. No earlier scales characterized here.

For s=1 or2, N_−=k original sphere dimension; p=4 all earlier scales already determined separately. For s≥3 and k≥2, N_−>k, so the terminal sphere is strictly higher dimensional; for S¹ it is precisely odd sphere of dimension L. E.g. p=6 gives S^(binom(k+2,3)−1) near uniform energy R^6=8(1+3/k), followed by contractible. The dimension grows polynomially in s for fixed k and polynomially of degree L in k for fixed s. This establishes a concrete nontrivial late topology of p≠2 Euclidean sphere VR, not just a conjectural dimension. It does not assert all intermediate phases or monotone connectivity.

For k=1 sphere two points all p have only S⁰ then contractible with A₀=2^(2s−1), as immediate two-weight quadratic.

Primary external question: Adams–Mémoli–Moy–Wang AGT24(1) 2024 arXiv:2109.15061 §9 Q5 PDF p48 asks for p≠2 sphere VR/Čech all scales and connectivity. This supplies a full terminal phase and final phase for all even p on Euclidean spheres in that broad question; p=4 all-scale VR solved earlier separately in
 T16095 (all-scale p4 VR theorem) .
No full Q5 closure.

## 2. Spherical harmonic signs of the distance polynomial

Use normalized rotational probability ω on X. For each degree ℓ≥0 let H_ℓ be real spherical harmonic space of degree ℓ, with orthonormal basis Y_(ℓ,j) in L²(ω), constant basis for ℓ0 equal1. Polynomial kernel (2−2x·y)^s has degrees ≤s in x and y. Spherical harmonic expansion via the Funk–Hecke formula gives
          (2−2x·y)^s=A₀+Σ_(ℓ=1)^s a_ℓ Σ_j Y_(ℓ,j)(x)Y_(ℓ,j)(y),
with a_ℓ real eigenvalues of this integral kernel on H_ℓ. No terms above s. Crucial exact sign:
          a_ℓ≠0, sign a_ℓ=(−1)^ℓ   (1≤ℓ≤s).
Here is a direct sign proof to avoid unsupported coefficient assumptions.

For k≥3 put α=(k−3)/2≥0. Funk–Hecke eigenvalue is a positive constant times
      ∫_{−1}^1 (2−2t)^s P_ℓ^(α,α)(t)(1−t²)^α dt / P_ℓ^(α,α)(1),
with Jacobi polynomial (equivalent normalized Gegenbauer), P_ℓ(1)>0. Use Rodrigues identity
    P_ℓ^(α,α)(t)(1−t²)^α=
        (−1)^ℓ/(2^ℓ ℓ!) (d/dt)^ℓ (1−t²)^(α+ℓ).
Integrate by parts ℓ times. Boundary terms vanish: derivatives up to order ℓ−1 of (1−t²)^(α+ℓ) vanish at both endpoints because exponent remaining≥α+1>0, and polynomial derivatives bounded (can integrate over shortened intervals and pass limit). The two factors (−1)^ℓ cancel. Derivative of (2−2t)^s has sign (−1)^ℓ, strictly nonzero inside for ℓ≤s. Weight (1−t²)^(α+ℓ)>0 inside. This gives exact nonzero alternating sign; ℓ>s derivatives zero. Standard Funk–Hecke convention with normalized probability and Jacobi weight is, e.g., Bachoc–DeCorte–de Oliveira F.–Vallentin, Spectral bounds for the independence ratio and the chromatic number of an operator, primary math paper arXiv:1301.4746 (see formula normalizations), or the spherical harmonic standard theorem; proof above verifies relevant coefficient sign independently.

For k=2 use Fourier on circle instead of degenerate Gegenbauer α=(−1/2). With z=e^{iθ},
      (2−2cos θ)^s=(1−z)^s(1−z⁻¹)^s,
whose coefficient of z^ℓ is (−1)^ℓ binom(2s,s+ℓ) by binomial Vandermonde. This gives same sign for real cosine/sine eigenbasis (normalization positive). Degree0 coefficient is A₀.

Uniform energy formula: for fixed x on S^(k−1), u=(1−x·y)/2 under uniform y has Beta((k−1)/2,(k−1)/2) density (standard spherical-coordinate area; follows by substitution from Jacobi weight including k=2). Kernel=4^s u^s, so A₀=4^s rising-factorial ratio as stated.

Define harmonic moment vector y(μ) in real Euclidean R^N, N=Σ_(ℓ=1)^s dim H_ℓ, consisting of ∫Y_(ℓ,j) dμ. Its mean under ω is zero. Energy integrates expansion exactly:
        E(μ)=A₀+Q(y(μ)),
        Q(y)=Σ_ℓ a_ℓ ||y_ℓ||².                            (1)
Separate negative odd coordinates y_- and positive even y_+. Weighted norms a=||Λ_-^(1/2)y_-|| and b=||Λ_+^(1/2)y_+|| with diagonal positive weights |a_ℓ| give Q=−a²+b². If no even terms, b=0. Dimension H_ℓ is binom(k+ℓ−1,ℓ)−binom(k+ℓ−3,ℓ−2) via homogeneous polynomial harmonic decomposition. Summing odd ℓ=1,...,L telescopes to binom(k+L−1,L), proving exact N_−.

## 3. A uniform local cube of realizable harmonic moments with continuous finite-support section

Let Φ(x) denote vector of all nonconstant basis harmonics at x, so possible moment vectors are exactly compact convex hull K=conv Φ(X) by Carathéodory (finite-dimensional convex hull of compact set compact, moments of arbitrary measure within convex hull, and every convex combination realized finitely). Need an explicit ball about 0, uniform moment, within K. For each degree sum_j Y_(ℓ,j)(x)^2 is rotation-invariant (orthogonal basis representation) and hence constant; its integral equals dim H_ℓ. Thus ||Φ(x)||²=N.

For each unit v in R^N, scalar f=v·Φ has mean0, integral f²=1 by orthonormality, and |f|≤√N. Let M=max_X f≥0. Then (f+√N)(M−f)≥0 pointwise, so integrating gives 1≤√N M. Thus support function of K in every unit direction at least1/√N. By separation, K contains closed ball radius1/√N centered zero. This is quantitative interior, not merely a topological assertion.

Choose the closed coordinate cube C=[−1/N,1/N]^N, whose vertices have norm 1/√N, so C⊂K. For each of its 2^N vertices choose ONCE a finite probability realizing that moment (Carathéodory). Define σ:C→finite-support probabilities by multilinear interpolation of these fixed vertex probabilities with continuous nonnegative cube-coordinate barycentric weights summing one. Its moment equals y exactly because interpolation of each coordinate is itself. This is continuous for all weak/Wasserstein topologies on compact sphere, uniformly finite support (although large bound). In particular σ(0) is finite spherical design in the needed truncated harmonic sense; denote μ_design. We only need this LOCAL cube section, no global continuous choice of high-order moment representatives.

Let λ_min= min_{odd ℓ≤s}|a_ℓ|>0. Fix
            c= sqrt(λ_min)/(2N),      Δ=c²>0.
Then every pure-negative vector of weighted norm c has Euclidean norm ≤c/√λ_min=1/(2N), hence lies strictly inside local cube C. This fixes an explicit negative-mode moment sphere target.

## 4. Direct deformation from any terminal sublevel onto fixed finite negative sphere

Let h=R^(2s)=A₀−δ with 0≤δ<Δ in strict convention. The energy constraint is Q(y)<−δ, so negative weighted norm a>√δ and positive weighted norm b obey a²−b²>δ, in particular a>0. Define target pure-negative moment
          y*(μ)=(c/a)y_-(μ), with all positive coordinates zero.
It is in local cube, weighted negative norm exactly c. Thus σ(y*) is a valid finite probability whose energy A₀−c²<h. It depends continuously on original μ; its moment is exact.

Move linearly in measures
          μ_t=(1−t)μ+t σ(y*(μ)).
This preserves finite supports when started finite. Along this homotopy, by linearity harmonic moments, negative direction remains the same and its weighted norm becomes a_t=(1−t)a+t c>0; positive norm becomes b_t=(1−t)b. Exact inequality
       a_t²−b_t²
       =(1−t)²(a²−b²)+2t(1−t)ac+t²c² > δ
for all t: initial first term gap strict, c>√δ and a>√δ give strict weighted lower bound; at endpoints one of strict terms persists. Thus energy remains in strict sublevel. The target distribution depends only on negative direction, and on target image σ(y*) the target map is identity because moment has already norm c, no positive components and σ fixed. This is actual strong deformation retraction onto the image by σ of weighted negative moment sphere of radius c. Since moment map composed with σ is identity on cube, restriction to compact sphere is a homeomorphism onto its image (continuous injection into Hausdorff probability space with continuous inverse moment map). This sphere is S^(N_−−1).

For closed h=A₀−δ require 0<δ≤Δ. Original a²−b²≥δ implies a≥√δ>0 and target c≥√δ. Same inequality nonstrict proves strong deformation retraction, including left endpoint δ=Δ. For strict δ=0 exactly h=A₀, a>0 remains and all strict gap bounds >0, valid. For closed δ=0, uniform-design measure included and next contraction below applies; no false sphere assertion at that boundary.

The entire stated interval uses SAME fixed c, same target sphere and same literal inclusion of it into each scale. Thus scale inclusions within interval are equivalences, compare directly through common sphere, and finite→completed likewise. We did not approximate energy or require high-order moment section globally.

## 5. Final contraction

For h>A₀ strict or h≥A₀ closed, μ_design=σ(0) admitted. Linear mix μ→μ_design scales all nonconstant harmonic moments by (1−t), hence
       E(μ_t)=A₀+(1−t)²(E(μ)−A₀).
Both original energy and final A₀ satisfy threshold, so all intermediates do (convex combination with coefficients square and complement). This is contractible in strict and closed all/finite variants. For k=1 direct two-vertex calculation E=2^(2s+1) w(1−w), gives S⁰ until uniform maximum A₀ then contractible with usual endpoint shift.

## 6. Consequence and open earlier phases

For p≥6, k≥2, terminal phase sphere dimension N_−−1 strictly exceeds original k−1. Earlier Hausmann-type small-radius results may not automatically cover p>2 in all dimensions, so we do not infer a full sequence from them without independent proof. At least this terminal high sphere is rigorously established of fixed positive width before uniform scale. For p4 the complete low phase was independently proved by second moment minimization, consistent with N_−=k. For odd integer/noninteger p one may have infinitely many nonzero harmonic terms and different negative spectrum, so the finite-dimensional cube proof here does not cover those. Intrinsic Čech_p topology and precise intermediate phases remain open; no claim of full external Q5.