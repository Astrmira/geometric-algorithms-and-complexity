# Cofinite count predicates by multiplicative character filters for marked paired-independent-set Pfaffians

C4, 2026-12-28. Pure finite-field algebra, represented matroid parity and exact integer count predicates. The earlier resource backends used integer count profiles, cap-dependent rings, target-divisors or Hankel quotient. This note gives a distinct route when an allowed COUNT range is huge but only a few values are forbidden. A random nonzero field scalar yields a multiplicative filter that vanishes EXACTLY on each forbidden count (and possibly accidentally on some permitted counts, with bounded probability). Its sparse exponential expansion turns the accepted marked Pfaffian sum into a finite number of ordinary scalar-weighted paired Pfaffians, with exact signed exponent normalization and merging by the fixed cardinality. The field can have size exponential in the numeric count range but polynomial bit length and randomized polynomial construction, rather than enumerating its elements. A strict finite GF(2^97) control with ~2^84 signed range and two forbidden values is independently checked. No generic small forbidden count, arbitrary solver lower or NP inclusion.

Dependencies: c4-benign-abstract-capacity-constrained-binary-linear-matroid-parity-integer-resource-rowbasis-Pfaffian-coefficient-random-projection-exact-QP-backend-proof-20261228.md (paired-column Pfaffian identity and actual marker self-reduction), c4-benign-abstract-capacity-paired-matroid-summed-Pfaffian-graded-Hankel-annihilator-syntactic-algebra-target-extension-halfdepth-bases-proof-20261228.md (accepted marked SUM, exact distinct-item noncancellation). Here the target functional is replaced by a direct exponential expression with measured sparse support. This is conditional ordinary mathematical optimization, not a claim about arbitrary signed constraints.

## 1. Actual fixed-cardinality paired item model and cofinite count condition

Let L be a finite set of distinct actual items. Each item i has two given binary columns u_i,v_i∈F2^b (e.g. the actual paired graphic incidence vectors from the earlier cycle split reduction). A selected set I is independent iff all 2|I| labeled pair columns are jointly independent. Equal/zero columns are allowed in the input and may forbid some selections. Distinct items always retain distinct marker IDs even if their columns or counts coincide.

We solve a query of exact size k (reject k>L or 2k>b), with several actual signed integer summary rows A_j=(A_(j,i)) on the item stock. The true summary value is

    c_j(I)=sum_(i∈I) A_(j,i) ∈ Z.

For each j an explicitly listed finite forbidden value set F_j⊂Z is given. The accept condition is conjunction

    c_j(I) NOT in F_j for EVERY j.

This is a cofinite constraint on the actual integer count (for a finite stock and fixed k its possible values form a finite bounded set). Signed summary weights are allowed. All resource values are literal integers, not field residues. The forbidden lists must be exact for the intended constraints; arbitrary count predicates are not claimed to have small such lists.

For example an actual upper bound c_j<=cap is expressible by F_j={cap+1,...,U_j} within the true attainable count range, where U_j is the sum of the k largest entries of that row, including signs. A corresponding lower bound forbids integers from the sum L_j of the k smallest entries up to lower_bound-1; an interval is the union of those outside tails. These are actual safe bounds on possible size-k counts, not a heuristic. If caps near the maximum (or lower bound near the minimum), only few integer values must be forbidden even if the whole range is huge. Conversely a tight equality in the middle of a large range would have a huge forbidden list; this theorem does not pretend it is efficient there. A forbidden threshold list can be explicitly enumerated if its length is measured small, otherwise other backends may be preferable. Remove duplicate forbidden values in each row and values outside the safe [L_j,U_j] range if desired; they never affect true feasibility and can only create unnecessary accidental filter zeros. If an entire possible value interval is forbidden, one may return NO immediately. Empty forbidden lists contribute no restriction.

We keep k fixed for the constructions below. Given a variable-size task, one can later query each admissible cardinality. Cofinite predicates need not be monotone in k, so binary search is not generally justified.

