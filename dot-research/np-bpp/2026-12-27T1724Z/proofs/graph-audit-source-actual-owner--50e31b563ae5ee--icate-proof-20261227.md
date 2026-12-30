# True owner coverage and guaranteed internal cubic gains: adaptive rational compensation LP for actual safe phase retraction

2026-12-27. Pure ordinary source combinatorics. This substantially strengthens the earlier actual quadratic aggregate + hard ternary residual phase-cut criterion by charging each actual harmful row only once and optimizing a verified fractional charge/gain bank. Uses ordinary exact mincut and standard rational LP separation; no universal small error or region acquisition guarantee.

## 1. Exact true local worst gain on a proposed actual region

Let the true original weighted source violation objective be F=G+H, where G is an exactly verified quadratic aggregate of some actual row owners and H all other actual proper OR3 rows, with nonnegative rational true weights w_r. G may be zero. All row owners are accounted for disjointly; scope aggregation requires actual polynomial equality, not inferred target structure.

Choose an actual variable region R and a desired Boolean phase t on R. The proposed map sets every R variable to t and leaves the exterior unchanged; it is to be certified for EVERY original word allowed by any existing fixed pins (R excludes previously pinned variables). For an arbitrary word let S⊆R be the variables changed and let X_i=1[i∈S]. Thus the original R word is t XOR X. We seek a verified upper bound delta on F(new)−F(old), so a LOWER bound on the actual improvement F(old)−F(new) suffices.

Represent quadratic G as unary/constant terms plus signed equality/disagreement pair energies of nonnegative weight (by exact spin/pseudo-Boolean expansion). An internal pair whose desired t satisfies its preferred parity contributes +w·1[exactly one endpoint in S] to improvement; if t frustrates that pair, it contributes the NEGATIVE of that cut cost. Unary at i contributes b_i X_i, where b_i=unary(1−t_i)−unary(t_i). For a pair crossing to an arbitrary exterior variable, a conservative exact worst gain is −w X_i, since a single internal flip can increase at most its nonnegative pair weight. If exterior endpoint is pinned, use its exact unary difference instead. Constants cancel. Let g(S) be the resulting explicit quadratic lower bound, and note g(∅)=0. In the prior balanced-region case all internal pair terms are the positive weighted cut cut_w(S), and g=cut_w+b−crossing_allowance.

For each actual H row r, substitute any already pinned exterior bits. Compute

q_r(S)=min over its remaining free EXTERIOR bits [F_r(old t XOR X)−F_r(new t)],

holding the same exterior values on both sides. This is an exact local table on T_r=R∩scope(r), size≤3, by at most eight actual truth evaluations per old/new phase. It is a guaranteed contribution to global improvement even if different rows' exterior minimizers cannot coexist (we only need a lower bound).

For a proper OR clause this local table has a particularly simple description. If any pinned exterior literal is true, the value is zero. If a free exterior literal remains, the product of their false indicators can be either 0 or 1 (proper distinct variables); the local minimum is zero when some inside literal is true in desired t, and otherwise equals −w_r·1[S∩T_r≠∅]. Indeed when all desired inside literals are false, changing at least one of them from desired back to old makes it true, so the new word may newly violate this row; the adversary chooses exterior false to attain that local worst. If no free exterior literal remains and all exterior literals are pinned false (including a wholly internal row), q_r is the exact old-minus-new row violation difference, potentially a positive gain when the desired clause is satisfied. If T_r is empty q_r=0 because nothing changes. All descriptions retain actual literal signs and actual owner weight.

A simple baseline lower table l_r is zero for desired-satisfied/nonharmful rows (their q_r≥0) and −w_r sum_{i∈T_r} X_i for harmful rows (all inside desired literals false and no fixed true exterior). For a harmful row q_r is exactly −w_r OR(X_i:i∈T_r), whether crossing or wholly internal. Thus l_r≤q_r always. The baseline corresponds to the earlier per-occurrence charge. All tables have value zero on S empty. No hidden target, exterior assignment distribution, or independence assumption.

