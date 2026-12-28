# All nonzero cardinality slices in the supplied exact-dual cubic rainbow-matching formulation have linear odd-color affine rank

NAV addendum, 2026-12-28. Independently conceptually audited by Graph; C3 confirmed that the full perfect-matching parity-rank identity itself is the earlier C3/C7 result, NOT a new identity of this addendum. The new result is the exact full even-direction rank of every nonempty proper cardinality slice, via a connectedness argument for the color co-occurrence graph. Also included is a self-contained elementary high-girth nullity estimate sufficient for the linear lower bound on the full perfect-matching slice, without relying on a stronger previously archived bound. No new raw instance, randomized lift, or stock selection is used.

## 1. Actual native formulation and exact scope

Let the actual incidence matrix A have N material columns and N row owners, with three distinct materials per row and three distinct incident rows per material. Assume N=3C and a supplied exact dual row subset U: every material belongs to exactly one row of U. Thus |U|=C. Let G have the 2C remaining row owners as vertices, and one edge for each physical material, joining its two incident non-U row owners. Label this edge by its unique U-row color. Each vertex of G has degree three and each of the C colors occurs on exactly three edges. Assume G is bipartite and simple. For example, this follows from the supplied three exact dual row colors in the previously verified typed compiler/lift construction, with incidence girth>4 for simplicity. Each of the two non-U row colors is a shore. No blind acquisition of U or the bipartition is claimed.