## 2. Random nonzero field scalar gives a one-sided multiplicative acceptance weight

Choose q=2^s sufficiently large as specified below, and choose alpha uniformly in GF(q)^* (NONZERO). For integer c, including negative values, the notation alpha^c means genuine field exponentiation with alpha inverse for negative c. Define

    p_j(Y) = product_{v∈F_j}(Y-alpha^v) ∈ GF(q)[Y],
    f_alpha(c_1,...,c_h) = product_j p_j(alpha^{c_j}).

Minus equals plus in characteristic two. The following elementary property is the central cofinite filter:

- If ANY c_j is forbidden, the corresponding factor has alpha^{c_j}-alpha^v=0 for its v, hence f_alpha=0 for EVERY choice of nonzero alpha. Thus no rejected actual count profile can ever receive nonzero weight.
- For an allowed true count profile, all differences c_j-v for v∈F_j are nonzero integers. A factor vanishes only if alpha^{c_j-v}=1. This is equivalent to alpha^{|c_j-v|}=1, valid also for negative exponents because alpha nonzero. The nonzero univariate polynomial X^{|c_j-v|}-1 over GF(q) has at most |c_j-v| roots (even if characteristic two causes repeated roots). Therefore the uniform nonzero-alpha collision probability for this particular factor is at most |c_j-v|/(q-1).

Let F_tot=sum_j |F_j|, with duplicates removed as desired, and choose D>=1 bounding EVERY |c_j-v| for a size-k set and listed forbidden v in that row. D is deterministically computed from the k-smallest/k-largest actual row sums and the extreme forbidden values (or any more conservative bound). Its bit length is polynomial in the input signed weights and k, even if its numeric magnitude is enormous. If there are no forbidden values, all p_j=1 and no alpha collision condition is needed. For any FIXED acceptable true profile the probability its weight accidentally vanishes is <= F_tot D/(q-1) by a union bound. We do not need to avoid collisions simultaneously for every possible count vector, and do not assume alpha has primitive order or can be found by factoring q-1. This one-fixed-witness collision bound is what permits polynomial BIT complexity even at huge ranges.

Weights are allowed to depend on the sampled alpha. Crucially those weights may accidentally erase an accepted set but NEVER give nonzero weight to a forbidden set. This is a one-sided filter, not an exact deterministic root-of-unity encoding of every integer value on the entire range. A sufficiently large field is needed: for example in GF(32), every nonzero alpha obeys alpha^31=1; a forbidden count 0 and allowed count 31 could collide for all alpha if one unjustifiably used that small field. The stated root bound controls such an issue by field enlargement.

## 3. Direct marked accepted sum via ordinary scalar-weighted Pfaffians

Choose P∈GF(q)^(2k×b) with independent uniform entries, independent of alpha, and independent marker scalars t_i (one per actual item, uniform over GF(q)). Before evaluation regard these as formal polynomial variables. Set U_i=P u_i, V_i=P v_i. For any scalar item weights w_i define the 2k×2k alternating matrix

    M(w)=sum_i t_i w_i (U_i V_i^T - V_i U_i^T).

The paired-column Pfaffian identity proved earlier gives

    Pf M(w) =
      sum_{I: |I|=k}
          det(P C_I) (prod_{i∈I} t_i) (prod_{i∈I}w_i),

where C_I consists of the 2k paired actual columns of the selected DISTINCT items. This is the standard paired Pfaffian expansion; it is valid over characteristic two by its integer polynomial identity (see prior proof). Repeated column values do not merge marker IDs. Its numeric Pfaffian can be computed exactly as unique square root of determinant in GF(2^s) (the alternating determinant identity Pf²=det), with ordinary finite-field Gaussian arithmetic and Frobenius power 2^(s-1).

We need the marked acceptance-filtered sum

    S(alpha,P,t) =
      sum_{I:|I|=k} det(P C_I) (prod_{i∈I} t_i)
                  f_alpha(c_1(I),...,c_h(I)).

