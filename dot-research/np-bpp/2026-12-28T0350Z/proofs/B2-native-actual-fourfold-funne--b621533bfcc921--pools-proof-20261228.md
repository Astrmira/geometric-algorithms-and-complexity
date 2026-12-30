# Actual fourfold funnel: exact single-gap role fill and uniform multistage stopped-trajectory entropy for absolute missing-role coverage, including bounded typed repair

## Scope

This is a distinct one-sided structural error-transport theorem for the actual sparse-seed fourfold guard funnel, addressing the previously unresolved depth amplification of MISSING true seed/input-parent facts. It uses exact actual length-four path inference followed by a joint multistage counting argument, not an independence assumption about observed missed seeds or a per-layer expectation for a matching-dependent subset. It gives uniform absolute total missing-role coverage O(a_0 + C_t(r+1) log P_max) across t stages, for ANY initial subset of missing correct seed facts of size at most a fixed small fraction of S_0, even chosen adaptively after observing all random matchings, and ANY same-type repair changing at most r actual rows per primitive/bank with r log L=o(L). Coefficient of a_0 independent of funnel depth; additive C_t can depend on fixed t. This is a significant improvement over the 8^t crude coverage blowup.

It does NOT establish small numbers of FALSE role proposals in the presence of arbitrary false seed facts, or robust choice of the right bit among conflicting proposals. We explicitly give a monotone candidate-bank variant tolerating extra facts for the SAME genuine coverage bound, but no soundness guarantee for extras. Hence it does not yet complete port-scale end-to-end guard backfill. Prior corrected raw boundary/semantic parser supplies many true seed facts plus a few possible false ones; distinguishing/retracting the latter is still separate. No generic arbitrary source solver, no NP conclusion, no raw stock run.

Mother: actual sparse seed/fourfold funnel/terminal J1 physical theorem, independent NAV PASS; bounded seed parent-fact parser and role repair; depth-uniform normalized no-propagation LP addendum. Exact true stage l input pad count p_l=4^l S_0 (S_0=45σL), p_l owner and p_l activation rows, two actual activation stubs per input pad; each owner has one activation and two exports, each export contains two actual distinct output pads, each output has one predecessor export incidence, so output pool p_{l+1}=4p_l. Stages l=0,...,t−1, final J1 after t. Bulk original external in terminal bank only. All actual permutations independently uniform within the stated banks. t,σ fixed, L grows, physical degree3 and actual proper distinct scopes after inherited typed highgirth repair. P_max=p_t=4^t S_0.

## 1. Exact local role completion for one missing input between two known inputs

An input-parent fact is a pair (actual material p, actual row e), claiming p is a stage-l input and e its unique predecessor row (its external equality row for l=0; its unique actual export row of stage l−1 for l>0). Start with any subset of GENUINE stage0 facts and no false facts for the one-sided theorem. Genuine seed parent facts are precisely the actual output of the previous length-four/five seed parser when its proposal is correct; the theorem does not assume algorithm knows how to identify the genuine subset in noisy input.

Claim: for any two DISTINCT genuine current stage-l input-parent facts (p,e_p) and (p',e_p'), if there is an actual simple nonbacktracking path of length4
     p — r — q — r' — p'
whose first row r differs from e_p and last row r' differs from e_p', then r,r' are both stage-l ACTUAL activation rows and q is another genuine stage-l input pad. Its unique predecessor is its third actual incident row (the one other than r,r'). Thus q's genuine missing input-parent fact can be recovered by this exact local test, with no other true labels supplied.

Proof: p has only its two actual activation incidences besides its predecessor, so r is activation. At r the next material q is either stage-l owner or the other stage-l input. If q were owner, its next row without reversal must be an export (owner has one activation and two exports), which would end in a stage-l+1 child input, not p' (distinct current layer). Thus q is a genuine current input. Its next row r' is either its other activation or its unique predecessor. If predecessor at l>0 is an earlier-stage export, the only possible same-current-level material destination is the other child of that export; entering p' by that row would be entering its actual predecessor, excluded. If predecessor at l=0 is its one original non-guard equality row, that row contains no second seed input, so cannot end at p'. Hence r' is the other activation. Then q's remaining third actual row is its parent. Actual row properness and final highgirth ensure the short path identifies distinct endpoints/rows. No path outside the true raw graph used. This also explains the need to forbid BOTH known endpoint predecessors; without it there are length-four predecessor shortcuts.

