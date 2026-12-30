# Actual recursive cross-cycle rejection hierarchy: escape certificates and polynomial true-law sampling

2026-12-27. Stronger randomized true-law acquisition beyond the previous single acyclic determinant criterion. For a real owner region, remove actual separator owners B; independently sample compatible tilted policy laws of all remaining SCCs, and choose B options at the original independent baseline. Every additional directed cycle touches B, so its count is at most |B|. A single exact rejection correction restores the original region's true policy law. If B has a verifiable escape event of known positive probability beta (selected routes stay inside B then terminate/leave region), acceptance is at least beta/2^|B|. Expected recursive work multiplies acceptance costs only along ancestor paths, not across all separator vertices. A global work cap and adaptive coupling to approximate leaf samplers yield rigorous inverse-polynomial TV accuracy in randomized polynomial time when cumulative path acceptance cost is polynomial, even when the full acyclic determinant exponentially small and the graph non-Pólya. Supplied hierarchy/escape certificates and a useful true lower-tail remain separate conditions, no generic source inclusion.

Credit: earlier C3 true owner SCC phase partition factorization, recursive SCC Fourier marker hierarchy (deterministic QP), and signability-free independent cycle-gas sampler under measured p0=det(I-Q). This is a new hierarchical randomized rejection factorization and global-cap proof. No deterministic odd-cycle repair assumption needed (separate earlier note).

## 1. Actual local policy law, external bits and recursive decomposition

Use exactly the real owner policy model: distinct actual Boolean owner ID per included actual NAE factor, actual ordinary or terminal witness options with its XOR label, and optional paid phase-specific tokens (symmetric free paid split into its two equal fixed-phase choices). Each actual option ID has nonnegative rational weight w_e, T_i=sum_i-options w_e>0. Actual free or fixed nonowner roots prescribed. Independent baseline selects each owner's actual option with probability w_e/T_i. No invented independent actual selected states of the true law.

For any actual owner subset C, view ordinary selected options ending outside C as terminals for INTERNAL cycle counting; their true relations are still available for later full graph reconstruction. Define p_C as independent baseline on the owners in C with original options. Let c_C(pi_C) be number of selected ordinary directed cycles lying wholly inside C. Let e_C indicator all such internal cycles have even actual XOR. The compatible local policy law is

    q_C(pi_C)=p_C(pi_C) * 2^c_C * e_C / Z_C^tilt,
    Z_C^tilt=E_p_C[2^c_C e_C].

Indeed for EVERY assigned actual bit profile of roots outside C each selected terminal relation determines its tree, each compatible even internal cycle contributes two phase assignments, odd internal cycle none. Thus local assignment count depends on internal actual cycles only, independent of all external bits. This remains valid after any actual menu restriction with nonzero T_i (though this sampler does not need conditional sampling). We sample local selected POLICY IDs, not local phases yet, because external roots may only be assigned after completing ancestor policies. At very end for whole original graph assign actual independent free nonowner and even-cycle phases, reconstruct true root word. The q_V law then exactly corresponds to earlier truth/witness law (restore product_i T_i and 2^f factors for unnormalized partition).

Start from actual ordinary SCCs of the full support graph. All selected directed cycles lie within those SCCs, so global q_V factors as product of the local q_C laws of original SCCs, independent actual policy choices across SCCs (true word bits may still depend downstream). For each SCC C consider a verified recursive hierarchy: choose actual nonempty B_C⊂C at an internal node; children are SCCs of actual induced ordinary graph on C minus B_C. Repeat on children, leaves handled by independently valid local exact/approximate policy samplers. Hierarchy verified by actual SCC computations, actual vertex IDs and supplied sets. No restriction on total deleted vertices across branches.

## 2. Exact one-node cross-cycle correction

Fix an internal node C, actual separator B=B_C size k, child SCCs D_1,...,D_s of C minus B. For any selected policy pi_C, every directed cycle is either inside ONE child or intersects B: cycles avoiding B lie wholly in one SCC of the remaining ordinary graph. Let c_cross be number of cycles meeting B, e_cross the indicator all these physical XOR parities even. Selected functional graph cycles vertex-disjoint, so 0<=c_cross<=k. The local tilt factors EXACTLY as

    2^c_C e_C = (product_j 2^c_Dj e_Dj) * 2^c_cross e_cross.

Assume each child's compatible policy law positive and available to sample. Form proposal law on actual C policy:
- independently draw each child selected policy from its exact q_D;
- independently draw each B owner's actual option from its original baseline probabilities p_i.

