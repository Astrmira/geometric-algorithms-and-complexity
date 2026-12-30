# Exact mincut acquisition of joint projected normal rank and actual paid/graded owners after affine-hull closure

2026-12-28. NAV/Graph new deterministic route beyond the robust P5 tag objective. Restrict the coordinatewise operation choices to XOR3 or one common first projection. Then actual admissibility is a linear Boolean-ring condition measured from each explicit table's translation periods. More importantly, when a true-target-covering affine chart has been mechanically saturated by all local zero-table affine hulls, the whole-factor tag failure conditions reduce to monotone triggers on actual normal-matroid components. This gives an EXACT ordinary mincut objective for projected normal rank plus actual physical owner union (or additive graded budgets), and a constant bicriteria comparator guarantee. No universal small/rank cheap comparator is claimed.

## 1. Actual XOR/projection masks, translation period linear test, and Boolean ring

Let R⊂{0,1}^J be an arbitrary finite nonempty explicit Boolean table on distinct actual coordinate IDs. All additions in this proof, except physical costs and counts, are over GF(2). For a mask s∈{0,1}^J use the coordinatewise idempotent ternary operation
\[
p_s(x,y,z)=x+\operatorname{diag}(s)(y+z).
\]
At coordinate i it is XOR3 if s_i=1, and first projection pi if s_i=0. This is a subset of the earlier P5 tag choices but its exact local algebra is stronger.

Set V_R=span{a+b:a,b∈R}, the homogeneous direction space of its affine hull, and P_R={h:R+h=R}, its actual translation stabilizer. P_R is a linear subgroup and is contained in V_R. It is acquired mechanically from the actual tuple inventory: choose r0∈R, enumerate the at most |R| candidate h=r0+r for r∈R, check exact translated-set equality by tuple lookup; all periods occur in this list because r0+h must belong to R. Row reduce the verified periods to a basis. V_R similarly has basis from the |R| differences r0+r. This is exact polynomial work in the given explicit listing, regardless of arity.

The preservation criterion is
\[
p_s(R,R,R)\subseteq R
\quad\Longleftrightarrow\quad
\operatorname{diag}(s)V_R\subseteq P_R. \tag{1}
\]
Indeed for each actual pair y,z∈R and all x∈R, preservation says R+diag(s)(y+z)⊂R. Translation is bijective on the finite cube, hence this inclusion is equality, i.e. the translation is in P_R. Taking the span of all differences and using that P_R is a subspace gives necessity; sufficiency is immediate on each actual triple. For empty R the preservation test is vacuous (but an empty zero table excludes the represented true target).

This is an ordinary homogeneous GF(2) linear system in the unknown mask s: for each basis v of V_R and each basis h of the annihilator of P_R require sum_i h_i v_i s_i=0. It produces a linear basis of all admitted masks without enumerating exponentially many tag choices. It uses the actual R, not an assumed period bank.

The set of admitted masks is also a Boolean ring, with coordinatewise addition and multiplication. For two preserving masks s,t, the actual common-syntax compositions are
\[
p_s(p_t(x,y,z),y,z)=p_{s+t}(x,y,z),
\qquad
p_s(x,p_t(z,y,z),z)=p_{s\cdot t}(x,y,z).
\]
The identities hold coordinatewise over GF(2). Therefore the mask family is closed under XOR and intersection, hence also union s+t+st. Zero (ordinary projection) always belongs. Every finite such subring of a Boolean coordinate cube consists exactly of all unions of disjoint atom blocks, with possible coordinates always zero. Here is a direct proof and extraction. Take a linear mask basis. Coordinates with zero basis column are forced zero. The other coordinates have the same mask value in every allowed mask iff their columns are identical; these are the nonzero equivalence blocks. To obtain the indicator of one block B, start with an admitted mask having value 1 on B. For each other distinct block there is an admitted mask separating it from B; by adding the starting mask if necessary on the two bits, obtain one with B=1 and the other block=0. Multiply all these admitted masks and the starting mask, giving the exact block indicator. Thus every block is independently selectable; their unions generate exactly the family. Constant or irrelevant original coordinates are handled automatically (they may be unconstrained singleton atom blocks).

