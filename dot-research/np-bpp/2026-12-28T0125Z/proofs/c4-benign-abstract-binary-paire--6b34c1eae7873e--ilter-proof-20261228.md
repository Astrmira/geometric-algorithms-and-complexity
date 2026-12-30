# Integer-valued fixed divisors in the binary paired-matroid Taylor jet: low total degree despite an enormous common 2-adic valuation

Frozen 2026-12-28, C4. This is pure abstract finite linear algebra and arithmetic on genuine binary represented paired items. No new SAT stock, no optimizer tuning, no hidden source labels, and no universal complexity or separation claim. It extends the earlier capacity/count-basis Pfaffian, determinant unit-pivot Taylor jet, and formal characteristic-two cofinite-filter notes. The new mechanism is an **integer-valued polynomial normalized by its fixed divisor**, not the earlier formal product of multiplicative characters. It eliminates the numerical size of a large common power of two, provided that the desired actual independent profile attains the measured fixed-divisor valuation. This proviso is indispensable; §5 contains a strict failure control. A complete exact algorithm for arbitrary cofinite predicates at small forbidden cardinality alone is not implied.

## 1. Actual paired items and their integral count coordinates

Let the actual item dictionary consist of L pairs (u_i,v_i) of columns in F_2^d, with their given labels. A size-k subset I is independent when the 2k actual columns are linearly independent over F_2. We seek such a subset satisfying finitely many signed integer cofinite count conditions. For row j of an actual integer resource matrix A, the count is

    c_j(I) = sum_{i in I} A[j,i],

and it is acceptable when it avoids the finite integer forbidden list F_j. Empty lists are allowed; remove repeated values if desired. Fix k first. The total number of forbidden factors is f = sum_j |F_j|. No assumptions on the signs, magnitude, or bit-length of integer counts beyond finite binary encoding. Edge or item identities are retained; no change to the actual represented binary matroid.

Choose integer reference offsets a_j, for example A[j,0] when L>0. Let D=A-a 1^T. An independent integer row basis B with r rows and an integer coefficient matrix T satisfying D=T B gives

    A = T B + a 1^T,
    sigma(I) = sum_{i in I} B[:,i] in Z^r,
    c_j(sigma) = a_j k + sum_h T[j,h] sigma_h.            (1)

One acquisition is the row lattice basis of D from integer normal forms. A useful refinement is to use a basis of the **saturation** (span_Q(rows D)) intersect Z^L, rather than the possibly proper row-generated lattice. Standard exact integer kernel/Smith or Hermite linear algebra supplies such a basis with polynomial bit encoding; rows of D belong to that lattice and therefore their coefficients in its basis are integral. Concretely one may find an integer matrix of independent rational annihilator equations for the row space of D, then compute the full integer kernel lattice of those equations. Verify B integral, rank r over Q, original row span equal, and equality D=T B with integer T by exact arithmetic. Only those identities, not the particular normal-form method, are needed by the theorem.

The choice matters because the normalization below ranges over all integer coordinate vectors sigma, not merely attainable size-k subsets. A saturated row basis often avoids losing a large common factor of actual counts from the coordinates. Any verified integral representation (1) is valid. For a fixed saturated lattice the basis changes are unimodular and the fixed divisor below is invariant under these changes. No claim that attainable profiles fill the ambient lattice is made.

The r=0 case simply has constant counts c_j=a_j k and can be tested directly. The k=0 case is the actual empty subset, likewise direct. If 2k>d or k>L, there is no independent size-k subset. Otherwise assume k>=1.

## 2. Integer-valued polynomial basis and the exact fixed divisor

Define over the integers

    q(sigma) = product_{j} product_{v in F_j} (c_j(sigma)-v).       (2)

Its total degree is at most f. It is zero at an integer profile if and only if some forbidden count occurs. If it is the zero polynomial, the product vanishes identically: every integer coordinate profile is unacceptable. This case is detected exactly below (or directly by checking zero factors). For f=0 the product is 1.

For a signed integer x and a nonnegative integer b, use the generalized polynomial binomial coefficient

    binom(x,b)=x(x-1)...(x-b+1)/b!,    binom(x,0)=1.

It is an integer, including for negative x, by binom(-n,b)=(-1)^b binom(n+b-1,b) for n>=1. For a multi-index beta=(beta_1,...,beta_r) put

    b_beta(sigma)=product_h binom(sigma_h,beta_h),
    |beta|=sum_h beta_h.

