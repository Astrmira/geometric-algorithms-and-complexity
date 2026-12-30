# Automatic paid strong-polymorphism backdoors via actual bad-tuple witnesses and a linear rank LP

NAV, 2026-12-28. C4 confirms this is distinct from its earlier common operation/majority containment proofs and NAV's prior common fractional-polymorphism Helly backdoor: this theorem concerns a FIXED idempotent operation on explicit local tables after arbitrary actual phase conditioning, with exact witnessed support obstructions and a rank-threshold LP. It does not need a low-rank region partition, and when witness arity is bounded it acquires a logarithmic-rank comparator in polynomial time including phase branching. No universal favorable backdoor or NP inclusion.

## 1. Exact conditional closure characterized by local witness supports

Let S be a nonempty explicitly listed finite relation on actual coordinate IDs V, with actual categorical domains. Fix an operation p of constant arity a that acts coordinatewise on these domains (for example Boolean majority, meet, join or ternary minority), and assume idempotence p(b,...,b)=b on every relevant domain. For the exact tractable Boolean backends below the same specified operation is used on every retained table; the local witness characterization itself works for any specified coordinatewise idempotent operation. We are NOT acquiring an unknown common polymorphism distribution here.

For every ordered a-tuple of tuples x^1,...,x^a from S, compute its pointwise output p(x^1,...,x^a). If that full output tuple is absent from S, record the actual coordinate witness support

Δ(x^1,...,x^a) = { v in V : the a input categories at v are not all equal }.

Such a support is nonempty (all inputs identical would have that same output by idempotence). Duplicate supports may be removed. This is an explicit polynomial-size computation O(|S|^a poly(scope encoding)) since the operation arity a is fixed; no ambient product enumeration. Empty relations are handled separately (an empty retained constraint is infeasible, or must be explicitly paid in a near model; not a useful vacuous closure witness).

For any actual conditioning subset C⊂V, consider every observed profile c∈π_C S and its nonempty fiber S_c on V minus C. Then

** EVERY observed conditional fiber S_c is closed under p
   if and only if C hits EVERY recorded bad-input witness support Δ. **

Proof: if a recorded Δ misses C, its input tuples agree on C and thus all belong to the same observed fiber c. By idempotence their pointwise output has those same C values; because full output is absent, its restriction to the remaining coordinates is absent from S_c. This witnesses a failed fiber closure. Conversely any failed closure of a fiber has input tuples lifting to S with the same C profile, and by idempotence its absent output has that profile and is absent from full S. Its recorded difference support misses C. This establishes both directions, with no need to assign unobserved profiles or assume that conditioning creates new tuples.

For a network of actual shared label IDs, every factor f has its own explicit local table and corresponding witness supports (subsets of its original actual coordinates). A single global set C makes ALL retained tables' observed fibers closed under the fixed p exactly when it hits every local witness of every retained factor. Paying one factor means paying its WHOLE original owner atom/support semantics, and its own local witness bank may then be ignored. The exact hitting description does not infer a physical owner partition.

## 2. Deterministic rank-LP acquisition of a strong pin/paid backdoor

Our intended input is a verified target-covering actual binary affine label chart (possibly projected macro boundary labels with separately verified original private witnesses). Each remaining actual global label v has a nonzero normal ell_v over GF(2) and its actual offset; fixed constants are already accounted for. True target phase values on these normals are linear. Multiple distinct IDs with the same normal can all be pinned together. Do not assume that global alias merging after a pin preserves the measured explicit table bank; we keep the fixed original IDs.

Assume there exists a comparator phase subspace H_* of rank at most k and a set J_* of paid factors such that after pinning

C(H_*) = {actual v: ell_v∈H_*},

every observed fiber of every retained factor is closed under the fixed p. The comparator may use arbitrary virtual normal directions, not necessarily actual label readouts. This is the exact strong local backdoor property in Section 1. Let P_* be its total actual paid original row count, or its ORIGINAL support union size for previously derived overlapping factor atoms. The rank/pay bound is a measured comparator assumption, not generally established.

Let h=max cardinality of a bad witness support Δ (if no bad witnesses, empty pin span and zero pay already suffice). In particular h≤the largest scope size, so literal arity-three factors have h≤3. We need no low component rank, small incidence graph width or regional partition.

Use fractional variables y_v∈[0,1] on original actual label IDs and x_f∈[0,1] on whole owner factor IDs. Add

Σ_{v∈I} y_v ≤ k,    for EVERY independent set I of the ORIGINAL actual normal matroid,
x_f + Σ_{v∈Δ} y_v ≥ 1,    for EVERY bad witness Δ of f.