Write B for the 0/1 vertex-edge incidence matrix of G and P for the C-by-N color-edge incidence matrix over GF(2). The actual full matrix A, after permuting rows, is [B;P]. Let c_G denote the number of connected components of G. An actual matching M of size s has color parity vector z(M)=P 1_M in GF(2)^C. Let

    H_s = span_GF(2) {z(M)+z(M') : |M|=|M'|=s},
    r_s = dim H_s.

These are the full-color affine ranks of the true matching parity support, not a rank of an arbitrary relaxed menu or a particular set of sampled matchings. For s=C the matchings are perfect. For any s, choosing one edge per odd-occurring color from M gives an actual disjoint physical packing and legal D=N-3 wt(z(M)). Exact rainbow perfect matching is exactly the native D=0 target. An exact support or Pfaffian fingerprint algorithm exponential in r_s is valid under its earlier measured low-rank premise; this addendum shows that this particular FULL-COLOR rank premise fails on the present class at every nonzero slice, even on easy YES instances. It does NOT rule out restricted matching faces, local ranks, projected coordinates after substantial pruning, non-affine compression or other algorithms.

## 2. Full perfect-matching incidence direction span (review of prior theorem)

Every finite cubic bipartite graph has a decomposition into three perfect matchings: for any set S of one shore, 3|S| incident edges go to its neighbors, and each neighbor receives at most three, so Hall gives a perfect matching. Remove it, repeat for the remaining two-regular then one-regular graph. Thus every edge of G lies in some perfect matching. Fix a reference perfect matching M0. Contract each matched edge to one vertex, index it by i, and orient every nonmatched edge from its left endpoint's contracted vertex i to its right endpoint's vertex j. Distinct actual edges remain distinct arcs; connected components of the underlying contracted multigraph correspond to connected components of G. Every arc lies on a directed alternating cycle: take a perfect matching containing the arc and decompose its symmetric difference with M0 into alternating cycles. Thus weak components are strongly connected. A directed simple cycle can be switched against M0 to obtain a genuine perfect matching, including the usual length-two directed case; the actual matched and nonmatched edge slots are distinct.

For completeness directed cycle vectors span the GF(2) ordinary incidence kernel of this directed multigraph when each weak component is strongly connected. In one component choose root r and a directed path P_v from r to each vertex v, using its edge incidence vector modulo two. For an arc e:u→v, choose also a directed path Q_v from v to r. The vector

    b_e = P_u + e + P_v

is the sum of the two directed closed-walk vectors P_u+e+Q_v and P_v+Q_v. Each directed closed walk is a sum of directed simple cycle vectors by successively removing closed subwalks. If w is an arbitrary GF(2) undirected cycle-space vector, every vertex meets an even number of its incident arcs, and

    Σ_{e:w_e=1} b_e = w,

because every P_v occurs its degree number of times, even. Hence all undirected cycle-space vectors lie in the directed-cycle span.

Contraction is a linear isomorphism from ker B onto that cycle space on nonmatched edges: each matched edge bit is uniquely recovered from the parity of the selected nonmatched edges at its left endpoint. The right endpoint parity agrees exactly when the contracted vertex has even degree in the selected nonmatched edges. Conversely every such arc vector lifts this way to ker B. Consequently directed simple cycle switches give a spanning set of ker B, while every perfect-matching difference already belongs to ker B. We have

    span{1_M + 1_M0 : M perfect} = ker B.               (2.1)

In particular its dimension is N-2C+c_G, since standard GF(2) graph incidence rank is vertices minus components (a spanning forest gives independent columns and component sums are the only row constraints).

Apply P to (2.1). If d_2=dim ker_GF(2) A, rank of P on ker B is dim ker B minus dim(ker B∩ker P)=dim ker B-d_2. Therefore

    r_C = N-2C+c_G-d_2 = C+c_G-d_2.                  (2.2)

This is the already archived C3/C7 identity, reviewed here to make the new proper-slice proof self-contained. Prior exact source stem:
- c3-c7-native-actual-supplied-dual-bipartite-cubic-colored-perfect-matching-syndrome-rank-cycle-space-cut-annihilator-GF2-kernel-nullity-exact-identity-expanding-component-Moore-code-distance-Singleton-bound-method-obstruction-proof-20261228-addendum.md
- Cross-field continuation: c3-c7-native-actual-supplied-dual-bipartite-matching-cross-field-circulation-color-rank-nullity-identity-GF3-affine-raw-feasibility-equivalence-rankone-YES-cost-capped-p-state-shortest-cycle-strict-cross-field-controls-proof-20261228.md.
The earlier archive also addresses scope with supplied dual rows; no novelty is claimed for (2.2).

## 3. New exact full rank of every nonempty proper size slice

The central observation can be made for any simple bipartite graph with C vertices per shore, E>2C edges, every edge contained in some perfect matching, and arbitrary nonempty color classes. Here E=N=3C, and C≥3 for a simple cubic graph. Construct the auxiliary CO-OCCURRENCE graph K on the colors: two distinct colors are adjacent when some genuine perfect matching of G contains an edge of each. Every color appears in a perfect matching because every edge is allowed. We prove K is connected. This does NOT require detecting its adjacency computationally.

Suppose K has k components. Each perfect matching uses colors from exactly one component: if it had colors in different components, that would create an edge of K between them. Let G_i consist of all edges whose colors lie in component i. Every G_i contains a perfect matching, since it contains a color and every edge is allowed. In particular G_i spans all 2C vertices without isolated vertices, and c_i=#components(G_i)≤C. Its edge set is disjoint from every other G_j and Σ E_i=E.

The proof of (2.1) applies without change to any bipartite graph all of whose edges lie in at least one perfect matching. Thus the incidence direction span of all G-perfect matchings has dimension E-2C+c_G. On the other hand, selecting one reference perfect matching M_i in each G_i, differences of perfect matchings within G_i lie in ker B_i, of dimension E_i-2C+c_i. Extend vectors by zero outside the edges of G_i. Any global perfect-matching difference is generated by those within-component differences, plus the k-1 differences M_i+M_1. Consequently

    E-2C+c_G
      ≤ Σ_i (E_i-2C+c_i)+(k-1)
      = E-2kC+Σ_i c_i+k-1
      ≤ E-kC+k-1.

Equivalently (k-2)C+c_G≤k-1. If k≥3 and C≥2, the left side is at least 2(k-2)+1=2k-3>k-1. If k=2, necessarily c_G=1 and c_1=c_2=C; each G_i has C components on 2C non-isolated vertices, hence every component consists of exactly two vertices. SIMPLICITY then implies every component is a single edge, so each G_i has exactly C edges. Their union has 2C edges, contrary to E>2C. Thus k=1.

Now fix any 1≤s<C. For an edge {a,b} of K, choose a perfect matching M containing a physical edge e of color a and f of color b. The edges e,f are distinct and disjoint. From M minus {e,f}, select a common set T of exactly s-1 edges; this is possible because C-2≥s-1. Then T∪{e} and T∪{f} are actual matchings in the same cardinality-s slice, with parity difference exactly unit_a+unit_b. Since K is connected, the span of these unit-pair directions is the full even-parity subspace on the colors. One may see this by taking any spanning tree of K: summing along the path from root color to color a gives unit_root+unit_a. They are independent for the nonroot colors. Conversely every size-s matching has parity coordinate sum s modulo two, so every difference belongs to that even subspace.

In our native class there are C colors. We obtain the exact result

    H_s = {w in GF(2)^C : sum w=0},  r_s = C-1,
                   for EVERY 1≤s<C.                  (3.1)

The affine hull itself is the entire parity-s hyperplane, irrespective of rainbow existence. This emphatically does NOT mean every parity-s vector is attainable: only the affine span is full. In particular affine-hull membership alone cannot distinguish YES from NO on these proper slices. The zero slice has one empty matching and rank zero.

Simplicity and E>2C matter to the connectedness proof: a simple even cycle has exactly two complementary perfect matchings, and if they use disjoint color sets the co-occurrence graph can have two components. This is a boundary of the proof, not an obstruction for the cubic native case.

## 4. Self-contained high-girth nullity estimate and linear full-slice bound

Here is a weaker than some prior estimates, elementary bound that suffices without importing an unlocated stronger coefficient. Consider any sequence of actual proper cubic native incidence graphs with bipartite incidence girth g→∞ (in particular logarithmic girth). Uniform random reveal of each material coordinate independently with probability 1-ε, where 0<ε<27/32 is fixed. For a homogeneous GF(2) kernel word, a row equation allows recovery of one unknown material whenever its other two materials are known. Iterate this deterministic peeling rule. Recovery depends only on the reveal flags, not on particular bit values.

For tree-like local neighborhoods, define the cavity unknown probability q_0=ε for a material excluding its parent row. At time t+1 it remains unknown precisely when it was not revealed and neither of its other two neighboring rows can solve it from their two child materials at cavity time t. Each such row fails when at least one of two child messages is unknown. Distinct subtrees have independent reveal flags, hence

    q_{t+1} = ε [1-(1-q_t)^2]^2
            = ε (2q_t-q_t^2)^2
            ≤ (32ε/27) q_t.                          (4.1)

Indeed for 0≤q≤1, q(2-q)^2 has derivative (2-q)(2-3q) and maximum 32/27 at q=2/3. The multiplier in (4.1) is strictly less than one. A root material has THREE rows available, so at comparable depth its unknown probability is at most the corresponding cavity probability (the third factor in [0,1] only lowers it).

For each fixed t, sufficiently large girth guarantees that these depth-t computations are trees, uniformly at all actual material owners. More explicitly radius 2t+2 below g/2 suffices. Choose t tending to infinity slowly with g within that radius bound. Then the expected number of materials still unknown after those rounds is o(N). Tree messages are legitimate actual recoveries: the excluded-parent cavity procedure is a subset of globally available row recoveries, so global synchronous peeling can only recover additional bits. The root residual probability bound thus also bounds the actual remaining unknown set T.

Let S be the initially revealed set. For each reveal realization, the coordinates S∪T determine the whole homogeneous kernel word: simulate the known recoveries, with all T bits also specified. Equivalently any two kernel words agreeing on S∪T agree everywhere, by the row identities used in the peeling. Thus d_2≤|S∪T| for every realization by injectivity of the coordinate projection. Averaging gives

    d_2 ≤ (1-ε+o(1))N.

This holds for each fixed ε<27/32. Taking the limsup over the sequence and then ε↑27/32 yields

    d_2 ≤ (5/32+o(1))N.                                (4.2)

No uniform statement about a rate of the o(1) term at the critical ε is needed. This is a self-contained, weaker sufficient coefficient, not a purported improvement on earlier entropy/nullity research.

Combining (2.2) and (4.2),

    r_C ≥ (1/3-5/32-o(1))N + c_G
        = (17/96-o(1))N + c_G.                          (4.3)

Hence the proper slices have rank exactly C-1=N/3-1, and the full perfect-matching slice also has linear rank. No appeal to ETH or a complexity separation is made.

## 5. Consequences, limits and actual objective

Deleting or ignoring p actual color coordinates can lower any of these affine direction ranks by at most p: a coordinate projection has kernel dimension ≤p, so this is immediate rank-nullity. In particular merely paying o(N) color owners cannot bring the FULL-COLOR matching-family rank or its retained-coordinate rank down to O(log² N). This says nothing about an additional restriction of the feasible matchings, which can decrease rank much more; a single known matching has zero parity rank.

For the physical packing conversion, each selected representative edge from an odd color has a different color and belongs to one true graph matching, so no two selected materials share any non-U row or any U row. The original actual native row counts of that binary selection are therefore 0 or 1, their total is three times its weight, and W≤N/3. Its legal defect D=N-3W follows directly. Optimizing odd-color count on the proper slices is a genuine near-packing objective; the obstruction above concerns only the algebraic representation of the family over all matching choices before any target-dependent restriction.

The three-color fixed-gap compiler/reduction previously verified by NAV/C3/C7/Graph preserves the actual dual colors on its type-preserving lifts. On those native inputs these statements hold independently of whether the input is exact YES or fixed-gap NO. A high-girth exact-rank repeat theorem alone does NOT imply arbitrary fixed-gap transfer; no new reduction or lift is claimed here.

Prospective routes not excluded include local matching parity menus on restricted faces, objective-aware non-affine support compression, or sampling with a separately verified low-complexity matching-family certificate. Full affine rank being large does NOT lower-bound the number of essential parameters of every algorithm, the number of near-optimal matchings, or the complexity of deciding the fixed-gap promise. It is a rigorous obstruction to the direct measured full-parity-affine-rank fingerprint route, including every nonzero proper size slice.

### Audit

Graph independently checked the directed-cycle/contraction identity, proper-slice co-occurrence dimension inequality (including exact simple-graph k=2 case), path pair generators, cavity recurrence maximum 32/27, root three-neighbor bound, reveal+unrecovered injection, and all rank consequences: conceptual FULL PASS. C3 confirmed earlier full-slice rank formula was already archived and the proper-slice result is distinct. The original postulated 1/8 asymptotic nullity estimate is intentionally not used; the self-contained 5/32 suffices. No raw replay.