Expand each univariate polynomial explicitly,

    p_j(Y)= sum_{l=0}^{|F_j|} a_(j,l) Y^l,

by multiplying its true forbidden-root linear factors. For a multi-exponent vector l, define its coefficient a_l=prod_j a_(j,l_j) and actual exponent row

    g_l = sum_j l_j A_j ∈ Z^L.

Then for any selected item set I,

    f_alpha(c(I)) =
      sum_l a_l alpha^( sum_{i∈I} g_l(i) ).

Substituting in S and exchanging finite sums gives exactly

    S(alpha,P,t) =
       sum_l a_l Pf M( (alpha^{g_l(i)})_{i∈L} ).

Thus each term is one ordinary scalar-weighted numeric paired Pfaffian in GF(q), not a multivariate profile interpolation or high-dimensional determinant ring. Exponents g_l(i) can be negative; use exact integer exponentiation of the nonzero alpha or its inverse. The naïve number of terms is product_j (|F_j|+1), with empty forbidden lists one. One exponent row may encode enormous numeric summary range; its magnitude is handled by repeated squaring in its binary length, not by enumerating all its integer count values.

### 3.1 Exact sparse exponent merging modulo cardinality row

One can often shrink the term count substantially by combining identical exponent directions, including those differing by a multiple of the all-ones row at this FIXED k. For any integer row h of length L, write

    beta=h_1,   h0=h-beta 1.

For every size-k set I, alpha^{sum_(i∈I) h_i} =
alpha^{k beta} alpha^{sum_(i∈I) h0_i}. Thus normalized exponent rows with first coordinate zero can be used as exact dictionary keys, moving their constant factor into the field coefficient. Negative beta is allowed because alpha nonzero. This normalization is an identity only on the stipulated cardinality layer, exactly what the query needs.

Start with dictionary {zero normalized row:1}. For each actual forbidden-row polynomial p_j, for each current normalized direction g and its coefficient a, and each nonzero coefficient a_(j,l), form h=g+l A_j, normalize by beta=h_1 as above, and add coefficient

    a * a_(j,l) * alpha^{k beta}

to key h-beta 1, over GF(q). Remove keys whose coefficient becomes zero. This iterative transform preserves the exact expansion weight on EVERY size-k item set: by induction the previous coefficient for g already includes all past removed cardinality shifts, the next polynomial contributes alpha^{l c_j(I)}, and the new normalization accounts exactly for its additional constant shift. No guessed rank relation or approximate scalar equivalence enters. Two different original exponent combinations with equal normalized integer row are therefore merged faithfully before any Pfaffian evaluation. This can exploit actual dependencies between summary rows (including signed and constant offsets) without computing a count-profile dictionary. One could merge more rows whose evaluated field exponent weights agree modulo alpha's actual order, but this is not needed; exact integer normalized keys suffice.

Let M_sparse be the maximum size of this dictionary during the iteration (and include the actual polynomial lengths and exponent bit encoding). Expansion work is polynomial in L,F_tot, M_sparse and their bit lengths, and the final accepted sum evaluates one numeric Pfaffian per surviving key. Worst case M_sparse can be as large as the naive product, so this is a measured sparsity improvement, not a generic compression. Large integer g entries have bit size bounded polynomially by the actual row entries and explicit number of forbidden list levels; all equalities between normalized directions are tested on literal integer vectors, not approximate field reconstruction. Distinct marker t_i stays fixed across ALL terms of the expansion; recomputing it per term would destroy the exact sum identity. Likewise P and alpha are fixed through the whole query evaluation.

## 4. Soundness, nonzero probability and field BIT complexity

The evaluated sum S answers YES when nonzero. This is one-sided sound for the actual fixed-size feasibility problem:
- a dependent actual column set has det(P C_I)=0 for every projection;
- a forbidden-count actual set has f_alpha=0 for every nonzero alpha by Section 2.
If no acceptable independent size-k set exists, every term of S is zero identically for all choices. Thus a nonzero answer proves existence. No profile counts are rounded or interpreted as field residues.

