# Small odd-prime resource fingerprints inside a characteristic-two group-algebra Pfaffian

Frozen 2026-12-28, C4. Pure abstract finite binary represented paired matroid, genuine actual signed integer count constraints. This extends the earlier exact coefficient/sparse-semigroup Taylor, cofinite multiplicative-character, odd-characteristic regular representation, and integer-valued fixed-divisor notes. The key is to keep the **matroid and Pfaffian in characteristic two**, while using an odd prime merely as a residue modulus for integer counts. A finite group-algebra coefficient bank then supports exact one-sided cofinite filtering with no requirement that a true profile attain the integer-lattice fixed-divisor minimum. The measured parameter is the rank of the actual integer resource difference matrix modulo the sampled prime. There is no generic small rank or arbitrary complexity inclusion.

## 1. Problem and exact small-prime witness survival

Actual labeled pairs (u_i,v_i), 1<=i<=L, have columns in F_2^d. A size-k subset I is feasible for the matroid if its 2k actual columns are independent over F_2. Each row j of an actual integer matrix A gives the true signed count

    c_j(I)=sum_{i in I} A[j,i].

The finite forbidden list F_j consists of signed integers; a subset is acceptable if c_j(I) differs from every v in F_j. Empty lists are allowed. Fix k; handle k=0 directly, and k>L or 2k>d as impossible. For an integer prime modulus p, define a more restrictive residue acceptance test

    c_j(I) mod p != v mod p for every j,v in F_j.              (1)

Every residue-acceptable subset is truly acceptable. A truly acceptable subset may be erased by a modular collision. There are no false acceptable profiles introduced by this direction of filtering.

Fix any true acceptable independent size-k witness, if one exists. Its nonzero integer product

    D_I=product_j product_{v in F_j} (c_j(I)-v)

has finitely many distinct prime divisors. If M_j=max_i |A[j,i]|, then

    # distinct prime divisors of D_I
      <= sum_{j,v in F_j} log_2 max(1, |c_j(I)-v|)
      <= B_bad := sum_{j,v in F_j} ceil(log_2(1+k M_j+|v|)).    (2)

This bound is derived from the actual input and is polynomial in its binary encoding length. It is valid for negative counts, negative forbidden values, zero-row magnitudes, and factors of absolute value one. If no factors are present, directly use ordinary binary matroid parity; if all factors in an accepted witness have absolute value one, it survives every prime.

Choose a pool of H distinct odd primes with H>=1 and H>B_bad/eta for a desired error eta>0 (if B_bad=0, one prime suffices). Sample uniformly from this pool. The fixed witness fails (1) exactly when p divides D_I. Consequently it survives with probability at least 1-eta. The analysis uses only one fixed true witness and does not assert simultaneous injectivity of all counts. This suffices for existential decision and verified witness production.

### Deterministic polynomial-size prime stock

There is an elementary prime abundance lower bound sufficient to acquire the pool by a sieve. For even x=2n,

    binom(x,x/2) >= 2^x/(x+1).

The exponent of any prime q in that central binomial coefficient is at most floor(log_q x), since each prime-power term of the factorial exponent difference is zero or one. Therefore that prime's full factor is at most x. It follows that

    x^{pi(x)} >= binom(x,x/2),
    pi(x) >= (x-log_2(x+1))/log_2 x.

Let R=H+4, x=16 R^2. Then x-log_2(x+1)>=x/2 and log_2 x<=4R, so pi(x)>=2R, more than enough odd primes. Sieve up to x and retain any H. This is polynomial in H and the input bit lengths and inverse eta, not in the numeric range of the actual counts. More generally one can sieve a larger polynomial-size stock and retain only primes satisfying a verified measured rank bound below. As long as the retained pool still has >B_bad/eta distinct primes, uniform sampling has the same witness-survival guarantee, even though selection is input-dependent. The divisor bound is absolute and applies to every such pool. If too few suitable primes are found, this is a failed acquisition/UNKNOWN, not a general lower bound.

## 2. Actual residue rank acquisition; no rational-denominator problem

For each sampled odd prime p, compute over F_p the actual row difference matrix

    a_j=A[j,0] mod p,
    D=A mod p - a 1^T.

