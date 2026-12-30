# Bit-length-only modular affine cost slices after actual residual support; affine learning on parity-restricted matching families

NAV / C3 / C7, 2026-12-29. Internal mathematical proof. This upgrades the preceding determinant residual-value support and Lagrange cost-slice optimizer. The old dense cost interpolation used polynomial *numeric* candidate weight magnitude, furnished by unrestricted cycle-potential normalization. The new exact cost slice needs only polynomial **bit length**, because a complete finite residual support implies a small explicit superset of all attained exact affine values. It also allows a rational affine candidate learned on a parity-restricted matching family, where ordinary cycle switches may leave the family. No universal small residue number, parity rank or affine fit claim. Fixed analytic C5 controls only.

## 1. Actual PM objective and general bit-length candidate

Use a verified actual colored bipartite matching face with C actual original U colors, true physical N=3C, original forced materials included, and residual ordinary PM family. Q(M) is the number of odd color counts, integer in [0,C] and degree≤3 Boolean polynomial in actual residual edge indicators after forced/unavailable substitutions. Any true matching with Q=C is an actual rainbow target. Choosing one actual selected material per odd color gives legal physical packing W=Q,D=N−3Q. Scope is the specified face/restriction and its actual PMs.

The candidate may be any rational affine function G on residual edge indicators with polynomial bit complexity, not necessarily integer or bounded numerical weights and not necessarily proved to agree with Q. Clear a positive common denominator d to write
```
g(M)=d G(M)=a+sum_e w_e 1_{e∈M},
f(M)=d Q(M)−g(M)
```
with integer a,w_e,d>0 in the denominator sense (the edge weights and constant may have arbitrary signs). The product or LCM of finitely many coefficient denominators has at most the sum of their bit lengths, so this clearing has polynomial bit size. Then f is an integer degree≤3 Boolean polynomial of O(N) monomials and polynomial-bit coefficients. There is no bound on the numerical magnitudes of d,a,w_e.

Using the preceding output-sensitive actual residual-value acquisition, find a list S by distinct actual witnessed f values. Maintain H_S=product_{s∈S}(f−s), test the signed determinant matching polynomial; nonzero value yields an actual PM with a new residue; independently randomized all-zero trials give a probabilistic completeness assertion. Boolean multilinear expansion costs N^{O(|S|)} with polynomial coefficient bit sizes in |S|, input bit length and log N. A matching-inconsistent monomial may also be dropped because its evaluation on every real PM is zero (optional optimization). With cap B, if an additional actual residue beyond B is discovered, report UNKNOWN for this parameterized solver. All previous degree and adaptive error analyses apply unchanged with these integer bit lengths; they never depended on small coefficient magnitude. In Section 4 we explain the same procedure on a measured parity-restricted subfamily. Assume S is complete or a certified containing list on the correct-test event.

## 2. A polynomial-size separating prime for all attainable affine costs

The key observation is that ALL exact attained scaled affine values lie in the following explicit finite integer set:
```
T={d q−s : q=0,1,...,C, s∈S}.
```
Indeed g=d Q−f. Collect distinct elements. Its size t≤(C+1)|S|. These values may have huge numerical gaps, but their bit lengths are polynomial in coefficient bit length and log N. Let L be an integer upper bound on the bit length of any nonzero difference of two distinct members of T. If t≤1 take any prime; otherwise define F=L binom(t,2). Each nonzero integer difference has at most L distinct prime divisors, as the product of F' distinct primes is at least2^{F'}. Thus at most F primes fail to separate T modulo p.

There are polynomially many primes of polynomial numeric size available without any unverified prime distribution assumption. For n≥3, the central binomial coefficient satisfies binom(2n,n)≥4^n/(2n+1)≥2^n. For each prime p≤2n its exponent in that binomial coefficient is the sum over powers p^j of floor(2n/p^j)−2floor(n/p^j), each term 0 or1. Therefore its p-power contribution is at most2n, and
```
2^n ≤ binom(2n,n) ≤ (2n)^{π(2n)},
π(2n) ≥ n/log_2(2n).
```
Choose 2n=16(F+1)^2. Since log2(F+1)≤F for integer F≥0, the lower bound is at least 8(F+1)^2/(4+2F)>F. Sieve all primes ≤16(F+1)^2 in polynomial time in F, and test actual residues of the explicit T for distinctness; one succeeds. Record that exact prime p. This is a deterministic verified separation on T, not a random hash assertion about unknown large costs. The bound p=poly(C,B,L) is independent of the numerical maximum of the original weights.

