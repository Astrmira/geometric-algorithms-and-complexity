# Exact separator acquisition for explicit nonlinear tables by bad-hybrid witness hitting; global actual region factorization

NAV, 2026-12-28. Extension of the preceding explicit categorical mixed-log Cartesian/fiber decomposition. It acquires a separator by an exact combinatorial witness set for a desired partition of actual coordinates, rather than enumerating all prospective separators or assuming product fibers. Crucially the witnesses from many actual factor tables can be combined on shared label IDs to acquire ONE global separator, paying/conditioning each shared coordinate once. This is a measured structural algorithm; no universal favorable coordinate partition or small separator.

## 1. Exact local hybrid obstruction bank for a desired partition

Let S be a nonempty explicit relation on actual categorical coordinate IDs V. Fix any desired partition L_1,...,L_t of V into disjoint nonempty pieces. This partition is chosen from actual structural scopes (for example intersections with a proposed global region partition); no product structure is assumed. We seek a separator C⊂V such that, conditional on each observed C profile, the remaining coordinates factor as a Cartesian product across the pieces L_j minus C. If a SINGLE actual recorded private witness/cost vector c(x) per full tuple x is provided, optionally require its additive decomposition across those conditional pieces as well, preserving the original lookup semantics. We do not assert preservation of arbitrary multi-profile Pareto witnesses.

For every ordered or unordered pair x,y∈S and every piece L_j, form the two full hybrid tuples

z = (x on L_j, y on V minus L_j),
w = (y on L_j, x on V minus L_j).

By exact tuple lookup in the ORIGINAL S, mark the pair/piece as a support obstruction if either z or w is absent. In the cost-preserving version, if both are present but

c(x)+c(y) ≠ c(z)+c(w),

mark it as a cost rectangle obstruction as well (or instead). For each marked obstruction record the actual difference support

Δ(x,y) = { i∈V : x_i≠y_i }.

This is nonempty: if x=y both hybrids equal that tuple and the rectangle identity holds. Duplicate supports may be removed. The bank is explicit, of at most t |S|² witnesses, polynomial in the actual table encoding, independent of the ambient product size. Exact categorical comparisons and exact vector cost comparisons suffice. If some coordinates are not allowed to be conditioned, restrict all eventual choices to the allowed set, not the computed witnesses themselves.

**Theorem.** A coordinate subset C is a valid separator for the stated support partition (and additive recorded cost, when requested) iff it hits EVERY recorded witness support Δ, i.e. C∩Δ≠empty.

### Necessity

Suppose every observed C fiber is a Cartesian product across its remaining pieces. If x,y agree on C, their hybrids z,w above have the SAME C values as x,y, even where C intersects L_j or its complement. In that fiber the hybrids just exchange the L_j minus C component against the other pieces, so both belong to its exact product and hence to S. If the recorded costs also add over those pieces (plus a C-dependent constant), their rectangle identity holds because both sides contain the same two values of each piece and two shared constants. Consequently no pair/piece obstruction can have x,y agreeing on all of C. Equivalently every recorded difference support from a marked obstruction must meet C.

### Sufficiency for support

Suppose C hits all recorded supports. Fix an observed separator profile a and two tuples x,y in its nonempty fiber (with C values reinstated). They agree on C, so their difference support misses C. Their pair/piece could not have been marked: every pair of hybrids for every j is present in S and in the same fiber. Thus the fiber is CLOSED under exchanging one piece's remaining coordinates between any two of its tuples.

Now choose arbitrary independently desired values from the fiber's projection on each L_j minus C. For every j select an actual tuple of that fiber realizing its desired value. Starting from any actual fiber tuple, successively exchange in the desired piece from its witness tuple using the verified hybrid closure. Each step stays in that fiber and fixes the specified piece without changing the others. After all pieces are installed the complete assembled tuple belongs to the fiber. This proves the fiber is exactly the Cartesian product of those projections (empty pieces have one empty value). The reverse inclusion was immediate. Therefore the original S is exactly the natural join over C of its projections on C union L_j, with the observed separator domain enforced. Holding the same C assignment for every projected subtable is essential.

### Sufficiency for additive recorded costs

