# Robust odd-field quadratic nonBoolean responses: bias forces a low-rank diagonal completion

C3/B4, 2026-12-28. Pure cross-field algebra and conditional physical near backend, no data. Unlike the earlier exact Boolean idempotence catalogue, this theorem permits GF(3) quadratic response maps that sometimes take value 2 on the binary template cube. A rare nonBoolean value forces character bias; bilinear decoupling bounds every off-diagonal cut rank; a mechanical disjoint-pivot Schur completion then gives a low-dimensional linear residue representation. As a result an actual mod-three row response family with sufficiently few nonBoolean modes can be rounded by deterministic conditional expectation even at large template dimension. Standard Cauchy–Schwarz, symmetric diagonalization and prior finite residue DP/actual legal trim credited. No generic small nonBoolean mass or favorable response acquisition.

## 1. Character bias of an almost-Boolean F3 quadratic on a binary cube

Let g:{0,1}^d→GF(3) have squarefree Boolean-cube polynomial degree at most two. Its values are not assumed Boolean. All modes are uniform independent binary bits (not uniform ternary input). Let ω=exp(2πi/3) and S=E_x ω^{g(x)}. If

    Pr[g(x)=2] <= ε < 1/3,

then

    |S| >= (1−3ε)/2.                                  (1)

Indeed rotate by exp(−πi/3) before taking the real part: both phases ω^0 and ω^1 then have real part 1/2, while ω² has real part −1. If the actual mass of value 2 is a, the rotated real part is (1−a)/2−a=(1−3a)/2≥(1−3ε)/2>0. Taking modulus gives (1). This uses only the measured output value mass, not an approximate polynomial identity inferred from a few modes.

## 2. Bilinear cut decoupling and exact rank-dependent upper

Partition the d binary variables arbitrarily into disjoint blocks X,Y. Write g on their joint binary cube as

    g(x,y) = g_X(x) + g_Y(y) + x^T M y

over GF(3), with M the actual cross bilinear coefficient matrix; affine/constant terms assigned to the within-block functions. Let R=rank_GF3 M. We prove

    |E_(x,y) ω^{g(x,y)}|^4 <= (3/4)^R.               (2)

