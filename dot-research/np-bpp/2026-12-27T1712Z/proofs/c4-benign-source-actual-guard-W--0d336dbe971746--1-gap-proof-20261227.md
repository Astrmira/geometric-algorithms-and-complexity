# Exact guarded uniform-source min-max shift acquisition: paired syndrome profiles and distinct parity-column-type correction witnesses

2026-12-27. C4. Standalone exact strengthening of the actual guarded sparse-Walsh uniform-total-defect upper-bound acquisition. The earlier L1 bound was pointwise safe, but not necessarily the exact worst guard-word change, because projected characters may be dependent. Here the input and direction readouts share an actual binary code with different affine offsets, so one can exactly optimize the worst-case change under measured rank/nullity or distinct parity-column-type parameters. A strict proper bounded-occurrence actual control shows a genuine uniform shift missed by every L1 upper-bound candidate. No generic small measured parameter, coverage theorem, or NP inclusion is asserted.

## 1. Exact actual min-max objective after guard projection

Let F(t) be the true total weighted ordinary OR3 failed-clause objective on any verified affine binary source chart, in Gaussian coordinates t∈F2^d. Expand the actual literal false products into sparse exact real Fourier coefficients Fhat_q, at most 8 per actual clause before aggregation. Write chi_q(t)=(-1)^{q(t)}. For a direction h,

Delta_h F(t)=F(t+h)-F(t)=-2 sum_{q:q(h)=1} Fhat_q chi_q(t).

Let P=t0+H be a nonempty affine guard slice of the chart, with guard form span W of rank g and H=W^perp. As before enumerate all alpha evaluations of h on W, and write h=h0+k, k∈H, in such a branch. Group actual Fourier keys q by cosets modulo W. Choose representative q_i of each nonzero coset; the zero coset uses representative 0. The restricted directional coefficient for coset i is a known rational unary two-value function of z_i=q_i(h):

a_i(z_i)= -2 sum_{q=q_i+w in its coset}
                Fhat_q (-1)^{w(t0)} 1_{z_i+alpha(w)=1}.

The constant term C_0 is fully fixed by alpha. On an actual input t in the guard, let b_i=q_i(t). Then

Delta_h F(t) = C_0 + sum_i a_i(z_i)(-1)^{b_i}.                    (1)

Both z and b are actual affine readouts of H: z belongs to q(h0)+image(q|_H), b to q(t0)+image(q|_H). The underlying linear code is identical; their affine syndromes can differ. The conservative previous optimizer minimized C_0+sum_i |a_i(z_i)|, which is a valid upper on (1), but allows impossible combinations of adversarial signs. The exact desired bound is

min_{actual h with alpha} max_{actual t in P} Delta_h F(t).       (2)

The aim is an exact fixed global shift for that condition, not a state-dependent mapping or a local source improvement at one selected assignment.

## 2. Component decomposition and exact rank multiple-readout side

Compute the fundamental-circuit direct-sum components of the actual projected forms q_i|_H (nonzero and distinct by the coset construction). Their spans are independent; any evaluations on the different spans can extend simultaneously to H, by linear algebra. Consequently the affine images of z and b each factor as products of component affine images, with known offsets. Substituting in (1), maximum over b first separates into sums of component maximum values for the chosen z; minimization over z then also separates:

(2) = C_0 + sum_{components C} min_{z_C feasible} max_{b_C feasible}
                              sum_{i in C} a_i(z_i)(-1)^{b_i}.   (3)

This is an equality, not a relaxation or independence assumption on target words; it follows from the actual common form component decomposition and independent choices in the two product images.

For one component with s readouts and rank r, choose an independent actual basis. Enumerate its 2^r evaluations for z and its 2^r for b, using the respective affine offsets. Reconstruct all readout bits and evaluate the exact sum. This gives rank-side runtime 2^{2r} poly(s,bit length). Keep an actual minimizing z, and later solve the whole genuine direction h by Gaussian elimination from all independent component readout choices and alpha. This is exact but exponential in the rank side.

Write k=s-r for the code nullity. Fix a full-rank k-row parity-check matrix M with actual column vectors M_i such that feasible z satisfy M z=τ_h and feasible b satisfy M b=τ_t. The two affine syndromes follow by applying M to q(h0) and q(t0). Because this is the full parity-check space of the component image, these conditions are exactly feasible, not only necessary. We next give two nullity-oriented exact backends substantially stronger than enumerating all rank-side directions.

## 3. Exact nullity score-vector profile DP (bounded integer-scaled objective)

Process actual coordinate indices i=1..s. For a fixed chosen prefix of direction bits z_1..z_j, its prefix direction syndrome is σ=M_1 z_1+...+M_j z_j. Maintain the vector V of optimal adversary prefix scores for each possible prefix adversary syndrome p∈F2^k:

V(p)= max_{b_1..b_j : sum_{i≤j} M_i b_i=p}
                    sum_{i≤j} a_i(z_i)(-1)^{b_i}.

The value is minus infinity if unreachable. Initially σ=0, V(0)=0 and other entries minus infinity. When choosing next actual direction bit z∈{0,1}, deterministically update

σ'=σ+M_{j+1} z,
V'(p)=max( V(p)+a_{j+1}(z),
            V(p+M_{j+1})-a_{j+1}(z) ).                         (4)

This is the exact adversary dynamic program conditional on the whole chosen direction prefix. Retain all distinct pairs (σ,V) that can arise from actual prefixes, storing one actual predecessor witness per pair. Equal pairs can be merged safely because every later choice acts only through (4), so their eventual attainable values are identical. At the end restrict σ=τ_h and minimize V(τ_t) over retained pairs. This considers all actual direction vectors and the exact worst actual adversary completion for each, with true syndromes. A minimizing z is obtained by backtracking.

For the true unweighted ordinary OR3 objective with m actual clauses, Fourier coefficients have common denominator dividing 8. Each single clause's Fourier L1 coefficient norm is at most one, including after affine alias aggregation. Thus sum of absolute ungrouped Fhat coefficients is at most m, and for any direction choices sum_i |a_i(z_i)|≤2m. Scaling by 8 makes every score in (4) an integer in [-16m,16m] or minus infinity. Let L_0=32m+2 count the possible values. A vector with 2^k entries has at most L_0^{2^k} possibilities. Thus exact time at most

poly(s,input) × 2^{O(k)} L_0^{2^k},

and similar bounded profile storage. With k constant this is polynomial even when rank is huge; with 2^k=O(log n) and m polynomial in n it is quasipolynomial. A measured suitable integer-scaled range can replace unweighted m. For arbitrary rational weights with huge common numeric scaling, do not infer this particular finite-range bound merely from polynomial bit length; use rank side or the next exact method.

All maxima/minima are ordinary integers after the stated scaling, not approximate SDP or sampling. They operate on a true code syndrome, retaining actual direction witnesses.

## 4. Exact distinct parity-column-type witness method (arbitrary rational unary values)

There is a sharper nullity-side alternative where the number p of distinct nonzero actual column values M_i is small, even if k is larger than the preceding score-vector regime. This method uses no bound on coefficient numeric magnitudes. Repeated column types are crucial; no claim that every actual source has few.

For any fixed feasible direction z, put

w_i(z_i)=|a_i(z_i)| ≥ 0,
beta_i(z_i)=0 if a_i(z_i)≥0, and 1 if a_i(z_i)<0.

At zero coefficient choose beta_i=0 deterministically. Without a parity restriction the preferred adversary sign vector is beta, giving sum of weights. Write b=beta+r (binary). True adversary feasibility is M r=τ_t+M beta. Its actual objective becomes

sum_i a_i(z_i)(-1)^{b_i}
 = sum_i w_i(z_i) - 2 sum_i w_i(z_i) r_i.

Thus the exact adversary maximum for z is

W(z) - 2 L_z(τ_t+M beta(z)),                                   (5)

where W(z)=sum_i w_i(z_i) and L_z(q) is the minimum cost to achieve syndrome q using the actual parity-check columns and nonnegative coordinate weights w_i(z_i). M has full row rank, so every syndrome is feasible.

### 4.1 Minimum correction only needs one cheapest coordinate of each nonzero type

Among minimum-cost syndrome correction vectors r choose one of minimum support size. Its selected parity-check columns must be linearly independent over GF2. Otherwise some nonempty subset sums to zero, and removing those coordinates preserves the syndrome, does not increase nonnegative cost, and strictly reduces support; this contradicts the stated choice. In particular no zero column occurs, and no two equal nonzero types occur. Replacing the unique chosen coordinate of a given type by a cheapest coordinate having the same type preserves the syndrome and cannot increase cost (a replacement cannot collide with a coordinate of a different type).

For each distinct nonzero column type u define its actual cheapest weight

m_u(z)=min_{i:M_i=u} w_i(z_i).

Then L_z(q) equals exactly the ordinary minimum-weight syndrome over the p distinct types, each type usable either zero or one time with weight m_u(z). One inequality follows from the independent minimum correction above and replacement by cheapest coordinates; the other follows by realizing any set of distinct types at actual cheapest coordinates, which are disjoint by type. A standard 2^k-state binary DP over these p types computes L_z(q) for every syndrome q once their minima are specified. Zero-column coordinates have no effect on this correction; their w_i still count in W(z).

### 4.2 Enumerate actual minimum witnesses; remaining optimization is additive

