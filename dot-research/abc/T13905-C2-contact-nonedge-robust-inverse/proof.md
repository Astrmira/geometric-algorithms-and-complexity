# 271. Robust two-sided nonedge inverse for true facet-contact nets

This is a finite physical convex-polytope complement to packet 270. It quantifies how far from neighborly the selected vertex stock and selected facet family must be for rich contact hitting hardness, even after potentially advantageous vertex deletions. In particular, the weighted probabilistic hardness route of 270 requires many vertices to have polynomially many missing neighbors. The statement concerns actual facet-contact traces, not arbitrary spherical caps or ordinary balls.

## 1. Local pair budget, exact deletion bound

Let P be any full-dimensional convex 4-polytope with vertex set V, graph G and true facet family. Let U⊂V be an arbitrary stock of n vertices. Write M(W) for the number of unordered pairs of distinct vertices in W which are *not edges of P* (not the graph of a smaller induced convex hull). Select any subfamily of actual facets. A contact trace is its intersection with U; we need hit those containing at least k vertices, k>=5. Set

    q(k)=(k-3)(k-4)>0.

If a facet contains t>=k selected vertices of U, the old graph induced on these t vertices is a planar graph: any edge of P with both endpoints on the facet is an edge of that convex 3-polytope, so it is a subgraph of its planar graph. It has at most 3t-6 edges. Thus at least q(t)/2 of its selected vertex pairs are nonedges of P.

Every one of the nonedges of P is contained in at most two true facets. Indeed if a pair is contained in any facet, the intersection of all faces containing the pair is a proper face of P. It cannot have dimension 0 or 1, since the vertices are distinct and their segment would then be an edge. If its dimension is 2, it is a ridge contained in exactly two facets. If its dimension is 3, it itself is the unique containing facet. This uses the face lattice of P, including all degeneracies.

Therefore for any selected stock W and any actual distinct facet family A,

    sum_{F in A, t_F=|F∩W|>=5} q(t_F) <= 4 M(W).               (1)

In particular the number of facets with >=k points of W is <=4M(W)/q(k). Duplicate traces only reduce the count of relevant distinct ranges.

For arbitrary S⊂U, keep all labels of S as a tentative net. Every heavy facet trace not hit by S is still heavy in W=U\S. By (1) there are at most floor(4M(W)/q(k)) remaining facets; one new label per remaining facet suffices. Consequently

    tau_k(U; chosen contact family)
       <= min_{S⊂U} [ |S| + floor(4M(U\S)/q(k)) ].             (2)

This is a useful prize-collecting vertex-deletion bound entirely in the complement of the true original graph, not a claim that its minimization is a complete facet net algorithm.

If tau_k>=c n for fixed c>0, then for every S⊂U of size <=cn/2, (2) forces

    M(U\S) >= c n q(k)/8.                                     (3)

In particular more than cn/2 of the vertices of U have missing-neighbor degree (within U) > c q(k)/8: otherwise remove all vertices exceeding that degree, obtaining an S of size <=cn/2 and M(U\S)<=c n q(k)/16, a contradiction to (3). Thus critical k of order ln n and linear contact hitting requires a robust quadratic-in-k missing-neighbor population, not just a concentrated set of exceptional nonedges.

## 2. Global incidence deficit

Put N=|V|, f1=number of old edges, I=f03=total old vertex-facet incidences, D=2N(N-3)-I. The known vertex-figure inequality

    I<=4 f1-4N

follows directly by applying the upper facet count of a convex 3-polytope to each vertex figure; Sjöberg–Ziegler arXiv:1803.04801v2 equation (2.5) records it in the flag-vector framework. Therefore

    D >= 4 (binomial(N,2)-f1)=4M(V).                           (4)

In particular D>=0. Combining (1),(2),(4),

    tau_k(U; contact family) <= floor(D/q(k)).                 (5)

Any actual contact stock U of linear size comparable to N with k of order ln N and tau_k>=c|U| requires I to lie at least Omega(N ln² N) below its maximal-neighborly value. More generally (5) holds for arbitrary U even if |U| is much smaller than N; this last asymptotic claim then has |U| instead of N.

Equation (4) and the global extremal I<=2N(N-3) are prior. The additional point is the local robust deletion profile (2),(3), which does not treat a bound on total nonedges as automatically spread through the chosen stock.

## 3. Weighted inverse for the probabilistic contact route

Use U as the hypergraph stock of n vertices and select actual distinct facet traces with original trace sizes t_F between k and K, discarding duplicate traces if desired. Define p_F=2^(-t_F), d_v=sum_{F containing v}p_F, d_bar=sum_v d_v/n, and d_max=max_v d_v, as in 270. Assume d_bar>0 and d_max<=C d_bar for constant C. All pair statements remain about nonedges in the full P. Since t_F>=k, p_F<=2^-k. The ratio q(t)/t=t-7+12/t is increasing for integers t>=5. Weighted version of the pair budget therefore gives

    (q(k)/k) n d_bar
       <= sum_F q(t_F)p_F
       <= 4*2^-k M(U).

