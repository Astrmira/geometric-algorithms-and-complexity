# Recover private rank-one/two quotient blocks by exact conditional Fourier messages, without increasing heavy branchwidth

2026-12-28. C3/C7 abstract gap-facing refinement. Pure proof and algebraic control; no supplied instance data or raw run. Extends the previous signed active heavy threshold + maximum-weight independent free extension: a low-dimensional private quotient block may intersect the heavy span nontrivially, yet if its exact minimized message uses only EXISTING heavy character labels, it is also free of any extra heavy normal-width cost. Select many mutually compatible such blocks by exact weighted linear matroid parity from an explicit polynomial-size bank. Credit earlier private absolute Walsh elimination, C7 rank-two independent normal packing, and existing occurrence-cloud canonical private backfill.

## 1. Setting and one exact conditional private block

Use a verified target-covering affine odd chart of an actual proper square cubic N inventory (all true physical parity equations hold, all desired actual YES existence witnesses represented). Its actual Q=(3W-N)/2 is exactly the number of true count-three rows on the odd chart; aggregate exact character coefficients as in the mother signed active support sweep:

    Q(b)=C+sum_{a in T} q_a chi_a(b),

with distinct nonzero normals T retaining ONLY nonzero net signed coefficients, and any full phase functional extending its restriction to span T. Coefficients rational from actual physical offsets and multiplicities; no objective inferred merely from algebraic normal occurrence counts. The legal physical defect D is parity defect, not this odd score on arbitrary nonodd words.

Select a heavy subset T0 of T, with U=span T0 and a verified favorable actual normal branch decomposition, e.g. from the automatic sorted threshold sweep. Heavy active objective can be optimized exactly by the previously proved actual-cut functional DP (unary signed terms) or its exact bag LP. The parameter is measured cut-intersection width of this specific retained normal dictionary, not arbitrary physical treewidth. Our aim is to enlarge the retained objective while keeping that SAME heavy label set and its width.

A candidate tail block B is a nonempty subset of T\T0 with every label's projection modulo U nonzero. Define V_B=span B, H_B=V_B intersect U and r_B=dim(V_B/H_B), the rank of its quotient projected normals. We consider r_B in {1,2}; measure k_B=dim H_B and require a computationally favorable cap on it for message evaluation. Choose any linear complement P_B in V_B so V_B=H_B direct-sum P_B; dim P_B=r_B. All these spaces, coordinate expressions and ranks are obtained by exact binary Gaussian elimination on the actual normals.

Given a fixed heavy linear functional f on U, only its restriction eta=f|H_B is relevant to this block. For each of the 2^{k_B} possible eta, explicitly minimize the block's actual signed score over its 2^{r_B} private choices:

    m_B(eta) = min_{psi in P_B*}
                    sum_{a in B} q_a (-1)^{eta(a_H)+psi(a_P)},

where a=a_H+a_P is the verified decomposition in V_B. These values are exact rational numbers, finite for every eta. Store an attaining psi (e.g. lex first) for every eta. This requires no global target and at most 2^{k_B+r_B} local phase evaluations, each polynomial vector arithmetic and actual signed sum.

Compute its exact Walsh polynomial on the heavy intersection subspace:

    m_B(eta)=sum_{h in H_B} c_B(h) chi_h(eta),
    c_B(h)=2^{-k_B} sum_eta m_B(eta)(-1)^{eta(h)}.

Use either the finite sums or exact Walsh transform. Let c_B(0) be the constant. The BLOCK IS ADMISSIBLE for this particular heavy bank if every nonzero h with c_B(h) nonzero belongs ALREADY to T0 (test exact labels and rational zero coefficients). This is a strong, mechanically verifiable condition. It does not infer small overlap just from small quotient rank, and does not assume that a message with newly appearing normals has no width cost. If inadmissible, discard that block from this candidate bank, pay for its unrecovered tail, or use a different independently verified larger heavy decomposition; do not silently introduce new heavy directions. Even an admissible message may significantly change existing coefficients or cancel them, which is allowed and cannot increase the width of the fixed heavy label dictionary.

Special zero-overlap case k_B=0: the message is just a constant (unconditioned private optimization). In particular a singleton a outside U has min score -|q_a|, recovering the individual free independent extension of the mother theorem.

## 2. Independence of quotient spans gives exact joint compatibility of conditional messages