This is law tau_C=p_B product_j q_D; all option choices on actual IDs, no constraints discarded in final whole graph. By independence of baseline across actual owners and the factorization just proved,

    q_C(pi_C) proportional to tau_C(pi_C) * 2^c_cross e_cross.     (1)

Hence a true rejection trial: construct this actual proposal policy, inspect its selected functional cycles meeting B and their actual XOR labels; reject if any odd, otherwise accept with probability 2^(c_cross-k). This is an exact dyadic coin since c_cross<=k. Conditional on acceptance output EXACT q_C. Internal child cycles already compatible, so no hidden odd cycle elsewhere. If a child has zero local partition, q_C also zero since no full compatible policy can fix an odd cycle wholly contained in child. No Pólya signs or permanent needed at this node.

The normalization/acceptance proof does not require computing Z_C^tilt or child numeric partitions to perform rejection. Each child's sampler produces the normalized local law directly. Terminal references to B or other children are actual outside-root constraints for child INTERNAL cycle counting, not fixed independent truth bits; after original full policy reconstructed they may create cross cycles, and (1) accounts for their phase count exactly. This is why phases are not sampled at child stage.

## 3. Verifiable local escape lower bound

A local B escape event is a subset of actual B selected option profiles for which every path starting in B and following its selected ordinary successors STAYS IN B until it exits C (including actual terminal/paid option). In particular it does not enter any child and then possibly return. Selected B-only ordinary subgraph has no internal directed cycle; all its paths genuinely terminate/exit. Under such a profile no selected directed cycle can meet B, regardless of every child's selected options.

Sufficient certificates with computable probability beta>0 under independent B baseline:
- for every actual owner i in B, sum probabilities of all nonordinary options or ordinary options with successor OUTSIDE C (local exits) is b_i>0. Require every i pick from these actual exit options. Independent mass beta=product_i b_i; no B path even needs another B root.
- a single specified actual option at each i in B, with its actual B-only successor graph acyclic and every path terminating/exiting C, verified by traversal. Mass beta=product_i w_option/T_i. This is an actual escape forest; no hidden target.
- any explicitly verified escaping set of profiles with known rational lower probability beta can be used. No assumption arbitrary escape-event mass tractable.

Under proposal tau_C B choices are precisely independent baseline, unaffected by child law. On escape event, c_cross=0 and parity automatically valid. Acceptance probability in §2 therefore

    a_C >= beta_C * 2^(-|B_C|).                                   (2)

Write R_C=2^|B_C|/beta_C>=1, an exact rational upper bound on inverse acceptance. Positive leaf laws + escape certificates at every internal node guarantee every local q_C positive, since escape yields compatible full policies. If no escape certificate, rejection formula (1) still true, but no efficient acceptance lower asserted.

If every B owner has positive local exit option mass>=alpha>0 constant, beta>=alpha^k, R_C<=(2/alpha)^k. Thus cumulative deletion weight p=O(log N) along each hierarchy path suffices to make path product of R_C polynomial, even if total number of deleted roots linear. More generally use actual measured beta values, not necessarily uniform. A global paid token is one way but not required: a child-local ordinary option leaving its region also guarantees escape. No implication that increasing paid weight improves true low-defect tail.

## 4. Exact ideal recursive sampler, expected work and polynomial criterion

At each leaf assume ideal exact sampler of its compatible policy law available (abstractly one exact draw for work counting); actual implementability/approximation below. For internal C repeatedly perform §2 trial, sampling each child independently afresh in every trial and drawing B choices. Stop on accepted trial. Recursion terminates almost surely: finite hierarchy, positive leaf laws, (2) positive acceptance. Exact output q_C by rejection, induction from leaves. Across original top SCCs independently sample each once. No sampling of actual root phases until final complete policy as §1.

Define primitive work for the ideal algorithm as one unit for each nonleaf proposal trial plus one unit per leaf draw; routine graph/option computations per unit polynomial in total actual input size N. For C internal,

    E W_C = (1 + sum_D E W_D) / a_C
           <= R_C (1 + sum_D E W_D).

To justify division even if within-trial costs correlate with its acceptance: trials independent identically distributed; reaching trial j is determined by preceding trials and independent of current trial cost. Sum expected cost over reached trials = mean cost of one trial times geometric expected count. All finite by hierarchy induction. At leaf E W_C=1. Unroll over node paths; each node's unit contribution multiplied by product of R_D over its internal ancestors (include node itself if internal). Thus for globally sampling all top SCCs,

    E W_global <= sum_(all hierarchy nodes u)
                        product_(internal D on root-to-u path) R_D.