## 3. Exact modular cost coefficient slice

For residue s∈S use the integer Lagrange numerator
```
J_s(x)=product_{v∈S,v≠s}(f(x)−v).
```
On the measured actual family it is nonzero iff f=s, because the list contains ALL actual residues. It evaluates there to the nonzero constant product_{v≠s}(s−v); no need to divide. Its term expansion and bits are as before.

Let w'_e be w_e mod p in {0,...,p−1}, handling negative weights by true residue reduction, and let t0=(d q−s−a) mod p for desired actual score q. Instead of exponentiating enormous original weights, form the signed actual matching polynomial
```
A_s(X,Z)=sum_{M residual PM} sign(M) X^M Z^{sum_{e∈M} w'_e} J_s(1_M).
B_{s,t0}(X)=sum_{j≡t0 (mod p)} [Z^j] A_s(X,Z).
```
Its Z degree is at most n(p−1)≤C(p−1), now polynomial. Its distinct actual matching monomials in X do not merge except within the same actual PM. Under complete S, B is nonzero precisely if some actual PM has f=s and its shifted affine cost congruent to d q−s modulo p (add a back). Its actual exact g belongs to T, as does the intended d q−s. Because p separates T, congruence is EQUIVALENT to exact integer equality g=d q−s and therefore exact Q=q. This is not a small-modulus approximation to a cost target.

### Exact evaluation and recovery

At fixed independent actual edge variables X_e sampled from {1,...,2C+1}, replace each edge weight in the forced-term determinant expression by X_e Z^{w'_e}. Evaluate at successive integers Z=0,...,T' where T'=n(p−1), including Z^0=1 at zero. Each determinant entry has polynomial bit length: exponent<p=poly(C,B,L), log Z=O(log T'), plus X bits and sum of polynomially many parallel IDs. Determinant and coefficient bit complexities are polynomial in these and in the Boolean monomial coefficients, themselves polynomial-bit. Exact Newton interpolation uses the prior identity
```
T'! A_s(X,Z)=sum_{k=0}^{T'} Δ^k A_s(X,0) (T'!/k!) product_{i=0}^{k−1}(Z−i).
```
(Here Δ^k acts on the univariate evaluation sequence.) Extract all coefficients congruent to t0 and sum, dividing by T'! exactly. The resulting integer is B(X); one may accumulate only the desired congruence classes during interpolation. Negative original affine weights have no special cost burden. Polynomial complexity in p is polynomial in the original input bit lengths, despite exponential numerical weights.

The degree of the resulting polynomial in independent X is n≤C, whatever the original huge costs. Hence a nonzero polynomial is missed with probability ≤1/2 per independent sample, amplifier as previously. If the evaluated B is nonzero, partition by the actual edge selected at the first residual left vertex, substitute it and its conflicting edge bits into J_s, remove its endpoints, and update the target congruence to t0−w'_e mod p. The partition sum has known edge factors/permutation signs; follow a nonzero summand using the same actual X evaluation. This exact self-reduction recovers an actual full PM. Verify its ORIGINAL exact integer g, residue f=s and Q=q, not merely the congruence. If the earlier residual-completeness decision erred, T might miss an attained value and the congruence filter could include a false cost collision; this is why physical score and exact integer-value verification is essential. Failed verification is UNKNOWN, not a false target.

For rainbow decision use q=C, one query for each s. To optimize, enumerate q descending C,...,0 and s∈S; highest verified nonzero branch is the true optimum on the correct-test event. Union amplification with support acquisition handles adaptive tests. Thus B=O(log N) and polynomial coefficient bit lengths give N^{O(log N)} exact score optimization on the measured class, even if the candidate cannot be normalized to polynomial NUMERIC weights. All actual positive words are checked exactly. Neither the small complete S premise nor existence of an advantageous candidate is generic.

## 4. Parity-restricted actual PM family and measured character filter

Let the actual family be the subset of the complete ordinary residual PM face satisfying specified GF(2) edge-parity equations H x=b, after original forced substitutions. Gaussian elimination reduces to r independent parity rows (if inconsistent, empty exactly). This is an explicit measured parameter. Any actual linear projected parity signature that has been completely acquired and separated by a short hash may also be imposed by its hash rows, because the hash is injective on the actual attainable signature set. This is not an affine hull approximation.

