
# Collective leakage-kernel and saturated indicator moment constraints: exact truncated Boolean law iff, one actual/virtual full anchor, and a no-full-anchor growing control

2026-12-28. B4 and root. Abstract finite mathematics. Immutable extension of the rank-gap-one and full-active rank moment/projector results:

- `b4-Boolean-degree-2t-almost-flat-moment-rank-jump-one-commuting-projector-completion-exact-truncated-law-rational-extraction-gap-two-sharp-20261228-proof.md`
- `b4-Boolean-truncated-moment-full-active-defect-rank-forced-projector-iff-exact-law-transverse-subspace-certificate-large-rank-jump-20261228-proof.md`.

The previous full-active theorem used surjectivity of every nonzero leakage block. Here a single full anchor suffices, and a stronger collective linear-kernel test works without any full anchor. Adding true saturated-indicator moment readouts to the kernel test is strictly stronger: a growing exact law with all rank-deficient readouts, and with NO possible full affine anchor for dimension reasons, passes the augmented test although the unaugmented kernel is large. This is an effective theorem for reconstruction from a **supplied exact rational PSD Boolean pseudoexpectation**, not acquisition of such a pseudoexpectation. Failure of a reconstruction test of a particular supplied pseudoexpectation is not a NO certificate for the original ordinary Boolean problem. No uniform rank jump, degree or SOS feasibility assumption.

## 1. Setup, exact observed equations and the leakage kernel

Use the same degree filtration as the two mother notes. A normalized PSD Boolean pseudoexpectation L is supplied through degree 2t, t≥2, all products reduced by x_i²=x_i. Write H=H_(t−1), H_t=H⊕E, k=dim E. Quotient inner products are used throughout; adjoints in a rational nonorthogonal basis are induced metric adjoints.

Actual degree-truncated multiplication M_i:H→H_t takes [f] to [x_i f], well-defined by Cauchy-Schwarz and x_i²=x_i. Write M_i=(T_i;B_i), U_i=B_i*:E→H. Then T_i is selfadjoint, and
    T_i−T_i²=U_i U_i*,    [T_i,T_j]=U_j U_i*−U_i U_j*.        (1)
Indeed M_i*M_i=T_i and M_i*M_j=M_j*M_i by the given degree-2t moments. H_t is spanned by H and the vectors M_i h, because the degree-t monomials are such products; thus the images B_i H span E. In particular the intersection of the kernels of U_i is zero. If k=0 standard flat extension applies directly; assume k>0 below.

Define the real vector space
    K0 = { (c_i) in E^n :
           U_i c_i=0 for every i,
           U_i c_j=U_j c_i for every i,j }.                  (2)
This is an explicit finite homogeneous linear system with n k scalar unknowns, and at most O(n² dim H) vector-coordinate equations (plus redundant equations if all ordered pairs used). No absolute-rank hypotheses on any B_i.

### Actual saturated indicator observations

Let p be the conjunction of at most t actual positive or negative Boolean literals on distinct variables; more generally any supplied verifiable Boolean polynomial of degree≤t. It is a true 0/1 function on the cube, so p²=p identically in the quotient. Its Gram vector [p]∈H_t and decomposition [p]=h_p+e_p, h_p∈H,e_p∈E, are available. For every actual variable i the following **measured** tests, at degree≤t+1≤2t, imply a definite action on this vector in every true law representing L:
    L(x_i p)=0            ⇒ Q_i[p]=0,
    L((1−x_i)p)=0        ⇒ Q_i[p]=[p],                       (3)
where Q_i denotes true multiplication by x_i in that law's finite L² space. Proof: in a genuine probability law x_i p or (1−x_i)p is a nonnegative Boolean function, so a zero expectation means it vanishes at every positive atom. We record tuples (i,p,δ) with δ=0 or 1 as indicated. If both tests apply, L(p)=0 and consequently the PSD quotient vector [p] is zero; the two constraints are harmless. If a supplied pseudo-law has some L(x_i p) outside [0,L(p)], this is itself a necessary-condition failure for a genuine law, but this additional test is not needed in the theorem.

For every recorded tuple, add
    ⟨c_i,e_p⟩=0                                            (4)