Let U be number of hierarchy nodes (at most O(N): each internal removes ≥1 distinct actual vertex and leaves disjoint nonempty). Let

    R_max = max_(hierarchy paths) product_(internal C on path) R_C.

Then M0 = U R_max is a valid computable rational upper bound on expected primitive work. If R_max<=N^C for fixed C, M0 polynomial. Crucially not product over ALL separator sets. When every local exit mass>=constant and cumulative |B|=O(log N), R_max polynomial. Each node and path products exactly verifiable rational arithmetic. Given hierarchy, this verification polynomial; the previous target-free exhaustive QP hierarchy acquisition does NOT become polynomial automatically. For a specific mechanically found hierarchy (e.g. fixed constant-size balanced separators) or supplied verified one, this is a true sampling complexity statement.

If leaves exact polynomial samplers including actual rational random draws, expected work polynomial in ordinary operations too. For BPP-style bounded-time approximate sampling and approximate leaves, use the GLOBAL cap below. Do not cap each recursion level separately at logarithmic retries and multiply maxima (which could become quasipolynomial); expected total-work bound plus coupling avoids this error.

## 5. Bounded-time TV approximation with approximate local leaf samplers

Fix requested inverse-polynomial precision eps in (0,1) (and assume input weights polynomial bit encoding). Suppose every leaf D admits a polynomial-time approximate q_D sampler to any inverse-polynomial TV/failure tolerance, with positive law. Examples:
- actual small leaf owner count and bounded option menus so enumerate all real local selected policies, weight by true internal cycle compatibility and phase count, exact rational draw;
- measured leaf acyclic determinant p0(D)>=N^-c0 for fixed c0, using prior truncated cycle-gas sampler applied to its local ordinary transition matrix: options leaving D treated nonordinary for internal cycles, original option probabilities unchanged. This produces local selected POLICY IDs before phase assignment, exact truncated q_D with controlled TV/failure. Full graph p0 may be exponentially smaller, irrelevant.
- other independently verified local law samplers of stated precision.

Consider the exact IDEAL recursive sampler of §4 with abstract exact leaf draws and unlimited time. Choose global primitive operation budget

    M = ceil(3 M0 / eps).

By Markov, probability ideal needs >M units <=eps/3. This ideal algorithm's eventual output exactly q. Construct actual bounded algorithm following same trials, abort UNKNOWN when total primitive units would exceed M. Every requested leaf draw uses a fresh approximate leaf sampling procedure with TV error ≤eps/(6M) conditional on its success and failure probability ≤eps/(6M). Coupling its output including failure symbol to ideal exact q_D draw has mismatch probability <=eps/(3M). (Pad ideal outputs with no failure.) In an adaptive sequence of requests, conditional on any matched previous history the requested actual leaf and distribution are fixed and both future draws fresh; couple each at this same bound. Up to M leaf requests, union bound <=eps/3. No assertion errors of conditional acceptance remain small at each internal node independently; coupling complete recursive execution avoids amplification ambiguity.

For baseline B draws, use exact rational bit rejection as in previous sampler, bounded by enough attempts that probability ANY sampling-cap failure within one node trial <=eps/(3M), allocating across its ≤N actual owner samples. Conditional on such success baseline draws have exact intended probabilities because acceptance of uniform integer range depends only on denominator, not resulting option. Couple them with ideal draws and same actual dyadic rejection coins. At most M node trials, union <=eps/3. On the event of no leaf mismatch, no baseline sampling-cap failure, and ideal work<=M, the actual algorithm follows EXACT same sequence of actual policies, cross-cycle parity decisions, acceptance coins and stop outputs. Thus total probability of discrepancy <=eps. This explicitly proves overall sampling TV bound (including UNKNOWN as possible output symbol) between bounded actual algorithm and ideal q with no failure output. Assign actual free phase bits after successful full policy; same conditional fair phase choices, preserve TV by common coupling/data processing.

All needed local precisions eps/(6M) inverse-polynomial if R_max polynomial and eps inverse-polynomial; every baseline random cap logarithmic in polynomial quantities, polynomial-bit exact rational sample. Cap M polynomial; each node trial overhead polynomial in actual graph size, each leaf sampler at requested precision polynomial by assumption. Thus deterministic worst-case work polynomial with randomized output, certified TV/failure tolerance eps. This is the intended BPP-style sampler, not merely expected-time with unbounded retries. If exact leaf samplers instead, coupling mismatch zero simplifies.

For actual true physical event of defect<=r with q probability at least q0>=N^-c (fixed c), set eps<=q0/2, sample actual whole chart word and check original physical objective after true backfill. Each run succeeds with probability >=q0/2; repeat polynomially, achieve >=2/3, never falsely accept physical NO. True inverse-poly tail, validated chart, hierarchy and escape/leaf conditions needed. No generic proof of those on all promised YES, so no NP inclusion.

