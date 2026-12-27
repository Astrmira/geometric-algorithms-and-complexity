# Approximate actual matching-bank acquisition and exact exceptional-color preservation by integer-cone cycle grouping

2026-12-27. Cross-domain continuation: bounded-integer weighted matching oracle acquires a target-close bank inside a prescribed label class; integer cone decomposition groups actual disjoint cycles to retain a few exceptional colors exactly; deterministic swap energy then yields legal near-cover on structurally certified highgirth projections. No universal small label rank, exceptional set, genus or gain energy.

## 1. Actual class and bounded-integer online convexification

Use actual AB perfect matchings of the tripartite source, with true color count n(M), |A|=|B|=|C|=m for exact 3DM target b=1_C. Let every true color degree be at most B≥1, so a matching count lies in [0,B] per color. One may also consider an integral target b∈[0,B]^C,sum b=m. A class consists of all actual perfect matchings satisfying a specified collection of actual linear edge label sums. The labels used below are optional integral homology coordinates (tree-cotree cochain coefficients 0,±1) and exact counts of specified exceptional actual colors (edge coefficients 0 or1). All class labels are verified on every witness. Classes can be empty.

If b is in the convex hull of this ACTUAL class's color count vectors (in particular if an exact target matching exists in the class), construct a short approximate bank without needing an LP facet description or arbitrary rational-weight class oracle. Initialize S_0=0. At step j choose a true class PM M_{j+1} minimizing the additive integer color cost

S_j · n(M),    S_j=sum_{i=1}^j (n(M_i)−b).

An exact class minimizer satisfies S_j·(n(M_{j+1})−b)≤0 because b is a convex combination of class profiles. Consequently

||S_{j+1}||_2²
 =||S_j||_2²+2 S_j·(n(M_{j+1})−b)+||n(M_{j+1})−b||_2²
 ≤||S_j||_2²+B²|C|.

Thus after T steps the actual uniform bank average mu=T^{-1} sum_i n(M_i) satisfies

||mu−b||_2²≤B²|C|/T,   ||mu−b||_1≤B |C|/sqrt(T).

In particular T=ceil(B²/epsilon²) gives L1≤epsilon m in the balanced source. This uses only actual returned class matching witnesses; duplicate matchings may be merged or kept separately. Verify each dot inequality directly whenever returned; even if an oracle error accidentally returns a nonminimum satisfying it, the measured bank bound is still true. If a necessary inequality fails and no better witness acquired, abandon this candidate class/return UNKNOWN. No claim unrestricted fractional class-equality LP gives the right convex hull. The algorithm is conditional on the actual class comparator, and exact YES target's class meets it.

The required integer costs are polynomially bounded: each S_j,c is an integer in [−Bj,Bj], so shift every matching edge cost by Bj to make it lie in [0,2Bj]; every actual PM selects exactly m edges so ordering unchanged. For r actual homology labels and k exceptional color labels, all edge label coefficients 0,±1 or0,1; shift homology labels by+1 to nonnegative exponents≤2 (exception label may be unshifted 0/1). The labeled determinant matrix has entry summing independent actual tau_e monomials times these label powers and z^{shifted cost}. Total degree in each label≤2m, extra cost degree≤2Bj m (≤2BTm), symbolic coefficients nonzero iff some actual PM has prescribed labels+cost, because actual distinct edge identities supply distinct tau monomials. Thus standard finite-field random evaluation and tensor interpolation extracts the desired class's cost support, chooses the smallest cost and retrieves its actual witness by forced-edge residual coefficient self-reduction, as in the genus proof. No exponential-size binary objective exponent required; grid extra factor polynomial in T,B,m. Amplify over all actual queries using fresh random evaluations and Schwartz-Zippel degree≤m. The field bit length is polynomial in input parameters and log query count, and actual returned witnesses/labels/cost always checked. Failure can miss a feasible class/true min, never produce a verified infeasible matching.

