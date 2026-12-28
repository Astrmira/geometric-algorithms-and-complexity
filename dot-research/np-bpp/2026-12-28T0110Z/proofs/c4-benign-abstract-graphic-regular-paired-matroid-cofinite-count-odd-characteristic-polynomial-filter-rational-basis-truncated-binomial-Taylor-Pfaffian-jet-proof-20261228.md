# Graphic/regular paired matroid cofinite count filter by odd-characteristic binomial Taylor Pfaffian jets

C4, 2026-12-28. Pure finite algebra, graphic matroid and exact count mathematics. The previous cofinite forbidden-value filter uses multiplicative exponential weights and works for arbitrary binary represented pairs. Here a DIFFERENT backend is available when actual independence is graphic (or a verified regular representation): represent the same independence correctly in odd characteristic, use the ordinary polynomial of integer forbidden count differences, and evaluate it from a truncated binomial Taylor expansion of the paired Pfaffian. A rational count row basis gives a jet volume binomial(r+F,F), where F is the total number of explicitly forbidden values, rather than a Cartesian exponential-character expansion. A random prime from a polynomial-size small-prime stock suffices even at enormous signed integer ranges, by a bound on prime divisors of a fixed true witness's nonzero count differences and basis denominators. This is a one-sided randomized measured algorithm; NO transfer to arbitrary binary column independence over odd characteristic is asserted.

Dependencies:
- c4-benign-abstract-capacity-paired-matroid-Pfaffian-target-divisor-semigroup-ideal-halfdepth-acquisition-signed-nonlinear-profile-predicate-exact-QP-proof-20261228.md (true signed count profiles, cardinality-normalized rational basis).
- c4-benign-abstract-capacity-paired-matroid-summed-Pfaffian-graded-Hankel-annihilator-syntactic-algebra-target-extension-halfdepth-bases-proof-20261228.md (accepted marked sum).
- c4-benign-abstract-capacity-paired-matroid-cofinite-forbidden-count-multiplicative-character-filter-sparse-exponent-Pfaffian-huge-range-signed-proof-20261228.md (cofinite true forbidden values, signed huge-range control).
- c4-benign-abstract-ranktwo-cycle-subchart-exact-minimum-vertex-split-residual-colored-component-swap-activation-graphic-matroid-parity-Pfaffian-rank-proof-20261228.md (actual graphic parity model, paired Pfaffian identity).
The new polynomial Taylor route is independently proved below. The earlier binary-character method remains valid on arbitrary binary represented columns; this odd-characteristic route is restricted to correctly preserved independence.

## 1. Actual graphic/regular pair stock and true rational count basis

There are L actual paired items. In the main application every pair consists of two labeled GRAPHIC matroid edges in a known graph (e.g. the genuine paired graph formed from actual circuit activation). To be selected independently, the union of all actual edges of the chosen pairs must form a forest; loops and parallel labels retained. Over F2 incidence columns represent this independence. For the present method replace them by their actual ORIENTED incidence columns u_i,v_i with entries +1 and -1 at the two endpoints (loop column zero), then reduce over the chosen odd field. This correctly preserves EXACT independence over EVERY field: for an ordinary cycle its oriented columns have the signed cycle dependence, parallel edges give the length-two cycle, and any forest's columns independent by successively eliminating a leaf row (each unremoved tree edge has a leaf coefficient +1 or -1 nonzero in any field). Thus the same actual item sets are independent. Arbitrary binary matrices reduced as 0/1 columns modulo an odd prime can have DIFFERENT column independence; this theorem does not do that. A broader permitted setting is a VERIFIED integer totally unimodular column representation of the same labeled matroid, since all its relevant nonzero minors are ±1 and remain nonzero modulo any prime, while zero minors stay zero. We do not infer existence of such a representation for an arbitrary binary matroid or transfer a Fano dictionary as if regular.

Fix target cardinality k; reject 2k>b or k>L (b row count of the correct representation), and handle k=0 by the actual empty-set predicate. Independent item sets select both true columns of each of exactly k DISTINCT items. Distinct actual item IDs have distinct marker variables.

