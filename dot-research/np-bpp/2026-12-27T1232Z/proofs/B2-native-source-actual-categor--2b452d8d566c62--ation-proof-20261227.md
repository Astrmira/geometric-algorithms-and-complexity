# Actual categorical rechart by proof-row packing and weighted consensus; native XOR girth limit

Frozen 2026-12-27. Pure finite combinatorics and linear algebra. This is a nonlocal semantic rechart with a verified multiplicative defect bound rather than a strict local decoded-gain promise. It may be useful for a redundant multibit encoding or a randomized native compiler output if genuine equality certificates and adequate graph gap can be mechanically acquired. Neither is assumed universally. C4 prior phase stress/row-load and Poincare rounding are relevant standard mothers; the combined actual categorical patch + proof-row packing is distinct as coordinated.

## 1. Actual block readouts and exact physical proof inequality

Let the input be a finite physical constraint inventory of Boolean variables, each occurring in at most D actual rows, with defect U(x) the number of failed physical row IDs under actual word x. The result applies to proper OR source rows or native exact-one rows, provided each certificate below checks the intended actual truth condition. Let B_i be pairwise disjoint blocks of actual variables, each of size <=b (individual unused variables may stay unchanged). A given finite categorical readout f_i maps EVERY Boolean word of B_i to a shared finite alphabet S. Require that whenever we later ask for a category in S each relevant block has an actual Boolean pattern realizing it. A redundant-bit majority readout is one example; no code assumptions made. Total readouts avoid ignoring invalid local patterns. If a readout state is defined only under satisfying some private rows, first provide a sound separate treatment for those invalid states; the theorem does not silently omit them.

For an edge e=(i,j), verify a finite actual row set P_e certifying that no word satisfying every row in P_e has f_i different from f_j. P_e consists of actual original row IDs, not synthetic costs. Such an implication yields, pointwise for every actual word,
       1[f_i(x) != f_j(x)] <= sum_{r in P_e} 1[r fails on x].
This is immediate: mismatch cannot coexist with satisfaction of all its proof rows. For example mechanically enumerate a bounded actual patch of rows and include the full labels of both blocks in its local truth table; for every Boolean pattern of their union/patch variables, check actual row conditions and the readouts. If no all-true patch pattern has mismatch, this is a valid equality certificate independent of outside labels. If there are O(K+b) involved variables for K bounded-size rows, exhaustive verification is 2^{O(K+b)}. With bounded occurrence one can enumerate connected row patches by actual graph walks, and test actual relevant block pairs, or use externally provided mechanically checked patches. This makes any accepted small-patch edge genuine; there is no promise of enough such edges, nor of low K in a particular compiler. A globally derived exact necessary relation can also be used if its explicit physical proof satisfies the same inequality.

Choose nonnegative rational edge weights w_e such that for EVERY original row ID r,
       sum_{e: r in P_e} w_e <= 1.
A repeated occurrence of the same physical row in one proof is counted once in P_e. Different proof supports may overlap arbitrarily, with this fractional row capacity preventing double-counted loss. Multiply the preceding inequalities by their weights and sum:
       E(x)=sum_{e} w_e 1[f_i(x) != f_j(x)] <= U(x).
This is the exact weighted mismatch energy bound. One may choose uniform weights normalized by actual maximum proof-row load, or optimize a finite LP of these row-budget constraints; no favorable graph expansion follows merely from feasibility (zero weights always feasible).

Every genuine exact target has zero energy, and hence constant readout on every connected component of the positive-weight equality graph. This is an exact existence-safe quotient of categorical labels, not a prescription for a particular unknown common state.

## 2. Weighted spectral mode rechart and actual defect charge

For each connected component C of this undirected positive-weight graph, let r=|C| and L_C its usual **unnormalized weighted Laplacian**, so z^T L_C z = sum_{edges of C} w_e(z_i-z_j)^2 with each edge counted once. Suppose the verified least positive eigenvalue is >=gamma>0 (or use its own gamma_C and sum the analogous bounds). Components of size one require no change. This spectral certificate is mechanical, e.g. given rational weights and rational gamma, exactly test positive semidefiniteness of L_C-gamma (I-J/r) on the full space; floating-point approximations alone are not certificates. One could search weights and a common gamma by semidefinite feasibility, then accept only a verified rational inequality and the row budgets. This is a conditional certified graph acquisition, not an assertion of a universal lower gap.

