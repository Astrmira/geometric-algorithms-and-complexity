# Basis-free actual semantic affine-hull saturation under a hidden mixed P4 chart: exact no-majority existence and effective non-X rank sampling of verified targets

**Purpose.** A semantic bypass of unknown (even computationally hard) phase-basis acquisition. Given actual explicit or implicit factor tables, the algorithm uses only repeated exact affine hull restriction and, when desired, uniform sampling of its final actual affine space. A common hidden mixed P4 preservation comparator implies a precise semantic structure of the stable factors even if the basis and operation tags were NEVER acquired. In particular no-majority hidden A/O/X closure gives conditional exact existence at nonempty stabilization; effective non-X rank gives an actual verified RP witness under the true-target premise. This is distinct from the prior active canonical guard solver, which starts from a supplied/acquired tag tuple. For arbitrary factors without the hidden comparator, the saturation is always target-safe but stable nonempty is NOT an unconditional YES. No generic low effective rank or favorable hidden comparator, no raw experiment.

We use the actual Boolean operation types AND, OR, majority, ternary XOR (P4), each coordinatewise in some common unknown invertible affine coordinate system. The factor bank is on a full actual affine phase domain (or an explicitly known invariant ambient affine subspace). When extra necessary chart equations are included, they either belong to the factor bank or the comparator is explicitly for the resulting ambient phase chart; we do not silently assume an arbitrary affine restriction closed under it. All final physical interpretations require complete actual factor semantics or separately verified backfill.

## 1. Separately affine preservation survives affine hull, even hidden affine conjugation

Let V be an actual finite-dimensional affine phase space over GF(2), initially identified with all binary values on a phase-coordinate basis. A hidden comparator means there is one unknown invertible affine map C from V to binary coordinates, and one fixed P4 tag on each such coordinate, defining the following common ternary operation on actual phase vectors:

    p(x,y,z) = C^{-1}( coordinatewise p_i(Cx,Cy,Cz) ).

Assume every actual factor relation R_e⊂V is preserved by p (the operation is common across all factors). It includes arbitrary unknown affine translation, not only a linear basis change.

Every Boolean function of three bits is affine separately in each ONE input bit with the other two fixed. Hence the coordinatewise operation is affine separately in each phase-vector argument. The invertible affine conjugation preserves this property. This is "multi-affine" only in the separate arguments; the joint operation can be nonlinear. For example majority is degree two and AND/OR degree three in the Boolean polynomial ring. We never claim the operation is jointly affine.

If R⊂V is any nonempty p-closed set, its affine hull aff_GF2(R) is also p-closed. Indeed write x=sum_i α_i r_i, y=sum_j β_j s_j, z=sum_l γ_l t_l as affine combinations of actual rows, so each coefficient family sums to one in GF2. Affinity in each separate argument successively expands

    p(x,y,z)=sum_{i,j,l} α_i β_j γ_l p(r_i,s_j,t_l).

Each summand is in R by preservation, and the total coefficient sum is (sum α)(sum β)(sum γ)=1. Thus the output belongs to aff(R). This proof is invariant under hidden affine coordinate conjugation; translations do not disappear incorrectly because all combinations are affine, not arbitrary homogeneous spans. Intersections of p-closed sets are also p-closed.

This elementary lemma is the structural reason our algorithm can work without first acquiring the potentially difficult hidden coordinate basis.

## 2. Exact affine hull saturation algorithm and literal local oracle

Begin with A=V (the entire actual current phase chart). Repeat for every factor e:

    R_e^A = R_e intersect A,
    if R_e^A empty, return TRUE INFEASIBLE;
    A := aff_GF2(R_e^A).

The new A is contained in the previous affine A, so whenever it changes nontrivially its affine dimension drops by at least one. If a whole sweep makes no change, then every retained R_e^A is nonempty and has affine hull equal to the SAME stable A. At most dim V strict rank reductions; exact Gaussian elimination gives polynomial work in the input plus affine hull support-query cost.

This algorithm is always target-safe: any exact common target remains in every updated affine hull. An empty factor in the current chart is a genuine contradiction for all exact targets, even without any hidden comparator. Conversely a stable nonempty chart alone is generally NOT a YES answer. Under the hidden comparator all current affine spaces and factor intersections remain p-closed by §1, and the next sections analyze their structure.