Conversely suppose a true acceptable independent item set I* exists. With probability at least 1-F_tot D/(q-1), its f_alpha is nonzero by the root bound. CONDITION on any such alpha. The marked polynomial S in P and t is nonzero: its coefficient of the particular monomial prod_(i∈I*)t_i is f_alpha(c(I*)) det(P C_I*), nonzero as a polynomial in P because those actual columns are independent (there is a left projection preserving their minor). Every other actual distinct item set contributes a DIFFERENT item monomial, so cannot identically cancel that coefficient. This argument remains valid even if the sparse exponent expansion has cancellation/merging, since the expansion computes precisely the same polynomial. The total degree in P,t is <=3k (2k determinant degree plus k distinct markers), with f_alpha fixed scalar. By the elementary nonzero polynomial root bound, its evaluated value is nonzero except with probability at most 3k/q. Thus overall failure on true YES is at most

    F_tot D/(q-1) + 3k/q,

apart from any separately bounded field setup failure. No need to preserve simultaneously every acceptable count's filter weight, and no requirement of a primitive field element. This is important for efficient bit complexity.

### 4.1 Large field without enumerating its elements or factoring its order

Choose q=2^s large enough, e.g. q-1>=4 F_tot D / delta0 and q>=12k/delta0 (at least two; empty forbidden lists treated directly). Then the two random failure terms sum <=delta0/2. Field construction/sampling failure can be bounded by the rest of delta0. In particular

    s = O(log(D+1)+log(F_tot+1)+log(k+1)+log(1/delta0)).

D can be exponentially large as a number while log D polynomial in the signed input bit length. This does NOT mean it is permissible to enumerate GF(q) to find an irreducible polynomial or primitive root. A randomized polynomial-bit construction suffices:

- Draw monic degree-s binary polynomials uniformly by sampling their s lower coefficients. Test irreducibility exactly by modular squaring and gcd against X^(2^j)-X for 1<=j<=floor(s/2), and the final X^(2^s)=X modulo the candidate. If reducible, there is an irreducible factor of degree <=s/2 (including repeated factors), which divides its corresponding X^(2^j)-X; the gcd test rejects. Irreducibles pass by the finite field Frobenius identity and absence of smaller-degree factors. A direct implementation uses polynomially many polynomial multiplications/gcds of degree O(s), all over F2. Small s can be handled by named fixed fields.
- For s>=4, the fraction of monic degree-s binary polynomials that are irreducible is at least 1/(2s). One elementary count: in the field of size 2^s the elements of proper minimal degree lie in proper subfields of degrees dividing s, all <=s/2, and there are fewer than sum_{d<=s/2}2^d <=2^(s-1) such elements (strict bound for the small borderline s=4). So at least 2^(s-1) elements have full degree s; each irreducible degree-s polynomial contributes s roots, giving at least 2^(s-1)/s irreducibles among the 2^s monic polynomials. This uses the standard finite-field minimal polynomial/subfield facts and does not require any factorization of q-1. Equivalently the same count follows from the root factorization of X^(2^s)-X.
- Therefore O(s log(1/delta0)) independent draws give a verified irreducible with failure probability at most a chosen fraction of delta0. On exhausting this bound return UNKNOWN/retry, never use a reducible modulus. Arithmetic in GF(2^s) then represented by binary polynomials reduced modulo this verified degree-s polynomial has polynomial bit cost. One can reuse the field across all queries.
- To sample alpha uniformly nonzero, draw s-bit field element and reject zero. This has success probability >=1/2; cap repetitions logarithmically if a worst-case bounded error is desired. Conditional on success the element is uniform among nonzeros. There is no search for a generator, factoring of q-1, or enumeration of all possible count residues.

