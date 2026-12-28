# Optimal paid owner acquisition for total cycle excess beyond one per component: deterministic bicircular gains, elongation and local exact DP

NAV, 2026-12-28. C7's actual complete factor/cycle DP and Graph's paid structural acquisition credited, as in the previously audited deterministic weighted parity elongation mother. This expands the structural comparator from total cycle rank to total excess beyond the first cycle of each connected component. In particular arbitrarily many disjoint unicyclic components cost zero in the new budget. C7 confirms the bicircular extension is distinct. No raw stock is sampled, no general favorable structural budget is established.

## 1. Actual scope bank and exact rational bicircular representation

Use the same verified target-covering actual binary/ternary factor bank as in the previous proof

B2-native-actual-optimal-paid-factor-owner-bounded-incidence-cycle-rank-deterministic-Vandermonde-kernel-elongation-weighted-linear-matroid-parity-forest-minweight-legal-gap-hub-scoring-proof-NAV-C7-Graph-20261228.md

Sections 1–4. Specifically each original physical row has its actual count-one table on at most three distinct remaining binary label IDs, including actual offsets and branch constants; necessary unary/constant constraints are kept free, and all nontrivial grouped table owners partition the actual physical row IDs. A grouped factor has its nonnegative actual owner weight. Contradictory retained unary/constant conditions exclude a true target. For existence-preserving canonical private choices the scope is the corresponding canonical image, not all noncanonical physical target words; existence equivalence must be independently verified.

For a retained set J of actual factor groups, let I(J) be its ordinary bipartite factor incidence graph. Include isolated labels if convenient. For each of its connected components C write

β_C = |E(C)| - |V(C)| + 1,
δ(J) = Σ_C max(0, β_C - 1).

We seek maximum retained owner weight subject to δ(J) ≤ b, where b is a nonnegative measured integer. This is a different comparator from Σ_C β_C ≤ b: one cycle in each component is free, and no bound is imposed on the number of components.

Use the mother's disjoint column-pair construction: contract the factor-to-one-chosen-label incidence edge of each ternary star, leaving two distinctly identified ordinary label edges belonging to the group's parity pair. At a binary scope do the same, leaving the one label edge and add one private dummy edge on two fresh vertices belonging to the same pair. Parallel edges from different factor groups remain distinct. No self-loops occur because each scope uses distinct actual label IDs. Contracting the factor-to-root edge preserves each connected component's cycle rank; every selected binary dummy edge is a new tree component of rank zero. Unused dummy vertices are isolated. Retained unary factors are leaves and likewise add no cycles.

There are m ordinary edge-elements, twice the number of nonunary groups. Give each edge e a deterministic orientation u→v and its own distinct positive prime p_e. Define a rational matrix B with one row per ordinary graph vertex and one column per edge-element,

B[:,e] = e_u - p_e e_v,

where e_u denotes the standard unit at vertex u. All prime assignments are fixed once for the full graph, independently of which owner groups will be retained.

For completeness, the primes can be generated deterministically with polynomial bit complexity without requiring a prime-distribution oracle. For m≥1 put X=16(m+1)^2, an even integer. The central binomial coefficient obeys

binom(X,X/2) ≥ 2^X/(X+1).

For every prime p≤X its valuation in this coefficient is at most floor(log_p X), because each summand floor(X/p^j) - 2 floor((X/2)/p^j) is zero or one. Thus every prime-power contribution is at most X, and

π(X) log_2 X ≥ X - log_2(X+1) ≥ X/2.

The last inequality holds for X≥16, and log_2 X≤sqrt(X) in that range. Therefore π(X)≥sqrt(X)/2=2(m+1)>m. A sieve up to X gives at least m distinct primes with O(log m) bit length and polynomial work. The case m=0 is trivial.

Fix any selected ordinary edge subset F, not necessarily a whole-factor union. Consider a connected component C with n_C vertices and e_C selected edges. A left-kernel vector z on its vertex rows satisfies z_u=p_e z_v at every oriented edge. In a tree (including an isolated vertex), a root value determines every other value by multiplying/dividing the corresponding nonzero rational edge gains; there is exactly one free scalar, so the column rank on C is n_C-1.

