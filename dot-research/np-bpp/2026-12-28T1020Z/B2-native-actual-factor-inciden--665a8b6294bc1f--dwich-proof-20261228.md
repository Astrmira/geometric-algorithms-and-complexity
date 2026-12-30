# Actual factor-incidence cost relaxation with exact legal weight and additive optimum sandwich

2026-12-28 C7. Strengthens the exact-menu and compressed aggregate factor-incidence edge-copy proofs just frozen. Rather than merely satisfying every retained local factor and legal trimming, optimize actual even-row cost plus the true original material weight. Gives a two-sided additive optimum certificate on the verified class-consistent domain, with no trim factor. Also records fractional allocation over overlapping verified row copies. Standard treewidth DP, finite resource knapsack, and fixed-minor partition credited. No generic good factor decomposition or cost response acquisition.

## 1. True optimization domain, actual material weight

Let A be an actual proper square cubic native inventory, N original rows/materials, N divisible3. For a Boolean physical word x let W(x)=sum of its actual material positions, and D(x)=number of ACTUAL rows with even selected count (0 or2; a row with count3 is odd). Legal means W<=N/3. In this physical model D=0 for a legal word iff all rows have count1, because cubicity gives total selected incidences 3W<=N and every odd row needs at least1.

Use any verified class-literal representation: each actual material is a constant 0/1 or a signed literal of a class bit (same or opposite phase). Class assignments describe the full class-consistent Boolean domain, without requiring additional hard row constraints. This representation must contain EVERY true exact target if it is used for exact-YES decisions. It need not contain every arbitrary legal near assignment. Define

    OPT_C = min D(x) over LEGAL physical words in this class-consistent domain.

If empty set, OPT_C=+infinity. Identity representation (one independent class bit per actual material) gives the unrestricted legal optimum. Target-necessary aliases alone only justify the restricted OPT_C comparison. Never infer a lower bound for unrestricted optimum from a positive restricted value.

For each class c define its exact original material weight function

    w_c(b)=#actual material IDs represented by literals of c that equal1 at b.

This includes multiplicities of positive and complemented members; both w_c(0),w_c(1) are nonnegative integers. Constants contribute the fixed W0. The original physical W is EXACTLY W0+sum_c w_c(b_c), where each class appears once, independent of row occurrence count or factor ownership.

Partition original row owner IDs into factors as in the previous proofs. Shared boundary classes J_B may appear in multiple factors, private interior classes P_B occur only in B, their owner grouping and coverage verified. Every actual row is in one factor with all actual literal labels assigned. For now assume disjoint row owner sets R_B (overlapping extension §5). Every private label belongs to a single P_B; any deliberately retained additional shared label is counted globally as shared.

## 2. Complete local cost response and deleted incidence copies

For each factor B and full boundary pattern b∈{0,1}^{J_B}, define the true local response

    F_B(b,q) =
      min_{private class phases p : sum_{c∈P_B} w_c(p_c)=q}
        sum_{r∈R_B} 1{actual signed literal row r has EVEN count},     (1)

with infinity for impossible private weight. The local even-row costs explicitly evaluate original row literals; no row-copy or quotient occurrence counted twice. q is an integer in [0,N]. Supply or independently acquire the COMPLETE exact cost table or an equivalent exact compressed evaluation scheme, with attaining actual private witness for every finite entry. For explicit response table, all b and q represented (or missing entries certified infinity); for implicit compressed aggregate, require verified finite commutative monoid M_B, each boundary incidence contributions m_Bc(0/1), and exact equality

    F_B(b,q) = f_B(prod_{c∈J_B} m_Bc(b_c), q)                         (2)

for all b,q, plus attainment routine given full b and q. This is a strong verified semantic condition, not implied by exact zero-cost feasibility aggregation. Standard exact local DP or an independently proved source template may supply it. A table of arbitrary heuristic costs/witnesses is not enough for the lower bound or exact comparison.