Minimize total actual fractional pay Σ_f w_f x_f for disjoint original factor atom owner counts w_f. In a recursive derived factor bank with overlapping conservative original row support sets O_f, use instead the preceding owner-union LP accounting: introduce one p_a∈[0,1] for every original row a not already paid, require x_f≤p_a for all a∈O_f not already paid, and minimize Σ_a p_a. Rows already paid are tracked in the actual original support union; owners with no new support may be paid structurally free. This is only original physical row ownership/support semantics, not arbitrary proof-multiplier losses.

All witness rows are explicit polynomial banks in the table sizes for fixed operation arity. Exact rational separation of the rank inequalities is ordinary maximum-weight independent set of the original verified linear matroid using nonnegative weights y_v (after bound checks), deterministic greedy with GF(2) Gaussian independence oracle. If its maximum exceeds k, return the actual independent set violated row; otherwise every row holds. The rational LP is bounded with polynomial row encoding; standard exact strong separation–optimization gives polynomial-bit-time exact optimum, as in the earlier joint rank LP. Feasibility is explicit via x_f=1 for all relevant owners (and p_a=1 where needed), y=0. No random representation or unknown phase values are needed to acquire these fractional scores.

**Integral comparator point, even with virtual pin directions.** Set y_v=1 exactly on actual v with ell_v∈H_*, else zero, and x_f=1 for comparator paid factors else zero. Independent original normals contained in H_* have size≤rank H_*≤k, so the first rows hold even if H_* has virtual generators. For each retained local factor the exact witness theorem implies EVERY Δ is hit by C(H_*), so its sum y≥1; a paid factor is covered by x_f=1. For union support semantics put p_a=1 iff the original new row ID a belongs to the comparator paid support union. Then all x_f≤p_a rows hold and objective exactly that NEW union count. Thus the optimal fractional L≤P_* (or new incremental comparator cost). No integral phase assignment needed for this structural point: it encodes which labels are conditioned over all observed fibers.

Choose τ=1/(2h) and compute

H = span_GF2 { ell_v : y_v≥τ }.

Pin all actual labels in this span, not merely the threshold generator list. Its rank is at most 2hk: take an independent actual basis of the high-score generator normals, every basis member's y≥τ, and the rank-budget row gives τ·dim H≤k.

Now pay precisely every factor having at least one bad witness Δ that misses C(H). For such a witness all its label normals lie outside H, so each y_v<τ. Thus its sum y < |Δ|τ≤1/2, and the LP row forces x_f>1/2. This implies in the disjoint owner case

** P ≤ 2 Σ_f w_f x_f = 2L ≤ 2P_*. **

Each f paid only once even if many unhit witnesses. In the overlapping original owner-support case, each newly paid original row a belongs to some such f with x_f>1/2, so p_a>1/2. Hence the actual NEW original support union has size≤2 Σ_a p_a≤2P_*, with no duplicate derived factor charge and the earlier accumulated union still tracked. These are exact deterministic threshold implications, not expectation/rounding approximations. In the union case the recursive conservative owner DAG/default backfill theorem continues to determine which original rows may actually be lost; we do not invent physical owner semantics from overlap alone.

For every retained factor all witnesses are hit, so by the exact iff of Section 1 EVERY observed C(H) fiber is now p-closed. We have acquired a strong p-backdoor rank at most 2hk and actual paid bound factor two, with no need to know the comparator's virtual span. For a different rational threshold 0<τ<1/h the same proof gives rank≤k/τ and paid cost≤L/(1−hτ); the symmetric threshold above suffices. All graph/table/fiber conditions and actual paid union checked directly.

For h bounded constant and a measured comparator rank k=O(log N), the acquired rank is O(log N), so all its true phase branches can be enumerated in polynomial time (assuming explicit table bank polynomial in physical N). For k=O(log²N) this is quasipolynomial. This substantially differs from rank-coset greedy that can require 2^k rank overhead: the obstruction witness LENGTH and simple threshold inequalities replace that exponential factor. For high-arity macros h is measured explicitly; no constant bound or universal small backdoor is assumed.

## 3. Exact polytime retained-table feasibility for standard Boolean operations

We now specialize the FIXED operation to one of the following standard Boolean tractable cases. The witness acquisition did not assume which rows remain feasible; we solve the actual fibers below.