For any Boolean polynomial weight F(x) used in the residue/affine/cost identity procedures, filter its signed actual matching polynomial by
```
1_{H x=b}=2^{-r} sum_{u∈GF(2)^r} (-1)^{u·(H x−b)}.
```
The character factors over selected actual material edges, so its determinant implementation multiplies each actual edge weight by the appropriate ±1 sign and includes the target/forced sign offset. Evaluate each character's determinant term sum (also including modular Z powers when querying cost), sum and divide by 2^r exactly. Distinct matching monomials remain distinct after filtering; it is nonzero iff an ACTUAL matching in the parity-restricted family has the required nonzero F or actual residue/cost event. Degree in X remains ≤C. The extra time is 2^r, not exponential in the unrestricted ambient parity dimension when a verified short hash is used. To recover an actual matching, update the parity target by XOR of the selected actual edge label after each cofactor decision, along with Boolean substitutions and modular cost update. Verify all original parity equations of the recovered word, not only a hash if support acquisition could have erred. First check nonempty family by filtered constant polynomial1 and actual witness on success. Empty claims based on zero evaluations retain their randomized existence-test scope.

All Sections 1–3 apply on this actual filtered family because their proofs were by distinct true matching monomials and Boolean evaluation, not by freely switching alternating cycles. The prior cycle-normalized affine CANDIDATE constructed using unrestricted cycle switches in the complete face might be incorrect here even when Q admits a different affine fit on the restricted family. We next acquire any such fit without relying on those switches.

## 5. Exact witness-span learner for affine representability on the restricted family

Let v(M)=(1,1_M) be the constant plus actual residual material indicator feature vector. It has d0≤N+1 coordinates in {0,1}. We ask whether some real coefficient vector α satisfies α·v(M)=Q(M) for every actual PM in the parity-restricted family, and if so construct one. This is a finite linear representation question, not semantic feasibility of a rainbow PM.

Maintain an initially empty list of actual PM witnesses in the restricted family and solve their exact rational linear equations for α by Gaussian elimination, assigning free unknowns zero. If inconsistent, output the exact actual linear-dependence certificate (keep the row-combination multipliers from elimination): a rational combination of actual v(M) vectors is zero but their combined actual Q value nonzero. No affine representation can then exist even over the reals. If consistent, a rational solution exists. Its coefficient bit lengths are polynomial in N and log(C+1): choose a pivot square subsystem with independent rows/columns, free unknowns zero; Cramer's determinants of 0/1 matrices and one RHS column of scores ≤C have bit lengths O(d0 log(d0+1)+log(C+1)) by Hadamard. More generally solve exactly with standard fraction-free/rational elimination at polynomial bit complexity; no small numerical coefficient bound is claimed.

Form Q−α·v, clear a common denominator, and use the parity-filtered signed determinant identity test. On a nonzero evaluation, exact cofactor recovery gives an actual parity-valid PM M with Q(M)≠α·v(M); check its actual values. Append this new equation. If v(M) lies in the span of earlier feature rows, their equations force its predicted score, and the new different score gives an exact inconsistency certificate as above. Otherwise the feature row rank increases by one. Thus at most d0 rank-increasing witnesses, plus at most one final incompatible witness or terminal identity test, are needed. If all amplified evaluations vanish, accept the affine candidate with the prior randomized identity confidence; a real affine fit, when it exists, never admits a contradictory witnessed dependence. On a correctly measured nonrepresentable family, a witnessed linear inconsistency is exact. No-affine-fit is NOT rainbow NO.

The learner runs in 2^r poly(N,log(1/η)) arithmetic/bit complexity with the measured parity filter and linear equation system. Zero tests have fresh adaptive union amplification over at most N+2 iterations. Even when the returned affine representation is only rational with huge numeric coefficients, Sections 2–3 handle exact optimization: on the correct affine-fit event the residue list is just S={0}, so attainable cost candidates T={d q:q∈[0,C]}. More generally use any intermediate rational candidate and measure bounded residual support by the parity-filtered product PIT. With measured r=O(log² N) and B=O(log N), the combined exact objective solver is N^{O(log N)} on that family. R=O(log N), B constant gives polynomial. This is a conditional statement, not a generic parity-rank or residue/affine-fit guarantee.

## 6. Strict exact finite arithmetic controls

Use the previous proper connected physical C5 cubic control with five colors
```
[00,11,23], [01,22,33], [04,32,40], [10,34,43], [12,21,44].
```
It has 13 actual full PMs; its Q and root deterministic candidate table are already independently verified. There are two new exact replays.

