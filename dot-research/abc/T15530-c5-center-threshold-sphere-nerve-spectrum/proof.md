# Finite closed-cover sphere correction at the sharp center-dependent reach threshold

Status: proof complete, independent audit pending. This is for ordinary closed Euclidean ball sections, not C5 unrestricted H(16,3). It extends the earlier private-center nerve theorem to the larger center-dependent radius threshold, where several distinct balls can share a bad hull point.

## Statements

Let A⊂R^D have reach>=tau>0 and let B_i=B(c_i,R_i), i in finite I, satisfy
 R_i<=sqrt(tau^2+(tau−dist(c_i,A))^2).
Write K_i=A∩B_i, discard empty K_i, K_J=∩_{i∈J} K_i, U=∪K_i, and N for the ordinary nerve (of actual sections). If U is empty, use the empty-complex convention and omit all corrections.

1. Every finite union of nonempty K_J is compact and locally contractible, hence a Euclidean neighborhood retract and a metric ANR. For the closed cover of U, the blowup
   Y=∪_{J∈N, J≠∅} K_J × Δ^J ⊂ U × |N|
   projects to U by a homotopy equivalence. If all nonempty intersections are absolute retracts, the projection of Y to |N| is also a homotopy equivalence.
2. There is a finite homological spectral sequence
   E^1_{p,q}=⊕_{J∈N, |J|=p+1} H_q(K_J;Z)  => H_{p+q}(U;Z)
   with d^1 the alternating inclusion maps on faces. Every nonempty K_J is an absolute retract or a full great sphere of radius tau, by the preceding independently frozen sharp closed threshold theorem. Consequently H_*(U;Z) is finitely generated in every degree and vanishes above a finite degree. The exact Euler correction is
   chi(U)=chi(N)+Σ_{J: K_J full great S^{s_J}} (-1)^{|J|+1+s_J}.
   This is not an assertion of independent absolute sphere contributions or a wedge.
3. For each actual geometric exceptional sphere S that occurs among the K_J, let I(S)={i:S⊂K_i}, and let D_S be the downwards-closed subcomplex of the full simplex on I(S) consisting of nonempty subsets J with K_J strictly larger than S, with the empty face included by convention. For q>0 the entire q-th row of E^1 with its d^1 decomposes into relative simplicial chain complexes
   (E^1_{*,q},d^1) ≅ ⊕_{S:dim(S)=q} C_*(Δ^{I(S)},D_S;Z),
   after choosing one orientation per sphere. Thus E^2_{p,q}≅⊕ H_p(Δ^{I(S)},D_S;Z), q>0. For q=0 there is an exact sequence of row chain complexes
   0 → ⊕_{S:dim(S)=0} C_*(Δ^{I(S)},D_S;Z)
     → E^1_{*,0} → C_*(N;Z) → 0.
   This sequence need not split on chains.
