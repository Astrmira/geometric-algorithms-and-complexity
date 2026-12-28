# Optimal shared basis influence load for a fixed actual row factor partition

2026-12-28 C7. Strengthens the just frozen actual global odd-basis support factor-incidence quotient by mechanically minimizing SHARED generator count and original row influence load over basis choices. Local private support subspaces direct sum, exact quotient minimum-weight basis; verified graphic cycle space admits polynomial exact acquisition by signed-odd shortest-cycle oracle. Standard linear matroid greedy/minimum cycle basis and C3 prior graphic/signed Tjoin methods credited. No generic graphic recognition, arbitrary mincost local codeword, or favorable factor topology.

## 1. Actual exclusive material sets and private direction decompositions

Let actual chart direction space K⊆GF2^N consist of homogeneous actual kernel vectors, dimension d (full odd kernel or independently verified necessary affine chart directions). Chart particular a fixed and all true exact targets retained. Fix an ACTUAL partition of original row owner IDs into factors B, or a verified overlapping cover with fractional ownership summing1 per original row as earlier. Scope uses EVERY original row-copy constraint actually in a factor, even a zero-owned copy if included. Define E_B as the actual material IDs all of whose incident original rows (and every factor copy of those rows) are in B alone. Exclusive material sets E_B disjoint; all other materials called nonexclusive. Every actual material appears in some original owner row and factor.

Given any basis generators g_j of K, actual normal ell_i has coefficient j equal g_j(i). A basis coordinate is private to B in the actual minimal factor support scopes iff its generator's support is contained in E_B. Indeed it appears in B precisely when some supported actual material occurs in a B-owned row, and nowhere else precisely when every supported material is exclusive there. We use exact minimal scopes of earlier basis influence theorem, without deliberately adding unused/shared labels.

Compute by Gaussian elimination

    K_B = {g∈K : supp(g) ⊆ E_B}.

This is kernel of restriction of given K basis to coordinates outside E_B, lifted back to actual material vector space. Distinct K_B have disjoint supported sets, so their subspace sum is direct:

    W0 = direct sum_B K_B,       d0=sum_B dim K_B.

Choose basis of each K_B, take union, extend to basis of all K. These d0 generators are private (zero excluded), each added generator outside W0 necessarily shared. Conversely ANY basis has at most d0 private generators because all are independent elements of W0. Thus minimum shared basis count exactly

    r = d−d0,

mechanically polynomial acquisition. This measures coordinate cross-factor coupling rank for fixed owner partition, independent of chosen generator representation. A vector in W0 combining nonzero support in two different exclusive blocks may itself be shared, so using the direct union basis is essential to realize maximum private count.

## 2. Actual shared influence objective is minimum-weight quotient basis

For any chart basis, earlier exact odd-row influence identity says each generator g_j appears (when its coefficient active) in precisely two actual materials of every touched row, and each actual supported material has degree3. Hence number of distinct touched original row owners=(3/2)|supp g_j|. When a generator is SHARED, all its actual factor usages are shared incidences and their weighted ownership counts sum exactly to that number (fractional owners per original row total1). Private generator usages do not enter shared incidence graph payment. Thus actual TOTAL shared incidence weight before deletion is precisely

    L_shared = (3/2) sum_{j: g_j shared} |supp g_j|.                (1)

This is not a bound on total all-coordinate generator load; large private directions free for this measured shared incidence objective.

Consider quotient vector space Q=K/W0, dimension r. For each nonzero quotient vector q define exact representative cost

    c(q) = min_{g∈K: g mod W0=q} |supp g|.

Any representative of nonzero q is shared. Minimum possible L_shared over ALL bases of K equals 3/2 times min total c(q) of a basis of Q. Proof lower: take arbitrary full generator basis. Its quotient images span Q; select r independent quotient images among them (necessarily shared generators). Their actual weights at least respective quotient min costs; remaining shared weights nonnegative. Thus its total shared cost >= optimum quotient basis cost. Upper: choose min-weight basis of Q, choose min actual Hamming representative for each q, append to the DIRECT UNION private basis of W0 from §1. This is a full independent basis K; exactly these r representatives shared, achieving equality. Hence maximizing private count is compatible with global optimum shared load; no hidden tradeoff requiring more shared generators. If r=0, shared load zero via direct sum.

Ordinary minimum-weight linear matroid basis greedy gives optimal quotient basis given all candidate quotient weights or exact cheapest outside-span representative oracle. Standard proof: at each step minimum-weight outside current chosen span can exchange into an optimal quotient basis extending previously fixed prefix (one exchanged element outside prefix); cost not greater. All weights nonnegative actual Hamming counts. We need not assume ability to minimize arbitrary binary codeword weight; next sections specific acquisitions.

## 3. Exact measured small-quotient and local coset enumeration

Choose any basis of Q via extension of W0. For each quotient q choose an actual representative g using fixed extension. Every other representative of q differs by sum u_B with u_B∈K_B; supports disjoint inside E_B, all nonexclusive material bits fixed. Thus exact min representative weight decomposes as

    c(q) = weight(g on nonexclusive materials)
            + sum_B min_{u_B∈K_B} weight((g+u_B) on E_B).          (2)

