# Projective-line pencil exactness forces double-operator common cycles to be product boundaries

C3/Graph/B4, 2026-12-28. Pure algebraic theorem extending the preceding squarefree multiplication homology and disjoint high-rank guard theorem to genuinely OVERLAPPING anchors. The proof is an elementary two-chart projective-line (Čech) argument using polynomial Smith saturation and a Laurent coefficient extraction. Graph independently checked the conceptual proof; a separate joint multi-operator induction will build on it. No raw data or generic favorable pencil assumption. Fixed abstract finite controls and a base-field-only rank-method boundary are included.

## 1. Abstract double-operator theorem and constant rank

Let k be an algebraically closed field of characteristic two. Let M be a graded k-vector space, bounded below, with finite-dimensional homogeneous pieces M_t (zero below its lower bound). Two linear homogeneous degree-m operators A,B (m≥1) satisfy

    A²=B²=0,     AB=BA.

For every nonzero projective scalar pair (λ,μ), let D_(λ,μ)=λA+μB, again square-zero. Suppose its multiplication-type complex is exact in EVERY grade u≤s:

    ker(D_(λ,μ):M_u→M_(u+m))
       = im(D_(λ,μ):M_(u−m)→M_u).                  (E)

Then for every t≤s,

    ker(A:M_t→M_(t+m)) ∩ ker(B:M_t→M_(t+m))
        = AB M_(t−2m).                             (1)

The reverse inclusion is immediate from the commuting square-zero operators. We prove the forward inclusion rigorously below.

First note that exactness at all lower grades, not merely one grade, ensures actual constant ranks on the projective parameter line. For any fixed direction let r_u denote rank of the map D:M_u→M_(u+m). By (E),

    r_u + r_(u−m) = dim M_u    for all u≤s.

Since M is bounded below, begin with zero ranks there and induct upward along each degree residue class modulo m. These ranks are determined solely by the stated dimensions and hence independent of the projective direction. In particular the ranks of every operator pencil map needed through grade s are constant, including the direction at infinity. This step is essential for the polynomial-module saturation below.

## 2. Polynomial solvability, Laurent overlap, and coefficient extraction

Use two affine charts of the projective parameter line with coordinates z and ζ. In the first chart write D(z)=A+zB. A pencil map between two fixed homogeneous pieces is a matrix over k[z]. Its generic rank equals its constant rank at every finite z: a larger minor nonzero as a polynomial would be nonzero at some z, since k is infinite, and some minor at the measured rank is nonzero polynomial. Smith normal form over the PID k[z] has exactly this many nonzero invariant factors. They must all be units: any nonconstant factor has a root in the algebraically closed field, and the unimodular left/right transforms remain invertible on evaluation there, so such a factor would decrease rank at that point. Hence the image over k[z] is a saturated direct summand of the target free module. Concretely any polynomial vector lying in its image over k(z) already has a polynomial preimage, by transforming the Smith form to the diagonal of ones and zeros. The same saturation holds over k[z,z^(-1)] by localization. These statements apply to every needed map D_u with u≤s by §1. They also apply on the reciprocal chart with D_infty(ζ)=B+ζA.

Let w∈M_t, t≤s, be a common cycle Aw=Bw=0. It is in ker D(z) in grade t. Exactness at t implies generic exactness as well: over k(z) image is in kernel since D²=0, and the constant rank recurrence gives their equal dimensions. Thus w lies in the image of D(z) acting from grade t−m. By the saturation just proved, choose a **polynomial** h(z)∈M_(t−m)[z] satisfying

    D(z) h(z)=w.

Similarly on the reciprocal chart choose a polynomial tilde h(ζ)∈M_(t−m)[ζ] satisfying D_infty(ζ) tilde h(ζ)=w. Since D(z)=z D_infty(1/z),

    H(z)=h(z)+z^(−1) tilde h(1/z)

