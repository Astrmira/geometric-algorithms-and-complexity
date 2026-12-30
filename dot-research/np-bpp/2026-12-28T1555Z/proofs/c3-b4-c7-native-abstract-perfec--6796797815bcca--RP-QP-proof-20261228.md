# Additive syndrome support isolation for perfect matchings and linear matroid parity: Pfaffian fingerprints over finite commutative group algebras

## Scope

This integrates the B4 attainable-syndrome feature/isolator method with algebraic matching and linear matroid parity. It deliberately avoids counting arbitrary matchings or parity bases. Distinct object monomials in a Pfaffian polynomial provide a randomized support-span oracle, and an exact low-coordinate-degree syndrome separator gives one-sided randomized target extraction. A finite-dimensional commutative algebra Pfaffian evaluator makes the coefficient extraction valid in the syndrome characteristic as well (including characteristic two and its nonsemisimple group algebra).

B4 and C7 independently conceptually peer checked the fingerprint and the unit-pivot interpolation proof. Credit the B4 coordinate-residue support/moment isolator and the earlier C7 and C3 linear matroid parity backends. The present result is abstract, with fixed arithmetic controls. It is not an embedding of arbitrary physical B2 inventories into a favorable matching problem, not a #P counting algorithm, not a generic low-degree separator theorem, and not a proof of the general NP containment goal.

## 1. Objects, distinct monomials and additive syndromes

Let p be a fixed prime. Write the desired syndrome group as G=(GF(p))^delta, under addition. There are m selectable elements, each with a known additive label g_i in G. The target of a feasible object S is
  s(S)=sum_{i in S} g_i=0.
An arbitrary prescribed target can be reduced to zero by replacing the evaluation syndrome with s(S)-s_target.

Two abstract object families are admitted.

**Perfect matching.** A finite loopless graph on 2k vertices (parallel edges, if present, have distinct selectable IDs). Each feasible object is an actual perfect matching S of k edges. Let F be an explicitly computationally represented finite field, and use an independent variable X_i for each edge. Define the alternating matrix M(X): for u<v its entry M_uv is the sum of the X_i of all edges from u to v; M_vu=-M_uv and M_uu=0. The Pfaffian polynomial equals
  Pf M(X) = sum_{S perfect matching} c_S prod_{i in S} X_i,               (1)
where c_S=+1 or -1. Each coefficient is nonzero in every field, including characteristic two; different matchings have different squarefree monomials. Parallel edge IDs stay distinct in the sum. We use ordinary Pfaffians, not an evaluation that is presumed to count unsigned matchings.

**Linear matroid parity basis.** Let the represented vector space have dimension 2k, with explicit pairs (a_i,b_i) of columns over a finite base field F_0. Feasible objects are k pairs whose union of 2k columns is a basis. Work over a finite extension F of F_0; this preserves exactly the independent sets. Write
  M(X)=sum_i X_i (a_i b_i^T - b_i a_i^T).
In the fixed pair column order,
  Pf M(X) = sum_{|S|=k} det([a_i,b_i]_{i in S}) prod_{i in S} X_i.       (2)
The coefficients are exactly zero for nonbases and nonzero for bases.

For completeness, (2) is a polynomial identity over the integers before specialization. Over the rationals, take the exterior two-form sum_i X_i a_i wedge b_i. Its k-th exterior power divided by k! has top coefficient equal to the Pfaffian of the displayed alternating matrix. Terms with a repeated pair vanish, and for each k-set the k! orders agree (degree two has even graded sign), leaving the indicated determinant. Both sides are polynomials with integer coefficients in the columns and X_i, so equality over the rationals is an identity over the integers and survives specialization in every characteristic and commutative coefficient algebra. No division by k! is used in characteristic two. This also establishes the relevant Pfaffian minor-summation identity without a characteristic restriction.

In both cases we have a homogeneous degree-k object polynomial
  F(X)=sum_{S feasible} c_S X^S,     c_S nonzero,  X^S=prod_{i in S}X_i,
and the set of objects is the monomial support. Equal syndromes of different objects do not cause cancellation of their coefficients as polynomials, since the object monomials remain distinct. This distinction from signed numerical counts is essential. The empty object case k=0 is elementary.

## 2. Exact Pfaffian evaluation over an arbitrary finite-dimensional commutative F-algebra

We use a small explicit group algebra as the coefficient algebra, but the evaluator is more general.