We must optimize (5) over z, where both W and the preferred syndrome depend on z. Enumerate, independently for every nonzero type u, one actual coordinate i_u with M_{i_u}=u and one of its two possible direction bits d_u. Declare its realized weight T_u=w_{i_u}(d_u) to be the minimum for that type. Enforce z_{i_u}=d_u. For every actual coordinate i of that type, allow only direction values z_i with w_i(z_i)≥T_u. This ensures every feasible direction in this branch has m_u(z)=T_u exactly, since the witness coordinate attains it. Distinct types have disjoint coordinate sets, so no cross-type witness assignment conflict is overlooked. For every true z there exists at least one choice of actual witness and realized bit per type which certifies its true minima; hence these branches cover every direction. Empty branches may be ignored.

For a fixed witness choice the syndrome correction cost L(q) in (5) is now a fixed known function, obtained by the type DP of §4.1 from the T_u weights. Optimize the remaining additive W(z) by one actual dynamic program with two k-bit syndromes. It processes all s actual readout coordinates i; for each allowed local bit z_i, add its weight w_i(z_i) and update the two current syndromes

σ' = σ + M_i z_i,
ρ' = ρ + M_i beta_i(z_i).

Maintain minimum true rational cost in each reachable pair (σ,ρ), with actual predecessor. For each final ρ with σ=τ_h, the exact best achievable W is known, and its exact worst adversary score is

minW(τ_h,ρ) - 2 L(τ_t+ρ).                                     (6)

The correction function is fixed across all z in the branch, so minimizing W for each pair loses no optimal direction. Minimize (6) over all reachable ρ and all witness branches. An optimizing direction z is recovered by actual backtracking. This is equal to the exact component min-max in (3), since every true direction branch is represented, (5) is exact, and both optimizations use the true affine syndromes.

There are at most (2s)^p witness choices, with 2^{2k} states in the paired syndrome DP and 2^k in the correction DP. Total exact time

(2s)^p × 2^{O(k)} poly(s,input bits).

All rational additions, comparisons, threshold tests and DP state scores have polynomial bit complexity (sums of polynomially many input rational coefficients); no enumeration over their numerical values occurs. The number k is at most p whenever k>0 because the nonzero column types must span the full parity-check row space. The k=0, p=0 case is simply independent adversary bits, no correction, ordinary additive unary optimum. Counts of distinct types are invariant under invertible row basis changes of the full parity-check matrix, so this measured property is not an artefact of a poor chosen parity-row basis.

In particular p=O(log n), with polynomially many actual readouts, suffices for quasipolynomial acquisition even when k is of the same order as p and the score-vector method of §3 would be much larger. Constant p suffices for polynomial acquisition. No generic small p is asserted. Use the least costly verified branch among rank enumeration, bounded score profile, and column-type witnesses, independently for each actual matroid component.

## 5. Complete exact guard decision and progress cover

For a supplied rank-g actual affine guard, enumerate the 2^g evaluation profiles alpha, compute exact component optima by the measured backends, sum them with the constant C_0, and choose the best. The recovered h is a genuine source chart direction, since its actual readout and guard evaluations are jointly consistent by the component/direct-sum proof; solve the actual linear equations to backfill all physical source variables. If the exact minimum of (2) is negative, it is a genuine fixed uniform strict source-progress shift on every actual word satisfying the guard. If nonnegative, there is no such fixed shift for this guard (provided the exact backend was fully run, not capped). This is stronger than the previous L1 upper certificate, whose failure need not rule out a true fixed uniform shift.

Complexity is polynomial times 2^g times the sum of the chosen component costs; small measured rank or types can give polynomial/quasipolynomial time. A supplied bank of many guards can be tested independently; enumeration of additional guard subsets carries its own explicit multiplicative product. A cost cap yields UNKNOWN, not exact negative. On the unrestricted balanced exact-five cube the separate support theorem also gives complete n^{O(g)} given-guard acquisition, and says low-rank guards cannot force a physically huge uniformly strict shift there. The present min-max method is designed for arbitrary verified affine source charts, including genuine source aliases and private recourse charts where those singleton-bias hypotheses fail.

Each successful guard is an actual affine condition with exact sparse Fourier indicator. The earlier eventwise source objective coverage/residual LP can use these more complete shifts. If a verified sparse coefficient identity covers F, any nonexact source state has a strict progress event. If a verified L1 residual is E, any stalled state has actual F≤E. This involves actual source total F and direct evaluation after each move; old native defect bundles may change. The previously audited Petrank actual source selector recourse, where applicable, can recompute true native selector backfill and physical near bound after the source moves. No global small residual or sufficient guard rank is assumed.

## 6. Strict actual proper bounded-occurrence control where EVERY L1 certificate fails

Construct an actual ordinary OR3 source with M≥5 distinct clone variables x_0,...,x_{M-1}, two distinct shared variables y,z, and one private helper p_i per cyclic directed equality edge. For every i include

