# Actual owner-policy cycle gas: determinant acyclic mass and signability-free randomized true-law sampler

2026-12-27. A new positive randomized route beyond exact Pólya partition, SCC marker hierarchy and hereditary planar permanent minors. Take independent actual outgoing-option choices, and recognize the true compatible policy law as an explicit tilt by 2^(number of actual directed cycles) times the indicator that all physical XOR cycle labels are even. The probability of NO ordinary directed cycle in the independent policy is exactly det(I-Q) for its actual substochastic transition matrix. Its negative logarithm controls total cycle activity and hence the high-cycle tail under the true tilted law. If this determinant is at least inverse-polynomial, a truncated exact rejection sampler uses only polynomially many independent choices/actual cycle checks and approximates the TRUE compatible truth/witness law to any inverse-polynomial total variation accuracy, without any signability, SCC size, small hierarchy, or maximum path-depth condition. A fixed-gap true deep low-defect tail of inverse-polynomial mass then yields one-sided randomized polynomial near-word acquisition. Genuine law tail remains a separate condition, not automatic source satisfiability. Strict non-Pólya zero-paid subdivided triangle controls verified by exhaustive actual option counts and independent Bareiss determinant.

Dependencies/credit: earlier C3 exact actual NAE owner functional policy/phase law and true physical optimization charts. This sampler does NOT require their determinant signability hypothesis: the determinant below is the ordinary acyclic probability of an independent outgoing-choice graph (cycle inclusion-exclusion), not the signed true-law partition. Standard cycle gas/trace-log identities proved below. No generic NP inclusion.

## 1. The actual independent baseline and true tilted law

Use an actual validated NAE owner chart: one distinct actual Boolean owner ID for each included real NAE factor, each actual witness option i->j imposes x_i XOR x_j=c_e, with nonnegative rational weight w_e. Ordinary option successor is another actual owner; terminal option refers to an actual nonowner root or prescribed constant. Paid option prescribes one owner phase, with its actual nonnegative weight; symmetric paid may be split into two fixed-bit tokens of equal weight, true law unchanged. Actual option IDs distinct, including parallel arcs and phase-specific choices. Free nonowner root bits are independent fair only after selected policy conditioned. Any original fixed provider/nonowner bits prescribed. Prior private/alias backfill maps actual exposed root word to checked physical rows. No additional independent owner-pin restrictions except represented options (if present that changes phase count; not assumed here).

For every actual owner i let T_i be sum of its allowed actual option weights, require T_i>0. Define independent baseline policy P by choosing each actual option with probability w_e/T_i, independently across owners. Let p(pi) denote resulting true product probability on complete selected actual policies. No use of this independence as a replacement for compatible policy law.

In a complete actual policy pi, ordinary selected graph has outdegree<=1; every component ends at a terminal/paid bit or contains one directed simple cycle. Let c(pi) be its number of ordinary directed cycles (actual endpoints, self-loop if any). Every cycle has one actual XOR label parity; pi compatible iff all cycles even. If compatible, for ANY assigned actual nonowner bits, every internal tree is determined relative to terminal/cycle anchor and each even directed cycle gives exactly two choices. Its total compatible truth count is therefore 2^(c(pi)+f), where f is number of actual free nonowner roots. Incompatible odd-cycle policy has count0. All compatible words under the same selected policy have equal product weight. Consequently the TRUE policy marginal q is

    q(pi) = p(pi) * 2^c(pi) * 1[all physical XOR cycles even] / Z_tilt,
    Z_tilt = E_p[2^c 1[all even]].

Then independently choose its actual free cycle and nonowner phase bits uniformly; reconstruct all owners along actual paths. This is exactly the true joint truth/policy law of the earlier work, because multiplying by the original constants product_i T_i and 2^f restores its original unnormalized partition. In particular actual paid tokens do not automatically count as false source factors; evaluate actual objective rows after reconstruction. This formula remains valid whether or not ordinary graph cycle-negative signable. It needs no determinant for Z_tilt, which may be hard. The objective below is to sample q approximately with a certified bound and actual physical verification.

## 2. Exact acyclic independent policy probability from an ordinary determinant

Construct actual nonnegative substochastic owner transition matrix Q:

    Q_ij = sum_(ordinary options i -> j) w_e/T_i.

All nonordinary choices do not produce an ordinary owner arc (kill the owner walk). Parallel actual ordinary endpoint choices aggregate, because a directed cycle event here asks for endpoints only; actual XOR parity checked later on actual selected option IDs. Q_ij>=0, row sums<=1. Self-loop permitted if actual simplified chart, treated as length1 cycle.

