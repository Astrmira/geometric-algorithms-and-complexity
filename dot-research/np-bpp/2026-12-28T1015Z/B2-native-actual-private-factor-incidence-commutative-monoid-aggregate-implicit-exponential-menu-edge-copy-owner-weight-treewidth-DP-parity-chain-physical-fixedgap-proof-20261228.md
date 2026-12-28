# Actual factor-incidence width with implicit commutative aggregate menus: exponential profiles, small certified states

2026-12-28 C7. Further strengthens the preceding owner-local factor-incidence edge relaxation and finite explicit menu state DP (`B2-native-actual-private-factor-incidence-quotient-bounded-arity-response-menu-edge-relaxation-boundary-copy-actual-row-owner-weight-excluded-minor-width-legal-gap-proof-20261228.md` and `B2-native-actual-private-factor-incidence-finite-exact-menu-state-variable-binary-compatibility-arbitrary-arity-fixed-minor-legal-gap-addendum-proof-20261228.md`). Standard commutative finite-state DP and fixed-minor decomposition credited; NAV earlier finite group syndrome/period DP related but not this actual grouped boundary incidence. No general aggregation acquisition.

## 1. Verified implicit exact menu data

Keep actual N physical rows, verified necessary class literals, partition of original owner IDs into factors B, each with boundary class set J_B and disjoint private interior classes as before. For each factor suppose we have the following independently verified finite-state description, rather than an explicit enumeration of its full exact feasible boundary menu:

* A finite COMMUTATIVE monoid (M_B, *, e_B), supplied by complete multiplication table (or exact polynomial-time operations). This is associative, has identity, and is commutative.
* For each boundary incidence c in J_B, give its two contribution elements m_Bc(0), m_Bc(1).
* A specified acceptance subset A_B of M_B.
* An exact witness backfill routine for every accepted full boundary pattern b.

The required completeness/soundness statement is

    b extends to an exact assignment of EVERY original owner row in B
       iff  prod_{c in J_B} m_Bc(b_c) belongs to A_B.                 (1)

The witness routine, given the complete accepted b, returns actual private class values, with all actual literal row sums checked. It need not provide a separate witness for each full assignment in advance. Neither (1) nor efficient witness construction follows from small monoid size or from minor-free incidence topology. It is a verified input condition or a separately proved template; the algorithm below consumes it. Empty boundary treated by empty product e_B.

For instance parity aggregate uses Z/2 with ordinary addition. An exact bounded cardinality aggregate uses truncated nonnegative addition with absorbing overflow, up to its maximum or a certified cutoff. These examples are only useful whenever the actual factor local relation equals the aggregate acceptance predicate and a backfill is established.

## 2. Measured owner-local incidence deletion and existential copied bits

As in the mother, F is the actual factor-incidence bipartite graph (factor vertices, shared class vertices), one edge (B,c) per boundary incidence. Its cost

    w(B,c) = number of original owner IDs in B whose row uses class c

satisfies sum w <=3N by disjoint ownership and three actual positions per row. Fix any deletion set E' whose retained graph has verified treewidth w. For each deleted incidence, its factor uses a private copy of the class phase, independently of the global shared phase. Original exact targets remain feasible. The relaxed criterion for a retained partial boundary assignment is that there exists a bit for each deleted incidence such that the full product meets (1).

