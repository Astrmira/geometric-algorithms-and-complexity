# Affine-flat indicator algebra for binary cofinite paired-matroid filters: parity cancellation and all-different matching expansion

Frozen 2026-12-28, C4. Pure abstract actual binary represented paired items, exact integer count constraints. Extends the small odd-prime resource fingerprint/group-algebra characteristic-two Pfaffian theorem, not an odd-characteristic matroid representation and not a general SAT solver. This removes the need to build the entire residue group algebra in full count rank when the true cofinite predicate has a compressed characteristic-two affine-subspace indicator representation. A concrete all-different family has an exact matching expansion and maximum local codimension only half the ambient difference rank. The number of surviving affine terms and acquisition effort remain essential measured parameters; no general small bound.

## 1. Input and one-sidedness

Use the finite actual paired dictionary (u_i,v_i) over F_2^d, actual signed integer resource matrix A, cardinality k, and finite forbidden lists F_j. A size-k subset I is feasible exactly when its 2k original binary columns are independent and its true integer counts c_j(I)=sum_{i in I} A[j,i] avoid F_j.

For an odd prime p, use the prior exact count-coordinate acquisition

    A mod p = T B + a 1^T,
    sigma(I)=sum_{i in I} B[:,i] in F_p^r,
    c_j(I) mod p = a_j k + T[j,:] sigma(I),

where B is a row-space basis of the actual difference matrix over F_p. Verify all these identities by Gaussian elimination. The integer count residue test is more restrictive than true avoidance. Any witness passing it is a real witness; a true accepted witness is lost only if p divides one of its nonzero forbidden differences. The prior explicit prime-pool lemma gives witness survival >=1-eta for uniform sampling from any pool of >B_bad/eta distinct odd primes, where

    B_bad = sum_{j,v in F_j} ceil(log_2(1+k max_i |A[j,i]|+|v|)).

A sieve up to a polynomial size supplies such a pool. A larger stock and measured cheap-prime filtering is also sound provided the retained pool is still sufficiently large. This proof does not require all primes to preserve the same witness.

For each forbidden pair (j,v), introduce its actual affine equation in the residue coordinate space,

    H_(j,v) = {x in F_p^r : T[j,:] x = v - a_j k mod p}.

These affine hyperplanes may repeat, be parallel, or be the whole space / empty because a row becomes constant modulo p. They are not abstract fake constraints; each is derived from the actual count condition. Let h(x) be the Boolean indicator that x avoids every H. Over F_2, where Boolean multiplication is conjunction and addition is XOR,

    h(x)=product_l (1 + 1_{H_l}(x)).                            (1)

The coefficient field K used for the binary matroid below has characteristic two; the residues x use the unrelated odd prime p.

## 2. Exact indicator algebra and canonical parity cancellation

For affine flats E,F in F_p^r, use their genuine indicator functions

    1_E * 1_F = 1_{E intersect F}.

An inconsistent intersection is empty and has zero indicator. The whole space has the constant one indicator. This algebra consists of Boolean-valued functions reduced modulo two; the formal labeled span of affine-flat indicators may possess further linear dependencies, but the intersection product and duplicate cancellations used here are exact identities of functions, without requiring their linear independence.

Represent a nonempty affine flat by the unique reduced row-echelon matrix for equations R x=b: use independent coefficient rows, store right-hand side, obtain canonical normalized augmented rows with increasing coefficient pivot order. If reducing a system gives a contradictory zero coefficient row with nonzero right-hand side, discard the flat as empty. This canonicalization is exact: for a consistent system the coefficient row space is the annihilator of the direction space and the right-hand sides are uniquely fixed on its affine coset. Thus two nonempty flats have the same canonical equations exactly when they describe the same subset. This also handles zero equations for the whole space.

Start a dictionary D containing only the whole space. At step l, update

    D_new = XOR dictionary(D, {E intersect H_l : E in D}),

where repeated canonical keys toggle their coefficient, and empty intersections are discarded. Use the previous dictionary as a fixed snapshot for all products at that step. The operation is precisely multiplication by 1+1_H in (1). Induction gives

    h(x)= XOR_{E in D_final} 1_E(x).                           (2)