If r homology coordinates are used, enumerate their finitely bounded labels in [−m,m]^r. The exceptional labels below have prescribed target values, no need enumerate them. Try each actual class; a true source YES has some such class containing an exact target; it necessarily admits this approximate bank with high probability of successful algebraic oracle calls. The theorem does not require actually finding a target before building the bank.

## 2. Deterministic integer-cone zero-sum grouping of actual cycles

Choose an explicit set C0 of k actual exceptional colors whose exact target counts b_c are to be preserved. Work only with bank matchings in the class fixing each of those k counts. For any two such actual matchings M,N, their true symmetric difference cycles are physically disjoint. Let delta_J∈Z^k be the exceptional-coordinate gain of each such cycle J. More generally the starting disjoint groups J may already preserve integral homology via the actual face-height grouping theorem; each J is then a group of physically disjoint actual cycles, such that switching J gives a true matching. In either case the gain on any single exceptional color is between −B and B (indeed switching J yields two actual count values each in [0,B]), and sum_J delta_J=0 because M,N have identical exceptional counts.

We give an elementary constructive bound for partitioning these true groups into larger disjoint groups with exactly zero exceptional gain, without assuming small number of original cycles or using a nonconstructive cancellation. Treat each actual group as a separate item with integer type delta_J∈[−B,B]^k. Aggregate multiplicities n_t of the actual distinct types t, at most T0=(2B+1)^k types (in implementation only occurring types). Put these type vectors as columns of D. The nonnegative integer multiplicity vector n has D n=0. Each recorded type retains its actual group IDs.

Claim: from any nonzero such integer multiset one can find a nonempty integer zero-sum submultiset of size at most

L0=(2B+1)^k · (k+1)! · B^k.

For k=0 this equals one. To prove and construct it, start with rational residual vector r=n. While residual nonzero, consider the compact nonempty LP polytope of y≥0 supported on the positive coordinates of r, with D y=0, sum y=1. Nonempty because r/sum r lies there. Take an exact rational vertex (standard LP). If it has s positive coordinates, those columns of the augmented matrix [D;1] are independent, for otherwise a small bidirectional dependence would perturb the positive coordinates without violating equations, contradicting a vertex. Hence s≤k+1. The D-only columns are dependent by their positive nonzero solution, so a nonsingular choice of s constraint rows includes the all-ones row and s−1 D rows. By Cramer's rule and multiplying y by the absolute determinant of this square integer submatrix, obtain an integer nonnegative zero-sum vector u on this support with sum u equal that determinant. Leibniz bound with one row of ones and all others entries≤B in magnitude gives

sum u ≤ s! B^(s−1) ≤ (k+1)! B^k.

One may take primitive integer multiple but no need. This is an explicit actual type circuit ray of the nonnegative kernel cone.

Set alpha=min_{t:u_t>0} r_t/u_t, positive rational. If alpha≥1 then u≤r≤n coordinatewise, directly giving a nonempty zero-sum integer submultiset of the ORIGINAL actual groups of bounded size; select any required number of distinct actual stored IDs per type. If alpha<1, subtract alpha u from residual r, preserving nonnegativity and kernel equality and eliminating at least one positive type. Continue. Within at most the number T0 of initially occurring types, either one integer ray was found as above or the rational residual becomes zero with all used alpha<1. In the latter case

sum n = sum_steps alpha sum u < T0 · (k+1)! B^k ≤ L0.

Then the WHOLE original integer multiset is itself an allowed bounded-size zero-sum group. This proves the claim constructively, avoiding an exponential subset search or unsupported rounding of circuit coefficients.