Let B_1,...,B_l be chosen admissible blocks such that their nonzero quotient spans V_(B_i) mod U form a DIRECT SUM in V/U. This is a span-rank condition, not pairwise distinctness alone. Since every tail label in a block has nonzero quotient normal, two selected blocks cannot share an actual label (then their quotient spans would share a nonzero vector). Hence their recovered coefficient masses and signed objective terms are disjoint. We specifically excluded labels lying in U from these private blocks; those could otherwise double-count objective labels without violating quotient independence.

For each block choose its fixed complement P_i from §1. The actual sum

    U + sum_i P_i = U direct-sum (direct-sum_i P_i)

is direct: any combination of the P_i lying in U has zero total projection to V/U; independent quotient spans imply each projected component zero, hence each actual component zero since P_i projects injectively. Therefore, given ANY heavy functional f and ANY independent choice of private functional psi_i on each P_i, they assemble to a single genuine functional on this direct actual span, extending f. Its restriction to V_(B_i)=H_(B_i)+P_i agrees on H_(B_i) with f and on P_i with psi_i. All intersections between different actual private block spans through U are therefore automatically consistent, even if their heavy overlaps coincide in complicated ways.

Conversely any global phase restricted to the heavy span and these private complements has this form. Hence, for each f, minimizing the retained signed objective of labels in T0 union all selected B_i gives EXACTLY

    Q_ret_min(f) =
        C + sum_{a in T0} q_a chi_a(f) + sum_i m_(B_i)(f|H_(B_i)).

Every selected message is by verified admissibility supported on existing T0 labels plus constant. Thus the right side is still a signed UNARY normal objective on the SAME T0 dictionary, with updated rational coefficients

    C'=C+sum_i c_(B_i)(0),
    q'_a=q_a+sum_i c_(B_i)(a),

using zero for absent terms. It is solvable exactly by the existing heavy branch decomposition without adding a normal direction or increasing cut width. Keeping labels whose updated coefficients happen to cancel to zero is harmless; removing them is optional. If the heavy bank is empty, the message admission test just requires constants and there is no heavy solve.

After solving for the optimal heavy phase, recover each stored private minimizer from the corresponding actual eta profile, assemble as above, and extend the resulting functional to the remaining original phase space arbitrarily (complete a basis). This gives a true minimizer of the combined retained objective, not an independent set of possibly inconsistent local witnesses. Every selected tail label's exact phase evaluation can be checked. All original material bits and row parities remain valid by target chart verification. Private blocks may have arbitrarily shared heavy intersections within the measured k_B caps; only their quotient directions are required to be independent.

This is different from a free INJECTIVE actual block addition: a private block with nonzero H_B genuinely alters the heavy coefficients through conditional nonlinear minimization. It also differs from assuming a Fourier message is supported on old labels just because it has few variables; the exact Walsh support test is indispensable.

## 3. Exact maximum recovered weight in an explicit rank-one/two block bank

Let a finite explicit candidate bank of blocks be supplied/acquired, each tested as in §1 for nonzero projected label membership, quotient rank1 or2, small enough intersection rank and exact heavy-label message support. Assign weight

    w_B=sum_{a in B}|q_a|.

Because compatibility will imply disjoint actual labels, the sum of selected w_B exactly measures their recovered tail mass. Optimize this measure over direct-sum quotient spans; no claim is made that maximizing recovered absolute mass finds the global best possible near score outside this candidate bank.

Represent each rank-two block by a pair of independent explicit quotient basis vectors as two columns forming a line; represent rank-one block by its nonzero quotient basis vector and a UNIQUE fresh dummy unit column, also one line. Work in the direct extension of the quotient vector space with all such private dummy coordinates. Distinct candidate columns have distinct ground-element IDs even if their vector values coincide. Choosing a set of these lines gives a linearly independent column set iff the union of their projected basis vectors is independent, because every included dummy is a separate coordinate used by no other column. This is exactly the direct-sum quotient compatibility condition of §2. Assign line reward w_B.

Use deterministic weighted LINEAR matroid parity over GF(2), standard result of Iwata--Kobayashi, *A weighted linear matroid parity algorithm*, SIAM J. Comput. (2020), DOI 10.1137/17M1141709, author preprint https://arxiv.org/abs/1905.13371 (Section 2 weighted independent parity reduction and fixed finite field Corollary 11.2). This is the same established backend as C7's earlier maximum-weight retained rank-two component optimizer, credited. That prior method requires retained components' full normal spans independent; the new conditional messages permit nontrivial intersection with a fixed heavy U and test that no new heavy Fourier support is induced. We use exact rational/integer line rewards computed from physical coefficients (scale common quarter denominators if desired), and an explicit binary column matrix, not a generic black-box matroid.