If H is empty the update preserves D. If H is whole, every term cancels against itself and the result is zero; the residue problem is immediately impossible. Repeated actual hyperplanes behave correctly: (1+1_H)^2=1+1_H as Boolean indicator functions, although the canonical dictionary representation need not itself be minimal among all function representations.

Let f be the total number of explicitly forbidden factors after constructing H, and let L_int be the maximum size of any intermediate dictionary. Let s_q be the number of surviving flats of codimension q in the final dictionary, s=sum_q s_q, and w=max_{s_q>0} q (set w=0 if dictionary empty). All are measured from this exact finite acquisition.

There are several useful general finite bounds:

* At any stage every flat is an intersection of some previous hyperplanes, and a **nonempty** flat of codimension q is determined by q coefficient-linearly independent hyperplanes from that subfamily. This is because consistency ensures all remaining dependent equations are implied by that independent subset. Therefore at final stage s_q<=binom(f,q), and at every intermediate stage L_int<=sum_{q=0}^r binom(f,q), also <=2^f. The same bound holds with only the number of processed hyperplanes at that stage. A term with rank zero is simply the whole space.
* Each update uses at most L_int exact RREF intersections and dictionary operations on at most twice that many terms, plus polynomial factors in f,r,log p. This is a finite complete mechanical acquisition; it may be expensive. An imposed cap exhaustion returns UNKNOWN, not a structural claim.
* The final surviving equation rank w can be much smaller than r due to characteristic-two cancellation. A further independent representation may reduce it even more, but is not presumed.

## 3. Evaluate the exact compressed indicator on the true projected Pfaffian

Use the SAME characteristic-two finite field K, random matrix P of shape 2k by d, and actual item markers t_i for all terms of (2), as in the prior verified group-algebra theorem. Let C_I contain the true binary columns of the selected pairs. The true marked coefficient polynomial filtered by h is

    S = sum_{|I|=k} det(P C_I) t_I h(sigma(I)).                  (3)

A selected independent residue-accepted subset gives a nonzero determinant polynomial in P and a unique item monomial t_I. Dependent actual columns always produce zero after binary extension projection. Thus S is nonzero formally iff an actual independent residue-acceptable set exists.

For each affine-flat term E, let R_E x=b_E be its canonical independent equations, q=rank R_E. Write the new actual additive coordinate columns

    B_E[:,i]=R_E B[:,i] in F_p^q.

Since the original coordinates are additive, E membership of an actual subset is exactly

    sum_{i in I} B_E[:,i]=b_E.

Use a separate group algebra K[(Z/pZ)^q] for this term, not the full rank-r algebra. Form the alternating matrix

    M_E=sum_i t_i e_{B_E[:,i]}[(P u_i)(P v_i)^T-(P v_i)(P u_i)^T].

The coefficient of e_{b_E} in Pf M_E equals

    S_E=sum_{|I|=k:sigma(I) in E} det(P C_I) t_I.                (4)

This follows directly from the true Pfaffian minor-summation identity. The ambient group cardinality now is p^q. The prior exact backend computes det(I+z M_E) truncated at z^{2k+1}; unit pivots invert by the finite nilpotent geometric series because the matrix at z=0 is identity. Its z^{2k} coefficient is (Pf M_E)^2. Since p is odd, doubling the residue group is a permutation, and in characteristic two no cross terms survive when squaring. The coefficient at e_{2b_E} is exactly the square of (4); field Frobenius square root recovers its value. This never reinterprets the binary matroid in characteristic p. The q=0 case is ordinary projected binary Pfaffian with no group label.

By (2) and (3),

    S = sum_{E in D_final} S_E.                               (5)

Both the repeated item marker monomials and the equal projection variables are critical. Use the exact same sample P,t for every evaluation (4). For a given subset, its coefficient has parity equal to the number of surviving flats containing its actual profile, which is h(sigma(I)). Every rejected profile cancels identically as a polynomial, not probabilistically. Using independent samples for different flats would destroy this cancellation and is not valid.

