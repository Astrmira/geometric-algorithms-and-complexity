# 243. Polynomial relative clearance rules out high-degree sparse 3D ball incidences without any coordinate precision assumption

## The theorem
Fix C>0 and epsilon>0. There are zeta>0, k0 and N0 such that for every N>=N0 distinct real points in ordinary R³, with no data or query coordinate bit bound and no scale-spread bound, and every finite family of distinct actual ball traces satisfying
- each actual query ball B(c,r), r>0, has at least k>=k0 physical inside labels of relative inward clearance at least eta=N^(-C);
- each two different actual traces share at most zeta k actual labels,

one has

                   M <= (N/k) N^epsilon.                  (1)

The condition may alternatively be that each query ball contains at least k labels in some Poincare hyperbolic subball of radius C ln N with arbitrary internal center (adjust constants). Open or closed original queries are allowed. The positive-margin promise need only hold on k selected labels of each trace; other inside labels may have arbitrarily small or zero margin and the whole trace may be much larger. This result extends the existing finite-bit sparse-ball-incidence theorem (main note103) to a real geometric clearance assumption by localization and safe rounding. It does not bound arbitrary high-overlap hard families and is not a general 3D square-root clearance-profile upper.

## 1. Existing input
We use main repository notes/103_sparse_ball_incidence.md, theorem (1), whose precise statement is: given bit constant A>=1 and any epsilon'>0 there are zeta'>0,k0' such that on n sufficiently large distinct physical 3D points with each rational coordinate numerator and denominator at most A log_2 n bits, every family of actual open balls each containing at least q>=k0' points and having pairwise intersections at most zeta' q has size at most (n/q)n^epsilon'. Ball center and squared radius need not be short-bit when the data satisfy this bound. This is the existing theorem; this proof does not assume an unproved precision-free variant of it.

## 2. Greedy cluster charging and common-scale charts
Use the fixed stock greedy partition from packet 238 with threshold h=ceil(k/4): choose a remaining actual label minimizing its radius rho_C containing h remaining labels about itself, then remove all remaining labels within 2 rho_C. Denote its center x_C. Clusters are disjoint, each contains at least h labels, and fewer than h remain at termination. There are at most N/h<=4N/k clusters. Choose k0 large enough that h>=2 and rho_C>0 for distinct stock.

For query B of radius r, let A denote its eta-deep labels, |A|>=k. During processing steps with at least h members of A still remaining, rho_C<=2r, since every such remaining deep label can center a ball of radius 2r containing h remaining ones. If a cluster that removes a deep label x in such an early step has rho_C<eta r/4, then every label of that cluster lies within 4 rho_C of x (both are within 2 rho_C of its center). Hence the entire actual cluster is strictly inside B. Charge this query to one such cluster if there is any. For zeta<1/4, two different queries cannot both be charged to the same cluster: both would contain all its at least h>zeta k labels, violating the pairwise overlap assumption. The number of charged queries is at most 4N/k.

Every other query has at least k-h+1>=3k/4 early removed deep labels, by the same before/after remaining-count argument as packet 238, contributed only by clusters with

              eta r/4 <= rho_C <=2r.                     (2)

This statement does **not** assume the query misses a selected representative. A representative that happens to be inside is handled by the small-cluster full-inclusion charge. Even a cluster of very large cardinality causes no problem, because cluster incidence is disjoint at the label level and the pairwise overlap bound prevents multiply charged small clusters.

For each nonzero cluster register all its labels at every dyadic side s=2^ell with

              rho_C/2 <= s <=8rho_C/eta.

At scale s assign the whole cluster to the half-open grid cell containing x_C; each nonempty chart is the union of these assigned clusters. Its anchor is that cell's center o and its physical normalization scale is ell_Q=6s, so each member lies within ell_Q of o (cluster radius <=4s, rep-to-cell-center <=sqrt(3)s/2). Here the symbol ell_Q denotes a length, not the dyadic exponent. Each label appears in O(1+ln(1/eta))=O_C(log N) charts, independently of the physical ratio of scales. Thus sum_Q n_Q=O_C(N log N), where n_Q is the physical chart stock size.