Let R be a commutative unital algebra over F, of finite dimension L, with explicit multiplication and identity. An element u in R is a unit if and only if its multiplication operator mu_u:R->R is invertible over F. One direction is evident; for the other, solve mu_u(v)=1, yielding uv=1. Thus invertibility and inverses are computed by ordinary F-linear elimination in dimension L, including in algebras containing zero divisors or nilpotents.

Let M be a 2k by 2k alternating matrix over R: it has zero diagonal and M_ij=-M_ji, including in characteristic two. Let J_0 be block diagonal with k copies of [[0,1],[-1,0]], and form
  M(t)=M+t J_0,      t in F.
The Pfaffian Pf M(t) is an R-valued polynomial of degree at most k.

For each j=1,...,k, let P_j(t) be the Pfaffian of its leading 2j principal submatrix. Since the leading submatrix of J_0 has Pfaffian one, P_j(t) is monic of degree j over R. Therefore the F-linear multiplication matrix mu_(P_j(t)) is a polynomial matrix whose leading term is t^j I_L. Its determinant is a monic polynomial of degree jL over F. It has at most jL roots in F, independently of any nilpotents of R. Consequently at most
  B=L k(k+1)/2                                                        (3)
values of t make any of the leading principal Pfaffians a nonunit. Choose |F|>=B+k+1 so there are at least k+1 good, distinct values of t. If more room for other randomized tests is needed, enlarge F further.

At a good value, ordinary alternating congruence elimination along the prescribed consecutive pairs evaluates the Pfaffian. The first pivot is the leading two-by-two Pfaffian, a unit. For a pivot a=M_12, subtract the corresponding two-column/two-row couplings by a unit-determinant congruence. For remaining i,j the alternating Schur complement is
  M'_ij=M_ij + a^(-1)(-M_1i M_2j+M_2i M_1j).
The Pfaffian of M is a times the Pfaffian of the residual alternating block. This is the congruence identity Pf(C^T M C)=det(C) Pf(M), together with the block-diagonal Pfaffian identity. They are universal polynomial identities over the integers, so valid over any commutative algebra after specialization; the displayed elimination only uses a unit inverse. In particular an alternating characteristic-two matrix stays alternating: its diagonal remains zero, and its opposite entries are negatives (equal in that characteristic).

The next pivot is also a unit: by applying the same elimination restricted to any leading even principal block, the product of its consecutive pivots equals its leading Pfaffian. Inductively the next pivot is a unit quotient of successive P_j values. Thus every test at a good t succeeds. One need not precompute the symbolic P_j or their determinants. Try distinct values t, skipping one whenever a pivot is not a unit (test by multiplication-matrix Gaussian elimination). The bound (3) guarantees finding k+1 good values among at most B+k+1 candidates.

Compute the k+1 Pfaffian values by this exact elimination over R. Interpolate the degree-at-most-k polynomial at zero by scalar F Lagrange interpolation on the good t's, acting componentwise in R. Distinct field points give invertible scalar denominators, hence no further nonunit division. The resulting element is exactly Pf M, not a numerical approximation. The work is polynomial in k and L and in field-operation complexity; for an explicit multiplication table or a group algebra, naive multiplication and inversion suffice. Enumeration of only B+k+1 candidate scalars, not all of a possibly very large field, is enough.

This elementary regular-multiplication determinant trick removes the need for roots of unity, semisimplicity, a division-free Pfaffian black box, or a characteristic switch. It is also suitable for explicit commutative group algebras in the same prime characteristic as the syndrome.

## 3. Group-algebra residue features and their exact fingerprint evaluations

Use the coordinate residue indicator feature vector of degree at most h,
  Phi_h(s)_(J,a)=1[s restricted to J=a],
  J subset of {1,...,delta}, |J|<=h, a in GF(p)^J,                     (4)
including the unit. When h>delta use h=delta. This is a vector over F consisting of literal zeroes and ones. Its dimension is
  D_h=sum_{j<=h} binomial(delta,j) p^j.
Feature redundancies cause no problem; computations take place in the explicit D_h-dimensional coefficient space.

For a queried set J of syndrome coordinates, use the group algebra
  R_J=F[(GF(p))^J]
