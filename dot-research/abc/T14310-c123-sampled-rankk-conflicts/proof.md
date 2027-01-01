# 287. Rank-k sampled elementary conflict index and a deletion-tolerant sampling lemma

This extends 286 to true exact-or-approximate top-k sets, with query-time retrieval along the deletion-basis trees of 284. The main additional counting result is an elementary finite-population exchange bound on the expected conflict incidences of all DISTINCT bounded-deletion LP-type optimizer solutions. A separate sample-splitting argument controls the maximum list size uniformly over all nodes, sites, and future queries. Neither assumes a canonical LP-type basis.

Let P be N distinct points in fixed dimension d>=2, Q a uniform m-element subset, 1<=k<=m<=N, and eta∈(0,1). Put b=k-1, delta=1-eta, and A=O_d(delta^(-(d-1)/2)) for the fixed angular palettes of 282. Write

    H_k = sum_{j=0}^{k-1} d^j,
    W_k = sum_{j=1}^k j d^j.

The dictionary uses a deletion tree of at most H_k nodes per sampled direction and site, but its static conflict lists share one entry for each distinct affine optimizer. It stores only UNSAMPLED label conflicts (P without Q). Expected total conflict-label incidences are at most A W_k(N-m); the additional tree metadata is O_d(m A H_k). For fixed d,k,eta this is near-linear expected labelled storage, and the bound tracks the explicit exponential dependence on k. Query visits one path of each tree and reads conflicts from at most d selected elementary regions, not from all tree nodes.

This result uses elementary physically empty tangent balls or recession halfspaces for each retained substock, not true Delaunay vertex replacements. Consequently no robust affine-spanning assumption on a random substock is required. It is not a fixed-dimensional asymptotic ANN speed record, high-dimensional performance guarantee, or production benchmark.

## 1. Abstract deletion family and node capture

Fix p∈P and a particular one of the angular optimization programs of 282. Its optional constraints form H=P without {p}, with M=N-1. The unique eventual optimizer a(R;T)=a_0+T a_1 and abstract value are defined for every subset R⊂H; basis size is at most d. Here T is the formal box parameter, not a label set. For brevity call optimizer solutions distinct when their affine vector polynomials differ. Each optimizer a has a complete eventual violation set V(a) defined against all of H; equality of affine optimizers implies identical violation sets. Finite ball interior conflicts equal V(a), and recession halfspace interior conflicts are a subset, as in 286.

For a given group of constraints R and any nonnegative deletion budget b, let

    Opt_b(R) = {a(R without D): D⊂R, |D|<=b}

be the distinct optimizer family. Build the ordinary basis-deletion tree of 284 on R to depth b: at any node E of deleted constraints store a(R without E), one arbitrary basis B_E of that group and children E union {h} for all h∈B_E when depth permits. Its size is at most sum_{j=0}^b d^j=H_k.

For any D⊂R, |D|<=b, traverse from E=empty along an arbitrary child in B_E∩D, whenever this intersection is nonempty. All visited E remain subsets of D, and by depth |D| the intersection is empty. At the stopping node

    B_E ⊂ R without D ⊂ R without E,

so monotonicity certifies identical symbolic value, and uniqueness gives the exact same affine optimizer as that obtained by deleting ALL of D. This is the same capture lemma as 284, and it implies |Opt_b(R)|<=H_k for ANY choice of stored bases, even with degeneracy and repeated optimizers. We will use it on smaller subsamples as well as on R. It does not claim that all D appear in the tree.

## 2. Deletion-tolerant finite-population exchange bound

For a uniform r-subset R of H, r=m-1, define the unsampled distinct-solution violation incidence count

    I_b(R) = sum_{a∈Opt_b(R)} |V(a) without R|.

A repeated affine optimizer is counted only once in this sum. A label appearing in several distinct optimizer lists is counted once PER such optimizer. We claim the exact finite-population expectation bound

    E I_b(R) <= W_k (M-r)/(r+1).                                  (1)