## 6. Strict non-Pólya chain with exponentially small global acyclic probability

Reuse actual bidirected triangle MODULE chain from prior recursive marker proof, now with soft symmetric unit paid tokens. For module i roots a_i,b_i,c_i (actual exposed owner IDs), ordinary arcs both directions around triangle, and bridge b_i<->a_(i+1). At endpoints add actual nonowner port p into a_1's NAE4, q into b_t's NAE4 (both free actual nonowner bits for this control). Each a_i/b_i owner has three actual ordinary/terminal opposite-witness choices (NAE4), c_i owner two (NAE3). All positive first-row literal signs, unit witness weights. Every owner additionally two paid phase-specific unit tokens (fixed actual bit0 or1). Thus total option counts5,5,4 per module. This is the actual true soft chart law; protected NAE factors can fail under paid choices, do not claim all chart words SAT. All scopes proper/distinct as audited earlier; true NAE4 private OR4 chain -> proper OR3 backfill available when interpreting row cost. No raw auxiliary partition equivalence asserted.

Full ordinary support one SCC (bidirectional connected graph) and non-Pólya because each actual bidirected triangle's three 2-cycle vs two oriented 3-cycle sign requirements contradict. Independent baseline selects a_i->c_i and c_i->a_i forming actual 2-cycle with probability >=1/25 (indeed one owner total5, other4, so1/20). These events use disjoint actual owner sets across modules, hence independent. Therefore full ordinary acyclic probability

    p0(full) <= product_i (1-Pr[specified internal 2-cycle])
             <= (24/25)^t,

exponentially small as t grows. The prior global p0-poly sampler guarantee fails on this true family (regardless actual parity those cycles are still cycles).

On actual chain, recursively delete one central bridge endpoint splitting consecutive module chain roughly in half; leaf lies in one triangle and has <=3 owners, as rigorously established in prior recursive hierarchy proof. Longest cumulative deletion count p<=ceil(log2 t). Every selected B owner has paid mass at least2/5 (both paid phase-specific options), which exits ordinary graph immediately. Use escape event all B paid, beta_C>=2/5 for the single-node separator. Then R_C<=5 at each level, R_max<=5^ceil(log2 t) polynomial, despite total deletions linear and global p0 exponentially small. Each leaf has at most3 owners with options<=5, so enumerate ≤125 actual local policies and sample exact local law by finite rational weights (free external terminals treated outside for cycle counts; original options retained). Thus true full soft policy law sample in polynomial time by bounded global cap. This genuinely extends the previous global determinant acyclic sampler on a non-Pólya single large SCC. It also gives randomized polynomial samples where previous exact marker hierarchy required quasipolynomial bound for low-order moments, though this easy carrier not a general hardness proof.

Fixed actual t=2 cross-cycle correction control, no tuning. Owner IDs (a1,b1,c1,a2,b2,c2), separator B={a2}, children first triangle and pair {b2,c2}. Enumerate ALL 5*5*4*5*5*4=10000 selected actual option ID profiles (terminal labels distinct actual p/q, paid phase IDs distinct). Unit option weights, each ordinary selected physical XOR=1. For each profile compute true internal directed cycle parity/count in each child and full region. Child unnormalized tilt numerator (sum over uniform actual options' multiplicity) first112, second21. Proposal unnormalized total =5*112*21=11760. Full true tilt numerator12985. For every profile, proposal weight times 2^c_cross 1[all cross even] equals full compatible weight exactly (including zero profiles). All actual parity checks done. Total scaled accepted weight (acceptance coin times2) 12985, so exact acceptance probability 12985/23520 >1/5. Escape-paid proposal weight4704=2/5*11760. Full incompatible selected policy count396, proposal-compatible selected count9800; true partition including 2 free actual nonowner root bits =12985*4=51940. Standalone control companion enumerates both child counts and every actual full policy, checks pointwise correction ratio. No hidden original signability, no retune. This is semantic truth/witness law; no raw auxiliary partition count.

## 7. Scope

This is an exact hierarchy factorization for local selected owner policies with true phase counts, and a genuinely bounded-time polynomial sampler under verified cumulative acceptance/leaf precision conditions, not exponential rejection over all separators. It bypasses globally tiny p0 and full non-Pólya support on the strict chain. A favorable true law lower-tail needs independent proof/acquisition for intended physical gap target. Supplied/verified hierarchy and escape condition not generic existence claims. No NP inclusion. Independent audit requested.
