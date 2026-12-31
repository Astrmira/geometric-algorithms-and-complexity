# Logarithmic-rank cover via rank-halving epochs, refined factorial bound, and sharp all-gap-scale local palette

## Results

1. **Logarithmic-rank weighted cover theorem.** Strengthen the previous growing-rank weighted cover lemma from rank c log M/loglog M to rank **r<=c_a log M**. For any fixed a>0, sufficiently small fixed c_a>0 and sufficiently large M, every finite r-uniform weighted hypergraph on N<=M² vertices, all vertex weighted degrees in [1-M^-a,1+M^-a] and pair weighted codegrees <=M^-a, has an actual cover of size O(N/r) by original hyperedges and singleton fallback vertices. This remains a cover statement, not a disjoint matching theorem. We prove it by allowing rank-halving epochs on surviving subedges, thereby limiting the accumulated degree/codegree loss to exp(O(r)) instead of exp(O(r log r)).

2. **Refined bounded-degree high-factorial joint bound.** For the active-edge strip graph model with O(M) potential edges, bounded deterministic degrees, activity p_v comparable to sqrt(lambda/M), reference normalizers comparable to lambda with lambda and its reciprocal polylogarithmically bounded, the normalized single r-th falling factorial expectation is 1+O(M^-beta) for r=O(log M). For two such graphs G,H the normalized product of falling factorials has the upper bound

       (1+O(M^-beta)) exp(C r² |G∩H|/(M lambda)).

   This separates Big overlap components (power-small, even up to logarithmic rank) from repeated identical-edge components across the two lists (explicit exponential). In particular when lambda<=C log M and r=c sqrt(lambda log M), the far-shape joint is 1+O(M^-beta') for |G∩H|<=C sqrt M, while unrestricted joint at most M^(1/16) after taking c small. The same fixed-sample exact-three multinomial correction applies.

3. **Exact all-gap-scale local physical palette.** For the fixed generic separated macropair arcs of the preceding all-scale local result, with complete pair requests between the arcs and every true full-stock outsider tested, the remaining loglog^(1/5) gap closes:

       E K_all(P_n) = Theta(n^(6/5)/(log n)^(1/5)),

   with the lower bound holding with probability tending to one and upper bounded in probability at this order (by Markov). This is the exact log exponent/order for every such fixed generic macropair rectangle, not the full oval's possibly rank-degenerate all-pair regions. Neither a deterministic leading constant nor the conjectured complete global analytic upper is claimed.

The first two are independent finite-weight/probability statements used in the third. They avoid relying on a matching theorem for growing rank or a crude overlap combinatorics factor of r^{O(r)} for every term. We retain the previous physical one-sided gap witnesses, shifted strip geometry and real-outside controls exactly.

## 1. Rank-halving operation on a weighted hypergraph

Start with a finite uniform r-edge bank and nonnegative weights. For an integer 2<=s<r, replace each r-edge e of weight w_e by all its s-element subsets, each with weight

    (r/s) w_e / choose(r,s).

Merge identical derived edges by summing weights, and discard zero weights. Then this new s-uniform weighted bank has **identical weighted vertex degrees**: for a vertex v in an original edge, the fraction of subsets containing it is s/r, canceling the prefactor. Each pair codegree is multiplied by precisely

    (s-1)/(r-1),

since the fraction containing both v,u is s(s-1)/(r(r-1)). Thus weighted pair codegrees can only decrease. Every new edge has an original parent containing it, and recursive such refinements preserve an ultimate ancestor in the starting hypergraph. This construction is finite, not an approximation or random thinning of actual weight totals. It is not claimed computationally efficient to enumerate. Any later cover edge from this bank can be replaced by one of its original ancestors at the same cost (possibly covering extra vertices, which does no harm to a cover). In actual shape selection it is a subset of requests served by that same original parent shape.

## 2. Logarithmic-rank cover theorem: epochs, degree stability and expected cost

Use the exact independent-coin covering round of the preceding weighted cover theorem, but at time-dependent rank. In one round with current uniform rank m>=2, current weighted degrees within eps<=1/2 of one and pair codegrees <=tau, select each edge independently with probability theta w_e, theta=1/m². Retain those edges as cover choices even if overlapping, remove all their touched vertices, keep only wholly surviving induced edges and rescale remaining weights by exp(theta(m-1)). If bad degree event occurs, abort to singleton fallbacks. All probabilities small when tau small because every edge contains a pair and w_e<=tau.

We recall the proven conditional one-round estimates, which require only these current ranks and margins, not the earlier log/loglog bound. Conditional on one vertex v surviving, its incident edge coins are all fixed unselected, and nonincident edge coins remain independent. For an edge e through v the total weight of forbidden non-v edges meeting e\{v} differs from m-1 by at most m eps+C m² tau, using incidence degrees and pair-codegree overlaps. The survival probability product has log -theta(m-1)+O(theta m eps+theta m² tau). Hence after the common rescale, its expected degree conditional on v surviving differs from one by at most

    (1+C theta m) eps + C theta m² tau.                          (1)

For the actual pre-rescale degree Y_v under this conditional independent exposure, flipping a non-v edge f's selection coin has deterministic sensitivity L_f<=sum_(u in f)c_w(v,u)<=m tau. Also sum_f p_f L_f<=C theta m, so sum_f p_f L_f²<=C theta m² tau. The independent Bernoulli Doob-martingale Bernstein estimate proved previously gives

    Pr(|Y_v-EY_v|>x | v survives)
       <= 2 exp[-c x²/(C theta m² tau + m tau x)].             (2)

Indeed each increment's absolute and variance bounds are L_f, p_f L_f², and conditional mgf iteration gives this tail. These estimates were proved for arbitrary finite weighted bank size in the prior packet, with absolute constants. They remain valid after replacing rank by m and using new induced/rank-halved weights, since every proof was conditional on the realized current good hypergraph. We use them directly with no new independence assumptions. The rescale factor is <=2.

Let the starting rank be r_0=r>=2, potentially up to c_a log M. Define epoch ranks

    r_j = floor(r_0 / 2^j), for j=0,...,J,

where J is the last index with r_j>=2 (so r_J is 2 or 3). This is equivalent to repeatedly replacing by floor(previous/2) as long as at least 2. At rank r_j use theta_j=1/r_j² and run

    T_j = ceil(log(16)/theta_j)

rounds. At the end of that epoch, on surviving vertices and induced weighted edges, perform the exact rank-halving operation of §1 to rank r_(j+1), if another epoch remains. No vertices are removed by the rank transition, and no cover cost is charged to that finite internal reweighting. Every edge later selected is a subset of a prior edge and hence can be replaced by an ancestor original edge at same cost. The epoch/transitions stop if all vertices already covered.

The total ranks and round lengths satisfy

    sum_j r_j <= 2 r_0,      sum_j T_j <= C r_0².

The accumulated pair-codegree amplification is at most

    exp(sum_j theta_j (r_j-1) T_j) <= exp(C r_0),

because edge removal and rank-halving can only decrease codegrees and each round multiplies by exp(theta_j(r_j-1)). Starting with codegrees <=M^-a, choose c_a sufficiently small in r_0<=c_a log M so that all throughout all epochs are <=tau_* = M^(-a/2). This holds deterministically, even without degree success. In particular all edge selection probabilities remain <=theta_j tau_*<1/2.

For degree error, start eps_0=M^-a and at each good round use deterministic update envelope

    eps_next=(1+C theta_j r_j) eps + C theta_j r_j² tau_* + 2 M^(-a/8).

No change is needed at rank transitions because they preserve degrees exactly. In (2) use x=M^(-a/8) and tau<=tau_*; since r_j<=O(log M) and theta_j r_j²=1, the exponent is at least M^(a/8) for all large M, as in the earlier proof (x²=M^-a/4, variance O(M^-a/2), max sensitivity term r_j tau_* x smaller for polylog r_j). The updated degree after rescale differs by at most 2x except superpolynomially small probability for each surviving vertex. Combine with (1). The full recurrence bound at any round is

    exp(C sum_j theta_j r_j T_j)
             [M^-a + C (sum_j T_j) tau_* + 2 (sum_j T_j) M^(-a/8)]
      <= exp(C' r_0) polylog(M) M^(-a/8)
      <= M^(-a/16)

after choosing c_a still smaller depending on a and the universal constants. This controls eps<=1/2 throughout, validating the induction. Conditional bad-event probability per fixed vertex per round <=2 exp(-M^(a/8)) up to harmless constants; since N<=M², total O(log²M) rounds, the probability of ever seeing a bad surviving degree is smaller than any fixed negative power of M by iterated union bound over good histories. If bad, immediate singleton fallback for all remaining vertices costs <=N, negligible in expectation. Conditional event v survival uses independent incident coins, and the unconditional probability of its surviving-bad event is at most the conditional bound; same as earlier proof.

It remains to show expected cost O(N/r_0). At any good round of rank m the expected selected-edge count <=C theta |V_remaining|/m by uniform degree sum, and each actual vertex survival probability <=exp(-theta/2), independently of correlations among vertices. This was proved directly from its incident product probability and near-unit degree. Within an epoch starting from any good current graph on V vertices, summing these expectations over rounds, with abort-good indicators and dropping subsequent-good restrictions as needed, gives expected new chosen count <=C V/m by geometric sum. And expected number of survivors on good histories at epoch end <=V exp(-theta T_j/2)<=V/4 since theta T_j>=log16. Rank transitions do not affect surviving vertex count. Thus expected number at start of epoch j on good histories <=N 4^-j and that epoch's expected edge cost <=C N 4^-j/r_j. Since floor(r_0/2^j)>=r_0/2^(j+1) whenever rank>=2,

    sum_j N 4^-j/r_j <= (2N/r_0) sum_j 2^-j <= C N/r_0.

At end of last epoch expected remaining vertex count <=N 4^-(J+1)<=C N/r_0² because r_J∈{2,3}, so pay those singly. Rare-abort fallback already accounted for. Every chosen derived edge may be replaced by an original ancestor edge (if duplicates then actual count only falls). Taking expectation over the independent-coin construction proves existence of cover <=C N/r_0. The argument is valid for bounded r_0 as well (few constant epochs). This proves the stated stronger abstract lemma and isolates the benefit of downward rank changes: cumulative damage exp(O(sum r_j))=exp(O(r_0)), not exp(O(r_0 log r_0)). It is neither a matching construction nor an assertion of near-perfect disjointness.

## 3. Refined factorial moments: isolate defective connected components

We prove a sharper uniform counting statement than the crude ((C r)^{C r}) global-error factor used in earlier packets. It is useful when r reaches logarithmic order.

Let M large and G,H finite simple bipartite graphs on candidate cells (same two banks for comparison), with deterministic max degree bounded by a fixed Delta, O(M) edges each. Reference vertex actives independent Bernoulli with each p_v comparable to sqrt(lambda/M), where lambda∈[(log M)^(-C0),(log M)^(C0)] for a fixed C0. Thus probabilities <1 for large M. Let D_G be actual number of active edges, and reference normalizer lambda_G=sum_(ij in G) p_i p_j, similarly H. Assume both normalizers between c lambda and C lambda (fixed constants). Constants below may depend on Delta,C0 and these fixed comparisons, not M,lambda or graphs. Internally distinct ordered edge lists in a falling factorial (D_G)_r are standard; r can be any integer 1<=r<=C_r log M with a fixed C_r. In joint product of two falling factorials use each group's internally distinct r-list (so an identical edge may appear twice, one from each group; no other repeated occurrences). We distinguish components of the union occurrence graph, joining edge occurrences by any shared vertex.

A singleton occurrence component has exactly one actual edge with two vertices. Its weight is p_u p_v, and summing over all choices in its assigned graph divided by that occurrence's normalizer (lambda_G or lambda_H) equals one. In an actual vertex-disjoint component configuration, the overall activation probability is the product of component activation weights (independent distinct vertices). For an upper bound we may sum product of component weights independently over their possible edge assignments, dropping constraints of disjointness BETWEEN components. This only overcounts nonnegative real terms. Hence we can sum singleton components at factor exactly one and concentrate combinatorial overhead ONLY on components involving nontrivial overlap. This is key for r of logarithmic order.

A component with exactly two vertices and at least two occurrences is exactly one identical edge repeated across groups, two occurrences only, because G,H each simple and internally distinct. Call this a repeat component; no such component in the single factorial. For a fixed cross-group pair of label positions, its normalized weight sum is

    sum_(e in G∩H) p_(u(e)) p_(v(e)) / (lambda_G lambda_H)
        <= C |G∩H| / (M lambda) =: q_0.                         (3)

There can be j such components on distinct label positions each group. The number of matchings of j positions in group G to j in H is choose(r,j)^2 j! <= r^(2j)/j!. Thus the total combinatorial factor times their weight products after summing all possible such matchings (ignoring other-used-label constraints for upper) is <=

    sum_(j>=0) (r² q_0)^j/j! = exp(r² q_0).                    (4)

This handles identical-edge repeats explicitly, instead of paying generic partition factor on all 2r labels.

Every other nonsingleton component has at least v>=3 distinct vertices and k>=2 labeled occurrences (call BIG component). The union G∪H has degree <=2Delta, so its number of distinct edges on these vertices is <=Delta v, and each edge has at most two occurrences; hence k<=2Delta v. Also v<=2k. For a fixed subset of k occurrence labels with assigned graph memberships, upper bound the number of its connected actual assignments as follows: choose an order consistent with connected exploration, first edge O(M) choices, each subsequent occurrence either an existing actual edge (for duplicates) or new edge sharing some vertex with already explored connected component. At most 2k previous vertices and at most 2Delta incident edges per vertex give O(k) choices. Ordering the labels costs <=k!, and we may overcount inconsistent choices. Every actual connected component admits such an ordering (choose spanning tree in its line graph of actual distinct edges, with duplicates attached when first encountered). Thus count <=C M (C k)^{C' k}, constants depending only on fixed degree. For any particular v, the activation weight <=(C sqrt(lambda/M))^v; divide per-occurrence by its group normalizer >=c lambda giving total normalized weight sum for that fixed label component bounded by

    M^(1-v/2) [C k (log M)^C]^(C' k)

(up to finite constants), since v<=2k and both lambda,lambda^-1 are polylog and all other factors exponential only in k. Sum over possible v<=2k, absorbing that factor similarly. Crucially because v>=3, v/2-1>=v/6>=k/(12Delta). Hence the entire expression is <=M^(-k/(24Delta)) for all sufficiently large M uniformly for 2<=k<=2r=O(log M): its bracket logarithm per k is O(log log M), dominated by a fixed fraction of log M. This proof controls also a large connected component with many repeated occurrences inside it; the bound k<=2Delta v was expressly included for that.

If there are K labels total in BIG components, choose their positions among <=2r labels and partition into components in at most (2r)^(2K) ways (e.g. choose subset and assign a representative label to each of its positions). Each component has at least 2 labels. Multiply the per-component bounds to get M^(-K/(24Delta)), then absorb this partition factor into M^(K/(48Delta)) for large M. Thus summing all choices with K>=2 gives O(M^-beta) with beta=1/(24Delta) or any smaller fixed positive exponent. Including K=0 gives 1+O(M^-beta). This bound is independent of which leftover labels become repeat components or singletons. We may overcount by separately allowing all choices of repeat-component matching on original two groups (4), whether or not its labels intersect those already assigned BIG components; since actual partitions use disjoint sets, it is an allowed upper bound. All remaining singleton choices sum to <=1 normalized per label. This proves the refined **joint upper**

    E[(D_G)_r (D_H)_r]/(lambda_G^r lambda_H^r)
        <= (1+O(M^-beta)) exp(C r² |G∩H|/(M lambda)).           (5)

The same argument works for possibly unequal ranks <=C_r log M; for our use both r or r-1 suffice. No assumption that G and H active edges are independently occupied. It handles overlap from sharing a vertex, repeated occurrence of same edge, and any number of connected distinct edges separately. The original crude factor ((Cr)^{Cr}) would be too large at rank log M; here singleton choices are summed exactly and defective-component factors only charged to affected labels.

For a single factorial the absence of repeat components gives normalized upper 1+O(M^-beta). For its lower, choose r edges independently with probabilities proportional to their edge activity p_i p_j/lambda_G. Each possible edge has probability <=C/M and has only O(1) other edges meeting it by bounded degree. A union bound over pairs of chosen positions, conditional on one edge, gives collision probability O(r²/M), including duplicates. Thus normalized contribution of vertex-disjoint ordered distinct lists is >=1-O(r²/M). This proves

    E[(D_G)_r]/lambda_G^r = 1+O(M^-beta')                         (6)

for a possibly reduced beta'>0. The same true independent Bernoulli expansion underlies both; no lower joint estimate is needed for the conditional anchor variance.

## 4. Far/near joint and exact fixed-size transfer at variable load

In the geometric application, lambda<=C log M and lambda>=c (log M)^(-1/4) up to fixed factors. Choose

    r=floor(c_* sqrt(lambda log M)),

with fixed sufficiently small c_*>0. This gives r=O(log M) and r growing to infinity uniformly for these loads. Then (5) for far shape pairs with |G∩H|<=C sqrt M gives exponential factor at most exp(C c_*² log M/sqrt M)=1+O(log M/sqrt M), so the normalized joint is at most 1+O(M^-beta'') for fixed beta''>0. For arbitrary common-edge count <=C M, (5) is at most (1+O(M^-beta)) exp(C c_*² log M) <=M^(1/16) after taking c_* small relative to constants (and large M). Same estimates at rank r-1. Endpoint-deleted graphs' normalizers still comparable to lambda if only bounded degree many edges removed: deletion loses at most O(lambda/M), so original normalizer in a power r changes only by relative O(r/M); this also applies to product estimates. This is precisely the uniform conditional strip integration regime needed later.

For actual exact-three cell activity events under fixed-size iid n, including the FREE/large-gap marks of the preceding physical theorem, their joint probability across j distinct cells is their independent Poisson(n mu) product times the exact ratio

    (n)_(3j)/n^(3j) (1-v)^(n-3j) exp(nv),

where v is total full-cell mu mass. This uses only exact three points per cell and equal normalized local point-location distributions; all event details may be arbitrary inside those cells. For full cells of mesh b h with fixed b and scale M=1/h=n^(6/5) polylog factor, v=O(j/M). For j<=4r+2=O(log M), log of the ratio O(j²/n+j²/M+n j²/M²) is O(M^-1/2) for sufficiently large n. The result applies even when conditioning on two anchor cells active by including and dividing their two extra cell events. All finite factorial expansions are nonnegative, so these uniform termwise relative ratios preserve the single/joint estimates (5),(6) and far/near bounds with harmless relative errors. No step conditions Poisson on a small-probability total or assumes activity of nearby pair requests independent under fixed n. This completes the refined factorial result and its needed extension.