The rational polynomials b_beta with |beta|<=f form a basis of the space of total-degree-at-most-f polynomials: the leading monomial is sigma^beta/product beta_h!, and the remaining monomials have smaller total degree. Thus q has a unique expansion

    q(sigma)=sum_{|beta|<=f} gamma_beta b_beta(sigma).            (3)

**Finite difference lemma.** Every gamma_beta is integral, and the exact formula is

    gamma_beta=(Delta_1^{beta_1}...Delta_r^{beta_r}q)(0)
      =sum_{0<=alpha<=beta} (-1)^{|beta-alpha|}
           [product_h binom(beta_h,alpha_h)] q(alpha).          (4)

Here Delta_h q(sigma)=q(sigma+e_h)-q(sigma). To prove the formula, the polynomial identity Delta binom(x,b)=binom(x,b-1) for b>=1, and Delta 1=0, shows that applying the indicated differences to b_eta and evaluating at zero is 1 exactly when eta=beta and 0 otherwise. This yields the first equality. Expansion of iterated differences gives the second. Thus the coefficients in (3) are integer combinations of explicit integer evaluations, with no division ambiguity. Conversely, every q(sigma) on the whole integer lattice is an integer linear combination of the gamma_beta by integrality of generalized binomial coefficients.

**Fixed-divisor lemma.** Let q not be identically zero. The positive greatest common divisor of all its evaluation values q(sigma), sigma in Z^r (zeros ignored), equals the positive greatest common divisor of its finitely many nonzero coefficients gamma_beta.

Proof: Let g be the latter gcd. By (3), g divides every evaluation. Let g' be the evaluation gcd. By (4), g' divides every coefficient. Both positive integer divisibility directions give equality. This uses neither the sign nor the range of sigma, and the finite difference grid already suffices to determine the same gcd. Equivalently for any prime, the minimum p-adic valuation of nonzero coefficients equals the minimum of all nonzero integer evaluation valuations.

For characteristic two define

    lambda = min_{gamma_beta != 0} nu_2(gamma_beta).             (5)

The fixed divisor lemma gives

    lambda = min_{sigma in Z^r:q(sigma)!=0} nu_2(q(sigma)).       (6)

Indeed all evaluations are divisible by 2^lambda; at least one evaluation is not divisible by 2^{lambda+1}, since otherwise (4) would force that higher divisibility on every coefficient. The attaining integer vector need not be an actual attainable profile. Formula (6) is an exact global lattice minimum, not a bound on the existence of any acceptable independent subset.

Normalize over the integers first:

    epsilon_beta = (gamma_beta / 2^lambda) mod 2 in F_2.          (7)

Then at every signed integer sigma,

    filter(sigma) := sum_beta epsilon_beta b_beta(sigma) mod 2
      = (q(sigma)/2^lambda) mod 2
      = 1 iff q(sigma)!=0 and nu_2(q(sigma))=lambda.             (8)

Division in (7) is integer exact division **before** any reduction to a binary field. The binomial coefficients in (8) are integers, not division by factorials in characteristic two. A forbidden profile q=0 yields filter=0. Every admissible profile with valuation strictly greater than lambda also yields 0. This is a precise valuation-stratum filter, not a full cofinite filter.

The computational shape is important. The number of coefficients is J=binom(r+f,f). Evaluate q(alpha) at every nonnegative integer grid point |alpha|<=f. Formula (4) then computes all gamma_beta with at most J^2 elementary grid accesses and polynomial factors in r,f. Bit length is polynomial in the input integer sizes, f, log(k+1), and log(r+f+1). To see this, at such alpha each linear factor has absolute value bounded by |a_j|k + f max_h |T[j,h]| + |v|, so multiplying f factors costs polynomially many bits; the total absolute finite difference summation weight is 2^{|beta|}<=2^f. Integer valuation and division use bit operations on these coefficients, not a data structure of size 2^lambda. The possibly large numerical scale 2^lambda contributes only its ordinary binary bit length. Formula (4) also handles constant and identically zero cases exactly.

One may normalize by the full positive fixed gcd instead of 2^lambda; its odd part is invisible in (8). The proof above uses the power of two to state the exact filter.

## 3. Contraction with the true binary marked Taylor jet

Work over a sufficiently large finite extension K=F_{2^s}. Choose a random projection P of shape 2k by d with entries in K and random item markers t_1,...,t_L in K. For symbolic identities they are indeterminates. Let p_i=P u_i and p'_i=P v_i. For formal variables Z=(Z_1,...,Z_r), define

    M(Z) = sum_i t_i product_h (1+Z_h)^{B[h,i]}
                     (p_i p'_i^T - p'_i p_i^T).                (9)

