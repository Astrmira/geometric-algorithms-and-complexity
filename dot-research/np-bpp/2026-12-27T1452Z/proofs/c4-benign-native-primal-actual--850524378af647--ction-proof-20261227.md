# Actual odd-to-odd contraction by zero-conflict graph packing and homogeneous component flips

2026-12-27, C4. Direct native primal. A genuinely nonlocal correction of a given actual odd word, different from merely trimming an improved odd word to legal weight and then losing oddness. Under a verified flexibility condition, the new word remains fully odd and the number of overfull rows decreases by a factor four. This permits repetition as long as fresh structural conditions continue to hold. No universal bipartiteness, flexibility, initial packing acquisition, or NP inclusion.

## 1. Start from any actual fully odd word

On a proper cubic native inventory with N=3m physical rows and materials, let y be any verified actual binary word odd on every row, possibly overweight. Let A={v:y_v=1} and Z={v:y_v=0}. Write W=|A| and Q for the number of actual count-three rows. All other rows have count one. Then

    3W=N+2Q.

Thus minimizing W while staying in the full odd solution chart is exactly minimizing Q. Exact is Q=0. An all-ones word is always available, but useful structure in later steps is not guaranteed.

Define the actual graph H on zero materials Z: every actual count-one row gives the edge between its two zero materials. Parallel edges, if present, retain physical row IDs. No loops (proper physical triples). Every zero occurs in precisely three count-one rows, because any row containing it has odd count but cannot have count three. Hence H is 3-regular, counting multiplicities. Its independent sets are precisely conflict-free packings contained in the current zero materials. In particular, a maximal such R can be acquired by elementary greedy, or use any verified independent set of H. This does not require a true exact target.

## 2. A general monotone odd correction for any such zero packing

Fix one actual independent set R of H. Keep every material in R zero in the new word. For each covered row (one R material), form the actual edge between its other two materials U=V\R. Current y has opposite bits on those two materials, because the row has count one and its R material is zero. Thus the actual U pair graph is bipartite, with sides given by the current bits, even when H itself is not bipartite. Include isolated U materials.

Flip either all or none of the material bits in each connected component C of this pair graph, with flip bit t_C. Every covered row stays exact-one, since its U pair stays opposite and its R material stays zero. In every uncovered original row all three materials are in U. Its original parity is odd. To retain oddness it is necessary and sufficient that the sum, modulo two, of the three actual component flip bits be zero. Repeated component occurrences cancel modulo two exactly. Thus the entire family of simultaneous flips is the genuine homogeneous binary kernel

    H_flip t = 0,

with one equation per uncovered physical row, including both currently count-one and count-three rows. The zero flip is always feasible. This is the relative q=0 slice of the actual full odd owner-phase chart, but its baseline comes from the current ODD word and its objective becomes an exact linear phase gain, not a law on arbitrary owner profiles.

For each actual U component define the signed imbalance

    delta_C = #current ones in C − #current zeros in C.

The true material weight after flipping is

    W(t)=W−sum_C delta_C t_C.

This counts every actual material exactly once. It follows that Q(t)=Q−(3/2) sum_C delta_C t_C by exact cubic incidence arithmetic, since all physical rows remain odd. A formerly count-one uncovered row may become count-three, but the summed equation is exact; no separate local loss is forgotten.

A simple target-free sufficient monotone restriction is to pin every t_C with delta_C<0 to zero (an improvement search restriction, not claiming preservation of all exact targets). The resulting actual kernel remains nonempty, containing zero. Call a component flexible if its t_C coordinate is nonzero on that kernel, equivalently is not fixed to zero. This is computed by exact Gaussian elimination. Under the uniform genuine law on the entire restricted kernel, each flexible coordinate has mean 1/2, and each fixed coordinate mean zero. Therefore one can mechanically find a flip with gain at least

    (1/2) sum_{flexible C with delta_C>0} delta_C.

Proof/algorithm: choose free basis bits of this verified binary kernel one by one. Every t_C is an explicit affine form in the as-yet unassigned bits. Its conditional mean is 1/2 if the remaining coefficient form is nonzero, or its determined bit otherwise. Calculate the exact conditional expectation of the true linear gain, and choose a bit value with no smaller expectation. After all bits fixed, reconstruct actual y(t), verify every original parity equation and W. This requires only polynomial exact arithmetic; all expectations are sums of integers and halves. The resulting word is fully odd, not merely legal-weight after trim. Every feasible restricted flip is nonincreasing in W, and if any positive-delta component remains flexible, the chosen gain is strictly positive. Thus both W and Q strictly decrease at such a step. No claim this holds for every nonexact y or every possible R.

