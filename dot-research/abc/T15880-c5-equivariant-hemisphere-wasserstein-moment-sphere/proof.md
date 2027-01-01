# Equivariant representation-sphere theorem at the closed hemispherical Wasserstein threshold

Status: full analytic theorem, independently stronger than the earlier nonequivariant sphere packet T15840 (closed hemispherical Wasserstein sphere). Independently audited before archival. All measures here are ordinary sphere-supported probabilities with actual closed hemisphere witnesses; no unrestricted finite H(16,3) claim.

## The theorem

Let V=R^k, k>=2, with orthogonal group G=O(k). Let X be the completed closed hemispherical Wasserstein Čech thickening of S(V) at angular radius π/2, and X_fin its finitely supported subspace. Let Sym_0(V) denote the real self-adjoint traceless endomorphisms, with conjugation action. Define moments m(μ)=∫p dμ, C(μ)=∫pp^T dμ. Then the **specific canonical map**
   Φ(μ) = (m(μ), C(μ)−I/k) / sqrt(||m(μ)||²+||C(μ)−I/k||_F²)
is an O(k)-equivariant homotopy equivalence from X to the unit representation sphere S(V⊕Sym_0(V)). Its underlying sphere dimension is k+k(k+1)/2−2.

For X_fin, the same map is a G0-equivariant homotopy equivalence for EVERY FINITE subgroup G0≤O(k) (individually, with a G0-equivariant inverse/homotopies; not asserted to be O(k)-equivariant on finite support). In particular the antipodal action μ↦(−id)_*μ corresponds to acting by −1 on V and +1 on Sym_0(V).

For any closed subgroup H≤O(k) the fixed set of the completed X has the precise homotopy type
   X^H ≃ S(V^H ⊕ Sym_0(V)^H),
where the unit sphere of the zero vector space is empty, and that of a one-dimensional space is S^0. The equivariant equivalence actually holds for all subgroups simultaneously. For k=1 the spaces are just S^0 and the canonical moment statement holds directly.

**Finite-support fixed-set distinction.** For an infinite closed subgroup H with identity component H^0 and W=V^{H^0}, X_fin^H is empty if W=0 and contractible if W≠0. Indeed H^0 is nontrivial (a compact Lie group has finitely many components), so W is proper by the faithful O(k) action. Any finite orbit is fixed by connected H^0 and conversely every vector in W has finite H-orbit. A finitely supported invariant probability must live on S(W); conversely every finitely supported H-invariant probability there is allowed because W is proper and therefore contained in some hemisphere. If W≠0 it contains a finite orbit admitting an invariant uniform probability; the space is closed under finite convex mixtures, so it contracts to that probability. For example k=4 and H=SO(2)×SO(2) acting in two orthogonal planes, W=0, completed fixed set S^0, finite-support fixed set empty. Thus the finite-support version cannot in general have a full compact-group equivariant homotopy equivalence to the representation sphere, despite its nonequivariant equivalence and equivalence for every finite subgroup.

## 1. The earlier compact incidence maps are equivariant

Use the notation and actual geometry of the earlier hemisphere theorem: B={C PSD, tr C=1}, E={!closed hemisphere witness u of μ!}, E' the quotient that collapses all witnesses of μ when C(μ) singular, encoded concretely as (μ, det(C)u). The maps
 p:E'→X,             q:E'→Q=(S(V)×B)/collapse S(V) fibers over ∂B
are both O(k)-equivariant with the natural measure action, vector action, and conjugation action on covariance. Q is O(k)-equivariantly homeomorphic to S(V)*S(Sym_0(V)), hence to S(V⊕Sym_0(V)), because radial parametrization of B about I/k in traceless coordinates is equivariant (the radial boundary radius is invariant under orthogonal conjugation).

For each closed subgroup H≤G we now check that
 p^H:(E')^H→X^H,         q^H:(E')^H→Q^H
