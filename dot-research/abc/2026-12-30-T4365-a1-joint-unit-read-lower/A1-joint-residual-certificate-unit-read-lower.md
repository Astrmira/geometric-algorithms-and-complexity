# A1 practical ANN: unbounded online-vs-joint-certificate price with unit reads, fixed dimension, and complete residual metadata

## 1. Exact model and result

Use the absolute-coordinate quantization model: every station has a known nearest-grid code c_p, known exact squared norm ||p||², known residual infinity norm ||p−c_p||_∞, and even the COMPLETE exact matrix of residual infinity distances ||(p−c_p)−(v−c_v)||_∞. Some station vectors are already in the exact cache. Each unknown station vector can be read exactly at unit cost; there are no intermediate precision levels in this instance. The query q is given. A read reveals the actual entire vector (stronger than only the score). An online policy can read any station, including auxiliary stations outside the current search neighborhood, using any sound inference from all metadata, and keeps the read vectors forever. Its task is to return the exact semantic results of a specified batch of greedy searches. The offline joint certificate cost is the minimum number of unknown vector reads that would certify those actual results from the same metadata; the identity of its optimal successful reads may depend on the actual hidden vectors. All other computation is free in this oracle comparison.

The previous two-competitive independent-interval comparator/semantic certificate algorithms do not imply competitiveness against this stronger joint optimum. Here is a sharp-order impossibility, physical in FIXED six-dimensional rational Euclidean geometry, not merely an abstract difference-constraint matrix.

For every m≥1 there is a fixed graph, query, cache, and metadata table, and m possible distinct physical stocks ("special worlds") with this table, such that:
- every special world has offline joint certificate cost exactly ONE;
- every deterministic exact online policy has cost at least m on some special world;
- for a uniform special world, every zero-error randomized policy has expected cost at least (m+1)/2;
- more generally, any randomized policy with probability of incorrect batch result at most δ on every stock of the indistinguishable bank has uniform-special expected cost at least (1−2δ)(m+1)/2, for δ<1/2.

All unknown reads cost one; all station vectors are genuinely quantized and pairwise distinct. No graph navigation property beyond those fixed greedy runs is assumed. This is not a lower bound on arbitrary ANN query complexity, latency, the separate independent-box oracle, or access to intermediate cheap coordinate reads. It is a lower bound on selecting the reads for joint exact semantic certificates even if the complete residual metric table is provided for free.

## 2. Physical common-metadata bank

Take ε>0 rational, D=4mε, K=2D, grid step G=8D. Use coordinates 1,…,6, q=(Q,0,0,0,0,0), Q>0. Let h_i=2iε and g_j=−2jε (1≤i,j≤m).

Each station is its code c (a multiple of G on coordinate 6 only) plus a residual r in the following table. Its code address a is specified as the multiplier of G on coordinate 6.

    name             address        residual
    endpoint A_j     j              (σ_j ε, K, −ε, g_j, 0, 0)
    known B_j       −j              (0, −K, ε, g_j, ε, 0)
    auxiliary X_i    m+i            ordinary: (−D+ε, K, −D−ε, h_i,0,0)
                                    special:  (−D−ε, K, −D+ε, h_i,0,0)
    known source S_j 3m+j           (0, −K, 0, 0, 0, 0)

Every B_j and S_j vector is already exact in the cache. Unknown A_j and X_i each cost one read. The bank comprises:
- all nonspecial worlds: every auxiliary ordinary, each endpoint sign σ_j∈{−1,+1} independently arbitrary;
- special world i: X_i is the unique special auxiliary, all other auxiliaries ordinary, and every endpoint sign σ_j=−1.

All physical stocks share identical metadata, graph, cache, and query. To check this, first every residual coordinate has magnitude at most K=2D<G/2=4D, strictly; hence the stated code is its actual unique nearest-grid code. All residual infinity norms are K, and point norms are invariant across worlds: a sign flip preserves the endpoint norm, and swapping the first and third coordinates preserves each auxiliary's norm. Codes are unique. For every j the paired endpoint and known competitor have equal squared norms:
    ||A_j||²=||B_j||²=(jG)² + K² + 2ε² + g_j².