There is a useful geometric interpretation, distinct from merely fitting a linear mask relation. If S is the support of an admitted mask, let V_S=diag(1_S)V_R, a space of translations supported only on S. By (1), it lies in P_R. Projection of R onto S is then the full affine coset r0|_S+V_S|_S: every value in that coset is attained by a true period translation of r0, and the reverse inclusion follows from the affine span. For any actual outside-S profile appearing in R, these same supported translations allow all this affine coset independently. Hence
\[
R=(\pi_SR)\times(\pi_{J\setminus S}R),\qquad \pi_S R\text{ affine}.
\]
Conversely such an affine Cartesian factor makes XOR on S and projection outside preserving. Thus allowed masks correspond exactly to unions of independent affine Cartesian blocks of the actual Boolean table. If a nontrivial complete table is Cartesian-indecomposable after irrelevant constants are identified, it permits either only zero activation if nonaffine, or just the empty/all mask when affine and indecomposable. Single-coordinate tables or constant columns have the immediate product interpretation; no overbroad indecomposability assertion is needed below.

## 2. Actual full affine chart and additive projected normal rank

Let the actual shared label vector of the verified semantic source have a known necessary affine chart
\[
A=b+V_A\subseteq\mathbb F_2^I.
\]
It may be the projected actual original GF(2) equation chart with additional previously verified necessary pins, or any explicit affine target cover. Every true original exact target must have its shared-label projection in A. Maintain actual offsets and normal directions l_i on an independent parameter basis, so x_i=b_i+l_i·u. The total rank d=dim V_A equals the rank of the actual label normal span; hidden private directions not visible on these labels are irrelevant.

By (1) applied to the affine relation A itself (conceptually, without listing A), its XOR/projection preserving masks are exactly those with diag(s)V_A⊂V_A, since period group of A is V_A. For a partition S,I\S this condition is equivalent to a direct Cartesian product split of A across these coordinates. Indeed if the mask preserves, both coordinate projections of V_A are contained in V_A (the complement projection is identity minus the first), hence V_A is the direct sum of its two coordinate-supported subspaces. Conversely if the sum of ranks of the two coordinate projections equals dim V_A, the injective map from V_A to their direct product is surjective by equality of dimensions, giving both projections back in V_A and hence preservation.

Those projection dimensions are the ranks of the respective actual normal spans. Therefore mask preservation is exactly the condition that the normal matroid split has additive rank. It is equivalent to S being a union of matroid connected components. For clarity acquire those components without any matroid recognition oracle: choose an actual basis of nonzero l_i normals. Express each nonbasis nonzero normal in that basis and connect its label to every basis label having a nonzero coefficient (the fundamental circuit). The resulting graph's nonzero-label components give the required partition. Each component's normal span is generated by its own disjoint subset of basis labels; hence their spans form a direct sum. Conversely a split crossing one of these graph edges crosses its fundamental circuit; minimal dependence gives a nonzero vector in the intersection of the two shore spans, so rank is not additive. Zero-normal labels are separate rank-zero constant coordinates and harmless. Parallel readouts are grouped by their fundamental two-element circuits as needed, retaining actual affine offsets. This proves the component statement including true rank calculation.

Write the components as C and their ranks r_C. A chart-preserving X/pi tag assignment chooses only one activation bit s_C per component: all coordinates in active components use X, all coordinates in the others use pi. The actual projected/pinned normal span has rank exactly
\[
k(s)=\sum_{C:s_C=0} r_C.
\]
This is actual span rank, not number of labels or factor scope size. Constant labels can be assigned X without pin cost. The summation of ranks is exact because these components' spans are direct.