are onto, with contractible locally contractible fibers, all spaces compact metrizable LC. This gives ordinary Smale weak equivalences on all fixed spaces simultaneously, after which an equivariant CW model will give actual equivariant equivalences.

### Fixed fibers over p

If μ invariant with singular C, the fiber is the single collapsed point. If C positive definite then m fixed by H, and for every hemisphere witness u the moment m·u>0: the continuous nonnegative function on the support is not identically zero by full rank. The cone of witnesses is H-invariant because μ and its support are invariant. Given any witness u, Haar-average gu over H. The result is H-fixed, belongs to the same nonnegative cone, and is nonzero because its dot product with the H-fixed m equals the strictly positive m·u. Normalize to obtain a fixed unit witness. Thus the fixed fiber over μ full-rank is its entire nonempty convex spherical witness set intersected with V^H, with no antipodes. The affine chart m·v=1 identifies it with a compact convex set, hence contractible and locally contractible, including degenerate cases.

### Fixed fibers over q

A fixed point of Q over an interior C is specified by H-fixed u and conjugation-invariant C; over a singular C it is specified just by that invariant C. In the first case, choose a whole-sphere probability with this C supported in H_u by the spectral-axis sign construction from the earlier proof. Haar-average its H-translates. H fixes u so the entire output remains supported in H_u, and C is H-invariant so the averaged moment stays C. Thus the set of H-invariant measures in the fiber is nonempty and is a compact convex set of measures. In the boundary case use any spectral-axis realization and Haar-average; all measures with the resulting singular covariance are supported in its proper range and automatically belong to X. The collapsed fiber is again nonempty compact convex. These give contractible and locally contractible fibers for q^H. Convexity gives local contractibility since small Wasserstein balls are convex by mixing couplings.

### Local contractibility of fixed spaces

The previous full local homotopies for X and E' restrict to fixed spaces, as follows.
- At singular invariant μ0, its support span W is H-invariant and orthogonal projection P_W commutes with H. The weighted directional linear push T_{(1−t)I+tP_W} commutes with the H-action, including the determinant-coordinate collapse at t=1. It fixes μ0; the following mixture to μ0 in W remains invariant, and stays in arbitrary small neighborhoods by continuity.
- At full-rank invariant μ0 with no recorded witness, the earlier small uniform shift p↦(p+s v)/||p+s v|| with v=m0/||m0|| is along an H-fixed vector. It therefore commutes with H, as does mixing to the shifted invariant μ0 and unshifting. The proof of actual common hemisphere preservation and arbitrary-small contraction from the earlier packet applies verbatim.
- At a full-rank fixed point (u0,μ0) in E', nearby fixed witnesses u lie in the fixed vector subspace V^H. The short continuous rotation carrying u to u0 within V^H can be taken identity on its orthogonal complement, and hence commutes with H; if V^H is one-dimensional, sufficiently nearby u already equals u0. Rotate measures and witnesses together, then mix to μ0 in the fixed hemisphere H_{u0}. This is a local contraction within fixed space.
- Q^H is the unit sphere of a fixed representation subspace, hence compact and locally contractible including empty/S^0 cases.

The fixed spaces are compact, locally path connected, and all displayed target fibers connected nonempty. Such a compact proper surjection gives a bijection on connected components: compact locally path connected spaces have finitely many open/closed path components, their compact images are disjoint (otherwise a connected fiber would meet two), and cover. Thus Smale's theorem applies componentwise, including the case of two points or empty targets (surjectivity handles empty equivalently). We obtain fixed-point weak homotopy equivalences for every H, with no equivariant CW assumption yet.

## 2. A continuous equivariant moment-only replacement

We resolve the infinite-dimensional equivariant CW issue constructively. For a general probability μ and a unit vector a define
   b_μ(a) = m(μ)+C(μ)a = ∫ (1+a·p)p dμ(p).