If h is identically zero even though the dictionary is nonempty (because of further indicator dependencies), (5) is identically zero as well. Conversely, accepted independent subsets have distinct item monomials and nonzero determinant polynomial, so no false formal cancellation is introduced. As before the formal S polynomial has total projection/marker degree at most 3k. Therefore a random evaluation over K of size >=3k/eta has one-sided failure <=eta conditioned on existence for this p. The odd-prime survival probability from §1 combines by union bound. A positive result is a genuine acceptable binary matroid subset existence certificate; a negative single prime or field sample is not a deterministic NO proof.

The aggregate total group coefficient count is

    V=sum_q s_q p^q <= s p^w <= sum_{q=0}^r binom(f,q) p^q,

before accounting for the common z truncation and polynomial arithmetic factors. Each term uses ring dimension (2k+1)p^q; sequential evaluation can reuse memory with maximum p^w. Dense naive group arithmetic time is polynomial in the term dimensions and hence in V, along with actual input size, field size bit length, and the acquisition bound L_int. This contrasts the original full p^r group coefficient dimension. It is useful if acquisition and V are polynomial or quasipolynomial, even when r is large. There is no generic bound on these quantities. For sampled primes one may explicitly acquire/check these measured banks on a capped budget; selecting a retained pool of sufficiently many cheap primes retains the probability bound.

Witness recovery uses exactly the prior one-sided random exclusion self-reduction. Keep p, original B,T,a, all affine terms, and k unchanged, and restrict only item availability. Each exclusion uses a fresh amplified common P,t sample across all terms of the candidate reduced instance. If no exclusions are erroneously rejected and the initial residue problem was nonempty, the final inclusion-minimal witness-support set contains exactly k actual items. Verify original binary rank and original integer forbidden counts before success. The method never accepts an invalid subset; probability failure bounds use fresh samples and a finite adaptive union bound, not alleged monotonicity of numerical evaluations.

## 4. Strict central triple cancellation and growing product

Take two actual independent residue coordinate directions a,b, with the three central forbidden hyperplanes

    H1: a=0,
    H2: b=0,
    H3: a+b=0.

Over any odd prime, all pair intersections equal the triple intersection {a=b=0}. Expanding (1) yields

    h = 1 + 1_H1 + 1_H2 + 1_H3
              + 3*1_{a=b=0} + 1_{a=b=0}
      = 1 + 1_H1 + 1_H2 + 1_H3    in characteristic two.        (6)

The codimension-two contribution cancels (3+1 even). Thus full actual difference rank 2 gives only rank-one residue Pfaffian projections, plus the rank-zero term. If p>2, profiles outside all three hyperplanes exist, e.g. a=b=1 except p=2 which is outside our modulus scope.

Take m such disjoint direction pairs, all 2m resource normals independent and each module having this actual triple of forbidden forms. Multiplying their exact expressions (6) gives 4^m distinct canonical flats, with each module choosing either no equation or one of three rank-one equations. Independence of the disjoint coordinate planes means distinct choices yield distinct flats and their ranks add. Therefore exactly binom(m,q)3^q surviving flats have codimension q, 0<=q<=m. The full resource rank is 2m, whereas w=m, and the total group coefficient dimension is

    sum_{q=0}^m binom(m,q)(3p)^q = (1+3p)^m,

instead of p^{2m} (the latter may be smaller for very small p or m; the theorem gives a tradeoff rather than unconditional time improvement). For p larger than 3, the ratio of these coefficient dimensions is a strict exponential improvement for growing m. Group algebra dense-operation costs also depend on the dimension of each term. This is an analytic arrangement family, not an assertion that all such directions are available from arbitrary inventories or a hard source.

The exact reduced finite comparison in §6 uses bona fide binary pairs with actual count directions, not just arbitrary profiles.

## 5. All-different counts: exact characteristic-two matching expansion

Consider actual additive signed integer counts c_1(I),...,c_m(I), and the genuine cofinite predicate requiring all of them pairwise different. This is obtained by the actual resource matrix of pair differences c_i-c_j and forbidden value 0 for each i<j. The prime survival argument applies to a fixed true all-different witness because all its differences are nonzero integers. At any residue coordinate profile x, let d_i(x) be the actual affine count residues induced by the original same additive rows; only their pairwise differences are needed, so a common affine offset may be removed.