**Actual implicit syndrome factor oracle.** If an input factor is R_e={x:L_e x+c_e∈M_e} with an actual allowed syndrome table, and current A=x_0+S with explicit direction basis, compute the reachable syndrome coset h+L_e(S). Enumerate exactly the allowed table M_e entries lying in that coset. If none, R_e^A empty. For each allowed syndrome get one x_m∈A of that syndrome by Gaussian solving, and compute K=S∩ker L_e. All actual solutions of the factor within A are the union of the cosets x_m+K. Choose one x_ref among the witnesses; their affine hull is exactly

    x_ref + span( K, {x_m+x_ref : m reachable allowed} ).

The inclusions follow because every coset is present and no other solutions exist, and each actual witness and all private kernel shifts belong to the relation. This is polynomial in explicit syndrome table size, current phase dimension and factor input bit length, even if the full Boolean relation is exponential. For an actual explicit table of values on a linear/affine projection of the phase variables, use each listed allowed local tuple as an allowed syndrome state, test extendability to A by Gaussian, and compute the shared kernel in exactly the same way. For an ordinary full explicit relation, directly filter its actual rows and compute their hull. For truly arbitrary succinct constraints without such an exact local affine-hull oracle, this theorem does not claim polynomial access.

The algorithm itself neither needs to discover the hidden comparator nor evaluates any of its operations. Only its semantic guarantee below uses that premise. We do not conflate an arbitrary necessary affine outer menu with the complete factor relation used in these local hulls.

## 3. Guard least tuple determined by the common affine hull

Work now in the hidden coordinates only for the correctness proof. Partition their labels into G (guards, types A or O), M (majority axes), and X (parity axes). Orient each A-guard by ordinary bit order 0<1 and each O-guard by reverse bit order 1<0; their binary meet is AND or OR respectively. Denote nonguard coordinates N_g=M union X (not the physical inventory size).

At stable A, every R_e^A and A itself is nonempty and p-closed, and aff(R_e^A)=A. Their projections onto guard coordinates are closed under the oriented meet: either evaluate the ternary guard op on repeated arguments or use the derived operation below. Every finite nonempty meet-closed projection contains its oriented least tuple g_e, obtained by meeting all its allowed tuples coordinatewise.

Crucially this tuple is determined by its affine hull, even though the hidden coordinate system is unknown. For a single guard coordinate, its least value is the bottom of the orientation if that value is attained by ANY allowed projected tuple; otherwise the coordinate is fixed to the top. An affine hull over GF2 changes neither a fixed coordinate value nor whether both coordinate bits occur: projection of the affine hull to one bit is the affine hull of its projection, and the only possible nonempty sets of bits are singleton or {0,1}. Moreover affine hull commutes with any fixed affine projection, including this hidden-coordinate projection. All the guard projections thus have the same affine hull, namely the guard projection A_G of the common stable A. Their oriented coordinate minima coincide. Because each projection is meet-closed, this simultaneous coordinate minimum is indeed an attained tuple in each projection. Denote it g_0. The ambient guard projection has that same least tuple.

The argument neither computes g_0 nor assumes a locally chosen least assignment is globally compatible merely because each factor has some witness. The next transfer identity gives compatibility with ALL nonguard combinations that occur.

## 4. Exact canonical guard transfer and majority/parity decoupling

The derived binary operation

    t(x,y)=p(x,x,p(x,y,y))

is a term of actual preserving operations. In hidden coordinates, on A or O guards it is the oriented meet, while on majority and parity coordinates it is the first projection. Check directly: M(x,y,y)=y then M(x,x,y)=x; X(x,y,y)=x then X(x,x,x)=x. A/O idempotent absorption gives the meet on guard coordinates.

Take any actual nonguard projection tuple u occurring in R_e^A, with witness x=(g,u). Choose a witness y in the SAME factor having guards g_0 (exists by the preceding least-tuple argument). Then t(x,y)=(g_0,u) belongs to R_e^A. Thus the conditioned fiber at g_0 realizes EVERY one of that factor's original nonguard projection tuples, not merely unary projections or separately chosen majority/parity values. This also holds for ambient A.

Let Q_e be the full nonguard projection of R_e^A. It is preserved by the corresponding mixed M/X operation, since projection of a preserving relation is preserving (lift each input tuple independently and project the output). The derived binary operation

    s(x,y)=p(x,x,y)

on these nonguard coordinates copies the M coordinates of x and the X coordinates of y. Therefore Q_e is exactly the Cartesian product

    Q_e = Q_e,M × Q_e,X.                                (1)

Indeed for any desired M-projection m and X-projection x choose actual witnesses in Q_e separately, then s combines them into (m,x). This is equality of the actual finite relation, not a marginal gluing hypothesis.