Here is the exact Cauchy–Schwarz derivation. Put a(x)=ω^{g_X(x)}, b(y)=ω^{g_Y(y)}, both unit modulus. First Cauchy–Schwarz in x removes a:

    |S|² <= E_x |E_y b(y) ω^{x^T M y}|²
           = E_(y,y') b(y) conjugate(b(y'))
                            E_x ω^{x^T M(y−y')}.

The right side is real nonnegative by the first expression. Squaring and applying Cauchy–Schwarz over (y,y') removes these remaining unit phases:

    |S|^4 <= E_(y,y') |E_x ω^{x^T M(y−y')}|²
           = E_(x,x',y,y') ω^{(x−x')^T M (y−y')}.

All x,x',y,y' are independent uniform BINARY vectors. Set δx=x−x' and δy=y−y' as actual F3 differences. Their coordinates are independent, each with probabilities 1/2 at 0 and 1/4 at each of +1 and −1. Conditioning on δx, the expectation over δy factors coordinatewise. For u=M^T δx its j-th factor is

    E_(y_j,y'_j) ω^{u_j(y_j−y'_j)}
       = |(1+ω^{u_j})/2|²
       = 1 if u_j=0, else 1/4.

Therefore the exact last bound is E_(δx) 4^{−wt(M^T δx)}, a nonnegative real quantity.

Choose R linearly independent columns of M. The corresponding selected output subvector of M^T δx is a full-rank linear map onto GF(3)^R. Its distribution need not be uniform, but the probability of ANY one specified output vector is at most 2^{−R}: choose R pivot input coordinates giving an invertible R×R coefficient submatrix. Conditional on all other δx coordinates, the requested output prescribes a unique tuple of those pivots. They remain independent and each has largest point probability 1/2, giving this conditional bound, hence its unconditional version. This is exact even if certain required pivot values never occur (then probability zero); no uniform ternary input assumption.

The full output Hamming weight is at least that of its selected coordinate subvector. Consequently

    E 4^{−wt(M^Tδx)}
       <= sum_(v∈GF(3)^R) 2^{−R} 4^{−wt(v)}
       = 2^{−R} (1+2/4)^R = (3/4)^R.

This proves (2).

Combining (1)–(2) gives for EVERY partition's cross-coefficient rank R

    [(1−3ε)/2]^4 <= (3/4)^R.

For fixed ε<1/3 choose an integer R_0 such that (3/4)^{R_0}<[(1−3ε)/2]^4. Then any such almost-Boolean g must have every cross rank <R_0. For rational ε this is an exact rational threshold test. We have not asserted the cut ranks of arbitrary quadratics are low, only derived the bound from actual nonBoolean probability.

## 3. Mechanical disjoint Schur pivot and low-rank symmetric diagonal completion

Let Q be the symmetric d×d matrix with its i,j off-diagonal entries equal to the coefficient of x_i x_j in g (and initially any diagonal, e.g. zero). The off-diagonal entries are the meaningful quadratic coefficient bank; on binary variables diagonal squares x_i² equal x_i and may be absorbed into affine terms.

We give an exact constructive low-rank completion from the cut-rank property. Maintain disjoint index sets P,C of equal size r with a nonsingular r×r submatrix A=Q[P,C], starting empty. Let O be all indices outside P∪C. For any distinct i,j∈O, compute the Schur residual

    σ_ij = Q_ij − Q[i,C] A^(−1) Q[P,j],

with zero product for r=0. If some σ_ij≠0, adjoin i to P and j to C. The enlarged nonsingular block has determinant det(A)*σ_ij by the block determinant identity (or ordinary elimination). Disjointness is maintained because i≠j and neither was used. Continue until no such distinct residual remains. This is a polynomial exact greedy search with at most d/2 insertions, and does not need to find a globally maximum cut. Every intermediate r is bounded by some cross-partition rank: extend the disjoint P,C to opposite sides of a coordinate partition and its cross matrix includes A. Hence under the actual almost-Boolean premise r<R_0 throughout. If a search ever reaches R_0, the premise ε is impossible by the previous rank bound, independently of the final completion.

At termination, for all distinct i,j∈O,

    Q_ij = Q[i,C] A^(−1) Q[P,j].

Set COMPLETION diagonal entries on O to this same product with i=j, and leave or choose arbitrarily the remaining diagonal entries on P∪C. All off-diagonal entries of the true quadratic form stay unchanged. The completed O×O matrix is exactly the product Q[O,C] A^(−1) Q[P,O], of rank at most r, and is symmetric (its off-diagonal entries agree with the initial symmetric Q, the new diagonal is scalar). The full completed matrix Q' is symmetric too. Adding the 2r border rows and 2r border columns can increase rank by at most 4r, as seen by writing the full matrix as its exterior O block plus a matrix supported on the border rows and another supported on border columns. Thus

    rank Q' <= 5r.                                   (3)

This bound needs generation of the disjoint pivot minor and verification of the actual outside off-diagonal identities, not an assumption of generic low full rank or an approximate numerical matrix. It is a diagonal completion only; no original cross coefficient is changed.

Put S_mat=(1/2) Q' over F3 (2 invertible), so x^T S_mat x has precisely the original off-diagonal coefficients in the Boolean polynomial. Its diagonal contribution differs from the designated quadratic top by an affine correction using x_i²=x_i. Thus

    g(x)= x^T S_mat x + ℓ'(x)+c

in the Boolean ring for an exactly computable affine correction. Since S_mat is symmetric in odd characteristic, it can be diagonalized as a sum of at most its rank many squares of linear forms. An elementary congruence elimination proof: for any nonzero symmetric matrix there is a vector v with c_v=v^T S_mat v≠0, since otherwise polarization by 2 would force the matrix zero. It suffices to test coordinate vectors and their pairwise sums. Let w=S_mat v. The rank-one symmetric term c_v^(−1) w w^T subtracts the contribution of the nonisotropic line spanned by v; S_mat−c_v^(−1)w w^T annihilates v and restricts to the original form on its orthogonal complement. The line and complement form a direct sum, so the rank drops by exactly one. Repeat to zero, giving x^T S_mat x as the sum of those scalar multiples of (w^T x)^2. All field operations are exact. Equivalently a general rank factorization would give at most twice the number of linear forms without congruence elimination.

Consequently the original g is an explicit function of at most

    5r+1

actual linear GF(3) residue readouts of the BINARY template coordinates (the additional one for the affine correction, fixed offset tracked). This is a bounded readout representation even though g may depend on many input variables and may NOT be exactly Boolean. It is not a claim that its original zero-diagonal coefficient matrix has low rank.

## 4. Exact rarity verification, complete rare-quadratic catalogue, and measured acquisition

For a fixed desired ε<1/3, compute the actual disjoint-pivot sequence above. If it reaches the forbidden R_0, the function cannot have Pr[g=2]≤ε by (1)–(2), and can be marked unrepresented by the rare-value method. Otherwise finish its exact diagonal completion and residue representation. That representation has at most 5R_0+1 linear forms. Under uniform binary template bits compute their joint residue distribution by the elementary additive finite-group DP over GF(3)^(5r+1): independent bit i adds either zero or its known coefficient vector, counts are updated by addition; fixed bits shift the initial residue. Offsets and the exact square polynomial formula turn the residue states into actual g values. The exact count of residue2 is thereby verified, with denominator 2^d. The same DP gives its conditional probability after arbitrary partial template assignments. Work is polynomial in d times 3^{5r+1} exact count operations (O(d) bits). For fixed ε the passing rank bound is a constant, so this is polynomial even at large template dimension. Unlike a premise of low nonBoolean mass, the actual classification of a supplied polynomial into passing or failing at ε is deterministic and exact: a high-rank rejection is certified by the inequality, low-rank cases are counted completely.

It also gives a complete catalogue of all degree≤2 polynomials whose Pr[g=2]≤ε, even when not Boolean: enumerate sums of at most 5R_0 squares of linear forms over GF(3) with arbitrary field coefficients and one affine term (pad unused terms by zero). Every passing function has such a representation by (3), and every candidate's probability can be tested by the residue DP on its own supplied form bank. Keep precisely those passing, deduplicate by exact squarefree coefficient equality. For fixed ε this costs 3^{O_ε(d)} candidates times polynomial measured work. It is polynomial when d=O(log N); unlike exact Boolean q²=0, this rare-nonBoolean catalogue has a constant depending on the error threshold. No generic small template assumption made. If a material's measured affine coefficient projection has small rank, one can instead enumerate its points directly and run the same exact probability test, even with a large template dimension.

For actual mod-three response acquisition, start a global affine linear system on degree≤2 GF3 coefficient arrays with prescribed template maps and all actual row equations f_i+f_j+f_k=1 modulo3 as function identities. These do not impose Booleanity yet. One may intersect each material's projected affine coefficient space with the complete measured rare catalogue (or its directly enumerated passing points), take the GF3 affine hull and pull it back to the full coefficient system. Iterate exact rank drops, preserving every true rare-response family. If finally each relevant material's ENTIRE projected affine space is verified to consist of rare functions (e.g. enumerate its measured low rank and test), then ANY global affine solution has the desired per-material probability bound, with no selector CSP. One may pay unverified projections while choosing an arbitrary global solution; the actual mod-three row coefficient identities still hold. This is a useful measured acquisition premise, not a generic closure-completeness theorem. In particular taking the affine hull of rare candidate functions need NOT itself consist of rare functions: even constant zero and one maps both avoid residue2, but their full GF3 affine hull includes constant two. Such points must be explicitly analyzed or rejected, not presumed safe.

If some binary quadratic response q is known to approximately agree (as bits/field values) with a GF3 quadratic g that may take 2, then nonBoolean mass of g is at most that disagreement rate. Once g's low linear residue representation is verified, clip it to the Boolean function 1[g=1]. This clipped function depends on the same bounded odd-field readouts and differs from q no more often than the original g (on residue2 the original always disagreed with a Boolean bit, clipping can only help or leave that). Thus it meets the structural hypothesis of the preceding mixed exponential-sum/rare-coordinate robust cross-field junta theorem. No exact Boolean polynomial degree of the clipped function over GF3 is assumed, only bounded verified odd-field linear readouts. This extends the cross-field approximation bridge to an explicit nonBoolean relaxation.

## 5. Actual mod-three response family gives a measured legal near witness

Let A be the actual proper square cubic incidence inventory with N divisible by three. Suppose we are GIVEN or have separately acquired degree≤2 GF3 polynomial response functions g_i(η) on a common full binary affine template cube for all actual material IDs (fixed nonlinear or affine prescribed functions checked as needed). Require the exact identity of Boolean-cube polynomials over GF3 for EVERY actual row:

    g_i+g_j+g_k=1.

These are merely mod-three identities; they impose no Boolean values on individual g_i. The acquisition of such an entire low-nonBoolean family is a separate measured task; the theorem does not promise it on arbitrary actual YES or relate an arbitrary GF3 affine solution to rarity.

For each actual material classify its rare2 property by §§2–4 at a fixed measured ε<1/3. For passing maps, retain the exact computed probabilities a_i=Pr[g_i=2] and the low-rank linear residue representation. For every unrepresented/failed map pay its entire material ID (or use any separately supplied exact conditional count). Let P be the number of such paid physical material IDs, and put

    B_bound = P + sum_(passing i) a_i.

There is a deterministic mode with at most B_bound nonBoolean material values. Indeed for passing maps their exact conditional probabilities under partially fixed binary template bits are computed individually by the low-rank residue DP. Fix each bit to a branch that does not increase the sum of their conditional expected nonBoolean count, whose current value is the average of its two branches. At the end at most sum a_i passing material IDs have value2; all paid maps contribute at most one each, giving the claimed bound. This is polynomial in actual material count and template dimension for fixed ε, even if the combined linear generators of all g_i have large rank. Every material/row occurrence is counted physically; alias quotient counts without multiplicity are not used.

At that mode evaluate every actual g_i. Keep values 0 and 1 unchanged as Boolean selected outputs, and replace each value2 by any Boolean bit (e.g. zero). Let B be the actual number of changed nonBoolean IDs. Every actual row with no changed ID has three original Boolean bits summing to 1 modulo3, hence has EXACTLY ONE as an integer count (of possible counts 0,1,2,3, only1 is congruent to1). Thus at most 3B actual rows may fail count-one, since each changed material has exactly three owner incidences. This bound is independent of how the clipped bits are chosen.

For this binary physical word of weight W let n_j count rows of integer selected count j. Its raw parity defect is D_0=n_0+n_2, and degree counting gives

    3W−N = −n_0+n_2+2n_3.

If W is legal (≤N/3), its D≤number of possibly bad rows≤3B. Otherwise delete any W−N/3 selected physical bits (integer by N divisible3). Each toggles at most three row parities. The final LEGAL actual parity defect satisfies

    D <= D_0+3(W−N/3)=2(n_2+n_3) <= 6B
      <= 6 B_bound.

All actual output bits, final weight and original physical row parities can be checked directly. This is a genuine fixed-gap-facing result: a measured 6B_bound<δN supplies a legal below-gap witness, excluding a promised NO with every legal D≥δN. It neither asserts low nonBoolean mass on arbitrary native inputs nor interprets inability to find this certificate as general NO. This bridge is particularly useful because actual mod-three row equations on polynomial coefficients are LINEAR even before Booleanhood, and no accompanying GF2 candidate response family or global small template rank is required. The unresolved part is favorable measured response acquisition/rareness, not the proved residue counting and legal rounding.

## 6. Optional general fixed odd-prime extension

For a fixed odd prime p>3, the same strategy works with a weaker rank constant. If nonBoolean output mass outside {0,1} is at most ε, rotating ζ^g by exp(−πi/p) gives real-part lower

    |S| >= cos(π/p)(1−ε) − ε,

positive for a sufficiently small constant ε (verified threshold). The same Cauchy–Schwarz decoupling across a bilinear cut holds over GF(p), now nonzero output-coordinate factors |(1+ζ^u)/2|² at most ρ_p=cos²(π/p)<1 for nonzero u. The R independent selected outputs still have atom bound 2^(−R) because the binary differences remain independent with maximum probability 1/2 at zero. For small fixed α>0 choose it so

    H_2(α) + α log_2(p−1) < 1/2,

possible for each fixed p. The number of selected output vectors of weight at most αR is at most 2^{R H_2(α)} (p−1)^{αR}≤2^(R/2): the binomial entropy bound follows, for example, by evaluating (1+t)^R with t=α/(1−α)≤1 and retaining terms of degree≤αR. Hence selected output has probability at most 2^(−R/2) of such low weight, and the remainder's phase-factor product at most ρ_p^(αR). Thus

    |S|^4 <= 2^(−R/2)+ρ_p^(αR),

again implying a constant cut rank under a verified positive bias lower. The same disjoint Schur/symmetric diagonal completion works over the odd field, giving bounded linear residue readouts and exact finite-group DP for nonBoolean mass. Certified rank thresholds can use conservative rational upper/lower constants for fixed p. All actual Boolean row counts modulo an odd p are exactly one iff integer one, so the legal clipping proof also transfers. The F3 exact formula (3/4)^R is stronger and serves the main explicit algorithm; no uniform bound for growing p or vanishing bias.

## 7. Independent finite exact controls

Pure fixed abstract replay/result records:

    ../replay/c3-b4-native-abstract-ternary-quadratic-bias-cut-rank-Schur-diagonal-completion-residue-profile-fixed-finite-control-20261228-replay.js
    ../replay/c3-b4-native-abstract-ternary-quadratic-bias-cut-rank-Schur-diagonal-completion-residue-profile-fixed-finite-control-20261228-result.json

checked all 179,424 GF3 quadratic coefficient arrays on binary cubes d=1..4 (including arbitrary nonBoolean outputs and lower affine terms). For each top coefficient matrix the maximum cut rank was computed by literal partition enumeration; the mixed bias norm was exact in integer Eisenstein coordinates and inequality (2) verified as an integer rational comparison, alongside the residue-two projection lower. There were 960 exact greedy diagonal-completion tests (the 760 small off-diagonal banks plus 200 fixed larger dimension6/8 controls), 11,894 literal small-cube symmetric square-form/Boolean-diagonal evaluation checks, and 760 joint residue DP distributions compared to exhaustive true binary values. A fixed sum-of-independent-pair residue test through 20 pair blocks also passed the cut-bias bound. All checks passed. Pure finite algebra, no actual stock search/tuning.

No generic favorable GF3 response degree, nonBoolean mass, projection rank, or complete all-input fixed-gap algorithm is established. The main contribution is the proved robust odd-field bias/cut-rank mechanism, mechanical diagonal completion and conditional actual near construction, which may be useful even where exact Boolean response catalogues are too restrictive.