Define the m by m Boolean equality matrix

    E_ij(x) = 1[d_i(x)=d_j(x)], including E_ii=1.

For a fixed profile, permuting rows and columns together to group equal-value classes gives a block diagonal matrix with one all-ones square block per class. Its determinant over F_2 equals 1 iff every class has size one: a larger block has rank one and is singular. Hence det E is exactly the proper all-different predicate h.

Expand det E in characteristic two. Pair every permutation containing a cycle of length >=3 with the permutation obtained by reversing one such cycle, chosen canonically as the cycle containing the smallest indexed vertex among all long cycles. This is a fixed-point-free involution; the chosen long cycle's vertex set does not change. Symmetry of E makes the two monomials identical. Thus those terms cancel. The remaining permutations are involutions, i.e. disjoint transpositions and fixed points, in bijection with matchings M on the m labeled vertices. A fixed point contributes 1; a transposition contributes E_ij E_ji=E_ij^2=E_ij as a Boolean-valued function. Consequently

    h(x)= XOR_{matchings M on [m]}
                     product_{ij in M} 1[d_i(x)=d_j(x)]
        = XOR_M 1_{E_M}(x),                                   (7)

where E_M is the true affine-flat system of pair equalities for matching M. The empty matching contributes the whole space.

Each consistent flat has codimension at most |M|<=floor(m/2). Canonicalize and toggle duplicates exactly as before, discarding empty systems. The number of matchings of size j is

    m! / (2^j j! (m-2j)!),

so the total dictionary acquisition can directly enumerate at most the sum over 0<=j<=floor(m/2), without building the general 2^{binom(m,2)} intersection expansion. This is a genuine exact cancellation, not a heuristic discarding intersections of greater rank. The specialized matching dictionary and the generic intersection dictionary both represent the same function; they need not be equal as formal dictionaries in every dependent instance, because affine indicators may have further linear dependencies. However every distinct intersection corresponding to a partition of labels has coefficient determined by the determinant/matching expansion over the formal partitions before evaluating actual affine equations, and hence these two dictionaries in this particular all-different setting are equal: apply the expansion in the abstract partition-indicator semiring of label equalities with multiplication by common coarsening. To avoid relying on that stronger formal statement, only functional equality and direct matching-dictionary verification are needed by (5). The finite tests below compare both dictionaries on their independent-direction control.

If the actual count difference directions have full independent rank m-1 (equivalently affine map onto the differences from one reference label), we may identify residue profiles with m arbitrary values modulo a common shift. Any matching equality equations are then linearly independent: in the m-coordinate ambient space the disjoint edge differences are independent and lie in the sum-zero coefficient subspace, which identifies with the dual of the quotient by common shifts. Their zero sets are distinct because each matching imposes precisely its own size-two equality groups, and for any two different matchings, some equality is implied by one but not the other (assign values 0/1 to separate its two vertices under the other matching). Thus no duplicate or inconsistent matching flat occurs at full difference rank. Exactly the displayed number survive at codimension j; the full rank is m-1 but w=floor(m/2). In particular the strict rank reduction holds for m>=3 (equal rank only in trivial small cases). The total coefficient volume becomes

    sum_{j=0}^{floor(m/2)}
       [m!/(2^j j! (m-2j)!)] p^j,

versus p^{m-1}. When p is sufficiently large compared with the matching count this is a strict tradeoff; there is also a potentially large number of terms, so no generic improvement claimed. A small p<m may admit no all-different profiles at all; then the indicator sum is the identically zero function, even if all canonical flats remain distinct. This is legitimate functional cancellation in (5), and it is precisely the type of residue erasure covered by the prime survival theorem.

All-different counts are genuine signed integer constraints; no equality is inferred from an approximate count profile. This theorem does not require pairwise differences of occurrence labels to be independent in general, and the rank verification is explicit.

## 6. Exact genuine binary finite replay

Use the same Fano-containing actual binary pairs in F_2^4 as the prior notes, as bit masks:

    [(3,5),(6,8),(1,2),(4,7)].

Only size-two subsets {1,2} and {1,3}, zero-based, are actually independent. The restriction to the nonzero masks 1 through 7 supplies the Fano plane, so this is a true binary/nonregular representation. No odd-characteristic representation of that matroid is used.