For any signed integer power alpha^g in the expansion, exponentiate by repeated squaring in O(log(|g|+1)) field multiplications, using alpha^{-1}=alpha^{q-2} or Euclidean field inverse for negative g. The integer exponents can be computed and stored exactly with polynomial bit lengths in the actual weights and explicit forbidden list lengths; if desired reduce them modulo q-1 without requiring factorization. Thus bit complexity is polynomial in input encoding sizes, s and the measured expansion budget, NOT in q or the whole integer count range. The previous coefficient interpolation methods could require pseudopolynomial degrees/count volume; this cofinite method's advantage is specifically when the forbidden lists are small despite the numeric range being enormous.

### 4.2 Work bound

Construct each polynomial p_j by multiplying its true forbidden linear factors, at polynomial cost in explicit |F_j| and field arithmetic (all alpha^v exponentiation by repeated squaring). Naïve number of combined terms (prod_j(|F_j|+1)); or use the exact sparse exponent-direction dictionary of Section 3.1 with measured maximal support M_sparse, working polynomially in L, F_tot, M_sparse, exponent bit lengths and field bits. Each final term costs polynomial finite-field work to build the 2k×2k alternating matrix using actual weighted projected columns and compute its Pfaffian exactly as determinant square root. Thus the decision time is polynomial in ordinary input bit size and the explicit (or measured sparse) expansion complexity, with the stated high-probability true-YES behavior and one-sided soundness. No generic small |F_j| or sparse support guarantee. In particular if there are many moderate forbidden lists with no algebraic direction merges, their product can be exponential. This method complements the earlier small-cap and small-count-profile methods; it does not replace them uniformly.

## 5. Exact fixed-k witness and maximum-cardinality search

Use the same deletion self-reduction as the earlier paired coefficient decision. For a size-k YES, maintain the actual item stock and ask whether deleting one candidate item still permits a feasible independent set of EXACTLY k under the same actual summary predicates. Re-evaluate on that smaller stock (same row weights restricted to its columns; one may remove now-out-of-range forbidden values without changing the predicate on that stock). Use fresh alpha/projection/marker choices to implement the proved one-sided oracle. If YES remove the item; otherwise keep it. Under all correct oracle calls the final inclusion-minimal stock still allowing a size-k feasible set consists of that entire size-k set (any extraneous item would be dispensable). Fixed-k feasible existence is monotone under enlarging the universe even when the actual summary predicate itself is nonmonotone. Test the resulting chosen set using actual binary column independence, exact size, and EVERY actual integer summary/forbidden comparison, not its random weighted filter. If a rare failed decision leaves surplus items or a failed witness check, return UNKNOWN/retry; a reported feasible witness is always a true feasible set. Exact maximum guarantee is high probability as usual.

For maximum cardinality use descending search over all candidate k (or equivalent enumeration) unless separate monotonicity of the ORIGINAL count predicate under deleting selected items was proved. Cofinite restrictions can be nonmonotone across sizes. At a query k recompute its true range bounds using that k, so converting capacities to cofinite tails remains exact. One YES is always sound but some true larger-size queries could falsely return NO; use total failure allocation as usual.

For at most O(L) adaptive cardinality and deletion calls, arrange per-query failure delta0 from the desired overall confidence via union bound, conditioning on every prior history. Field degree can be chosen once large enough for worst actual count bound/forbidden counts over all such queries, with log factors polynomial, or independently per query. If a measured branching solver uses this paired backend further, include its number of true subqueries in the same bound. Random field setup can be verified and reused, with fresh alpha/P,t per decision. Returned objective/witness may be valid yet accidentally suboptimal on the explicitly bounded error event; no deterministic optimality certificate is claimed solely from a feasible witness.

## 6. Strict huge-range tiny GF(2^97) finite control

This pure finite control independently checks the multiplicative/exponent-normalization backend in a regime where enumerating the integer count range would be absurd, without raw physical stock or parameter tuning. Use the SAME six actual graph pair-items on vertices 0,...,6 from the previous synthetic controls:

    i0: (0,1),(1,2)
    i1: (2,3),(3,4)
    i2: (4,5),(5,6)
    i3: (0,3),(1,4)
    i4: (2,4),(3,5)
    i5: (0,2),(1,6).