The true subgraph of current input pads and activation rows is 2-regular (each input has two activation incidences, each activation row has the two distinct input pads); after repair it consists of actual alternating simple cycles. A missing input pad whose two activation-cycle neighbors are known inputs can be filled by the above path test. Do this for each pair of currently known stage facts with such a path (bounded local enumeration), adding the fact for q. In the genuine-only setting EVERY added fact is genuine. One pass removes every isolated missing input, i.e. a missing vertex with both neighbors known. Additional iterations cannot hurt, and in a 2regular cycle removing isolated missing vertices doesn't leave new isolated vertices of a formerly consecutive missing run. At the end of this fill every remaining missing input has at least one missing neighbor along its own actual activation cycle. If a whole cycle is missing, this property still holds.

Now recognize every activation row with both its current two input facts whose predecessor rows it is not. Its third material is its genuine actual owner. Its two other rows are export and their four actual child pads have those rows as predecessors. This produces all next-stage input facts associated with recognized owners. Since no false fact was present and the fill was exact, all proposals genuine. Iterate fill then propagation at each stage.

Let S_l be set of current true input pads still missing AFTER one-gap fill; s_l=|S_l|. Let B_l be set of actual stage-l owners whose activation row touches S_l, b_l=|B_l|. Exactly these owner/activation roles cannot be recognized by the two-known-input propagation rule (there is no hidden route claiming they must be known). Let j_l count actual activation rows with BOTH input pads in S_l. Counting the two actual activation stubs at each missing input gives
     b_l=2 s_l−j_l,     0≤j_l≤s_l.
Because every input in S_l has at least one missing neighbor, internal adjacency pair count j_l≥s_l/2. Thus
     s_l≤b_l≤(3/2)s_l,    j_l=2s_l−b_l≥b_l/3.          (1)
The next stage's missing pool BEFORE its own fill is EXACTLY the 4 b_l actual distinct output pads of owners in B_l. In particular s_{l+1}≤4 b_l and b_{l+1}≤6 b_l, and if any b_l=0 all later missing-role counts are zero. Pairings/owners/output label maps are actual; no approximation treating stubs independently at this deterministic stage.

## 2. Original local pairing probability and exact conditioning across stages

Before any repairs, the uniform permutation from 2p_l actual input stubs to the 2p_l activation input slots induces a uniform perfect pairing of these stubs (two ordered slots per row). For a specified subset S of s actual input pads its 2s incident stubs are fixed physical IDs. For any j_0≤s, probability at least j_0 actual activation rows have BOTH stubs from this selected set is bounded by choosing j_0 disjoint stub pairs:
  Pr ≤ binom(2s,2j_0) (2j_0−1)!! /
               [(2p−1)(2p−3) ... (2p−2j_0+1)].
Indeed every prescribed partial pairing has exactly this inverse product probability in a uniform perfect pairing. If the number impossible use probability0. For s≤p/2 every denominator ≥p, and numerator ≤2^(2s) (2j_0)^{j_0}. Thus
                  Pr ≤ 8^s (s/p)^{j_0}.                  (2)
Take j_0=0 bound1 safely; using looser 8^s also fine. This is an actual matching count, not independent per-row trials.

The uniform assignment of the resulting activation rows to their owner labels is independently sampled in that bank, and the actual export owner/child matching banks of stage l independently sampled as stated. Crucially the ENTIRE original stage l+1 activation pairing is independent of all matching/owner/output information of earlier stages. In particular after exposing earlier stages and any fixed supposed witness subsets in them, the actual original set of child labels attached to their touched owners is fixed, and probability bounds (2) can be applied conditionally to the next original matching for every candidate subset of those labels. We can count ALL candidate witness trajectories by such conditional union bounds; no assumption the actual selected missed-seed set, repaired graph, or resulting observed errors are independent of the matchings. Any matching-dependent initial set will be covered by the stage0 union count.

## 3. Bounded repair: handle arbitrary affected adjacency/owner/output pools before probability estimates

Let r be a deterministic upper bound on the number of actual row incidence lists affected in each relevant stage/bank by all typed repairs (or a conservative bound on total switches times a fixed constant). Exact same-type repair preserves stage membership/degree counts. Assume
                      r log(P_max+1)=o(p_0)