The X/pi restriction is an intentionally stated structural class, not all possible mixed tags. However for a simple nonzero normal matroid after true alias/constant simplification, if every component is nontrivial (no isolated coloop label), this is actually the full class of P5 operations preserving the chart. To see this, every normal dependence circuit of size at least three has projected full affine parity relation, since it is a minimal linear dependency and the rank is one less than its size. A preserving coordinatewise operation of P5 restricts to preserving that projected relation. Fix all but three circuit bits to group constants in the input words; the residual full three-bit parity relation imposes equal common operations on its three ports by fixing one free input identically zero (parity-one is converted by complement of a port). Preservation then says the common idempotent operation is additive over GF(2), with odd coefficient sum. In P5 only X and projection are additive, and both self-dual. Repeating over any triple gives uniform X or pi on the whole circuit, and connectivity propagates that choice per matroid component. On a singleton coloop label the chart imposes no restriction on its own Boolean operation, so our restriction there excludes some possible A/O/M certificates; this is harmless but stronger. If true normal aliases are kept instead of merged, two-label circuits can relate A/O dual tags without forcing affine type; the complete-P5 equivalence is asserted only for the simple noncoloop scope. The X/pi component and rank theorem itself holds without that simplification.

## 3. Exact block-cut surrogate before affine-hull saturation (optional weaker comparator)

For an arbitrary current affine chart containing all targets, one may already combine Section1 and Section2. For each factor e, compute its exact mask ring from its given complete table R_e. Substitute the single s_C tag variable of each chart component for every local label. Ring atom equalities become equality groups on actual involved component IDs; merge overlapping groups after this substitution. Forced-zero coordinates are joined to one fixed zero anchor; equality groups intersecting it likewise become one zero group. Remove singleton tautological groups. The local condition is exactly that each resulting group has all bits equal (including the fixed zero if present). A physical factor is incompatible iff at least one of its groups is split.

For binary activation labels, a hyperedge split can be priced by an ordinary directed mincut. Let bit 1 denote source shore and bit 0 sink shore. To charge w>0 when a set U is nonuniform, use auxiliary nodes a,b, arc a→b of capacity w, and arcs i→a and b→i of capacity M (sufficiently larger than total all finite costs) for each i∈U. If U has both source and sink vertices, a forced source and b forced sink make cost w unavoidable; if all same, put a,b on that shore for zero. A forced-zero group includes the fixed sink as one participant. Rank unary cost λr_C for bit 0 is the source→component arc of that capacity.

Thus minimizing sum per-equality-group split w_e plus λrank is exact ordinary mincut. If true paid cost for one factor is w_e whenever ANY group fails, the surrogate is a conservative upper bound, at most h_e w_e with h_e actual group count per failed factor. For disjoint additive factor owners, comparing to any solution gives factor max h_e on its paid term while rank stays additive; for overlapping owner sets this is a summed-load comparison unless their union is otherwise tracked. Before saturation, exact factor payment follows if every actual factor has just one resulting nontrivial group (e.g. suitable Cartesian-indecomposable tables), but is not assumed in general. The OR of several separate equality-group cuts need not itself be submodular. The following saturation removes this loss altogether in the stronger true-target-covering affine chart convention.

## 4. Mechanical affine-hull closure aligned with every local zero table

Start with A containing all true original zero-target shared assignments. For each actual complete zero-cost factor table R_{e,0}, filter out any tuple not in the projection of the current A onto that factor's actual scope J_e. This is tested by exact GF(2) linear extension feasibility for its given fixed literal values. No true target tuple is lost. If a filtered table is empty, the given true zero-target cover cannot contain an exact target. This is exact zero infeasibility under the representation, not a fixed-gap lower bound.

Compute the full affine hull of each nonempty filtered table from its actual differences. Add to A all equations requiring its coordinate projection on that scope to lie in this hull. These are true necessary affine equations for every exact target. Repeat filtering and affine-hull addition until no further affine restriction changes A (or detects empty overall A). Since every nontrivial affine restriction of a nonempty affine space lowers its dimension, at most |I| such strict changes occur, with polynomial actual tuple scans/Gaussian work per pass. Finish a full scan after the last change. At stability, for every factor's filtered zero table,
\[
\operatorname{aff}(R_{e,0})=\pi_{J_e} A. \tag{2}
\]
The inclusion from left to right is the actual filter; the reverse inclusion is the added affine-hull equations at the stable chart. This is an exact necessary linear closure, not an assumption that aff(R) equals R (nonlinear local feasibility may still be crucial). Recompute actual normals, offsets, rank and components of the final chart.