Actual pair independence is ordinary graphic forest independence. Prescribe k=2. Let M=2^80 and use two true signed integer summary rows

    A1 = [10M+7, 9M+5, -3M+2, 2M+11, -M+19, 5M+1],
    A2 = A1 + M * 1.

Forbid exactly the one largest possible size-two A1 count and the one smallest possible shifted A2 count:

    F1={19M+12},   F2={-2M+21}.

Since the original A1 min is -4M+21, shifting each of two items by M gives the declared minimum A2. Both extremal forbidden sets are genuine independent pairs (items 0,1 and items 2,4 respectively). The actual size-two A1 range bounds from exhaustive distinct sets are

    min = -4835703278458516698824683,
    max =  22969590572677954319417356.

They coincide with -4M+21 and 19M+12. Thus the numerical range exceeds 2^84 while the explicit forbidden lists each have size one. The independent-set count of size two is 13, of which exactly 11 meet both actual forbidden-count conditions.

For exact field arithmetic predeclare degree s=97 and a deterministic small finite control search of monic polynomials (ascending odd low-part coefficients up to 4001; irreducibility test by Frobenius gcd as in Section 4.1). It finds the irreducible modulus

    0x2000000000000000000000041

at attempt 33. This control's deterministic search is only to specify a reproducible sample, not the general algorithm's randomized bounded-time field construction. Use fixed 128-bit xorshift state seed 0x123456789abcdef0123456789abcdef, shifts 23 left,17 right,26 left masked by 2^128-1, take low 97 bits for each requested field scalar in order: alpha, 4×7 row-major projection, six distinct item markers. The fixed nonzero alpha is

    0x1d618e67fd618e4395e6b72fa.

No parameter resampling. Exponential weights computed by exact BigInt binary-field multiplication and signed fast exponentiation; random projection and Pfaffian numeric determinant square root as above.

Two one-root polynomials would naively give 4 exponent term combinations. Exact cardinality-normalizing dictionary sizes are 1 initially, 2 after the first polynomial, and 3 after the second: A2 differs from A1 by a multiple of the all-ones row, so two of the four exponent directions merge with their exact size-two scalar factors. This demonstrates genuine integer signed exponent normalization, not a presumed capacity row rank saving.

Independently enumerate all 15 actual distinct size-two item sets, check graph forest independence and true signed count acceptance, and compute their direct projected determinant-marker product times the actual two multiplicative root factors. At this fixed sample every accepted profile has nonzero weight and every forbidden profile has zero weight (accepted zero weight count 0, forbidden nonzero weight count 0). The sparse 3-term numeric Pfaffian sum and the direct weighted determinant sum agree EXACTLY:

    0x15592963225b5130f64bf16e4.

It is nonzero, correctly establishing a feasible size-two paired independent set in this tiny graph model. This control operates with signed integer exponent magnitudes >2^80 and a 97-bit field, only three scalar Pfaffian terms; it does not enumerate the possible count range. It demonstrates the intended regime and checks the implementation at large exponents, but the general one-sided failure guarantees come from the formal proofs, not a lucky test sample. A no-dependency BigInt JavaScript replay is frozen separately. No raw native stock change or optimizer tuning.

## 7. Scope

The method gives a direct marked linear matroid parity filter for true integer count predicates expressed by SMALL finite forbidden lists (and optional measured sparse exponent-direction expansion). It is an exact one-sided random coefficient algorithm with bit complexity polynomial in log count range rather than numeric range, but still dependent on the actual forbidden list and expansion budget. The explicit random field construction and root-count bound apply to signed exponent differences, not just residues modulo an unverified order. No arbitrary acceptance predicate is claimed cofinite-small, and no generic bound on these budgets, chart rank, larger-block items or raw native decomposition follows. No arbitrary solver lower or NP inclusion.