If L>0, all entries and offsets are defined. Take any exact row-space basis B of rank r_p over F_p and solve D=T B. Verify equality and row independence, using Gaussian elimination over F_p. One may use actual independent rows or row-reduced combinations. The computation is not the production of an odd-characteristic representation of the matroid. It concerns only a separate bank of integer count rows. For every actual size-k subset,

    sigma(I)=sum_{i in I} B[:,i] in (F_p)^{r_p},
    c_j(I) mod p = a_j k + T[j,:] sigma(I).                    (3)

The alphabet G=(Z/pZ)^{r_p} is an additive group. Define a Boolean test on its entire finite dictionary,

    h(g)=1 iff all (a_j k+T[j,:]g) differ mod p from every v in F_j.

Thus h(sigma(I)) is precisely (1). Build it by direct exact residue checks for every g in G. There is no integer-range enumeration and no denominator issue from a rational count basis: rank is computed fresh modulo p. An actual integer difference matrix of rational rank r has mod-p rank at most r (all larger integer minors are identically zero), but mod-p rank can be strictly smaller. The latter may lower the measured computational cost. If r_p=0 then G is the trivial one-element group and h is a constant actual residue test.

## 3. Binary representation and group-algebra Pfaffian

Let K=F_{2^s} be a sufficiently large binary extension. Its characteristic is **two**, regardless of the odd resource modulus p. Let

    R=K[G]

be the finite commutative group algebra with basis e_g, g in G, addition coefficientwise, and multiplication e_g e_h=e_{g+h}. Its multiplicative identity is e_0. It has dimension |G|=p^{r_p} over K. We do not need p-th roots of unity in K or a characteristic-p Pfaffian. All operations are directly exact in this group algebra. In particular, e_g is a unit with inverse e_{-g}; representing signed residues is automatic.

Set n=2k. Choose P in K^{n x d} and actual distinct item markers t_i in K independently and uniformly. For symbolic identities, regard them as indeterminates. Project the actual binary columns u_i,v_i to U_i=P u_i and V_i=P v_i, using the usual embedding F_2 into K. Define the alternating matrix over R

    M = sum_{i=1}^L t_i e_{B[:,i]}
                        (U_i V_i^T - V_i U_i^T).

Its diagonal is zero; in characteristic two the sign becomes plus. The Pfaffian minor-summation polynomial identity gives

    Pf M = sum_{|I|=k} det(P C_I) t_I e_{sigma(I)},
    t_I=product_{i in I} t_i,                               (4)

where C_I consists of the two actual ordered columns of each chosen item. This multilinear identity over commutative rings follows either by expanding the Pfaffian or by the divided exterior-power identity for the sum of decomposable bivectors over the integer polynomial ring and then reducing. It remains valid even if R has zero divisors. The distinct marked monomials are important.

For each group element g, let W_g be the coefficient of e_g in (4). Its evaluations over K can be recovered using **unit-pivot determinant** rather than assuming a general Pfaffian elimination division is safe over R. Introduce z and compute

    D(z)=det(I_n+z M) in R[z]/(z^{n+1}).

Every pivot in ordinary row elimination is a unit: its reduction modulo z is 1, and lower/upper off-diagonal entries reduce to 0. Inductively elimination yields the same identity reduction on the remaining Schur matrix. An element of form 1+w with w in the nilpotent ideal (z) has inverse sum_{j=0}^n (-w)^j, which is exact in this ring. Therefore elimination uses no nonunit pivot, regardless of zero divisors of R. The product of these pivots is D(z), with no row swaps needed. Its z^n coefficient equals det M.

The alternating determinant identity gives det M=(Pf M)^2. Since R has characteristic two and is commutative,

    (sum_g W_g e_g)^2 = sum_g W_g^2 e_{2g}.

Multiplication by 2 is a permutation of the finite group G because p is odd. Thus each W_g^2 is exactly the coefficient of e_{2g} in the computed z^n coefficient. No collision or cross term survives; the choice of odd prime is essential here. Frobenius square root in K is unique, and yields W_g after evaluating P,t. Explicitly for K=F_{2^s}, the square-root power is 2^{s-1}. Even if R is not a field, the finite group doubling map and coefficient Frobenius give an automorphism on R, which establishes the extraction without factorizing R.

Contract with the actual Boolean residue test:

    S_p(P,t)=sum_{g:h(g)=1} W_g
       = sum_{|I|=k: h(sigma(I))=1} det(P C_I) t_I.             (5)