All exponentiation is in a truncated formal power series ring at Z=0; a signed integer exponent is valid because 1+Z_h is a unit. The matrix is alternating (its diagonal is zero even in characteristic two), and the Pfaffian minor expansion is

    Pf M(Z)
      = sum_{|I|=k} det(P C_I) product_{i in I} t_i
                           product_h (1+Z_h)^{sigma_h(I)}.      (10)

Here C_I contains the two actual columns of each selected item, in a fixed common order. This is the exterior-algebra/Pfaffian expansion, valid as an integer polynomial identity and hence in characteristic two. In detail one expands the kth divided exterior power of the sum of decomposable marked bivectors; repeated use of one pair yields zero, each k-element pair subset contributes precisely the corresponding top determinant. Equivalently this is the usual Pfaffian minor-summation identity. If C_I was dependent over F_2 then det(P C_I) is identically zero under every projection. For independent C_I one can choose P mapping its columns to the standard basis, so that determinant is a nonzero polynomial in the entries of P.

For every signed integer exponent n, the formal identity

    (1+Z)^n = sum_{b>=0} binom(n,b) Z^b

holds integrally and then in K. For n<0 it is the expansion of an integral unit inverse; no modular inversion of b! is used. Therefore the coefficient G_beta of Z^beta in (10), for |beta|<=f, is exactly

    G_beta = sum_{|I|=k} det(P C_I) t_I b_beta(sigma(I)) mod 2,
    t_I=product_{i in I}t_i.                                    (11)

Computing these coefficients only requires the previous verified total-degree Taylor jet. For completeness, use the ring

    R=K[z,Z_1,...,Z_r]/(z^{2k+1}, all Z-total-degree > 2f).

Compute det(I_{2k}+z M(Z)) in R. Every pivot is 1 modulo z: initially this is obvious, and unit Gaussian elimination preserves the remaining Schur diagonal congruence to 1 and off-diagonal congruence to 0. Each pivot inverse is the finite geometric series through z-degree 2k. Thus no division by a nonunit and no alternating-pivot assumption is needed here. The top z^{2k} coefficient equals det M(Z) in the retained Z ring. Because M is alternating,

    det M(Z) = (Pf M(Z))^2.

In characteristic two the square has no cross terms; the terms with doubled multi-index 2 beta, |beta|<=f, are exactly the squares G_beta^2, all retained. Frobenius square root in K is a bijection, yielding G_beta after evaluation of P,t. In particular, truncating the input Z series to total degree 2f is safe, since multiplication cannot lower a nonnegative series total degree. A signed integer exponent's unit inverse can be computed in this finite ring by finite geometric inversion and binary powering using its actual bit length.

Now contract the recovered jet with the normalized integer coefficients:

    S(P,t) = sum_{|beta|<=f} epsilon_beta G_beta
       = sum_{|I|=k: q(sigma(I))!=0, nu_2(q(sigma(I)))=lambda}
                      det(P C_I) t_I.                         (12)

The second identity follows from (8) and (11). This is a formal polynomial identity in the projection and marker variables. A forbidden profile is absent, and a higher-valuation acceptable profile is also absent. Different size-k subsets have different squarefree t_I monomials, so there is no cancellation between distinct selected sets even if their count profiles are equal or their determinants coincide. Thus S is identically nonzero precisely if an independent actual k-pair subset attaining the lambda stratum exists. This does not rely on an odd-characteristic representation of a binary matroid.

The total degree of S in P,t is at most 3k: determinant degree 2k, marker degree k. The square-root evaluation above is exact evaluation of that formal S polynomial, not a larger-degree surrogate. On independent uniform field samples, the root-count/Schwartz-Zippel bound gives false zero probability at most 3k/|K| when S is nonzero. If the stratum is empty, the evaluation is always zero. Choose s with |K| polynomial in k, the desired failure inverse, and any finite adaptive query budget. Standard binary arithmetic after constructing any irreducible polynomial of degree s, or a verified supplied extension, meets this bit bound. No dependence on the huge count magnitude except through integer input bit lengths, powering, and normalization.

The determinant ring has (2k+1)binom(r+2f,2f) monomials. Dense elementary ring arithmetic is polynomial in that count, the actual paired inventory size, and input bit lengths. Together with (4), this gives exact field and integer computations of complexity polynomial in this measured jet volume. If that volume is quasipolynomial or polynomial in the actual input size, so is the corresponding randomized decision algorithm (for the lambda-stratum problem). For example, fixed r and f polynomially bounded give a polynomial volume; a bounded f and polynomial r likewise. No such bound is asserted for an arbitrary count bank.

