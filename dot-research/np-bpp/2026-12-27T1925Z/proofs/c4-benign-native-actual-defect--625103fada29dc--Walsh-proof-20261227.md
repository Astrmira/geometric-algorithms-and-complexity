# Actual native mask SPAN coverage: dual separating witnesses, exact halving conditional expectation and logarithmic restriction-rank acquisition

2026-12-27. C4. Strengthens the preceding actual defect-span coverage-mask theorem exponentially in its measured restriction codimension. Individual masks need not themselves cover many rows: any mask in their binary SPAN vanishes whenever the chosen basis masks vanish. A row is covered by the span exactly when the true constant-one restriction lies in that span's image on its actual occupied affine slice. Count dual separating witnesses in the residual image quotient; one uniform new mask kills each such witness with probability one half. Deterministic conditional expectation obtains an actual basis bank with the same halving bound by exact binary Gaussian membership probabilities. Thus measured c=O(log^2 N) on almost all physical rows suffices for a quasipolynomial mask count, not c=O(log log N) as in the earlier individual-mask coverage bound. Exact Walsh solve plus true legal parity trim. No universal small c or acquisition of a favorable bank L' proved; this is an explicit stronger target-linked conditional algorithm. Reused actual N45 core illustrates that a SPAN can cover rows no chosen basis mask covers individually; parent exact replay independently verifies counts/potential. No new tuned stock.

## 1. Actual mask bank and the correct coverage notion

Take the actual raw native odd chart (or the particular verified necessary affine branch) with row defect functions delta_r=x_u x_v. A defect-one slice S_r={delta_r=1} is the actual affine system x_u=x_v=1; if empty the row is identically good. Group true identical polynomials with their original physical multiplicities if desired. Work in any verified binary subspace L' of the actual span of raw degree<=2 defect polynomials. Therefore every P in L' vanishes on every true original exact target in the branch. Its coefficients and known expression in true row span retained. The full span is an available default, in which every nonempty row is coverable, but it need not have small restriction ranks. A favorable smaller bank may or may not exist/acquire.

For each live row r choose an explicit actual affine parameterization of S_r by Gaussian. Let

R_r:L' -> polynomial coefficient vector space on S_r

be the exact restriction map, evaluating a bank polynomial on that slice and reducing squarefree Boolean coefficients. This is a linear map on the bank. Let I_r=im R_r, rank c_r. Put b_r equal to the actual constant-one polynomial on S_r. The row is potentially coverable by the bank iff b_r belongs to I_r, directly tested by Gaussian. If not, it must be retained or appropriately paid uncovered; no generic claim of coverage. With full span b_r belongs because delta_r itself restricts to one.

Take a currently acquired mask subspace U⊂L'. We impose P=0 for only a basis of U, equivalent to vanishing of all its combinations. The correct span coverage condition for a row is

b_r in R_r(U).                                             (1)

This is necessary and sufficient for existence of an actual P∈U that certifies P|S_r=1. If (1) holds, vanishing of the basis masks forces delta_r=0 (otherwise that combination is one); the witness mask is obtained by solving its actual linear preimage. This can be strictly stronger than requiring one of the chosen basis masks individually restrict identically to one. All original exact targets still annihilate the entire U because it lies in true defect span. All masks and row memberships are exact coefficients/linear ranks; no pseudo-word.

If row r is covered, adding masks does not uncover it. If every nontrivial raw physical row is covered then common zeros of U are exactly original targets of the chart. If some uncovered rows intentionally remain unenforced, their actual physical weight supplies an explicit near-defect allowance, as in prior coverage theorem.

## 2. True dual separating witness potential

Consider a coverable row r, and write S=R_r(U)⊂I_r, d_r=c_r-dim S. If it is uncovered (b_r not in S), necessarily d_r>=1. There are exactly

2^(d_r-1)

binary linear functionals phi on I_r satisfying phi(S)=0 and phi(b_r)=1. Indeed they factor through I_r/S of dimension d_r, with the single independent nonzero evaluation fixed to one on the class of b_r. These are genuine linear-algebra separating witnesses certifying the target restriction outside the chosen span. If the row is already covered there are zero such witnesses (the indicated equalities inconsistent).

Give each row its true nonnegative integer physical multiplicity w_r. For any chosen subset of coverable rows (the rest may be separately maintained/paid), define the exact potential

Psi(U)=sum_(uncovered coverable r in tracked set) w_r 2^(d_r-1).      (2)

It is a nonnegative integer, and dominates their TOTAL UNCOVERED WEIGHT, since every uncovered live row has d_r>=1. No enumeration of these functionals needed to evaluate (2); ordinary ranks suffice, even if the value is exponentially large in c (bit length only polynomial bank/input dimension).

