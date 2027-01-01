# Complete all-scale 4-Vietoris–Rips metric topology of the round sphere with Euclidean chord distance

Status: analytic theorem, internal independent audit passed. Exact complete p=4 VR sphere subcase of explicit 2024 question; no p=4 intrinsic Čech assertion. Unlike p≤2 negative-type result, squared-distance fourth power is not generally negative type. The proof uses a new continuous finite second-moment representation in a Lorentz cone slice.

## 1. Statement and external scope

For unit sphere S^(k−1)⊂R^k, k≥1, equip it with EXTRINSIC Euclidean chord distance. For any probability μ define
         D₄(μ)^4=∫∫||x−y||^4 dμ(x)dμ(y).
The original strict p=4 VR metric thickening V_R={μ:D₄(μ)<R}, with finite-support or all-probability Wasserstein topology, has exactly:
        S^(k−1) homotopy type for 0<R≤[4(1+1/k)]^(1/4),
        contractible for R>[4(1+1/k)]^(1/4).
In the first phase, the actual canonical Dirac inclusion S^(k−1)→V_R is an equivalence and a homotopy inverse is normalized nonzero mean b(μ)/||b(μ)||. For CLOSED convention D₄≤R, first phase 0≤R<[4(1+1/k)]^(1/4), contractible at equality and above. At strict R=0 empty. Finite-support inclusion into completed is equivalence at every scale. Thus all filtration maps in the initial phase are identified with identity through canonical Diracs, and final phase contractible.

External scope: H. Adams, F. Mémoli, M. Moy, Q. Wang, The persistent topology of optimal transport based metric thickenings, AGT 24(1) (2024), arXiv:2109.15061 PDF p48 §9 question 5 asks homotopy types of p-VR and p-Čech sphere thickenings at all scales for p≠2 (and connectivity). §7 previously treated p=2 Euclidean spheres; our p=4 VR chordal theorem supplies an exact complete p≠2 special case. It does not settle all p or Čech, and does not treat geodesic metric. Their original strict definition §3.2 uses D_p<R, as above. The proof gives monotone connectivity for this precise special case.

## 2. Second-moment dependence and realizable moment body

Let m=∫x dμ∈R^k, C=∫xxᵀ dμ∈Sym_k, so tr C=1 and C≥mmᵀ by covariance positivity. The augmented moment matrix
         M=[[1,mᵀ],[m,C]]
is PSD iff C≥mmᵀ (Schur complement, top-left entry1). Conversely we will construct a continuous finite-support measure for EVERY such moment pair. Denote this compact convex matrix slice by D.

The exact energy identity is
    D₄(μ)^4=4 ∫∫(1−x·y)² dμ(x)dμ(y)
           =4(1−2||m||²+tr C²).                           (1)
Thus only these first and second moments matter. The moment map into D continuous under weak/Wasserstein topology on compact sphere. To reduce topology to D superlevels/sublevels we need a true continuous weighted atom choice, not a discontinuous spectral decomposition.

## 3. A Lorentzian rank-one decomposition with uniformly finite continuous weighted atoms

Put A=diag(1,−I_k), the real Lorentz form matrix, so tr(A M)=1−tr C=0. Let B=M^(1/2), continuous PSD square root. Set H=B A B, real symmetric traceless. H has at most ONE positive eigenvalue counted with multiplicity: on any H-positive subspace B is injective and maps it into an A-positive subspace, whose dimension at most1 by Lorentz inertia. If H≠0, trace0 forces both positive and negative eigenvalues. Hence it has exactly one simple positive eigenvalue λ>0 with unit eigenvector u (unique up to sign), and H nonpositive on u^⊥.

Fix ordinary ambient orthonormal basis e_i, i=0,...,k. Let
       w_i=(I−uuᵀ)e_i,
       c_i=sqrt(−w_iᵀ H w_i / λ),
       v_i^±=w_i±c_i u.
All c_i real nonnegative, and cross term uᵀHw_i=0, so (v_i^±)ᵀH v_i^±=0. We have
        Σ_i w_i w_iᵀ=I−uuᵀ,
        Σ_i c_i²=−tr(H|u^⊥)/λ=1.
Pair outer products cancel mixed terms, hence exact matrix identity
        (1/2) Σ_i [v_i^+(v_i^+)ᵀ+v_i^−(v_i^−)ᵀ]=I.
Multiply by B on both sides. Set z_i^±=B v_i^±, satisfying (z_i^±)ᵀ A z_i^±=0. If z=(z₀,z_spatial) is nonzero and A-isotropic then z₀≠0, ||z_spatial/z₀||=1. Thus define the finite sphere probability
      σ(M)=Σ_(z_i^±≠0) ((z_i^±)_0²/2) δ_[ (z_i^±)_spatial/(z_i^±)_0 ].
Weights nonnegative and sum to top-left entry of (1/2)Σ z zᵀ=M, namely1. Its augmented moment matrix is exactly
      ∫(1,x)(1,x)ᵀ dσ(M)= (1/2)Σ z zᵀ = M.
This uses at most 2(k+1) atoms; atoms with zero weights omitted and signs of z₀ arbitrary (division defined when nonzero). The choice of sign of u is immaterial, because changing u→−u merely interchanges each ± pair.

Continuity where H≠0: λ and its eigenline continuous by simple separated eigenvalue, choose local continuous unit u (orthogonal line projection of fixed nearby vector and normalization); the formula's ± symmetry glues independent local choices. Square roots of nonnegative c_i continuous, B continuous, and terms whose z become zero vanish continuously in weak probability topology since weight z₀²/2→0 and all atoms remain in compact sphere. Thus σ continuous on H≠0.