Construct the actual factor-incidence graph F. Remove any chosen set E' of incidences with measured original owner cost

    P = sum_{(B,c)∈E'} w(B,c),
    w(B,c)=#original row owners of B containing class c.

As before sum over all edges <=3N. Factor B now uses independent private LOCAL COPY bits at every deleted incidence (B,c) and actual GLOBAL shared bits on retained incidences. Each factor selects its own full boundary pattern b_B consistent with retained global bits and uses (1). Crucially its private weight q_B refers only to actual private classes P_B. A local copied bit is a virtual value for some already global shared class: it contributes ZERO original material weight in the relaxation. The global selected weight is exactly

    W_rel = W0 + sum_shared c w_c(global_bit_c) + sum_B q_B.

Constrain W_rel<=N/3. Define relaxed optimum L as min sum_B F_B(b_B,q_B) under retained consistency and this legal budget.

Every actual class-consistent legal assignment maps into relaxation by setting all copied bits equal to originals and using exactly its private weights. Its actual cost bounds sum of local minima from above, so L<=OPT_C (including any exact true target). The reverse is approximate rather than exact.

## 3. Exact cost-plus-weight incidence-width DP

Given a verified width-w decomposition of F−E', use either representation.

* Explicit table state: store for each active factor a full pattern b_B, and for each active shared vertex its bit. Check retained edges as binary compatibility. At factor forget, choose any q with F_B finite on the selected pattern, add its private weight q and its local optimal row cost. Store attaining witness.
* Monoid state: exactly the partial retained-incidence product from the previous implicit aggregate proof. Compute U_B of all products of deleted incidence contributions by folding their independent binary values, storing one local copied-bit assignment per product. At factor forget after all retained edges introduced, choose any u∈U_B and integer q with f_B(a_B*u,q) finite. Add q and cost f_B, and remember attaining u and q. Because the product is exact sufficient statistic (2), one copied-bit assignment per u suffices for ALL q. Reconstruct full b_B from true retained shared bits and chosen copy witness; invoke exact attainment routine at q.

In both cases, a DP state additionally stores cumulative selected-material weight s∈[0,N] of shared classes and factors ALREADY forgotten (and thus all their counted actual private weights). At shared class forget add the one exact weight w_c(bit_c); at factor forget add q_B. These contributions are each counted exactly once at the top forget of that vertex's connected bag subtree, not at its possibly multiple introductions. Constant W0 added once at root. At join, shared bag phases agree; explicit factor states agree, or monoid factor states multiply their disjoint sets of already introduced retained incidence contributions. Children have disjoint forgotten factors/classes by running intersection, so cumulative weights add and costs add. Minimize cost over feasible states with given s. At other nodes propagate exact compatibilities/partial products as before; no hidden extra costs. Weight contributions nonnegative permit discarding states above N/3−W0 (if budget negative, class domain has no legal word). A finite root state with this bound attains L; if none, the relaxation has no legal assignment.

All original row counts are included through local costs, and each actual selected material once through its class weight. Standard induction on the nice decomposition proves exact optimizer, with backpointers yielding shared phases and actual private weight/witness choices. Explicit menu state domain may be large; monoid domain may be small even if b patterns exponential. Let K=max(2, maximum factor state count). State count O((N+1)K^(w+1)); brute pair joins and factor weight choices add only polynomial in N and K^O(w+1), together with exact supplied response and witness costs. Ranges bounded by material count, not arbitrary magnitude weights: binary unary weights here are actual multiplicities. Costs are integers in [0,N], no numerical oracle issues.

## 4. Original legal backfill, exact additive certificate, fixed-minor promise

Take an optimizing relaxed assignment and private witnesses returned above. Realize actual physical shared material literals with one GLOBAL phase per class, and actual private labels at their factor witness phase. Constants unchanged. Then

    W_actual = W_rel <= N/3,

exactly. No legal trim or arbitrary rounding required, because only shared virtual copy phases changed to true global bits, and virtual copies were never counted.

In each factor, original row r's local even-row indicator used to define F_B can differ from its final actual value only if some deleted boundary incidence belonging to r disagrees with actual shared phase. Cost increase per touched owner at most1 (since even-row indicator binary). Thus

    L <= OPT_C <= D_actual <= L+P.                                   (3)

The lower bound referred to OPT_C, not unrestricted arbitrary legal words unless representation is identity or separately target-domain-complete for legal optimum. The actual produced word is class-consistent LEGAL, so upper bounds unrestricted legal optimum too. If relaxation has no legal state, there is no class-consistent legal word, hence no exact target if all exact targets preserved. If L>0, no exact target (as long as true targets preserved) even if unrestricted near words lie outside class domain. Check all actual physical rows and W; (3) is a measured additive sandwich with no factor2. Outside exact-YES/no gap promise, near may be positive and exact feasibility unresolved by this sandwich.

If measured F is H-minor-free, use prior standard constructive t-edge partition theorem with width O_H(t), choose least original owner load P<=3N/t. For fixed t>3/epsilon, complete cost-response acquisition polynomial in N, and explicit factor domain or aggregate monoid size polynomial in N, runtime polynomial for fixed H,epsilon. On exact YES vs unrestricted legal D>=epsilon N promise: if exact target exists, L=0 because mapped as zero cost; produced legal D<=P<epsilon N. If L>0 or infeasible, no exact target. Any output below promised gap excludes gap NO; if output not below gap, exact YES impossible by the guaranteed bound. Thus exact promise decision. Moreover independently of promise, (3) gives additive approximation of the class-restricted optimum. If L=0 but D_actual positive, cannot certify exact YES outside promise. No generic minor-free topology/response acquisition assumed.

## 5. Overlapping factors with fractional original owner allocation (extension)

Disjoint physical owners were used to avoid multiplying costs, but can be replaced by an exact fractional allocation. Suppose factors are allowed to contain copies of original row IDs, each factor set R_B has no duplicates internally, every original owner r is included at least once. Assign nonnegative rational coefficients lambda_Br to its copies, with

    sum_{B: r∈R_B} lambda_Br = 1     for every actual r.

These are exact row ownership fractions, not arbitrary cost sampling. Check all actual literal scopes. Any class appearing in two or more factors' sets is a SHARED boundary class, even if one copy has zero coefficient; private class sets remain disjoint and used by only one factor. Every class counted once in legal weight as above. If a factor repeats a row shared with another factor, all of that row's class labels necessarily shared; no inconsistent private ownership.

Define local cost (1) with sum lambda_Br times true local even-row indicators (rational nonnegative). Define incidence edge cost

    w(B,c) = sum_{r∈R_B using c} lambda_Br.

Then sum_all w(B,c)<=3 sum_r sum_B lambda_Br=3N. The complete cost response now refers to these exact rational weights. Every original class-consistent assignment with all copies set equal has sum of its local weighted evaluated costs exactly actual D. Thus original legal assignments still embed with L<=OPT_C. Final actual legal backfill has local copy values replaced by global phases. Weighted sum of the final even-row indicators across all factor copies is again exactly original D, and each copy's possible local increase bounded by its lambda_Br when some paid incidence mismatches. Union bound gives D_actual<=L+sum_deleted w, exactly (3), including arbitrary overlap in paid owner sets and zeros. No overcount leakage. Rational bit operations polynomial in explicitly supplied coefficients and cost tables: common denominator product of input denominators has bit length their sum, DP sums/min compares scaled integer costs bounded by N times that denominator. If local response table/monoid costs given exactly, include their denominators too; the checked costs in fact lie in the same owner denominator grid. Weight s remains integer.

For the earlier hard exact-menu method, one may likewise use overlapping factors all of whose original copied rows must satisfy local exact-one (even zero-cost copies can be required). Upon backfill, if an original row is nonexact, every local copy was spoiled by at least one deleted mismatched boundary class, so 1= sum lambda_Br of its copies is at most total weighted spoilage; Q_actual<=P and legal trim D<=2P as before. Original true exact assignment still induces feasible local hard states. This is an owner cover variant, not permission to hide a row by duplicate ownership or to assign inconsistent private copies to one material.

The overlap variant potentially supports more flexible verified local region definitions. Its incidence graph and exact complete weighted response data still must be obtained; no generic low-width overlapping decomposition or small states claimed.

No new stock; independent audit requested.