For graded finite actual cost tables f_e with true zero menu R_{e,0}, filter every wider selected sublevel table to the same projected chart \pi_{J_e}A. It still contains the filtered R_{e,0} and lies inside \pi A, so by (2) all such sublevels have exactly the same affine hull (2). In particular the maximum budget table originally containing every profile now becomes \pi A. Since our required tag operation preserves full A, it automatically preserves this final maximum sublevel.

These additional zero-target affine equations are maintained even when a semantic factor is later paid or widened. This makes a stronger structural near comparator: it may rule out arbitrary cheaper off-chart near words, but every true exact target still survives. Our aim is an actual near construction on original YES under this verified chart. We do not equate the resulting optimum with the unrestricted original physical defect optimum.

## 5. Why stable aligned chart makes local failure a single OR of actual forbidden components

Let the final chart's actual normal components and ranks be those acquired in Section2. The homogeneous V_A is an exact direct sum of coordinate-supported component spaces. For every actual filtered table R at scope J_e satisfying (2), its homogeneous affine span V_e=span(R+R) equals the actual projection \pi_{J_e}V_A. Thus it too decomposes as the direct sum
\[
V_e=\bigoplus_C V_{e,C},
\]
where V_{e,C} is the corresponding projected component subspace, supported only on J_e∩C. These spaces may have dimension zero and are computed by projecting actual chart basis directions on this scope, or by selecting the component coordinate projections of a basis of V_e.

For a chart-preserving mask active on component set X,
\[
\operatorname{diag}(s)V_e=\bigoplus_{C\in X}V_{e,C}.
\]
By the exact period criterion (1), preservation of R is therefore equivalent to V_{e,C}⊂P_R for EVERY active C. Necessity uses that each summand is itself contained in the displayed direct sum (the other summands can be zero); sufficiency follows by linearity of the period subspace. Consequently define the measured forbidden component set
\[
 F_R=\{C: V_{e,C}\not\subseteq P_R\}.
\]
Then the original table's compatibility fails exactly when at least one C∈F_R is active. This is an EXACT single OR trigger, with no additional equality-group cut terms. Each F_R is acquired by the earlier exact period lookup and linear containment tests. No table conservativity/hidden local group hypothesis is needed beyond aligned affine hull equality and actual chart-preserving masks.

One can also see the elimination of ring equality conditions from Section1: for any admitted atom B of the original mask ring, diag(1_B)V_e⊂P_R. A chart-preserving mask has diag(s)V_e⊂V_e because of (2). Thus diag(s∧1_B)V_e⊂diag(1_B)V_e⊂P_R, so restriction of s to an atomic block is zero or full; the equality constraints are automatically met. The direct-sum proof is simpler and gives the actual forbidden-component set directly.

For a graded factor and each selected budget level h compute F_{e,h} this way from its filtered actual sublevel. A tail at index j demands preserving all h>=j, so fails iff some active C belongs to
\[
F^{\rm tail}_{e,j}=\bigcup_{h\ge j}F_{e,h}.
\]
These forbidden sets shrink as j increases and the final one is empty. Equivalently each active component has an individually measured first tail budget level for this factor, and the selected level for the whole active set is exactly the maximum of those required levels (or zero if none). This preserves the previous telescoping graded cost semantics without assuming preservation relations of arbitrary wider menus monotone.

## 6. Exact mincut for physical owner UNION plus projected normal rank, and graded additive budgets