to (2), obtaining K. We can use any subset of these genuine saturated observations, including none; using more can only shrink the measured kernel. All literal-conjunction observations with at most t distinct variables admit enumeration in polynomial time in the explicit degree-t monomial basis size and the number of variables: for each scope add at most 2^t sign choices. For t varying, the explicit moment matrix of all Boolean monomials includes enough size for the scope/sign enumeration; in any event one can use the supplied finite list instead. Exact coefficient expansion and comparison suffice.

**Theorem.** If dim K=0, the following finite completion algorithm is necessary and sufficient for **representability of L itself** by a true probability distribution. It also yields exact reconstruction and uniqueness. The case K=K0 is the unsaturated collective leakage criterion.

## 2. Finite exact completion and proof of the theorem

Find unknown selfadjoint D_i:E→E by imposing the linear equations
    U_i D_i=(I−T_i)U_i,                                     (5)
    U_i D_j−U_j D_i=T_j U_i−T_i U_j                          (6)
for every i,j, and the full known-action equations
    P_i[p]=δ[p] for each recorded (i,p,δ),                   (7)
where
    P_i=[[T_i,U_i],[U_i*,D_i]].
Equation (7) is linear: its H-part is a prescribed equality T_i h_p+U_i e_p=δ h_p, and its E-part is D_i e_p=δ e_p−U_i* h_p. Selfadjointness of D_i is also linear with the supplied metric.

When K=0 these linear equations have at most one solution. Suppose two solutions differ by selfadjoint Δ_i. For any w∈E put c_i=Δ_i w. The homogeneous versions of (5),(6) yield (2). Equation (7) gives Δ_i e_p=0, so by selfadjointness ⟨c_i,e_p⟩=⟨w,Δ_i e_p⟩=0. Thus (4) holds; K=0 gives every Δ_i w=0. Since w was arbitrary, the solution is unique. Without selfadjointness the enhanced uniqueness proof would not follow from (4); it is included explicitly.

Solve the linear system exactly. If inconsistent, reject representability. If consistent, check exactly that the resulting P_i are orthogonal projections and pairwise commute (selfadjointness already part of the linear system, but check idempotence and all commutators). Reject if any fails. Otherwise accept and extract the joint law by the method of the mother note.

### Necessity: the unseen outer coupling must vanish

Suppose μ is any genuine representing law. Embed H_t into G=L²(μ) by its monomial vectors. In G=H⊕E⊕F, where F=G⊖H_t, true multiplication is a commuting family of orthogonal projections
    Q_i=[[T_i,U_i,0],
         [U_i*,D_i,C_i*],
         [0,C_i,Z_i]].
The H−F block is zero by degree, since Q_i H⊆H_t. Do not assume E invariant.

The H−F block of Q_i²=Q_i is
    U_i C_i*=0.
The H−F block of Q_i Q_j=Q_j Q_i is
    U_i C_j*=U_j C_i*.
For every w∈F put c_i=C_i* w∈E. These are exactly (2). For every saturated observation (3), the F-part of Q_i[p]=δ[p] is C_i e_p=0; hence ⟨c_i,e_p⟩=0. Thus (4) holds as well. By K=0 all these c_i vanish. This holds for arbitrary w, so all C_i=0, simultaneously. Therefore every Q_i preserves H_t.

Now the restrictions P_i satisfy (5) and (6) by the H−E blocks of idempotence and commutation, and (7) by the true implication. They are selfadjoint projections and commute. Therefore the unique linear solution must exist and pass all checks. This proves the algorithm cannot reject representability of a genuine law in the measured K=0 class.

### Sufficiency and uniqueness

If the finite checks pass, P_i extends M_i on H. With v=[1], every product P_S v, for |S|≤t, is the corresponding supplied quotient monomial vector (induction by degree). Pairwise commutation and idempotence give joint projectors J_a=prod_{i:a_i=1}P_i prod_{i:a_i=0}(I−P_i). Define μ(a)=||J_a v||². This is a positive probability law, and splitting every monomial through degree2t into two factors of degree≤t proves that it matches ALL supplied moments, not just the degree-t ones. In particular every encoded actual relation with L(g²)=0, degree(g)≤t, holds at every positive atom.

