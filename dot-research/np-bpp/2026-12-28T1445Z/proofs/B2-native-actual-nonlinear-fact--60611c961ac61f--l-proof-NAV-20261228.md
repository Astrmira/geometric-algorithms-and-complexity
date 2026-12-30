# Automatic mixed-polymorphism paid pin backdoors by rank LP and one common cumulative-interval rounding

NAV, 2026-12-28. Stronger acquisition than requiring one fixed common tractable Boolean operation across the entire retained network. Different actual connected components after conditioning may use different tractable operations, acquired by one exact rank LP with fractional operation tags and deterministic global interval rounding. Shared unpinned label tag consistency is explicit. The operation-specific bad-input witness iff is the independently established preceding fixed-idempotent-polymorphism theorem. No generic small comparator, operation synthesis or unrestricted solver claim.

## 1. Actual mixed-component comparator and witness bank

Use a verified target-covering actual explicit Boolean local factor network on actual label IDs (normal vectors ell_v over GF(2), offsets verified, fixed constants accounted), with original physical-row owner groups and actual private witness/default semantics as in the previous fixed-operation theorem. Retain original variable IDs after pinning, no unproved global alias merging. For each proposed phase pin span H, C(H) is exactly the actual labels whose normals are in H, with their phase restriction values subsequently branched. Actual full physical material reconstruction and original row checking remain authoritative.

Let the fixed common AVAILABLE OPERATION LIST be p=1,...,q, a constant finite list of known tractable idempotent Boolean operations; e.g. majority, meet, join and ternary minority. Their arities are fixed (two or three here). For every explicit factor f and every operation tag p, make its exact local bad-input witness bank as before: enumerate its constant-arity tuple lists whose coordinatewise p output is absent and record difference support Δ of coordinates where the input values are not all equal. Nonempty support Δ, explicit polynomial count for fixed operation arities. For that operation, ALL observed fibers after conditioning C are p-closed iff every corresponding witness support Δ meets C, by idempotence. Keep the operation ID and factor ID on each witness.

An operation is called feasible for a factor after acquiring C only if **EVERY observed C fiber** is closed under it; a particular global C assignment not in the observed pinned projection later excludes that retained branch. Empty tables handled as upfront contradiction or explicitly paid; not silently certified by vacuous no tuples.

The stronger measured comparator:
* choose one phase subspace H_* of rank at most k;
* pay a whole original-owner set of cost P_*;
* in the remaining actual factor–label incidence graph AFTER deleting pinned actual label vertices C(H_*) and paid factor vertices, each connected component admits ONE COMMON operation from the specified list, but different components may choose DIFFERENT operations.

Here every individual retained factor in that component must be feasible for its chosen operation in all observed C(H_*) fibers. A factor whose entire scope is pinned has no remaining cross-variable interaction and its compatibility can be checked in the phase branch; operation closure of its nonempty singleton fibers is automatic. The comparator groups original factor scopes before any extra conditional product splitting; verified product decompositions may preprocess them with correct owner/default semantics, but different pieces of an unpaid factor are not automatically given unrelated tags in this theorem. There is no supplied component partition or tag assignment.

Define h=max size of any bad-input difference witness, at least 1 if any coupling obstruction (bounded by factor scope arity). Let w_f count original physical row IDs of each disjoint owner atom in the disjoint case, Σ_f w_f≤N. For overlapping original supports of recursive derived factors use the optional original-row union extension Section 5 rather than treating their support sums as disjoint. All physical backfill/trim is the previous verified theorem.

## 2. Exact rank/tag LP and integral mixed comparator

Introduce variables:
* y_v∈[0,1], fractional pins; x_f∈[0,1], fractional whole-owner pays;
* z_{v,p} and z_{f,p}, each actual label vertex v and factor vertex f has a probability simplex over the q operation tags (all entries nonnegative and sum one).

Add all independent ORIGINAL normal rank budget rows

Σ_{v∈I} y_v≤k     for every independent normal-label set I.

For EVERY actual bad-input witness Δ of factor f for operation p impose

z_{f,p} ≤ x_f + Σ_{v∈Δ} y_v.

For EVERY actual factor–label incidence f,v and operation tag p impose

|z_{f,p}−z_{v,p}| ≤ x_f+y_v

(two linear rows). These constraints encode common operation consistency across an incidence unless its factor is paid or its actual label is pinned. Keep all exact original bound/simplex rows. Minimize L=Σ_f w_f x_f (disjoint actual row owners).