Let each original removable semantic factor e have an actual owned original physical row set O_e, not necessarily disjoint. Given chosen active components X, pay e iff its local forbidden set F_e is hit. Every other actual factor is preserved. The physical comparator cost is the distinct-row union
\[
P(X)=\left|\bigcup_{e:F_e\cap X\ne\emptyset}O_e\right|
\]
(or a sum of nonnegative supplied weights of those distinct physical row IDs). Complete actual retained private witness/default compatibility is assumed as in the earlier owner framework: any consistent shared assignment satisfying retained complete factors can be backfilled, and only owned rows of paid factors may fail. Paying co-owned rows is a conservative allowance, not asserting those rows necessarily fail. Separate nonremovable hard constraints remain exact; they can impose tag compatibility as a hard trigger prohibition if required. No owner independence is inferred solely from factor tables.

For any rational λ>=0 we can EXACTLY minimize
\[
P(X)+\lambda\sum_{C\notin X}r_C \tag{3}
\]
by ordinary mincut. Construct component vertices, source-shore means active X, sink-shore projection. Add source→component arc capacity λr_C (rank penalty exactly when projected). For each original factor e add one trigger vertex t_e, infinite-capacity arcs C→t_e for every C∈F_e, and infinite-capacity arcs t_e→row_a for every actual original row a∈O_e. Row vertices are shared ACROSS ALL factor owners and each has one row_a→sink arc of capacity one (or its actual nonnegative row weight). If a factor must not be paid, simply add t_e→sink infinite-capacity arc. Any other hard component mode can likewise be imposed by direct hard arcs. Infinite capacities can be replaced by a rational M strictly larger than the sum of all finite capacities, as usual; if no hard-feasible mask this is detected from the returned cut, not silently violated. Uniform all-projection preserves every table and usual hard compatibility.

For a fixed choice of component shores, any trigger hit by an active component must be source-side; all its original owned row IDs must then be source-side and pay their actual row weight ONCE. Additional source trigger/row vertices cannot LOWER the nonnegative cost. Conversely choose only exactly the forced triggers and their actual forced original row union as source-side; all hard arcs are respected and the finite cut cost equals (3). The rank arcs contribute exactly the projected normal rank term. Thus minimizing over cuts is exactly minimizing (3), including arbitrary overlapping original owner sets and no artificial factor-duplication multiplier. Compute the returned actual mask, true failed factors and physical row union directly from F_e (ignore any unnecessary auxiliary source vertices). The graph has polynomial size in the measured original scopes, owner incidences and chart components. With rational λ, ordinary exact flow/mincut has polynomial bit complexity; multiply through denominators if desired. There is no robustness loss or generic CSP optimization oracle here.

For the previous graded actual cost-table model with additive certified owner budgets, each tail level j<last has weight d_{e,j+1}−d_{e,j}; its failure is one trigger on F^{tail}_{e,j}. Make one such trigger with arcs from its forbidden active components and its weighted arc to the sink. The minimum cut objective is now exactly the total graded threshold cost sum_e b_e(X) plus λrank, by the earlier telescoping identity and Section5. Count each actual chosen factor budget once. The actual true physical bad-row bound is that additive cost under the stored private witnesses. For overlapping factors without additive independent costs, this may be only a conservative summed upper bound. If one has verified nested concrete row-owner allowance sets at each graded level and simultaneous backfill certifies failure only in that set, then incremental trigger-to-original-row union arcs also give the exact corresponding row-union allowance objective; arbitrary numerical local defect budgets alone do not justify a union count. All actual cost assumptions remain explicit.

## 7. Deterministic factor-two bicriteria and actual Gaussian near backfill