All pairwise residual infinity distances are invariant (including the already known station rows). Explicitly:
- Distinct endpoints A_j,A_k: |g_j−g_k|≥2ε, which masks any difference in the signed first coordinates.
- Distinct auxiliaries X_i,X_l: |h_i−h_l|≥2ε, which masks the possible 2ε first/third-coordinate difference between ordinary/special.
- Endpoint A_j and auxiliary X_i: exactly D. The signature separation h_i−g_j≤4mε=D. In any nonspecial world, if σ_j=+1 the first-coordinate gap is D, and if σ_j=−1 the third-coordinate gap is D. In a special world the ordinary auxiliaries use the same latter equality; the special auxiliary has first-coordinate gap D. All remaining coordinate differences are≤D (D≥4ε).
- Any known B_j or S_j compared with any unknown A or X: exactly 2K, from coordinate 2, dominating all other differences. In particular no supposedly extra distance metadata between the known cache and the unknown stations leaks the special state.
- Both stations from among B/S: fixed, since both vectors fixed. Self distances zero.

This verifies the complete actual distance matrix, not merely upper bounds. The stock has no duplicate vectors because its code addresses are distinct. The dimension is always six; no growing signature dimension is required. The proof can take ε=1, D=4m, all coordinates integer and Q=1, so the strict actual score gap is 2. Alternatively the residual scale can be normalized and Q adjusted to keep a desired absolute gap. We make no scale-free relative margin claim.

## 3. Actual greedy searches and the joint optimum

The fixed directed graph has for each j precisely the two outgoing edges S_j→A_j and S_j→B_j; A_j, B_j and all X_i are sinks. Perform m greedy searches with the same query q, one starting at each S_j. (They can be processed in any order, batched or interleaved.) Both candidate scores are strictly smaller than the source score: the source code address 3m+j is larger than every paired endpoint address by at least 3m, and the squared address gap dominates the residual and query-sign differences. Explicitly for any j,
    ||q−S_j||²−max(||q−A_j||²,||q−B_j||²)
     ≥ [(3m+j)²−j²]G² − 2ε² − g_j² − 2Qε.
When Q=ε=1 this is positive; choose Q accordingly when rescaling. We use Qε≤D² (more than enough), which makes positivity immediate from G=8D, j,m≥1 and |g_j|≤D/2. Thus each search makes exactly one strict move, to the closer of A_j,B_j. Their exact score difference is
    ||q−A_j||²−||q−B_j||²=−2Q σ_j ε.
In particular all special-world greedy outputs are B_j, whereas each nonspecial sign vector produces its corresponding independently chosen A_j/B_j output.

In special world i, reading only X_i reveals r_{X_i,1}=−D−ε. The exact known residual distance D to EVERY endpoint yields
    r_{A_j,1} ≤ r_{X_i,1}+D = −ε <0.
Together with the equal paired norms and q orthogonal to the code axis, this rigorously certifies every B_j winner and hence the whole actual batch. The certificate need not assume the stock belongs to our bank; it follows from the actual observed metric bound and norms. Since no initial metadata distinguishes a nonspecial world with one flipped endpoint sign, zero reads cannot certify the batch. Therefore joint OPT=1 on every special world.

## 4. Deterministic lower bound

Run a deterministic online policy on the baseline nonspecial world with all endpoint signs negative. It must read every A_j before it can safely output the entire exact batch: if A_j is unread, the nonspecial world obtained by flipping only its sign gives identical metadata and all exact vectors read so far, but the j-th greedy winner differs. Auxiliary reads do not distinguish this flip.