For self-contained reduction from maximum reward independent parity sets to minimum-weight parity bases, let r be rank of this augmented column matrix, choose actual basis coordinates for its span and introduce another r independent dummy coordinate directions. Add zero-reward lines consisting of any original-span coordinate unit and any new dummy unit, and zero-reward lines consisting of any pair of distinct new dummy units. A feasible set of original reward lines with 2p independent columns extends to a full parity basis of the 2r-dimensional enlarged space: extend its original-span columns to a basis using r−2p original coordinate units, pair each with a distinct fresh new unit, then pair the remaining 2p new units among themselves. Conversely any full parity basis selects only an independent set of original lines. Thus minimizing line weight negative original reward (zero for all added filler pairs) yields the desired maximum reward original independent parity set. Number of filler lines polynomial, finite field remains GF(2), no pseudo-polynomial weight expansion. The standard cited fixed-finite-field parity base algorithm gives deterministic polynomial time for this explicit input with exact encoded rational rewards. Independently verify returned selected block quotient directions form a direct sum and recompute all actual messages/costs.

Since chosen blocks share no actual nonzero-quotient labels and their messages combine exactly, this parity selection maximizes recovered tail mass within this finite admissible bank. It does NOT optimize over blocks not enumerated, those of higher quotient rank, or simultaneous message cancellations that could make individually inadmissible blocks jointly useful.

### Mechanical finite candidate bank

For a practical polynomial list, partition all discarded labels of nonzero quotient into their actual quotient fibers (equal projection in V/U). Include every singleton label (always constant message), every whole quotient fiber (rank one), and every pair of distinct actual labels within one fiber. For each two distinct nonzero projected labels p,q (independent over GF(2)), their quotient plane has nonzero labels p,q,p+q. Include unions of two or three whole available fibers among these, whenever quotient rank two. Optionally include every two- or three-label actual subset with quotient rank one or two, to allow partial fibers with smaller intersection rank. These are polynomially many explicit candidates (quadratic in fibers for the large group combinations, cubic for the tiny-label subsets), and all actual labels can be deduplicated in deterministic order. This is NOT enumeration of all subsets of a large fiber: many potentially useful blocks may be missed. For each listed candidate calculate H_B, r_B; if k_B exceeds measured cap, skip; otherwise compute its exact Walsh message and verify admissibility. Singleton baseline ensures no loss of the earlier free independent extension.

If k_B cap is O(log N), candidate message computations are polynomial; if O(log^2 N), quasipolynomial. Heavy optimum solve has its own measured branchwidth parameter from the automatic sweep. Parity packing is polynomial in the explicit bank size. All rank/support checks and final phase reconstruction use actual normals and exact arithmetic. Nothing here assumes a generic small intersection rank or generic favorable message support.

## 4. Paid legal gap guarantee after block recovery

Let T_ret=T0 union selected blocks. It is an actual retained label set, with exact optimized retained objective as proved in §2. Its paid tail mass is exactly

    tau = sum_{a in T\T_ret} |q_a|
        = old heavy-only tail - sum_selected w_B.

This is *absolute original coefficient mass*, not the sum of minimized message values or a net cancellation claim. The signed retained optimizer's comparison to any true exact YES full phase b* gives Q_ret(opt)<=Q_ret(b*)<=tau, because true Q(b*)=0 and removed terms have magnitude at most tau. Extend the attaining retained phase arbitrarily as above; then actual Q<=2 tau. In an arbitrary chart whose true minimum is Q*, the bound is Q(output)<=Q*+2tau. All original parity equations hold on the recovered full phase by chart verification, so these are count-three energies of genuine actual odd words, not artificial label assignments.

For N divisible by three, delete E=W-N/3=2Q/3 selected material bits (integer by original incidence identity), starting from parity defect zero of the odd word. Every deletion toggles at most three actual row parity bits, so actual final legal word has W=N/3 and D<=3E=2Q. On YES therefore

    D <= 4 tau.

