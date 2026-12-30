# Native real l1 exact recovery beyond total sparsity: local ball density, stationary nonbacktracking sign-flow path certificate and constant-rate independent corruption

Frozen 2026-12-28. C3. Pure theorem, no raw run. Builds on the separately frozen actual high-girth incidence-tree l1 nullspace theorem, and substantially extends its support-size radius. This is exact recovery from a supplied noisy reference, not an algorithm for acquiring a reference correlated with a target. No implication from small parity defect to local corruption sparsity, and no guarantee for all adversarial supports of a fixed linear size.

## 1. Setup and local ball certificate

Let A be the actual square N by N binary incidence matrix with each row and material of degree three, and distinct materials in every row. Write K=ker_R A. All incidence distances below are in the simple bipartite graph on actual material and row vertices. For a material v, let Ball(v,2k) denote the material vertices at incidence distance at most 2k from v. Let g be its incidence girth. For any k>=0 with 4k<g, the rooted neighborhood through depth 2k is a tree, by the same nonbacktracking no-repetition proof as the previous l1 note.

For h in K, each row has zero real sum; if one material is the parent, the other two absolute values sum to at least the parent's absolute value. Starting from root material v, the first forward material layer has total absolute mass at least 3|h_v| and each subsequent layer at least twice its predecessor. Hence the actual LOCAL mass inequality is

    L_k |h_v| <= sum_{u in Ball(v,2k)} |h_u|,
    L_k=3*2^k-2.

All material layers are disjoint; this is a local inequality, not just the global l1/infinity ratio. Let B be any possible corruption support, and suppose every material ball (centered at ANY actual material, not merely an error vertex) contains at most t elements of B. Sum this inequality over v in B, and use symmetric graph distances to interchange the sum:

    L_k ||h_B||_1
       <= sum_u |h_u| * |B intersect Ball(u,2k)|
       <= t ||h||_1.                                      (1)

Thus t<L_k/2 gives a strict uniform l1 nullspace property for the error support, regardless of its total size. For example k=1 is allowed when incidence girth >4. Then L_k=4, so one corruption in each radius-two material ball is sufficient, with the quantitative bound theta=t/L_k<=1/4. Pairwise incidence distances greater than four between corrupted materials imply exactly this occupancy condition by the triangle inequality. There are sets of such corruptions of cardinality Omega(N): greedily choose a material and exclude all materials within incidence distance four; the degree-three bound is at most 1+6+24=31 materials in each such ball. A maximal such packing therefore has size at least N/31. Arbitrary amplitudes on these simultaneous actual error positions are permitted. This does not assert that every support of cardinality N/31 satisfies the local condition.

## 2. A stronger stationary sign-flow certificate on nonbacktracking paths

The following argument works on any actual cubic incidence system; high girth will enter only for the independent-error probability result.

Fix nonzero h in K and write L=||h||_1. On each actual row r with materials i,j,k, the real equation h_i+h_j+h_k=0 permits symmetric nonnegative pair weights w^r_{uv}=w^r_{vu}, u,v distinct materials in the row, satisfying

    sum_{u in r, u!=v} w^r_{vu} = |h_v|                      (2)

at each material of that row. Construct these weights as follows. If the row values are all zero, all weights zero. Otherwise the positive and negative absolute sums balance and, with three entries, at least one of the two nonzero sign classes has exactly one entry. Give every opposite-sign pair sharing that unique-sign material weight the absolute value of its endpoint on the other sign class; same-sign and zero-endpoint pairs get zero. If there are just two nonzero entries, their absolute values equal and the one opposite pair receives that value. This exactly proves (2), including zero nodes. Equivalently each nonzero row transports its positive mass to its negative mass on the available distinct pairs.

Consider directed states (u,r,v) traversing from material u via its row r to a different material v, of strictly positive weight w^r_{uv}; zero states are omitted for this h-dependent probabilistic proof. Their total weight is

    sum_{(u,r,v)} w^r_{uv} = sum_v 3|h_v| = 3L.