with basis e_b, multiplication e_b e_c=e_(b+c), and identity e_0. Its dimension is L=p^|J|. Use the same independent X_i as above, but replace each selectable coefficient X_i by X_i e_(g_i restricted to J) in the appropriate alternating matrix (1) or (2). For fixed chosen field values x_i, the Pfaffian evaluator yields the exact element
  sum_{S feasible} c_S x^S e_(s(S)|_J).
Its e_a coefficient is precisely the signed, randomly weighted feature sum for the condition s(S)|_J=a. This is coefficient extraction in an explicit algebra, not inference of counts from modular arithmetic. The group basis remains linearly independent even if char F=p. Alternatively, in characteristic coprime to p and with p-th roots of unity, a Fourier transform of scalar Pfaffians gives the same coefficients, but is unnecessary.

In particular, for each syndrome coordinate j one can compute the vector-valued polynomial evaluated at x
  Z_j(X)=sum_{S feasible: s_j(S)!=0} c_S X^S Phi_h(s(S)).               (5)
For a feature (J,a), if j is in J, the condition s_j!=0 is either identically satisfied or identically false on that feature. If j is outside J, sum the appropriate coefficients for J union {j} over the p-1 nonzero residues at j. Therefore evaluations of every Z_j(x) require only queried sets of size at most h+1. The unconditioned vector Z_all(X) has the same formula without s_j restriction and uses at most h coordinates.

The number and dimensions of all required algebras and feature coordinates are polynomial in the explicit input, D_h, delta, and p^(h+1). For example, calculate every subset J of size at most min(delta,h+1), with its complete p^|J| coefficient array. The total is D_(h+1), bounded polynomially in delta and D_h for fixed p (and the statement also holds directly using D_(h+1)). The evaluator of Section 2 works in each such algebra; choose the field size uniformly for their largest L. Exact operations use field coefficients, never hidden irrational or signed-count approximations.

More generally, for any linear functional u on the D_h feature vectors, one can evaluate its scalar fingerprint u^T Z_all(x), or u^T Z_j(x). An additive prescribed syndrome shift s_0 is incorporated by shifting the extracted residue coefficient labels, or multiplying the group algebra result by e_(s_0|_J). Deleting allowed edges or pairs is incorporated by setting their x_i to zero. Hence every such test remains within the same explicit graph or represented parity problem.

## 4. Acquiring the exact offzero feature span by randomized polynomial identity tests

Let
  V_nonzero=span_F {Phi_h(s(S)): S feasible, s(S)!=0},
  b=Phi_h(0).
Call the condition
  b not in V_nonzero                                                     (6)
the degree-h support-isolator condition over F. It is equivalent to the existence of a coefficient vector u with
  P(s)=u^T Phi_h(s),   P(0)=1,   P(s(S))=0 for every nonzero feasible syndrome.   (7)
This is exactly support separation, not a normalized low-variance approximate polynomial.

The full coefficient span of the vector polynomials Z_j in (5), over all coordinates j, is V_nonzero. Indeed each nonzero syndrome participates in some j; its object's distinct monomial has vector coefficient c_S Phi_h(s(S)) with c_S nonzero. Conversely every coefficient belongs to V_nonzero. This uses distinct selectable IDs and the Pfaffian formulas (1)-(2). It does not require knowing how many objects share a syndrome. When delta=0 the offzero span is simply zero.

Initialize W=0. Repeat D_h rounds; in each draw a fresh vector of independent uniform field edge/pair weights x=(x_i), and add every evaluated vector Z_j(x) to W by exact Gaussian elimination. At all times W is a subspace of V_nonzero, because every evaluation is a linear combination of the actual coefficient vectors. If W is a proper subspace, there is a linear functional u annihilating W but not some coefficient of some Z_j. Conditional on all previous draws, this u and j can be fixed for analysis. The polynomial u^T Z_j(X) is nonzero of total degree k. The elementary Schwartz-Zippel bound gives
  Pr_x[u^T Z_j(x)=0] <= k/|F|.
(For completeness this bound follows by induction in the variables, treating a polynomial as univariate in its last variable with a nonzero coefficient polynomial, and combining its degree bound on roots with the induction hypothesis.) Thus, conditional on an incomplete span, a fresh round increases the acquired dimension with probability at least 1-k/|F|. Since dimension is at most D_h, after D_h rounds the whole span is acquired except with probability at most
  D_h k/|F|.                                                           (8)
This is a union bound on the conditional failure events before full dimension; no independence of different vectors within a round is asserted.