Every coefficient 1+a·p is nonnegative. Hence b_μ(a), when nonzero, has direction in every actual closed hemisphere containing supp μ. It also lies in the original linear support span. Let σ be the orthogonally invariant unit probability on S(V), and define the replacement
   A(m,C) = 1/Z ∫ ||m+Ca||² δ_{(m+Ca)/||m+Ca||} dσ(a),
   Z=||m||² + tr(C²)/k >0.
Terms with zero vector contribute zero. The equality for Z follows from ∫a=0 and ∫aa^T=I/k. Positivity is uniform at least 1/k² because C PSD trace1 implies tr(C²)≥1/k.

This defines an actual probability measure continuously in (m,C): against a bounded continuous test g the numerator integrates ||b||²g(b/||b||), continuous even at b=0 by zero extension, jointly uniformly on compact domains. It is O(k)-equivariant by change of variables a↦ga and σ invariance. For any realized moments it preserves all original actual witnesses and the support span; limits of directions lie in the same closed hemispheres/linear subspace. Thus (1−t)μ+t A(m(μ),C(μ)) is an equivariant homotopy in X. This homotopy preserves the singular covariance locus: both inputs lie in the same proper linear support span when initially singular. For initially nonsingular μ and t<1, the mixture remains nonsingular because its PSD moments include the positive definite (1−t)C.

Let M_X be the image of X under (m,C). It is a finite-dimensional compact semialgebraic subset of the vector-plus-symmetric-matrix representation. To see this, for a fixed witnessing u the allowed moment vectors are the convex hull of {(p,pp^T):p∈H_u}; by finite-dimensional Carathéodory every moment vector in this compact hull is realized by at most k+D+1 atoms (a loose bound suffices), and the finite weights, unit points, witness u and polynomial inequalities describe a semialgebraic parameter set. Tarski–Seidenberg projection gives the image. Conversely every such finite parameter is an allowed measure. It is compact by continuity and compactness. The projection X→M_X has the equivariant homotopy inverse A: composition on X homotopic to identity by the mixture above; composition on M_X homotopic by the linear interpolation of moments between (m,C) and moment(A(m,C)), since choosing any realizing original μ verifies this interpolation stays realizable. All maps are equivariant.

Similarly let M_E' be the image of E' in finite-dimensional coordinates (m,C,w=det(C)u). It is compact semialgebraic by the same finite moment realization with each prescribed original witness u, and the polynomial determinant encoding. In particular when det C=0, all u are collapsed. Its natural projection from E' has an equivariant homotopy inverse which uses replacement A(m,C) with the original u recovered as w/det C when det C>0; when det C=0 the replacement remains singular so no witness choice is needed. Use the same mixture homotopies keeping the original u fixed whenever its encoded coordinate nonzero. At a rank-drop endpoint or input singularity the new determinant times u tends to zero, so the homotopy and inverse remain continuous in encoded coordinates. More formally all maps descend from the compact finite-dimensional parameter/witness quotient or from the compact E product; both the μ and covariance terms vary continuously, and collapsing all singular witnesses removes all dependence there. Thus E' and M_E' are equivariantly homotopy equivalent; this was not merely finite-dimensional nonequivariant domination.

## 3. Full compact-group equivariant Whitehead argument

M_X, M_E' and Q (the last also modeled by (C,det(C)u)) are compact semialgebraic G-sets with polynomial G-action, G=O(k) a compact semialgebraic group. The primary equivariant semialgebraic CW theorem applies: Dae Heui Park and Dong Youp Suh, *The equivariant Whitehead groups of semialgebraic G-sets*, Proposition 2.2 and Proposition 2.3/Definition 2.4, https://ir.library.osaka-u.ac.jp/repo/ouka/all/10566/1530ojm.pdf (printed pp.291–295), supplies finite open equivariant CW structure and compact complete G-CW model by equivariant deformation retraction; compact sets are within that theorem's complete type. We use only existence of the equivariant CW homotopy type, not a triangulation by simplices with every group element acting simplicially.