For each directed simple cycle C in actual endpoint support, let p_C=product_(i->j on C) Q_ij. It is exactly the independent policy probability that all its specified ordinary endpoint arcs are chosen. Distinct cycles sharing a vertex have mutually exclusive endpoint requirements: if two selected directed cycles in graph of outdegree<=1 share a vertex they must be identical, so cannot both occur as distinct cycles. Vertex-disjoint cycle events use disjoint owners and hence mutually independent under p. Thus inclusion-exclusion over finitely many simple cycles proves

    p0 = Pr_p[c(pi)=0]
       = sum_(collections S of vertex-disjoint directed cycles)
                  (-1)^|S| product_(C in S) p_C
       = det(I-Q).                                                (1)

The last equality is ordinary determinant permutation expansion: choose identity at all unused vertices, and -Q along each disjoint directed cycle. A length l cycle contributes permutation sign (-1)^(l-1) times (-1)^l from factors = -1, including length1 from expansion of diagonal 1-Q_ii. Hence precisely the signed disjoint-cycle formula. No Pólya cycle-negative signing needed. p0 is an actual probability in [0,1], computed as exact rational determinant (not a pseudomoment).

Assume p0>0. Since Q nonnegative substochastic, spectral radius<=1. If equal1, Perron root1 would imply det(I-Q)=0. Therefore spectral radius<1. The trace-log identity is

    L := -log p0 = sum_(l>=1) tr(Q^l)/l >= 0.                     (2)

For instance differentiate -log det(I-tQ) on t in [0,1], where it is real positive (same acyclic determinant formula for transition tQ, at t<=1 positive by spectral radius or actual kill probability monotonicity). Jacobi's derivative gives tr(Q (I-tQ)^(-1)); Neumann expansion and termwise integration yield (2). Spectral radius<1 ensures convergence; nonnegative trace terms also allow monotone summation. Every actual simple directed cycle length l contributes its weight p_C to l rooted closed walks in tr(Q^l). All other terms nonnegative, so total simple-cycle activity

    Lambda := sum_C p_C <= L = -log p0.                            (3)

This is the key MECHANICALLY measurable condition: evaluate p0 exactly and compare with a rational inverse-polynomial threshold. No need to enumerate cycles or estimate spectral trace series to use the sampler.

Example structural bound: if actual ordinary directed support girth g (no directed simple cycle shorter than g) and all row sums <=rho<1, there are no nonempty closed walks shorter than g (any closed walk contains a simple directed cycle), and tr(Q^l)<=n rho^l where n actual owner count. Thus

    L <= n sum_(l>=g) rho^l/l <= n rho^g/[g(1-rho)].             (4)

In particular a sufficient regime is logarithmic directed girth with constant rho sufficiently below1 so RHS O(log N) (N chart/physical input size). High girth ALONE, especially small coefficient relative to rho, does not guarantee. Exact p0 test more general and can accept rows with survival1. If no ordinary directed cycle, p0=1 exactly, L=0, true law identical baseline (all policies acyclic).

## 3. Full cycle-count exponential moment and true tilted high-cycle tail

Let c=c(pi). For a real t>=1, pointwise

    t^c = product_(actual simple cycles C) [1+(t-1) 1[C selected]].

Expand and take independent-policy expectation. Intersecting distinct cycles impossible, vertex-disjoint events independent. Therefore

    E_p[t^c]
      = sum_(vertex-disjoint cycle collections S) product_(C in S) (t-1)p_C
      <= product_(all C) [1+(t-1)p_C]
      <= exp((t-1)Lambda).                                     (5)

All terms nonnegative; finite product may be huge but inequality exact. Combining (3), E_p[t^c]<=exp((t-1)L). Meanwhile

    Z_tilt = E_p[2^c 1[all even]] >= Pr_p[c=0]=p0,

since every acyclic policy compatible, phase count1 (apart from constant free nonowner count).

For integer cap K>=0,

    Pr_q[c>K]
       = E_p[2^c 1[all even] 1[c>K]] / Z_tilt
       <= 2^(-K) E_p[4^c]/p0
       <= 2^(-K) exp(3Lambda)/p0
       <= 2^(-K) p0^(-4).                                     (6)

First inequality uses 2^c=(1/2)^c 4^c<=2^-K 4^c on c>K, ignoring parity can only enlarge. Last from Lambda<=-log p0. No independence of true selected options or physical label parities asserted. In particular this controls discarded mass under the TRUE tilted law despite exponential phase multiplier on rare policies.

## 4. Truncated rejection sampler, variation bound and finite-time complexity

Given rational target approximation delta in (0,1), compute p0 by (1). If zero, no conclusion. Choose integer K such that

    2^K >= p0^(-4)/delta.

Exact rational comparison by repeated doubling suffices; can use min with number of actual owners (then c>K impossible) to reduce work. For inverse-polynomial p0 and delta, K=O(log N). Define target truncated policy law q_K=q conditioned on c<=K (all compatible as q already). By (6) its total variation from q is exactly discarded mass Pr_q[c>K]<=delta. If cap all owners that mass0. The conditioning event always positive since acyclic mass p0>0.