If b belongs to W, then condition (6) is genuinely false in that field, since W is always contained in the true span. This is a certificate against existence of the chosen degree-h isolator, NOT against existence of a zero-syndrome object. If b does not belong to W, obtain a functional u annihilating W with u^T b=1 by exact field Gaussian elimination. With the probability (8), W is the full span and (7) holds. Otherwise this candidate is not asserted to be a global isolator. The witness verification below guarantees one-sided acceptance even in that case.

There is a more expensive witness-span version if actual basis objects, not only evaluated vector spans, are desired. Maintain W spanned by feature vectors of explicitly verified nonzero-syndrome feasible objects. Take a basis of the annihilator of W. For each such u and each coordinate j, test u^T Z_j(X) by random evaluation, and, upon a detected nonzero value, use the deletion self-reduction of Section 5 on this scalar polynomial. Its surviving nonzero monomial explicitly gives an object S with s_j(S)!=0 and u^T Phi_h(s(S))!=0, checked before adding Phi_h(s(S)) to W. This strictly increases dimension. At most D_h increments occur. If all tested polynomials vanish identically, the coefficient span is contained in W (the annihilator basis annihilates every coefficient), so W is complete. Random zero tests may stop prematurely; a union bound over at most polynomially many tests and extractions, with correspondingly larger field, bounds the probability. Any explicit witness basis obtained is sound, and if b lies in its span the no-degree-h-isolator certificate now has literal actual nonzero object witnesses. This alternative is not needed for the main time bound.

## 5. Target fingerprint and exact-object self-reduction

Given the functional u, form the scalar polynomial
  F_u(X)=u^T Z_all(X)
          =sum_{S feasible} c_S P(s(S)) X^S.                           (9)
If (7) holds, (9) drops exactly all nonzero-syndrome monomials. Its surviving zero-syndrome coefficients are c_S, since P(0)=1. Distinct monomials do not cancel. Thus F_u is nonzero exactly when a zero-syndrome feasible object exists. It is computable at any field weighting by Section 3, without enumerating the monomials.

Use fresh random field values for a test of nonvanishing. If evaluation is nonzero the polynomial is certainly nonzero. If it is a degree-k nonzero polynomial the probability of a zero numerical value is at most k/|F|. The following deletion self-reduction extracts an object without requiring a representable contracted parity matrix, and without a #P counting oracle.

Start with all selectable elements allowed, and require a detected nonzero fingerprint. Process elements in a fixed order. For each still allowed element i, test (9) on the remaining allowed set with i removed (set its variable and all previously deleted ones to zero; assign fresh independent random values to allowed variables). If a nonzero value is detected, delete i. Otherwise keep i. Under correct identity tests throughout, at least one surviving nonzero monomial always remains. Whenever an element is kept, deletion of it makes the polynomial identically zero at that stage, so every then surviving monomial contains it. Later deletions cannot create a new monomial, hence it remains necessary for every final surviving monomial. At the end the allowed set is exactly the support of one surviving monomial, all such monomials having size k. Distinct objects have different supports, so it is a single feasible object. This proof applies equally to parallel graph edges and to parity pairs.

If (u) really satisfies (7), that object has zero syndrome. On imperfect identity tests extra elements might remain, or a candidate may not be a zero-syndrome object if the acquired separator was incomplete. Therefore always verify the final allowed set from scratch: it must have exactly k elements, form a perfect matching of the original graph, or a basis of the original represented pair columns, and its exact GF(p) additive syndrome must equal zero. If a check fails, discard the candidate. This makes false acceptance impossible on any NO instance, even with incomplete span acquisition.

There are at most m+1 scalar nonvanishing tests, so the probability of any false-negative identity test on the valid-separator path is at most (m+1)k/|F|, including conditional adaptivity. Choose the field size, for example, larger than a fixed constant times k(D_h+m+1), and also satisfying (3) for the largest group algebra dimension and the optional witness-span budget if that version is used. Combining (8) with the self-reduction union bound gives success probability bounded away from one half on every YES for which (6) holds in that field, and amplification is immediate. Sampling uniform field elements can be done using exact integer rejection on a finite field representation; cap the repeated rejection per draw to make total failure probability smaller than the stated error slack. Failure of sampling never yields acceptance. Field-operation arithmetic is exact throughout.