is a Laurent polynomial vector lying in the kernel of D(z) at grade t−m (the two images w cancel in characteristic two). By exactness at that grade and the saturated Laurent image from grade t−2m, it has a Laurent polynomial lift u(z)∈M_(t−2m)[z,z^(-1)] with

    D(z) u(z)=H(z).

In detail, generic exactness places H in that image over k(z); the relevant map D_(t−2m) has unit Smith invariants over k[z], so its image after localization is saturated and the lift exists over Laurent polynomials, not an unspecified rational function. If any needed grade is below M, its piece is zero and the same argument gives a zero lift or forces w=0.

Split the finite Laurent expansion uniquely as

    u(z) = u_+(z) + z^(−1) u_(−1) + u_−(z),

where u_+ has only nonnegative powers, u_− only powers at most −2, and u_(−1)∈M_(t−2m) is the coefficient at exponent −1. Compare the NONNEGATIVE power parts of D(z)u(z)=H(z). On the right H, only h(z) contributes such powers. On the left, D u_+ is purely nonnegative, D u_− has powers at most −1, and

    D(z)(z^(−1)u_(−1)) = z^(−1) A u_(−1) + B u_(−1).

Therefore the exact coefficient identity is

    h(z)=D(z)u_+(z)+B u_(−1).

Multiply by D(z). Its square is zero because A²=B²=0, AB=BA and char two. Also D(z)B=AB+zB²=AB. Thus

    w = D(z)h(z) = AB u_(−1).

This proves (1). The argument is the elementary Laurent-coefficient form of a projective-line Čech lift; no generic rank assumption or unverified sheaf exactness is used. Exactness at every projective direction, bounded-below grading, and all grades through the requested t are actual hypotheses. In particular checking only a few scalar combinations over a small base field need not justify polynomial Smith saturation over the algebraic closure.

## 3. Application to overlapping quadratic Boolean anchors

Use the preceding squarefree graded algebra E over GF(2) and Boolean function ring B_bool; we retain distinct notation B for the abstract operator only in §§1–2. Let f_1,f_2 be quadratic Boolean functions on d independent template bits, with homogeneous degree-two top forms q_1,q_2∈E_2. They may depend on completely overlapping sets of variables. Extend E by scalars to k=algebraic closure of GF(2), and let A,B act by multiplication by q_1,q_2, respectively. These operators commute, have degree m=2, and square to zero in the graded ring. Suppose the **entire projective pencil** satisfies

    every nonzero λ,μ in k up to common scalar:
    polar rank of λq_1+μq_2 is at least 2(s+1).      (P)

This is a concrete uniform rank hypothesis on alternating matrices over the algebraic closure, not merely the three GF(2)-scalar checks. In a field of characteristic two any alternating form has even rank, and symplectic elimination with invertible scalings makes its top quadratic a sum of independent full pairs. The preceding monomial toggle-homotopy proof of E multiplication homology extends unchanged to k (sign cancellation and degree arguments use only characteristic two and linear algebra). A top form of polar half-rank r has zero multiplication homology in every grade u<r. Therefore (P) implies (E) for each projective pencil operator through all grades u≤s.

Applying (1) at every such grade gives the complete common graded kernel identity over k:

    ker(q_1·:E_t→E_(t+2)) ∩ ker(q_2·:E_t→E_(t+2))
       = q_1 q_2 E_(t−4)      for t≤s.

Here the spaces temporarily extend scalars. The same identity holds on the original GF(2) grade: membership of a GF(2) vector in the image of a GF(2) matrix after field extension implies membership over GF(2), by Gaussian rank consistency and back-substitution. Thus the product boundary for a base-field common cycle can be chosen with base-field coefficients.

Now consider any Boolean function g of degree≤s annihilating both f_1 and f_2 pointwise. If nonzero, its top form G of degree t≤s is a common graded cycle, because the highest-degree products fg=0 imply q_i G=0 by the associated-grade rule. Hence G=q_1 q_2 H for a GF(2) homogeneous H of degree t−4 (impossible if t<4 and G nonzero). Lift H to its Boolean squarefree polynomial h. The Boolean function

    g + (1+f_1)(1+f_2)h