Enumerate all at most 2^{dim H} phase restrictions on the acquired H. Each true target in the stipulated chart chooses one of these restrictions; its actual pinned label tuple uses the actual offsets. In a branch, for each retained factor take its exact pinned fiber (reject branch if this is unobserved/empty), keeping shared remaining actual label IDs consistent across all factors. By the strong backdoor theorem each nonempty retained fiber is p-closed. True target restrictions are therefore preserved, not guessed/discarded due to a particular low-cost local state. Paid factors are ignored with their previously verified actual default/backfill behavior, and unpinned dependencies may be relaxed as appropriate; final physical word is checked, no automatic global-phase assertion.

### Majority (bijunctive)

Let p(x,y,z) be Boolean coordinatewise majority. A nonempty majority-closed Boolean relation S on distinct variables is exactly the conjunction of its allowed unary/pair projections (a 2CNF relation). Here is the needed elementary proof: suppose tuple a has every one- and two-coordinate projection in the corresponding projection of S. By induction for any subset J of coordinates there exists a tuple of S agreeing with a on J. This is given for |J|≤2. For |J|≥3 choose three distinct indices of J; by induction take three S tuples agreeing with a on J minus each one of these distinct indices respectively. Their majority agrees with a at every coordinate in J (at least two inputs agree), and belongs to S by closure. This proves the induction, including the full tuple. The other containment is immediate.

Thus for each observed retained fiber enumerate every forbidden unary value and every forbidden pair of values on its actual remaining distinct coordinates by explicit projection table lookup. Convert forbidden pair (x_i=b,x_j=c) into the 2CNF clause (x_i≠b) OR (x_j≠c) and forbidden singleton into a unit. The conjunction over ALL retained actual fibers is exact, with shared IDs respected. Solve by ordinary polynomial 2SAT implication graph/SCC algorithm. If satisfiable it gives a genuine assignment satisfying the full retained fiber relations, not only an arbitrary underconstrained pair relaxation. Empty observed fiber rejected, zero-scope compatible relation harmless.

### Meet or join (Horn-like extremal)

Let p be coordinatewise Boolean AND or OR. Run ordinary generalized arc consistency on all retained explicit fibers and actual shared variable domains: remove a value if some incident table has no supporting tuple consistent with the current variable domains. Polynomial work (at most two values removed per binary variable, explicit table scans). If a domain becomes empty there is no retained solution. At a nonempty fixed point in the AND case, for each table and every one of its variables, choose a supporting tuple realizing that variable's MIN current domain value; all coordinates of those tuples lie in current domains. AND these tuples (closure iterated), producing one allowed tuple whose every coordinate equals the common global minimum domain value, as no coordinate can be lower and a chosen support attains its own minimum. Thus the global variablewise MIN assignment satisfies EVERY retained table. For OR use MAX and the analogous argument. This proves exact feasibility with actual shared labels directly; no conversion to exponentially many Horn prime implicates is needed.

### Ternary XOR minority (affine)

Let p(x,y,z)=x xor y xor z coordinatewise. Any nonempty closed relation is an affine GF(2) coset: translate by one actual tuple x^0, and closure of ternary xor implies closure of the translated set under binary addition (contains zero); hence it is a linear subspace. Compute its exact span/coset linear equations by Gaussian elimination on the explicit tuple bank, with a direct cardinality check if desired. Conjoin all such actual retained fibers' affine equations on shared label bits and solve by Gaussian elimination. This is exact finite feasibility, no unrestricted nonlinear source solver claim.

These standard operation-specific backends show why a FIXED strong p-backdoor can escape large global interaction graph rank/width: after conditioning, one does not need to further decompose its graph into small components. An arbitrary idempotent operation p gives the exact witness acquisition theorem but does not automatically supply a tractable CSP algorithm; the above four stated Boolean cases are the ones justified here.

## 4. True physical weight and defect: legal trim from any retained exact assignment

For exact or paid actual macro scope use the verified target-covering original material/row backfill: retained local hard tuples plus the branch determine actual original material bits/witnesses, shared actual label IDs consistent, and all RETAINED original rows are verified count one. Ignored/payed groups have actual original row support recorded and actual default witness semantics if private labels were eliminated (or the previous recursive owner DAG proof). This theorem does not infer such a compiler/default from an arbitrary table alone. A relation may be a verified actual projection with witnesses; for example eliminating a genuinely private slack gives a smaller boundary table and original backfill. We use observed fibers of that projected exact relation, not arbitrary unverified virtual row constraints.