### Central triple control

Actual count rows a=[0,0,1,0], b=[0,0,1,1], a+b, forbidden zero in each. The actual independent subset profiles are respectively (1,1) and (0,1). The former is accepted at p=3,5,7 (and true integer counts), the latter rejected. The rank is 2 at all three primes. The exact final dictionary has four flats of maximum codimension 1, and peak intermediate size 4. Aggregate residue coefficient volumes at these primes are 10,16,22, versus full 9,25,49. This records the p=3 case where the compressed dimension is not an improvement, honestly.

### Four all-different control

Actual additive count rows, including reference row zero,

    c0=[0,0,0,0],
    c1=[0,1,0,0],
    c2=[0,0,2,1],
    c3=[0,0,3,2].

Use all six actual pair difference rows with forbidden zero. The difference rank is 3 modulo p=3,5,7: in the first-reference difference basis the last two coordinate directions have determinant 2*2-1*3=1. Actual independent profiles are counts (0,1,2,3) and (0,1,1,2); only the former is truly all-different. At prime 3 both fail (four distinct residues impossible); at p=5,7 the former survives. Generic canonical affine intersection expansion and direct matching expansion both give the same 10 surviving flats (one whole, six rank-one, three rank-two), maximum codimension 2 instead of full 3, and peak intermediate size 10. Aggregate compressed coefficient volumes 46,106,190 versus full 27,125,343.

### Signed offset, empty/whole and repeated affine conditions control

Use four actual integer rows

    [2,2,2,2],
    [1,1,3,1],
    [3,3,5,3],
    [0,0,0,0],

with forbidden lists {7}, {4,9}, {8}, {1}, and the same k=2. This has residue rank 1. At p=3 the first constant count 4 coincides with forbidden 7 and forces an empty feasible residue menu (whole forbidden hyperplane); the final dictionary is empty. At p=5, the two congruent forbidden values 4,9 of the second row and the actual offset of the third row produce repeated affine flats and cancellations; one true independent residue witness remains. At p=7 no independent residue witness remains despite a nonempty final dictionary. This checks constant, affine, duplicate and empty cases mechanically.

### Replay results

Standalone file:

    c4-abstract-binary-pair-affine-flat-indicator-parity-compression-all-different-matching-expansion-GF32-residue-replay-20261228.js

Fixed GF32 field sample from prior controls, P rows [21,13,22,11], [15,23,23,22], [6,24,6,24], [29,30,23,20], item sample t=[11,20,11,8]; all field nonzero inverses checked. For every one of the nine case/prime combinations:

* independently compute the actual modulo-p resource basis and verify each actual count identity;
* build exact canonical affine-flat dictionary, and directly compare its function to the true residue predicate on **every** full residue profile (total 9+25+49+27+125+343+3+5+7=593 profiles);
* evaluate each term using its own group-algebra doubled Pfaffian determinant and the same P,t; compare the XOR to the full group-algebra Pfaffian filter and independent direct enumeration of the six actual pair subsets;
* compare the direct all-different matching dictionary to the generic intersection dictionary under the verified full independent rank.

All comparisons pass. Exact filtered field samples: central triple 8/8/8; four all-different 0/8/8; offset/duplicate example 0/17/0. The witnesses are independently verified by binary rank and actual counts. These controls verify exact arithmetic and strict constant-rank savings on finite real paired dictionaries; they do not establish an unproved universal rank bound by testing. The proofs above give the finite algebraic and probabilistic guarantees.

## 7. Scope

An exact canonical characteristic-two affine indicator decomposition, applied to the actual odd-prime residue filter, permits multiple genuinely lower-codimension projected binary paired-matroid Pfaffian evaluations in place of a full high-rank group dictionary. The special all-different matching expansion is an exact nonlocal combinatorial identity, not arbitrary pair relaxation. All one-sided prime and field failure conditions are inherited with the same fixed actual witness argument. The number of retained affine terms, acquisition cost, maximum codimension, and resulting group coefficient volume are measured. There is no generic small parameter, no hardness or arbitrary lower bound, no direct NP inclusion, no high-girth lifting claim, and no change of the actual binary representation or true integer count semantics.