as L→∞ for each fixed σ,t. This holds for the inherited short-cycle repair (o(L) polynomial-power tradeoff and fixed matching-bank constants); alternatively theorem applies to any measured edit cap satisfying this numerical condition. We will prove a high-probability event on the ORIGINAL independent matchings on which the claimed trajectory bound holds for EVERY such edited typed inventory with proper rows and actual highgirth sufficient for §1. Thus no independence of the selected repair sequence is needed. We include r in the union budget.

For any fixed actual input subset S_l of size s_l and final touched owner set cardinality b_l as in (1), compare final to original at that SAME set of pad IDs.
- Original number of fully selected activation rows ≥ j_l−r=2s_l−b_l−r, because changing one actual activation row incidence can change its internal-pair indicator at most one. If this bound negative, require no internal pairs.
- Let B_l^0 be the ACTUAL original owner's set of activation rows touched by S_l (computed from original input matching and original owner association). Its symmetric difference from the final touched owner set lies among the old/new owners of changed activation rows. At most 2r labels differ, hence |B_l^0|≤b_l+2r.
- For a common owner, its two actual export rows and their assigned child pad labels are unchanged unless an export owner-slot or child-slot incidence was edited. All changed export row lists total≤r, so the symmetric difference in output label union of final touched owners versus original output pool of B_l^0 is at most a fixed constant times r (e.g. 16r suffices: at most4 labels per changed touched owner old/new label, and at most4 labels per changed row's old/new child slots). In particular the actual final missing pool for next stage is contained in
        M_l^0(B_l^0) union X_{l+1},   |X_{l+1}|≤16r,       (3)
where M_l^0 is original output pool, size≤4(b_l+2r), and X_{l+1} may be ANY exceptional set of next actual input labels. We do not need know which repair caused exceptions. This containment remains true even if owner association and export assignment edits correlated with future matching.

For probability calculations enumerate all possibilities for X_{l+1} of size≤16r among p_{l+1} actual labels; number at most (16r+1) p_{l+1}^{16r} ≤(P_max+1)^{16r+1} for large L in nontrivial case (or use a more generous fixed O(r+1) exponent). The case r=0 can take exactly one empty set. For each possible exceptional set, union pool (3) size≤4b_l+24r. The candidate next S_{l+1} is any subset of this pool; count at most 2^(4b_l+24r). In the witness enumeration these exception-set choices are all deterministic possibilities over the label inventory, not choices assumed independent of next pairing. By counting all of them before the next conditional probability bound we cover repairs selected using future data.

Meanwhile (2) for the ORIGINAL activation pairing applies with j_0=max(0,2s_l−b_l−r). For any nonempty s_l,b_l satisfying (1) and s_l≤p_l/2,
  Pr[required original internal pair count]
    ≤8^s_l (s_l/p_l)^(2s_l−b_l−r)
    ≤exp(C b_l) (b_l/p_l)^(b_l/3) p_l^r.                (4)
For first inequality with negative exponent the RHS is ≥1, safe. For second use j_l>=b_l/3, s_l≤b_l and extra factor (p_l/s_l)^r≤p_l^r. Absolute constant C.

Stage0 additionally choose arbitrary S_0^miss of size s_0 (do not confuse this subset with the numeric total seed count S_0=p_0). Its count at most (e p_0/s_0)^s_0. Multiply by (2) with required j_0:
    ≤ exp(C b_0) (p_0/s_0)^(b_0−s_0) p_0^r
    ≤ exp(C' b_0) (p_0/b_0)^(b_0/3) p_0^r,             (5)
since b_0−s_0≤b_0/3 and b_0/s_0≤3/2. This is the exact cost of the initial ANY missed support; no random sparsity assumption on that subset. It is cheaper than arbitrary support entropy because we count AFTER single-gap fill, so stopping adjacency j>=s/2 is imposed.

## 4. Joint multistage witness count and first-crossing bound (absolute, uniform over initial missing subset)

Fix a positive profile of integers (s_l,b_l) for l=0,...,m with m<t, each satisfying (1), with s_l≤p_l/2; b_l positive (once zero no future missing). Count all candidate ORIGINAL witness trajectories of these sizes: S_0^miss subset with required original internal pair count; compute its original touched owner set and output pool; choose arbitrary next exceptional X as in §3; choose S_1 subset of union; require corresponding original internal pairs; and continue. We do not need enforce any extra structure on exception sets or exact final owner counts to upper bound number of witnesses. Any actual final true-only propagation trajectory with these sizes yields at least one counted original witness, by (3), (4). Every witness condition imposed at stage l is evaluated after original current matching; conditional earlier-stage pool fixed. For each of finitely many possible exception/S candidates (even if actual repair/seed errors chosen adaptively), probability bound from independent current matching is (4). Thus by linearity of expectation and sequential conditioning, multiply (5), each candidate pool factor (2^{4 b_{l-1}+24r}), exception enumeration factor, and (4). No multiplication of probabilities of dependent events within one bank; at each stage it is an upper bound on CONDITIONAL expected number of children of each candidate partial witness. Exact independence is between unexposed original next activation bank and previously exposed original stage data, not between final repaired objects.

Let B_all=Σ_{l=0}^m b_l. There are absolute constants C_0,C_1 such that log expected count for fixed profile is at most
    C_0 B_all + C_1 t(r+1) ln(P_max+1)
    + (b_0/3) ln(p_0/b_0)
    − (1/3) Σ_{l=1}^m b_l ln(p_l/b_l).                 (6)
All small constant factors, previous-pool subset entropy, and counting exceptional labels absorbed as indicated. This holds for fixed m≤t−1, any σ and fixed t, all p actual counts. Crucial negative entropy uses CUMULATIVE true bad-owner counts through independent original stages, not a claim each stage contracts by itself.

Here is the uniform stopping-time union. Choose sufficiently large fixed K_t depending only on t and the constants in (6) and profile union count below. For any initial b_0 set
          H = b_0 + K_t (r+1) ln(P_max+1).
Assume initial missing true seed-parent facts a_0≤δ p_0 for a sufficiently small ABSOLUTE δ>0. Since after fill b_0≤1.5 a_0 and r ln L=o(p_0), sufficiently large L gives H≤2δ p_0 (with δ fixed). Claim there is no trajectory with later cumulative bad owner counts ≥2H. To check, consider its FIRST prefix m where
          Σ_{l=1}^m b_l ≥ 2H.
Before this prefix the sum <2H, so every earlier b_l≤2H (also b_0≤H). At the last index b_m≤6 b_{m−1}≤12H, by the actual output-pool size relation in true propagation §1. Hence the entire first prefix has EACH b_l≤12H, Σ_{l≥1} b_l≤14H, and B_all≤15H. (At m=1 use b_0≤H, even stronger.) In particular all s_l≤b_l≤12H≤24δ p_0≤p_l/2 for δ≤1/48. This proves self-consistency of the small-support probability bounds for the FIRST violator, without assuming later stages stay small.

Since p_l≥p_0,
     ln(p_l/b_l) ≥ ln(p_0/H)−ln12.
Hence the total negative entropy in (6), using both lower and upper cumulative prefix counts, is at least
    (1/3) Σ_{l≥1} b_l ln(p_l/b_l)
       ≥ (2H/3) ln(p_0/H) − (14H/3) ln12.
Also
  b_0 ln(p_0/b_0) = b_0 ln(p_0/H)+ b_0 ln(H/b_0)
                  ≤ H ln(p_0/H)+ H/e,
because b_0≤H≤p_0 (first log nonnegative) and x ln(1/x)≤1/e on [0,1]. Thus (6) for any such first prefix is at most
    [C_2 − (1/3) ln(p_0/H)] H
       + C_1 t(r+1) ln(P_max+1),
with absolute C_2 (=15 C_0+(14/3)ln12+1/(3e) suffices). Choose absolute δ small enough so (1/3)ln(1/(2δ)) ≥ C_2+4. Then this bound is ≤−4H+C_1 t(r+1)ln(P_max+1). Choose K_t≥C_1 t so last term≤H. The log expected number of witnesses of any fixed first-violator profile is ≤−3H. In particular H≥K_t ln(P_max+1), so this is ≤−3K_t ln(P_max+1) independently of b_0.

Number of all possible prefix profiles (include m, b_0, all s_l,b_l) at most t(P_max+1)^{2t} (crude, all s,b≤P_max and fixed t). Choose K_t≥2t+10 as well. Union Markov bound then shows probability ANY counted first-violator witness exists is at most
      t(P_max+1)^{2t−3K_t}=O(P_max^(−2))
or stronger by increasing K_t. This is simultaneous over all initial missing subsets ≤δ p_0, all matching-dependent choices, and all same-type ≤r repair exceptions, because the union includes every such witness. No independence assumptions concerning these choices. Thus on this high-probability ORIGINAL random bank event and every specified actual final repair graph:
     Σ_{l=1}^{t−1} b_l < 2[b_0+K_t(r+1)ln(P_max+1)],
     Σ_{l=0}^{t−1} b_l ≤ 3b_0+2K_t(r+1)ln(P_max+1)
                        ≤ (9/2) a_0 +2K_t(r+1)ln(P_max+1).     (7)
If b_0=0, propagation already exact; formula valid trivially. The case t=1 also trivial no later stages. For fixed t and previous polynomial repair cap, additive O_t((r+1)ln L)=o(L) as required. The coefficient of a_0 is ABSOLUTE independent of entire depth, though K_t and good-event exponent depend on fixed t. This is not a per-stage absolute contraction assertion (a single stage may increase misses); it is a global first-crossing cumulative bound.

## 5. Actual role-coverage consequence (one-sided) and false facts limitation

At stage l, after one-gap fill, missing true input-parent facts s_l≤b_l. Unrecognized true activation/owner IDs are exactly b_l of each, unrecognized export row IDs at most2b_l, child inputs without parent facts at most4b_l (those may be recovered by next fill). Therefore across all stages, total missing true guard role proposals, counting actual physical material/row IDs with at most fixed multiplicity per stage, ≤9 Σ b_l (conservative), and terminal true I_t input-parent facts missing≤4 b_{t−1}. In particular
  total absolute missing coverage = O(a_0 + K_t(r+1)ln(P_max+1))
on the actual repaired funnel. No P_f/S_0 or 4^t error factor, apart from additive repair/log term. Over k independent primitive constructions union polynomial-tail events by sufficiently large L, and sum actual per-region counts. For a region whose missing true seed count is >δ p_0 theorem does not apply; a global small mean missing fraction alone does not guarantee every region good, so one must treat such outlier regions separately or prove their global effect small. Do not silently replace per-region bound by all regions when misses concentrate. The previous boundary theorem's global error guarantee by itself does not rule out some totally missed seed regions.

The actual algorithm in §§1,5 requires no true stage labels when started with genuine-only seed-parent facts; it traces actual rows, actual predecessor exclusions and length4 paths. It can fill many roles without any Boolean UP zero proof: the role of recovered missing input is established by geometry, not claimed logically forced0 from its two neighboring input bits. On the verified true guard family those roles identify canonical pad/owner bits as prior theorem, regardless of whether neighboring actual input values happen to be zero in a noncanonical assignment.

For arbitrary observed seed facts containing possible FALSE input-parent pairs, there is a useful **coverage-only** monotone variant: store all proposed (material,parent) pairs (at most 3 actual parent choices per label) without conflict deletion. Run one-gap fill on every pair of compatible supplied facts/actual length4 paths, retaining all proposals. At a row, for every pair of distinct endpoint facts whose predecessor is not that row, propose its third label owner, its other rows exports and their child-parent facts; do not suppress a genuine pair merely because a false fact also occurs at its third endpoint. Iterate only fixed intended number t of generations. This monotone candidate-bank process contains every proposal of the genuine-only execution started with the TRUE subset of supplied facts, by induction. Thus on the same event (7) it yields essentially complete genuine role proposals when that true subset has a_0 small in each relevant region. This remains polynomial at each fixed generation (bounded degree, actual parent choices and short local paths). It may ALSO produce many false/conflicting role proposals; (7) only bounds missing genuine ones, not how to select them. We do not claim this monotone process produces a certified near word from arbitrary false seed facts, or that retaining both proposals solves the actual guard. A false zero/pad fact can participate in later role inference and be amplified. This is precisely the outstanding one-sided limitation.

Thus the new result closes the uniform **missing true-role transport through edited fourfold stages** by joint entropy, even if initial missed subset depends on later pairings. It is neither the false assertion “each adversarial stage missing set squares in expectation” nor a proof that the existing raw seed parser makes zero false facts or per-region no outliers. Further correct-role selection / false-fact adversarial transport needed for complete port-scale guard recovery, and arbitrary source solver remains separate. No NP inclusion or generic graph/gap claim.
