# Deterministic swap rounding with actual alternating-cycle color energy: near-cover bound on verified dual-row-colored highgirth inventories

2026-12-27. Cross-domain continuation of actual topological cochain/M-convex matching results. This is deterministic geometry/variance rounding with fully actual cycle witnesses and exact physical legal error. It works with nonunit gains and only needs small aggregate cycle energy. No universal dual partition, favorable energy, or NP inclusion.

## 1. Actual fractional matching bank

As before consider true actual tripartite projection: one distinct AB edge per actual triple, true color c(e)∈C, |A|=|B|=m. Parallel edges mean distinct actual triples, always tracked. For any actual perfect matching M let n(M) be its integer color count vector, sum m. Let b be the intended integral count vector, sum m.

Given a rational nonnegative fractional perfect matching x on actual edges (row/column sums 1) with exact color target b, mechanically decompose it into a convex combination of actual perfect matchings

x=sum_{i=1}^s lambda_i 1_{M_i},  lambda_i>0, sum lambda_i=1;
b=sum_i lambda_i n(M_i).

This is the standard integral bipartite assignment decomposition with polynomially many terms: in current positive support, find a perfect matching (Hall/integral assignment guaranteed because common positive residual endpoint mass), subtract the minimum residual x_e on that matching, decreasing the common endpoint mass by that amount. Each nonterminal step kills at least one positive actual edge, and when endpoint mass zero all entries zero. Thus at most original actual edge count many matchings and rational weights (all arithmetic exact). One can start instead from ANY explicitly verified actual bank with these properties. A feasible fractional target is only a condition, not a claim of arbitrary exact rounding for general colored matching.

Maintain the current weighted count average pbar=sum lambda_i n(M_i), initially b. During rounding this average may change; weights always positive and sum1.

## 2. Deterministic two-matching merge: squared discrepancy drift

Choose any two actual bank matchings M,N of weights alpha,beta. Their symmetric actual edge difference splits into vertex-disjoint alternating cycles. For a cycle C let g_C be its true integer color gain switching C from M to N (sum of newly selected true color unit vectors minus removed ones). Keep every actual edge/cycle identity. For each such cycle, there are two physically valid choices to make the two matchings agree on that cycle:

- flip M to N on C, changing weighted average pbar by +alpha g_C;
- flip N to M on C, changing pbar by −beta g_C.

Previously processed cycles are physically disjoint from this one, so the current g_C is the same actual oriented gain on this still-different cycle. Both resulting matchings continue to cover every AB endpoint once. Shared edges unchanged. After all cycles are processed the two matchings are identical; replace them by that single matching with weight alpha+beta.

At each cycle choose deterministically the branch giving smaller exact rational squared discrepancy ||pbar−b||_2² (fixed tie rule). This is derived from the usual swap-rounding variance identity, but no random sampling is needed. If one averages the two candidate squared costs with hypothetical probabilities beta/(alpha+beta) for the first and alpha/(alpha+beta) for the second, the mean increment is zero and the exact expected squared drift is

alpha beta ||g_C||_2²,

since [beta/(alpha+beta)] alpha²+[alpha/(alpha+beta)] beta² = alpha beta. The linear cross term cancels. Hence the smaller branch has squared discrepancy at most current squared discrepancy plus that measured amount. Iterate until one actual perfect matching M* remains of weight one. It obeys the exact deterministic certificate

||n(M*)−b||_2² ≤ V,
V := sum over actual merge steps alpha beta · sum_{actual different cycles C in that merge} ||g_C||_2².

Initial discrepancy zero, sum of the true measured drift bounds telescopes. No invariant on unvisited matchings is assumed for this measured certificate: every merge and cycle gain is directly computable, and final actual counts checked. Number of merges s−1, at most m alternating cycles per merge, polynomial exact rational work (bank weight bit lengths inherited from rational input/decomposition).

A useful purely geometric weight identity:

sum_merges alpha beta = (1−sum_initial lambda_i²)/2 ≤ 1/2.

Indeed merging increases sum of squares of current weights by 2 alpha beta; final squared weight sum is one. This holds for ANY merge order, even data-adaptive based on actual gain energy. Thus any uniform upper bound on the squared gain sum over the disjoint cycles of an encountered merge translates directly to total squared discrepancy at half that bound. It is enough that the actual measured merge sequence has such a bound, not a universal property of the instance. Choosing branches greedily cannot make the measured inequality fail.

## 3. Highgirth and bounded cycle gain imply sublinear count discrepancy

Suppose the actual AB graph's simple cycles have edge length at least 2g. Each alternating cycle then uses at least g vertices of side A, and a symmetric difference uses disjoint cycles, at most m/g of them. If all actual encountered cycle gain norms are ≤K, each merge's energy sum is ≤K² m/g. Hence the deterministic final count discrepancy satisfies

||n(M*)−b||_2² ≤ K² m/(2g),
||n(M*)−b||_1 ≤ K sqrt(|C| m/(2g))

by Cauchy-Schwarz. In particular in balanced 3DM with |C|=m this is ≤K m/sqrt(2g). More generally if actual disjoint-cycle gain energy per merge is bounded by eta·m, regardless of individual gains/lengths, the final L1 is ≤sqrt(|C| eta m/2). Both statements are honest conditional bounds. The exact measured V may be substantially better or worse than these a priori structures.

For target b=1_C with |C|=m, let d=sum excess counts above one; equal totals imply d=sum deficits=number of empty colors=||n(M*)−1||_1/2. Delete all but one actual selected edge of each represented color. This yields a true 3DM packing of size m−d, because AB endpoints were already disjoint and retained colors now distinct. All removed/retained edge IDs actual, all counts can be verified. No arbitrary fractional matching treated as a source word.