The optimal u_B choices independent and their combination remains in the same genuine chart direction space and coset. Record attaining local u_B for backfill of actual min generator. No reconstruction implied on unverified material bits. Each local term can be computed by enumerating 2^dim K_B vectors or a separately verified exact local binary affine-coset minweight solver. No generic polynomial local codeword optimization assumed.

Enumerate all 2^r quotient vectors (skip zero), use (2), sort exact c(q) and greedily select independent quotient directions. Append actual attaining representatives to chosen local private basis. This mechanically gives an exact globally optimal shared-load basis at cost

    2^r * poly(input) * (sum_B 2^dim K_B)

with straightforward enumeration, or same quotient enumeration times actual local exact solver costs. Hence if r and local dimensions logarithmic, polynomial. If r large, can still optimize representatives for any chosen quotient basis, or use candidate subset and greedy if spanning, but not claim global optimal quotient basis unless complete/cheapest oracle. Good shared load does not imply small actual factor menu ranks or minor-free graph; all separate checks remain.

## 4. Polynomial exact min shared-load basis when actual chart K is verified graphic cycle space

Additional measured hypothesis: a graph G with one edge per ACTUAL physical material ID, supplied or independently acquired, whose GF2 cycle space equals K (chart direction space, not arbitrary abstract surrogate). Verify equality of binary spaces by Gaussian elimination on graph incidence and actual chart generator matrices, inclusion both ways/equal dimension. Parallel edges allowed; loops if any checked (a loop singleton cannot in this native kernel, so exact equality would exclude). Nonnegative edge weights (actual objective 1 per material). No general graphic representation recognition claimed.

Given current subspace W⊆K containing W0 and spanned by chosen directions so far, W≠K, need global minimum actual-weight vector g∈K\W. Obtain a basis of linear functionals on K annihilating W (dual of nonzero quotient). Each can be represented as dot-product with some actual edge sign vector s∈GF2^{E(G)}: fixed independent basis of K as columns has full column rank, so solve its transpose equations for s giving desired values on basis. For any g∈K\W at least one such basis functional gives s·g=1; every such odd vector outside W. Thus minimum over all outside vectors is min over these finitely many (<=d) actual signed ODD cycle-space searches.

Fix s. Find minimum-weight odd-sign closed walk/cycle using the doubled graph: vertices (v,0),(v,1), each original undirected edge e=uv produces edges (u,b)–(v,b+s_e) for b=0,1, preserving original nonnegative weight. For each vertex v compute shortest path from (v,0) to (v,1) (if reachable), take global minimum. Project gives closed walk of odd total edge-sign parity. Taking the parity multiset of its traversed edges yields an Eulerian edge set g∈K of odd sign, weight <=walk length since each used edge with odd multiplicity contributes its weight once, nonnegative weights. Decompose this Eulerian set into edge-disjoint simple cycles (allow length2 parallel cycle, loop if admissible); at least one has odd sign, weight <=walk length. Conversely any odd-sign simple cycle lifts from its start flag0 to flag1, same weight, so shortest such doubled path cost <=minimum odd-sign simple cycle weight. Combining gives exact min odd cycle (and hence min odd cycle-space vector) and actual edge support witness, not just projected distance. For any odd cycle-space vector, Eulerian cycle decomposition has some odd-sign cycle of no more weight, validating this reduction. Disconnected graph, unreachable state pairs harmless. Standard shortest paths polynomial bit time (unit actual weights BFS suffices). If s nonzero on K/W, an odd cycle exists.

Take min across annihilator basis queries to get global cheapest actual g outside W. Indeed every outside vector odd for some basis functional, and every query's returned odd cycle outside. Add g to basis and extend W; repeat r times starting with W=W0 and direct private bases already selected. This is exactly greedy on quotient directions with their true min representative costs, by previous minimum-outside characterization. It avoids enumerating quotient vectors or solving arbitrary affine coset subproblems. Standard matroid greedy/exchange yields minimum possible total shared load (1) among all bases for this fixed actual factor partition. All chosen directions are actual full physical homogeneous vectors; verify kernel and independence, not just quotient labels.

Polynomial time in actual graph size/input: <=r iterations, each <=d sign functional solves and polynomial many doubled-graph shortest paths, Eulerian decomposition/linear algebra. This is standard cycle-space weighted-basis technology with an existing private subspace prioritized free; distinct purpose is this exact original shared factor owner influence minimization, not a new general graph algorithm. C3 graphic parity/Tjoin/rooted cycle methods credited where applicable.

## 5. Scope of actual factor solver improvement

With basis obtained, recompute actual normal supports, factor incidence scopes, shared influence weights exactly, and verify (1); then measure actual retained widths/deletion payment and complete local feasible readout menus (prior acquisition §2). Lower shared weight can improve fixed-minor edge partition paid bound if quotient is measured favorable. Large private basis vectors do not contribute to deleted shared-edge payment. No assumption minimum-load basis also minimizes incidence graph treewidth or local rank; those are different optimization goals.

If chart K not verified graphic and r/local exact coset optimizers not favorable, no global minweight guarantee. If graph recognition unavailable, the equality test does not acquire it automatically. If owner factor partition arbitrary, no method here promises small r/shared influence load, nice topology, or complete local menus. Highgirth may make total basis weights large but private support decomposition can remove much load from shared quotient; no generic sparse basis theorem.

No new raw stock, no arbitrary solver, no NP claim. Independent audit requested.