Necessity also showed H_t invariant in ANY genuine law. It contains 1, and all products of Boolean variables generate every atom indicator in L² of a finite law. Hence H_t equals its entire L², without any additional support assumption. The restrictions are uniquely forced by (5)–(7), and joint projector weights therefore unique. The cyclic anchor spans H_t under degree≤t products, so every nonzero joint eigenspace is rank1 with nonzero anchor projection. Exactly dim H_t atoms have positive mass.

Exact rational implementation: compute a Gram basis for H, extend to H_t, and subtract rational H-projections for E. The inner-product adjoints, rank test of K, (5)–(7) and product checks are ordinary rational linear algebra on polynomial-sized matrices in encoded moment dimensions. Using exact determinant/linear-system bit bounds, the entries and solutions have polynomial bit sizes; there is no exact SDP feasibility or unknown eigenbasis computation here. Use the sequential joint projector split of v: at each variable split a nonzero vector by P_i and I−P_i, retaining nonzero orthogonal vectors and their bit labels. There are at most dim H_t at every stage. Their exact rational squared norms give the positive atom list. Polynomial bit complexity follows by common rational denominators for the matrix products, as in the mother note.

If K is nonzero, the theorem provides no decision by its zero-kernel rule. Solving (5)–(7) and checking an explicitly found commuting completion can still be sufficient, but existence of a completion is not settled by this theorem. In particular nonzero K does NOT disprove representation. No general small K promise.

## 3. A single full actual anchor, and the affine virtual anchor test

The earlier full-active condition is not needed for the existence of a forced reconstruction. If for even ONE actual index j, U_j is injective (equivalently B_j surjective onto E), then K0=0: U_j c_j=0 forces c_j=0, and U_j c_i=U_i c_j gives every c_i=0. Therefore the collective test applies even if every other leakage is nonzero and deficient.

There is a more direct version. Construct the uniquely forced active full projection P_j by the previous full-active proof. Choose any rational right inverse R_j of B_j. For a genuine law Q_j preserves H_t by the previous idempotence proof. For arbitrary i and h∈H,
    Q_i B_j h
       = Q_i(Q_j h−T_j h)
       = P_j M_i h−M_i T_j h.                               (8)
The right side is in H_t. Since B_j is onto, ALL Q_i preserve H_t, and their action on E must be
    P_i|E=(P_j M_i−M_i T_j)R_j.                             (9)
Their H action is M_i. Check the consistency identity (8) on ALL H (not just the chosen right-inverse image), selfadjointness, idempotence and pairwise commutation. Necessity and sufficiency then follow exactly as above; uniqueness likewise. This version avoids a simultaneous larger linear system.

One can also use a **virtual Boolean affine anchor** f=a0+Σ_i a_i x_i with actual rational coefficients, not necessarily an existing coordinate. Compute its M_f,T_f,B_f as the corresponding affine combinations (the constant multiplication map on H has top I and bottom0). Check
    M_f*M_f = T_f.                                         (10)
This is a measurable truncated-moment idempotence condition, not just a guessed Boolean identity. For all g,h degree≤t−1, (10) says L((f²−f)gh)=0. Products gh span the polynomials through degree 2t−2. Because t≥2, f²−f has degree at most2 in the actual quotient, hence L((f²−f)²)=0. In EVERY genuine representing law f is therefore Boolean and its true multiplication an orthogonal projection. The identity also gives T_f−T_f²=U_f U_f* and T_f a selfadjoint contraction by its left side PSD. If B_f is full row rank k, its projection completion D_f is uniquely forced by the proof of the prior note (orthogonal eigenbasis on im U_f; the computation itself is rational). Use (8),(9) with j replaced by f, because genuine multiplication by f commutes with every x_i. Check actual P_i as before; additionally one can directly verify that a0 I+Σ_i a_i P_i is the prescribed P_f. A passing completion gives the true law by the original x_i joint projections and automatically realizes the observed L and the f identity. Thus virtual full anchors can be acquired from any finite supplied rational affine menu (e.g. all pairs of disjoint-indicator sums, or verified affine selector readouts). We make no claim to solve arbitrary search over affine coefficients.

The exact collective criterion (2) is often preferable because it does not search for an affine anchor; if an affine f passing (10) has full B_f, one can append f as an actual verified virtual multiplication variable to the linear test, or use (9). Indeed for genuine laws (10) makes f Boolean. The linear kernel proof of §2 needs only the zero vector test and remains valid irrespective of full anchors.