Remove the selected actual zero-sum submultiset from n; the remaining integer multiset still sums to zero. Repeat until none remain, producing a partition of all original actual disjoint groups into larger groups of size≤L0 (size measured in original groups, not edge count). Each consists of physically vertex-disjoint original symmetric-difference cycles. Switching a whole group therefore preserves perfect matching and the individual k exceptional color counts exactly. If starting groups each preserve integral homology, their unions do too. Computation polynomial in actual number of groups/types and input bit sizes: each ray step uses an exact LP with at most actual number of occurring types and k+1 equality rows, rational residuals change by multiplying denominators by bounded integer ray entries (polynomial total bit growth over at most actual type count steps); at most actual group count many removals. The displayed L0 is a conservative bound depending on k,B, not necessarily the measured maximum group size.

This combines actual matching exchanges with elementary nonnegative integer-kernel cone geometry. It is not treating a real fractional circuit decomposition as an integer partition; the ray-size/alpha dichotomy is the needed integrality step.

## 3. Energy bound after grouping and class-bank swap rounding

Let g_J be each starting group's full actual color gain, and g'_J its restriction to NONexceptional true color coordinates. Every newly combined zero-exception group U has gain g_U=sum_{J∈U}g_J with all exceptional entries exactly zero. Hence

||g_U||_2²=||sum_{J∈U} g'_J||_2²
          ≤ |U| sum_{J∈U}||g'_J||_2²
          ≤ L0 sum_{J∈U}||g'_J||_2².

Sum over the partition. Thus the new same-class disjoint-group energy costs at most L0 times the original total nonexceptional squared gain energy. One can use the exact actual group energies (often better) rather than the conservative L0 bound.

Take two bank matchings of weights alpha,beta as in the preceding deterministic swap-rounding theorem. Use these actual disjoint zero-exception (and optional zero-homology) groups instead of single cycles. For each, flip either all its cycles in M to agree with N, or oppositely in N to agree with M, choosing the smaller exact squared current weighted count discrepancy to target b. Both choices preserve each matching's class because the group has zero prescribed-label gain. When all groups processed, the two matching edge sets are identical, merge weights. The two-choice squared drift identity is unchanged: at each group it is bounded by alpha beta ||g_U||². Sum merge alpha beta ≤1/2 by the same weight-square telescoping. Start with the actual approximate bank average mu, not assumed exact b. Therefore final true matching M* has

||n(M*)−b||² ≤ ||mu−b||² + sum_merges alpha beta sum_actual groups ||g_U||².

The first term is bounded by B²|C|/T from section 1 (or use directly measured mu). This is objective and class preserving in the exact count labels, not paying or deleting the problematic colors.

Suppose the actual AB simple-cycle length is at least 2g. Each disjoint physical cycle consumes ≥g A vertices, so each merge has at most m/g cycles, hence at most that many nonempty starting groups even when those already collect homology boundary cycles. If every encountered starting group has nonexception gain norm ≤K, its starting total energy ≤K² m/g. Thus after exception grouping and swap,

||n(M*)−b||² ≤ B² |C|/T + L0 K² m/(2g).

For balanced b=1, |C|=m, the actual total color L1 discrepancy ≤m sqrt(B²/T + L0 K²/(2g)). Exceptional colors have exactly zero discrepancy because their class is preserved throughout.

These formulas remain valid using actual measured energy along the chosen merge sequence even if no global structural upper bound is available. If k,B constant and K=o(sqrt g) (or more generally L0 K²=o(g)), and T chosen sufficiently large for the desired error, the true source gets arbitrarily small fixed relative count discrepancy. We do not assert the existence of a favorable bounded exceptional set.

## 4. Actual topological route to small nonexception gain