For any actual word, let n_s count blocks in C of readout s. Form the actual indicator vector z_s with entries 1[i has readout s]. The mismatch energy in C equals
       E_C = (1/2) sum_s z_s^T L_C z_s,
because a disagreeing edge contributes exactly two squared indicator differences and an agreeing edge none. Standard Poincare on the centered indicators gives
       E_C >= (gamma/2) sum_s || z_s - (n_s/r) 1 ||^2
           = (gamma/2) (r - (sum_s n_s^2)/r)
           >= (gamma/2) (r - max_s n_s).
Last inequality uses sum_s n_s=r and sum n_s^2<= (max n_s)r. This proves that at most 2E_C/gamma blocks are outside a largest readout mode. No binary assumption on S and no independence of local words.

Choose the actual mode in each component (arbitrary deterministic tie), keep its currently matching blocks unchanged, and for each nonmode block set some actual Boolean pattern realizing that mode. This is possible by the stated alphabet-accessibility condition. At most b physical labels per changed block are flipped; distinct blocks do not share variables. If not every mode is permitted in every block, check the actual shared domains and do not use the estimate blindly: choosing a mode unavailable in a block is invalid. We do not assume that the chosen realizing pattern already satisfies every local row; instead account for every physical change. With common gamma,
       #changed labels <= (2b/gamma) sum_C E_C <= 2b U(x)/gamma,
       U(x_rechart) <= U(x) + D·#changed labels
                    <= (1 + 2 D b/gamma) U(x).
The second inequality counts potentially newly failed physical rows by changed-label incidences (overcount harmless), not by a surrogate defect. Verify the resulting word on all original rows. With component-specific gamma_C the analogous bound is 2b sum_C E_C/gamma_C. At an exact target, no mode changes are needed. Hence retaining only component common states preserves all exact targets' readout coherence; for near words this is a measured multiplicative defect cost. It is NOT a strict monotone defect rechart, and in a promise reduction one must separately check that its propagated error remains below the actual gap threshold. This avoids the stronger strict-local-decoding assumptions ruled out by the prior actual Hamming plateau.

A related elementary special case for directed literal implication certificates, rather than equality: if bits are required to satisfy certain actual implications proved by patches in the same fashion, logical SCCs can be collapsed and a nearest implication-closed assignment under given unary Hamming costs is a standard mincut closure problem. This provides a measured rechart distance but no uniform small-distance theorem merely from few violated implication edges; a long directed chain may require many changes after one violation. The spectral equality theorem has explicit extra conditions rather than implicitly assuming that bound.

## 3. Native cubic GF2 raw equality certificate size and proof-packing trace barrier

Now specialize to an actual native simple 3-uniform 3-regular square incidence inventory on N physical rows and N physical materials, actual Berge girth g. Every original exact-one row implies its odd parity equation over GF2 (RHS one). A raw binary equality proof is an XOR of a subset R of actual row equations whose left support is precisely two distinct material labels {u,v}. No additional external pins, weighted relations or hidden complement offset equations are permitted in this statement.

**Lemma.** Every such proof contains k=|R|>=g distinct actual rows.

Proof. Sum the individual ternary row support parities modulo two. Since the XOR support has two labels, 3k modulo two is zero, so k is even, and nonempty proof has k>=2. Take the actual incidence subgraph consisting of precisely those selected row vertices, all their neighboring material vertices and all their incident edges. Its E=3k. Material degrees in this subgraph are in {1,2,3}; let n1,n2,n3 be their respective counts. XOR support exactly {u,v} says exactly two materials have odd selected incidence degree, hence n1+n3=2. Also
       3k=n1+2n2+3n3=2+2n2+2n3.
The vertex count is V=k+n1+n2+n3=k+n2+2, so
       E-V = 3k-(k+n2+2) = k/2-1+n3 >=0.
Any nonempty finite forest has E<V. Thus this actual incidence subgraph contains a simple cycle. It alternates distinct actual row and material vertices, and uses at most k of the selected row vertices. It is a physical Berge cycle of length at most k, so k>=g. The constant on the raw XOR equation is k mod2=0; it proves equality x_u=x_v, not a complement relation. If extra fixed unit assumptions are allowed, this raw size proof need not apply, explicitly outside scope.