(¬x_i OR x_{i+1} OR p_i), (¬x_i OR x_{i+1} OR ¬p_i).

As in the earlier control, both clauses are simultaneously satisfied precisely when implication x_i→x_{i+1} is true, regardless of helper bit. Hence in every true source satisfying assignment the directed cycle enforces all x_i equal. This is a necessary *actual affine chart* X, not a guessed hidden target. Its true chart has one common x bit, free y,z and all free p_i. The equality clauses are identically satisfied on this chart.

For each first five clone IDs add four clauses

(x_i OR y OR z), (x_i OR y OR ¬z),
(x_i OR ¬y OR z), (x_i OR ¬y OR ¬z).

When the common x=0 precisely one of the four fails for each such i, irrespective of y,z; when x=1 all are true. For each first four clone IDs add three further clauses, each with literal ¬x_i and the two signed y,z literals that are both false on one specified nonzero pair (y,z)=(1,0),(0,1),(1,1). These are exactly three distinct proper signed clauses per such i. When common x=1 and (y,z) is one of these three pairs, exactly one fails per i; when (y,z)=(0,0), or x=0, all three per i are true.

Thus all actual clause rows are proper and distinct as signed clauses. Equality rows contain two clone variables plus a private unique helper, unlike the pattern rows involving y,z; different clone IDs distinguish pattern rows. The actual incidence is connected through the equality cycle and shared y,z. Actual variable degrees are at most 32: y,z occur in 20+12=32 pattern clauses, first four x_i have four equality occurrences plus seven pattern occurrences, fifth has four plus four, others four, helper p_i has two. This is a fixed bounded-occurrence family, not asserted balanced exact-five. The number of physical clone variables can grow arbitrarily with M and the degree bound remains constant. Any satisfying assignment must lie in the verified equality chart, and it has a true satisfying word with common x=1,y=z=0; no such word is provided to the shift optimizer.

On that chart the actual unweighted source defect objective equals exactly

F_0(y,z)=5 if common x=0,
F_1(y,z)=0 if common x=1 and (y,z)=(0,0), otherwise 4.

In real Walsh signs s_y=(-1)^y, s_z=(-1)^z, this is

F_1 = 3-s_y-s_z-s_y s_z.

Take the single actual guard x_0=0 (equivalently common x=0). For a shift preserving common x=0, actual F stays constant 5 on the whole guard regardless of all other changes, so Delta F=0. For any genuine tangent shift flipping common x to one, the restricted Delta F is

-2 - (-1)^{h_y}s_y - (-1)^{h_z}s_z
   - (-1)^{h_y+h_z}s_y s_z.                                     (7)

Its exact maximum over the free actual y,z input bits is -1: after the shift the new (y,z) can be any pair and F_1≤4. Therefore every such direction is uniformly strictly improving on the guard. It flips all M actual clone materials simultaneously by the verified chart equality. Private helper directions are irrelevant. Actual all y/z assignments, not a selected favorable pattern, satisfy the uniform inequality.

But the earlier conservative upper bound C_0+sum |a_i| on (7) is always -2+1+1+1=1 for EVERY direction flipping x, because all three dependent character magnitudes are one. Directions not flipping x have upper zero. Thus minimizing the previous bound over all possible directions gives zero and certifies no progress on this guard, despite true exact uniformly strict progress. This is a strict method comparison on actual proper physical clause counts, not a constructed negative Fourier coefficient unrelated to the source.

The nonconstant restricted characters in (7) have actual forms e_y,e_z,e_y+e_z, rank two, with single parity relation that their three bit readouts sum to zero. Their parity-check matrix has all three column types equal to the same nonzero bit: k=1,p=1, independently of M. Either exact nullity backend above recovers true max -1 for the direction branch flipping x. For the column-type method, all absolute weights are one. The preferred adversary sign vector of the three negative terms in (7) has odd parity (flipping y,z only rotates it by an even-parity pattern), so a correction of cost exactly one is required. Formula (5) gives nonconstant maximum 3-2=1; adding C_0=-2 yields -1, exactly. This verifies the correction effect explicitly. The resulting actual direction backfills all M clones by Gaussian equations, a potentially large true source shift. No hidden satisfying input or chosen shift was supplied to this acquisition.

The control demonstrates strict exact min-max strength over L1, not a runtime separation from ordinary source solving (the family is easy). It uses a necessary affine equality chart rather than the unrestricted exact-five balanced premise of the separate support theorem. No new numerical search was run.

## 7. Scope

The exact paired-code min-max backend exploits actual projected character readouts, not an arbitrary independent adversary. It is complete for a fixed global shift on a supplied affine guard when allowed to finish, including measured low-rank or low-type nonlocal directions. It does not bound those measured parameters across arbitrary source charts, does not assert useful guards always exist, and does not solve the general source or native B2 promise. No NP containment is inferred.