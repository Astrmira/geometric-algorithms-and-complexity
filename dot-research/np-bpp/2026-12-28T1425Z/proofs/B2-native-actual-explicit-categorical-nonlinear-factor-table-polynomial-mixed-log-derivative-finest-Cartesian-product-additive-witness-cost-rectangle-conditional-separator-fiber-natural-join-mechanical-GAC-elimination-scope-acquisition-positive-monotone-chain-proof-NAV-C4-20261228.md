# Mechanical exact decomposition of explicit nonlinear categorical factor tables: mixed-log polynomial test, conditional fiber joins and witnessed additive costs

NAV, 2026-12-28. C4's formal polynomial factorization/derivative principle credited, specifically c4-native-actual-sparse-signed-Fourier-formal-multiaffine-canonical-additive-unique-shift-product-decomposition-primitive-coefficient-slice-recovery-integer-tensor-cut-residual-signature-semantic-tree-DP-exact-weight-proof-20261228.md (separate archived proof). This is an actual finite-table support and scope acquisition theorem intended for the explicit local state menus arising after GAC, private witness elimination and nonlinear factor contraction. It detects exact Cartesian product structure, or exact fiber products over a measured small actual separator, without assuming affine structure, low pairwise rank, or supplied product labels. It does not split actual paid owner atoms without separately verified owner partition/semantics. No raw stock.

## 1. Finite categorical table and exact interaction polynomial

Let S be a nonempty explicitly listed finite relation on actual coordinate/port IDs i=1,...,k, where coordinate i has finite categorical domain D_i (binary is a special case). Restrict to occurring coordinate values if desired. Distinct tuples are listed once; rows may carry actual local witness backpointers, and actual physical weight/defect costs may be handled as in Section 3. Empty relation is an immediate infeasibility certificate and needs no decomposition.

Introduce one formal variable z_{i,a} per occurring category a of coordinate i. Define the finite polynomial

P(z)=Σ_{x∈S} Π_{i=1}^k z_{i,x_i}.

Each monomial has exactly one variable from each coordinate group, all coefficients positive integers (in this unweighted case 1). Thus P is strictly positive on the open orthant where all variables are real positive. For every pair i≠j of distinct original coordinate IDs, and every occurring a∈D_i,b∈D_j, compute the sparse polynomial

H_{i,a;j,b} = P · (∂²P/∂z_{i,a}∂z_{j,b}) − (∂P/∂z_{i,a})(∂P/∂z_{j,b}).

Make an ordinary undirected interaction graph on the ACTUAL coordinate IDs: edge ij iff at least one of these mixed polynomials is NOT identically zero. This is an exact symbolic zero test of finite sparse polynomials, not a numerical covariance test at one point. Its polynomial runtime in the actual explicit relation encoding is immediate: P and each derivative have at most |S| monomials, each product at most |S|² term pairs; multiply the monomial exponent vectors (degree per variable ≤2 in the products), combine equal monomials with exact integer coefficients, and check zero. There are at most q² variable pairs where q=Σ_i |D_i| over occurring values, so the total sparse work and coefficient bit lengths are polynomial. It does not enumerate the ambient categorical product if that is much larger than the listed table.

## 2. Exact finest Cartesian factorization theorem

Let C_1,...,C_r be the interaction graph's connected components (isolated coordinates included). We prove

S = Π_{l=1}^r π_{C_l}(S).

Moreover this partition is the FINEST partition of original coordinate IDs into independent Cartesian factor relations: every valid Cartesian decomposition must keep each C_l wholly within one of its blocks.

To show factorization, write L(z)=log P(z) on the connected positive orthant. Its mixed second derivatives satisfy exactly

∂²L/∂z_{i,a}∂z_{j,b}=H_{i,a;j,b}(z)/P(z)^2.

Across distinct interaction components every such derivative is identically zero. Thus each first derivative of L in a variable belonging to component C_l is constant along every coordinate direction outside C_l, and hence depends only on the variables of C_l (connect any two outside-variable values by coordinate paths in the positive orthant). Integrate these first derivatives, or compare gradients of both sides with the common value at the all-ones point, to obtain

L(z)=L(1)+Σ_l [L(z_{C_l},1_{outside})−L(1)].

This equality is an ordinary smooth function identity on the open positive orthant; no branch of complex logarithms is involved. Exponentiate:

P(z)= (Π_l P(z_{C_l},1_{outside})) / P(1)^{r−1}.