For any actual binary word, an endpoint mismatch violates the resulting parity equation and therefore at least one of its actual selected row parity equations. Failing an odd parity equation implies failure of the original exact-one row. Thus this raw equality proof satisfies the physical row-failure inequality of Section 1.

**Consequence for proof-packed spectral coherence.** Consider any collection of disjoint nontrivial actual material alias classes, using only these raw XOR certificates to put equality edges inside classes. Let M_alias be their total number of physical material vertices, and require M_alias>=cN for some fixed c>0. Suppose the positive-weight edge graph is connected inside each class (otherwise its claimed full-class spectral gap is already zero). With the physical row budget from Section 1, the size lemma implies
       g sum_e w_e <= sum_e w_e |P_e|
                     = sum_{physical rows r} sum_{e:r in P_e} w_e
                     <= N.
The sum of traces of the class Laplacians is therefore <=2N/g. The number of positive eigenvalues over all connected classes is sum_C(|C|-1)>=M_alias/2>=cN/2 because every class has at least two vertices. Their smallest positive eigenvalue is at most the trace average, so **at least one** class has verified gap limited by
       gamma_C <= 4/(c g).
Equivalently, a common uniform gap gamma cannot be a fixed positive constant if g grows and an extensive fraction of materials must be covered by nontrivial aliases. This is a real physical proof-packing limitation: the simple per-row packing plus uniform Poincare route cannot certify a constant robustness factor on every such class solely via raw XOR proofs. It is not a claim that all class eigenvalues are small, that near words cannot be rounded by another algorithm, or that correlated proofs/linear cancellation/unit-aware certificates cannot do better. Exact equality-safe collapse remains true. A factor growing with g may still be useful if initial defect is sufficiently smaller than the target gap. This is not a general integrality, decoder or runtime lower bound.

## 4. Nonlocal guard pin and SCC bypass of the separate actual Hamming plateau

For context the previously proved explicit proper exact-five ordinary source with positive-density bad incumbent but no small strict Hamming gain is
 B2-native-source-ordinary-exact5-actual-positive-density-YES-linear-radius-Hamming-net-gain-plateau-and-local-canonicalization-reduction-obstruction-proof-20261227.md.
It also gives a concrete example of why an alternative trajectory or implication projection can bypass a local-move bound.

Mechanically search actual rows for the guard pattern: a variable z appears negatively in four rows with the same pair of other labels a,b and all four sign combinations of a,b, and has exactly one further occurrence, positive z in its external row. If z=1, exactly one of the four guard rows is false for every a,b assignment; changing z to 0 makes all four true. The only external row can lose at most one satisfied row. Hence pinning z=0 **never increases actual defect**, on ANY word, not just exact ones. This exact weighted local dominance requires the actual occurrence inventory just stated. It can be applied one variable at a time; no target or global mode presumed.

In the particular plateau family this raw pattern identifies each arc guard z_e. After these pins all guard rows are true regardless of their private a_e,b_e values. Each such label's sole remaining occurrence is negative in a filler row, so set all a_e,b_e=0, again never increasing defect. With these pins all fillers true, remaining arc rows are actual width-two implications u->v, and all rewards positive triples. Canonical core objective is exactly outgoing violation arcs plus untouched reward triples. The directed core includes an actual Hamiltonian permutation cycle and is a single SCC. Each initially bad reward's required true label forces that entire SCC true under the remaining implications. Compute SCC in this explicitly recovered graph and set its labels to 1, yielding the actual exact word for this family, a genuinely global move changing linearly many core bits. All original rows verify. This is not asserted for arbitrary guard-containing source; this particular constructed family is easy globally. It confirms the earlier plateau is a local-move obstruction only.

Generic clause-patch implication certificates or weighted local dominance could support nonlocal rechart similarly when mechanically verified. The native exact-one compiler's constant-gap projection is not automatically a strict local-gain preserving decoder, so that local plateau does not rule it out. Nor does the present proof-packed spectral method give a universal good output family for it.

## Scope

The categorical proof-packing/rechart statement is mechanical conditional mathematics, allowing multibit readouts and a measured multiplicative change in actual defect. The native high-girth trace limitation is specific to raw XOR equality proof supports and per-row nonnegative packing; no unrestricted reduction or algorithm bound. The exact SCC bypass is a checked structural argument on the previous analytic family only. No numerical rerun or new benchmark.