Give the state probability pi(u,r,v)=w^r_{uv}/(3L). From state (u,r,v), choose uniformly one of the OTHER two actual incident rows r' of v, then choose a target material v' distinct from v in r' with probability w^{r'}_{vv'}/|h_v|. All visited materials have nonzero h, and (2) makes this probability distribution exact. The path in the incidence graph is nonbacktracking: no immediate reversal at a material because the next row is different; no reversal at a row because the next material is different.

The stated probability law is stationary on states. Indeed for a prospective state (v,r',v') with positive weight, summing its incoming flow over all prior rows r!=r' and prior materials u yields

    sum_{r!=r',u!=v} [ w^r_{uv}/(3L) ]
                       * [ (1/2) w^{r'}_{vv'}/|h_v| ]
       = [ 2|h_v|/(3L) ] * [ w^{r'}_{vv'}/(2|h_v|) ]
       = w^{r'}_{vv'}/(3L).

The source and destination material marginal of a stationary state equal |h_v|/L, again by (2) and degree three. Therefore initialize at a stationary directed state and run this nonbacktracking chain: every material position of the resulting path, including its initial and final material, has this same marginal. The flow and chain depend on h only for proving the uniform bound; the reconstruction algorithm does not know or sample them.

Fix an integer ell>=1. Suppose ANY actual nonbacktracking incidence path of ell material-to-material transitions (incidence length 2ell, starting on a material) has at most t corrupted material positions along its sequence of ell+1 materials. Count positions with multiplicity if the path revisits a vertex. The property is over all paths of the underlying actual graph, so also over all possible h-dependent stationary paths. Taking expectation proves

    (ell+1) ||h_B||_1 / ||h||_1 <= t,
    ||h_B||_1 <= theta ||h||_1, theta=t/(ell+1).             (3)

If t<(ell+1)/2, this is the strict l1 nullspace property for every nonzero real h in the actual kernel. It does not impose a total cardinality bound and does not require graph expansion. It also applies with repetitions (though the independent-random argument below requires paths not to repeat a material).

## 3. Mechanical certificates for a known possible error support

If a set B of possible error positions has been independently specified, the two sufficient properties (1) and (3) can be checked in polynomial time for polynomially bounded k or ell. Actual balls are found by breadth-first search, and the worst occupancy over all actual material centers is computed exactly. For paths, use the full state graph on ALL ordered pairs (u,r,v) with distinct endpoints in actual row r, regardless of h or sign. It has 6N vertices, with at most four allowed transitions out of any state, namely (u,r,v) to (v,r',v') with r'!=r and v'!=v in r'. Dynamic programming over ell directed-state path lengths maximizes the total number of B positions: initialize the first state with reward 1_B(u)+1_B(v), then add 1_B(v') at each next state. Take the maximum over all states at the final step. This is O(N ell) arithmetic on integer scores and counts positions correctly. A maximum below (ell+1)/2 certifies the property for ALL possible h, even though the h-dependent chain itself was never computed. No claim that the true unknown error support can be identified from b this way.

There is also a length-free sufficient certificate on the same full state graph: the maximum directed cycle mean of the destination-material reward 1_B(v) is strictly below 1/2. Directed cycles may revisit material labels, and the reward counts each state position. To prove sufficiency, the stationary state transition flow from Section 2 is a nonnegative circulation on the full state graph. At each state total outgoing and incoming flow coincide. Any finite nonnegative circulation decomposes into directed cycles with nonnegative weights: follow positive edges until an edge sequence closes, subtract the minimum flow on that cycle, and repeat, eliminating at least one positive edge each time. The total stationary reward is the flow-weighted convex combination of these cycle means. It equals ||h_B||_1/||h||_1 by the marginal property. Thus any upper bound theta<1/2 on the full cycle means gives the same uniform nullspace property. Standard exact maximum cycle mean algorithms (or a rational verified edge-potential upper bound) give a measured polynomial certificate on O(N) states and edges. The fixed-length DP alone already suffices for the independent-noise theorem.

These are sufficient certificates, not asserted necessary (the full graph includes paths/cycles that may be impossible for the particular sign flows of any kernel direction).

## 4. Constant-rate independent corruptions on actual logarithmic-girth graphs

Assume now the actual incidence girth satisfies g>=c ln N for some fixed c>0 throughout a growing family. The corruption set B is sampled by independent Bernoulli choices on actual materials, each probability at most a fixed eta to be specified below. The error AMPLITUDES may be arbitrary, even chosen after seeing the entire support. A common independent support law is sufficient, but independence of amplitudes is not required. The underlying graph and true target can be arbitrary fixed instances before these independent support choices.

Put ell=floor((g-1)/2), so 2ell<g. Any nonbacktracking path of this incidence length has no repeated vertex: a repeated vertex in such a path would contain a closed nonbacktracking segment with a simple cycle of length at most 2ell, contrary to girth. In particular its m=ell+1 material positions are distinct, so their error indicators are independent. There are at most

    6 N 4^(ell-1)

such paths (at the first material choose three incident rows and two other materials, and then at each step two forward rows and two forward materials). For any fixed path the probability of at least ceil(m/2) corrupted positions is at most

    binom(m,ceil(m/2)) eta^ceil(m/2)
       <= 2^m eta^(m/2) = (2 sqrt(eta))^m.

This follows by union bound over a subset of ceil(m/2) positions that would all have to be corrupted, and applies to nonidentical Bernoulli probabilities each at most eta. A union bound over every nonbacktracking path gives failure probability at most

    6 N 4^(ell-1) (2 sqrt(eta))^(ell+1)
       <= 12 N (8 sqrt(eta))^ell.                           (5)

For example choose a fixed eta in (0, 64^(-1) exp(-8/c)). Then ln(8 sqrt(eta))<-4/c, and ell>=c ln N/2-2. Thus the bound in (5) tends to zero, in fact O(N^-1) or better with its constant depending on c and eta. On the complementary good event EVERY path has at most ceil(m/2)-1<m/2 corrupted positions. Section 2 therefore establishes the strict l1 nullspace property simultaneously for every possible kernel vector and every choice of error amplitudes on this realized support. This is not just a bound for one independently chosen h.

Consequently on any such actual native logarithmic-girth family, sufficiently small CONSTANT independent corruption probability is correctable with high probability by the single exact linear program below, even though for independent equal eta>0 the total number of corruptions is Theta(N) with high probability by elementary Bernoulli concentration. The result is uniform over fixed graph and target and arbitrary amplitudes conditional on B; it makes no claim for correlated supports, adversarial supports merely of size eta N, or a hypothetical near-solver whose output errors have not been shown to be independent. The constant eta is conservative and depends explicitly on the girth coefficient.

A stronger margin theta<=theta0<1/2 may be obtained similarly by union bounding over ceil(theta0 m) error positions, with failure bound 6N4^(ell-1)2^m eta^(theta0 m), and choosing eta sufficiently small depending on c and theta0. No such uniform margin is needed for exact noiseless-off-support recovery.

## 5. Actual affine LP recovery and robust tail

Let a supplied rational vector b differ from some actual real affine x* satisfying Ax*=1 only on a support B with one of the above certified or probabilistically guaranteed properties, so ||h_B||_1<=theta||h||_1 for all h in K with theta<1/2. Errors on B have unrestricted magnitude and sign. As in the previous l1 note, any other affine solution x=x*+h satisfies

    ||b-x||_1 >= ||b-x*||_1-||h_B||_1+||h_{B^c}||_1
                > ||b-x*||_1

for h nonzero. The unique optimum of the rational polynomial-size LP

    minimize sum_i s_i subject to Ax=1,
                     s_i>=x_i-b_i, s_i>=b_i-x_i

is therefore the true x*. The LP does not require B, the flow weights, or a target hypothesis as an input. If x* is Boolean, direct verification of all original actual row counts exactly one and actual Boolean entries yields a native exact target with weight N/3. Failure to find or verify a Boolean word is UNKNOWN globally, not a NO certificate. For real non-rational noise this is an optimization uniqueness statement; the finite bit complexity algorithm applies to rational b.

More generally let b=x*+e+w with e supported on B satisfying the strict NSP and arbitrary tail w. If x_hat is any LP optimum, h=x_hat-x* in K, use the triangle inequality separately on B and its complement and compare to the feasible x*. Exactly as before,

    ||h_{B^c}||_1-||h_B||_1 <= 2||w_{B^c}||_1,
    ||x_hat-x*||_1 <= 2||w_{B^c}||_1/(1-2theta).

When x* is Boolean, threshold at 1/2 with either tie choice yields a binary word at Hamming distance at most 4||w_{B^c}||_1/(1-2theta) from x*. If this lies within a separately certified global sparse-support radius, a second exact LP repairs it. The per-support path/ball conditions can also certify such a second repair when the true threshold error support satisfies them. There is no assertion that an arbitrary dense tail or adversarial threshold result has this property.

## 6. Boundaries and provenance

The stationary flow argument is a direct native real-kernel identity using actual signed row balance and all three actual incidences at each material. The usual l1 nullspace recovery principle is standard; the new explicit application here is the exact native path-density certificate and independent constant-rate noise guarantee, beyond the earlier global size and ball-density certificates. NAV confirmed his typed fiber sparse syndrome theorem is distinct. No new raw experiment or data is used.

The independent corruption theorem requires an actual true affine target and a supplied noisy version of it with the stated support law. It is not an acquisition mechanism for arbitrary YES, and does not yield a decision algorithm for arbitrary fixed-gap NO. The separately frozen expanding native log-girth D=2 legal counterfamily has true Hamming distance N/3; it specifically illustrates why tiny actual defect of a deterministic seed cannot replace these support or distribution premises. No general quasipolynomial or BPP implication is made.