## 2. True owner once-charge and exact negative-cubic mincut

First take the balanced internal G case g=cut_w+b−crossing_unary. For each harmful actual row, charge its owner once if ANY changed variable intersects T_r:

true improvement ≥ g(S)−sum_harmful w_r OR(X_{T_r}).

This improves on the sum of adverse occurrences whenever several changed variables inhabit one row. For any harmful row T size≤3, inclusion-exclusion gives

OR(X_T)=sum_{i∈T}X_i−sum_{pairs in T} X_i X_j
        + 1[|T|=3] prod_{i∈T}X_i.

The aggregate lower polynomial has degree at most three. Its pair coefficient at actual variable pair ij equals

−2 w_ij + sum_{harmful r:{i,j}⊆T_r} w_r,

where absent internal pair weights are zero; cubic terms are nonpositive. If each summed harmful owner weight is at most 2w_ij, all pair coefficients are nonpositive. Replace each negative cubic term −a X_i X_j X_k (a≥0) by its exact Boolean minimum

min_{A∈{0,1}} a A(2−X_i−X_j−X_k).

If all three X are 1 choose A=1 to get −a; otherwise A=0 gives the minimum zero (ties allowed). All added pair coefficients negative. Thus the aggregate lower polynomial can be minimized exactly by one ordinary submodular quadratic cut with one auxiliary bit per nonzero cubic term. Each original pair term b X_i X_j, b≤0, can be written using nonnegative disagreement weight −b/2 and signed unary terms (b/2 on each endpoint); shift terminal unary constants to make capacities nonnegative. Recover the exact objective minimum including constants. If min is −delta≤0 (empty S has value zero), the actual simultaneous phase map increases F by at most delta for EVERY original word. Delta zero is a safe objective-preserving region pin.

## 3. Adaptive actual fractional owner allocation, LP and exact separation

It need not be all-or-nothing per owner. For each harmful row choose a rational allocated weight beta_r∈[0,w_r] for true once-charge; retain the remaining weight in the conservative occurrence bound:

adverse upper ≤ beta_r OR(X_{T_r})+(w_r−beta_r) sum_{i∈T_r} X_i.

Indeed both OR and sum are at least the indicator of actual new failure; the convex weighted expression is at least w_r OR. Thus this is still safe, with one actual row weight split rather than independently charged twice. Impose pair capacities

sum_{harmful r:{i,j}⊆T_r} beta_r ≤2 w_ij

on every actual distinct pair. These are explicit linear constraints of polynomial size. Then the resulting lower polynomial for each S is

P_beta(S)=P_0(S)+sum_r beta_r [|S∩T_r|−1[S∩T_r≠∅]],

where P_0=g−sum_harmful w_r sum_{i∈T_r} X_i is the previous linear-charge bound. The weights of all actual rows and signs of all actual variables are fixed; pair capacities ensure P_beta has a graph-representable negative-cubic form as in section 2.

Find the best certificate in this entire rational allocation bank, not just a greedy row subset, using the LP

maximize theta
subject to beta box and pair capacities,
           theta≤P_beta(S) for EVERY S⊆R.

Each inequality is affine in beta. Separation is exact and polynomial: first check explicit box/pair inequalities; for a feasible rational beta, minimize P_beta(S) by the guaranteed auxiliary mincut. If its minimum is <theta, return the actual minimizing changed-variable set S and its exact violated linear inequality. Otherwise all exponentially many remaining inequalities hold. Rational input weights and all such inequality coefficients (sums of polynomially many rational weights with integer multipliers ≤3) have polynomial bit length. Choose elementary rational bounds on theta from the sum of absolute lower-polynomial coefficient bounds; theta≤0 due the empty S, and a feasible lower bound is obtained at beta=0. Hence the usual rational LP separation/optimization theorem applies in polynomial time on this bounded explicit dimension. All auxiliary mincut capacities can be scaled to integers of polynomial bit length, and exact witness/inequality evaluation uses actual rows. The returned theta equals the best min_S P_beta over the whole chosen bank; delta=−theta is a real worst-case additive-loss bound on the original objective map. It is not asserted the best such map in all possible nonlinear certificates.