still annihilates both anchors, because f_i(1+f_i)=0 pointwise, and its top degree cancels. Induct downward exactly as in the one-anchor theorem. The resulting exact overlapping-anchor identity is

    {g∈P_s : f_1 g=f_2 g=0}
        = (1+f_1)(1+f_2) P_(s−4).                  (2)

The right-to-left inclusion uses only pointwise Boolean products and the degree bound. Thus two overlapping high-rank quadratic anchors with the uniform algebraic-closure pencil condition give a full degree-four cumulative drop, no disjoint variable blocks required. For s<4 the only common annihilator is zero; for s=4 it is at most the one-dimensional span of the product of the two complements (the product may be zero if their supports cover the entire cube). In the actual exact response setting, this applies whenever a material's response of degree≤s is forced zero on the support of each such fixed quadratic anchor by its actual positive exact-one rows. It is a necessary structural restriction on that material's response coefficients, not a rule that arbitrary other rows or anchors satisfy it.

### A weaker small-degree separate result requiring only three base-field polar ranks

For the specific case s≤3 there is also a useful direct argument that does NOT require the uniform algebraic-closure pencil condition. Suppose the polar ranks of f_1 and f_2 are each at least eight (half-rank>3), and the polar rank of f_1+f_2 is at least four. Then their common degree≤3 Boolean annihilator is zero.

By the single-anchor homological theorem, any such g has the forms (1+f_1)L=(1+f_2)M with affine multipliers L,M. If g is nonzero, total degree at least two follows from the top-degree exactness. If both multipliers are constants, they must be one, forcing q_1=q_2, contrary to the nonzero polar combo. If one has a nonzero linear top and the other does not, the degree-three top of the first product is nonzero: for a high-rank q_i, multiplication by a nonzero linear form cannot be zero (otherwise in coordinates with that form first, all q terms would contain it, giving rank at most two). This would mismatch the other product's degree≤2. Hence in the remaining case both have nonzero linear top forms ℓ,m and

    q_1 ℓ = q_2 m

as degree-three forms in E. If ℓ=m, all monomials of q_1+q_2 must contain that linear form in coordinates where it is the first variable, since multiplying by it gives zero and disjoint monomial coefficients are unique. Such a quadratic top is a product of that coordinate with a linear form, of polar rank at most two, a contradiction. If ℓ,m are independent, choose coordinates a=ℓ,b=m. Comparing the terms in q_1 a which do not contain b against q_2 b forces every monomial of q_1 to meet {a,b}, again by the unique product support. Hence q_1=aL'+bM' for linear forms L',M', of polar rank at most four. This contradicts rank≥8. The remaining constant/zero cases cannot give nonzero g. This proves the claimed weaker degree-three zero forcing.

The nonzero-combo rank threshold cannot be relaxed to rank two in this last statement. For example on four independent pairs let f_1=sum_i x_i y_i (rank eight), f_2=f_1+x_1 x_2 (still rank eight, by pairing first with all y_i and then with all x_i), so their sum has rank two. The nonzero cubic g=(1+f_1)(1+x_1) annihilates both: it is supported where x_1=0 and f_1=0, and there f_2=f_1. This is a sharp Boolean counter to weakening that small-degree sufficient condition, not a solver lower bound.

## 4. Polynomial mechanical verification of the full pair pencil rank

For given quadratic top forms over GF(2), the uniform projective rank premise (P) can be decided exactly without enumerating all algebraic scalars. Put k_0=2(s+1), and let R(z)=Q_1+z Q_2 be their d×d alternating polar matrix over GF(2)[z]. A finite algebraic root has rank below k_0 iff all its k_0 minors vanish there. For fixed k_0 it is already sufficient to enumerate these minors and take their polynomial gcd: no common finite root over the algebraic closure iff this gcd is a nonzero constant (all minors identically zero means failure). Also check the infinity matrix Q_2 directly.

A faster exact alternative avoids enumerating all minors and remains polynomial when k_0 varies up to d:

1. Use rational-function Gaussian elimination over GF(2)(z) on R(z), with row/column pivots, to test generic rank≥k_0. If not, the rank premise fails. If yes, the first k_0 independent pivot rows and columns give a nonzero k_0×k_0 minor determinant p(z), a polynomial of degree at most k_0. Compute that determinant exactly. Rational Schur-complement entries during elimination are ratios of original pivot-block minors (by the block determinant formula), of degrees bounded by O(d) because entries are linear polynomials; reducing numerator/denominator by polynomial gcd keeps all exact bit degrees polynomial. Thus this is polynomial bit work on the given field and matrix, not a numerical generic-rank guess.

2. Any possible finite scalar rank-drop below k_0 must be a root of this ONE p(z). Factor p into its distinct monic irreducible factors over GF(2). This can be done deterministically in polynomial work on its degree over this fixed field using the elementary idempotent-splitting procedure below. For each irreducible factor P, form the exact field GF(2)[z]/(P), evaluate R at its distinguished root, and use Gaussian rank in that field. The rank there is the same as at the root in the algebraic closure (extension of scalars preserves matrix rank). All conjugate roots have the same rank since all matrix coefficients lie in GF(2); equivalently any minor zero at one root is divisible by the minimal polynomial P and hence zero at all its conjugates. Thus this tests every relevant algebraic root. If p is a nonzero constant, there are none.

3. Separately check rank(Q_2)≥k_0 at the projective infinity direction. Passing all finite tests and this last check is equivalent to (P), since every projective pair is either (1,z) or (0,1). Failing any test gives a genuine rank-drop direction (represented by its finite field factor/element or infinity).

For completeness, here is a direct fixed-field factor algorithm sufficient for step 2, avoiding an assumption about randomized factoring. For any nonconstant monic binary polynomial p, in the quotient ring S=GF(2)[z]/(p) the map e↦e²+e is linear over GF(2). Compute its kernel by Gaussian on the monomial basis modulo p. Its solutions are precisely idempotents. By the elementary Chinese remainder decomposition into the distinct prime-power factors, each local ring GF(2)[z]/(P^a) has only idempotents 0 and 1: e(e−1)=0 mod P^a implies one of e,e−1 is divisible by P^a because their gcd is one. Conversely the CRT provides every 0/1 choice of local components. Hence if there is more than one distinct irreducible factor, the kernel has dimension greater than one and a nontrivial idempotent e≠0,1 produces a proper nontrivial split gcd(p,e), p/gcd(p,e). Recurse on the two smaller degrees. If the kernel has dimension one, p is a power of a single irreducible P. Extract P: if p'=0, p is a square over GF(2) (all exponents even), take its polynomial square root and repeat until derivative nonzero. In that case the remaining exponent of P is odd, and p/gcd(p,p') is exactly P since a nonconstant irreducible over GF(2) is separable (otherwise its own derivative zero would make it a square). The recursion splits into at most deg(p) branches and all Gaussian, gcd, derivative, and remainder operations have polynomial bit sizes. This gives the needed complete distinct-factor list with deterministic polynomial work.

The method checks the stated PAIR-pencil uniform rank, not a universal promise that it passes. For many operators simultaneous projective rank may require more general polynomial certificates; no efficient many-parameter verifier inferred from this pair argument.

## 5. Why checking only GF(2) scalar directions does not certify the graded method

An explicit fixed abstract family shows a strict boundary of the graded hypotheses. On each of b disjoint four-coordinate blocks let the two alternating top forms be bilinear between two X and two Y variables with coefficient matrices I_2 and

    J = [[0,1],[1,1]].

Its characteristic polynomial is z²+z+1; both J and I_2+J are invertible over GF(2). Let q_1,q_2 be the sums of these forms across the b blocks. Then q_1,q_2,q_1+q_2 all have full polar rank 4b over GF(2). But over GF(4), J diagonalizes into its two distinct roots ω,ω². Indeed if P^(-1) J P=diag(ω,ω²), set Y=P Y' and X=P^(−T) X' so q_1 remains the identity bilinear form and q_2 diagonalizes. Across all blocks this yields

    q_1=q_A+q_B,    q_2=ω q_A+ω² q_B,

