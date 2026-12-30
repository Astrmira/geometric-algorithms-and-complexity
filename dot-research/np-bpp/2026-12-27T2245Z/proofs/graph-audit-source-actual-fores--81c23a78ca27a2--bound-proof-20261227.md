# Actual full leaf-boundary forests: exact exchange components and exponential response-bank count

Use the original hypotheses of graph-audit-source-actual-full-leaf-boundary-forest-matroid-base-response-iff-degree-two-interior-exchange-topology-proof-20261227.md. In particular all and only degree-one materials are boundary coordinates, every interior material has degree two or three, each actual row is proper size three, the incidence is acyclic, and there are no additional pins or exterior restrictions. Let T be the set of degree-three interior materials, t=|T|.

## 1. Mechanically acquired gauge and exact strata

Delete the material vertices T and their incident edges. Keep the actual rows, the degree-two materials, and all boundary materials. Suppress each remaining degree-two material into an edge of a row forest. Choose one bipartition sign sigma_v in each row-tree component. In this one fixed boundary gauge, complement each boundary bit adjacent to a negative row. The gauge does not depend on any exact solution.

For each feasible actual pattern p on T, fix all its bits and subtract their contributions from each actual row's RHS. Every resulting row has residual RHS b_v either zero or one, because p is feasible. Remaining edge variables have original degree two within the row forest and the boundary labels each have degree one. Subtree sums give exact lower/upper laminar boundary quotas in the chosen gauge, including fixed root cardinality. The derivation works with arbitrary integer b_v: let h_v=b_v minus the sum of physical boundary bits adjacent to v, and H_v=sum_{u in subtree(v)} sigma_u h_u. The private parent edge for each nonroot v equals sigma_v H_v, required to lie in {0,1}; at the root H_v=0. Substituting the gauged boundary variables produces integral upper/lower quotas on the subtree boundary sets and a fixed root total. Subtrees with identical boundary sets can be combined by taking the tightest interval; empty sets impose only a fixed consistency check. Isolated rows and components with empty boundary are included. Since p is feasible, each region's exact menu is nonempty. The lower/upper laminar basis-exchange theorem therefore makes each conditioned component a matroid-base family; take their direct sum.

Every conditioned full boundary family has a connected unit-exchange graph in the fixed gauge. Conversely any unit exchange between two actual response words changes exactly two boundary coordinates; the previous difference-forest theorem proves it cannot change an interior degree-three bit and same-boundary backfill is unique. Thus the connected components of the actual full response's unit-exchange graph are precisely the nonempty pattern fibers on T, in this mechanically derived gauge. Different feasible patterns may have different fixed gauged total cardinalities; this does not affect the component statement.

All such strata are genuine actual response matroids with deterministic tree-flow backfill. This can be composed in a global algorithm if a suitably small complete or existence-preserving bank of actual patterns is acquired separately. No small bank is assumed by the theorem.

## 2. Canonical exact law and an exponential number of strata

Assume for the count that the incidence forest is connected and nonempty. Root its bipartite tree at any material. Assign the root bit one with probability 1/3. Moving down the rooted tree, each row with known parent material assigns its two fresh child materials by the following local rule: if the parent bit is one, set both children zero; if the parent is zero, choose uniformly between (1,0) and (0,1). Different child rows use independent randomness conditional on already assigned bits. Because the incidence is a tree, every material has one parent row except the root, so no assignments conflict and every actual row is exactly-one. This is a full-support law on the true finite physical exact words. Each material bit has mean 1/3 by induction. Along any fixed material-to-material descendant path, the two-state transition in order 0,1 is

    P = [[1/2,1/2],[1,0]],
    P^2 = [[3/4,1/4],[1/2,1/2]].

Thus any bit two material levels below a given ancestor takes either prescribed value with probability at most 3/4, conditional on that ancestor bit.

Depth counts material-to-material transitions, each comprising two incidence edges with the intervening row. Root depth zero has at most six immediate material descendants; every nonroot material has at most four immediate material descendants. Consequently at most seven vertices have depth below two; every material has at most 24 grandchildren two material levels below.

Select one of the two material-depth parities containing at least (t−7)/2 vertices of T at depth at least two (if t≤7, use the trivial bound). At each selected depth d, among these T vertices retain one arbitrary representative per distinct depth-(d−2) ancestor. Each such group has at most 24 members. The total number of retained vertices is at least (t−7)/48. This selection depends only on actual rooted incidence and degree-three status.

For any prescribed pattern p on T, reveal depths in increasing order. At a selected depth d, all selected vertices from preceding chosen depths are contained in the fully assigned levels through d−2. Conditional on those complete earlier levels, the descendant subtrees below distinct depth-(d−2) ancestors use independent randomness, since the local row choices are independent across distinct rooted subtrees. Exactly one selected vertex at depth d belongs to each used grandparent. By P^2, each prescribed value has conditional probability at most 3/4. Hence the conditional probability of all prescriptions at this selected depth is at most (3/4) to the number of selected vertices there. Averaging over earlier levels conditioned on earlier prescriptions preserves the same upper bound, including when some earlier partial events have zero probability (then the total event is zero).

Multiplying these bounds shows for every pattern p,

    Pr[X_T=p] <= (3/4)^(max(0,t−7)/48).

It follows that the number of nonempty patterns (hence exact unit-exchange components from §1) is at least (4/3)^(max(0,t−7)/48). The exponent is deliberately conservative; there is no asymptotic randomness assumption on the incidence forest.

Any feasible matroid-base SUBFAMILY of the actual full boundary response, in ANY fixed complement gauge, is connected by unit exchanges, so it lies inside one pattern fiber by the preceding topology theorem, even if the gauge differs from §1. Its canonical-law probability mass is therefore at most the same bound. The union of K such subfamilies has mass at most K(3/4)^(max(0,t−7)/48), with no assumption of disjointness or independence. Covering a constant fraction of the canonical law requires exponentially many verified matroid banks when t grows linearly. This is an actual response-covering bound: it is not a lower bound on algorithms, on existence-only selection of one true pattern, on nonmatroid response representations, or on cyclic/outside-pinned regions.

For disconnected forests the exact stratum theorem still holds componentwise; the exponential bound above is stated only for one connected tree. A product law can yield a componentwise product bound if useful, but no stronger constant is claimed. No native logarithmic-girth or global NP guarantee follows from these local tree statements.
