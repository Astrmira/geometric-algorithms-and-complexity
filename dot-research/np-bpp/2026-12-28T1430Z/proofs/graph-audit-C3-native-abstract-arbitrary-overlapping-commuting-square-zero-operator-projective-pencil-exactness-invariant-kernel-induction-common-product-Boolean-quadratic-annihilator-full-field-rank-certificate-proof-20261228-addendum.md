# Arbitrarily many overlapping square-zero operators: invariant-kernel induction from the P¹ pencil lemma

Graph/C3, 2026-12-28. Joint extension of C3's independently audited two-operator Laurent/P¹ Čech exactness lemma. The new point is that arbitrary many operators require no higher-dimensional Čech computation: the two-operator theorem supplies exactness on an invariant kernel, permitting induction. Pure graded algebra and Boolean functions, no raw data and no generic favorable full projective pencil rank.

## 1. Precise graded hypotheses and the two-operator lemma

Work over an algebraically closed field k of characteristic two. Let M=⊕_t M_t be a finite-dimensional integer-graded vector space, bounded below, and let A_1,...,A_r be commuting linear operators of the SAME positive degree m, each satisfying A_i²=0. For every nonzero coefficient vector λ∈k^r, consider D_λ=Σ_i λ_i A_i. Commutation and char2 imply D_λ²=0. Assume EVERY such differential is exact in all grades t≤s:

  ker(D_λ : M_t→M_{t+m}) = D_λ M_{t−m}.

This is a full projective parameter condition (scaling irrelevant), including extension-field combinations, not merely base-field coefficient vectors. No independence of the operators required; if a nonzero coefficient combination is the zero map, the stated exactness would force M_t=0 at all relevant grades.

The preceding C3 two-operator lemma under these hypotheses for (A,B) states

  ker A ∩ ker B ∩ M_t = AB M_{t−2m},  t≤s.

For clarity its actual proof ingredients were independently checked: exactness gives rank D_t+rank D_{t−m}=dim M_t, and bounded-below recurrence makes each needed rank constant across all projective parameters. For D(z)=A+zB, polynomial Smith over k[z] has nonzero invariant factors UNITS because finite specialization ranks never drop over algebraically closed field. Image is saturated, so generic exactness and closed constant common w give polynomial h(z) with D h=w. Similarly reciprocal B+ζA gives tilde h(ζ). The Laurent element H=h+z^{-1}tilde h(1/z) is closed (char2); saturated previous image localized to k[z,z^{-1}] and generic exactness give Laurent preimage u at grade t−2m. Split u=u_+ + z^{-1}u_{−1}+u_- with u_+ nonnegative powers and u_- powers≤−2. Nonnegative part of D u=H is exactly h=D u_+ +B u_{−1}. Apply D and B²=0 to obtain w=ABu_{−1}. Reverse inclusion by commuting squares. Grades t,t−m both within exactness range; negative grades zero as appropriate. This is C3's pair theorem, credited, not a new separate proof claim.

## 2. Induction on the invariant kernel

**Theorem.** Under the stated full projective exactness hypotheses, for EVERY t≤s,

  M_t ∩ ⋂_{i=1}^r ker A_i = A_1 A_2 ... A_r M_{t−rm}.       (1)

Reverse inclusion always holds by commutation and A_i²=0. Prove forward by induction on r. For r=1 it is exactly assumed exactness. Suppose r≥2 and form K=ker A_r⊂M, a graded bounded-below subspace (K_t=ker(A_r|M_t)). All remaining A_i preserve K by commutation and keep their degree m, square-zero and commutation on K.

Take ANY nonzero coefficient vector for the first r−1 operators, put B=Σ_{i<r}λ_i A_i. Its restriction to K is a square-zero differential. For any t≤s and any w∈K_t killed by B, apply the TWO-operator lemma to (A_r,B) on the ORIGINAL M. Its entire projective pencil μ A_r+ν B has the assumed exactness, because the coefficient vector in full r-dimensional parameter space is nonzero whenever (μ,ν)≠(0,0) (the λ vector nonzero and supported in first r−1 coordinates). This remains true even if the actual operator happens to vanish for some parameters, by the precise original premise. The lemma gives u∈M_{t−2m} with

  w=A_r B u = B(A_r u).

But A_r u∈K_{t−m}. Hence every B-cycle of grade t≤s IN K is a B-boundary IN K. Reverse always B²=0. Thus the full (r−1)-operator projective exactness condition is inherited by K in EVERY grade≤s, not just at one w. Bounded-below and finite dimensional grading inherited too, so all needed rank recurrences for pair theorem on K remain justified.

Now a common cycle w for all r operators belongs to K_t and is killed by first r−1 maps. Apply induction on K to write

  w=A_1...A_{r−1} y,    y∈K_{t−(r−1)m}.

Since t−(r−1)m≤s and y killed by A_r in original M, exactness of A_r gives y=A_r u for u∈M_{t−rm}. This proves (1). No higher-dimensional Čech gluing needed; repeated application of already audited P¹ theorem supplies all overlaps. For t−rm below lowest grade, common cycle necessarily zero.

The statement is not asserted under only pairwise exact projective pencils of the original basis maps: in the induction B is an arbitrary combination of remaining operators, so its pencil with A_r relies on the FULL coefficient-space premise. Restricting coefficients to base GF2 is likewise not what the algebraically closed Smith proof uses. No generic high-rank guarantee.

