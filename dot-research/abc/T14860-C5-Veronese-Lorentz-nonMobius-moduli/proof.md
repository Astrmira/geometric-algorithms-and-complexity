# Higher-r real Scorza Lorentz-embedding moduli: explicit non-Möbius-equivalent ordinary-ball supports

## Theorem
For every integer m≥4, consider the real rank-one symmetric-matrix projective variety
   V={ [u u^T]: u∈R^m\{0}} ⊂ RP^{N−1},   N=m(m+1)/2.
Each real Lorentz-signature quadric of signature (1,N−1) that vanishes on V gives, after choosing a rank-one point as the conformal pole, a connected analytic Euclidean chart support in dimension d=N−2, intrinsic dimension k=m−1. Every generic finite stock on this support has every selected s≤m−1 subset as a strict ordinary-ball trace, with full shared-contact loci the projective spans of dimension s−1 for the natural positive-semidefinite covectors. Thus these supports attain the sharp multi-contact profile dimension theorem of T14780 multi-order contact profile sharp dimension and Scorza bridge at r=m−1,a=1, and have vanishing AC density of higher-order r≥m traces.

There are uncountably many distinct such Lorentz quadric classes up to real projective automorphisms of V, hence uncountably many inequivalent physical Möbius embeddings. In particular a higher-order generalization of the m=3 real metric Möbius uniqueness theorem would be false even for smooth complex Scorza closure and the sharp full contact profile. We give an explicit two-form non-equivalence and exact real physical sphere controls, not merely a dimension count. This does not challenge complex algebraic projective classification.

## 1. Actual physical geometry from an arbitrary Lorentz quadric
Let Q be any real quadratic form of signature (1,N−1) on Sym_m(R) that vanishes on all rank-one uu^T. The rays represented by positive uu^T lie in the same future null sheet (their trace-one representatives form a connected compact RP^{m−1} and cannot meet the origin). Choose that orientation. There is a real linear isomorphism with the standard homogeneous Euclidean Lorentz form, and a conformal transformation of it sending the rank-one ray of E_mm to physical infinity, with its positive representative on the future sheet. This puts V in the conformal sphere S^d and gives the desired Euclidean coordinates away from that pole. The real locus minus this one point is connected and analytic; alternatively use a standard dense affine chart u_1≠0. V spans Sym_m as a real linear space (evaluate bases and e_i+e_j), so every open analytic chart has nondegenerate homogeneous lift.

Select any s≤m−1 generic labels whose vector span U is s-dimensional, with the selected pole vector e_m and every other finite label outside U. Let B be positive semidefinite symmetric with kernel exactly U, e.g. sum of rank-one matrices of any basis of U^⊥. The linear projective covector h(M)=Tr(BM) is nonnegative on all positive rank-one rays and zero exactly at projective vectors in U. On a physical finite normalized lift (1,x,||x||²), every corresponding rank-one representative is a positive multiple of a positive rank-one matrix. Moreover the quadratic ordinary leading coefficient of h there is its value at the infinity representative, a positive multiple of B_mm>0 because e_m∉U.

Hence h in the physical affine chart is a positive multiple of ordinary squared power, globally nonnegative on the support, zero precisely on the s−1 dimensional projective subspace of V associated to U (restricted to the chart). For s≥2 the radius is positive, because there are at least two distinct physical zeros. For s=1 use a small inflation if the radius is zero. Other generic finite labels have strictly positive power; increase squared radius by a sufficiently small positive amount to get exactly the chosen strict ordinary-ball trace. This proves the exact contact profile and finite trace realization independent of which Lorentz quadric Q was chosen. Genericity here is the usual open dense algebraic independence of selected vectors, selected plus pole, and no outsider in the selected span. It admits area-AC weak limits on the fixed analytic chart.

At any m linearly independent vectors u_i, the sum of their cone tangent subspaces to V fills Sym_m: reduce by an invertible congruence to the coordinate basis, where each tangent consists of its row-column pair and diagonal, and all such span the whole symmetric space. This tangent statement is unaffected by the linear Lorentz coordinate identification. The general analytic weak-limit tangent obstruction therefore gives zero normalized higher-order r-trace density for r≥m, for any area-AC limiting probability on the same support.

## 2. Many genuinely distinct Lorentz forms
The vector space I_2(V) of real quadrics vanishing on all uu^T has dimension
    M = N(N+1)/2 − binom(m+3,4) = m²(m²−1)/12.
Indeed substitution in uu^T maps the space of all quadrics on Sym_m onto all homogeneous quartics in m variables, since every degree-four monomial is a product of degree-two monomials. Its kernel is exactly the stated ideal. The standard form
    Q_0(M)=sum_{i<j}(M_ii M_jj−M_ij²)
          =((Tr M)²−Tr(M²))/2
belongs to this ideal and has Lorentz signature. The signature condition is open in I_2(V). Modulo positive scalar, its locally open projective parameter space has dimension M−1.

A real projective linear automorphism of V is induced by congruence M↦A M A^T with A∈GL_m(R), up to scalar. To see this, complexify (the real rank-one chart is Zariski dense), use that the induced algebraic automorphism of P^{m−1}_C is projective linear (Picard group Z and O(1) global sections), and that an automorphism commuting with ordinary conjugation is induced by a real projective matrix up to scalar. The congruence representation realizes the induced transformation on the quadratic Veronese embedding. Thus the real projective automorphism group has dimension m²−1.