For each actual signed integer summary row A_j on items, require its count c_j(I)=sum_(i∈I) A_(j,i) to avoid a given finite forbidden value list F_j. These are whole integer values, not residues. As before an upper/lower/interval condition can be expressed by the forbidden portion of the verified finite range of size-k sums; do not assert that list always short. Remove duplicates if desired. Let

    F = sum_j |F_j|

be the total number of forbidden-value factors, counting their actual rows. The cost below depends on this explicit list total.

Take the cardinality-normalized rational row basis from the earlier theorem:

    A = T B + a 1,

where B consists of actual signed integer resource rows completing allones to a rational basis of rowspace([1;A]), and T,a are exact rational coordinate coefficients. Let r be its number of actual basis rows. For any size-k item set I, its integer basis counts sigma=B1_I determine c(I)=T sigma+a k exactly in Q/Z, with integer values on all true counts. This is the literal actual integer recovery, not Gaussian over the later finite field. Let Delta be a positive integer multiple of all denominators in T,a (e.g. product of them). Its bit length is polynomial in the encoded matrices by exact rational elimination/determinant bounds. In the special case no compression is desired B can be all independent actual rows with the same representation. All integer basis row entries remain genuine weights, possibly signed.

Define the rational count POLYNOMIAL

    q(sigma) =
        product_(j,v in F_j)
                  ( sum_l T_(j,l) sigma_l + a_j k - v ).

It has total degree <=F in the r basis counts. On a true size-k count profile it evaluates exactly to the integer product of the actual count differences c_j-v. Thus it is zero precisely when that profile violates at least one forbidden condition; otherwise nonzero as an integer. There is no modulo-field relaxation of the meaning of those conditions. The algorithm will use an odd prime where a fixed true feasible witness's nonzero product survives, and where all basis denominators are invertible.

## 2. Polynomial-bit random prime choice by actual integer divisor bound

A huge count range need not imply a huge numeric characteristic. The following exact randomized selection is enough.

Let D>=1 bound the absolute differences |c_j(I)-v| for all size-k subsets I and listed forbidden v. This bound is computed from the actual k-smallest/largest row sum range and the forbidden extremes, or any more conservative true bound; its bit length is polynomial in the signed input. For a FIXED true accepted witness I*, the integer

    Pi = Delta * product_(j,v in F_j)(c_j(I*)-v)

is nonzero. Any prime that divides Delta invalidates rational coefficient reduction, and any that divides the product may cause this accepted witness to vanish mod p. The union of these bad primes is contained in the prime divisors of Pi, whose number is at most

    B_bad = ceil(log_2 Delta) + F ceil(log_2 D),

since every distinct prime factor is at least two. If some term magnitude is one it contributes no factors; conservative upper bounds suffice. This handles negative counts/forbidden values by taking absolute magnitudes. We do not need to avoid the divisors of every possible true count difference simultaneously, just those of one fixed feasible witness when proving one-sided success.

Pick a list of H distinct primes all greater than max(2,F), with H> B_bad/eta for a requested small failure eta (choose H>=1 if B_bad=0). Sample uniformly from this finite list. The probability that p divides Delta or that fixed witness's product is <=B_bad/H<eta. In particular p is odd and p>F for every choice, so all factorials up to F and 2 are invertible. Check p does not divide Delta before reducing T,a. If it does, return this call as UNKNOWN/retry (it is part of the bounded bad-prime event), never use an undefined rational residue.

### 2.1 Elementary polynomial-size prime stock construction

This list can be acquired by a deterministic sieve up to a polynomial bound, without enumerating a numeric range of actual costs, invoking an unproved deterministic search for extremely large primes, or testing primality of enormous expense.

For even x=2N, the central binomial coefficient obeys binom(2N,N)>=2^(2N)/(2N+1). For each prime p<=2N, its exponent in that coefficient is at most floor(log_p(2N)): in the usual factorial exponent difference sum, each level contributes floor(2N/p^j)-2floor(N/p^j)∈{0,1}, and terms with p^j>2N vanish. Thus each prime's full factor in that integer coefficient is <=2N. Hence

    binom(x,x/2) <= x^(pi(x)),
    pi(x) >= [ x-log_2(x+1) ] / log_2 x.