A failure to acquire a separator or to reconstruct an accepted object is UNKNOWN without an additional measured promise. Under a promise that every YES in the contemplated class satisfies (6) at the supplied feature degree and field, this is an RP (or its quasipolynomial-time analogue) decision procedure. On NO inputs it cannot accept. No general promise of that kind has been proved.

## 6. Fields, rational isolation and explicit complexity

For a given finite base field F_0 (as in the parity problem), use an extension F large enough for (3) and the error bounds. Rank of a matrix of feature vectors over F_0 is unchanged under field extension; thus the support-isolator condition in that characteristic is unchanged. Parity bases are also unchanged under extension. If F_0 already large enough, no extension needed. Otherwise choose extension degree d minimally with |F_0|^d exceeding the required polynomial field-size threshold. Its size is at most |F_0| times that threshold, and if extension was needed this is polynomial in the threshold. One can construct an explicit degree-d irreducible polynomial even by enumerating monic degree-d polynomials over F_0 and testing irreducibility: the count of candidates is |F_0|^d, and the usual finite field criterion is X^(q_0^d)=X modulo the candidate and gcd of X^(q_0^(d/l))-X with the candidate equal to one for every prime l dividing d (q_0=|F_0|). Powers are computed by modular powering; factor the small degree by trial division if desired. This elementary construction has polynomial running time in that explicit threshold and field arithmetic. Standard faster finite-field methods can replace it. The Pfaffian algorithm never needs a multiplicative root of unity of order p.

For ordinary matching the feasible supports are independent of field characteristic, and a **rational** degree-h separator also gives a useful conditional route. Let V be the integer zero/one matrix whose columns are the nonzero-syndrome feature vectors (it need not be explicitly enumerated). Write r=rank_Q(V). If b is outside its column span over Q, some (r+1) by (r+1) minor of [V b], using r independent columns and b, is a nonzero integer Delta. Its absolute value is at most (r+1)^((r+1)/2) by the row norm determinant bound. All (r+1)-minors of V vanish identically over the integers. Thus for every prime l not dividing Delta, the augmented rank modulo l is at least r+1 but V's rank is at most r; b is still outside the column span. There are at most log_2 |Delta| <= (D_h/2)log_2 D_h distinct bad primes (take the trivial D_h=1 case separately). Trying more than this number of distinct primes guarantees encountering a good characteristic. These primes can be enumerated within a polynomial numeric bound, with no assumption about the unknown minor. For instance
  binomial(2n,n)>=4^n/(2n+1),   binomial(2n,n)<=(2n)^(pi(2n)),
because the exponent of a prime dividing the central binomial coefficient is at most floor(log_p(2n)) (each prime-power floor difference is zero or one). It follows for n>=4 that pi(2n)>=n ln2/ln(2n). Taking n=16(K+2)^2 supplies more than K primes below 32(K+2)^2, as the logarithm bound ln(32(K+2)^2)<=8(K+2) suffices. Here K can be an integer larger than the bound on bad primes plus one; use a polynomial sieve. In each chosen characteristic construct a suitable extension as above and run the acquisition/extraction. If the matching YES has a rational separator, at least one trial has the required field separator, and on that trial success probability is bounded below as in Section 5. No false acceptance in any other trial. Thus a rational support-separation promise suffices for the matching algorithm even without knowing a good characteristic or coefficient vector.

This characteristic-selection argument is NOT used to switch the underlying represented matroid across different characteristics: arbitrary matroids can change their bases under such a change. In the parity problem work over the actual representation's field and its extensions; the isolator promise there concerns that field. An independently verified integral representation preserving its bases in other characteristics could provide additional scope, but is not assumed here.

For fixed p, all the algorithms described use polynomial work in the explicit graph or represented pair problem, D_(h+1), p^(h+1), and the explicit field-operation bit length (with polynomial additional factors for prime selection and construction when needed). In particular fixed h yields a polynomial bound for polynomially many syndrome coordinates; h=O(log N) yields exp(O(log^2 N)) when the explicit graph, representation, and delta are polynomial in N. These bounds remain conditional on the chosen degree-h support separator on the YES class. This is not a subroutine for unsigned count of matchings; a Pfaffian coefficient is signed and mod a field, and arbitrary assignments cannot be presumed to give a nonnegative count or the squared-residual measure from the B4 tree count theorem. The distinct monomial polynomial identity is the essential source of the randomized support access.

