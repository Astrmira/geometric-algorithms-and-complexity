# Actual native defect-span masks: polynomial parity safety verification, global coverage by affine slice identities, codimension conditional expectation and legal near-word recovery

2026-12-27. C4. A stronger target-linked mechanism than enumerating small parity-safe defect triples. Every actual defect-one set on an odd chart is an affine slice, and restriction of a quadratic mask to that slice can be tested identically one by exact coefficients, even for a huge candidate support or high joint rank. For fixed required rows, the full family of span masks certifying them is a linear affine feasibility system on mask coefficients. Distinguish SUPPORT-SAFE parity groups from GLOBAL NECESSARY COVER masks: a global mask may use row polynomials outside its covered set because any original exact target annihilates the entire true defect span; it forces precisely the rows whose actual defect-one slices it detects. Cover all rows for exact equivalence, or pay measured uncovered physical mass for true near reconstruction. Deterministic conditional expectation chooses masks covering measurable fractions from actual slice restriction codimensions. A small acquired mask equation bank is solved exactly by earlier quadratic Walsh/Gauss counting (independent of total native kernel dimension); on actual legal trim, uncovered q rows give D<=2q. No generic low codim, low mask count or guarantee that the acquisition reaches the promise gap. The previously verified N45 control supplies a genuine rank-four one-mask example, not a new stock.

## 1. Actual odd chart and genuine defect-span equation space

Use the actual ordinary native proper cubic incidence A. Exact original target means binary x with all INTEGER row counts one. Parameterize the true odd GF2 affine chart Ax=1 mod2 by independent binary coordinates t in V. Additional verified affine restrictions are permitted if the scope is one of those branches and every relevant exact target is retained; for a full input all required branches must be covered. Each actual material x_v is an affine binary readout on V.

For every actual row r=(u,v,w), its Boolean defect indicator is

delta_r(t)=x_u(t) x_v(t) in F2.

It is one iff the actual count is three. It is always degree <=2, with polar rank <=2; zero iff the actual row is good (odd count one). Thus original exactness is delta_r=0 for ALL physical rows. No legal weight assumption is needed for this exact-equation equivalence, and final verification is actual integer rows.

Let L be the binary vector space of quadratic Boolean POLYNOMIAL FUNCTIONS spanned by these true RAW defect functions, with basis found by exact Gaussian in squarefree coefficient coordinates. A mask P in L is an actual linear combination of raw defect polynomials. Every exact original target has P=0, even if P uses defects not subsequently called covered. Store actual coefficients or a verified expression in the RAW functions, so no arbitrary extra equation is introduced. An independently chosen smaller verified subspace L'⊂L may also be used as a candidate bank. The entire L is always available. If a constant-one mask already belongs to L, the chart is exactly infeasible.

Identically-zero RAW defect rows are always good on this chart, need no coverage. Duplicate RAW polynomials may be grouped by exact coefficient equality while retaining their physical weights (number of original row IDs). The following holds with per-row list or such actual weighted list.

## 2. Polynomial safety verification for an arbitrarily large candidate group

For an actual row defect, define its true occupied slice

S_r={t in V : delta_r(t)=1}.

This is exactly the affine system x_u(t)=x_v(t)=1, since the defect is a product of actual BIT readouts. It is either empty or an affine subspace of codimension at most two. This remains true for rank-degenerate rows and arbitrary actual chart origins. Compute consistency and an explicit affine parameterization by Gaussian from the actual readouts.

Consider ANY quadratic mask P, specified by its genuine coefficient vector. The statement

P(t)=1 for EVERY t in S_r                                 (1)

is an exact polynomial-time test: if S_r is empty it holds vacuously; otherwise substitute its actual affine parameterization into P, reduce squares z_i^2=z_i, and test that the resulting squarefree coefficient vector is exactly the constant-one polynomial. This coefficient test is equivalent to the universal Boolean identity, because the squarefree ANF representation of a Boolean function is unique (split f=f0+z f1 and induct on variables). It involves only degree-two coefficient arithmetic; no enumeration of the slice's exponentially many points. Equivalently one could compute the exact restricted quadratic zero count by Gauss, but that is unnecessary for verification of identically one.

For any proposed group G of raw row IDs, let P_G=sum_(r in G)delta_r in F2. The group is safe for replacing its own row-zero equations by P_G=0 iff (1) holds for EVERY r in G with nonempty S_r. Indeed if some selected row defect is present, membership in its S_r implies P_G=1; hence P_G=0 forces all group defects absent. Conversely if all absent, its sum is zero. If (1) fails on any member, the witness point has a present defect and zero parity, so the replacement is unsafe. Thus this is an EXACT polynomial verification even for arbitrary group size and large actual joint readout dimension. Cost polynomial chart arithmetic once per covered row (or per distinct defect polynomial). It improves on the previously proved small-group joint profile enumeration; the special common-intersection triple condition is now just one instance.