## 4. Strict exact controls with deficient active ranks

### A. One full, three deficient

Take uniform z∈GF(2)^3, with Boolean characters x_l(z)=(1+(-1)^(l·z))/2 for nonzero labels l∈{3,5,6,7} (integers denote binary vectors). H1 character support A={0,3,5,6,7}; H2 contains all8 characters because A+A=GF(2)^3. Thus rank5→8, k3. E's missing labels are B={1,2,4}. For each l∈{3,5,6}, two elements of B are swapped by addition of l and the third maps to A. Multiplication by character l (plus constant/2) has rank1 H1-to-E leakage. For l=7, B+l⊆A, so the leakage rank is3. Only the fourth readout is a full anchor; the prior all-active (F) condition fails. This actual genuine law is recovered by the collective test.

### B. No actual full anchor, a full virtual Boolean anchor

Take uniform eight assignments consisting of two sectors each with two independent uniform bits. Readouts
    s, x1=s·a, y1=s·b, x2=(1−s)·a, y2=(1−s)·b.
H1 is the direct sum of sector-local degree≤1 readouts: rank3+3=6, since 1 and s give both sector constants. H2 is the direct sum of both local degree≤2 spaces, rank4+4=8. Thus k2. E=E1⊕E2 with each E_j one-dimensional in its sector. s has leakage0. Each of the other four variables has leakage rank1 from its own sector; their S_i in H are in distinct orthogonal sectors across sector types. No actual variable has full leakage. For (2), U_i c_i=0 forces c_i in the other E-sector if i is active. For any active pair i,j in different sectors, the two sides of U_i c_j=U_j c_i are in disjoint H-sector spaces, so both vanish. This forces each c_i=0, using at least one active in the opposite sector. The inactive variable's c_s is then in every ker U_i, hence zero. So K0=0 already. Also f=x1+x2 is true Boolean on the given law; (10) holds, and its B is the direct sum of the two rank1 leakages, full rank2. Thus a supplied pair-sum virtual anchor separately succeeds. This is a strict case outside the single actual full-anchor class.

### C. Saturation is essential: NO full affine anchor is dimensionally possible

Take uniform μ on all Boolean n-bit assignments of Hamming weight at most2, n≥4, with t=2. This is an actual positive law on 1+n+binom(n,2) distinct words. The monomials 1,x_i,x_i x_j (i<j) of degree≤2 are linearly independent on this support: evaluating a linear combination at weight0 forces its constant coefficient zero, then at singleton supports forces its linear coefficients zero, then at the pair supports its quadratic coefficients zero. They span all real functions on the support. Hence
    dim H1=n+1,
    dim H2=1+n+binom(n,2),
    k=binom(n,2)>n+1.
Every affine f has multiplication leakage B_f:H1→E of rank at most n+1<k. There is no possible full affine anchor of any kind, even allowing arbitrary rational/real affine coefficients. In particular all individual x_i deficient (their ranks are n−1).

For an unordered pair {j,l} put e_(jl)=[x_j x_l]−proj_H[x_j x_l]. The e_(jl) form a basis of E by the independence just proved. For the kernel (2), write scalar coordinates
    a_(i;jl)=⟨c_i,e_(jl)⟩.
Although the e basis need not be orthonormal, all these scalar coordinates for each c_i are independent free coordinates, because the Gram of that basis is positive definite. For each i,
    B_i[1]=0, B_i[x_i]=0, B_i[x_j]=e_(ij) (j≠i).
Thus U_i c_i=0 is exactly a_(i;ij)=0 for every j≠i. Testing U_i c_j=U_j c_i on all H generators [1],[x_l] gives no further constraints when l=i,j (already the diagonal equations), and for distinct i,j,l gives
    a_(j;il)=a_(i;jl).
So the remaining coordinates are exactly one common free scalar for each unordered triple {i,j,l}. There are no other relations (we tested a basis of H). Therefore the unaugmented kernel has precise dimension
    dim K0 = binom(n,3).                                    (11)
The plain collective test does not certify these supplied laws.