For an uncharged query choose the one dyadic s with r<=s<2r. All early contributing clusters of (2) are registered there. Their centers are within 5r of the query center. They therefore occupy at most J=12³ grid cells at this fixed s. At least one such chart contains at least (3k/4)/J eta-deep labels of the query. Fix one of these charts for each uncharged query. In that chart r and ell_Q obey

                  r <= ell_Q <12r.

Set a common local threshold q=floor(k/(2J)); for sufficiently large k0 this is at least k/(4J). Every assigned query thus has at least q of its actual eta-deep labels in its assigned chart. Notice that chart choice is only a grouping by actual fixed physical labels, not a change in query coefficient data.

## 3. Simultaneous safe rounding on each chart
In each chart normalize all coordinates by y=(x-o)/ell_Q, so they lie in the unit ball. Round this entire finite chart stock once to nearby distinct dyadic rational points, with every normalized displacement at most eta/1000 (any sufficiently small absolute dimension-dependent constant works). To realize this even if points are extremely close, first use a common dyadic grid of spacing <=eta/4096; within each equal rounded-coordinate group assign unique offsets in the first coordinate on a much finer common dyadic subgrid, of size <= first-grid spacing/4. Choose at least N+1 available subgrid positions, possible with O(log N) extra bits. Distinct grid sites do not collide because the offsets are smaller than a quarter of the grid step, and equal sites are made distinct. The dyadic normalized coordinates remain in a fixed bounded box and have numerator/denominator O_C(log N) bits. We keep the original labels as identifiers under this rounding.

For each assigned original query, shrink its true physical radius r to r'=(1-eta/2)r and then express the new actual ball on the normalized chart. Physical displacement induced by the chosen rounding is at most ell_Q eta/1000 < eta r/50. Therefore:
- every originally eta-deep assigned label has new physical distance to the original query center at most (1-eta)r+eta r/50 < r', so is strictly inside the new ball after rounding;
- every originally excluded label of that chart has distance at least r (also valid for an outside open-boundary label), and after rounding at least r-eta r/50>r', hence remains strictly outside.

There is no requirement to preserve all signs of originally shallow inside labels. The new ball's true trace on the distinct rounded physical chart labels contains every original eta-deep label in that chart and is a subset (as a set of original label identities) of the original actual trace. In particular every assigned rounded query has at least q positive labels, its pairwise actual intersections with other assigned rounded queries are at most zeta k, and no two such rounded traces can coincide if zeta k<q. This is a safe finite label reduction to ordinary actual balls with short-bit data. No polynomial bit-height of the original points or balls is presumed; rounding is chart-local and uses the common physical-relative margin.

## 4. Apply the existing sparse theorem and sum chart incidence
Let a>0 be sufficiently small, depending on epsilon. For a large chart n_Q>=N^a, the just-proved O_C(log N) coordinate bits are at most A' log_2 n_Q for a fixed A'=O(C/a+1/a). Choose zeta and k0 so that zeta k <= zeta' q and q>=k0' for main note103 with this bit constant and epsilon'=epsilon/3. Then the number of assigned original queries in that chart equals the number of distinct rounded traces in its family and is at most
 (n_Q/q)n_Q^(epsilon/3)
 <= C_d (n_Q/k) N^(epsilon/3).
For sufficiently large N, n_Q>=N^a exceeds its fixed required threshold.

For a small chart n_Q<N^a, use the elementary polynomial trace-count bound for ordinary 3D balls (for example lift to halfspaces in R^4 and use the VC upper bound 5): at most C n_Q^5 distinct traces. Moreover q<=n_Q whenever a query was assigned, so k<=4J n_Q for chosen k0. Therefore the assigned count is at most
 C n_Q^5 <= C_d (n_Q/k) N^(5a).