If C has a cycle, choose a simple cycle (allowing a length-two cycle of parallel, differently identified edges). Traversing it gives z_root = (Π_e p_e^{σ_e}) z_root, where σ_e∈{−1,+1} records traversal orientation and each edge of this cycle appears exactly once. By unique prime factorization this gain product is not 1: the cycle uses distinct primes and their exponent vector is nonzero. Thus z_root=0. Connected propagation through all selected edges then forces every component value zero. Its left-kernel dimension is zero, so its rank is n_C. Extra cycles cannot increase this rank.

In either case, writing β_C=e_C-n_C+1, the column nullity contribution is exactly max(0,β_C-1). Distinct connected components have disjoint row/column supports, so their ranks add. Hence for the whole paired column set E(J) of any retained owner set,

** |E(J)| - rank_Q B[:,E(J)] = δ(J). **

This is an explicit rational gain representation of the standard bicircular matroid (independent iff every component is a pseudoforest, i.e. at most one cycle). The proof above establishes precisely the representation and every deficiency identity needed here; there is no assumed independence-oracle access, random gain assignment, or orientation exception. The detached binary dummy edge is a tree and contributes zero deficiency.

## 2. Exact deterministic optimal whole-owner retention under δ≤b

The deterministic kernel-condenser list of the audited mother, Sections 2–3, works on **any** rational column matrix, not just an ordinary graphic incidence matrix. Apply it to B above. If b=0 use B itself. For b>0 cap b at m, and append b rows to B, using each integer u in 1,...,b(m-1)+1 and the explicit entries R(u)_{ij}=(2^i u)^j for i=0,...,b-1 and j=0,...,m-1.

For clarity the two exact implications are unchanged. Independence of a selected column set in an augmented matrix implies original nullity at most b. Conversely, for any one selected column set of nullity s≤b, pad its original kernel vectors by zero to length m and identify them with polynomials of degree≤m-1. Choose a basis of distinct leading degrees by elimination. The determinant of their evaluations at 2^i u, i=0,...,s-1, is a nonzero polynomial of degree≤s(m-1), by its highest-degree Vandermonde coefficient. Thus at least one enumerated u injects this kernel and makes that selected column set independent. We need only preserve one optimum, not represent all independent sets simultaneously.