## 7. Strict abstract controls and exact finite replay

**Positive connected large-support control.** Take k_0>=3 disjoint four-cycles initially, square i with cyclic vertices u_i,v_i,a_i,b_i. Add connector edges v_i--u_(i+1) cyclically. Each square has two adjacent terminals u_i,v_i, each incident to one external connector. In a perfect matching either zero or two terminals of a square are externally matched, because removal of exactly one leaves three vertices and their matching cannot leave through another connector. Thus the external edge decisions (two equal at each square) propagate around the entire ring. If all connectors are chosen, each square's residual a_i,b_i edge is chosen, giving a unique matching. If none is chosen, every square independently takes one of its two internal perfect matchings, giving 2^k_0 matchings. There are no other matchings.

Use k_0+1 syndrome coordinates. Assign a gate coordinate value one to both edges u_1v_1 and b_1u_1 (exactly one is chosen in either internal mode of square one, neither in external mode). For the auxiliary coordinate i assign one to u_i v_i, zero to other edges, adding to any gate label already specified. All connectors and residual a_i b_i edges have zero syndrome. This works over any of the syndrome fields. The exact reachable syndrome support is
  {0} union ({1} times {0,1}^k_0).
There is one matching per syndrome, including the unique zero matching. The degree-one indicator of the gate residue being zero separates the target although the syndrome dimension grows and the nonzero support is exponential. This is a connected abstract matching graph, not a native B2 embedding.

**Strict low-degree boundary.** Take k_0 disjoint four-cycles with two matching choices each and auxiliary syndrome label e_i on only one internal choice edge of square i. The exact reachable syndrome set is the full binary cube {0,1}^k_0 with unique zero object, inside GF(p)^k_0. On this binary cube every feature polynomial of coordinate degree h is an ordinary multilinear polynomial of degree at most h: a coordinate indicator for 0 restricts to 1-x_i, for 1 to x_i, and other residues to zero. On the cube, the zero-syndrome indicator is exactly prod_i(1-x_i). The multilinear representation on the binary cube is unique over every field by the subset triangular evaluation basis (or by induction on variables). Its coefficient of the full monomial is (-1)^k_0, nonzero in all characteristics. Thus any exact support isolator here has degree at least k_0, although the matching target itself is trivial by other methods. This rules out a universal low-degree separator theorem for this abstract family.

**Independent fixed exact arithmetic replay.** The accompanying JS uses finite fields GF(2^8) and prime fields GF(101), GF(1009), explicit group algebras on two coordinates of syndrome primes 2 or 3, and exact operations. It verifies 96 alternating matrices of sizes 2,4,6,8 by direct recursive Pfaffian expansion versus the unit-pivot ring interpolation, including group algebras of characteristic two and syndrome prime two (nonsemisimple). It verifies 80 four-row, five-pair linear parity systems by independent direct determinant-weighted subset enumeration against the group-algebra Pfaffian; there are 299 nonzero parity basis subset terms across these controls. On the fixed three-square gated graph, there are nine matchings and nine distinct syndromes, one zero, degree-one offzero feature rank four and augmented rank five; the signed fingerprint evaluation span recovers rank four. On the three-square full binary cube control, there are eight matchings and eight distinct syndromes, one zero, degree-one offzero and augmented feature ranks both four; the fingerprint span recovers rank four. In total 308 group-algebra interpolation calls, with 37 nonunit pivot candidates skipped, passed exactly. These finite tests are arithmetic replays under a predeclared seed, not a statistical empirical probability claim. The success guarantee in the theorem follows from the polynomial degree and the exact coefficient-span argument.

## 8. Interpretation

Combining exact support separation with algebraic matching gives access to large compatible object families even when a generic tree enumeration or counting procedure is not available. The verifier is the actual perfect matching or represented parity basis and its exact additive syndrome. Field size controls the probability of missing a nonzero polynomial; coefficient algebra size is limited by the chosen queried coordinate degree, not the full syndrome dimension. This is a conditional RP/QP route, including for parity over GF(2) with GF(2) side syndromes where Fourier semisimplicity would be unavailable.

There is no generic theorem that a useful degree-h separator exists, that a general physical inventory admits this particular verified object encoding, or that approximate/squared isolation can be inferred from these signed fingerprints. The full binary cube control shows a strict method limitation. The general fixed-gap B2 solver and universal NP inclusion remain open.