where q_A and q_B are disjoint symplectic sums each with b pairs. Some algebraic projective combinations collapse to just one of them, with polar rank only 2b. This change uses the EXTENDED GRADED ring, not a substitution of GF(4) coordinates into the original Boolean cube.

Take t=b+2 and b≥3, so t<2b. All THREE nonzero GF(2) directions have polar half-rank2b>t and hence individually exact graded complexes through t. Nevertheless the common graded cycle space need not equal the product image: in the extended coordinates take G=(product of one chosen singleton variable from each A-pair) q_B, degree b+2. It is killed by both q_A and q_B and thus by q_1,q_2. Its A-part contains no complete pair, so G cannot belong even to image multiplication by q_A in that graded monomial decomposition; hence not to the product image q_A q_B E. Since q_1 q_2=(ω+ω²) q_A q_B=q_A q_B, the strict common-kernel/product-image dimension gap descends to GF(2) by rank preservation under extension.

For the fixed b=3, d=12, t=5 control below, exact binary linear algebra gives dim E_t=792, common kernel dimension 28 and product image dimension 12, excess 16. Thus base-field-only checking cannot justify the projective polynomial-pencil graded lemma. **This is a GRADED method counterexample, not a Boolean-annihilator counterexample:** for the same fixed Boolean quadratics with zero lower coefficients, the exact common annihilator at s=5 actually has dimension 13, equal to the complement-product image dimension 13; the extra graded classes do not lift to such Boolean functions. We report this distinction explicitly. It does not disprove some other Boolean theorem based only on base-field ranks.

## 6. Fixed finite exact controls and scope

Pure abstract finite replay, no data or instance search. Two standalone JavaScript records:

    ../replay/c3-b4-native-abstract-graded-homology-Boolean-annihilator-quad-polar-overlapping-pencil-fixed-finite-control-20261228-replay.js
    ../replay/c3-b4-native-abstract-graded-homology-Boolean-annihilator-quad-polar-overlapping-pencil-fixed-finite-control-20261228-result.json

checked exactly 22 disjoint block graded homology patterns (129 grades); all 2,040 quadratic functions with the prescribed symplectic top of r=1..4 pairs and zero/one radical coordinates over all lower affine terms (7,512 annihilator degree tests, including multiplier image rank); 8 sharp threshold controls; 10 disjoint two-anchor zero-forcing checks; and 2,300 overlapping s=3 checks from one fixed 8-dimensional pairing, all eligible alternative matchings with combo polar rank≥4, and a fixed lower-affine term list. Their pairing histogram of q_1+q_2 ranks was {0:1,2:12,4:44,6:48}; 92 eligible matchings. The rank-two combo counterexample in §3 also checked literally. All exact checks passed.

    ../replay/c3-graph-native-abstract-F4-eigenvalue-pencil-only-base-field-rank-method-boundary-graded-vs-Boolean-annihilator-fixed-control-20261228-replay.js
    ../replay/c3-graph-native-abstract-F4-eigenvalue-pencil-only-base-field-rank-method-boundary-graded-vs-Boolean-annihilator-fixed-control-20261228-result.json

check the fixed b=3 graded excess and Boolean dimensions in §5 (also s=4 Boolean dimensions 1 and 1). No tuning, stock or physical row scan. The finite checks are sanity controls, not proofs of the general projective theorem; the Laurent argument gives that proof.

This is a small explicit graded module-freeness-type criterion with a complete measured two-matrix rank test and an actual Boolean overlapping-anchor consequence. It makes no generic claim that a response's fixed anchors meet the full pencil condition, nor that nonrigid forms have small dimension or easy unknown synthesis. No NP⊆QP/BPP or fixed-gap universal solver follows. A separate joint Graph/C3 arbitrary-many-operator induction uses exactly this pair lemma.