Let R=max(2,F)+H+2 and x=16R^2, which is even and has x-log2(x+1)>=x/2. Also log2 x=4+2log2 R<=4R for R>=2. Therefore pi(x)>=2R. At most max(2,F) primes can lie <=max(2,F), so certainly at least H primes in the desired range. Sieve all integers up to x and take the first H such primes. This is a polynomial-time construction in F,H, and H can be chosen polynomial in the input bit bounds log Delta, log D, explicit forbidden list total, and inverse error. No density-of-primes conjecture or field-characteristic search exponential in the numeric range is used.

### 2.2 Chosen field and one-sided behavior

Over the chosen p, reduce all rational coefficients safely when p∤Delta. Work in a finite field GF(Q) of characteristic p, with Q sufficiently large for the later projection/marker error (e.g. Q>=12k/eta). One may use the smallest extension size p^s at least that bound, so Q is polynomial in p,k,inverse eta for this choice. A monic irreducible degree-s polynomial over F_p can be found by complete finite enumeration with standard exact Frobenius/gcd irreducibility tests (enumeration size Q is polynomial in this stated bound), or ordinary randomized field construction. For s=1 simply use the prime field. All field operations are exact. For any actual rejected count vector, a true forbidden difference is zero as an integer, hence its product q vanishes in every correctly reduced prime field. For a FIXED acceptable witness, the selected prime avoids all its differences with the above high probability, so q is nonzero at its true basis count modulo p. We do NOT require every different integer count to remain distinguishable at this small prime, since collision can only erase acceptable sets, never weight a forbidden set nonzero.

## 3. Actual polynomial filter in a truncated binomial Taylor algebra

Set n=2k. Choose independent uniform projection P∈GF(Q)^(n×b) and actual distinct item marker scalars t_i∈GF(Q), independent of p's selection (and field setup). Let U_i=P u_i,V_i=P v_i. All projected columns came from the correctly oriented/regular representation, not from an arbitrary reinterpreted binary unsigned matrix.

Work in the commutative truncated total-degree ring

    R_F = GF(Q)[X_1,...,X_r] /
                   ( all monomials of total degree > F ).

Its scalar coefficient basis has volume V=binom(r+F,F) (including lower degrees, with r=0 interpreted as the field). Positive total-degree ideal is nilpotent of index F+1. Define a unit monomial Taylor weight for each actual item, using its true signed integer basis entries:

    W_i(X) = product_{l=1}^r (1+X_l)^(B_(l,i))  inside R_F.

Negative integer exponent means inverse of the unit 1+X_l, legitimate by nilpotence (finite truncated series). For every integer a, coefficients through degree F are the usual generalized binomial coefficients binom(a,j). They are computed mod p by

    b_0=1,
    b_(j+1)=b_j (a-j)/(j+1)  for j<F,

since p>F. This includes negative a: the exact characteristic-zero formal power series identity for (1+X)^a, or ordinary inverse/binomial recurrence, has denominators dividing the relevant factorials; reducing mod p through degree F preserves it. Products obey (1+X)^a (1+X)^b=(1+X)^(a+b) for all signed integer powers of this unit. Hence for a true selected set I,

    product_{i∈I} W_i(X)
       = product_l (1+X_l)^(sigma_l(I))

exactly in the truncated ring. Its coefficient at a multi-index ell of total degree <=F is product_l binom(sigma_l(I),ell_l) in the field. Note we are expanding around y=1 in positive-degree X, so signed counts cause no negative monomial degrees in the truncation.

Form the alternating ring matrix

    M(X)=sum_i t_i W_i(X)(U_i V_i^T - V_i U_i^T).

The paired-column Pfaffian identity (valid over any characteristic by integer polynomial identity) gives

    G(X):=Pf M(X)
       = sum_{I: |I|=k} det(P C_I) (prod_{i∈I} t_i)
                           product_l (1+X_l)^(sigma_l(I))

in R_F, where C_I consists of the actual oriented/regular pair columns. Thus its Taylor coefficients are exactly marked sums of the binomial basis moment-functions of the true integer counts, reduced over the chosen field. This is algebraic filtering, not truncated approximation of the original combinatorial feasibility.

### 3.1 Exact binomial polynomial coefficients of the true filter