One actual sampler trial:

1. Independently sample each owner's ACTUAL option ID according to rational w/T_i, obtaining pi.
2. Traverse actual functional graph, count its directed cycles and actual XOR parity on each. Reject if any odd cycle, or c(pi)>K.
3. Otherwise accept with probability 2^(c(pi)-K) (K-c independent fair bits all prescribed; exact dyadic coin).
4. On acceptance choose actual independent free nonowner and even-cycle phases uniformly; backsolve on real paths, produce actual root word, and verify original physical row objective after actual private/alias backfill.

For every acceptable policy its trial accepted probability is precisely p(pi) 2^(c-K). Hence conditional on acceptance distribution is EXACT q_K. Phase law exact likewise. The true acceptance probability equals 2^-K E_p[2^c 1[all even,c<=K]] >=2^-K p0. No Z_tilt evaluation needed. Running time per trial polynomial in actual chart size and weight input length, all paths/cycles exact. To obtain a sample with probability at least 1-eta, run at most

    ceil(2^K/p0) * ceil(log2(1/eta))

independent trials (or any safely larger integer). Since failure <=exp(-p0 2^-K * trials)<=eta. The conditional output on any successful trial remains exact q_K by identical independent trials. If none accepted, report UNKNOWN/no sample, never declare invalid success. Nonowner/free-cycle reconstruction is a true word, including original fixed bits. The marginal truth-word total variation from original q law <=delta by data processing, and the full compatible joint policy/word law also has discarded mass delta (same exact conditional phase assignment law). If time cap failure considered as extra output symbol, overall deviation at most delta+eta.

Exact rational baseline sampling can be done with random bits: clear per-owner denominators to positive integer weights, sample uniformly in [0,total-1] by bit rejection from next power of2, choose actual weighted interval. Each rejection success >=1/2; to guarantee polynomial worst-case runtime cap at O(log(number of sampling calls/allowed failure)) attempts and count cap failure as UNKNOWN/trial failure. Conditioned on this sampling success each option distribution exactly its rational probabilities; uniform candidate rejection probability depends only on denominator, not the accepted option. All error probabilities can be budgeted below eta with polynomial bit lengths/time. Alternatively standard exact rational random sampling with polynomial expected time and global cap, same result. No arbitrary precision assumption.

If p0>=N^-C for fixed C, delta>=N^-c for fixed c (or choose delta an inverse-polynomial precision), then 2^K polynomial and 2^K/p0 polynomial. Need only compute p0 determinant once, actual option samples and functional traversal; NO full graph Pólya signability, small SCC/modulator/hierarchy, planar support, or bounded successor path length. Weight option menus may be polynomial. This is a certified randomized sampler for an actual correlated law with actual phase constraints under the stated measured determinant condition.

If p0 exponentially small or zero, this cap/rejection bound may be exponential or unusable; that is a limitation of this sampler, not a proof underlying law hard or original NO.

## 5. One-sided randomized near-word acquisition from a true low-defect tail

Let physical verified objective D count actual original false rows under reconstructed chart word (all protected/additional rows handled correctly). Suppose there is a supplied/proved true tail

    Pr_q[word has D<=r] >= q_good >= N^-c

for desired physical threshold r, with fixed c. Choose delta<=q_good/2 and inverse-polynomial. Then q_K gives success probability at least q_good-delta>=q_good/2. Repeated polynomially many independently accepted q_K draws and actual original row checks find a word D<=r with probability >=2/3 (budget sampler timeout/sampling failures within e.g. 1/12 of total). Actual direct checking ensures NEVER accept a false positive on physical NO. This is RP-type polynomial-time acquisition/decision for a promise class IF every YES chart meets measured determinant plus true tail conditions and all chart transformations verified; not merely a conditional expectation algorithm.

The result applies equally to a desired deep threshold r-Delta, or any actual event evaluated after reconstructing a chart word. Contrast prior determinant signed moment DP: those can yield deterministic QP under conditional tail and phase exploration structure, but here no signability or depth assumption, true distribution sampled by independent cycle-gas correction. Conversely this says nothing about true tail size: source YES can still yield exponentially small mass under any chosen law, and increasing paid weights to improve acyclic probability can reduce useful exact/near defect mass. To infer NP⊆BPP/RP a full promise-preserving acquisition of such law and inverse-poly tail on all YES images remains missing. This note does not claim it.

## 6. Strict actual non-Pólya zero-paid subdivision control