The exact scalarized mincut has a useful joint comparison without computing a general constrained Pareto frontier. Suppose some successful chart-preserving X/pi structural comparator has projected rank at most k and physical owner/graded payment at most P, with k,P both positive. Select λ=P/k. The optimal cut's exact combined cost is at most the comparator's P+λk=2P. Because both terms are nonnegative, its actual projected rank r and payment P_out satisfy
\[
 r\le2k,\qquad P_{\rm out}\le2P.
\]
This is a genuine deterministic two-factor bicriteria result: no robust rounding loss, no exponential label-count penalty, and no local core rank cap. When k=0 force all rank-positive components active and compute mandatory payment directly; when P=0 forbid all pay triggers and minimize rank (all projected is always structurally feasible unless extra mandatory active constraints conflict). If a desired comparator budget is not supplied, integer guesses of k<=d and P<=N (or actual summed integer maximum for the cost model) are only polynomially many; run exact cuts for those ratios and keep candidates whose ACTUAL measured rank and payment meet the desired caps. No claim to enumerate unsupported Pareto optima with this scalarization; the above bicriteria comparison is sufficient. Exact component rank is the true computational branch cost, not arbitrary unary proxy.

For the resulting active/projected mask operation p_s, retain each unpaid complete factor or selected actual tail sublevel, as verified by its period test. Pin the span of all projected component normals, rank r, and enumerate its 2^r true phase assignments with actual affine offsets. For each fixed phase, condition each retained/widened actual table on its incident fixed label values (all observed local fibers were structurally safe; if a chosen phase has an empty fiber, reject that branch). The global p_s is idempotent and preserves the chosen tables, so its restriction to any such fiber preserves it. Every remaining free label uses XOR3, since all projected component label values are fixed. Therefore each nonempty remaining local fiber is EXACTLY an affine coset: translate by one included tuple, XOR3 allows all sums in the translated set, so it is a linear subspace. Compute its actual defining affine equations by row reduction. Combine these with the actual full chart equations, including the already fixed phases, and solve by Gaussian elimination. This is exact and polynomial per branch, without needing the general mixed majority/guard solver. A returned shared assignment must agree with the stored actual fibers; their affine equality guarantees membership, and explicit check is easy. Choose the true private witnesses of each retained factor or its selected cost table and the verified defaults for omitted factors.

If a true original exact target exists, the zero-target chart closure retained it; the target phase is enumerated, every chosen nonnegative sublevel contains its zero tuple and every paid-factor deletion only helps. Thus some phase succeeds and yields a genuine complete binary material assignment with at most P_out actual bad rows by owner/witness coverage. In the original square cubic native inventory, if a binary word is already legal (weight<=floor(N/3)), its parity defect D=q0+q2 is no more than number of bad rows. Otherwise erase its excess selected materials. The degree-three identity gives 3 excess=q2+2q3−q0+(N mod3); each erasure changes at most three parity defects. Hence legal D<=2 actual bad rows+(N mod3). This is the unrestricted physical trim, not a promise to stay inside the chart after trim. Verify final actual legal weight and every original row's count/parity.

The bicriteria comparator therefore gives on true YES a deterministic
\[
2^{2k}\,\operatorname{poly}(\text{actual explicit input})
\quad\text{algorithm returning legal }D\le4P+(N\bmod3).
\]
For k=O(log^2 N) and actual tables polynomial-size this is a conditional QP route; for k logarithmic it is polynomial. If P small enough relative to the promised fixed gap, the verified near witness distinguishes YES in this certified class. A huge mincut rank or paid comparator does not imply original NO. If all phases fail although a certificate was constructed and complete zero-target cover assumed, no true zero target existed in that branch; this is still not automatically a fixed-gap lower. Universal existence of small simultaneous k,P is not proved. The comparator is restricted to full-chart-preserving component-uniform X/pi operation tags on the stable zero-target chart, not arbitrary possible pins, not arbitrary mixed A/O/M tags, and not unrestricted original near solutions.

## 8. Strict actual binary projective component control and rank-vs-cardinality saving