All witness and incidence rows are explicit finite polynomial banks. Exact rank-row separation by maximum-weight independent original normal set using ordinary linear matroid greedy on y_v, as in the previous pin LP. Rational well-described bounded polytope optimization is polynomial by standard exact strong separation–optimization; no approximate rank or numerical threshold. Trivial x_f=1 disables every witness/incidence constraint and makes the model feasible with arbitrary operation distributions and y=0. Mandatory upfront paid empty factors can be handled separately.

The measured comparator gives an integral feasible point. Set y_v=1 precisely for normals in H_*, x_f=1 for its paid factors. Original independent pinned subset rank≤k even if H_* generated by virtual directions. For each retained factor choose a component's common feasible tag p and set its distribution Dirac on it. For each unpinned label adjacent to retained factors choose that same component tag, guaranteed consistent by the comparator; otherwise choose arbitrary. Pinned labels and paid factors may have arbitrary tags. For each retained factor's chosen tag all its witnesses hit C(H_*), hence z=1 obeys its witness rows; other tags z=0 trivial. Paid factors x=1 trivial. Across retained factor/unpinned label incidences tags coincide; across paid/pinned incidences RHS≥1. Thus all rows hold, objective P_*, and L≤P_*. This proves the correct comparator cost without supplying tags or assuming their unknown structural existence.

Choose rational threshold 0<τ≤1 and pin the span

H=span{ell_v:y_v≥τ}

from the exact optimum. By an actual independent basis of high-score normals, rank H≤k/τ. Pin ALL actual labels whose normals lie in H (including lower y covered by it). Any unpinned actual coordinate has y_v<τ.

After this C(H) acquisition, test each factor's feasible tag set exactly from its witness bank: tag p infeasible iff an original bad witness Δ misses C(H). Such a Δ has all y_v<τ and size≤h. The LP row gives

z_{f,p} ≤ x_f+hτ    for every currently infeasible tag p.

This bounds the mass of infeasible operation labels without presuming that any fractional tag by itself is valid. If a factor has no feasible tag, the sum of those bounds appropriately forces large fractional pay or pin scores.

## 3. Deterministic common cumulative-interval tag rounding and owner pay

Use a fixed order of operation tags 1,...,q. For every factor or actual variable node u with its distribution z_u define cumulative boundaries

C_u(j)=Σ_{p≤j} z_{u,p}, j=0,...,q (C_u(0)=0,C_u(q)=1).

For a COMMON parameter t uniformly in [0,1), round node u to the category with t∈[C_u(p−1),C_u(p)). This is one shared interval rounding of ALL factor and variable tags, not independent sampling that would lose high LP tag agreement. Zero-length intervals never occur as rounded tags; exact rational endpoints have zero measure and later deterministic midpoints avoid them. Its marginal tag probabilities are exactly z_{u,p}.

Pay a factor iff either:
1. its rounded tag is infeasible after C(H) (some witness remains unhit), or
2. some actual UNPINNED label in its scope has a rounded tag different from that factor's tag.

Pinned label tags are ignored for consistency, since their actual values are conditioned in subsequent phase branches, so they do not link unpinned operation components. Each paid ORIGINAL atom counted once, regardless how many obstructions or mismatching incidences it has.

We bound the deterministic attainable pay by the exact expectation of this rule.

For any factor, probability of choosing an infeasible tag is at most q(x_f+hτ), by its infeasible-tag mass bound above.

For mismatches, set b_j=min(j,q−j) for cumulative boundary j, and

B_q = Σ_{j=1}^{q−1} b_j = floor(q²/4).

On any incidence to an unpinned label v, the LP gives per-category distribution difference bounded by x_f+y_v≤x_f+τ. Summing first j categories bounds |C_f(j)−C_v(j)| by j(x_f+τ); since total probabilities equal one, summing the complementary q−j categories also bounds it by (q−j)(x_f+τ). Thus each cumulative difference is ≤b_j(x_f+τ).

A factor's tag cannot differ from any of its unpinned neighbors' tags unless t lies between their cumulative boundaries for some j. For each particular boundary j the union of ALL neighbor-versus-factor boundary intervals is contained in the interval from the minimum to the maximum among the factor and those neighbors' j-th boundary values. Each lies within b_j(x_f+τ) of the factor boundary. Therefore the length of this whole mismatch interval is at most 2b_j(x_f+τ), independent of how many actual neighbors there are. Sum over j to bound the probability of ANY such incidence mismatch by 2B_q(x_f+τ). This exact interval argument avoids an unnecessary multiplicative factor equal to factor arity for the shared uniform rounding.

Combining the two pay events by a union bound yields

Pr(f paid) ≤ C_q x_f + K_{q,h} τ,
C_q=q+2B_q,
K_{q,h}=qh+2B_q.