This is the genuine binary projected matroid polynomial filtered by the more restrictive actual residue condition. A dependent actual binary set has identically zero determinant after any P. An independent actual set has a P mapping its chosen columns to the identity, so its determinant is not the zero polynomial. Distinct subsets have distinct marker monomials, even if all their resource profiles coincide. Therefore (5) is identically nonzero if and only if an actual residue-acceptable independent size-k subset exists.

Its total degree in P and t is at most 3k (2k for determinants, k for markers). A nonzero evaluation is one-sided sound; if the polynomial is nonzero, independent uniform sampling over K gives zero probability at most 3k/|K| by the elementary polynomial root bound over a finite field. Formal coefficient extraction via the determinant square and Frobenius is exact evaluation of (5); the degree bound is for the original Pfaffian polynomial and not for the intermediate determinant.

## 4. Combined result, measured complexity, and witness verification

The random prime is for integer counts, the binary extension sample is for matroid projection/unique marked terms. If a truly acceptable independent subset exists, select any fixed one. With probability at least 1-eta over the chosen prime it remains residue-acceptable. Conditional on such a prime, the polynomial (5) is nonzero, and the field sample succeeds with probability at least 1-eta if |K|>=3k/eta. If no truly acceptable independent subset exists, every p and P,t yields zero. Thus this is one-sided randomized decision on the actual cofinite predicate, with failure at most 2eta for a yes-instance. Amplification by independent prime and field choices is immediate. A field of characteristic two and size a power of two within a factor of two of the needed bound exists; find a monic irreducible polynomial by finite enumeration and standard exact irreducibility checks if desired (its candidate count is at most the polynomial field-size bound), or use a verified given field.

The group-algebra determinant ring has dimension (2k+1)p^{r_p}. Naive coefficient arithmetic and the unit-pivot elimination above are polynomial in k,p^{r_p}, L,d, the actual count matrix/forbidden-list encoding, and the binary field arithmetic. The chosen primes are polynomially bounded in the input bit length and inverse error, regardless of huge signed count magnitude. Thus:

* If every sampled prime has measured resource rank r_p=O(log N), where N is the input encoding size, and primes are polynomially bounded, the algorithm is randomized quasipolynomial (N^{O(log N)}).
* If r_p is bounded by a constant and the prime bound is polynomial, the algorithm is randomized polynomial.
* If those measured rank bounds hold only on a verifiably acquired sufficiently large prime pool, sample that pool with the same divisor argument; no need for all primes to have low rank.
* Neither a low resource rank nor a sufficiently large cheap-prime pool is guaranteed on general data. Runtime may be exponential. This is not an NP inclusion assertion.

For witness recovery, keep a prime with a preceding positive evaluation, and all count basis rows/offsets and the residue test fixed. Try excluding each actual item, testing (5) on the remaining dictionary with independent fresh field samples amplified to per-call failure at most eta/(L+1). If the sampled evaluation is nonzero, exclude that item. Otherwise keep it for now. With probability >=1-eta all L tests at their adaptively determined fixed subinstances are correct (conditional fresh randomness plus union bound). On that event the final set is inclusion-minimal for existence of a residue-acceptable independent k-subset, hence has exactly k items and is itself one. No need for an exponential forced-in inclusion-exclusion. Crucially this argument relies on true decision monotonicity of exclusions under correct tests, not monotonicity of a numerically sampled polynomial, which need not hold under further exclusions. Verify final cardinality, actual F_2 column rank, and every original signed integer count against the original forbidden lists. If any check fails, return UNKNOWN/retry. No invalid witness is accepted. The prime-survival error and fresh field errors are separately bounded. The initial positive result itself already entails existence of a real subset by (5) and residue soundness.

Compared with earlier methods, this offers a second exact tradeoff. Sparse multiplicative character expansion may be attractive for few forbidden factors even with very large resource rank. The integer-valued fixed-divisor Taylor method may be attractive at low total degree when a known normalized valuation stratum is attained. Here the cost is p^{r_p}; no valuation-stratum condition, and the number of forbidden values affects the polynomial prime stock size and per-profile checks but not a separate exponential factor 2^f. Taking the fastest verified method is legitimate with their individual error and parameter conditions.

## 5. Strict finite actual binary controls

Use the genuine Fano-containing binary column dictionary of pairs in F_2^4, written as bit masks:

    [(3,5),(6,8),(1,2),(4,7)].