Suppose we add a single uniformly random P from actual coefficient space L', replacing U by U+span(P). Each previously separating phi survives exactly if phi(R_r(P))=0. Since phi(b_r)=1 it is nonzero on I_r, and R_r is onto I_r by definition, phi composed with R_r is a nonzero binary functional on L'. Thus this event has probability 1/2. No new separating witnesses appear (the image span only grows). By linearity over all current witnesses and physical weights,

E_P Psi(U+span P) = (1/2) Psi(U).                           (3)

No independence between rows, masks or witnesses needed for this identity. This is the basic exponential improvement: one added independent mask can shrink the number of possible obstructions in a given slice-restriction quotient, even before that row becomes fully covered.

For an un-coverable row b_r not in I_r there would be affine contradictions of a different kind which no mask can resolve; such rows are explicitly outside the tracked set. We do not silently set their weight to zero for final coverage accounting.

## 3. Deterministic exact conditional expectation without enumerating separating functionals

We can acquire one genuine mask achieving Psi(new)<=Psi(old)/2 in polynomial work, by choosing its actual coefficient bits in L' successively. Need exact conditional expectation of the post-addition potential for a partially fixed P, not enumeration of the large witness list. Compute it row-by-row using the three true cases below.

For a currently uncovered coverable row, let S,d_r,b_r as above and z=R_r(P)∈I_r. There are exactly three possible outcomes:

* z∈S: image unchanged, still uncovered, contribution w_r 2^(d_r-1).
* z∈b_r+S: target b_r enters image span S+span(z), row covered, contribution 0.
* z outside S union (b_r+S): image rank increases one and target remains outside, hence contribution w_r 2^(d_r-2). This case cannot occur if d_r=1 (then the first two cosets exhaust I_r).

These assertions use binary field: with one new vector the new span is S∪(z+S), so target joins it exactly in the second case. Covered rows already contribute zero always. For d_r=1 evaluate only first two cases, without fractional powers for a nonexistent third case.

Given a partial assignment of coefficients of P, the remaining coefficient vector is uniform on its free binary bits. The probabilities that z lies in S or b_r+S are EXACTLY computable by affine linear equations: find a matrix of annihilating functionals of S in I_r (by Gaussian), apply to R_r(P), and set its values zero or the corresponding b_r values, substituting the already fixed coefficients. Test consistency, then probability zero or 2^(-rank on remaining bits). Third probability is one minus those two. These events are disjoint because b_r not in S. Thus conditional expected contribution can be evaluated from these exact dyadic probabilities and the stated integer weights.

Sum all tracked rows. The average of the two next-bit conditional expectations equals the current conditional expectation, so choose the bit giving the smaller (deterministic tie). At a full coefficient word the expectation equals its actual measured Psi(new); by (3) it is at most half the old. All mask coefficients are true bank coordinates; no hidden target. Dyadic arithmetic bit length is polynomial: denominators divide 2^b for b=dim L', and integer potential terms at most w_r 2^(c_r) (c_r<=b), so total numerator/denominator bit lengths O(b+max c_r+log total weights) up to polynomial factors. Conditional rank systems have polynomial actual sizes (quadratic restriction coefficient data). This is an EXACT deterministic construction, not random trial or approximate expected potential.

If Psi(old)>0 then halving is strict, so the chosen mask cannot lie in the previous U (that would change no image spans or potential). Thus it increases actual mask rank by one. Psi decreases to zero in finitely many steps; on each step preserve actual witness maps/rank certificates for coverage. At rank b all potentially coverable rows necessarily covered by the full bank. If no tracked rows remain, stop. All untracked or un-coverable original row weights remain separately accounted. The acquisition can compare multiple verified banks or initial masks; equations remain true necessary. No generic guarantee of favorable b or c.

## 4. Precise mask count and physical near coverage

Suppose the rows we decide to track are known coverable and have c_r<=c, while total weight of any other live rows is q_pay. (Identically-zero defects do not require coverage.) Start U=0. For a live nonempty row b_r is nonzero, so it is initially uncovered and d_r=c_r>=1. Thus

Psi(0) <= N * 2^(c-1),

where N bounds total original physical row weights. After s actual rank-growth rounds of Section3,

uncovered tracked physical weight <= Psi(U_s)
                                 <= N * 2^(c-1-s).         (4)

For a desired 0<epsilon<=1, at most max(0,ceil(c-1+log_2(1/epsilon))) rounds suffice for remaining tracked weight <=epsilon N, and total original uncovered weight <=q_pay+epsilon N. One may use the simpler safe upper bound ceil(c+log_2(1/epsilon)); stop sooner if actual potential/coverage does so. For exact full coverage when q_pay=0, once Psi<1 its nonnegative integer value is zero, so s=c+ceil(log2 N) suffices (since bound <=1/2). This is LINEAR in the measured restriction rank c plus log inverse tolerance, instead of the preceding individual-mask coverage count O(2^c log(1/epsilon)). The number of masks equals their actual acquired rank, unless early stop. If this bound exceeds the bank dimension, the procedure must already have ended at zero tracked potential by full span.