In particular for the four specified Boolean operations q=4, B_q=4, C_q=12 and K_{q,h}=4h+8. For disjoint ORIGINAL row atoms the expected actual total paid original count is at most

Σ_f w_f [C_q x_f + K_{q,h} τ]
≤ C_q L + K_{q,h} τ N
≤ C_q P_* + K_{q,h} τ N.

No current factor double-count issue for this disjoint case: actual paid atom indicator is the OR of its bad tag and all mismatch events, and its expected probability was bounded, weight one original whole owner sum per factor.

Derandomize exactly by sorting the polynomial list of ALL rational cumulative boundaries of all factor/label distributions together with 0,1. On each open interval between consecutive distinct boundaries, the complete rounded tag assignment is CONSTANT. Evaluate the above actual whole-factor payment rule by actual feasible-tag and incidence checks at one exact rational midpoint of each positive-length interval. Choose the one of minimum actual paid original count. The minimum is at most the integral average; therefore we deterministically acquire a full tag assignment and verify its actual paid count

** P ≤ C_q P_* + K_{q,h} τ N. **

This is exact deterministic polynomial acquisition from the rank LP, not a randomized assignment whose actual tags/paid owners unverified. In the overlapping original support extension use the actual UNION count in this same midpoint sweep, as below. One can always report measured pay even when a worst-case comparator bound is unavailable.

## 4. Actual feasibility, physical gap and conditional polynomial time

After this rounding, every retained factor is feasible for its chosen operation on EVERY observed pin profile, and each of its unpinned actual variables has the SAME operation tag as the factor. Hence if two retained factors share an unpinned variable they have identical tags. Operation-specific retained components are disjoint in their unpinned variable IDs; different operation types can share only already conditioned labels. This is the acquired common-operation partition, not a supplied regional decomposition or an assertion that arbitrary mixed operations inside one connected component remain tractable.

Branch over the true phase restrictions on H, at most 2^{rank H}. In each branch fix actual pinned readout values with their affine offsets, reject any retained factor whose profile is unobserved. All other retained fibers are closed under their chosen tag. Solve them by operation groups using the exact previously proved polynomial Boolean feasibility backends:
* majority: relation equals its unary/pair projections by the three-tuples majority induction, hence exact 2CNF and ordinary 2SAT;
* meet/AND or join/OR: generalized arc consistency followed by global coordinatewise MIN or MAX respectively satisfies every retained table, by choosing local supported extremal tuples and applying the closure operation;
* ternary XOR minority: nonempty closed relation is an actual affine GF(2) coset, compute exact linear equations and solve by Gaussian elimination.

The independent tag groups share no unpinned actual label IDs, so combine their satisfying Boolean assignments; variables outside all retained factors may be assigned any actual values. True covered target restricts to one shared H phase branch and satisfies every retained local requirement; each operation solver there is complete and hence preserves its existence. Infeasible branches are excluded with exact local certificates. If all branches infeasible, no such exact target in the covered model (and actual paid relaxation may be too weak to exclude some NO, handled by the gap threshold, not by claiming all paid assignments are exact).

Use the verified actual original hard-row/macro witness/default backfill for any recovered retained-model assignment. Shared actual label IDs are consistent by construction, but no claim it lies in the full unmodeled odd phase. Every retained original hard row must be count one, with all possible missing original owner rows in the actual paid union. Verify and perform the previous legal physical trim. If raw reconstructed selected weight W exceeds floor(N/3), original row frequencies obey 3W−N=n_2+2n_3−n_0; deleting W−floor(N/3) actual selected material bits (each degree three) gives

D_after ≤ n_0+n_2+3(W−floor(N/3)) = 2(n_2+n_3)+(N mod 3)
        ≤ 2P_total+(N mod 3).

Already legal words have D≤P_total. Here P_total is total actual original paid row union (including earlier reductions if any). This is a native physical legal near upper, not an assertion of exact phase preservation after trim. Exact YES implies N divisible by 3. All final original physical rows and material weight checked. No weighted min-W 2SAT claim is needed.

For disjoint original owner atoms with no prior pays, fixed rational gap ε∈(0,1], choose τ=ε/(8K_{q,h}). Then acquired rank H≤8K_{q,h}k/ε. If a measured mixed comparator has

P_* < εN/(4C_q),

the actual original paid count is <3εN/8, so in the divisible N case verified legal trim D<3εN/4<εN. Thus actual true target coverage and verified legal witness give a genuine conditional native fixedgap promise algorithm, with time polynomial LP/sweep plus 2^{k/τ} polynomial exact local feasibility/backfill. For constant q,h (literal arity at most three), fixed ε and k=O(log N), this is deterministic POLYNOMIAL conditional on that comparator; for k=O(log²N) quasipolynomial. We do not claim a universal small mixed backdoor or paid comparator.