The sign restriction is optional: the same exact CE can be applied to the signed linear gain on the full homogeneous kernel, and one may always retain t=0 if the measured actual gain is not positive. Additional exact small-component optimization of this linear objective is valid, but not required for the guarantee.

## 3. Bipartite zero-conflict graph gives a stronger exact contraction

Suppose the actual cubic zero graph H is bipartite. In each connected component its two shores have equal cardinality by regularity: counting its incident edges from either shore gives three times its size. Choose ONE shore of each such component as R (with any deterministic raw-ID choice, or evaluate both if H is connected). This is an actual independent set of size |Z|/2 and covers EVERY count-one row (each H edge meets exactly one chosen endpoint). The actual uncovered rows are now precisely the Q original count-three rows. All their materials have current y=1.

Write B=Z\R. The U pair graph of §2 has bipartition A versus B. Every remaining zero material b in B has all three original rows covered, hence degree three in this pair graph. Every current-one material a has pair-graph degree at most three, with deficit exactly its number of actual count-three incidences. For each connected U component C, counting edges from the two sides gives

    |E(C)| = 3 |B intersect C|,
    3 |A intersect C|−|E(C)| = number of original count-three incidences in C.

Consequently delta_C=|A intersect C|−|B intersect C| is NONNEGATIVE, and

    3 delta_C = number of actual original count-three incidences in C,
    sum_C delta_C = Q.

Isolated current-one vertices satisfy the same identity, with degree zero and three defect incidences. This accounting is on actual row incidences, with multiplicities.

The homogeneous flip equations occur only on original count-three rows; they allow zero or two of that row's material bits to flip. Thus every original count-one row remains exact, and each count-three row either remains count-three (zero flips) or becomes exact-one (two flips). The number of corrected count-three rows is exactly (3/2) sum_C delta_C t_C. In particular no newly bad row anywhere.

Let Q_f=sum_{flexible C} delta_C. Because all delta_C are nonnegative, no negative pinning is needed. The exact CE procedure yields gain >=Q_f/2, hence

    Q_new <= Q−(3/4) Q_f.

This is a verified conditional improvement bound on the ORIGINAL physical count-three rows. If a fixed fraction rho of Q is carried by flexible components, Q_new <= (1−3rho/4) Q. If EVERY component containing any count-three incidence is flexible, Q_f=Q and

    Q_new <= Q/4.

This is also seen directly at the actual rows: under uniform flips, each hole's three-bit projection is a uniform binary linear subspace of even-weight triples. If every one of its three material component coordinates is flexible, the three components must be distinct (a repeated pair would force the third coordinate zero; three equal would force that coordinate zero). The even subspace projection has rank two: a rank-one nonzero even vector has exactly two ones and leaves one coordinate identically zero. So all three flexible forces all four even patterns equally likely, and the only remaining count-three pattern is zero, probability 1/4. Lower ranks give probability 1/2 or 1. The weight formula above already handles the general case and requires only first moments.

The algorithm chooses an actual shore partition and computes flexibility, not an assumed hidden favorable shore. There may be many components of H, and another shore selection can be better; no polynomial optimum over all simultaneous selections is asserted. For connected H, both choices can be tested in polynomial time. A test that fails only rejects that measured direction.

## 4. Genuine iterative use and legal near certificate

Starting from any fully odd word, recompute its actual zero graph, independently acquire a new verified zero packing, build the new U pair graph, solve the actual flip kernel, and take a strictly improving word if obtained. Never reuse an old zero graph after changing y. Each successful step keeps all original physical rows odd and decreases the actual overfull count; it is not the earlier non-iterable process that trims to weight legality and may break parity.

If along all nonterminal steps one can actually acquire the bipartite zero-graph shore packing with Q_f>=rho Q for fixed rho>0, the above polynomial step gives exact-one after O(log N/rho) rounds (Q is a nonnegative integer). For full flexibility the factor is four. More generally any actual positive measured gain gives finite strict descent (at most O(N) steps), but may stall. Neither structural premise is established for arbitrary YES inventories. An all-ones start has the empty zero graph, but this does not establish favorable structure at later words. Exact verification is required after every step.