This theorem is an exact coverage acquisition conditional on actual restriction ranks. It does NOT assert that full defect span or an efficiently recognizable smaller bank has low such ranks. A smaller verified bank may decrease c for some rows, or fail to make b_r attainable. Such rows' weights must actually be accounted for. This is the next important acquisition question in arbitrary native inputs.

## 5. Exact mask solver and legal near promise interpretation

The accumulated actual U has a basis of k<=s quadratic Boolean masks. Solve its true common-zero system by exact character count: for each lambda in F2^k, take the quadratic exponential sum of that actual linear combination, computed polynomially by Gauss pair elimination (sum over one pair uv with affine couplings gives 2(-1)^(LM), then recurse). Sum and divide by 2^k; nonzero count gives a true mask-zero odd-chart word via coordinate conditioning. Complexity 2^k poly(N) including reconstruction; bit size polynomial per sum. Every original exact target in the chart still annihilates masks, so exact mask-system infeasibility certifies no original exact target there. If all raw rows covered, mask-zero system is equivalent to original integer exactness.

If some rows uncovered with measured physical count q, every mask-zero word has at most Q<=q actual count-three rows. This uses span coverage: for each covered row some actual combination in U has restriction one on its occupied slice, so vanishing of all basis masks excludes that slice. It does not matter if no individual basis mask covered that row. For N divisible by3, native cubicity and oddness give selected material count W=(N+2Q)/3, integer. Remove exactly 2Q/3 selected material bits arbitrarily/deterministically, yielding legal weight N/3. Each removal toggles parity of its three actual incident rows, starting from all rows odd; final parity-failure metric D<=2Q<=2q. Check all physical rows and legal weight directly. This is not a claim of packing without overfull rows; it is the requested legal parity residual. If N not divisible by3, exact YES impossible; the standard promise solver can account for that separately.

Hence when the designated gap NO is D>=gamma N for all legal words, a verified mask cover with 2q<gamma N gives an exact promise distinction via this mask solver: YES implies mask zero; mask zero implies physically verified legal near word below gap, excluding promised NO. Coverage and exact solver costs measured, not generic. In particular if q_pay+epsilon N<gamma N/2 and actual c=O(log N), this is conditional polynomial; c=O(log^2 N) gives conditional strict quasipolynomial (s=c+O(log(1/epsilon)) for fixed gap). This is the meaningful parameter expansion from individual-mask random coverage, which required exponentially many masks in c. No false claim that arbitrary native highgirth inputs admit such a bank or enough tracked rows, and any additional affine branches must be completely accounted if seeking an original input NO.

## 6. Actual N45 core span-coverage distinction and independent replay

Use the original raw proper cubic N45 grid control after exact private twin recourse and duplicate-defect grouping (six distinct row/column core defects on four bits u,v,w,z, each representing three physical copies). The three row defects delta1,delta2,delta3 satisfy the earlier true safe parity identity

P=delta1+delta2+delta3=1+u+v+w+z+uz+wv,

which equals one at every nonexact core grid, zero at precisely the six permutations. Consider the two ACTUAL masks M1=delta1 and M2=delta2+delta3 (both genuine in the raw defect span). M1 individually covers its own row event. M2 is NOT the same as P, and its own coverage may be empty. But their span contains P=M1+M2, so vanishing of both forces all six live core defects zero. This shows a true difference between individual-mask coverage and span coverage without inventing polynomials or nonphysical targets. Indeed on the full actual grid, M1 is not identically one on any other defect slice; M2 fails to be one on its selected two row slices at the all-ones grid (where both summands one), fails on row1/cross cases, and each column has a cross with row1 where M2=0. Thus M1 covers one and M2 zero, while their span covers all six.

Root independently enumerated the exact six-function true span on the16 actual odd core profiles: span dimension5; each actual row restriction image rank c_r=4. With unit weight per distinct core function, initial dual witness potential is six times 2^3 =48. Exhausting all32 possible single masks gives arithmetic mean resulting potential24, exactly the halving identity. The actual mask P covers all six at once and gives potential zero, found by the verified greedy/CE rule in that control (physical multiplicity weights multiply the same counts by3). The raw N45 truth counts (six exact core profiles,384 full exact words) were independently reconstructed earlier. No new tuned fixture. This illustrates directly that the measured span mechanism counts true dual obstruction witnesses, not only the number of rows selected by an individual mask.

## 7. Remaining acquisition question

The mask-span theorem's improvement is the measured c+log tolerance bound, with exact coefficient-space conditional expectation and true slice coverage. It does not construct a generally favorable defect bank in which most physical rows have small restriction rank while their constant-one target stays attainable. That is an important separate actual acquisition problem. On arbitrary native highgirth charts the full defect span might have huge restriction rank, and a smaller bank might leave important row slices un-coverable. A useful negative/positive structural result needs to address those actual ranks/coverage, not just count raw defect equations. No generic NP inclusion asserted.