Use actual base directed bidirected triangle on roots 0,1,2. Replace each of its six directed arcs by a private directed path of length L>=2 (L-1 distinct internal actual owner roots on each). At each base owner, include actual positive NAE3 on itself and the first subdivision roots of its two outgoing directed paths. At each subdivision owner, include actual positive NAE3 on itself, its ordinary next path root, and its unique new free nonowner terminal root. Each NAE factor has two actual proper complementary OR3 rows (all literal signs positive in one, all negative in other). Every factor proper and distinct: ordinary subdivided arcs have no reverse direct duplicates, and unique terminal scopes separate subdivision owners. Unit weights for its two actual opposite witness choices, zero paid. Thus every owner has exactly two baseline equiprobable actual options. Base owners both ordinary, subdivision owners one ordinary and one terminal. Full ordinary graph strongly connected with 3+6(L-1) owner roots and 6(L-1) free terminal roots. A valid zero-paid chart word satisfies every included real NAE factor.

Non-Pólya: any alleged cycle-negative signing of all ordinary directed cycles in subdivided graph would assign each original base arc the product of signs along its private path. Every original directed simple cycle expands to an actual directed simple cycle, so induced base signs would be cycle-negative. But multiplying the three directed 2-cycle sign requirements in base bidirected triangle gives -1 over its six arcs, while multiplying its two oriented 3-cycle requirements gives +1 over same arcs. Contradiction. Thus signable determinant partition theorem cannot apply to this ordinary support. Its planar hereditary all-minor support also cannot be planar with a cycle-negative signing (we do not need this latter implication). The cycle-gas sampler does not use such signing.

An actual selected ordinary cycle must follow whole subdivided paths between base owners, and project to a simple base directed cycle. There are three length2 base cycles and two length3 base cycles. Each original base arc's full ordinary path probability under independent policy is 2^-L. Any two cycles share base vertex, so no two present simultaneously. Hence

    p0 = 1 - 3*2^(-2L) - 2*2^(-3L).

All actual witness XOR labels 1 (opposite positive literal). The expanded 2-cycle length2L always physically even. Expanded 3-cycle length3L physically even iff L even. Thus number cycles at most1, and true tilt normalizer exactly

    Z_tilt = p0 + 2*3*2^(-2L) + 2*2*2^(-3L) * 1[L even].

No guessing of label correlations. With K=1, rejection sampler exact full true law, acceptance Z_tilt/2.

Fixed L=2,3 exhaustive actual independent option enumeration and independent exact Bareiss acyclic determinant replay (standalone companion):

    L   owners/free terms   baseline policies  c=0     c=1 even/odd   tilt numerator
    2   9/6                 512                400     112/0          624
    3   15/12               32768              31104   1536/128       34176

Since all baseline weights equal, each policy probability 2^-owners. Exact det numerator of 2I-A_ordinary matches c=0 count 400 and 31104 respectively. Thus p0=25/32 and 243/256; true Z_tilt=39/32 and 267/256; exact acceptance K1=39/64 and 267/512. Original truth/witness partition includes actual free terminals: true Z=39,936 and 139,984,896 respectively (tilt numerator times 2^f). All actual cycle counts/parities directly checked across all selected actual option IDs in these fixed controls; no retuning. This is semantic chart law, not arbitrary physical raw auxiliary multiplicity partition. Earlier exact-five alias completion can be applied to these proper OR3 cores if physical carrier desired, but no new claim raw source girth or new physical-count experiment.

Broader structural observation (not a tail guarantee): any actual finite directed owner graph of bounded ordinary outdegree Delta>=2 can have all its original arcs subdivided with fresh one-ordinary-successor/one-free-terminal NAE owners, as in base example (higher arity base factor may be true NAE_k region with verified OR3 backfill). With unit choices at original base owners and each subdivision, an original arc path's independent ordinary survival at most 2^(-(L-1)). Each expanded simple cycle projects to simple original cycle. For n0 base owners,

    Lambda <= n0 sum_(l>=1) (Delta * 2^(-(L-1)))^l/l.

Choose L=O(log n0) with Delta*2^(-(L-1))<=1/(4 n0), then Lambda<= n0*a/(1-a)<=1/3 for n0>=1. Thus p0>=1-Lambda>=2/3 by cycle union bound, measured sampler favorable even if original base non-Pólya. This is a structure-preserving subdivision of ordinary policy graph, NOT a gap-preserving transformation of arbitrary hard source SAT or its objective; inserting terminals can change the represented relation, so no NP bridge claimed. It demonstrates actual non-Pólya chart topology with cheap acyclic probability. A deterministic independent-policy repair variant may be developed separately, not assumed here.

## 7. Limits

The key exact identity is ordinary acyclic probability determinant, which controls true compatible tilted cycle-count tail despite lacking a signed partition counter. Polynomial randomized true-law sampling and actual near-word acquisition follow respectively from inverse-polynomial p0 and useful inverse-poly true-law tail. The exact actual option and phase counts, no-cycle test and cap tail all proved. No general bound on p0 or useful law tail for arbitrary source/hard image, no generic NP inclusion. Independent audit requested.