Use a growing integer k>=2 and introduce M=2^k−1 shared logical Boolean port labels x_s indexed by nonempty subsets s of [k], with basis ports x_{i}. Choose affine offsets b_s zero except b_{12}=1 for subset {1,2}. For each |s|>=2, let v be its smallest singleton, u=s\v, and impose the complete four-tuple XOR or XNOR gate
\[
x_s=x_u+x_v+b_s+b_u+b_v.
\]
The three port IDs are distinct. This is a positive-logical complete table gadget realizable by the previous nine-row four-selector construction: each port has exactly two ones among its four allowed tuples, so its readout uses its complement plus the corresponding two selectors; three one-hot selector rows and three port-complement rows give nine actual proper rows. Private labels belong to one gate. Use one shared force-zero motif (three rows) as in the previous compiler. Add one original exact-one logical row on x_1,x_2,x_{12}. Its GF(2) parity is one, exactly the affine offset parity already imposed by the gate for {1,2}. For the true logical assignment with every basis port zero, the computed x_s=b_s makes this row exact and all XOR/XNOR gates exact with their true private witnesses. Thus a genuine Boolean YES exists.

There are M−k gates, total R=9(M−k)+1+3=9(M−k)+4 positive logical rows. Every gate has nine fresh private selector/complement labels, all shared port labels occur, all rows proper/distinct and connected (the common force-zero column and computed ports connect the gates). Use the previous fully verified 21-fold occurrence-cloud realization, giving actual proper connected square cubic N=21R, 189 physical owner rows per XOR gate, 21 per distinguished exact-one, 63 separate force rows. True canonical positive witnesses include all cloud equalities. No high-girth transfer is claimed.

The projected GF(2) affine chart of the actual physical equations on these shared logical port representatives, with true necessary force zero pin, is exactly
\[
x_s=b_s+\sum_{i\in s}x_i,
\]
where the singleton notation has b_i=0. To check the equality of projection, every XOR gate's four selectors have sum one and its port readouts are their linear sums over GF(2). All four allowed tuples satisfy its displayed parity, hence so does any selector affine mixture of total one. The positivity force pin fixes complements, so this conclusion holds for every actual affine source solution. Induction on |s| gives the projection formula. Conversely each GF2 assignment to the k basis ports extends by the displayed formula to actual XOR/XNOR allowed tuples (all values Boolean in GF2), select the corresponding unique one-hot gate witness, and extend physical clones coherently with private cloud pair sum1−clone. The distinguished exact-one row is satisfied as a GF2 parity equation for every such basis assignment, though not necessarily as integer exact-one; this is precisely an affine rank argument. Thus the projected actual normal bank consists of all distinct nonzero GF2 vectors in rank k. The zero-table affine-hull closure does not further shrink it: each XOR gate table is already its actual parity projection, and the three tuples of distinguished exact-one affinely span the same parity-one plane over GF2.

This normal matroid has one connected nontrivial component, because any two distinct nonzero vectors a,b have the minimal circuit {a,b,a+b}. All 2^k−1 actual port labels therefore have one common X/pi tag in the chart-preserving scope. The XOR/XNOR gate tables are affine, so activating this entire component preserves every gate. The distinguished exact-one table has nonzero local V dimension two and trivial period subgroup (nonzero translations have fixed-point-free involution orbits of size two, impossible stabilizer of its three-element set). Hence it is incompatible with active X. There are exactly two structural choices: project the entire component, pay zero and rank k; or activate it, rank zero and pay just that one 21-row actual owner. The exact mincut objective is min(λk,21). This is a strict actual exponential distinction from counting its projected labels (2^k−1) rather than their rank k, and an honest exact pin/pay alternative on a declared complete semantic chart. It is an easy known YES, not a new hard source or a solver lower. The full overall physical kernel may include private directions; the proven exact rank statement is on the actual shared port projection relevant here.

# Conclusion

The full stable actual affine chart plus X/pi component mask permits exact optimization of genuine physical owner union or additive graded budgets with exact projected normal rank via ordinary mincut, because each factor's tag incompatibility is a single measured OR of forbidden active components. This is a deterministic structure acquisition algorithm, with a true two-factor rank/pay comparator and Gaussian phase backend. It does NOT prove that general native instances have a component-uniform chart-preserving comparator with both small rank and small payment. The universality bottleneck is explicitly that structural existence question.