Compute maximum-weight independent complete parity-pair union for each rational candidate, using exact deterministic rational weighted linear matroid parity. The mother independently verified the primary Iwata–Kobayashi theorem (A Weighted Linear Matroid Parity Algorithm, SIAM J. Comput. 2021, https://arxiv.org/pdf/1905.13371, §2 and Theorem 11.3) and the explicit independent-pair to parity-base filler reduction. In brief, row-reduce to full row rank, if odd add one unused row coordinate, then add zero-weight dummy pairs of distinct unit-coordinate copies for every unordered two coordinate indices. Each even independent original set extends to a full parity base by choosing a complementary subset of standard units of even size and grouping them in available dummy pairs. Conversely restrict any such parity base to its original complete pairs. This gives equal optimal original weight, with only quadratically many filler pairs and polynomial rational bit complexity.

The candidate list has polynomial size; entry bit size O(m(b+log(bm+2))) and base prime gains O(log m) suffice. Rational elimination and exact weighted parity are the same polynomial-bit computations as before. The best retained original pair reward across the list is EXACTLY

max_{J:δ(J)≤b} Σ_{f∈J} w_f.

Indeed no candidate independence can violate the actual deficiency budget, while the true optimum is represented by some candidate. Verify the final actual group IDs, owner partition/count, and component cycle ranks in the original incidence graph. Pay precisely all unretained groups. This is optimal acquisition for this fixed structural bank, not arbitrary table feasibility optimization and not general owner deletion across arbitrary factor representations. An unverified or failed execution does not claim an optimum.

## 3. Exact legal minimum physical weight with independent component branching

Let the optimally retained incidence graph have components C. Every C has β_C≤b+1 because max(0,β_C-1)≤δ(J)≤b. Tree components have β_C=0. No bound on the number of unicyclic components is needed.

Within C choose an ordinary spanning tree, and for every non-tree incidence edge choose its actual binary label endpoint. Deduplicate these endpoints. There are at most β_C chosen label bits, and every non-tree incidence edge meets one. Branch on both values of those bits. After removing their label vertices and substituting into the actual retained local tables, all remaining incidence edges lie in the spanning tree, giving an ordinary factor forest. Exact min-sum tree messages over unary label binary costs and the constant-size actual factor tables give the minimum selected physical weight of each branch, and actual backpointers recover its minimizer. Unary and constant rows are included with their exact actual constraints; they do not change the cycle budget.

Each original actual material's selected bit is its verified actual label bit with known sign/offset, or a fixed constant. The total physical selected weight W is therefore one constant plus a signed unary integer sum over label IDs, each actual material counted once including materials in paid rows. Partition this unary sum by retained incidence component, with isolated labels treated separately. Because the COMPONENTS of the retained factor graph share no remaining label and hence no unary term, minimize W independently in each C. Do NOT enumerate the Cartesian product of their feedback-bit branches: the sum of their independent minimum true costs, plus the fixed constant, is the exact global minimum over the retained local-table model. An infeasible component makes the model infeasible.

The total component work is bounded by poly(N, chart size) times 2^{b+1}; per component the branch count is at most 2^{β_C}, and all components together cost at most their number times the largest branch bound with polynomial overhead. In particular b=0 means at most two branches per component regardless of how many original cycles remain in different components. This includes components with large numbers of vertices and local arbitrary binary/ternary allowed tables.

If the retained model is infeasible or its exact minimum physical weight is greater than N/3, that chart has no true exact target, since every true target in scope satisfies all retained physical owners and has true weight N/3. If the minimizer instead has W≤N/3, it already gives a legal physical Boolean word, with no trim. Every retained original row has count one. Writing P=Σ paid actual owner weights, its true complement-parity defect satisfies D≤P directly. The assignment may be outside a global odd chart because paid rows remove part of its dependency relation system; **the actual physical row and legality check**, not oddness, proves this bound. For P=0 the word is exact. For P>0 it is only a near certificate outside the stipulated promise.

Consequently the deterministic structural acquisition plus component backend runs in 2^{b+1} poly(N, chart) and provides a genuine promise algorithm whenever its actual measured optimal P is less than the given fixedgap εN (and the stipulated target coverage/existence reduction holds). For b=O(log²N) this is a deterministic quasipolynomial conditional algorithm. Positive near residual outside the promise is not an exact solution. There is no general small b or paid-cost bound. Prior pair-difference branch search can use this new **optimal paid** comparator instead of total cycle rank, with the same explicitly conditional branch coverage and complexity.

## 4. Strict actual connected physical carrier, many independent cycle components in the verified chart

Take fixed ℓ≥3 and t≥1. For each j=1,...,t introduce independent actual logical bits x_{j,i}, i mod ℓ, and private s_{j,i}, with positive exact-one rows

(x_{j,i}, x_{j,i+1}, s_{j,i}) for all i.

Use the familiar common forcezero sector f,u,v,w,z with three rows (f,u,v), (u,v,w), (f,w,z). Every exact Boolean target has w=f, z=1−2f, so f=w=0,z=1,u+v=1. Set u=0,v=1 canonically, preserving existence. Connect each cycle through one positive row (x_{j,0}, bar x_{j,0}, f) with a fresh complement label bar x_{j,0}. Thus the entire physical logical incidence is connected, including all private labels; each row has three distinct labels, all rows are distinct, and every label occurs. There is no actual row connecting two cycles except through the forced-zero complement sector. Counts are

R = 3+t(ℓ+1),  V = 5+t(2ℓ+1).

Over the reals and GF(2), the three force rows have independent pivots w,z,v relative to f,u, each complement row determines its private complement, and each cycle row determines its fresh s. Hence all R logical rows are linearly independent over both fields, and the dimension of the full homogeneous kernel before canonical pins is V−R=2+tℓ. The force calculation over GF(2) gives w=f,z=1 in the affine odd chart; canonical f=0,u=0 then fixes all force bits. The complement rows are automatic exact in the canonical odd chart, and each cycle slack is s_{j,i}=1+x_{j,i}+x_{j,i+1} over GF(2). Thus the actual full canonical odd chart has independent x coordinates, dimension tℓ, with nonzero distinct linear normals of the x singleton labels and the cyclic pair sums. The complement labels are aliases of x_{j,0} with opposite offset. Distinct cycles have disjoint independent coordinate supports. For ℓ≥3 the cyclic unordered pairs within a cycle are distinct, so no two slack normals accidentally coincide. The Boolean count-one table at each cycle's three distinct actual unassigned normal labels is the corresponding even-parity chart relation with exactly the state x_{j,i}=x_{j,i+1}=1 excluded (the remaining slack bit is the actual affine complement). It cannot degenerate to a unary table; every variable has both values among its three exact states.

Apply the previously verified 21-fold positive occurrence-cloud compiler, with actual N_0=21R physical rows/materials, three separate payload owner copies per logical row and connected equality clouds with their canonical private split pairs. The uniform canonical private choices (1−logical bit,0) preserve existence, every physical exact solution projects to a logical exact solution by actual clone equality, and every logical exact solution canonically backfills. All cloud rows, complement rows and force sector rows are then automatic exact and have no nontrivial scope in the canonical chart. The only nontrivial actual factor scopes are exactly the above cyclic triples, each of physical owner weight three. This is the earlier actual compiler theorem, not an asserted arbitrary raw parser. All-zero x with corresponding s=1, complements/force states as above is a true exact target. The graph connectivity and cubic physical counts are inherited from that verified compiler.

In each cycle component the nontrivial factor incidence graph consists of ℓ ternary factor vertices, ℓ shared x-label vertices arranged around the cycle, and ℓ private slack-label leaves, with 3ℓ incidences and 3ℓ vertices. It has β_C=1. After conditioning the verified force/private chart, the t cycles are genuinely independent by their actual label supports. Thus the full retained owner bank has total ordinary cycle rank t but bicircular deficiency δ=0. The new b=0 optimizer pays nothing: its exact per-component backend branches on at most one bit, and all components together are processed in polynomial time with actual W=N_0/3,D=0.

For the old fixed-bank global-cycle cap b<t, every cycle with all its factors retained contributes one to ordinary cycle rank. Breaking such a cycle requires omitting at least one of its own distinct factor groups. Therefore at least t−b distinct groups must be paid, with actual physical P≥3(t−b). For b=o(t), fixed ℓ and t→∞ this is a positive fraction of N_0=21(3+t(ℓ+1)). This is a strict separation between the two **structural paid comparators** even on an easy YES carrier; it is not a general solver lower bound, and alternative matching, block or exact methods may solve this source as well.

If instead an accepted exact-rank repeated high-girth cover from the prior theorem is used, with verified actual chart and repeated multiplicities, these same independent canonical factor scopes and their owner multiplicities repeat by the uniform width L: N=L N_0, each nontrivial owner weight is 3L and the lower paid fraction is the same. Exact GF(2) kernel repetition suffices for that canonical chart statement; no assertion is made about real rank of cloud variables, arbitrary unverified covers, or arbitrary raw high-girth recognition. No new cover or raw stock is generated here.

## 5. Scope boundary

The exact structural cost uses total independent excess beyond one cycle in each component, not the maximum component cycle rank alone: a connected component of cycle rank k>1 uses k−1 budget. Arbitrarily many distinct multi-cycle components can exhaust this global excess even if each alone has small width. We make no claim of an exact single matroid representation for arbitrary individually bounded-component cycle-rank constraints, nor a universal favorable paid/rank condition on B2. The bicircular rational gain matrix and audited deterministic elongation list give exact optimal paid whole-owner acquisition for the stated new comparator. Componentwise independent DP turns it into a strictly broader measured legal near/decision mechanism without assuming all remaining labels lie on a globally consistent odd phase.