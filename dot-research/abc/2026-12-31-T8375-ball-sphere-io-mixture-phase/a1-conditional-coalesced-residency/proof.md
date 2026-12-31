# A1: joint resident-page placement with exact offline setup+linear coalesced IO, 2-approximation LP

This closes the previous coalescing bridge's intentionally omitted static resident-page optimization in the exact setup-plus-linear contiguous read model. Unlike the fixed-block overlap optimizer, conditional removal of resident pages needs a three-flag constraint, so the previous doubled implication cut alone does not suffice. A complementary-threshold rounding of an ordinary LP nevertheless gives the same offline factor two.

## 1. Model and exact conditional dilation formulation

Use finite files of fixed-size pages (the analogous finite span discretization works for continuous address intervals). Query q reads any legal contiguous page range at cost h_q+λ_q m for m pages, with h_q,λ_q>0. Pages fetched are retained through that query. Initial resident pages chosen globally cost s_p≥0, and zero incremental read when used. Additional fixed preexisting cache pages can be forced resident for zero incremental storage tariff. Each item precision level h requires a prescribed cumulative page set B_{i,h}, nested with level zero initially known, and gives a reliable nested score interval; exact at top. Queries have nonnegative weights w_q. Fix exact deterministic semantic comparison/top-k transcripts for a finite training workload.

The previous interval geometry proved that for a required missing-page set R, exact minimum arbitrary contiguous read cost is h+λ|R|+Σ_gaps min(h,λg), or zero if R empty. Equivalently it is λ times length of the union of virtual right-dilated required page spans [p,p+1+h/λ], summed over independent files. Virtual endpoints may lie beyond file ends; they represent setup tariff, not physical out-of-file reads. Retaining resident pages simply removes them from R before dilation; an optimal actual read may still span their addresses if that saves setup.

For each q/file partition the virtual address union at all page dilation endpoints into finite elementary segments e, with price c_{q,e}=λ_q times segment length. Each page p has an explicit segment set D_{q,p} comprising its right dilation. Represent any missing-page union exactly by the union of these elementary segment sets (common overlap charged once).

Use binary flags:

    x_p         page p is globally resident,
    u_{q,i,h}   query q claims its level h of item i certified available,
    v_{q,e}     virtual elementary segment e covered by query q's missing reads.

Require stage prefix chains u_{q,i,h+1}≤u_{q,i,h}. For every p∈B_{i,h} and every e∈D_{q,p}, impose the conditional constraint

    u_{q,i,h} ≤ x_p + v_{q,e}.

This is precisely the logical condition: if that stage is available and the required page is not already resident, pay for the virtual dilation of that missing page. No condition is needed when the page is resident. All such links are uniform known finite data.

For every exact required order (i,j) of the reference semantic transcript, use the earlier monotone forbidden-level clauses

    u_{q,i,a+1} + u_{q,j,b+1} ≥1

for maximal forbidden pairs (a,b), interpreted as unary if one endpoint is at top level. For an unordered top-k semantic request use exactly true selected-vs-outsider pairs; internal heap comparison transcripts are not necessary unless their outcomes affect the actual semantic control flow. Offline final levels certifying all these inequalities preserve the entire supplied reference trajectory under independent sound intervals. Stage claims may be less than what actual fetched pages allow; additional information never invalidates a certificate.

The objective is now entirely nonnegative unary,

    F = Σ_p s_p x_p + Σ_q w_q Σ_e c_{q,e} v_{q,e}.

This is an **exact Boolean reformulation of the joint physical offline resident-page and arbitrary contiguous read optimum**.

Proof: any feasible actual joint design gives resident flags, achieved levels, and choose exactly the virtual union of required missing pages for these levels. The exact interval formula says its virtual read tariff is ≤ its actual paid read tariff (it could remove unnecessary reads and optimally merge). All conditional and semantic clauses hold. Conversely any Boolean solution defines resident pages and claimed level prefixes. For every required missing page, every segment in its virtual dilation must be selected. Take the union of missing pages required by the claimed prefixes and read it using an optimum actual contiguous grouping from the gap formula; its cost equals the virtual union and hence ≤ the solution's selected segment tariff. All claimed stages are then achieved, and all semantic outputs remain certified. Thus the two optimum values coincide, even though extraneous selected virtual segments or fetched gap bytes may reveal additional information.

This handles conditional resident-byte/page subtraction correctly. It is not valid to simply subtract the resident pages' *own* virtual coverage from the old union, because other missing pages may also cover those segments.

## 2. Ordinary LP and complementary-threshold rounding

Relax all flags to [0,1] with the same linear constraints and positive objective. Its optimum LP≤OPT. The conditional u≤x+v constraint is ternary and cannot simply be treated as an implication; we use a single complementary random threshold rather than the previous doubled cut proof.