4. The subcomplex D_S admits an exact conic description at the center z of S. Let W=span(S−z), and let M be the closed convex contact cone for A at z, so A∩∂B(z,tau)=z+tau(M∩unit sphere). Every i∈I(S) has R_i^2=tau^2+e_i^2 with e_i=tau−dist(c_i,A)=|z−c_i|. If e_i>0 put u_i=(z−c_i)/e_i; then u_i⊥W and −u_i∈M. Put M'=M∩W^perp, and define on its unit spherical section
   H_i={v∈M' : |v|=1, <u_i,v><=0} if e_i>0,
   H_i={v∈M' : |v|=1} if e_i=0.
   Then D_S is exactly the nerve of this finite closed hemispherical cover family (not necessarily a cover of the entire section, though it is so if some e_i=0 or the nonzero u_i positively span a linear subspace). This is a description of the actual geometric correction, not a formal combinatorial substitution.

## Local topology and latching cofibrations

Use the weighted projection and topology theorem
T15510 (sharp center-dependent closed threshold).
In particular for z in the convex hull of any nonempty K_J, if dist(z,A)<tau then ambient nearest projection pi_A(z) belongs to K_J.

Take an arbitrary finite union X of nonempty pieces K_J. At any x∈X, because all pieces are compact and there are finitely many, choose rho>0 smaller than tau and the distances from x to all pieces not containing x (ignore an empty list). Every y∈X∩open B(x,rho) belongs to a piece that also contains x. For t∈[0,1] put z_t=(1−t)y+tx. Its distance to A is less than tau, and pi_A(z_t) remains in that same piece. It also remains in open B(x,rho): apply the weighted theorem after adding the single ordinary closed ball B(x,|y−x|), whose radius is less than tau and containing both endpoints. Thus
  (y,t) ↦ pi_A((1−t)y+tx)
gives a continuous contraction of X∩open B(x,rho) onto x inside this neighborhood. The same argument works for arbitrarily small rho, so X is locally contractible. It is compact and finite dimensional as a closed subset of R^D. By the classical Borsuk finite-dimensional locally contractible compactum theorem, X is a metric ANR and in particular has a neighborhood retraction in R^D. This is the precise hypothesis used below; local contractibility alone without finite dimension is not asserted sufficient.

For every nonempty T∈N the cover's latching space
  L(T)=∪_{J strictly containing T} K_J ⊂ K_T
is a finite union of pieces, hence compact ANR when nonempty. Let r:O→L(T) be a neighborhood retraction from an open subset of R^D. Compactness and continuity imply that for sufficiently small eps>0 all z∈K_T at distance <2eps from L(T) lie in O and satisfy |z−r(z)|<tau/2. Choose continuous cutoff eta(d) equal to 1 for d<=eps and to 0 for d>=2eps. Define
  H(z,t)=pi_A((1−t eta(d))z+t eta(d) r(z)),    d=dist(z,L(T)),
for d<2eps, and H(z,t)=z otherwise.
Both endpoints z,r(z) are in K_T; the short segment has distance<tau to A, so H takes values in K_T. It is continuous on the cutoff boundary, as the interpolation coefficient tends to zero and the displacement is uniformly bounded there. H fixes every point of L(T). With u(z)=min(1,d/eps), this is an NDR pair: u^-1(0)=L(T), and H(z,1)∈L(T) whenever u(z)<1. The case of empty latching space is trivial. Thus (K_T,L(T)) has the homotopy extension property.

The finite compact cover is closed, locally finite and locally finite dimensional, and U is compactly generated. The closed-cover projection theorem applies exactly: Bauer–Kerber–Roll–Rolle, "A Unified View on the Functorial Nerve Theorem and its Variations", full text https://arxiv.org/pdf/2203.03571, Definition 5.6 and Theorem 5.9(1b), pp.31–32. It gives Y→U a homotopy equivalence. If all intersections are contractible, Theorem 5.9(2a) also gives Y→|N| a homotopy equivalence. No unqualified finite closed-cover nerve theorem is used.

For historical reference to Borsuk's compact finite-dimensional ANR implication and HEP, see J.H.C. Whitehead, "Note on a theorem due to Borsuk", Bull. Amer. Math. Soc. 54 (1948), opening page, https://www.ams.org/bull/1948-54-12/S0002-9904-1948-09138-8/S0002-9904-1948-09138-8.pdf. The explicit NDR proof here avoids needing the general closed-ANR inclusion theorem.

## Spectral sequence and Euler formula

Filter Y by F_p=its part above the p-skeleton of N, with F_-1 empty. F_p is constructed from F_{p−1} by attaching the finitely many products K_J×Δ^p, |J|=p+1, along their full K_J×∂Δ^p by the natural face inclusions. This is a compact Hausdorff pushout. The pair (K_J×Δ^p,K_J×∂Δ^p) is NDR for every K_J (use the disk boundary collar); pushout therefore gives a cofibration of F_{p−1} into F_p. Equivalently the relative quotients, for p>=1, form the finite wedge of K_{J,+}∧S^p. Their relative homology is the direct sum of H_q(K_J;Z) shifted by p. For p=0, F_0 is the disjoint union of K_i and gives the same result directly. The standard spectral sequence of this finite filtration therefore has the claimed E^1 page. The boundary of each oriented Δ^p is the alternating signed sum of faces; the attached map on a face is the inclusion K_J⊂K_{J\{i}}, giving the claimed d^1. It converges to H_*(Y)=H_*(U) by the projection equivalence.

Each H_q(K_J) is that of a point or sphere, hence finite free and zero above dimension D−1 (for point H0 is allowed). The finite number of J and the finite filtration ensure finite generation and eventual vanishing for the abutment. Taking alternating ranks on E^1 by total degree p+q gives chi(U)=Σ_J (-1)^{|J|−1} chi(K_J). Each nonempty K_J contributes 1, and each exceptional S^s contributes the additional term (-1)^s, including S^0 whose Euler characteristic is 2. This proves the exact Euler identity.

## Relative sphere row decomposition

Suppose K_J and a face K_I (I⊂J) are both full great spheres of radius tau in A. Then K_J⊂K_I. Their centers must agree: for any antipodal pair of the smaller sphere, its midpoint is its center, and the pair has distance 2tau. On the larger sphere equality in the triangle inequality forces them to be an antipodal pair there too, with the same midpoint. Thus the smaller affine span is contained in the larger and the sphere dimensions are nondecreasing under inclusion. Two such nested spheres of equal dimension are identical as geometric sets.

For q>0 the only nonzero H_q(K_J) is from an actual full S^q. A face inclusion maps this generator nontrivially only to an identical sphere of the same dimension, where it is the identity if oriented once per actual sphere. The subsets J with K_J=S are precisely the faces of Δ^{I(S)} not in D_S, since every J⊂I(S) contains S. D_S is downward-closed by monotonicity of intersections. Thus for each S^q the row differential is exactly the relative simplicial boundary, including the case of empty D_S (no nonempty faces). This proves 3 for q>0.

For q=0, augment each H_0(K_J) to Z by summing component coefficients. This is surjective for every nonempty K_J and natural for inclusions, so defines a surjective chain map from the bottom row to C_*(N). Its kernel consists exactly of reduced H_0 for two-point spheres. Their nonzero face maps require an identical two-point sphere by the same nesting observation. Orient the difference of the two point classes once per sphere; this gives the stated relative-kernel chain complexes. The bottom extension need not split because a singleton may map into different components of different two-point intersections.

Higher differentials are not discarded. In particular the E^2 description is not a claim that homology is a direct sum of nerve homology and these groups.

## Exact geometric description of D_S

Fix an actual exceptional S among the K_J, center z and radius tau. By the sharp closed threshold classification, dist(z,A)=tau. Let M be the closed convex contact cone at z, and W the linear span of S−z. Thus W⊂M and W lies in the lineality of M, so M=W+(M∩W^perp) by orthogonal projection.

For any i∈I(S), z∈conv(S)⊂conv(K_i) and dist(z,A)=tau. The exact equality conditions in the weighted theorem force R_i^2=tau^2+e_i^2 and |z−c_i|=e_i=tau−dist(c_i,A). If e_i>0, the actual nearest point to c_i in A is z−tau u_i, where u_i=(z−c_i)/e_i, as in the equality proof. Thus −u_i∈M. Since the whole S is contained in B_i, for all antipodal v∈W with |v|=1 we have <u_i,v><=0 and <u_i,−v><=0, hence u_i⊥W. The case e_i=0 gives c_i=z, R_i=tau and no hemisphere constraint.

For nonempty J⊂I(S), the contact-sphere part K_J∩∂B(z,tau) is exactly the radius-tau spherical section of
  P_J=M∩⋂_{i∈J:e_i>0} {v:<u_i,v><=0}.
This cone contains W and splits as W plus its intersection with W^perp. If P_J strictly contains W then the actual K_J is strictly larger than S. Conversely suppose P_J=W. If some e_i=0 then K_J is contained in the contact sphere immediately, so K_J=S. Otherwise let C_J be the convex closed cone generated by its u_i. If C_J is not linear, the pointed-part argument from the preceding sharp threshold theorem provides w in C_J with <w,u_i>>=0 all, >0 some. Because −C_J⊂M, the unit direction −w/|w| produces a contact in P_J strictly inside one ball, impossible for a direction in W. Thus C_J is a linear subspace. For any q∈K_J, b=|q−z|^2−tau^2>=0 and 2e_i<u_i,q−z><=−b. The functional q−z is nonpositive on C_J, so vanishes there; b=0 follows. Hence K_J is contained in the contact sphere and equals S. Therefore
  K_J strictly contains S iff P_J strictly contains W
                          iff P_J∩W^perp has a nonzero vector.
The latter is exactly nonempty intersection of the H_i defined in the statement. This proves the claimed geometric nerve model for D_S. If M'=0 the family has no nonempty traces and D_S has only the empty face, as required. If an e_i=0, H_i is the full section so the family covers it. If all e_i>0 and their cone is linear, for every direction v at least one inner product is nonpositive (otherwise a nonzero positive value on all generators contradicts linearity); thus it also covers the section. We do not apply a naive nerve theorem to this possibly noncontractible hemispherical family.

This supplies an exact sphere-resolved correction to ordinary nerve homology at the known larger sharp radius threshold, with explicit lower-dimensional conic combinatorics, but no universal closure of H(16,3).