In the cost version all hybrids of pairs sharing a C profile obey the rectangle identity as well. Within a fixed nonempty fiber choose a reference full tuple x^0. For each remaining piece j and its observed value v define the component cost difference c(x^0 with that piece replaced by v)−c(x^0); this replacement exists by the just proved product support.

For any full tuple x in the fiber, apply the rectangle identity to x and x^0 at one piece j. One hybrid is the replacement of only piece j in x^0; the other is x with piece j restored to its reference value. Thus the cost change between x and its hybrid with piece j restored is exactly the recorded piece cost difference, independent of all other piece values. Restore pieces one at a time and telescope. This yields

c(x)=c(x^0)+Σ_j [c(x^0 with piece j replaced by x's value)−c(x^0)].

All terms depend only on the shared separator profile and that piece. This is exact additive separation of the recorded cost vector. No assumption of independent actual private internal witnesses is needed: assemble the whole original tuple and look up its stored original witness, whose recorded cost is precisely the split sum. Conversely an additive conditional split necessarily satisfies all these rectangles, as in the necessity proof. This completes the equivalence.

This is stronger than using unary GAC, pairwise marginal independence or a heuristic sparse interscope graph; the actual obstruction bank exactly captures all possible forbidden recombinations for the stipulated partition.

## 2. Automatic separator acquisition and exact/approximate structural statements

The theorem reduces acquisition for the fixed desired partition to an ordinary finite hitting-set problem on the recorded actual difference supports. This is an equality of the admissible separator families, not merely a sufficient relaxation. If there are no witnesses, the empty separator already splits the table. If some witness contains no permitted coordinate, no permitted separator can realize that stipulated partition (a structural infeasibility certificate, not necessarily a target infeasibility certificate).

For a categorical coordinate i with at least two occurring possibilities, give it integer branch-cost

w_i = ceil(log_2 |D_i|),

or any other stated nonnegative structural price. Domain singleton coordinates never occur in a true difference support and need not be selected. The log weights are computed exactly by integer bit length; for a verified domain bound, branching over the selected coordinates C costs at most Π_i |D_i| ≤ 2^{Σ_{i∈C} w_i}. Use actual permitted domain values and table checks, not abstract unobserved profiles as asserted solutions.

Let M be the total number of witnesses (after any deduplication), and assume a permitted hitting comparator of total stated positive weight B_* exists. The usual weighted greedy set cover algorithm chooses a permitted coordinate maximizing newly hit witness count divided by its weight, removes those witnesses, and repeats. The resulting C has total weight at most H_M B_* ≤ (1+ln max(1,M))B_*.

For completeness the charging proof: at a stage with q still unhit witnesses, the comparator covers all q, so the sum of the comparator coordinates' counts of newly hit witnesses is at least q. Their total weight is B_*, so some available coordinate has gain/weight at least q/B_*. Greedy's chosen weight per newly hit witness is at most B_*/q. If it hits Δ such witnesses, charge its cost ≤B_*Δ/q ≤B_*Σ_{j=q−Δ+1}^q 1/j. Summing disjoint residual ranges gives the harmonic bound. Zero-weight allowed actions, if explicitly present, may first be applied free; log-domain weights on varying coordinates are positive. This is a deterministic polynomial approximation for the structural hitting problem, not a claim of exact optimal weight.

With log-domain costs, if the actual relation bank size is polynomial in physical N, and a comparator of total ceil-log domain cost O(log N) exists, the acquired separator cost is O(log²N). Thus conditioning all acquired separator variables is within deterministic quasipolynomial time, before the stipulated independent regional solves below. It is the explicit measured comparator that gives this bound. Merely having an explicit individual local table makes its observed separator profile count at most its own table size anyway; the purpose of these prices is to control the SHARED/global separator branching, not to pretend a single table lookup needs quasipolynomial effort.

An exact small-certificate search is also immediate: if every remaining witness has at most ell permitted coordinates, branch on one unhit witness and choose one of its coordinates, at most ell choices, decrementing a cardinality budget or positive integer cost budget. A depth-k budget search has at most ell^k branches and is exact (every valid separator must hit that witness). If it exhausts all branches within the budget, it excludes that budgeted separator comparator only, not necessarily a true target. General minimum hitting set is not asserted polynomial.

## 3. Rank-aware coset acquisition for actual binary affine labels

When the coordinates are actual binary affine readout IDs with verified GF(2) normal dictionary ell_i, a separator can instead be chosen as ALL actual labels whose normals lie in one pin span H (plus already fixed coordinates), and branching on H's phase costs at most 2^{dim H}. The hitting theorem remains unchanged on the actual coordinate difference supports; this paragraph gives a direct rank-sensitive acquisition rather than treating every label as independent.

Assume a comparator subspace H_* of rank k exists such that its contained actual label normals hit every recorded witness. Use the actual coverage gain (# witnesses hit) of the current H. At each rank-increasing step enumerate each actual unpinned normal a outside H and compute the gain from H+span(a), which adds all actual coordinate normals in the one coset a+H. Choose largest actual gain. Stop when all witnesses hit or a stated rank cap is exceeded (failure at cap is only a measured structural failure).

At any current H, the union span H+H_* contains at most 2^k−1 nonzero cosets beyond H. Every such coset with actual labels has a representative among the enumerated actual normals; adding it covers exactly that coset's coordinate IDs. Joining the comparator covers every remaining witness. Therefore the sum of the gains of these at most 2^k−1 available coset actions on the current unhit witness universe is at least the number still unhit (each is hit by at least one of the actions). Greedy hits at least a 1/(2^k−1) fraction of that number. For k=0 all necessary witnesses were already hit initially. Otherwise the identical harmonic charging/residual contraction yields acquired rank at most

(2^k−1) H_M.

This is polynomial marginal acquisition by actual membership tests, with no need to enumerate abstract unused directions. A comparator k≤log_2 log N+O(1) and M polynomial in N gives acquired rank O(log²N), hence conditional quasipolynomial phase branches. The argument does not claim submodularity on arbitrary spans or automatic small comparator; it uses literal coset coverage of the actual witness bank. For general categorical port maps not represented by these affine binary normal coordinates, use the weighted-domain hitting mode rather than assume a phase rank bound.

## 4. One global separator for a network of actual local tables

The acquisition theorem becomes especially useful for actual GAC/elimination factor networks with many shared state/port IDs. Let the global remaining actual categorical label ID set V be partitioned into desired regions R_1,...,R_t. This partition may come from an independently measured graph/port decomposition or any proposed regional backend; the theorem does not manufacture a universally favorable partition. Each original explicit factor table S_f on its actual distinct coordinate scope V_f inherits the nonempty pieces V_f∩R_j. Build its bad-hybrid/cost witness bank exactly as in Section 1 on those pieces, using ORIGINAL table tuples, and take the union of all these witnesses as sets of the SAME global actual coordinate IDs. A label shared among many local factors is one coordinate in this merged hitting problem, not copies.

A single chosen global C⊂V hits the merged bank iff for every original table f, its separator slice C_f=C∩V_f yields exact product fibers across those inherited regions (and additive recorded costs if requested). This is exactly the local theorem applied to each f; no local separator choices conflict because shared IDs are literal. In particular a global weighted-domain hitting acquisition conditions each shared coordinate just ONCE, and the rank-coset method pins all occurrences of a chosen actual normal consistently. The total witness count is at most Σ_f t_f |S_f|² with t_f number of its nonempty inherited pieces, polynomial in the explicit actual bank.

After acquiring C, branch on its actual assignments (or phase restrictions for the verified affine case). In a branch, if some local separator projection has no fiber, that branch is infeasible. Otherwise for each f replace its conditioned table by its exact projections on remaining scopes inside each R_j (or retain its separator-only constraint). These factors now lie wholly within separate regions. Every full combination of regional satisfying label assignments joins into one tuple of every original local table by the exact product fiber theorem, and any original satisfying assignment projects to regional assignments. Hence conditional feasibility of the full factor network is exactly the conjunction of independent regional feasibilities. Solve each using its own independently verified exact backend, such as local table elimination, matching or bounded-width DP; if one fails/unknown, do not claim global infeasibility unless it supplied an exact certificate. No exponential product of regional branch counts is needed, only the one shared separator branching and a sum of independent regional solve times.

In the additive recorded cost case each original factor contributes one separator-dependent constant plus its exact regional cost tables from the reference formula; sum all such constants once, and distribute actual unary material terms by their single region (or fixed separator value). Conditional optimum of a sum is the sum of independent regional optima, with exact original full tuple/witness lookup afterwards. For a measured actual resource DP, independently computed regional resource tables may be convolved to preserve the total resource; this is the earlier exact resource-backfill mechanism, not an assumption that min-cost choices independently satisfy a global quota.

This is an exact solution of the stated explicit factor model. Actual physical acceptance additionally relies on its verified target-coverage/existence equivalence, full material and private witness reconstruction, and all-row checking. Any other global hard constraints must be included among the modeled factors or explicitly handled: one cannot infer that independent regional label assignments satisfy omitted affine/global dependencies. For a knowingly relaxed paid model, any recovered actual physical word is checked directly and its paid owner semantics/legality must follow the separately verified backend. No splitting of physical owner atoms is inferred: if the original factor corresponds to one whole owner group, its factored constraints are all kept together or paid together unless an independently verified physical owner partition permits separate charges. The hitting separator conditions relation/cost semantics, not hidden row ownership.

## 5. Strict example of partition dependence in the actual positive chain macro

Use the previously verified growing positive monotone-chain macro with k actual state bits and unique private slack s_i=x_{i+1}−x_i, whose explicit support is

S={0^j1^{k−j}: j=0,...,k}.

Its proper positive logical rows, canonical force/complement chart, R=2k+2, V=3k+4 and physical 21-fold occurrence-cloud N_0=21R were already verified in the previous exact table-decomposition proof. Every state bit takes both values, so no unary GAC fix. This is an analytic easy YES control, not a hard-stock claim.

Fix a BIPARTITION L,R of the k coordinate positions and consider support-only separator witnesses. For any two distinct threshold tuples their actual difference support is one contiguous interval of positions I=[p,q]; outside I the values agree, inside it one tuple is all zero and the other all one. Both recombination hybrids are monotone iff the interval contains no adjacent pair with one coordinate in L and the other in R. Indeed if all positions of I lie on one side, both hybrids are original threshold tuples. If I contains a transition of side membership between adjacent positions, one of the two complementary hybrid patterns has 1 then 0 across that transition, and is absent. (A nonconstant side membership along an interval always has such an adjacent transition.) Thus every marked difference interval contains a crossing adjacency pair.

Conversely for EVERY adjacent crossing pair (i,i+1), choose the two threshold tuples with difference interval exactly these two positions (thresholds i−1 and i+1). This yields a marked witness support {i,i+1}. Therefore hitting ALL bad-hybrid witnesses is exactly hitting those crossing adjacency pairs, i.e. vertex cover of the subset of original chain edges crossing the desired partition.

If L is a prefix and R the remaining suffix with both nonempty, there is one crossing adjacent pair, and the minimum separator has size one (either endpoint). The exact hybrid bank detects the simple conditional join promised by the previous fiber theorem. If L consists of alternating positions and R the others, every original chain edge crosses; the minimum separator size is floor(k/2). A matching of floor(k/2) disjoint adjacent edges is a lower bound, and the even-position vertices give that cover. All variables here are binary, so size equals log-domain branch cost. This is a strict analytic example showing the acquired separator depends on the proposed global partition; even an easy source with only k+1 table profiles can have linear comparator for a poor alternating partition. The theorem automatically finds witnesses but does not promise every partition is favorable.

No physical owner payment lower bound or algorithm hardness is claimed from this example. No new raw inventory or optimizer rerun.

## 6. Summary

The exact hybrid witness equivalence converts a desired nonlinear table/region factorization into a literal hitting-set acquisition on actual differing coordinate supports, with conditional recorded-cost rectangles as needed. A shared global separator is acquired on common actual label IDs and verified exactly by the witness bank; thereafter independent regional backend optimization and original full tuple witness reconstruction preserve the stated model. Greedy log-domain or affine-coset rank bounds are conditional on a measured small comparator. No generic favorable separator/partition, automatic physical owner partition, arbitrary multi-profile factorization, or NP inclusion.