Equivalently

    M(U) >= 2^(k-2) n d_bar q(k)/k,
    D >= 2^k n d_bar q(k)/k.                                 (6)

In the k-uniform case d_bar=2^-k times the ordinary average degree, so D>=n Dbar q(k)/k. These are additional precise quantitative obstructions for the criterion 270 in terms of the original polytope: if d_max/chi>=10 ln n and d_max<=C d_bar, then D>= (10/C) n chi ln n 2^k q(k)/k. In particular at k=c ln n this is polynomially larger than (3)'s bare critical deficit.

The incidence budget is spread under tilted near-regularity, as follows. Call a role (v,F) good when v's degree in the planar induced graph on F∩U is <=t_F/2. There are at most twelve bad roles in each facet trace, since its total graph degree is <=6t_F-12. For k>=48, the total weight of bad roles is <=12 sum_F p_F <=(12/k)n d_bar <= n d_bar/4. Put

    g_v=sum_{F: (v,F) good} p_F <= d_v <= C d_bar.

Hence sum_v g_v>=3n d_bar/4. At least n/(4C) vertices have g_v>=d_bar/2: the smaller g_v vertices contribute at most n d_bar/2, and every other one contributes at most C d_bar.

Each such good role sees at least t_F/2-1 >=k/2-1 old nonedges from v within the trace. Each pair {v,w} can be in at most two actual facets, and their combined weight is at most 2^(1-k). Thus for each v,

    (k/2-1) g_v <= 2^(1-k) deg_missing,U(v).

Combining,

    at least n/(4C) vertices have
       deg_missing,U(v) >= 2^(k-2)(k/2-1) d_bar.               (7)

Under (1) of 270 this is >= (10/C)2^(k-2)(k/2-1) chi ln n. In particular the degree upper n-1 necessarily enforces

    2^k k chi ln n = O_C(n)

for that route with growing k. The formula is a necessary condition under 270's strong weighted balance and dependency-degree assumptions; ordinary linear contact hitting by itself asserts only (3).

## 4. Dual local budget

For any selected facet family A, let M_dual(A) count unordered distinct pairs of selected facets that do NOT share a ridge of the original P. For each selected vertex v∈U, let s_v count selected facets through it. In the polar polytope (translate so the origin is interior before taking the polar), these are selected vertices of the actual corresponding dual facet. The graph of the dual polytope induced there is planar, and nonedges of that dual polytope are exactly pairs of original facets not sharing a ridge. Applying (1) in the dual gives

    sum_{v∈U: s_v>=5} (s_v-3)(s_v-4) <= 4 M_dual(A).           (8)

No selected-facet incidence is redefined after taking a subpolytope. Thus dense contact matrices require genuinely large local missing-pair budgets on both sides, and the same deletion profile is available for the dual hitting problem if one transposes the roles. This is compatible with large global fatness but not interchangeable with it.

## 5. Provenance, implications, controls

Sjöberg and Ziegler, Characterizing face and flag vector pairs for polytopes, https://arxiv.org/pdf/1803.04801, Theorem 2.5 and Lemma 2.6 characterize (f0,f03), in particular the stated extreme I=2N(N-3) is reached by the neighborly polytopes. Their equation (2.5) gives (4). But that extreme geometry has simplex facets and therefore no rich contact traces; the exact pair profile alone cannot imply hard nets. Kim and Park, Flag vector pairs, fatness, and their bounds for 4-polytopes, https://doi.org/10.55016/ojs/cdm.v16i3.71007 (2021), equations and Theorem 1.10 also discuss nonedges and the special single-nonedge fatness case. These sources motivate the inverse but do not supply an actual geometric hard contact bank satisfying 270. C6's previously recorded global rich-facet count does not imply the robust stock deletion/weighted-degree profiles without the local argument above.

Native controls use true rational inscribed product polytopes and bipyramids over inscribed prisms, including nonneighborly examples, checking exact support facets and the old graph from intersections of actual facets. They independently check primal pair multiplicities, dual pair multiplicities, deletion inequalities against exact small hitting minima, incidence deficit and weighted tilted bounds. A large regular polygon product control tests the spread inequality at k>=48 but has tiny weighted degree and is not a hard witness.

No universal lower on the number of nonedges is asserted for arbitrary ordinary heavy ball traces. In particular an inscribed polytope's non-supporting cap can have many vertices while passing through its interior, and this theorem does not permit treating that cap as a facet.