## 5. Optional actual original-support overlap bound by tag-incidence union diameters

For a recursively derived factor bank, physical original row owners may overlap. Use verified conservative original row supports O_f of the prior recursive dependency/backfill theorem, with U the already paid original support union. In the LP add one p_a∈[0,1] per ORIGINAL row a outside U and constraints x_f≤p_a for every a∈O_f minus U, minimizing L=Σ p_a. A comparator paid original NEW union count P_* gives the same integral LP point with p_a indicator of that union. Rank/witness/incidence acquisition is otherwise unchanged. When rounding tags evaluate the actual NEW original row union of paid derived factors, not the sum of support sizes. Here is a measured probability bound avoiding an unnecessary repeated factor-copy charge.

After threshold pins, for each original unpaid row a construct its literal bipartite tag-incidence union graph G_a: nodes are remaining derived factor IDs f with a∈O_f and at least one unpinned scope label, and their actual unpinned variable-tag nodes v; edges are those actual incidences. Factors without unpinned labels have no closure obstruction in any observed singleton remaining fiber and no incidence mismatch, so omit their trivial nodes (mandatory already-paid empty factors handled separately). This graph concerns tag rounding incidence, not the prior conditional-interaction bucket graph. Any incidence in it has x_f+y_v≤p_a+τ. For each nontrivial connected component K with ordinary diameter δ_K, the spread of cumulative boundary j across ALL its nodes is at most b_j δ_K(p_a+τ), by summing the per-incidence cumulative difference bound along graph paths. Thus probability that any node tags in K differ (and in particular any incidence mismatch) is at most B_q δ_K(p_a+τ), using the union of boundary spread intervals for the common t.

For a fixed operation p, consider all factor nodes of K whose p tag is infeasible after pinning. Each of their p-intervals has length z_{f,p}≤x_f+hτ≤p_a+hτ. Their interval start points are the cumulative boundaries at p−1, whose range across K is ≤b_{p−1}δ_K(p_a+τ), using b_0=0. Their union is contained in the interval from the minimum start to the maximum start plus the largest length, so has total length at most

p_a+hτ + b_{p−1}δ_K(p_a+τ)

(if no such factors, zero even smaller). Sum over all q tags; Σ_{p=1}^q b_{p−1}=B_q. Thus probability of ANY bad rounded factor tag in K is at most q(p_a+hτ)+B_q δ_K(p_a+τ). Combine this with the incidence mismatch event. Original row a is newly paid precisely when at least one associated factor pays. Let c_a=#nontrivial components of G_a and λ_a=Σ_K δ_K, both mechanically measured, c_a≤λ_a because each has an incidence edge. The above row-event union bound is

Pr(a newly paid) ≤ q c_a(p_a+hτ) + 2B_q λ_a(p_a+τ).

Therefore expected ORIGINAL new union count is at most the sum of these bounds over distinct original rows outside U. With Λ=max λ_a this is at most C_q Λ L+K_{q,h} Λ τ N, using c_a≤λ_a. This is a measured overlap-diameter rather than current support-bank multiplicity factor; λ_a may grow, no universal bound. It correctly charges row a once even if many associated factors participate. In the single-disjoint-factor case use the sharper direct Section 3 bound (no extra Λ). The deterministic midpoint sweep already minimizes actual new owner union, so the same expectation argument proves its measured guarantee without separate rounding or probabilistic acceptance. The accumulated support union and physical default/backfill/trim semantics of the earlier recursive proof remain required; this note does not invent new original owner partitions.

## 6. Strict actual projected positive control versus a SINGLE common operation

Consider t independent three-state-bit motifs of type M and t separate three-bit motifs of type A, connected in the actual positive logical source through the common forcezero/complement sector. This is an analytic easy YES, not a hard-stock sample.

Each type M motif on distinct state bits a,b,c has two binary projected tables OR2(a,b)={01,10,11} and AMO2(b,c)={00,01,10}. Realize them by one positive row (bar a,bar b,p) and one positive row (b,c,s), with fresh private slack p,s respectively; the complements are supplied through the common forcezero q. Exact private witness exists exactly for each stated table (its slack is the unique Boolean count-one completion). Their boundary actual phase bits a,b,c are independent (private slack parity equations solve the fresh slacks). OR2 is closed under majority and join but not meet/minority (meet of 01,10 gives 00; minority of 01,10,11 gives 00). AMO2 is closed under majority and meet, not join/minority (join 01,10 gives 11; minority of 00,01,10 gives 11). Thus the connected two-factor motif admits ONLY majority among the four listed common operations. Boundary bits all vary; no unary preprocessing assumed.