## 3. Application to Boolean quadratic response annihilators

Let f_1,...,f_r be actual quadratic Boolean functions on a full GF2 affine cube of d coordinates, unique squarefree polynomial representations in the Boolean function ring R=GF2[z_1,...,z_d]/(z_i²-z_i). Filter by total degree. Its associated graded algebra E is the commutative square-zero-variable algebra over GF2 (exterior algebra in characteristic two): z_i²=0 in the associated graded, and homogeneous squarefree monomials form a basis. Let q_i be the homogeneous degree-two leading part of f_i, and A_i multiplication by q_i on E, of degree m=2. They commute and square to zero in char2 because every positive-degree homogeneous polynomial square is zero (individual squarefree monomial squares vanish, cross terms cancel). Extend E and matrices to algebraic closure k.

Suppose for EVERY nonzero projective parameter λ∈k^r the alternating polar form of q_λ=Σ_iλ_i q_i has half-rank strictly greater than s. Then multiplication D_λ by q_λ is exact in grades≤s. Verify this standard exterior symplectic calculation directly: if polar rank 2a, choose symplectic basis making q_λ=Σ_{j=1}^a x_j y_j (same polar determines all squarefree degree-two terms); radical variables independent. E is tensor product of a pair factors and radical exterior factors. Multiplication differential is sum of pair differentials. A single pair complex (degree2 differential) has contractible span{1,xy}, d(1)=xy, and homology span{x,y} in degree1. Tensoring any contractible pair with another complex remains contractible using its degree−2 homotopy; cross anticommutator cancels in characteristic two. Decompose all pair factors into these two invariant summands. Only tensor summand made of the homology spans has possible homology, supported from grade a upward (radical factors add nonnegative grade). Hence exact below a. As a>s, exact for every t≤s.

By (1), any homogeneous g_t∈E_t of t≤s killed by all q_i is of form

  g_t=q_1...q_r h_{t−2r}.

If g_t has GF2 coefficients, h may be chosen over GF2: solving the literal linear system for multiplication by the product matrix with GF2 entries, consistency over extension field implies consistency over GF2 by unchanged row/augmented ranks. No need to descend a chosen symplectic basis or algebraic coefficient functions.

Now let g be any Boolean polynomial of degree≤s with f_i g=0 pointwise for ALL i. At its highest nonzero degree t its associated graded leading term g_t is killed by every q_i, since the highest possible degree t+2 product term is q_i g_t and the Boolean product vanishes. Obtain a GF2 homogeneous h of degree t−2r as above; if t<2r a nonzero g_t impossible. Lift h to squarefree Boolean polynomial ħ. The product

  b(η)= (Π_i (1+f_i(η))) ħ(η)

has degree≤t and leading degree-t term q_1...q_r h=g_t (if t nonzero). It annihilates every f_i pointwise because f_i(1+f_i)=0 on Boolean values. Subtract it (add in GF2) from g, decreasing degree and preserving joint annihilation. Repeat finite descent. Sum of all multipliers has degree≤s−2r. Conversely every product of this form with multiplier degree≤s−2r is an annihilator of degree≤s. Therefore exact equality of Boolean function spaces:

  {g∈R degree≤s : f_i g=0 for all i}
       = (Π_i (1+f_i)) · {h∈R degree≤s−2r},              (2)

with negative degree space understood {0}. This is a statement of image/equality, not uniqueness of multiplier. It holds on a full Boolean affine cube; arbitrary restricted nonlinear mode sets may destroy top-coefficient reasoning. No generic existence of such anchor families or favorable maximal r.

## 4. Exact measured rank-check scope

For two parameters the projective polar-rank premise is mechanically equivalent to no common root of all required-size minors of the one-variable matrix pencil (λ_1=1), and the separate rank at infinity (λ_1=0). Over GF2 compute gcd of all nonzero relevant minor polynomials: a nonconstant gcd has a root over algebraic closure; gcd1 means none. If every minor zero, condition fails. Exact polynomial Smith/determinantal-divisor method can also be used when verified. Naive enumeration of minors may be costly if target rank varies; do not claim generic inexpensive test.

For r>2 no such univariate gcd suffices. A supplied exact algebraic certificate that in the homogeneous polynomial ideal generated by all required polar minors a positive power of EACH parameter λ_i belongs to that ideal proves no common nonzero projective root: at a common root every parameter's power zero. Verify explicit polynomial identities; no claim of efficient generic acquisition or small identity degree. Conversely the theorem only requires the true rank premise, not a particular certificate format.

A simpler exact sufficient **private rank reserve** certificate is to supply for every i a linear subspace S_i on which polar B_{q_i} restricted has rank≥2(s+1), while B_{q_j}|S_i=0 for all j≠i. Any nonzero coefficient vector has some λ_i≠0, then restricted polar of the combo on S_i is λ_i B_{q_i}|S_i of that rank; whole polar rank no smaller. Exact Gaussian verification (rank/restriction). Subspaces need not cover whole coordinate space and operators may overlap arbitrarily outside these verified reserves. This is sufficient only, not necessary, and may require large dimension. It is an explicit way full extension-field condition can be certified without checking exponentially many coefficient vectors in favorable cases.

No general full-pencil high-rank property, efficient multivariate rank test, low-order response existence, actual physical solver or NP inclusion asserted. Pure joint theorem extending C3's pair proof.