The restriction to masks 1 through 7 is the rank-three Fano plane, so an odd-characteristic regular matroid representation cannot be silently substituted. Of all six size-two item subsets, the only independent ones are {1,2} and {1,3}, using zero-based item names. All tests below preserve this actual representation.

### 5.1 Escaping the fixed-divisor failure

Take A=[0,0,4,5] and forbid 0,1. The true counts of those independent subsets are 4 and 5. Both are acceptable. The previous integer-valued polynomial q(c)=c(c-1) has global lattice fixed-divisor valuation lambda=1 but these two accepted counts both have valuation 2; that previous minimum-stratum test retains neither. Here p=3 retains count 5, p=5 retains count 4, and p=7 retains both. This is a strict genuine rescue of an earlier method's failure, without changing the matroid or its actual acceptable predicate.

### 5.2 Bad-prime failure is one-sided, not impossible

Take A=[0,0,6,7], forbid 0,1. Both actual independent sets are acceptable. Prime 3 erases both, since 6 is congruent to 0 and 7 to 1. Prime 5 retains count 7 and prime 7 retains count 6. A negative result for one prime is deliberately not an exact NO certificate, and the random-prime guarantee is necessary. This is a separate strict control against overclaiming deterministic preservation at every prime.

### 5.3 Huge signed coefficients

Let M=2^80, A=[0,0,-M,-3M], forbid 0,-M. The first independent subset is truly forbidden and the second acceptable. Prime 3 erases the acceptable one; primes 5,7,31 retain it. All signed residue counts are computed by exact integer reduction, not floating point. Prime size is independent of 2^80.

### 5.4 Actual rank reduction modulo a small prime

Take the three actual count rows

    [0,3,4,6],
    [0,0,3,-6],
    [0,9,21,0],

and forbidden lists respectively {7},{2},{9,12}. The third row is three times the sum of the first two, so actual rational rank is 2. The actual residue difference rank drops to 1 at p=3 (the second and third rows vanish modulo 3), and equals 2 at p=5,7. Both independent subsets are forbidden in the original problem, the former by count 7 and the latter by count 9? The latter's first count is 9, second count -6, third count 9; hence the latter is forbidden by the third-row value 9. The former has first count 7. All modular tests reject. This demonstrates actual rank acquisition and exact no-false-positive behavior even with rank drop; the earlier yes-controls supply the witness-survival example.

## 6. Immutable finite exact replay and scope

Standalone exact JavaScript, no dependencies:

    c4-abstract-binary-pair-small-odd-prime-residue-group-algebra-characteristic2-determinant-GF32-Fano-cofinite-filter-replay-20261228.js

Uses the same fixed GF32 projection and actual item sample as the prior fixed-divisor control: P rows [21,13,22,11], [15,23,23,22], [6,24,6,24], [29,30,23,20], t=[11,20,11,8]. All 31 nonzero inverses are verified in the field with reduction polynomial x^5+x^2+1.

For each of the 13 predeclared prime/case combinations, compute exact actual residue row bases and verify all original A mod p identities, construct the characteristic-two finite group algebra, compute the full determinant unit-pivot coefficients, recover Pfaffian coefficients by residue doubling and square roots, and contract. Independently enumerate all six size-two pair subsets, compute each actual determinant directly, verify original residue admissibility and true count soundness, and compare every group-algebra coefficient to the direct sum. The retained group-algebra coefficient test counts sum to

    (3+5+7)+(3+5+7)+(3+5+7+31)+(3+25+49)=153.

All exact tests pass. Contracted results in the stated fixed sample:

* higher-valuation case p3/p5/p7 = 17/8/25; 1/1/2 actual retained witnesses;
* bad-prime case p3/p5/p7 = 0/17/8; 0/1/1 witnesses;
* huge signed case p3/p5/p7/p31 = 0/17/17/17; 0/1/1/1;
* rank-drop case p3/p5/p7 = 0/0/0; rank1/2/2, no witnesses.

These finite controls verify exact arithmetic implementation on true finite nongraphic binary pairs; they do not establish the general random prime bound by experiment. Sections 1–4 prove the latter. This is an abstract finite paired-matroid computational result, not a generic SAT algorithm, not a general claim on input resource rank, not a separation of complexity classes, not a statement about high-girth lift distribution, and not an arbitrary solver lower bound. It distinguishes the roles of the odd residue modulus and binary field rigorously, thereby preserving binary representability.