In the true physical problem no global min-W solve is required to get a legal near word from a feasible retained model: use the exact physical count identity and trim. Let n_j be the number of actual ORIGINAL physical rows of selected count j, j=0,1,2,3, total N rows=materials, selected physical material weight W. Every material has degree 3, so

3W = n_1+2n_2+3n_3,
3W−N = n_2+2n_3−n_0.

The native complement-parity defect is D=n_0+n_2. Every nonexact count-one row lies in the original paid owner union of physical cardinality P_total, so n_0+n_2+n_3≤P_total. This original union counts earlier paid supports in a recursive model as well as new payments, only once.

If W≤floor(N/3), the word is already legal, D≤P_total. If overweight delete any W−floor(N/3) of its actual selected MATERIAL IDs. Each flip can change at most three actual parity defect flags because that material is degree 3. Hence (retaining the original pretrim n_i in this calculation)

D_after ≤ n_0+n_2 + 3(W−floor(N/3))
        = 2(n_2+n_3) + (N mod 3)
        ≤ 2 P_total + (N mod 3).

The resulting actual Boolean word is legal. It may break label equality, prior phase restrictions or canonical witness structure, which is fine for this native physical LEGAL NEAR upper bound; we verify all actual original rows and total weight, not insist it remain in the relaxed chart after trim. For the YES vs fixedgap promise exact YES requires N divisible by 3 (if not, exact YES arithmetically impossible); in the divisible case the clean bound is D_after≤2P_total.

Every true covered exact target belongs to one actual H phase branch and obeys all retained factors, so on true YES at least one complete operation-specific solver branch yields a satisfying retained tuple assignment and hence the above legal physical witness. If all actual phase branches have infeasible retained models under verified target coverage, no true exact target exists. If 2P_total<εN (or include the mod term if needed) this is a genuine conditional promise solver: a verified legal word below the fixedgap threshold cannot occur on promised NO. Outside the promise, a positive trimmed residual is not an exact target. With no prior pay and comparator P_*<εN/4, the LP acquisition P≤2P_* and trim give D<εN for divisible N; overlapping-owner incremental pay uses the actual total prior+new union instead.

This avoids minimizing W over 2SAT or arbitrary Horn/affine feasible assignments (which need not be easy for arbitrary weights) because physical cubicity directly bounds the necessary legal trim and actual residual. It is not an assertion that arbitrary satisfying retained assignments are themselves legal, odd, or globally affine-consistent before physical checking.

The runtime is polynomial explicit witness computation and exact rank LP, then 2^{2hk} times polynomial phase/fiber/backfill/operation solver cost. For bounded h and measured k=O(log N) this is a genuine deterministic polynomial CONDITIONAL algorithm, k=O(log²N) gives quasipolynomial. No low global interaction rank assumption in this backend.

## 5. Strict actual positive OR-expander macro: rank-one majority backdoor despite giant conditional interaction rank

This control gives a natural structural separation from the recent rank-spreading region comparator on an actual positive projected source. Use any supplied simple connected bounded-degree Δ-regular edge-expander G on n vertices with expansion γ as in the earlier verified expander family. Put m=Δn/2. Introduce actual original state bits x_v for its vertices and one common control bit h, and their complements. Add one positive complement row per state through the common forcezero q and the standard three force rows (q,u,v),(u,v,w),(q,w,z). The canonical exact force values q=w=0,z=1,u+v=1 with u=0,v=1 preserve existence as proved earlier.

For each graph edge {u,v}, use three fresh private selector bits t_h,t_u,t_v with one positive exact-one selector row (t_h,t_u,t_v). For each of the three inputs b∈{h,x_u,x_v} add one positive row (t_b,bar b,p_b) with its own fresh private slack p_b. Every row proper and distinct. In the verified q=0 complement chart, these implication rows impose

t_b + (1−b) + p_b=1,  hence t_b≤b,   p_b=b−t_b.

Together with selecting exactly one t_b they have a Boolean private completion IFF at least one of the three input bits is one. Conversely choose any true input as its single selector and its corresponding p values; all four positive rows exact. Thus exact private elimination yields the genuine local boundary table

S_e = OR_3(h,x_u,x_v) = {0,1}³ minus {000},

with explicit private witness lookup, not an assumed source clause approximation. The four logical payload rows owned by this edge macro are disjoint from all other macro private rows. Shared complements/force exact constraints retained. A paid macro can choose arbitrary private bits with their canonical cloud backfill; only its own four logical payload rows may then fail (complement/force rows remain exact for all these literal state assignments). Every original material is reconstructed.