## 4. Direct true native fixed-gap implication when a dual row partition is verified

Consider a genuine simple cubic ternary native inventory with N physical rows and N physical material IDs. Suppose its ACTUAL row IDs admit a verified partition into A,B,C such that every actual material is incident to exactly one row of each part (a true dual three-cover, not presumed to exist on arbitrary YES). Each part has m=N/3 rows by degree-three incidence totals, and each material gives its actual AB edge with the actual third row as color. Every AB endpoint and color has actual degree three. The fractional matching x_e=1/3 on every actual material is feasible with exact target b=1_C, regardless of a hidden solution. A deterministic decomposition in this case can even use the three perfect matchings of a cubic bipartite multigraph (repeated integral matching extraction).

A simple actual AB cycle of edge length ell lifts to a simple physical alternating incidence cycle of length 2ell by inserting each distinct material ID between its A/B row endpoints. Thus actual native incidence girth≥2 gamma implies AB simple-cycle length≥gamma, and since AB cycles even, the parameter g in section 3 can be at least ceil(gamma/2). Genuine logarithmic native girth yields growing g. This implication holds here because the verified row partition constructs the actual physical AB projection; it must not be conflated with the potentially lowgirth symbolic source of an unrelated compiler lift.

Apply section 2, delete duplicate colors as in section 3. The selected material word is a true physical packing: every retained material covers three distinct actual rows, and no row is covered twice, as all three partition parts have disjoint chosen endpoints/colors. With d deleted duplicate-color matching edges, selected weight W=m−d≤N/3 is LEGAL. Exactly 3(m−d) actual physical rows are covered once, the remaining 3d have count zero. Therefore native complement parity residual D equals exactly 3d, since odd covered rows are satisfied and even uncovered rows fail. In particular

D/N = d/m ≤ sqrt(V/m)/2

using |C|=m, and under the bounded cycle gain/girth condition

D/N ≤ K/(2 sqrt(2g)).

Thus on this verified dual-row-colored highgirth class, a constant K (or more generally K=o(sqrt g)) controlling the actual merge cycles yields a deterministic legal word of arbitrarily small fixed source-relative error. Under a specified exact-YES versus fixed-gap-NO native promise, if the actual verified D falls strictly below the promised NO threshold, the result certifies the YES side. There is no assertion all native inputs admit the partition or small actual gain energy, nor a promise decision when the measured output exceeds the threshold. If a stricter exact selected weight m is desired, add any d distinct unselected material IDs to the packing (available since N=3m); each toggles three actual row parities, giving D≤6d at weight m, but the original W≤m legality already permits the stronger packing error above.

## 5. Mechanically checked planar charge paths control gain energy, not necessarily unit exchange

Use the actual planar AB color cochain from the M-convex note: orient edges A→B, f(e)=true color unit vector; each bounded face has actual clockwise curl lambda_f. Discrete Stokes gives any simple alternating cycle color gain as ±sum of inside-face curls; that inside-face set is connected in the weak dual. Here generalize from one charged telescope to p disjoint sequences of charged faces, partitioning ALL nonzero face curls. For each sequence separately require the same checked separator property (each intermediate charged face separates all earlier/later faces of ITS sequence in the weak dual, other faces may exist) and exact telescoping charges e_{gamma_{i+1}}−e_{gamma_i}. A connected inside-face set intersects each such sequence in an interval (or empty). Each sequence's contribution to cycle gain is accordingly zero or a unit color difference. This does not require physical charge paths of different sequences to be disjoint in uncharged faces; only ownership of charged faces is partitioned. Verify all listed orders, separator checks and actual charge equalities mechanically on a candidate plane embedding. No generic small path count or optimal partition acquisition is asserted.

Let L be the maximum, over actual colors, of the number of these sequences whose gamma color lists contain that color (count a sequence once per color). In any one interval contribution vector, its two nonzero colors belong to that sequence list. Thus for the total cycle gain g_C=sum_j u_j with each u_j unit or zero, at most L nonzero contributions can occur in any single color coordinate. By Cauchy-Schwarz coordinatewise,

||g_C||_2² <= L sum_j ||u_j||_2² ≤ 2 L p.

The overall cycle orientation sign does not change the norm. In the previous single-sequence case this proves unit gain (and exact M-convex rounding is stronger). With multiple sequences, actual cycle may carry several noncanceling unit differences, so exact unit theorem need not hold; deterministic swap rounding still controls the error. Under such a verified planar highgirth projection, K²=2Lp, yielding physical relative error ≤sqrt(Lp/(4g)) in section 4 when it is itself the actual native row projection. In particular Lp=o(g) suffices for vanishing error, including disjoint-color sequences (L=1) whose number grows slower than girth. The weaker triangle bound K²≤2p² needs no overlap check. These are conditional topology→energy certificates, not claims of small p or L in every graph.

The same variance method can be applied to any actual disjoint GROUPS of alternating cycles rather than individual cycles, with group color gains in place of g_C: the two matching branches and drift identity remain unchanged. In particular if a verified actual bank lies in one integral homology class and one uses the earlier face-height boundary groups, merges preserve that class; the number of nonempty groups is no larger than the number of physical difference cycles. One may use multiple charged sequences on the dual minus designated base face, with the same group sum bound by actual Stokes. This statement requires a real bank in that class with the target average; an unrestricted fractional matching with prescribed average homology is NOT silently treated as such a bank.

## 6. Scope

The stochastic variance identity here is derandomized by the two actual choice comparison and yields an exact measured certificate; topology can provide independent sufficient structural energy bounds, while actual final physical verification remains decisive. No source target used, no new stock tuned. This is a conditional small-gap route on honest structurally certified classes, not general B2 or NP tractability.