Each type A motif is the full even parity relation on three actual state bits x_1,x_2,x_3 (four tuples 000,011,101,110). Realize it by four fresh selector bits z_s indexed by these four allowed states and helper t,bar t with its complement row through q. The two positive rows (z_000,z_011,t),(z_101,z_110,bar t) enforce exactly one selector globally when helper complement holds: their selector partial sums are 1−t and t. For each i=1,2,3 take the positive row on the two selectors whose named state has bit i equal to 1, together with bar x_i. On a onehot selector this enforces precisely its selected state's bit value. Thus these five rows plus helper complement (six actual logical owner rows) have exact private completion iff the boundary triple is even parity; store its chosen selector/helper witness. Odd parity equations imply x_1+x_2+x_3=0 over GF(2) since each named nonzero even selector appears in exactly two bit-readout equations, and all four even tuples occur; no other boundary condition. Therefore the projected actual boundary affine normal rank is exactly two, with the three nonzero rank-two line normals. This table is closed under minority xor, but not majority (011,101,110 majority 111), meet (011 AND101=001) or join (011 OR101=111). It admits ONLY minority among the four operations.

Use all six t original state bits (three per motif in each of two types) with their complements through the shared forcezero q and its standard three positive force rows. Every motif's private labels distinct, all logical rows proper/distinct (even the two rows sharing the same selector pair have different third complement labels), every label occurs, common force/complement sector connects the physical logical incidence. Counts:

R=3+6t+2t+6t=14t+3,
V=5+12t+2t+6t=20t+5.

The projected actual boundary normals of distinct motifs form independent direct-sum spaces of rank three for type M and rank two for type A (logical parity constraints solve local slacks/selectors and the shared forcezero is canonically fixed; no cross-motif parity equations). The prior verified positive occurrence-cloud compiler gives N_0=21R proper connected cubic physical rows/materials, three actual payload rows per original logical row, with canonical cloud/private splits and target existence equivalence. Retained macro witness backfill as just described, and any paid macro's private bits receive arbitrary explicit defaults, with its paid payload group (all six logical rows for type A, one logical row per type M factor) covering possible failures; shared state complement/force/cloud rows remain exact by their literal assignments. This is an analytic actual projected source, not a generic raw recognition or newly generated stock.

The actual macro factor network (after those verified private eliminations) has the separate motif components with these operation tag requirements. True YES, e.g. choose a=1,b=0,c=0 in each M and all-zero even tuple in each A. Mixed comparator H_*=0,P_*=0 exists: assign majority to each M component and minority to each A component. The mixed LP has zero objective; with k=0 all y_v=0, so zero-pay fractional tags on each connected motif must be the unique common feasible operation there. Deterministic rounding yields no pay, no phase pins, and the corresponding exact tractable local solvers/backfill.

By contrast any comparator requiring a SINGLE common operation from the four across ALL retained macros has at least t incompatible motifs (majority incompatible with all A; minority with all M; meet/join each incompatible with at least all A and one of M's two factors). A rank-k actual pin span can contain normals of a varying coordinate in at most k distinct motifs: their original spaces are independent direct factors, so one chosen nonzero normal from each is an independent set. A virtual span that pins no actual label of a motif cannot alter its observed-fiber operation witness bank. Thus at least t−k incompatible motifs remain unconditioned and each must pay at least one of its original macro atoms, weight at least three actual physical rows. The fixed single-operation comparator requires P≥3 max(0,t−k), linear physical fraction for k=o(t), while the mixed component comparator pays zero. This is a strict structural comparison in the stated operation list; alternative global projection/solver simplifications may solve it more cheaply. The family itself easy YES and no general algorithm hardness or arbitrary raw highgirth claim follows.

Together with the previous OR-expander strong-majority-backdoor control, these examples show why operation-specific acquisition can use structure different from low interaction region rank or a supplied single global tractable type.

## 7. Scope

This is a deterministic polynomial fractional tag/rank acquisition and exact common-interval rounding for a measured mixed-component tractable operation comparator. The finite available constant-arity operations and explicit retained table closure witnesses are essential. It does not acquire arbitrary operations, prove a common operation always exists, or imply that arbitrary mixtures of operations inside ONE connected retained region are tractable. The actual owner support union and legal physical trim require their independently verified backfill. No new raw stock, no universal favorable comparator, and no NP inclusion.