Logical counts are R=3+(n+1)+4m=n+4+4m and V=5+2(n+1)+6m=2n+7+6m. The logical equations have independent row pivots over R and GF(2): force rows solve their usual three pivots; complement labels fresh; each selector row solves one of its private t values from the other two; and each implication row solves its distinct p. Thus full kernel dimension before canonical force pins is V−R=n+3+2m, after those two pins n+1+2m. The projected boundary h,x_v bits are independent actual normals in the resulting canonical odd chart (all remaining parity equations solve private selector/slack variables, none restrict those boundary coordinates). We then eliminate those private modes by their verified exact OR table witnesses for hard feasibility as above. This projection is a true actual target-containing affine boundary readout chart, not an arbitrary reduction of unknown source labels.

Apply the prior verified 21-fold positive occurrence-cloud compiler to this connected proper logical source (the common force/complement and graph incidence ensure connectedness, every label occurs). Actual N_0=21R proper connected cubic physical rows/materials, three physical payload rows per original logical row and verified canonical cloud/private choices. Each OR edge macro owns exactly 4·3=12 distinct original physical payload rows; all canonical cloud rows and fixed complement/force rows remain exact for arbitrary state/private bits with those explicit canonical assignments. Retained macro backfills its verified selector/slack witness, paid macro any default private bits, and all final physical bits/rows checked before legal trim. True YES is easy, e.g. h=1 and any axis values, with each h selector chosen. No raw stock generated; no universal blind projection claimed.

The OR3 local table is NOT majority closed: majority of the three distinct singleton-one tuples is the absent 000. In fact any majority of three admitted nonzero Boolean triples giving 000 must use exactly those three singleton tuples (each coordinate can have at most one 1, total at least three from the nonzero inputs), so its bad witness support is precisely {h,x_u,x_v}, up to order. Pin just the actual common h normal (rank one), pay nothing. Its two observed fibers are:
* h=0: ordinary OR2 on the endpoints (all but 00), majority-closed;
* h=1: full binary pair table, majority-closed.
Thus this actual macro bank has a rank-one strong majority comparator k=1,P_*=0, witness length h≤3 (the notation h for control bit distinct from witness length), and the new exact acquisition yields rank≤6 and zero pay, with complete polynomial 2SAT branch solving and actual exact physical backfill. No global rank/width requirement.

In contrast its conditional all-observed-fiber interaction graph retains a giant axis component for any small rank/pay comparator of the previous kind. Indeed take any normal pin span H with neither original endpoint axis normal pinned and the macro unpaid. If the shared control normal is unpinned, the OR3 relation has a direct endpoint interaction: in its positive unweighted categorical polynomial select the zero-category variables for both endpoints; at the all-ones point P=7, the corresponding first derivatives each 3, and the mixed derivative is 1 (only h=1 allows both endpoints zero); mixed numerator 7−9=−2≠0. If control pinned, its observed h=0 fiber OR2 has a nonzero endpoint mixed numerator (zero-zero pair absent, both zero marginals occur), so the exact UNION fiber interaction graph again keeps edge uv. This is true regardless of arbitrary virtual pins, as long as original endpoint IDs kept and their actual axes not in H. Any phase-specific additional target propagation is a different comparator.

At most k independent axis labels can be pinned by a rank-k span. With p paid edge macro atoms, the active axis graph contains G after deleting at most k vertices and p edges. By the earlier expander-cut obstruction, if k≤n/4 and Δk+p<γ n/4 there is an actual connected axis set of size≥n/2, hence its quotient normal rank≥n/2−k. Thus for small k,r and low paid p the measured low-rank region comparator need not hold on this same macro bank, while the rank-one majority backdoor does. This explicitly demonstrates why local tractable polymorphism acquisition can be more powerful than insisting on independent small-rank components, not because the source is hard (it is an easy YES). Paid physical counts here are 12 per macro, actual scope and projection verified. No raw highgirth transfer claim beyond any already accepted verified compiler/lift scope, no generic algorithm lower bound.

## 6. Scope

The fixed idempotent operation witness bank exactly characterizes all observed conditioned-fiber closure, and a linear matroid-rank LP with witness-length threshold gives automatic bounded-rank/whole-owner acquisition from a measured comparator. The Boolean majority, meet/join and minority backends then solve retained feasibility polynomially; actual original owner backfill and cubic count trimming provide a direct legal gap upper without min-W optimization. This is not arbitrary operation synthesis, a guarantee every source has low-rank backdoor, a generic exact solver with arbitrary paid rows, or an NP inclusion. No raw stock sampled.