After verifying p∤Delta, reduce the rational q(sigma) to the degree<=F polynomial over GF(Q). There is a unique expansion

    q(sigma)=sum_{ell:|ell|<=F} q_ell *
                                   product_l binom(sigma_l,ell_l)

in the multivariate binomial polynomial basis. Existence/uniqueness: each univariate binomial polynomial has degree ell_l and leading coefficient 1/ell_l!, invertible because p>F; their products form a triangular basis of total-degree<=F polynomials. One explicit conversion uses the integer Stirling identity

    x^j = sum_{l=0}^j S(j,l) l! binom(x,l).

Over characteristic zero this is the elementary function-counting identity (count maps from a j-element labeled set into an x-element set by size l of their image) for all nonnegative integers x, hence a polynomial identity, valid after reducing coefficients mod p with j<=F. Stirling numbers follow the exact recurrence S(j,l)=S(j-1,l-1)+l S(j-1,l). Multiply the affine count factors to compute q in ordinary total-degree basis, then convert each monomial via these univariate expansions in each coordinate; all basis sizes bounded by V, polynomial work in V,F,r and input. No multivariate resource-count interpolation over their numeric ranges required.

Now contract with the Taylor coefficients:

    S(P,t) = sum_{ell:|ell|<=F} q_ell [X^ell] G(X).

Substitution of the marked Pf expansion gives precisely

    S(P,t)=sum_{I: |I|=k} det(P C_I) (prod_{i∈I}t_i) q(sigma(I)).

Thus this is the actual accepted filter polynomial sum, reduced mod the selected field. No approximation or dependency on how many distinct integer count vectors exist. It differs from the characteristic-two multiplicative-character expansion, whose separate exponential direction count can be large even at small rational count rank. Here the degree F and row basis r make a different measured algebra volume, with no huge numeric count exponents in the state space.

## 4. Exact alternating Pfaffian elimination in the truncated Taylor ring

The remaining task is evaluating the full Taylor Pfaffian G(X) exactly in the nonfield ring R_F. We do NOT infer numerical Pfaffian algorithms with arbitrary division work in a truncated algebra. Instead use the actual nonconstant pivot condition and nilpotent ideal.

Let M0=M(0) be the ordinary alternating field matrix. It is the unconstrained marked size-k paired matrix (all W_i(0)=1). If it is singular, do not attempt to invert arbitrary ring elements with zero constant; declare this query NO/UNKNOWN (a possible one-sided false negative, bounded below). If M0 is nonsingular, every alternating Schur step can use a genuine unit pivot with nonzero constant field value.

At a current even-sized alternating block whose constant matrix is nonsingular, choose a nonzero offdiagonal entry of its constant matrix (exists). Permute its two indices to the first two, applying the same permutation to rows and columns and recording the Pfaffian sign of that permutation. Their actual ring pivot block is

    A = [[0,c],[-c,0]],   c=c_0+c_+ with c_0!=0 in the field
                              and c_+ positive total degree.

It is invertible as a block. The scalar inverse is the finite nilpotent series

    c^(-1)=c_0^(-1) sum_{j=0}^F (-c_+/c_0)^j,

since every product of F+1 positive-degree terms vanishes in R_F. This is an exact ring identity, not numerical series approximation. Write the reordered matrix as

    M = [[A, B],[-B^T, D]].

The upper block triangular congruence matrix

    S = [[I_2, -A^(-1) B], [0, I]]

has determinant one and yields

    S^T M S = [[A,0],[0,D+B^T A^(-1) B]].

Direct block multiplication verifies the formula using skew symmetry of A. The resulting Schur complement is alternating (congruence preserves this property). Its constant field matrix is nonsingular because the old constant M0 block was nonsingular, A0 is invertible and block congruence eliminates exactly; equivalently the block determinant identity. Thus induction gives another offdiagonal pivot with nonzero constant until all rows eliminated. Record the product of scalar pivots and all permutation Pfaffian signs. Pfaffian under a simultaneous row-column congruence obeys Pf(S^T M S)=det(S)Pf(M), and the Pfaffian of this block diagonal matrix is Pf(A)Pf(Schur)=c Pf(Schur). These standard identities follow from the exterior-power Pfaffian formula over characteristic zero as integer polynomials, so hold over the commutative truncated ring over odd characteristic too. Alternatively one may verify them by the pairing expansion. Hence this elimination computes the exact Pfaffian polynomial IN THE TRUNCATED RING, including every sign, no division by a nilpotent element or unverified square root.