For r=M both sides vanish. For r<M count triples (R,a,q), where a is in Opt_b(R) and q∈V(a) without R. Fix a witnessing D⊂R of size <=b for this optimizer (any one suffices). Put S=R union {q}; thus |S|=r+1. On S construct ONE arbitrary basis-deletion tree with larger budget b+1=k. Its capture lemma applied to D union {q} gives a node E⊂D union {q} with optimizer a(S without E)=a(R without D)=a. Since q truly violates this optimizer and q∈S, it cannot remain a feasible optional constraint at that node. Necessarily q∈E. This statement holds for symbolic positive objective values including recession slopes; no claim that an arbitrary violation lies in a unique basis is needed.

For a FIXED S, every counted triple now corresponds to some pair (a,q) with R=S without {q}, hence to a pair (node E,q∈E) of this fixed depth-k tree. Choose one matching node for each such pair. The map is injective: at the chosen node the optimizer is uniquely determined, and together with q it determines the optimizer pair and R. The number of available pairs is at most

    sum_{nodes E} |E| <= sum_{j=1}^k j d^j = W_k.

No canonical basis across samples is required, and no union over all deletion subsets of size k is hidden here. Counting (r+1)-subsets S and dividing by the number of r-subsets R gives (1). For k=1 this reduces exactly to W_1=d, the ordinary sampling exchange bound of 286.

This argument also gives a bound for any subcollection of physical conflict lists attached to the distinct optimizers, because their true unsampled interior conflicts are included in the counted violator sets.

## 3. Uniform exponential tail for the maximum node list

For any r-subset R set

    Z'_b(R)=max_{a∈Opt_b(R)} |V(a) without R|.