### Strict positive actual pair control

Take two region variables v,w. Let G have equality/disagreement penalty weight 2 (two independent actual padded XOR2 equality blocks, each four proper OR3 clauses with fresh dummy) and unaries 1[v=0]+1[w=0] (one actual four-clause padded unary block each, fresh two dummies per block; all four sign combinations on the dummies give exactly the indicated unary cost). H includes two true distinct clauses

(¬v OR ¬w OR z_1), (¬v OR ¬w OR z_2),

where z_1,z_2 are distinct exterior variables and can participate in arbitrary further exterior-only H clauses. Desired phase v=w=1. Both harmful rows have T={v,w}, total true owner weight2. With full beta=w, pair capacity 2≤2·2 is met. The lower bound values are zero for empty S, 2+1−2=1 for each singleton, and 0+2−2=0 for both. Hence the simultaneous all1 pin is pointwise safe independent of all exterior values. In contrast the OLD per-occurrence charge gives 2−4=−2 at S={v,w}, failing to certify it. This is a strict improvement, not just different upper-bound notation.

Neither individual permanent pin of v or w is pointwise safe: on v=w=0 with both exterior literals true, flipping one to1 decreases unary by1 but increases equality by2, H unchanged, net+1; from v=w=1 flipping one to0 likewise increases cost. All actual source clauses are proper/distinct, and each region variable has mixed signs with at most 8+4+2=14 occurrences. Dummies occur only in their exact aggregate blocks. No exact5 regularity or native girth claim. Growing disjoint pairs can also be joined by additional equality-block edges, nonnegative cut contributions, with constant occurrence and same actual owner argument. This is a strict certificate-class control, not algorithmic hardness.

## 4. Generalized guaranteed internal gains and exact cubic submodular LP

The preceding LP extends to include true positive internal-row gains as well as harmful once-charge, and to arbitrary internal signed G pair coefficients. Use the exact local worst tables q_r and baseline l_r from section 1. For every actual H row choose a rational fraction alpha_r∈[0,1] and use the guaranteed lower table

l_r+alpha_r(q_r−l_r).

These are convex combinations of two genuine lower bounds to the actual local gain (q_r≥l_r); safe for every word. The gain at empty S remains zero. In particular harmful row beta_r=w_r alpha_r agrees with section 3; internally guaranteed gains can now also be selected. Aggregate the exact degree≤3 pseudo-Boolean polynomial

P_alpha(X)=g(X)+sum_r [l_r(X)+alpha_r(q_r(X)−l_r(X))].

Each table on at most three bits has an exact unique squarefree polynomial obtained by Boolean finite differences, so all aggregate coefficients are explicit rational affine functions of alpha. Identical variable monomials aggregated before checking any sign; actual source ownership accounted upstream. Write

P_alpha=c+sum_i d_i X_i+sum_{i<j} b_ij X_i X_j+sum_{i<j<k} c_ijk X_i X_j X_k.

For any pair ij its discrete cross second difference when all other variables are fixed is b_ij+sum_{k≠i,j} c_ijk X_k, where the cubic notation is unordered. A Boolean set function is submodular exactly when all its pair discrete second differences are nonpositive (diminishing returns), so here the complete condition is

b_ij+sum_{k:c_ijk>0} c_ijk ≤0 for every pair ij.

This can be imposed by linear constraints using one auxiliary rational variable z_T≥0,z_T≥c_T per cubic support T, and b_ij+sum_{T⊃{i,j}}z_T≤0. Existence of such z is equivalent to the condition (choose z=max(c,0); the reverse is immediate). This incorporates cancellations and positive guaranteed gains; it does not require every internal G edge independently have a positive cut sign. If no feasible alpha satisfies submodularity, this particular certificate bank fails, not the source problem.