### Huge rational weight and nonzero residual values

Let G0 be the previous normalized candidate, and put G=G0+(K/d)x_0 for actual edge ID0 in the fixed increasing (left,right) order, where d=2^80 and K=2^128+7. Use g=dG. Actual f=d(Q−G0)−K x_0 therefore takes the four distinct residues 0,−2d,−K,−K−2d in the 13-matching family. The standalone replay does not supply these: it starts with reference residue0, constructs the exact polynomial products (dropping only impossible partial-match monomials), extracts three new actual residue witnesses from nonzero determinant evaluations and reaches its exact tested zero product with four observed values. Exhaustive actual PM enumeration independently confirms those four values. Their magnitudes are enormous but bit length small.

The finite exact T set has size16 (the two intervals of multiples d and K plus multiples d, with the shifts from −2d). The first separating prime is 17, found by deterministic modular distinctness checks. Here d mod17=1 and K mod17=8, so the two blocks have residues 0..7 and8..15, all distinct. The maximum reduced edge weight is15, giving actual cost polynomial degree75 instead of exponential numeric magnitude. For all four residual values and all six desired actual score values, all 24 modular cost coefficient queries agree exactly with independent signed sums over the 13 actual PM words. The q=5, s=0 query has nonzero coefficient and same-evaluation modular cofactor recovery yields actual IDs [1,3,8,9,14], Q=5,D=0 on all original physical owners. The other q=5 residual branches are zero. This validates genuine big-residue arithmetic, not merely an affine gauge cancellation.

### Parity fiber not obtained by any literal edge force/forbid and distinct affine learner

In the same actual graph constrain just the first actual color's selected parity to be odd. Its six actual PMs have positions [2,3,4,7,8,10] in zero-based lexicographic permutation order of the prior 13 PMs. Their original Q values are [3,3,1,5,5,1]. Every actual edge appears in some of these six and is absent in another, so the family has no common forced or unavailable edge. It is a strict proper subset of all13 PMs and cannot be represented by any literal edge force/forbid face on these same edge IDs. The old root affine normalized predictions on these states are [3,5,3,5,5,1], incorrect even though this parity fiber admits a different affine fit. Hence applying unrestricted cycle normalization alone to a parity-defined subset would not justify an optimizer.

Run the actual parity-filtered witness learner with r=1, starting from the empty linearequation bank. Its exact nonzero evaluations recover five checked violating PMs increasing the feature rank 0→1→2→3→4→5. At rank5 the tested identity is zero. Exact rational elimination returns integer coefficients
```
G=−3+4x_0+8x_1+2x_4+2x_10.
```
All six actual parity PMs independently satisfy this identity exactly. Add a huge legal affine gauge K0(1−sum_{e incident to left vertex0}x_e), with K0=2^160+123, which vanishes on every actual complete PM. This creates huge numerical coefficients without changing the required scores. On the parity family S={0}, d=1, T={0,...,5}, the first separating prime is7, and max modular weight5. All six desired score coefficient evaluations with the character parity filter and modulo7 cost filter independently equal the exact signed sum over the six actual PMs. The q=5 coefficient is 402, nonzero; same-evaluation simultaneous cost/parity cofactor recovery again returns actual edge IDs [1,3,8,9,14], actual U-color0 odd and all fifteen original owner counts1 (D=0).

These are exact finite analytic controls, not statistical zero-identity claims based on one fixed sample on arbitrary unpromised graphs. Independent finite enumeration establishes their complete residue supports, true parity fiber and exact cost/score checks. The previous global affine C5 census, strict root nonaffinity and physical propriety/connectivity are reused; no new raw random stock, gap transfer, high-girth lift or universal NP inclusion claimed.

## 7. Credit and scope

C3/C7 earlier parity character filters and weighted determinant support fingerprints are inherited; the novel arithmetic upgrade is deterministic separating modulus on the explicit finite attained-cost SUPERSET from actual residual-value support, eliminating numerical weight magnitude dependence even with huge rational denominators. The novel representation acquisition is the actual witness-span affine fit learner on a measured parity-restricted matching family, using no cycle switches outside that family. The root normalization theorem is retained for the complete unrestricted face; the two acquisitions have distinct valid scopes. Every output actual matching/packing is verified on original owners, and any exact-optimality or absence assertion is randomized with explicit measured comparator/error conditions.