Now all actual pair conjunctions p=x_j x_l have L(x_i p)=0 for distinct i,j,l (the support has no three ones). They are observed saturated implications (3), so (4) imposes a_(i;jl)=0 for every distinct triple. This kills every free coordinate in (11), yielding K=0. The enhanced theorem reconstructs the law uniquely even though no full affine anchor can possibly exist. No global support bank needed by the algorithm: the saturated observations are read from the supplied moments of order3, and the basis/test from their order4 Gram. Analytic example defines the law for verification only.

This is not a guarantee that arbitrary pseudoexpectations of rank n+1→1+n+binom(n,2) are representable; the measured kernel including saturation must be zero. Also no inference that original constraints enforce weight≤2 is needed, only that these are the given moment data.

### Exact finite replay

Companion exact rational code builds the Hilbert basis from the actual finite-law atom evaluations, computes the B_i and U_i ranks/adjoints, tests true multiplication projectors and all pair commutators, builds the full homogeneous linear system (2), and then adds all observed degree≤2 literal conjunction pin equations (4). It directly verifies all actual pin actions and recomputes exact kernel dimensions. Fixed controls:
- A: 4 readouts, 8 atoms, ranks5→8, B ranks [1,1,1,3], unaugmented kernel0, 68 saturated observations (24 nonzero E rows), augmented kernel0.
- B: 5 readouts, 8 atoms, ranks6→8, B ranks [0,1,1,1,1], unaugmented kernel0, virtual pair sum rank2, 184 observed pins (34 nonzero E rows), augmented kernel0.
- C n=4: 11 atoms, ranks5→11, k6, all B ranks3, unaugmented kernel4=binom(4,3); 68 observations (60 nonzero E rows); augmented kernel0.
- C n=5: 16 atoms, ranks6→16, k10, all B ranks4, unaugmented kernel10=binom(5,3); 120 observations (110 nonzero E rows); augmented kernel0.

These fixed computations are exact rational structural checks, not numerical optimization or an arbitrary Boolean solving experiment. The theorem supplies the exact rational extraction algorithm; the prior full-active replay already independently exercises anchor splitting. Scope limited to supplied moment data.

## 5. Actual positive proper cubic backfill

All true-law controls above admit a direct physical positive cubic exact-one embedding by the previously audited 21× occurrence cloud, also fully defined in the immediately preceding full-active iff proof §5. For n logical readouts, use the shared force motif (p,f,g),(p,f,h),(p,g,h), forcing p=1,f=g=h=0, and positive complement pairs (x_i,y_i,f). Logical rows M=n+3 are proper and connected. Repeat every logical row three times with fresh occurrence copies, apply two shifted triple partitions per logical variable, and for each group of three add one private pair and its three rows. Assign each copy its logical value and its private pair (1−value,0); every positive physical row is exactly one at every chosen atom. Actual proper connected square cubic size N=21(n+3) (9M copies,12M private materials,3M payload and18M cloud rows). Distinct private pairs even when variable degree1. All physical readouts are duplicates, complements or constants of original actual Boolean variables, and original readouts occur as copies. Thus degree≤1 and ≤2 Hilbert spaces remain unchanged. A full actual or virtual anchor retains its tested rank; in C no affine anchor even among all physical readouts can be full because dim H remains too small.

For completeness, the zero K tests persist too. Restrict any hypothetical physical homogeneous solution to one representative copy of each original variable; the original test and original saturated conjunction observations (choose those copies) force their c_i=0. For any other physical index l, the pair equations U_i c_l=U_l c_i=0 for all original representative i imply c_l=0, because their B_i H span E. This includes constants, complements, additional copies and auxiliaries. Thus the exact extraction criterion genuinely applies to the actual physical laws, not just their abstract source. Example sizes A N147, B N168, C n4 N147, C n5 N168. These are analytic short-girth constructions only; no new raw lift. Not a general solver or gap-preserving theorem.

## 6. Remaining boundary

The earlier all-active rankiff remains valid even when its transverse sufficient test fails. The collective kernel approach is a different stronger **sufficient structural hypothesis for a complete representation iff test**: it can accept with no full active and after observed nonlinear indicator implications, and when the kernel is nonzero the all-active iff may still apply by other reasoning. We have not asserted that this kernel is always zero for actual proper cubic or high-girth exact-one problems, nor that low moment degree yields such a pseudo-law uniformly. It is a measurable linear obstruction space in the given truncated multiplication data, sensitive to actual observed saturation, not a general complexity conclusion.