If searching for an unknown SUPPORT-SAFE group, write its mask as variable membership bits lambda_r in F2 and P_lambda=sum lambda_r delta_r. For each nonempty S_r, the restriction condition P_lambda|S_r=1 is a family of affine LINEAR coefficient equations in lambda. But it is required only if lambda_r=1. The exact unknown-mask system is thus

lambda_r=1 => all those affine restriction equations,

equivalently lambda_r times each affine residual coefficient equals zero as a binary polynomial. This is a complete quadratic membership-mask feasibility system, and additional desired support sizes/requirements could be imposed separately. It is NOT a single unrestricted linear solve for arbitrary unknown support. If one fixes a required subset of group members and permits more selected members, safety of those additional selected members must also be checked. We do not claim a generic efficient algorithm for finding an optimal support-safe group by these implications.

The next distinct global cover formulation removes that membership complication by defining exactly which rows a necessary mask certifies, not incorrectly declaring every used coefficient-row certified.

## 3. Global necessary cover masks and exact linear intersections

For a nonempty slice S_r and fixed verified defect-span bank L'⊂L, define the actual affine set

A_r = {P in L' : P|S_r identically 1}.                      (2)

Compute it in bank coefficient coordinates. For each basis mask restrict its true polynomial to the row's actual affine S_r; equation (1) says a linear combination of those restricted coefficient vectors must equal the constant-one vector. Thus A_r is exactly an explicit affine linear system in the bank coordinates, possibly empty. All tests are polynomial ordinary Gaussian. For full L it is ALWAYS nonempty for any live row, since delta_r itself belongs to L and equals one on its own slice. With a smaller bank L', a row may not be coverable; record it and retain/pay it as needed. For identically-zero defect rows treat them as automatically covered.

Call an actual mask P a COVER of row r if P belongs to A_r. Then P=0 implies delta_r=0, directly on the chart: if delta_r=1, condition (1) would force P=1. At the same time P=0 is genuinely necessary for every original exact target because P belongs to the actual defect span. Crucially P may have nonzero coefficients of RAW defects OUTSIDE the covered set. Their occurrence in a representation of P does not assert they are covered or safe by themselves. Unlike support-safe group replacement, the exact role here is a globally necessary true equation with a verified subset of rows which its zero value guarantees.

Choose masks P_1,...,P_s in the bank, with covered set R the union of all their actual coverage memberships. Impose P_i=0 for each, and retain all RAW zero equations for uncovered rows if exact equivalence is desired. Then every original exact word satisfies the system (all masks are in true defect span), and every accepted word has every covered row good plus all retained uncovered good. In particular if R covers all nontrivial rows, the masks ALONE give exact original equivalence. If some uncovered rows are intentionally not enforced, their count is a measured physical defect allowance, not a false exact word. This also explains why exponentiating an arbitrary lower-rank polynomial combination is not enough: one must verify actual forced-zero coverage on the slices.

For any FIXED required row set R0, finding a single mask covering all of it is precisely affine feasibility of intersection_(r in R0) A_r, polynomial by concatenating the actual equations. Even if R0 is the entire list with many distinct high-rank row polars, this is only one linear system in the actual quadratic-mask span. If feasible, this mask alone exactly recognizes every true exact word by its zero set, provided all rows were covered. It may be a high-rank quadratic and still solvable by one Gauss count. If infeasible this is only no such single mask in the given bank, not original infeasibility.

One can greedily build a maximally compatible required subset: start empty and successively append remaining row r whenever the intersection stays nonempty, maintaining actual Gaussian. Intersection feasibility can only decrease as rows added, so once a row is rejected at some stage it can never be appended to the final larger required set. The result is maximal (not guaranteed maximum cardinality/weight). Any mask chosen from its nonempty intersection covers all those rows. In fact it cannot cover an outside rejected row, because then appending that row would be feasible. Remove covered rows and repeat, if desired, until enough coverage or a running cap reached. For full L every single nonempty row is coverable, so this always eventually covers all by some finite bank; no generic small number asserted. This is a true linear compatibility acquisition, distinct from the support-membership implication requirement of Section2. No assumption that greedy maximum group size is hard or easy in general is needed.

## 4. Conditional expectation mask coverage from measured actual slice codimensions

There is a quantitative alternative which can mechanically give broad coverage when the actual restriction systems have measured low codimension. Let bank L' have dimension b, uniform mask coefficient vector in F2^b. For a coverable row r, write c_r=codim A_r (rank of its consistent restriction equation system relative to the full b-dimensional bank). Then exactly

Pr[uniform mask covers r] = 2^(-c_r).

For un-coverable rows the probability zero. All c_r and consistency bits are actual exact Gaussian results, not a conjectural distribution of native targets. Give each row its true nonnegative physical multiplicity weight w_r (for duplicate functions, number of actual row IDs). Fix a current uncovered list U. The expected weight actually covered by uniform mask is

sum_(r in U, A_r nonempty) w_r 2^(-c_r).                    (3)

We can acquire deterministically one actual mask achieving AT LEAST this expectation by conditional expectation. Choose bank coordinate bits successively. At any partial coordinate assignment, mask completion is uniform on its remaining unconstrained bits. For each A_r, substitute the fixed coordinates in its actual affine equation system. If inconsistent conditional probability zero; if consistent conditional probability 2^(-remaining matrix rank), with the number of remaining coordinates giving the uniform denominator. Thus the conditional expected covered weight is computed exactly by Gaussian on each row's coefficients. The two possible next-coordinate expectations average to the current one; choose the larger (deterministic tie) and continue. At the full word the conditional expectation is the actual covered weight (each row membership exact), proving the bound. Dyadic rational arithmetic is exact: denominators at most 2^b, numerator bit length O(b+log(sum weights)+log(number rows)), all polynomial; no sampling estimate or numerical floating threshold.

Repeat on the remaining actual uncovered rows. For a clean conditional bound fix c>=0 and define good rows as those whose A_r is nonempty and c_r<=c. Let the total physical weight of all other live rows be q_pay (identically exact rows excluded). Focus (3) on the currently uncovered good rows, while any accidentally covered bad rows improve the result. Each chosen mask covers at least a fraction 2^(-c) of the remaining good weight, hence after s rounds their leftover weight is at most

N(1-2^(-c))^s <= N exp(-s 2^(-c)).

Therefore for any desired epsilon>0, s=ceil(2^c ln(1/epsilon)) (at least one if needed) suffices to leave at most epsilon N good-row physical weight; total uncovered at most q_pay+epsilon N. The acquired actual cover is always verified; one can stop earlier if the measured residual already acceptable. If c=0 one mask covers every such row certainly. This is a deterministic conditional progress/coverage acquisition, not a promise that low c holds (even for highgirth) and no inference from total native nullity alone. A smaller chosen bank may decrease restriction ranks or make rows un-coverable; all such effects are measured.

One may also use the greedy maximal fixed-required-mask intersection of Section3, choose a different verified bank, or combine masks from several banks (all subspaces of true L). All masks remain globally necessary. The new low-codim bound is a precise sufficient condition for finding few masks without solving an arbitrary maximum simultaneous affine-consistency problem.

## 5. Exact quadratic backend and legal native near guarantee

Given acquired actual masks P_1,...,P_s with their verified covered physical rows, solve their full common-zero equations by the earlier actual quadratic Walsh-count method. Reduce their actual polynomial span basis first, size k<=s (if a constant one arises, no common zero). For k independent quadratic equations on d actual affine chart bits, the exact number of common zeros equals

2^(-k) sum_(lambda in F2^k) sum_(t in F2^d) (-1)^(sum lambda_i P_i(t)).

Each inner quadratic Gauss sum is polynomial time and polynomial bit length: isolate a nonzero uv term, sum over its two bits via sum(-1)^(uv+uL+vM)=2(-1)^(LM), recurse, with affine tail exact. This eliminates variables in the exponent algebraically without enumerating all native chart bits. Exact nonnegative count zero certifies infeasibility of mask equations. When positive, condition each free actual chart bit with the same exact count, choose a positive branch, and reconstruct an actual mask-zero native odd word. Complexity 2^k poly(N) including counting self-reduction, independent of total native homogeneous dimension. A true exact chart word always annihilates every mask, so if mask system exactly infeasible the original chart has no exact target. No converse on partial cover.

If every original row is covered by some mask (or identically good), any mask-zero word is exact. Check all actual integer rows, legal weight follows. More generally suppose uncovered rows have total original physical multiplicity q; do NOT reject a mask-zero word merely because an uncovered row is defective if a near-word was the goal. All covered rows are guaranteed true exact by the verified slice identities, so the actual odd word has Q<=q defective physical rows, each count three; every other row count one. Compute Q directly on the reconstructed native word.

For native cubic inventory with N divisible by three (in exact YES this is necessary; standard promise inputs have this divisibility), its selected material count W satisfies

3W = sum actual row counts = N+2Q.

Thus W=N/3+2Q/3. In particular Q multiple three. To enforce legal W<=N/3, remove exactly 2Q/3 selected material bits, in any deterministic order, obtaining a genuine binary word of weight N/3. Each removal changes parity of exactly three incident physical rows, because materials cubic (no claim it removes only defective rows). Initially all rows odd, parity-failure count D=0. After these removals the actual number of even rows is at most three times number of removals, so

D <= 2Q <=2q.                                               (4)

This is the true legal native parity-residual metric (or the equivalent complemented formulation); compute D directly on all original rows at the end. It is NOT a claim that the result is a conflict-free packing—overfull rows may remain—but it is exactly legal weight and actual parity residual in the B2 formulation. If one needs a genuine packing, the separate earlier overfull-removal backend and its appropriate constants apply, not an implicit identification here.

Consequently a measured cover leaving q below half the prescribed fixed promise gap times N and a small acquired mask bank gives a direct conditional promise solver on the actual chart. For a true exact YES within chart, the mask equations have a solution, and any mask-zero word reconstructs a verified legal near word satisfying this strict threshold. If all legal words in promised fixed-gap NO have D>=gamma N, a mask-zero solution would violate this bound whenever 2q<gamma N; therefore the mask system must be infeasible. Exact Walsh testing distinguishes them under this verified coverage condition. For example choose q_pay<=gamma N/8 and epsilon<=gamma/8 in Section4, ensuring total q<=gamma N/4 and a strict margin. If k=O(log N) cost polynomial; if k=O(log^2 N) cost quasipolynomial. The CE bound can achieve such measured k when actual c_r ranks are small enough for the given constant gap. This is a genuinely target-linked certificate on actual rows, not a purported universal acquisition or fixed-gap theorem.

If the actual coverage certificate is too weak, masks may nevertheless yield some useful near word, but no promise decision follows from existence of a mask-zero word unless its verified physical D beats the threshold. If an externally restricted affine branch is used, all target branches must be accounted before an original YES/NO conclusion; the coverage implication itself is valid only on the actual tested chart.

## 6. Strict reused actual N45 rank-four one-mask control

Reuse the physically verified proper connected cubic raw N45 three-grid construction, with nine exact private filler twin pairs. After safe raw private pair recourse (choose one filler zero per actual pair, other dictated; all27 such rows exact) and duplicate-defect grouping, the live core chart has four independent bits u,v,w,z. There are six distinct actual core row/column defect functions, corresponding to the row and column triples of a single 3-by-3 odd grid; each represents the three identical core copies. All raw row polars rank two. From the earlier independent complete raw verification the actual odd grids are the six permutation matrices with no defects, nine cross grids with exactly the corresponding row+column defects, and the all-ones grid with all six defects.

The single actual mask P=sum of the three grid-row defects equals

P=1+u+v+w+z+uz+wv,

rank-four polar. It is in the true span of the core RAW functions and equals ONE on every nonexact core grid (one or three defective rows); hence identical one on EVERY row and column defect-one slice. Its zero set is exactly the six true permutation matrices. This is a strict positive case for the full required-set intersection of Section3: one global mask covers all six distinct raw defect functions, although its displayed support uses only the three ROW representatives, not their COLUMN counterparts. The outside coverage is safe because the one-mask actual identity holds on their true affine slices; there is no need to find a support including every certified row. The remaining private rows were guaranteed by true recourse, and all original physical row backfills hold. Thus this genuinely illustrates the new distinction, not a hypothetical mask on invented events.

A mechanical intersection solve using the six actual affine slice restrictions finds a valid full-cover mask without guessing the three-row support. Any such mask has the same Boolean values (zero at true exact points because it is in the defect span, one on the union of all defect slices); by ANF uniqueness it is the same function P. Exact one-equation Gauss count gives six quotient solutions, and actual filler choices give the same independently checked 384 full original exact words. No new numerical run. This is a strict control, not evidence of low restriction codimensions on arbitrary raw stocks.

In the scalable coupled triple-grid family one can likewise choose a true rank-four mask for each verified grid, covering its six row/column constraints; there is no general guarantee that very few global masks cover all the coupled constraints. Its later useful graph/pencil structure is a separate actual algebraic decomposition, not inferred from the current coverage procedure. The present mechanism is direct raw/affine and may be applied independently of such special parsers.

## 7. Scope

Polynomial verification of any candidate group's parity safety is now independent of group size and joint normal rank. Global coverage masks extend this by separating actual mask support from its verified forced-good row set. Fixed required cover is a true linear solve and codimension-based conditional expectation supplies a concrete deterministic acquisition with measured progress; small acquired quadratic equation bank plus small uncovered physical mass gives a true legal near-word promise solver on the certified chart. We do NOT prove that arbitrary highgirth native inventories have a low-codimension mask bank, that all defects admit a short cover, or that greedy maximal intersections optimize coverage. Unknown-support safe group constraints remain genuinely conditional quadratic implications. No universal NP quasipolynomial or polynomial-time conclusion.