### Self-reduction and error direction

A nonzero sample in (12) is one-sided evidence of an actual independent acceptable subset in that stratum. With the same sample, keep the original k, B,T,a,F_j, lambda and filter throughout. For an item not yet decided, recompute the evaluation after restricting to subsets not containing it; simply zero its marker, or remove its term from (9). If the resulting evaluation is nonzero, discard the item permanently. If it is zero, retain the item. Retaining a term without forcing it is enough for the standard minimal-support deletion argument: after scanning all items, the current evaluation is nonzero and every remaining item is necessary for that nonzero evaluation. More explicitly, if removal of item i gave zero when first tried, and subsequent other deletions occur, it is possible that removal of i would later become nonzero due to cancellation. To avoid relying on a false monotonicity of numerical evaluations, use the exact coefficient splitting S = S_excluded + S_included with the original fixed sample. For the included restriction, subtract the excluded sub-evaluation from the parent and maintain both forced-in and forced-out restrictions. This can be implemented by inclusion-exclusion over forced items but would increase the cost exponentially, so use the following alternative with a polynomial number of fresh one-sided tests.

For decision/self-reduction, restrict the ground set by exclusions. Repeatedly test deleting each item on the current set using fresh amplified random evaluations, with failure probability <=delta/(L+1) per test. If a deletion returns nonzero, make it. If all tests are correct, a rejected exclusion means no stratum witness on that smaller ground set; this structural property persists under future deletions. The final nonempty witness-preserving set is inclusion-minimal for independent size-k acceptable subsets, hence has exactly k items and is itself a witness. The initial positive test can use the same amplified bound, and adaptively conditioned on each previous history, the fresh random sample bound applies to the new fixed ground set. A union bound covers the L+1 tests. All filters and lambda are held fixed so the algorithm never silently changes its target stratum. Verify the final cardinality, original binary rank, all original signed counts and the exact valuation of q by adding the valuations of its nonzero factors (or direct BigInt product). If verification fails, return UNKNOWN; no invalid witness returned. This is polynomially many times the measured jet cost and has the quantified one-sided survival guarantee. For a fixed sampled polynomial, the formal distinct monomials already prove that any returned nonzero evaluation represents some true subset; fresh tests here protect minimality, not soundness.

## 4. Exact tiny strict enormous-common-divisibility control

Use the actual four binary pairs in F_2^4, columns given as bit masks:

    i=0: (3,5)
    i=1: (6,8)
    i=2: (1,2)
    i=3: (4,7).

The seven nonzero masks 1,...,7 are present in the first three binary coordinates, giving a restriction isomorphic to the Fano plane, so this binary representation cannot in general be replaced by an odd-characteristic regular representation. For k=2 the only actual independent pair subsets are {1,2} and {1,3}; this follows by direct binary Gaussian checking of the six possible pairs of pairs. In both cases the actual four columns span F_2^4. The control is abstract finite matroid data, not a cubic SAT inventory.

Let M=2^80, and take a single actual count row

    A=[0,0,M,3M],
    B=[0,0,1,3], T=[M], a=0,
    F_1={0,M}.

B is the primitive saturated basis of the rational count direction. Thus q(sigma)=M^2 sigma(sigma-1)=2M^2 binom(sigma,2). The only nonzero coefficient in (3) is gamma_2=2M^2, and lambda=161. The normalized filter is simply binom(sigma,2) mod2. The independent subset {1,2} has sigma=1 and is forbidden. The independent subset {1,3} has sigma=3 and q=6M^2 whose valuation is exactly 161. It is retained.

By contrast, the previous formal multiplicative filter has order at that same accepted profile equal to

    2^{nu_2(3M-0)} + 2^{nu_2(3M-M)} = M+2M=3*2^80.

The fixed divisor jet has total degree just f=2, exactly three one-dimensional Taylor coefficients; the determinant uses doubled degree 4. This is strict algebraic improvement by many orders of magnitude in a genuine nongraphic binary representation. It does not reason by reducing those forbidden integers modulo a small field, which would conflate them, nor by dividing inside characteristic two.