For completeness ALL submodular cubic polynomials satisfying this criterion have the following exact graph representation. For each negative cubic −a XYZ use the identity of section 2. For each positive cubic +a XYZ use

a XYZ=min_{A∈{0,1}} a[XY+XZ+YZ+A(1−X−Y−Z)].

Counting k=X+Y+Z, the bracket's minimum is binomial(k,2)+min(0,1−k), zero for k=0,1,2 and one for k=3. This adds +a to each of the cubic's three pair coefficients and introduces only nonpositive new pair coefficients to its own independent auxiliary A. After all positive cubics are replaced, each original pair coefficient is precisely b_ij+sum_positive c_T, nonpositive by the imposed condition. All added auxiliary pairs from both identities are nonpositive. Thus the true P_alpha minimum equals one ordinary signed-unary/nonnegative-pair cut, with independent auxiliary bits and exact constants. No sign of a cubic is silently discarded.

Optimize theta with theta≤P_alpha(S) for all subsets S, explicit alpha and z constraints above. Check explicit constraints first during separation; for any feasible candidate, exact mincut gives a minimizing S and a violated inequality iff needed. The LP still has polynomial explicit dimension and rational coefficient bit bounds (local actual tables of size at most eight), and can bound z by a rational bound on all possible |c_T| without changing feasibility, because max(c,0) is always enough. Theta upper bound zero by empty S, lower bound from the sum of absolute possible coefficients; if the resulting bounded LP is infeasible return UNKNOWN. This is a polynomial exact rational optimization of the best certificate within this chosen true owner interpolation bank and fixed region/phase. It is not a general way of choosing region or desired phase, nor an arbitrary global source solver.

### Strict internal-gain control

Take R={a,b,c,d}, G an actual unit-weight equality block on each edge ab,ac,bc,ad,bd (K4 without cd); each is realized by its own four proper padded XOR2 clauses with private dummies. H has two proper distinct true rows with different scopes

(¬a OR ¬b OR ¬c),   (a OR b OR d).

Desired phase all1. The first is harmful and has exact improvement −OR(X_a,X_b,X_c); the second is satisfied desired, wholly internal, and has exact guaranteed gain X_a X_b X_d (the old row was false iff all its variables were changed). Hence full alpha=1 gives

P(S)=cut_G(S)−OR(X_a,X_b,X_c)+X_a X_b X_d.

At empty and full S the value is zero. Every nonempty proper S has cut_G(S)≥2 (the displayed connected graph has no bridge, directly check degrees/edges), and its adverse OR is ≤1, so P(S)≥1. Thus the exact simultaneous phase safe pin is certifiable even though the harmful-only once-charge bound fails at full S (value −1 when it omits the internal guaranteed gain). The submodularity condition also holds exactly: pair ab's coefficient after graph representation is −2+1+1=0 (one harmful OR positive pair and one positive cubic contribution), other relevant pairs have at most one +1 against their −2. The two H cubic supports are distinct; there is no complementary-scope cubic cancellation hiding the effect. The true source optimum is one (all1 and all0 cost one, any nonconstant path phase has at least two equality defects). All actual clauses proper/distinct, bounded occurrence, no target assumed. This is another precise certificate strictness, not runtime separation; no new randomized test.

## 5. Scope and backfill

For any mechanically proposed actual region and desired phase, the LP yields an exact mincut-separable certificate of pointwise nonincrease (delta=0) or additive worst-case cost increase delta≥0. Successive maps are checked with current pins and do not change them, so their measured loss bounds sum on an original optimum. Candidate extraction can exploit actual quadratic scope cancellation, verified signed components, actual clause reductions after accepted pins, and other explicitly checked region structures; no universal useful region, small theta loss, small residual rank, or source reconstruction is proved. The accepted output is the true original truth word, with actual F verified before any use of the appropriate known physical Petrank/RAL witness and legal trim. No unconstrained auxiliary assignment is treated as a legal native word. No fixed stock rerun or general NP inclusion.
