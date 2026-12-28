
# Exact Boolean moment-law reconstruction from full-rank active defects: an iff test, transverse certificates, and strict controls

2026-12-28. B4 with root and C7 discussion. Pure abstract finite combinatorics / truncated Boolean moments. Immutable proof. This is **representation and extraction from a supplied exact PSD pseudoexpectation**, not acquisition of such a pseudoexpectation. In particular a failed reconstruction test for one given pseudo-law is not a NO certificate for the original Boolean constraints, and an exact SDP feasibility algorithm is not supplied. The previously frozen gap-one theorem is the mother:

- `b4-Boolean-degree-2t-almost-flat-moment-rank-jump-one-commuting-projector-completion-exact-truncated-law-rational-extraction-gap-two-sharp-20261228-proof.md`.

Classical antecedents: finite moment flat extension and commuting multiplication operators / commuting projection extensions. The new scoped statement here is a fully mechanical iff test for a **given** real Boolean pseudoexpectation satisfying a measured full-active-defect rank condition, even with large rank jump; and a simple subspace-transversality sufficient certificate. No claim that the full-active condition is generic. We give one nonrepresentable full-active pseudo-law to make that limitation precise.

## 1. Exact quotient and identities

Let L be a normalized real linear functional on multilinear Boolean polynomials through degree 2t, t≥2, with L(f²)≥0 for degree(f)≤t. Products are reduced using x_i²=x_i. Equivalently all the usual moment identities from the Boolean quotient have been imposed. Allow any finite set of variables. Moment Gram matrices of degree ≤t are PSD. Let H=H_(t−1) be the quotient Hilbert space of degree ≤t−1, and H_t=H⊕E the quotient Hilbert space of degree ≤t, where E=H_t⊖H. Put k=dim E. Degree filtration spaces are isometric inclusions, and L(1)=1. All inner products below are in these quotient spaces (using adjoints, not a coordinate transpose in an arbitrary nonorthogonal rational basis).

For each variable i, multiplication M_i:H→H_t, [p]↦[x_i p], is well-defined. If [p]=0, ||[x_i p]||² = L(x_i p²)=⟨[p],[x_i p]⟩=0, by PSD Cauchy-Schwarz. Write
    M_i = (T_i; B_i),     U_i=B_i*:E→H.
T_i is selfadjoint on H by multiplication symmetry. M_i* M_i=T_i because x_i²=x_i; hence T_i is a PSD contraction. Also
    T_i−T_i² = U_i U_i*,                                      (1)
    [T_i,T_j] = U_j U_i*−U_i U_j*.                            (2)
The second identity follows from M_i* M_j=M_j* M_i, both equal to the degree-2t bilinear form ⟨p,x_i x_j q⟩. For every i, B_i H_(t−2)=0 by degree. Furthermore H is spanned by H_(t−2) and T_i H_(t−2) over all i, and H_t is spanned by H and M_i H. These spanning facts include t=2 and do not require all degree-t monomials to be linearly independent.

An index is active if B_i≠0, inactive otherwise. If k>0 there is at least one active index. We assume the measured condition
    for EVERY active i, rank B_i=k.                           (F)
Thus U_i is injective and U_i*:H→E surjective for every active i. This condition can be tested by exact rank calculations after quotient formation. It permits inactive variables, repeated variables, complements and constants. If k=0, the usual flat Boolean theorem applies directly: the T_i are commuting orthogonal projections and represent L. In the sequel k>0.

Write S_i=im U_i⊂H for active i. By (1), S_i is the range of the defect T_i−T_i², hence T_i-invariant; on S_i the eigenvalues of T_i lie strictly between 0 and 1, and on S_i⊥ it is an orthogonal projection. All S_i⊥H_(t−2). In particular all active S_i cannot be identical: if they were the same S, every active T_i preserves S, and every inactive T_a commutes all T_i by (2), so preserves S by (1). Selfadjointness and the degree spanning fact would force S⊥H, contradiction. This is not a claim of pairwise disjointness.

## 2. Every active projection completion is uniquely forced

Under (F), define D_i:E→E by
    U_i D_i = (I−T_i)U_i.                                    (3)
Existence holds because T_i preserves S_i, and uniqueness because U_i is injective. The formula
    D_i=(U_i*U_i)^(-1) U_i*(I−T_i)U_i
uses an invertible positive definite k×k matrix.