A signed counterpart uses B=[0,0,-1,-3], T=[M], a=-2M, and forbidden values -4M,-5M. At k=2 the count is -4M+M sigma, and q(sigma)=M^2 sigma(sigma+1). Its fixed divisor has the same lambda=161 and normalized coefficient support {1,2}; sigma=-1 forbidden, sigma=-3 retained. This checks negative counts, negative binomial inputs, negative offsets, and exact unit powers.

## 5. Strict limitation and a dependent-row control

On the same actual represented stock, take the primitive actual count row B=A=[0,0,4,5], T=1, a=0 and forbid 0 and 1. Then q(sigma)=sigma(sigma-1)=2 binom(sigma,2), so the exact integer lattice fixed-divisor valuation is lambda=1. Both true independent sets are acceptable: they have sigma=4 and 5, q=12 and 20 respectively, both valuation 2. Neither attains the lattice minimum. The normalized filter gives zero on both. Thus a negative result in the normalized stratum **does not** certify there are no acceptable independent sets. The method alone cannot find a higher-valuation witness, and simply dividing by another factor of two would be invalid because not all gamma_beta have that divisibility. Even in a saturated row-basis representation the actual attainable profile set can miss the integer lattice minimum.

A nontrivial signed dependent summary example uses two integral coordinate rows

    B0=[0,3,4,6], B1=[0,1,-3,2],
    T=[[2,1],[-3,4],[1,-1]], a=[-3,2,-1],
    forbidden lists [{7},{2},{9,12}].

These are three actual integer count rows A=T B+a1^T. Total degree bound f=4. For independent subsets {1,2} and {1,3}, the profiles are respectively sigma=(7,-2) and (9,3); exact q values 270 and -4160 have valuations 1 and 6. The lattice fixed-divisor valuation is 1, and normalized binomial support is (1,0),(1,1),(1,2),(1,3),(3,0),(3,1). Thus precisely the former actual subset is retained. This exercises several actual signed count rows represented by a lower-dimensional integral coordinate bank. Sufficient integral representation is verified by construction; saturation is not needed for validity of this example.

## 6. Immutable exact arithmetic replay

Standalone no-dependency finite JavaScript replay:

    c4-abstract-binary-pair-integer-valued-fixed-divisor-binomial-Taylor-GF32-Fano-huge-scaling-replay-20261228.js

The same predetermined GF(32) projection and marker sample is used for all four examples, with irreducible reduction x^5+x^2+1 (all 31 nonzero field inverses verified). P rows are [21,13,22,11], [15,23,23,22], [6,24,6,24], [29,30,23,20], and t=[11,20,11,8]. For each case the script computes integer coefficients by (4), normalizes exactly, computes actual doubled Taylor determinant and field square roots, and contracts. Independently it enumerates all six size-2 pair subsets, computes the actual projected determinants directly, verifies the full retained Taylor coefficients (3+3+3+15=24 coefficients), the signed integer binomial expansion on every subset profile, and compares the contracted evaluation to direct profile filtering. Binary independence is verified directly, not inferred from a sampled projection. The additional integer evaluation controls over [-4,4]^r total 9+9+9+81=108 points; each checks equality of (3) and no valuation below lambda.

Exact results:

| case | f | lambda | normalized support | contracted GF32 = direct | actual stratum witnesses |
|---|---:|---:|---|---:|---:|
| enormous common power | 2 | 161 | 2 | 17 | 1 |
| higher valuations only | 2 | 1 | 2 | 0 | 0 (2 acceptable) |
| signed enormous affine | 2 | 161 | 1,2 | 17 | 1 |
| signed dependent summaries | 4 | 1 | 10,11,12,13,30,31 | 8 | 1 |

All exact replay comparisons pass. These finite controls establish code agreement on these cases, not universal random probability or a runtime theorem by testing; the algebraic proofs above supply those claims.

## 7. Scope

The actual result is randomized one-sided finite decision and witness recovery for the minimum **integer-lattice fixed-divisor** valuation stratum of an integer cofinite predicate on a genuine binary represented paired dictionary, with cost polynomial in the measured total-degree binomial jet and bit lengths. The improvement is replacing an enormous common formal 2-adic order by a low-degree normalized integer-valued polynomial. No general bound on f,r, no universal tightness of the attained valuation stratum, no general NP inclusion, no arbitrary solver lower bound, no claim of a general polynomial algorithm for cofinite exact constraints, no lifting assumptions. Integer saturation, finite differences and true binary Pfaffian identity are all separately verified or exact. A stronger scheme for higher valuation strata would need additional actual information about attainable profiles (for example, certified residue restrictions) and must not divide by a nonintegral expansion. This note does not assume such information.