Mechanically choose a candidate small set C0 of actual problematic colors. In the planar/surface color cochain of the preceding proofs, COLLAPSE these colors to one formal symbol star, leaving all other true color coordinates distinct. This is only a linear map of gain labels for structural verification; it does not merge actual materials, count owners, or target color constraints. Compute actual collapsed face curls from the same actual edges/rotation. If those curls admit p verified separator-ordered telescoping sequences, with each collapsed color occurring in at most L of their gamma lists, then any relevant simple planar cycle or same-homology face-level component group's collapsed gain norm²≤2Lp by the previous contiguous-interval/Stokes/Cauchy argument. In the genus case first group actual symmetric differences of same-class PMs into true signed boundaries of connected level face sets avoiding the designated base face, using the integral tree-cotree homology labels. Each such group is physically disjoint and independently same-homology preserving; the collapsed cochain bound applies directly to its gain. For the planar variant starting groups can simply be the true alternating cycles. The nonexception coordinates of a group's gain are a subset of its collapsed vector coordinates, hence their norm is at most that bound. Thus K²=2Lp is one exact mechanically checked sufficient energy bound even if individual exception color gains are large/complex and individual full cycles nonunit.

Retain individual exceptional counts, not merely their collapsed star total, via the k actual class labels and section 2 grouping. The collapsed topology is only an aid to bounding energy, while label class preservation ensures the true original exceptional errors remain zero. No general claim that collapsing few colors makes arbitrary face charges telescoping; verify the exact condition on actual candidate embedding and actual color IDs. Measured actual cycle/group gains can also be used directly without any topology hypothesis.

For orientable connected genus g_s, r=2g_s homology labels. Enumerating their (2m+1)^r possibilities and using the r+k dimensional labeled determinant with the bounded online costs yields randomized runtime input^{O(r+k+1)} times polynomial in T,B (and standard amplification/bit factors). For g_s+k=O(log input), B constant, fixed desired source error, this is QP. The energy bound may require much smaller k than log because L0 grows with it; the runtime condition alone is not a near-error guarantee. A successful class's final word verified on all actual counts. If source YES, its exact target's class supports the online bank and therefore the conditional energy-rounding bound with high probability of correct oracle calls. Outside favorable topology/energy, honest UNKNOWN.

## 5. True physical source/native legality

For balanced 3DM delete all but one actual selected edge of each color from final M*. Let d=||n(M*)−1||_1/2, the surplus count, equal number of empty colors. This gives a true actual packing of m−d triples, all three parts disjoint. No exceptional color is removed due duplicates, since its exact class count one is maintained. In a verified actual native dual row partition A/B/C each m=N/3 and a material per actual triple, this directly gives legal selected W=m−d≤N/3, with all covered rows count one, exactly 3d uncovered rows and native complement parity residual D=3d. Consequently

D/N=d/m≤(1/2) sqrt(B²/T + L0 K²/(2g)).

The physical incidence girth yields growing AB cycle girth as proved in the previous swap note only for this actual row partition. Choose T to make first term sufficiently small and require the measured energy/second term correspondingly small; verify actual D strictly below prescribed NO gap before accepting YES in a fixed-gap promise. If no near word found, no arbitrary exact or fixed-gap NO conclusion follows outside the certified class. Under the verified structural assumptions and true YES target class, all necessary class-bank comparisons hold (with amplified oracle success), while a genuine gap-NO cannot give a verified D below threshold. This yields the conditional probabilistic small-gap algorithm, not a general source/native reduction result.

For a separately verified main RAL source-to-cubic compiler, a true original triplet packing of size m−d likewise backfills its incidence/equality/guard structure with selected mass k_native/3−d and element count defects exactly the 3d uncovered original elements (using total source elements 3m and the existing compiler count formula). Repeating that true base word on a verified same-type lift scales weight and D by the sheet count. Use only that verified compiler, not arbitrary near lifted decoder. If all input is already the actual dual-row-colored native graph, the direct physical accounting above is enough, no source decoding.

## 6. Scope

The new outputs are actual short bank acquisition via bounded-integer online matching costs, exact exceptional-label cycle grouping by elementary integer-cone circuits, and class-preserving deterministic swap energy. No hidden target is used by the algorithms; its existence is only a correctness comparator for one class. No universal favorable exceptional set, low group energy, low genus, or NP inclusion. No new numerical stock sampled.