This is the maximum UNSAMPLED violation count, bounding every actually stored conflict list. Suppose r>=4(d+b). We prove

    Pr(Z'_b(R)>=h) <= 4^(d+b) H_k exp(-r h/(2M))                 (2)

for each integer h>=0 with a uniform R. This is not inferred from the expectation bound (1).

If the large-conflict event happens, choose one optimizer a with at least h unsampled violations, a witnessing deletion set D⊂R with |D|<=b, and one basis B of R without D with |B|<=d, all as deterministic functions of the FULL sample R (or condition on a chosen solver outcome). Randomly split R afterward into R_1 of size floor(r/2) and R_2 of size ceil(r/2). Conditional on R, D and B, the event D union B⊂R_1 has probability at least 4^{-(d+b)}, by the same product count as 286. On that event R_1 without D contains B and is contained in R without D, hence has the same exact symbolic optimizer a. In particular a is in Opt_b(R_1). Moreover R_2 contains no deleted labels of D, so all its constraints are in R without D and satisfy a. Thus R_2 avoids the entire V(a). Every one of the at least h original violations outside R also lies outside R_1, since R_1⊂R. The successful split therefore implies some optimizer in Opt_b(R_1) with at least h available (outside R_1) violations, all avoided by R_2.

Conditional on R_1, the set R_2 is uniform of size ceil(r/2) from the remaining M-floor(r/2) labels. The possibly noncanonical deletion tree of R_1 captures all at most H_k distinct optimizers in Opt_b(R_1), regardless of the basis choices used on the original R. Given an optimizer with at least h available violations outside R_1, R_2's avoidance probability is at most exp(-r h/(2M)), exactly by the 286 hypergeometric bound. Union bounding this at-most-H_k optimizer family and applying the conditional split probability proves (2).

We explicitly use the UNSAMPLED violation maximum. If one instead defines the all-label maximum Z_b(R)=max_{a∈Opt_b(R)} |V(a)|, its value exceeds Z'_b(R) by at most b, since at most the deleted sample labels of a witnessing D can violate a. Its tail therefore has the same prefactor with exponent -r max(0,h-b)/(2M), not the unshifted (2). Counting deleted labels of R_1 as available in the conditional R_2 sample would be invalid. For r<4(d+b) the deterministic unsampled bound M-r suffices instead.

The proof depends only on bounded optimizer capture and conditional finite-population sampling. It does not rely on a stochastic relation between a selected site and a future query.

## 4. Physical sample dictionary, deduplication, storage and uniform bound

For each p∈Q use the optional set R=Q without {p} and build its depth-b tree in each of the A directions. Node D holds the symbolic optimizer a_D(T)=a_0+T a_1 of the actual sample substock Q without D. Store its elementary finite region B(p+a_0,||a_0||) if slope is zero, or the genuine through-site open recession halfspace a_1·(z-p)>0 otherwise. Each is empty of Q without D, and its interior labels in Q can only be in D. For ORIGINAL unsampled points P without Q store all its strictly interior labels. These elementary conflict lists are controlled by V(a_D) without R as in 286; finite gives equality and recession gives inclusion.

Within each direction deduplicate identical affine optimizer polynomials, storing one region/list and letting every matching node point to that shared record. A tree still needs its own basis and child metadata per node: optimizer equality by itself does not imply its chosen basis is valid for another subproblem, so we do not erase the tree nodes' certificates. Exact equality of the two fixed-dimensional coefficient vectors suffices for the list sharing; one may also share identical physical regions further, but that is not needed. This yields exactly the distinct-solution incidence convention of (1). Superseding the naive repeated-node list sum is important for the expectation bound.

Conditional on p∈Q, R is uniform of size r=m-1 in H, so (1) applies. Summing over p, each present with probability m/N, and all A directions, gives

    E total stored unsampled conflict-label incidences
       <= A W_k (N-m).                                         (5)

This excludes repeated references to the same shared list, counts all repeated labels in truly distinct lists, and includes no assumption that a query-selected p is a uniform sample member. Keep the original vector stock once, O_d(m A H_k) tree/region metadata, and optional explicit masks if desired (the tree paths themselves encode node deletions). Query actual labels are stored once in P. For fixed d,k,eta (5) and the metadata size are near-linear expectations.

For beta∈(0,1), r>=4(d+b), define

    h_beta=ceil((2(N-1)/(m-1)) ln(4^(d+b) H_k m A/beta)).

Using (2), conditional p membership and union bounding all sampled sites/directions, with probability at least 1-beta over the ONE sample we have EVERY stored unsampled elementary conflict list size at most h_beta (also at most N-m). This is already uniform over every node in each direction's tree, not a union bound that forgets adaptive node retrieval. It applies to all future queries, including adversarial/adaptive ones depending on the realized index. It is a separate high-probability work bound, not an assertion that the total realized storage equals the expectation (5).

For construction, each node uses the expected O_d(m+1) symbolic optimizer computation of 282 and an explicit scan of P without Q to record true interior conflicts (or share an already recorded identical optimizer). Fixed-size rational/algebraic representation and equality are exact. A straightforward overall expected arithmetic build is O_d(A m N H_k) plus node bookkeeping/label writing; for fixed k and d, deduplication by coefficient comparison/sorting is subsumed. If k grows, H_k and mask/sort costs should be understood explicitly. This is a naive range-membership scanning build, not a speed claim for geometric range reporting.

## 5. Query: sound top-k radius guarantee or an exact top-k set

For query x, first obtain an exact top-k set T_Q of the sample Q (by m exact distance evaluations and selection, for instance). Choose its farthest p (any permitted cutoff tie), write

    S=T_Q without {p},     D_Q=||x-p||=d_k(x,Q).

For k=1 and D_Q=0 the exact answer is immediate; for distinct labels and k>1 the kth distance is nonzero. Since p is exact nearest in Q without S, and |S|=b=k-1, retrieve for each angular sample the matched node D⊂S by the basis traversal of section 1. Its elementary optimizer agrees IDENTICALLY with the program after deleting S, so the ordinary full-space elementary coverage theorem 282 applied to Q without S proves that this O_d(A)-region list covers the whole open ball

    B(x,eta D_Q).

No pointedness/robust spanning is needed here: as explained in 286, the elementary part of 282 uses only zero strictly interior to the relative cell and symbolic box envelope arguments, and can use recession directions in lineality. We do not perform the true Delaunay vertex/facet replacement that would require stronger rank assumptions. The selected node's stronger emptiness (Q without D) implies emptiness of Q without S, while its stored region covers exactly the elementary optimizer needed after S deletion.

Retrieve list pointers by walking at most k-1 steps per direction, testing its at-most-d basis labels against S. This costs O_d(A k log(2+k)) deterministic index comparisons with sorted S, or expected O_d(A k) using membership hashing. Apply the 283 exact fixed-radius projection/subcover primitive to the retrieved O_d(A) common-site elementary regions, costing expected O_d(A+1) metadata geometry operations and yielding at most d of them whose UNION covers the entire open target. This is deterministic existence/correctness independent of the sample tail, and avoids scanning every retrieved list. Their stored unsampled lists are exactly those of the nodes selected.

Compute exact distances of their conflict labels, with duplicates optionally removed, and include the already-computed k labels of T_Q. Every point of P lying strictly inside B(x,eta D_Q) is among these candidates:

- Unsampled points inside the target lie in the selected region union, so in at least one scanned unsampled conflict list.
- Sample labels inside the target have distance strictly less than D_Q since eta<1. All such sample labels are necessarily in the sample's true top-k T_Q, including arbitrary cutoff ties.

Let T be the k closest distinct labels in this candidate bank and D=max_{q∈T}||x-q||. This bank includes T_Q, so D<=D_Q. There are two certified outcomes.

1. If D<=eta D_Q, then T is a TRUE top-k set of P, up to equal-distance cutoff ties. Any unlisted label strictly closer than D would be strictly within the open target and would already be a candidate, contradiction. Every scanned label not selected has distance at least D by construction. If D equals the shrink threshold, some unlisted labels at distance exactly D can be missed; this does not invalidate top-k membership up to ties. If D is strictly below the threshold, all labels at its distance are themselves candidates, so if desired the entire cutoff tie class is present before picking a tie-break (sample labels strictly below D_Q are all included). We do not promise an external total tie-break when equality with the shrink boundary leaves unlisted equal-distance labels.
2. If D>eta D_Q, there cannot be k original labels strictly closer than eta D_Q, because they would all be in the candidate bank. Thus true kth distance D_k^*>=eta D_Q. We have D<=D_Q<=D_k^*/eta, giving a sound 1/eta kth-radius approximation. All unselected labels are at least eta D_Q distant: unlisted ones lie outside the open target, and scanned-but-unselected ones have distance at least D. Exact membership or individual earlier rank accuracy is not asserted in this branch. The returned set could still be exactly correct; the branch only certifies the weaker claim.

This is an exact-or-approximate deterministic correctness rule for every sample and accurately built index; the storage/work analysis is the only randomized part. It generalizes the 286 one-neighbor test and uses exact nearest information only on the SAMPLE Q, not the full stock. Approximate top-k generation on Q without that guarantee is not substituted without additional certification.

## 6. Uniform query vector-read counts and baseline

On the good uniform list-tail event, scanning at most d region lists costs at most d min(N-m,h_beta) extra original-label distance evaluations. With a brute sample scan the total is at most

    m + d min(N-m,h_beta)

exact vector-distance evaluations, plus ordinary top-k selection and the metadata operations described above. In particular the vector-read count does not incur the exponential-in-k H_k multiplicative factor or the angular A multiplicative factor; those affect construction, storage, list-selection metadata and logarithmic tail terms. No physical page I/O or cache-hit statement follows directly from a vector-label count. With fixed d,k,eta and inverse-polynomial beta, m of order sqrt(N ln(2+N)) gives the same order of uniform exact-distance evaluations. If k is large, m must be at least k and the construction H_k factor can make this tradeoff unattractive even though a query walks only one deletion path per angular direction.

The same classical baselines as 286 apply; in particular Arya et al. (JACM 1998, https://doi.org/10.1145/293347.293348) already provide logarithmic fixed-dimensional ANN with linear space and extensions to approximate k-nearest queries. There are also specialized robust kth-radius approximate search structures, e.g. Har-Peled and Kumar, *Down the Rabbit Hole: Robust Proximity Search and Density Estimation in Sublinear Space*, SIAM J. Comput. (2014), https://doi.org/10.1137/130916448. We do not claim better asymptotic ANN complexity than those methods or a new optimal kNN data structure. The mathematical contributions here are the bounded-deletion distinct-solution sampling exchange lemma, its carefully conditioned maximum-list tail, and their coupling to a physically strict elementary conflict-list index with an exact-or-approximate candidate outcome.

Native controls exhaust small symbolic deletion families of actual point samples, check the fixed-S exchange injection into depth-k nodes, compare complete direct deletion optimizers to tree outputs, verify the exact unsampled split implication, and replay static axis-region rank-k searches with true conflict membership and tie-aware outcomes. The global angular cover is the earlier analytic theorem, not inferred from these finite controls.