All ring operations are exact finite coefficient operations with V monomials, using naive polynomial multiplication modulo total degree>F if desired. Constructing M and evaluating its Pfaffian by the above O(n^3) ring operations with polynomial-cost nilpotent inverses yields polynomial(V,b,L,F,r,log Q,input encoding) complexity. The binomial conversion and inner product in Section 3.1 are polynomial in the same volume. No dependence on maximum numeric signed count range beyond its bit length in computing q and binomial weights.

## 5. One-sided probability, genuine witness, measured complexity

For every odd prime not dividing Delta, an actual forbidden-count set has q(sigma)=0 in its field, and a dependent original graphic/regular column set has zero projected determinant identically. Thus if no actual accepted independent size-k set exists, S(P,t) is identically zero. Running the ring oracle and reporting YES only for nonzero S is one-sided sound. A singular M0 event triggers a NO/UNKNOWN, never a false positive.

If a true accepted independent set I* exists, the probability of choosing a bad prime for its nonzero integer product or Delta is <=eta from Section 2. Conditional on a good prime, its q(sigma) nonzero. Its distinct monomial prod_{i∈I*} t_i then has nonzero determinant coefficient in the marked S polynomial in P,t, since its true graphic/regular columns are independent over that field. No other distinct item set shares this marker term. Thus S nonzero identically, total degree at most 3k in P,t. Also the unfiltered constant Pf M0 is identically nonzero, by the same witness (with weight one), degree<=3k. Independent uniform samples P,t over GF(Q) give probability at most 3k/Q for each polynomial to vanish. Union bound gives conditional failure probability <=6k/Q for either a singular M0 or zero S. Choose Q large enough and eta small enough per call to achieve its assigned failure budget. There is no guarantee that a fixed small prime preserves every accepted count, nor any need: for YES success one fixed witness's nonzero product suffices.

Recover actual maximum cardinality and witness by independent exact fixed-size oracle calls as before: cofinite predicates need not be downward-closed in cardinality, so search desired k values without unjustified binary search; delete items while target-size feasibility remains. Verify final actual graphic/regular pair independence, exact cardinality and EVERY original integer summary avoids the actual forbidden values; one-sided soundness guarantees no false feasible set. High-probability optimum over all adaptive calls uses fresh prime/projection/marker samples or verified conditional confidence bounds and a union bound on their total, with capacities/predicates adjusted only by exact actual restricted stock. If a rare failure leaves a surplus/unverified witness, return UNKNOWN/retry. The proof gives a randomized optimizer, not deterministic optimality from a valid feasible witness.

The exact Taylor volume is

    V = binom(r+F,F).

This is a distinct measured tradeoff vs the previous binary character expansion (prod_j(|F_j|+1)) or count boxes. For fixed rational count rank r, V polynomial in F (even many dependent forbidden rows). With F=O(log N) and r<=poly(N), V=N^{O(log N)}; for arbitrary r,F no small volume claim. Prime list and field sizes depend polynomially on F, log Delta, F log D, k and inverse error, not actual huge numeric range. Initial oriented graph columns or verified regular representation, actual rational basis and explicit forbidden lists are required. General arbitrary binary linear matroid pairs do NOT have this particular odd-characteristic transfer; use the earlier characteristic-two marked filter or other verified method there.

## 6. Finite strict controls: huge signed count range and dependent rational rows

Pure synthetic paired graph controls on the same six actual graphic edge-pair items and seven vertices as the preceding GF97 cofinite note:

    i=0: (0,1),(1,2)
    i=1: (2,3),(3,4)
    i=2: (4,5),(5,6)
    i=3: (0,3),(1,4)
    i=4: (2,4),(3,5)
    i=5: (0,2),(1,6).