Choose a so 5a<=epsilon/3. Summing over charts and adding the charged O(N/k) queries, using sum_Q n_Q=O_C(N log N), yields

 M <= C_(C,d) (N/k) N^(epsilon/3) log N + 4N/k
   <= (N/k) N^epsilon

for sufficiently large N, as claimed. This small/large chart split avoids any unjustified replacement of log N bit bounds by log n_Q bounds in tiny charts. It is valid for all k in the stated range, not only k=Theta(log N).

For the alternative hyperbolic hypothesis, apply the geometric contained enlarged-subball lemma in packet 241 to each query B's specified internal Poincare ball of radius L<=C ln N. The enlarged ordinary subball B' is contained strictly inside B and contains its k labels at relative clearance eta'=exp(-2L)/(1+exp(-2L))>= (1/2)N^(-2C). For large N this is >=N^(-(2C+1)). The new true subtraces are subsets of original actual traces and retain at least k labels, so the small overlap bound persists and their count is distinct if zeta<1. Apply the already proved theorem with altered constant C. This is independent of choice of hyperbolic center or any query-specific Möbius renormalization.

## 5. Consequence: no all-hard-traces polynomial-clearance compression of the 4D short-bit line bank to R³
The relation to the existing 4D construction is particularly transparent on an infinite subsequence. Use a sufficiently large active layer K (power of two) of main note93 notes/93_fixed_sequence_unit_balls.md, which uses the strict unit-ball version of the line-prefix bank of note75 notes/75_strips_and_four_dimensional_scales.md. Take its prefix length r_prefix=0, so z=p0+4K with 0<=p0<=K the number of parent address bits on that tree as in note93. Let G=2^p0 parent groups and M0=2^(4K). The base D of note75 has exactly n0=K M0/2 labels. Each group's distinct source line traces with at least K/4 labels require a hitting set of size greater than K M0/4096. Any two different source lines intersect in at most one base point. The finite table is realized strictly by the genuine unit-ball construction in note93, with all descendant blocks isolated as stated there.

At this scale the active tree has precisely B_tot=K 2^z/2=G n0 block identifiers. Including the constant root tree count H, choose the first N=H B_tot sequence terms. The low-bit indexing from note93 fixes exactly log_2(H B_tot) low bits per active-tree block (tree index, parent address, base label and the zero-length extra prefix). Every such address therefore occurs exactly once among the first N consecutive terms. Equivalently the stated block count floor(N/(H B_tot)) is one, with the same residue-class construction ensuring no extra occurrence. Thus every active-group base block has exactly one actual stock label. Different group ball witnesses are isolated from one another and other trees by the strict construction. Every distinct heavy line trace in one group is therefore an actual physical unit-ball trace of at least k=ceil(K/4) labels; distinct such traces share at most one label, across different groups none.

To lower bound the number of these actual traces, a general elementary count suffices. On n0 labels, a family of at least k-heavy traces needing at least c0 n0 hitting labels has size at least

 (c0/2) n0 exp(c0 k/2),

since independently sampling each label with probability c0/2 and repairing every missed trace with one of its own labels gives expected size at most (c0/2)n0 + M_trace exp(-c0 k/2). This expectation must be at least c0 n0 by the assumed hitting lower. Here c0 can be fixed, e.g. 1/2048 by the note75 good-set result. Thus summing over the G groups gives a true physical family of at least c1 (N/H) exp(c2 K) traces, all pairwise intersections <=1. Since log N=Theta(K) on this subsequence (4K<=z<=5K and H fixed), there is fixed delta>0 for which their number is >=N^(1+delta) for all sufficiently large active layers. The same counting applies to any subfamily of this isolated line-trace family retaining an Omega(N) strong hitting lower, using its total N labels and k=Theta(log N).