For an ordinary legal near output at any intermediate odd word one can independently delete exactly W−m=2Q/3 selected materials. This always gives weight m and true parity defect D<=2Q because each deletion toggles three actual rows. Do not feed that trimmed word into an odd-to-odd theorem unless it is independently odd (in general not). The maintained internal odd word may be overweight until Q=0; the separately verified legal near result can be retained as a certificate. Actual conflict-free packing trimming has the weaker D_pack<=4Q from the earlier full odd theorem.

## 5. Strict genuine analytic nonlocal correction control

For an arbitrary multiple M of three with M>=3, make the following proper connected cubic actual inventory. It has 4M physical materials and 4M rows; the construction is fixed, no search/tuning and no new numerical inventory run. All indices i are cyclic modulo M. Use four material groups L_i,B_i,P_i,Q_i, all distinct. Current odd word selects all P_i and Q_i (2M ones) and none of L_i,B_i.

For every i, add three actual good rows

    (B_i,L_i,P_i), (B_i,L_{i+1},P_i), (B_i,L_{i+2},Q_i).

These have count one in the stated word. The L,B zero graph is the connected 3-regular bipartite circulant with each B_i adjacent to L_i,L_{i+1},L_{i+2}; its edges are distinct even at M=3, and connectivity follows from offsets zero and one. P_i has two occurrences so far and Q_i one. Partition the M indices into fixed disjoint triples (i,j,k). For each triple add three actual rows

    (P_i,Q_j,Q_k),
    (Q_i,P_j,Q_k),
    (Q_i,Q_j,P_k).

Each is currently count three. They contribute once to each P and twice to each Q. Thus every actual material has degree three: L,B have degree three in good rows, P has two good and one overfull, Q has one good and two overfull. All physical rows proper and distinct, and the incidence graph connected because L/B good incidence is connected, every P/Q attaches to it, and other rows add links. N=4M is divisible by 3. Current W=2M, Q=M; every selected material touches a count-one row.

There is NO nonzero support-only odd removal from this incumbent (a flip supported only on current ones). Indeed, any such flipped selected material is the unique current one of one of its good rows; no other flipped bit in that row, contradicting retained oddness. Thus choosing R empty and pinning all negative-delta singleton components cannot improve it. This is a strict limitation of support-only removal, not a claim about all possible solvers.

In contrast H is connected bipartite and one of its two mechanically testable shores is R={L_i}. With this actual zero packing, the U pair graph components are exactly {B_i,P_i,Q_i}, where B_i-P_i has parallel good edges and B_i-Q_i one. Each has delta_i=1. For each fixed triple of indices the three original overfull rows impose the SAME homogeneous equation

    t_i+t_j+t_k=0.

These equations have disjoint support between triples. All phase coordinates flexible, giving the proven factor-four reduction from exact first-moment CE. In fact direct factorization of the actual flip matrix identifies its disjoint three-bit blocks; enumerate their four feasible even tuples and choose weight two in each. Then precisely two U components flip per triple. Each original good row stays exact, and each previously count-three row has exactly two flipped current ones and becomes exact. The resulting W=2M−2M/3=4M/3 and Q=0. One can test both shores from the actual incumbent's H and use this verified local flip optimization on the favorable shore. No hidden target labels are needed; the explicit description proves this is a genuine YES control. It is a short-girth analytic family (some repeated co-row material pairs), not a generic high-girth or runtime separation.

A scoped lift consequence: for any independently verified typed finite lift of this control, repeat the given incumbent and the chosen shore packing. They remain actual fully odd and conflict-free. Each lifted U component lies over one original component i, and is a graph cover onto it. The base flips with t_i=1 extend by repetition to genuine feasible flip vectors, so every lifted U component is flexible. The same factor-four bound holds at that inherited incumbent/packing (indeed the explicit repeated exact flip exists). This statement does not establish a blind favorable shore choice on arbitrary relabeling or a new lift existence/gap theorem.

## 6. Provenance and boundary

Uses the previous C4 actual owner-cycle full odd phase chart, but now starts from an arbitrary given odd word and acquires an actual disjoint zero packing, with exact linear gain for odd-to-odd changes. The new strong condition is the verified cubic bipartite zero graph and positive defect-mass phase flexibility; it makes correction iterative without parity-breaking legal trimming. The analytic control strictly escapes support-only removal by coordinated physical swaps. There is no general theorem that all YES instances, or iterates from a fixed start, meet these conditions. No new N1836 rerun or optimization; no NP⊆QP/BPP claim.