The nonempty X projection Q_e,X is closed under ternary XOR. Hence it is affine: anchor one point x_ref; differences from it contain zero and are closed under addition by translating the ternary XOR law, giving a linear subspace. Its affine hull is itself. Since aff(R_e^A)=A and affine hull commutes projection, we obtain

    Q_e,X = A_X := pi_X(A)                               (2)

for EVERY factor. Thus the parity-axis choices impose NO restriction beyond the shared ambient affine chart after the exact saturation. No X-basis variables need be discovered to prove this.

For completeness the ambient affine space A itself is a Cartesian product on these coordinate sets. Write A_G for guard projection and A_N for nonguard projection. By the same transfer identity, its fiber at g_0 realizes all of A_N. Every nonempty guard fiber of an affine space is an affine coset of the SAME kernel of guard projection on its direction subspace, so all have equal cardinality/dimension. Each such fiber is contained in A_N, and the one at g_0 is the whole A_N. Hence every guard fiber is the whole A_N, proving

    A = A_G × A_N.

On A_N the same binary s mixing gives A_N=A_M×A_X. All three sets are affine projections of the affine A. Consequently

    A = A_G × A_M × A_X.                                (3)

This ambient factorization is a derived exact statement in the hidden coordinates. The actual algorithm does not assume the original factor scopes form a product or that one may glue arbitrary independently chosen profile means.

## 5. Basis-free conditional exact existence and density of actual targets

### No majority case

If the hidden comparator has only A/O/X tags, there are no M coordinates. By §§3–4, EVERY factor contains each pair (g_0,x) with x∈A_X (as an actual element of A). Thus stable nonempty A implies a true common target. Conversely if saturation ever finds an empty factor, there is no target. This proves deterministic polynomial-time exact decision on the PROMISED hidden A/O/X-preservation class whenever the local affine-hull oracle is polynomial, without knowing or acquiring the hidden basis/tag tuple. The representation-search NP-hardness of favorable bases does not itself block this semantic algorithm. On arbitrary inputs outside that hidden comparator promise it only provides sound NO from an empty hull; stable nonempty is NOT a certified YES and should not be reported as such. Also the proof of existence does not give an explicit g_0 or target if the hidden chart is not acquired.

A particularly simple special case: if the full affine stable phase space contains the ORIGINAL zero and a common uniform AND operation exists under a hidden LINEAR (not translated affine) chart, then each factor's full affine hull containing zero and meet projection argument gives zero itself as a target. In the general hidden affine-conjugated A/O/X case the canonical g_0 need not correspond to zero in original coordinates, so do not assert this special statement without its linear-origin premise.

### Majority may remain, but effective non-X rank controls verified sampling

For a hidden P4 comparator with majority axes, stable nonempty A alone does not guarantee a target; the majority projections Q_e,M may have conflicting constraints. Suppose a true common target exists, necessarily in the stable A. Let m_* be its (possibly unknown) majority projection. It belongs to every Q_e,M. Equations (1) and (2) imply that for each x_X∈A_X, the combination (m_*,x_X) is in each actual Q_e. The canonical guard transfer then gives

    {(g_0,m_*,x_X) : x_X∈A_X}
          subset of the actual common target set in A.    (4)

This is an actual affine subspace of dimension dim A_X, not a formal marginal-law or cosmic witness count. By (3) its density in the actual stable affine space is

    >= 2^{dim A_X - dim A} = 2^{-r},
    r := dim A - dim A_X = dim A_G + dim A_M.            (5)

Here dim means affine dimension. The effective non-X rank r can be less than the number of hidden non-X coordinates if exact affine saturation has fixed or aliased some of their directions. We do not have to know the hidden coordinate basis, g_0, m_*, or A_X to SAMPLE from A: Gaussian gives an actual affine origin and independent basis; sample unbiased binary coefficients and evaluate actual factor membership/witness. Each trial succeeds with probability at least 2^{-r} under the true-target hidden-comparator premise. Independent O(2^r log(1/eta)) trials give verified target probability at least 1−eta. If a bound r_0 is proposed, use that many trials based on r_0; if none succeeds, return UNKNOWN (apart from exact empty-hull contradictions). Never claim existence merely from failed random samples. No false accepted target, since every sample is checked on the actual factor relations and any needed physical backfill.

If there are no M axes, under its hidden comparator stable nonempty already proves existence as above, so the same sampling guarantee needs no additional target premise. If r is large it may still be expensive to extract a witness; conditional existence is distinct from verified actual target extraction. With r=O(log N), sampling polynomial, r=O(log² N), QP.