If H=0, then range B=range M is a totally isotropic subspace for Lorentz bilinear form: for all v,w, (Bv)ᵀA(Bw)=0. Such real subspace has dimension at most1. Explicitly any nonzero isotropic vector can be normalized by nonzero first coordinate to (1,x) with ||x||=1; two such normalized vectors orthogonal for A satisfy 1−x·y=0, so x=y by equality Cauchy. Thus range rank1 as M00=1 excludes rank0. Then M=(1,m)(1,m)ᵀ, ||m||=1. Define σ(M)=δ_m. It reproduces M. For any sequence M_i→such M, already constructed σ(M_i) has mean m_i→m. On unit sphere,
       ∫||x−m||² dσ(M_i)=2−2m·m_i→0.
Hence σ(M_i)→δ_m even in W₂, thus weak and all finite-order Wasserstein topologies. This proves continuity at H=0 too. No arbitrary varying spectral eigenbasis or noncontinuous square-root factorization is used.

We have shown moment map M(μ) surjective onto D, with globally continuous exact finite-support section σ. For ANY moment-defined probability subspace, mixture
       μ_t=(1−t)μ+t σ(M(μ))
gives strong deformation retraction to section of corresponding moment domain (moments preserved, finite supports remain finite). This proves moment topology equivalence for (1) in both finite and completed versions and at exact endpoints. The same method is a general continuous normalized isotropic-rank-one decomposition for this Lorentz moment slice, potentially of independent convex-geometry interest.

## 4. Purity minimization with fixed mean and exact deformation of moment fibers

Fix m, set a=||m||∈[0,1] (C≥mmᵀ,tr C=1 ensures bound). For k≥2, let u=m/a if a>0. For each feasible C, its diagonal coordinate b=uᵀ C u≥a². By Frobenius norm expansion in basis with first vector u, dropping all offdiagonal squares and applying Cauchy to remaining k−1 diagonal entries (sum1−b), obtain
         tr C² ≥ b² + (1−b)²/(k−1).
The right side minimized on b∈[a²,1] at b*=max(a²,1/k) (unconstrained vertex1/k). Equality achieved by
   C_min(m)= I/k                                            if a²≤1/k;
   C_min(m)= a² uuᵀ + ((1−a²)/(k−1))(I−uuᵀ)                if a²≥1/k.
It is feasible PSD, trace1 and ≥mmᵀ. Both expressions agree at equality and first branch removes direction issue at m=0, so continuous. For k=1 sole C=1 regardless m∈[−1,1], treat separately below.

For any fixed mean m, feasible C set is convex (PSD lower bound and trace), and energy (1) depends on C via convex function tr C². Therefore the moment domain {D₄<R} or {D₄≤R} strongly deformation retracts holding m fixed by straight matrix interpolation C→C_min(m): purity no greater than convex combination of original purity and minimum, so remains below same threshold. It fixes that graph. Thus topology is exactly allowed set of means in closed unit ball satisfying
       ψ(a)=4(1−2a²+tr C_min(m)²) <R⁴   (or ≤).
Explicit for k≥2 with z=a²,
       ψ/4=1+1/k−2z                              if 0≤z≤1/k,
       ψ/4=1−2z+z²+(1−z)²/(k−1)                if 1/k≤z≤1.
Continuous at breakpoint and strictly decreasing from ψ(0)=4(1+1/k) to ψ(1)=0: first derivative −2 in z, second −2+2z−2(1−z)/(k−1)=−2k(1−z)/(k−1)<0 for z<1. For k=1, ψ=8(1−a²), same center value4(1+1/k)=8 and endpoint0, strictly decreasing.

If R>0 and strict R⁴≤ψ(0), zero mean excluded, and permitted means form radial shell (a₀,1] with a₀≥0, or for closed R⁴<ψ(0), shell [a₀,1] with a₀>0 except Dirac-only at zero where a₀=1. Each radial shell retracts to unit sphere by normalizing mean, via outward linear interpolation of radius; energy decreases along radius. When scale past center value (strict > or closed ≥), all means allowed, graph homeomorphic closed ball, contractible. The zero-dimensional sphere k=1 is handled identically: shells two intervals, type S⁰, contractible full interval in final phase.

Composing the section equivalence §3 and fixed-mean retraction with radial normalization gives actual inverse up to homotopy of canonical Dirac inclusion during low phase: for unit mean m, B rank1, σ=δ_m and C_min=mmᵀ, so section and deformations identify Diracs exactly. The composition from measure to sphere is its normalized original mean. Thus not merely abstract isomorphism of isolated homotopy types; inclusion maps across initial phase commute with Diracs and are equivalences. Final phases all contractible, and finite-completed inclusions commute with moment map and section, equivalences at every scale. This proves the theorem.

## 5. Genuine nonnegative-type scope

For k≥2, take four points ±e₁,±e₂. Pair-uniform μ on ±e₁ and ν on ±e₂ have Q₄(μ)=Q₄(ν)=8, but cross energy4, violating Q(μ)+Q(ν)≤2 cross. So fourth-power chordal sphere is not negative type, and this theorem does not follow from our earlier broad negative-type equivalence. It is a new explicit p≠2 mechanism via second moments and Lorentzian decomposition. Intrinsic p=4 Čech depends on min_{||u||=1}(uᵀ C u−2u·m), not same convex fiber minimization; its all-scale topology remains separate, no claim of equivalence to VR here.