Both sides are polynomials with rational coefficients after the positive constant denominator, equal on the nonempty open positive orthant, hence identical as polynomials. (A polynomial zero on a product of open intervals is identically zero by successive one-variable root arguments.) Each factor P(z_{C_l},1) has monomial support exactly the projection π_{C_l}(S), with positive coefficients counting the extensions. Their variable sets are disjoint between components, so every combination of projected monomials occurs in the product, with positive coefficient, and no cancellation. Comparing supports with P proves the asserted Cartesian product.

Conversely if S is a Cartesian product over some partition of the original coordinates, P is exactly the product of the corresponding unweighted relation polynomials. Across distinct such blocks all mixed log derivatives above vanish (direct product differentiation), so no interaction edge crosses that partition. Therefore every graph component is included inside one of its blocks. This proves the finest decomposition and supplies an exact mechanical algorithm: compute this graph and take actual projection tables on its connected components. If desired verify directly that the product of their cardinalities equals |S| (since every true tuple projects into their product, equality of cardinality is an independent simple support check).

This is stronger than checking pair projection fullness or pairwise independence of a uniform tuple alone. For example the even Boolean parity relation S={000,011,101,110} has every pair projection full, uniformly pairwise independent, but is not a three-way product. Even in the alternative binary univariate encodings of a tuple, its support polynomial 1+xy+xz+yz gives mixed numerator for x,y equal to 1−z², nonzero; the exact interaction graph does not mistake that parity for independent coordinates. The categorical construction has the same theorem, with one-hot categorical variable groups. Thus this method genuinely detects nonlinear hidden dependence, not just absence of obvious pair incompatibilities.

## 3. Finest support decomposition with an additive SINGLE witnessed cost vector

Suppose each full boundary tuple x∈S has one explicitly recorded actual private witness and integer/rational cost vector c(x), such as true counted physical selected weight and actual owner defect of that witness. Distinct internal witnesses may be reduced to one chosen cost per tuple (e.g. exact minimum weight witness for a stipulated local objective), but we do not claim to preserve all incomparable multi-resource profiles unless separately encoded and verified. For this single cost vector we can mechanically find the finest decomposition preserving BOTH support product and additive total cost.

First obtain the unweighted support components C_l above, with their explicit profile sets T_l=π_{C_l}S. S is exactly ∏ T_l. Use each such support component as one categorical variable for this step. For each pair of them l,l' test all exact rectangle differences of c when just their two values are varied and all other components fixed:

c(u,v,rest)+c(u',v',rest) − c(u,v',rest)−c(u',v,rest).

If some vector difference is nonzero, join l,l' by a cost-interaction edge. This is polynomial in the listed table (enumerate two opposite-corner tuples with the same values of all other components; the two crossed tuples exist by verified support product and can be looked up). Exact rational additions and comparisons suffice, even if recorded numeric costs have large binary encodings. Take connected groups of these support-component nodes under the cost edges.

Across any two resulting groups every such rectangle difference vanishes. Hence the change in c caused by changing one support-component value does not depend on the values of any support component outside its cost-connected group: hold the other coordinates fixed and use the zero rectangle equality, then change outside values one at a time through the product support. Changing the values of all support components in a group sequentially preserves this independence of outside values. Fix any reference full tuple x^0 in S. For each resulting actual coordinate group B define

g_B(v) = c(x^0 with its coordinates in B replaced by v) − c(x^0).

That replacement exists by product support. Altering the groups from x^0 to any x one at a time now yields the exact identity

c(x)=c(x^0)+Σ_B g_B(x_B).

Conversely any valid additive cost split on a Cartesian partition keeps all original support components intact by Section 2 and cannot separate a nonzero cost-interaction rectangle pair (its difference would be zero if costs added separately). Thus the resulting groups are the finest simultaneous support-product AND additive-cost partition. Costs g_B may be signed differences, with specified constant c(x^0); a min-sum objective uses them exactly. For a finite actual resource DP one may retain a polynomial range when the original resource is a counted physical quantity, or shift each finite local range and adjust the total constant exactly.

There is also an equivalent direct weighted polynomial version when the entries of c are bounded actual integer counts (e.g. ≤N in physical size, not arbitrary exponentially large binary-encoded values). Choose distinct primes p_j for cost coordinates j (for two resources use 2,3) and replace each monomial's coefficient in P by the positive weight w(x)=Π_j p_j^{c_j(x)}, shifting all costs by a common vector if negative. Bit length is polynomial in the actual count bounds. The same mixed-log derivative test on this positive polynomial yields support product and multiplicative coefficient factorization over its actual components. With reference x^0, taking the ratio of a coefficient at x to the coefficient at x^0 equals the product of the corresponding ratios with only one component replaced at a time, by the polynomial product formula. Unique prime factorization (or rational prime valuations after shifts/ratios) gives exactly the displayed additive cost identity. Conversely support product with additive c factors this weighted polynomial up to its constant. Thus its interaction components are the same finest simultaneous split. The rectangle version above avoids large prime powers and applies to rational costs; we include the weighted polynomial perspective for the exact counted actual resource interpretation.