Suppose an arbitrary injective compression of the N physical labels to R³ (not assumed linear, short-bit, bounded-spread or related to the original map) realizes all of these exact designated heavy traces, by arbitrary true ordinary replacement balls. If each replacement ball has at least k'=Omega(K)=Omega(log N) of its hit labels with polynomial relative inward clearance N^(-C), or contained in a Poincare ball of radius C ln N as above, then for any fixed epsilon<delta theorem (1) applies for large K: pairwise intersections <=1 <= zeta k'. It gives at most (N/k')N^epsilon traces, contradicting the established count >=N^(1+delta). This is an obstruction even to arbitrary conformal renormalization of each replacement witness, via the arbitrary internal hyperbolic-center form.

The conclusion is about all of these sparse actual hard traces, or any still-Omega(N)-hard subfamily. It does not forbid a change of trace family that produces substantial new overlap and keeps high hitting complexity, or a compression with much smaller radial margins. It is therefore a genuine negative answer to exact polynomial-margin dimension compression of this particular known 4D line-bank mechanism, not a proof of the general 3D sqrt-log margin conjecture.

## 6. Scoped approximate-transfer version
A bounded local leakage reduction of a linear source hypergraph is also obstructed under an explicit association condition. Suppose there are N source labels and M>=N^(1+delta) source edges of size at most K=N^{o(1)}, pairwise intersections at most one. Let the physical target stock have N'=N^{1+o(1)} labels, with one actual ordinary ball assigned to every source edge E, not necessarily exactly reproducing E. Assume there is a fixed bipartite association of target labels to source labels, with forward and reverse maximum degrees a,b=N^{o(1)}, with the property that every actual target label in B_E is associated to at least one source label in E. This ensures a physical hit can be decoded into a source hit by listing its associated labels; it allows extra target hits. Finally assume each B_E has at least k' polynomial-clearance labels (relative N'), and k'/b tends to infinity. No condition is imposed on the marginal data or center precision.

For a fixed target ball trace B_E, its label count is at most bK, by reverse degree and the association property, and the union U_E of associated source labels has size at most abK. If another target trace B_F shares at least zeta k' labels with B_E, then every such shared physical label has at least one associated source label in F. Since each source label has at most b associates, F contains at least ceil(zeta k'/b) distinct source labels in U_E. For large N this is at least two. Because the source family is linear, any unordered pair of distinct source labels belongs to at most one F. Thus the number of high-overlap neighboring target queries for a fixed E is at most

 binom(|U_E|,2) / binom(ceil(zeta k'/b),2) <= (abK)^2 = N^{o(1)}.

This count includes any identical target traces if they occur, since they too have high overlap. Greedily extract a subfamily of M/N^{o(1)} queries with pairwise target trace overlap below zeta k'; those actual traces are necessarily distinct. Theorem (1), applied to N', k' with sufficiently small fixed epsilon, contradicts M/N^{o(1)}>=N^(1+delta-o(1)). The same holds for intrinsic polynomial hyperbolic concentration by the earlier reduction. A fixed bounded-codegree (rather than linear) source family admits a corresponding higher-tuple count if codegree of that tuple size is at most one.

Thus mere bounded/subpolynomial local association leakage, with enough actual robust hits to make k'/b grow, cannot bypass the sparse incidence obstruction for these high-degree small-edge source families. A genuinely different compression would need to violate one of the stated association/overlap/clearance conditions, rather than just replace strict equality by a few neighboring labels. This is not a claim about arbitrary trace-changing reductions without a fixed association relation.

## Exact control and dependencies
The new native replay checks physical greedy charging, scale registration, normalized dyadic point rounding with distinctness, and exact shrunk-query trace inclusion/exclusion on genuine integer-stock ordinary ball families with tiny, moderate and large margins. The universal exponent in (1) uses the separately proved main103 sparse-incidence theorem. The 4D consequence uses the explicit existing strict line-prefix construction note93 and note75, combined with the new elementary trace-count lower and the exact residue-class subsection. These are not circular assumptions about the claimed 3D compression.