Round every stage flag u at threshold 1/2. The prefix implications, fixed unary constraints, and all positive binary ORs survive. Select a common t∈(0,1/2); round

    x_p to 1 iff x_p ≥ t,
    v_{q,e} to 1 iff v_{q,e} ≥ 1/2−t.

Every conditional constraint survives: if its rounded u=1 then original u≥1/2, so x+v≥u≥1/2. It is impossible to have both x<t and v<1/2−t. If rounded u=0 the constraint is vacuous. Thus every threshold choice gives a genuine Boolean joint design.

For uniformly random t∈(0,1/2),

    Pr[rounded x_p=1] = min(1,2x_p),
    Pr[rounded v_{q,e}=1] = min(1,2v_{q,e}).

Every objective coefficient is nonnegative, so expected rounded cost ≤2 LP. The rounded stage flags have no cost. Enumerate the finite threshold breakpoints x_p and 1/2−v_{q,e} that lie in (0,1/2), and choose a minimum-cost plan from all open intervals between successive breakpoints (including endpoints 0 and 1/2 as delimiters). The rounding assignment is constant on each open interval, and the expected bound ensures one achieves cost ≤2 LP. This gives a deterministic polynomial two-approximation to the exact joint offline coalesced-read resident design by ordinary linear programming and finite breakpoint scan.

There is no half-integrality assumption here. This is why separate complementary thresholds are useful: applying one uniform 1/2 threshold to x,v could violate a conditional constraint when u≥1/2 but both x,v<1/2.

## 3. Actual online same-semantics execution after joint placement

For the resulting resident page set, each new query sees a known fixed initial cache. Apply the earlier **actual tiled interval-read semantic certificate** algorithm, not reoptimized final union charges. Its expected read tariff is ≤4 times offline optimum arbitrary interval-read certificate for the same actual query and resident set under an independent random shift; deterministic tile strategy gives ≤6. Both factors hold for genuine integer page alignment, arbitrary fixed resident page pattern, and exact semantic trajectory with overlapping required level ranges.

For the finite training workload, the static rounded joint design gives storage plus *minimum offline* query read costs ≤2 OPT. Combining actual online runtime certificate policy, paying the resident tariff once, yields

    expected combined cost ≤ 8 OPT     (fixed workload independent of shifts),
    deterministic combined cost ≤ 12 OPT.

For unseen queries the fixed-resident runtime 4/6 read guarantee still holds for the actual requested semantic transcript under its assumptions; joint storage generalization from training is separate. The bounds are ratios of explicitly selected fixed setup+linear transfer and resident tariffs, not Recall@k, wall-clock latency, nonlinear request scheduling, dynamic eviction, variable coalescing or cross-query moving cache cost.

Thus the practical theoretical pipeline is: use observed exact semantic reference requests and sound score hierarchy, solve a conditional coverage LP to choose baseline resident physical pages, then use actual aligned tile reads with the online certificate policy. This can optimize real logical read/page/byte price proxy and preserves exact output IDs, but no production deployment result is claimed.

## 4. Independent exact physical controls

The verifier creates true rational normalized unit vectors and queries with actual coordinate-rounding nested score hierarchies and affine offsets. It declares finite overlapping nested page layouts for each level and actual top-k reference outputs. For each feasible joint resident/level assignment it independently computes arbitrary interval-read optimum by grouping DP over actual required missing pages and compares to the conditional virtual segment coverage objective. Independently enumerate all resident subsets and per-query levels for true integer OPT.

An exact rational two-phase simplex (integer BigInt fractions throughout) solves the LP in each small bank, checks primal constraints and rational optimum objective, then enumerates all complementary-threshold intervals and verifies every resulting Boolean joint plan. Additional arbitrary feasible non-half-integral fractional vectors and convex mixes exercise the general threshold proof beyond optimum vectors. The weighted average rounding tariff is computed exactly across all threshold intervals and checked against twice the actual fractional objective.

MATCH:
- 40 true quantized physical score banks; exact LPs for those plus one separate true fractional triangle bank.
- 1,066 variables and 4,775 constraints across the 40 main banks, 758 exact simplex pivots in total.
- 22,400 independent physical offline resident/level states, 15,568 DP-vs-conditional-virtual coverage equalities.
- 12 main banks with fractional optimal LP vectors; 320 extra arbitrary fractional banks and 1,491 extra threshold plan checks (1,532 total).
- Actual unit-axis three-pair query triangle with far-apart fixed pages: integer cost 2, exact LP 3/2, rounded cost 3. Maximum observed rounded-vs-true integer optimum ratio two across these finite controls.
- 28,804 assertions. Exact score geometry and synthetic page tariff controls, not a measured production result.