This local existential copy operation need not expand the menu. For each factor compute

    U_B = { prod_{(B,c) in E'} m_Bc(beta_c) : beta_c in {0,1} }.

Starting from {e_B}, fold one deleted incidence at a time, multiplying every reachable previous element by its 0 and 1 contributions and coalescing identical outcomes. Store one prefix witness per reachable element (backpointers across folds). U_B is a set of at most |M_B| elements after any prefix, including no deleted edges. Cost O(|J_B| |M_B|) monoid operations. For any retained product a, test whether some u∈U_B has a*u∈A_B. Store such u if exists. This exactly projects the complete local feasible relation existentially; it is not a heuristic incomplete profile list.

A chosen relaxed solution and those deleted-incidence witnesses specify a full LOCAL pattern b_B per factor satisfying (1). Reconstruct private original values using the verified routine. Replace each deleted local copied phase by the ONE global shared class phase when lifting to physical original material IDs (isolated shared class arbitrary). Any actual owner row whose local boundary phases all stayed equal to actual global ones remains exact. Consequently

    Qactual <= sum_{deleted (B,c)} w(B,c),    Dlegal <=2 Qactual,     (2)

using the mother's checked monotone legal trim, native N divisible3. Complements and repeated literals only change rows in the measured owner sets. There are no duplicated actual materials, private class straddles, hidden owners, or reliance on the witness remaining feasible after replacement. If relaxed instance infeasible, original exact NO because every original true target induces a compatible relaxation. If feasible, verify actual physical word and legal defect count.

## 3. Exact incidence-width partial aggregate DP

Given a verified width-w tree decomposition of F−E', make a nice rooted decomposition with vertex introduction, one edge-introduction per retained actual incidence, forgetting, binary joins, empty root/leaves. Every retained edge is assigned to a unique introduction node with both endpoints in that bag; all such nodes involving vertex v lie in its connected bag subtree, below its final forget. This standard conversion does not increase width. At each bag store:

* each shared class vertex c's assigned bit;
* each factor vertex B's monoid element a_B, the product of contributions on exactly those retained incidences involving B introduced in the processed subtree.

A state is feasible iff there is an assignment of processed shared variables (with the bag values fixed) yielding these actual partial products and satisfying every factor already forgotten including its deleted-copy existential completion. Vertex intro: choose a bit for a shared class, or initialize new factor to identity (no processed incident edges). Edge intro (B,c): multiply a_B by m_Bc(b_c), changing no other state. At join, shared class bits must agree; multiply the two children's factor states coordinatewise. Because introduction nodes are assigned once, the child incidence sets are disjoint. The monoid's commutativity and associativity thus give the exact parent partial product; both child subproblems' other forgotten variables are disjoint by running intersection. A shared class forget existentially eliminates its bit. At a factor forget, ALL its retained incidences have been introduced; accept only if some u∈U_B satisfies a_B*u∈A_B, then forget its state. A factor of degree zero is tested at identity. Deleted copy contributions are added only here, once, never both at introduces or joins. This avoids accidental double counting in the nice decomposition.

By induction, these transitions implement exactly the above relaxed incidence CSP. Empty root feasibility accepts iff there exists a relaxed solution. Backtracking returns shared bits and each factor's chosen U_B element at its forget, then deleted local bit witnesses and full accepted factor patterns. Actual local backfill and charge (2) follow. No expansion of boundary scopes into cliques.

Let K=max(2,max_B |M_B|). A bag has at most K^(w+1) states. Brute join costs at most K^(2(w+1)); every remaining node costs K^O(w+1) times polynomial in explicit graph/monoid/contribution data, and the U_B folds and witness routines add their stated polynomial costs. Exact state operations use finite labels; no unbounded arithmetic assumption. Hence runtime K^O(w+1) poly(total supplied verified representation and output/backfill cost). If K polynomial in N then constant width suffices for polynomial runtime even though feasible local boundary pattern sets may have size exponential in N or in the arity.

## 4. Fixed-minor actual promise solver as before

Fix H and epsilon>0. Use the mother's cited Demaine–Hajiaghayi–Kawarabayashi fixed-H-minor-free graph edge partition theorem on the measured actual factor-incidence F: partition into t parts each deletion leaves width O_H(t), choose one part of minimum original owner cost <=3N/t. For fixed t>6/epsilon, it remains to solve the above constant-width aggregate CSP. If infeasible certify original exact NO. Otherwise produce and measure true physical legal word with D<epsilon N by (2). This decides exact-YES vs fixed-gap-NO promise. Outside promise near output only. Fixed H,epsilon and all aggregate representations/backfill costs polynomial in N give deterministic polynomial time, even arbitrary boundary arity and exponentially large explicit menus.

No generic low-width factor choice, no general acquisition of complete small aggregate data, and no inference for arbitrary original highgirth stocks. If supplied graph not H-minor-free, a separate measured retained-width and paid-edge certificate still gives (2).

## 5. Strict actual positive parity-chain factor calibration

Build a small proper positive exact-one logical XOR module for arbitrary bits a,b,c. Fresh selector bits h00,h01,h10,h11, fresh complement v, and fresh force gadget bits F,G,H,P. The three positive rows

    (F,G,P), (F,H,P), (G,H,P)

force F=G=H=0,P=1 in every exact Boolean assignment: subtract the row equations to equate F,G,H, then 2F+P=1. In addition impose five positive rows

    (h00,h01,a),
    (h10,h11,v),
    (a,v,F),
    (h00,h10,b),
    (h00,h11,c).

Rows are proper (all three labels distinct per row) and different, provided external a,b,c distinct from fresh auxiliaries; for the final output case c=F below, these properties still hold. Row (a,v,F) gives v=1−a. The first two rows then imply precisely one of the four h labels equals1. Its two index bits give a and b by the first and fourth rows; final c is their XOR because h00+h11=1−c. Conversely any a,b with c=a⊕b have unique selectors and v, plus the forced gadget. Explicitly h00 gives (a,b,c)=(0,0,0), h01 gives (0,1,1), h10 gives (1,0,1), h11 gives (1,1,0). This proves complete four-pattern XOR menu and local witness, not merely a necessary equation.

Now each factor B has k>=2 distinct boundary bits x1,...,xk. Connect k−1 modules in a chain with initial state t1=x1. Gate j takes a=t_{j−1}, b=x_j, c=t_j for j=2,...,k; all intermediate t_j, all auxiliaries fresh and factor-private. In final gate identify its output t_k with that gate's own F (known forced zero); row (h00,h11,F) remains distinct and proper. Hence the factor's COMPLETE boundary feasible relation is

    x1 xor ... xor xk = 0,

with unique logical interior extension via prefix XOR, then each verified local gate's selectors/force values. It has 2^(k−1) distinct boundary patterns yet monoid Z/2 has only two elements, contributions b itself, acceptance {0}, and O(k) logical backfill. There are exactly 8(k−1) logical rows! All proper and distinct; each variable has positive occurrence; the gate row incidence is connected including all external bits and chain links. No selector coincidences across gates/factors.

For actual topology take any connected planar simple bounded-degree network with factor at each vertex, shared boundary bit for each network edge at its two endpoint factors, fill each factor to k (at least its degree and >=2) with distinct boundary leaves. Different factors share at most one boundary bit and no private logical variable. Factor-incidence quotient is planar subdivision of network plus leaves. Logical actual rows connect along shared network bits and through each gate; exact all-zero boundary phases extend (many other patterns also). This is a structured YES calibration, not hardness.

Apply the established proper positive 21-times occurrence-cloud compiler as in the mother to these actual logical rows. Choose necessary cloud copy equalities as class aliases (not required to merge every further possible implicit alias). Each logical variable's singleton payload copies equal in every exact physical word; logical row is enforced by all replicated original payload rows. Actual cloud split labels remain fresh and private. For a logical private variable, assign all original rows of its cloud to its own factor; for a shared boundary label, allocate all internal cloud owner rows to one of its incident factors. These internal rows use only that aggregated boundary phase and fresh private split labels, and extend every boundary bit by the compiler's explicit pair completion. Thus the assigned factor's exact logical extension extends all its physical owner rows, and any exact local factor assignment must satisfy its logical payload rows on the chosen cloud class bits. Physical owner IDs are disjoint; private classes do not cross; all actual material occurrences covered. The positive occurrence compiler yields connected proper square cubic physical stock at N=21M, M the logical row count; no new raw sampling. This proves (1) for this actual chosen class/factor partition and a direct physical witness routine, rather than pretending arbitrary raw extraction. If additional class aliases were to be imposed, they would need reclassification as shared; the selected verified cloud class bank suffices.

Let k grow with network size. Original explicit menu sizes exponential in k, while aggregate state K=2, logical and physical sizes polynomial and total physical local backfill linear in supplied rows/materials. The incidence state DP therefore genuinely extends the explicit-menu theorem. This does NOT say the physical raw incidence graph itself is planar, the class partition is automatically discovered, or that a parity gate carrier is hard. It cleanly separates actual factor topology, aggregate state complexity, and original owner payment.

No generic small states, no arbitrary raw solver, no NP claim. Independent audit requested.