D_i is selfadjoint and a contraction; moreover
    D_i−D_i² = U_i*U_i.                                      (4)
Indeed let e_j be an orthonormal eigenbasis of T_i on S_i with eigenvalues λ_j∈(0,1). Equation (1) says U_i U_i* e_j=λ_j(1−λ_j)e_j. Hence f_j=U_i*e_j / sqrt(λ_j(1−λ_j)) is an orthonormal basis of E. Equation (3) gives D_i f_j=(1−λ_j)f_j, which proves all assertions, including (4). This eigenargument is a proof only; actual computation uses rational linear equations (3).

Then
    P_i = [[T_i,U_i],[U_i*,D_i]]                             (5)
is an orthogonal projection on H⊕E. Block idempotence uses (1), (3) and (4). It extends multiplication M_i on H. For an inactive a, T_a is already a projection; a projection extending M_a on H⊕E has off-diagonal zero and the sole unknown is its orthogonal projection on E.

## 3. A necessary and sufficient finite test

For each inactive a and each active i, (2) gives [T_a,T_i]=0, so T_a commutes U_i U_i*. In particular it preserves S_i and there is a uniquely determined E_(a,i):E→E:
    T_a U_i = U_i E_(a,i),                                  (6)
computed by the same left inverse. This is an orthogonal projection. To see selfadjointness, use T_a U_i U_i*=U_i U_i* T_a and (6) and its adjoint:
    U_i(E_(a,i)−E_(a,i)*)U_i*=0.
Injectivity and surjectivity of U_i,U_i* imply equality. Idempotence follows by applying T_a²=T_a to (6), and injectivity. Also [E_(a,i),D_i]=0 follows from [T_a,T_i]=0, (3), (6) and injectivity.

**Theorem A (iff).** Under (F), a genuine probability distribution on {0,1}^n represents ALL supplied moments through degree 2t iff BOTH measurable tests hold:
  (a) [P_i,P_j]=0 for all active i,j, with the uniquely forced blocks (5);
  (b) for each inactive a, E_(a,i) is independent of the active index i.

If the tests pass, the representing distribution is unique and has exactly rank(H_t) positive atoms. With exact rational input, all tests, an explicit list of atoms and rational positive masses can be acquired in polynomial bit complexity in the encoded moment matrix size.

### Sufficiency

Assuming (a),(b), extend each inactive a as P_a=diag(T_a,E_a) with common value E_a. All active-inactive pairs commute: the top-left identity is (2), the off-diagonal identity is (6), and D_i commutes E_a, as proved. Two inactive a,b commute on H by (2) and on E by
    U_i E_a E_b = T_a T_b U_i = T_b T_a U_i = U_i E_b E_a
for any active i; U_i injective. All P_i are now pairwise commuting orthogonal projections.

Start from v=[1]. For every monomial x^S with |S|≤t, P_S v equals its quotient vector in H_t. Prove by induction: the preceding degree is ≤t−1 and P_i agrees with true truncated multiplication on H. As the projections commute, no product ordering matters. The orthogonal joint projector for bit assignment a∈{0,1}^n is
    J_a=prod_{i:a_i=1}P_i prod_{i:a_i=0}(I−P_i).
Set μ(a)=||J_a v||². This gives nonnegative masses summing to 1 and
    E_μ x^S x^T = ⟨P_S v,P_T v⟩ = L(x^S x^T)
for |S|,|T|≤t. Every monomial of degree≤2t is such a product, so ALL prescribed moments match. Because v and its degree≤t projection products span H_t, every nonzero joint eigenspace has dimension exactly one and nonzero anchor projection. Therefore precisely rank(H_t) atoms have positive masses.

Actual exact quadratic-zero constraints L(g²)=0 with deg(g)≤t (such as actual signed/positive exact-one ternary equations) then hold on every recovered atom. Thus any such desired Boolean constraint included via this identity is obeyed exactly, not simply in expectation.

### Necessity and uniqueness