For a native rank2 odd chart and comparator with small ordinary non-X axis count, the prior direct rank-hitting Gaussian solver can already be faster without tags. The new value of (4)–(5) is semantic structure and basis-free actual sampling on arbitrary complete factor banks, including macro factors with implicit low-rank syndrome representation, and the unknown hidden A/O/X decision promise even when the non-X count is large. No universal density lower bound for arbitrary true YES is inferred.

## 6. Conditional fixedgap use with an actual paid factor bank

The algorithm may run on a verified retained semantic factor bank after removing a conservatively accounted original physical owner union of cardinality P (supplied or acquired by some separate valid structural method). Suppose hidden P4 comparator preserves the RETAINED factors; it need not preserve paid/omitted factors. Keep any necessary affine chart conditions which cover all original true targets and are compatible with the comparator on this phase domain.

If a true original exact target exists, it survives the retained-factor saturation. With the measured effective r premise, uniform sampling produces a true retained-factor witness with probability bound (5). If retained complete semantic reconstruction guarantees every original uncharged owner exact, independently evaluate the actual physical Boolean word and row counts. Legal trim on the raw proper cubic inventory gives D<=2P+(N mod 3), exactly as in the preceding general paid-factor proofs: if overweight, 3w=N-q_0+q_2+2q_3, remove w-floor(N/3) selected materials and increase even-parity defect by at most3 per removal; D_after<=2q_2+2q_3+mod<=2P+mod. If the word remains in the original odd chart, this simplifies to q_0=q_2=0 and D_after<=2q_3+mod. The final legal word is always actually verified, not a pseudo moment.

Thus below-gap verified near witnesses follow conditionally when the true target, retained hidden comparator, effective r and measured P are favorable. This is an actual sample-based semantic route without acquiring the hard coordinate basis. It does NOT identify the paid set automatically, and one must not saturate deliberately incompatible discarded factors then assume hidden preservation still holds. If an arbitrary outer menu retained solver has no exact private backfill, the physical guarantee is absent. No generic comparator/rank/owner budget is proved.

## 7. Strict finite controls (literal truth cases, not raw sampling)

The companion `B2-native-actual-basis-free-hidden-P4-affine-hull-saturation-canonical-fiber-density-fixed-control-exact-replay-NAV-20261228.js` exact JS replay checks the following three controls on their fixed small abstract phase spaces.

**Nontrivial unknown no-majority chart.** The earlier rank2 basis-switch control has original phase bits e0,e1,e2, first factor R1 excludes assignments 0,3 and second R2 excludes 1,4. Both have full affine hull, so saturation remains the entire eight-element phase space. Zero is NOT a true common target (violates R1). Yet in hidden basis (e1,e2,q=e0+e1+e2) tags O,O,X preserve both, as proved and replayed previously. The common oriented least guards are (1,1), and either X bit is allowed, giving actual canonical target fiber {6,7} in original bit order. These are true members of the intersection {2,5,6,7}; the effective non-X rank is two, giving guaranteed density at least1/4 (actual density1/2). This illustrates conditional semantic existence/sampling without having to acquire that basis; the proof does not choose original zero incorrectly.

**Majority-only stable but empty intersection.** On two Boolean bits take FOUR factors, each forbidding one of the four distinct assignments (each allowed table has three rows). Each factor is preserved by common coordinatewise majority, because if output were a forbidden pair, each of its two desired bits would occur in at least two inputs, so some input already has both and is forbidden. Each has full binary affine hull; saturation remains all four points. Their intersection is empty. This explicitly falsifies "stable nonempty implies YES" when M axes are allowed without a true-target premise.

**Actual affine saturation can require multiple rounds.** Hidden coordinate g tagged A, x tagged X. Let R1 require g=1 (x arbitrary); R2 allow all g=0 words and only x=0 when g=1. Both preserved by (A,X): for R2 output g=1 requires all input g=1 and then all x=0, otherwise unconstrained. R2 initially full affine hull. Ordered sweep R2 then R1 first fixes g=1; the next R2 hull fixes x=0. Stable singleton is the true target (g,x)=(1,0). This is not one initial global affine-hull computation; iteration is needed.

All replay statements are on explicit phase controls, independent of actual raw stock and no new compiler/lift claim.

**Peer review:** Graph independently verified separately affine closure under affine conjugation, guard coordinate-variation least tuple determined by common affine hull, t's transfer of ALL nonguard combinations, actual M/X Cartesian factoring, common X-affine projection, ambient product and cardinality proof, noM conditional existence and true-target density with actual verification. The strict finite cases were independently evaluated exactly by the companion control. No universal small effective rank, hidden comparator, or original fixedgap solver asserted.