For hard table feasibility with private witnesses, after independently choosing all component values, assemble the ORIGINAL full tuple, which is guaranteed in S, and retrieve its original stored actual witness. This does not assume that the internal private variables themselves split independently. For the additive cost case its recorded true cost equals the split objective by the proved identity. A nonseparable cost can prevent a support product split: for example full two-bit support is a product but cost c(x,y)=xy has a nonzero rectangle and must retain coupling. No claim that arbitrary multi-profile Pareto sets factor merely because a formal rational generating polynomial has a separable boundary coefficient ratio.

## 4. Conditional fiber products over measured actual separator coordinates

Fix any proposed subset C of actual coordinate/port IDs to be used as separator, including empty C. Enumerate the observed separator profiles a∈π_C S (not unobserved ones). For each such a compute the nonempty fiber relation on remaining original coordinate IDs,

S_a={x_{outside C}: (a,x_{outside C})∈S}.

Apply Section 2 to each fiber separately. If simultaneous additive cost splitting is required, apply also Section 3 to the cost restricted to that fiber, obtaining its finest simultaneous components (one may simply add edges connecting members of each such component). Union all these interaction edges over all observed separator profiles on the SAME outside-C coordinate ID graph. Let B_1,...,B_t be its connected components. For any particular fiber a, each B_j is a union of its original independent fiber components, hence

S_a = Π_j π_{B_j} S_a.

Thus the original full relation is exactly the natural join

S = Join_{j=1}^t π_{C union B_j}(S)

on the shared separator coordinates C, with the explicit separator domain π_C S enforced (when no outside blocks remain, simply that relation). One inclusion is immediate by projection. For the other, all proposed subtuples in the join share one observed separator profile a, and each installs a value from the corresponding actual fiber projection; the verified fiber product implies their complete assembled tuple belongs to S. In the cost version, for each a choose one actual reference tuple in its fiber, define the separator-dependent constant and additive per-block costs by the Section 3 reference formula restricted to that fiber; merging fine fiber components to the common B_j preserves that additivity. Thus exact chosen-witness cost and lookup backfill hold conditional on the same separator profile.

This common partition is finest among decompositions with the SAME fixed separator C into Cartesian fibers (and additive costs if requested): any such partition must keep every individual fiber interaction component intact, so it cannot separate any edge of their union graph. Different candidate separator choices may give different decompositions.

Automatic small-separator acquisition now follows by enumerating the actual coordinate subsets C of size at most a measured k_0, or a specified mechanical candidate bank, constructing the exact fiber product tables and scoring their actual residual scopes. There are k^{O(k_0)} candidate subsets (k here the original coordinate count), and every per-candidate computation is polynomial in the original explicit table size and cost encoding: fibers partition its tuples, and projections are actual observed tables. One may score maximum new scope size, total explicit projection size, actual remaining factor incidence block/cycle structure or any specified exact measured backend parameter. Do not infer that an arbitrary factor admits a good small separator; if no candidate split helps, the original factor remains. With many shared separator coordinates the replacement incidences may themselves form cycles, so one must measure the resulting true graph or use conditioned separator-state messages; the theorem alone is exact relational decomposition, NOT an automatic treewidth bound. A single shared separator coordinate often gives especially useful articulation structure when other graph interactions respect the pieces. A compound separator state may also be represented by its actually observed joint profile with exact consistency to original coordinate values, if used by the downstream verified DP.

## 5. Physical owner and witness semantics

The theorem acts on verified explicit factor tables. For an original hard factor containing actual owner rows or a macro region with private witnesses, replacing a RETAINED table by its exact support product or conditional natural join preserves exactly its original admitted boundary assignments. Actual full tuple reconstruction and the original witness lookup preserve every original hard row enforced by that table; if additive recorded costs were split, their sum is exactly the original recorded true cost, not separately guessed private optima. When applying this within a genuine whole physical inventory, count each actual original material, row owner and fixed resource constant exactly once as in its existing macro/backfill proof. Exact final physical row and legal weight checking remain authoritative.

The structural decomposition of a table does NOT establish an independent partition of its underlying actual ORIGINAL ROW OWNERS. Paying one split relation while retaining another may have no meaning as a separate set of original physical rows, unless a separately verified actual owner partition/backfill semantics shows it. In particular a logically factored macro relation may arise from internal shared owners. For a paid backend either retain/pay the entire original atom together (and enforce the actual split tables if retained), use a verified coupled-owner structural model where applicable, or first prove the genuine physical ownership split independently. No free owner deletion, duplicate paid accounting or raw gap transfer is implied by the polynomial interaction graph.