In special world i, the complete observation transcript agrees with the baseline until (and unless) X_i itself is read: all endpoints are negative in both, and every other value agrees. A policy cannot terminate correctly before having read all m endpoints or encountered the special auxiliary. Let L_i be the cost on special world i. At any total read budget k<m, at most k distinct auxiliary labels could have been read on the baseline prefix; only those special indices can have deviated from the baseline and finished. Consequently at most k of the m special worlds have L_i≤k. A special index whose first possible distinguishing read is last or absent has L_i≥m. More generally
    (1/m)Σ_i L_i = Σ_{k≥0} Pr_i[L_i>k]
                 ≥ Σ_{k=0}^{m−1}(1−k/m) = (m+1)/2.
This lower bound actually applies to all deterministic exact policies, regardless of adaptive geometric inference, CPU time, batching, or the order of searches. An online policy could of course read every endpoint for m, so the order of its worst cost is exact on this bank.

## 5. Randomized zero-error and bounded-error extensions

Fixing a random tape gives a deterministic policy. Under zero error the finite world bank makes almost every tape correct on all worlds; average the preceding deterministic uniform-special lower bound over tapes.

For bounded error δ, use coupled random tapes for the all-negative baseline and each of its m single-sign flips (all nonspecial). If A_j is never read on the baseline tape, the two complete transcripts, stopping time, and outputs agree, so at least one of the two worlds is incorrect. Their individual failure probabilities are≤δ, hence the baseline reads each A_j with probability≥1−2δ. The expected number H of distinct endpoints read on the baseline is at least m(1−2δ).

For any fixed tape, let L be the total read cost on the baseline (if a policy does not halt, allow infinity and interpret lower bounds monotonically). A special trajectory cannot deviate before its unique auxiliary is actually read on the baseline. At most k distinct special labels can have been encountered at total cost≤k. For k<L, a nondeviating special run cannot have stopped; thus the average special cost on this tape is at least
    Σ_{k=0}^{min(L,m)−1} (1−k/m)
     ≥ [(m+1)/(2m)] min(L,m)
     ≥ [(m+1)/(2m)] H.
The sum for L infinite is truncated at m; repeated reads can only increase costs, and H≤m. Taking expected values proves the stated (1−2δ)(m+1)/2 bound. Error means the entire required batch result is wrong, not a separately averaged per-comparison success guarantee.

## 6. Consequence and limits

The obstacle is not weak metadata or a badly engineered inference procedure. Complete residual distances, exact norms, known code positions, arbitrary offline preprocessing that depends only on these fixed common metadata, and free exact computation all leave an identification problem: which useful external anchor is the special one? The joint certificate can serve the entire batch for one read, but locating it in adversarially indistinguishable data costs linearly for any sound online method. A practical algorithm can still exploit shared anchors (as in earlier positive packages) and compare against independent-interval OPT, or assume a specified stochastic distribution of residuals/anchor usefulness. It cannot promise a universal constant or logarithmic competitive factor against the unconstrained joint certificate optimum in this model.

The result does not preclude data-dependent heuristics outperforming independent certificates in real data, does not quantify any real index benchmark, and does not assert a lower bound for a model charging preprocessing that sees all exact vectors or allowing cheap partial-coordinate access. Exact read weight one is a complete vector refinement action, not a restriction secretly requiring a costly endpoint.

## 7. Exact replay

The independent replay uses integer ε=Q=1, verifies the true unique nearest-grid codes, ALL actual norm and residual-distance metadata equal across every special world, the nonspecial baseline and every one-sign-flip world (all sign combinations at small m), all exact greedy traversal scores and strict winners, and the metric-axis certificate from a special read. It also exhaustively checks small abstract interleaving schedules and their uniform-special cost lower bound, including partial baseline prefixes for the bounded-error inequality. The analytical lower bound is not an inference from these finite checks.

Default replay exact controls: {"asserts":14213195,"banks":12,"worlds":768,"specialWorlds":219,"ordinaryWorlds":549,"fullSignWorlds":318,"actualVectors":78252,"gridCoordinates":469512,"exactNorms":78252,"residualPairs":7061742,"greedySearches":19563,"specialCertificates":8519,"flipComparisons":219,"interleavings":17576,"partialPrefixes":50665}. Complete deterministic stock recipes and each m bank are contained in the replay; m up to 64, 768 real physical worlds.