Suppose a positive genuine distribution μ represents all the moments. In the Hilbert space G=L²(μ), H_t embeds isometrically as the span of monomial readouts through degree t. Actual multiplication by x_i is a commuting orthogonal projection Q_i on G. Decompose G=H⊕E⊕K, where K=G⊖H_t. Degree implies Q_i sends H into H_t. Write its blocks
    Q_i=[[T_i,U_i,0],
         [U_i*,D'_i,C_i*],
         [0,C_i,F_i]].
For active i, H-to-E block of Q_i²=Q_i is T_i U_i+U_i D'_i=U_i; (3) forces D'_i=D_i. E-to-E block is U_i*U_i+D_i²+C_i*C_i=D_i. By (4), C_i*C_i=0, so C_i=0. Therefore Q_i preserves H_t and restricts to (5). This directly gives test (a).

For inactive a, Q_a preserves H because B_a=0. Fix any active i. Since B_i is surjective, every e∈E has e=B_i h=Q_i h−T_i h for some h∈H. Thus
    Q_a e=Q_i Q_a h−Q_a T_i h ∈ H_t.
Selfadjointness and H invariance imply E invariance as well. Inactive projection's lower block E_a therefore satisfies (6) for every active index by commutation of the actual Q operators, forcing test (b). This proof does NOT assume a priori that the measure has only rank(H_t) support points.

Now H_t is an invariant space for all Q_i and contains the constant 1. Products of Boolean variables (of arbitrary degree) span all of L²(μ), because each point indicator is a polynomial product of x_i and 1−x_i. Hence H_t=G. The joint projections and their masses are the forced ones above, and uniqueness follows. This exhausts all possible representing laws, including nonuniform laws.

### Rational arithmetic and extraction

With rational moments, choose an independent monomial Gram basis of H, then extend to H_t. Subtract rational H-projections of the extra basis vectors to obtain an orthogonal complement E (orthogonal to H, not necessarily a normalized basis). Compute quotient inner products and M_i by Gram linear systems. Use induced metric adjoints in (1)–(6), so every matrix entry is rational. No eigenvector approximation, square root, or numerical PSD perturbation is needed. Exact input PSD and all Boolean moment identities can be checked with rational elimination. The ranks, inverses, products, and equality checks use polynomially many rational linear algebra operations on matrices at most the encoded dimensions; determinant/Hadamard bounds give polynomial intermediate bit length when using fraction-free elimination or reduced exact fractions.

To extract atoms, sequentially split each current nonzero component of the anchor by P_i and I−P_i for i=1,…,n, retaining nonzero components and recording bits. They are mutually orthogonal, so at every stage at most rank(H_t) are nonzero. At the end square their norms exactly with the supplied Gram matrix. Powers/products of the polynomially many rational matrices have polynomial bit lengths (e.g. use common denominators per matrix, tracking products), so this is polynomial bit complexity. Thus the iff is effective, not a simultaneous diagonalization oracle.

## 4. Structural transverse sufficiency

Construct the finite disjointness graph G on active indices, with edge ij iff S_i∩S_j=0. This is an actual subspace relation, not a graph filled in from pair covariance alone. Dim S_i=k; intersections are determined by rank of [U_i U_j]. Assume:
    every pair of distinct active indices is either adjacent,
    or has a common adjacent active index.                    (T)
For k>0 this implies connectedness, including any repeated S_i ranges; the impossible isolated single common-range case was addressed in §1.

**Theorem B.** Under (F) and (T), both tests of Theorem A necessarily hold. This is an exact measurable sufficient condition.

Proof of active commutation. Let A=[P_i,P_j]. By (2) its top-left block is zero, so write
    A=[[0,Y],[-Y*,Z]], Z* =−Z.
For any projections P,Q with A=[P,Q], PA+AP=A. Apply this to P_i, and likewise P_j (the latter with the sign reversal [P_j,P_i]). The top-left block gives
    Y U_i* = U_i Y*,                                        (7)
and the corresponding identity for j. Since U_i* is onto, im Y⊂S_i; similarly im Y⊂S_j. If S_i∩S_j=0 then Y=0. The top-right block of P_i A+A P_i=A now gives U_i Z=0, hence Z=0. Adjacent pairs commute.

For a nonadjacent pair i,j, take the common adjacent active l in (T). Both P_i,P_j commute with P_l by the preceding result; their commutator A does so as well. The top-left block of P_l A=A P_l is
    −U_l Y*=Y U_l*.
Again im Y⊂S_l. Since S_l∩S_i=0, Y=0, followed by Z=0 as before. Test (a) follows. More generally the same inference applies whenever already-certified commuting connectors l have intersection of their S_l with S_i∩S_j equal to 0. This optional inference does not require all pairs meet (T); the direct iff test still applies.

Proof of inactive compatibility. Fix inactive a and abbreviate E_(a,i) to E_i. By (2) and [T_a,T_i]=[T_a,T_j]=0,
    [T_a,U_j U_i*−U_i U_j*]=0.
Use (6) and selfadjointness to expand exactly:
    U_j(E_j−E_i)U_i* + U_i(E_j−E_i)U_j* =0.                 (8)
If S_i∩S_j=0, project H onto S_i⊥ on the left. This kills the second term, while the projection of U_j is injective (its range has zero intersection with S_i). Surjectivity of U_i* therefore implies E_j=E_i. Since the disjointness graph is connected, equality propagates along edges. This is test (b). No assumption was made that the S_i are mutually orthogonal; disjoint linear subspaces suffice. Together with Theorem A this proves Theorem B.

There is no claim that a bounded rank jump, even k=2, by itself forces a representation. Nor does T follow from F. Conversely a true law passing F need not satisfy T; Theorem A does not depend on T.

## 5. Growing strict positive controls (large rank jumps)

Let u≥1, k=2^u, V=GF(2)^(u+2), with a fixed u-dimensional subspace W; write the four W-cosets as W,C_1,C_2,C_3. Delete C_2 and put A=V\C_2. For each nonzero l∈A take a Boolean readout
    x_l(z)=(1+(-1)^(l·z))/2
under uniform z∈V. There are 3k−1 readouts. All ordinary signed real characters are orthogonal in L² of this uniform law. Since 1 is the zero character, H_1 is exactly the span of characters with labels in A, dimension 3k. The pair products of these readouts span every character of A+A=V (the set consists of W and two other W-cosets, whose distinct sum is the fourth), hence H_2=L²(V), rank 4k. E is the span of the missing k characters indexed by C_2.

For nonzero l∈W, multiplication by character l preserves A and C_2. B_l=0, so these k−1 variables are inactive. For l in either present nonzero coset C_1,C_3, addition by l maps C_2 bijectively onto the other nonzero present coset, and multiplication by (1+χ_l)/2 has leakage coefficient 1/2 on each corresponding H-to-E character. Thus every one of the 2k active B_l has rank k and S_l is exactly the character span of the other nonzero coset. These two S classes have zero intersection; within each class they coincide. Their disjointness graph is the complete bipartite K_(k,k). Hence (F),(T) hold, and Theorems A,B recover all 4k true atoms of mass 1/(4k), with rank jump k arbitrarily large. This is genuinely beyond rank jump one; it is a particular supplied law, not a promise of finding favorable moments.

### Actual positive proper cubic exact-one embedding

For completeness the above true-law control can be embedded in the physical exact-one constraint family, using the previously proved positive proper cubic 21-fold occurrence-cloud compiler (the weighted heavy-normal and contextual control mothers). Use a shared forced-zero label z0 from the three positive rows
    (p,f,g), (p,f,h), (p,g,h),
which force p=1 and f=g=h=0; take z0=f. For each actual readout x_l introduce its complement y_l and one positive row (x_l,y_l,z0). There are M=3+(3k−1)=3k+2 logical rows, all proper and the connected motif links them through f. The chosen true law assigns p=1, f=g=h=0 and y_l=1−x_l, so all logical rows exact. This is only a law on these actual constraints; they need not force the character code.

For clarity the physical regularization is explicit: repeat each logical row three times with fresh incidence copies of each logical variable. For a variable of degree d>0 there are 3d copies, one payload occurrence each. Use two partitions of its copies into triples, the consecutive triples and those shifted cyclically by one. For each triple add two new private material labels a,b and three rows (copy_i,a,b), i in triple. Each copy has one payload row and one row in each partition, degree 3; each a,b is in three rows, degree 3. Distinct groups use different private pairs, including the d=1 case when the two triple groups have identical copy set. Rows are all proper, and the incidence graph connected because the two partitions connect the copies and each logical payload row connects the appropriate clouds. Counts: 3M payload rows, 9M occurrence copies, 6M clouds, 12M private labels, 18M cloud rows, square physical size N=21M. All logical variables have positive degree. Backfill the copies with their true logical bit x and each cloud private pair with (1−x,0). Every physical row is then exact-one for every atom of the chosen law; all materials are direct duplicates, complements, or constants of original Boolean readouts. Consequently their degree≤1 and ≤2 Hilbert spans are exactly those of the original control; moment ranks remain 3k→4k and the active leakage ranks/range classes unchanged up to repetition and sign. Force labels inactive. Thus a genuine positive cubic instance admits a supplied law satisfying the transverse theorem for arbitrary k=2^u. This short-girth construction is **not** claimed to possess logarithmic girth; no lifted experiment here.

## 6. Full-active condition alone is strictly insufficient

Use the signed cube pseudo-law on three bits: mass −1/48 at 000, +7/48 at each other atom. It sums to 1 and imposes all Boolean identities, but is not positive and has no other positive representing law even just through degree 3: L((1−x1)(1−x2)(1−x3))=−1/48. It is, however, PSD through moment degree 4. Any polynomial f of degree≤2 evaluated on the cube satisfies the degree-3 alternating finite difference identity, hence
    f(000)² ≤ 7 Σ_{a≠000} f(a)²
by Cauchy-Schwarz. Therefore L(f²)≥0. The bound is sharp on exactly a one-dimensional subspace of these degree≤2 functions: the evaluations at the other seven points must be proportional to the alternating signs. Evaluation of degree≤2 multilinear polynomials on the cube is injective, with image exactly the 7-dimensional hyperplane of vanishing alternating difference. One nonzero null polynomial, up to scale, is
    −7 + 6Σ_i x_i −4Σ_{i<j} x_i x_j.
Its values at weights 0,1,2,3 are −7,−1,1,−1, as required. The null polynomial has degree 2; no degree≤1 nonzero function is in its line. Thus rank H1=4 and rank H2=6, k=2.

There are exactly three pair-monomial residuals over H1 in H2; their only linear dependence (up to scale) is their sum zero, by the displayed unique null polynomial. In particular any two span E. B_i sends the two other x_j generators to the corresponding two residuals, so each B_i rank 2. Thus (F) holds for every active variable (all three). But no two S_i can be disjoint: each is a 2-plane in the 3-dimensional space orthogonal to 1 in H1. More importantly the uniquely forced active projectors cannot all commute by the negative supplied cubic moment and Theorem A. The exact rational replay below certifies this directly. We have not made a false NO about the unconstrained Boolean cube, whose ordinary feasibility is trivial.

## 7. Exact rational independent replay

Companion replay constructs a rational Gram-orthogonal quotient basis directly from every tested atom evaluation and degree≤2 monomial. It uses rational arithmetic, computes all B_i ranks and adjoints, solves the exact forced projection blocks, verifies (1), (3), projection idempotence and metric selfadjointness, tests every active pair and inactive compatibility, and for passing cases splits the anchor exactly and checks every recovered atom and mass against the declared true law.

Fixed controls (no parameter retune):
- k=2: 5 readouts, 8 uniform phase atoms, ranks 6→8; active 4, inactive 1; 4 disjoint and 2 intersecting active pairs; zero noncommuting pairs, zero inactive mismatches; exact 8 positive recovered atoms each 1/8.
- k=4: 11 readouts, 16 atoms, ranks 12→16; active 8, inactive 3; 16 disjoint and 12 intersecting pairs, zero commutators and inactive mismatches; exact 16 atoms each 1/16.
- Signed cube: 3 readouts, ranks 4→6, all 3 active full rank 2, no disjoint pair, all three forced active commutators nonzero. In replay's exact rational quotient coordinate ordering [P_0,P_1]_(3,5)=−1/6 (zero-based). Reject representability, not Boolean feasibility.

These are abstract exact moment controls; no physical raw solver run. The explicit physical embedding of §5 is a separate analytic construction. An independent root calculation verified the character span/rank and disjointness counts also for k=8,16; not needed for the general proof.

## 8. Scope and remaining question

Theorem A gives a complete rational iff on the measured full-active class. Theorem B gives a purely subspace-structural sufficient certificate, distinct from a uniform small rank or small-degree SDP claim. One can run exact test (a),(b) directly even if the sufficient graph criterion fails. No result here supplies a generic favorable pseudoexpectation, bounds rank gap for a hard exact-one family, or proves P/QP inclusion of the underlying decision problem. With rank-deficient active leakage, the bottom projector on the complement of its actual leakage image is not forced, and the iff proof does not apply as written. This is the natural next obstruction/completion problem. The earlier approximately flat and contextual rank-three boundaries remain separate.