## 6. Strict growing positive source: an explicit GAC-surviving monotone chain macro

For k≥3 use actual logical bits x_1,...,x_k, their complements, and private s_i, i=1,...,k−1, with positive exact-one rows

(x_i, bar x_{i+1}, s_i)     for i=1,...,k−1.

Impose every complement by the common forcezero q with positive rows (x_i,bar x_i,q), and the standard three-row forcezero sector (q,u,v),(u,v,w),(q,w,z). True exact targets force q=w=0,z=1,u+v=1, choose u=0,v=1 canonically, as independently verified in the previous compiler proofs. Every row proper and distinct, every logical label occurs, common force/complement incidence connects the logical source. Logical counts are

R=3+k+(k−1)=2k+2,
V=5+2k+(k−1)=3k+4.

All logical homogeneous rows have independent pivots over both R and GF(2): the three force rows solve w,z,v in terms of q,u, complement rows solve their complement labels, and each chain row solves its distinct fresh s_i. Thus rank R over both, kernel dimension k+2 before canonical pins; after fixing q,u the canonical odd chart has independent x_i coordinates and s_i=x_i+x_{i+1} over GF(2). The positive occurrence-cloud 21-fold compiler gives N_0=21R true proper connected physical cubic rows/materials and three distinct actual payload rows per logical owner, with verified canonical cloud/private split choices preserving exact existence. No new raw lift generated. These are the previous compiler's scoped conclusions, not a generic raw recognition claim.

With q=0 and canonical complement choices the chain row is exactly

x_i + (1−x_{i+1}) + s_i =1,

so its private Boolean witness is uniquely s_i=x_{i+1}−x_i iff x_i≤x_{i+1}. Eliminate these private slack labels and group the retained local condition as one explicit macro boundary table on the k actual state bits. Its exact full relation is

S={0^j 1^{k−j}: j=0,...,k},

cardinality k+1. Each boundary variable takes both values; thus unary GAC alone fixes none of them. No unconditional Cartesian partition of distinct original coordinates is possible: for every i<j the pair projection forbids (1,0), though both coordinate values occur individually. Any cut placing these two coordinates in different Cartesian factors would allow their product, a contradiction. The unconditioned interaction graph therefore has a single connected component encompassing all k coordinates, despite the polynomial explicit table size. The table is supplied by the verified local elimination semantics, not by an unspecified hidden global solution list.

Choose any interior separator coordinate x_r, 1<r<k. In its fiber x_r=0, all earlier coordinates are zero and the later coordinates form the nondecreasing Boolean chain; in its fiber x_r=1, all later coordinates are one and the earlier coordinates form the nondecreasing chain. Both fibers factor between the earlier and later coordinate groups. Within either side of size at least two, one of the two fibers contains its full nondecreasing chain relation and has no internal Cartesian cut by the same pair-projection argument. Thus the union interaction graph of these two fibers has precisely the two nonempty blocks {1,...,r−1} and {r+1,...,k}, including singleton sides if applicable. The separator procedure acquires exactly their natural join with the common x_r. Choosing interior/middle separators recursively (mechanically inspect actual candidate scopes) decomposes the large irreducible macro into the exact adjacent binary implication tables, preserving all full original boundary profiles and original witnesses. This family illustrates the new actual conditional decomposition beyond unary GAC or unconditional product tests; it is an easy YES structured source, not a hardness claim.

The chain's private slack weight Σ_i s_i=x_k−x_1 telescopes, and in any fixed separator fiber is additive across its left/right parts; actual original witnesses still reconstruct by the verified explicit formula. If one wants physical paid owner partitioning for this example, the original separate adjacent positive rows already give it independently; that ownership fact is NOT inferred from factorization of an arbitrary black-box macro table. Under the compiler's canonical private/material bookkeeping any exact full original chain word has actual W=N_0/3 and D=0, checked by cubic row counts as usual.

## 7. Scope

This is a polynomial exact Cartesian/cost decomposition for explicit nonlinear categorical tables, and a mechanical small-separator natural join acquisition with conditional profile factorization preserving actual witness lookup. It may simplify the nonlinear factor scopes emerging from local GAC and table elimination even when their global affine chart rank or raw incidence graph is large. There is no universal favorable separator, product structure, reduced width, paid owner partition, or generic B2/NP solver guarantee. No raw sampling or unverified rerun.