For m≥4, M−1>m²−1. Each group orbit in the open space of Lorentz forms has smooth-parametric dimension at most m²−1, hence is measure zero in the higher-dimensional open parameter space (cover the group by countably many smooth coordinate neighborhoods). A countable union of such orbits cannot exhaust that open space. There are therefore uncountably many inequivalent Lorentz forms, indeed positive-dimensional local moduli wherever orbit dimensions are regular. If two physical embeddings constructed in §1 were related, even locally on nonempty open support patches, by an ambient Möbius transformation, its projective Lorentz representative conjugated back would map the real rank-one variety to itself (open real patches are algebraically dense) and identify the two forms up to positive scalar. Hence inequivalent Lorentz-form orbits imply genuinely inequivalent physical conformal geometry.

## 3. Explicit inequivalence already at m=4
For m≥4 take
    Q_ε(M)=sum_{i<j} w_ij (M_ii M_jj−M_ij²),
    w_12=1+ε, all other w_ij=1,  0<ε<1.
This vanishes on rank-one matrices. On the real trace-zero diagonal space Q_0=−1/2 sum_i M_ii²; the perturbation ε M_11 M_22 is bounded above by (ε/2)(M_11²+M_22²), so this restriction stays negative definite. Every off-diagonal coordinate has a strictly negative coefficient independently; the identity matrix has positive value. Hence the full form retains signature (1,N−1).

Suppose Q_ε were equivalent to Q_0 by a projective automorphism of V and a positive scalar, as above. Then there is a real positive definite symmetric B with
    Q_ε(M)=((Tr(BM))²−Tr(BMBM))/2.
Indeed substitute congruence into Q_0 to obtain B=A^T A, absorbing the positive scalar by a square root into B. Evaluate on M=p p^T+q q^T with arbitrary real p,q. The equality becomes
   sum_{i<j} w_ij (p_i q_j−p_j q_i)²
      =(p^T B p)(q^T B q)−(p^T B q)².         (1)
For distinct i,j,k, take p=e_i, q=e_j+t e_k. The left side w_ij+t²w_ik has no linear t term. Comparing the linear coefficient in (1) forces
   B_ii B_jk−B_ij B_ik=0.
If some B_jk≠0, choose i distinct from j,k. The equation implies B_ij,B_ik≠0. The analogous equation with shared index j gives B_jj B_ik=B_ij B_jk. Substitute to obtain B_ii B_jj=B_ij², contradicting positive definiteness of the i,j principal 2×2 minor. Therefore B is diagonal. Then (1) on basis pairs requires w_ij=B_ii B_jj, so for four distinct indices w_12 w_34=w_13 w_24. Our weights violate this, because 1+ε≠1. Thus Q_ε and Q_0 are explicitly inequivalent under the real projective automorphism group and give genuinely different Möbius support charts with the same sharp contact profile.

This proof distinguishes two conformal types concretely even without the general dimension-moduli argument.

## 4. Exact real physical chart for Q_ε using a rational metric
For a rational ε in the above interval, a literal Euclidean realization uses a Witt decomposition with rational tensor coordinates and a fixed positive definite Gram form (hence an exact real Euclidean isometry, not an abstract projective surrogate).

Let h=E_11 and e=E_mm. Both are null and their polar pairing for Q_ε equals 1/2. Write every matrix
   M=α h+β e+Z,
where α=2 B_Q(M,e), β=2 B_Q(M,h), Z lies in W, the polar orthogonal complement of h,e, of dimension N−2 with -Q_ε positive definite. The form is Q_ε(M)=αβ+Q_ε(Z). On rank-one M=uu^T and positive chart α>0 (α=sum_{i<m}u_i²), physical coordinate is X=Z/α∈W and its squared Euclidean tensor norm is −Q_ε(X)=β/α. Thus homogeneous chart coordinates are exactly (1,X,||X||²), with pole e at infinity. Any fixed orthonormal basis for -Q_ε on W realizes this as standard R^d. Rational W basis coordinates and Gram matrix give exact rational squared distances; standard orthonormal coordinates may involve algebraic square roots, with no metric approximation.

For an actual selected span U, positive matrix B as in §1 gives coefficient ρ=Tr(Be)>0, constant a_0=Tr(Bh), and a real linear functional on W, L(Z)=Tr(BZ). Riesz representation with the positive Gram metric gives center C by 2ρ<C,Z>=−L(Z), and radius squared R²=||C||²−a_0/ρ. The exact ordinary identity follows:
   ||X−C||²−R² = Tr(B uu^T)/(ρ α) ≥0,
zero precisely for u∈U. This verifies the actual physical ball formula even in these inequivalent metric models.

The native control.py constructs W explicitly for m=4,5, ε=0,1/2,1/3 using diagonal basis contributions and all symmetric off-diagonal coordinate matrices; it checks the Gram form positive by exact LDL, reconstructs homogeneous physical norms, computes real orthogonal normal nullspace bases for every s≤m−1 selected finite tuple, solves the exact rational Riesz center equation, and checks every Euclidean-metric power plus strict inflation. It additionally verifies the explicit weight-product obstruction. The mathematical inequivalence proof is not inferred from the finite samples.

## 5. Scope
The earlier rank-three critical real Jordan positivity theorem remains valid: m=3 is exceptional because the Lorentz quadric ideal has a single positive definite orbit. The present counterexamples concern m≥4, higher-order contact-profile sharpness, and genuine ordinary-ball supports with smooth complex projective Veronese closure. Thus a nonalgebraic higher-order Scorza conjecture should be framed at most up to real projective equivalence or allow Lorentz-quadric moduli, not demand unique conformal metric. No conclusion on the original H(16,3) is claimed.