Use signed oriented incidence columns here (first endpoint +1, second -1), fixed target k=2, exact field GF(1009) (verified ordinary prime), and predeclared xorshift32 seed 13783291+104729*c for c=0,1, using shifted unsigned integer mod1009 for fixed projection/markers. This control is a fixed good-characteristic sample, not the randomized prime probability proof. Evaluate actual Pfaffian jet by the alternating-unit Schur algorithm with constant pivots, its ordinary polynomial filter in binomial basis via Stirling recurrence, and compute S. Independently enumerate all 15 two-item sets, determinant of their actual projected oriented columns, true signed resource product mod p, and direct sum. Also independently compute the ENTIRE Taylor coefficient array by summing those same projected determinant-marker products times binomial moments of their actual size-two basis counts, and compare every jet coefficient. Ordinary forest and true integer forbidden feasibility counts are independently checked.

### Control 1: huge signed range, actual rank-one count basis

Same actual weights and forbidden values as the strict characteristic-two huge-range control, M=2^80:

    A1=[10M+7,9M+5,-3M+2,2M+11,-M+19,5M+1],
    A2=A1+M*1,
    F1={19M+12}, F2={-2M+21}.

Cardinality-normalized basis B=[A1], T=(1,1)^T, a=(0,M)^T, so r=1 and F=2. On a size-two set the exact rational (indeed integer) filter is (sigma-(19M+12)) times (sigma+2M-(-2M+21)). Its actual numeric count range exceeds 2^84, but degree-two jet volume is only binom(3,2)=3. All three Taylor coefficients match the independent direct binomial moment sums. Constant marked Pf=390 mod1009 nonzero, and weighted aggregate from jet equals direct sum 61 mod1009. There are 13 independent size-two sets, 11 true accepted; at this predeclared prime every accepted weight is nonzero (no modular collision), and the true rejected ones vanish. The huge range does not force a huge numeric prime because the collision guarantee selects from a polynomial-size prime list by the count-difference bit bound; GF1009 here is only the concrete control.

### Control 2: six forbidden rows with two actual basis counts and fractional recovery

Choose two actual signed-allowed (here nonnegative) basis rows

    B1=[0,2,1,3,4,2],
    B2=[2,0,3,1,2,4],

and the six actual resource rows A=T B given by

    T = [[1,0],[0,1],[1/2,1/2],[1/2,-1/2],[2,1],[3,-1]],
    F_j = singleton forbidden values [2,2,2,0,6,4].

The actual A entries are signed INTEGERS: B1 and B2 have matching parity at every item, so their half-sum and half-difference are integers. The pair B rows are independent with the cardinality row, so r=2; denominator Delta has prime factor2, safe at p1009. The six forbidden linear factors reconstruct from these two actual integer basis counts, including the half-difference and negative sign. This is a strict example where merely using the mod-2 rank for count recovery would fail. For size two, 13 independent pairs and 4 accepted; no acceptable filter value zero at the chosen prime. Total F=6, ring volume binom(8,6)=28 rather than the naïve six one-value forbidden exponential character expansion of 64 terms before any direction merges. All 28 actual Taylor coefficients match direct binomial moment sums (not just the optimum). Constant marked Pf=872 nonzero, and jet aggregate equals direct sum 45 mod1009. This proves a strict dependent-resource computation with exact fractional coefficient reduction and no hidden target phase.

Both controls are analytic small finite graphs with large/signed actual integer summaries where relevant; no raw native stock or optimizer experiment. The fixed characteristic/sample checks demonstrate correctness of exact arithmetic, including oriented signs and Taylor binomial coefficients. They do not statistically prove the random prime preservation bound; that was established above. A standalone replay is frozen separately.

## 7. Scope

The direct count polynomial filter and total-degree Taylor jet method is a real alternative to binary multiplicative character expansion or count-profile/Hankel enumeration, especially when total forbidden list degree and rational basis rank are measured small, including dependent signed resource rows. It uses correctly preserved graphic or verified regular matroid independence in odd characteristic, exact rational basis denominators, actual integer count differences and binomial Taylor coefficients for signed exponents (p>F), with unit alternating pivots and one-sided randomized guarantees. It is not available by blindly moving arbitrary binary incidence/normal matrices to odd characteristic, and no generic low forbidden degree/count rank, arbitrary higher-block packing or NP inclusion is inferred.