Therefore X, E', Q have G-CW homotopy type using §2. By §1 the maps p and q induce weak equivalences on all closed-subgroup fixed spaces. The equivariant Whitehead theorem for G-CW complexes (and by transport for spaces of G-CW type) then gives actual G-homotopy equivalences p and q. For primary statement see J. P. May, *Equivariant homotopy and cohomology theory*, https://www.math.uchicago.edu/~may/PAPERS/44.pdf printed p.210: the weak equivalences are fixed-point-wise, and weak equivalence of G-CW complexes is G-homotopy equivalence. This establishes the completed O(k)-equivariant homotopy equivalence to Q.

## 4. The specific normalized moment map is the equivalence

For μ∈X the vector (m,C−I/k) cannot vanish: if C nonsingular, every witness u has m·u>0; if C singular, C−I/k≠0. Hence Φ is defined and continuous equivariantly.

On E' interpolate its composition with p to the following q-dependent map before normalization:
  ((1−t)m+t det(C)u , C−I/k),   0≤t≤1.
Here det(C)u is the recorded witness vector, zero at all collapsed fibers. If C−I/k=0, C positive definite, and the first vector has strictly positive u dot product because m·u>0 and det C>0; otherwise the second vector alone is nonzero. Thus this is a well-defined continuous equivariant homotopy after normalizing.

At t=1 the resulting map from Q
  [u,C] ↦ normalize(det(C)u, C−I/k)
is an equivariant homeomorphism to the representation sphere. To verify bijectivity, along each ray C=I/k+sA with nonzero traceless symmetric A and s∈[0,s_max] up to its first singular point, det C is strictly decreasing for s>0 before that boundary. Indeed with eigenvalues a_i of A, logdet derivative Σ a_i/(1/k+s a_i)<0 by strict convexity of reciprocals of the positive distinct denominators with average 1/k (rewrite as (k−(1/k)Σ1/(1/k+s a_i))/s). Its maximum at s=0 is positive and it reaches 0 at s_max. Hence s||A||/det(C) increases continuously and strictly from 0 to infinity. The target norm ratio and the traceless direction identify a unique radial point; whenever the standard-vector component is nonzero its normalized direction gives u. At the central ray s=0 the traceless direction disappears; at the singular boundary the u direction disappears, exactly the defining quotient. Compact-to-Hausdorff continuous bijection proves homeomorphism. It is equivariant because determinant invariant and all coordinates transform orthogonally.

It follows that Φ∘p is equivariantly homotopic to a homeomorphism composed with q; p and q are equivariant homotopy equivalences, so Φ itself is an O(k)-equivariant homotopy equivalence. This identifies a specific simple geometric map, not just an abstract existence result.

## 5. Finite support and finite subgroups

For any specified finite subgroup G0≤O(k), take the finite indexed list consisting of g(±e_i) for every g∈G0, i=1,...,k, equally weighted including repetitions. This is a G0-invariant probability on unit directions with exact first moment0 and second moment I/k. Replace σ in §2 by this finite probability, so A(m,C) has finitely many atoms, is still continuous, G0-equivariant, and obeys exactly the same support and span preservation and total weight formula. Because every feasible moment/witness in the completed moment domains is realized by finite measures (Carathéodory), the moment spaces M_X,M_E' used for finite-support X_fin are identical to the completed ones. In particular the moment map on finite-support space is a genuine G0-homotopy equivalence to M_X using this finite A and mixture homotopies. It agrees with the completed moment map on inclusion, so inclusion X_fin→X is a G0-equivariant homotopy equivalence to X, and the displayed Φ on X_fin is a G0-equivariant homotopy equivalence. This proof works for each finite group without falsely averaging finite atoms over an infinite compact group.

The result separates exact closed endpoint from strict/open small-radius thickenings, and completed versus finite-support fixed spaces. No claim about arbitrary non-critical radii or a full sphere Čech filtration beyond π/2. The standard action on the representation sphere also makes its invariant/fixed topology immediately computable from the linear representation, including the antipodal fixed sphere S^{k(k+1)/2−2}.