Check every actual physical row and weight. Under the native exact YES versus legal fixed-gap NO promise D>=delta N for every legal word on NO, if measured tau<delta N/4 and the heavy solve/message bank/target coverage are verified, this produces a checked below-gap legal witness on YES and cannot on promised NO. Thus deterministic conditional polynomial/QP under the measured branchwidth and intersection caps, including a polynomial heavy-threshold candidate sweep. It is not a lower bound on arbitrary legal NO defects from a positive odd minimum; exact infeasibility and fixedgap remain separate. If no measured tail/width bank passes, report UNKNOWN for this route. If tau=0, the retained block+heavy solve minimizes the full actual odd Q exactly, so ordinary exact decision follows under target completeness.

## 5. Transparent strict algebraic control, and actual canonical cloud compatibility

A two-label private quotient pair is particularly simple. Suppose distinct discarded active a,b have equal nonzero quotient normal and h=a+b∈T0. The quotient rank is one, actual block span intersection with U is exactly <h>. For fixed heavy functional on h, choose the free sign chi_a=±1; chi_b=chi_a chi_h. Then

    m_pair = min_{chi_a=±1} (q_a+q_b chi_h) chi_a
           = -|q_a+q_b chi_h|
           = -max(|q_a|,|q_b|)
             -sign(q_a q_b) min(|q_a|,|q_b|) chi_h.

The last identity follows by averaging and differencing its two exact values chi_h=+1,-1. This is exactly the old sparse absolute-Walsh private elimination identity, credited; here its useful point is that the conditional message uses the already existing heavy h only, and independent quotient packing chooses many such pairs together.

As a strict abstract recovery control, take one heavy normal h, independent private directions p_1,...,p_m (independent together with h), and discarded pairs {p_j,p_j+h}, each with the same positive unit coefficients. A free independent quotient extension can recover at most one unit weight per quotient class, leaving at least m unit tail mass. Our candidate pairs all have mutually independent rank-one quotient spans; each has message -1-chi_h supported on the existing heavy label. They can all be selected, recovering all 2m weight and leaving zero tail. The heavy dictionary remains just {h} (width zero); modified coefficient and constant are exact. This is a strict comparison of recovered mass on a fixed measured heavy bank, not a claim that the full small-block dictionary itself is algorithmically difficult or that no other optimizer could solve it.

The same verified conditional identity underlies the existing ACTUAL positive 21x occurrence compiler (no new stock/construction). For a connected proper compiled source with M logical rows, each logical material degree d_i has 3d_i physical occurrence clones and 2d_i triple private-pair groups. On the full odd chart with all-one reference, clone equality and pair parity imply each distinct high logical normal h and every private group's normals p_g,p_g+h with an independent private direction per group. Assume the previously verified full nonzero distinct high signature dictionary (else acquire/verify actual projected groups, not assume it). All actual material signs in this reference give coefficient +3/4 per material in Q=(3W-N)/2. Thus high label absolute weights are >=9/4 from at least three clones, while distinct private weights are 3/4. The heavy threshold separates high labels from private ones. Each private pair is a distinct quotient rank-one block with heavy overlap exactly h and constant/linear message -3/4-(3/4)chi_h. All its quotient directions independent, so our weighted packing can recover every such pair; the coefficients match the known exact canonical private backfill.

Explicitly there are 6M private pairs =12M private materials, their total absolute coefficient mass 9M. Free independent extension can recover only 6M independent labels of weight3/4, i.e. 9M/2, leaving the other half of that mass paid. The conditional pair-bank method recovers all 9M: aggregate constant N/4=21M/4 minus 6M*(3/4)=3M/4; each high coefficient initially (3/4)*3d_i loses (3/4)*2d_i, leaving (3/4)d_i. This is precisely the canonical physical Q=3Q_log on the actual source odd chart. Actual private witnesses can be chosen as the canonical orientation when either minimum has a tie. This is an analytic compatibility/strict recovered-tail control reusing a previously verified actual compiler, not a new raw test or new compiler. Even though the whole full bank may be solved by other exact methods, this proves the paired message extension removes a real tail mass that independent singleton fill fails to remove from that particular heavy prefix.

## Scope

Conditional explicit bank and measured heavy cut width, residual Walsh support, private quotient dimensions and overlap ranks. No general proof of favorable tail, independent private block abundance, small heavy width, or bounded intersection on arbitrary B2 inputs. All theorem claims use true actual phase charts and original physical weight/parity identities, not fictional factor costs offchart. No raw data accessed, no new stock and no NP/QP/BPP inclusion.
