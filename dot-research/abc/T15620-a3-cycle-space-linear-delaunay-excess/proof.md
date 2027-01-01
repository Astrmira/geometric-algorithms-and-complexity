# A3: strict Euclidean navigation controls every non-Gabriel edge by cycle-space rank, and Delaunay-only unit-price loss is linear in cycle rank

## 1. Statements and scope

For a finite stock P of n≥2 distinct Euclidean sites in R^d, let G be any undirected graph on P with strict navigation: every source s≠target t in P has a selected neighbor whose distance to t is strictly less than ||s−t||. Other distances may tie. By iterating progress every source can reach every target, so G is connected. Write β(G)=|E(G)|−n+1.

Call an edge strong Gabriel if its closed diameter ball contains no third point. Call it strong Delaunay if there exists an actual sphere through its two endpoints with EVERY other site strictly outside. These definitions cover degeneracies and affinely lower-dimensional stocks; strong Gabriel implies strong Delaunay. No generic assumption, geometric embedding planarity, or length optimality of G is used.

**Cycle-space bound.** For any such G, if g is its number of edges that are NOT strong Gabriel, then
                         g ≤ 3 M_d β(G),
where M_d=ceil(2(1+4sqrt(2))^d)−1 and in the plane one can replace M_2 by 49. In particular **g≤147β(G)** in R².

**Conversion.** G admits a graph H using ONLY strong Delaunay edges on the same sites, such that every individual source's set of ambient queries permitting a strictly improving neighbor in G is contained in that set for H. If b is the number of original non-strong-Delaunay edges, then |E(H)|≤|E(G)|+(2d−1)b. Thus, writing U for the minimum UNIT edge count without restriction and D for the strong-Delaunay-only minimum count, 
                       D−U ≤ 3(2d−1) M_d (U−n+1),
and specifically
                       D−U ≤ 441 (U−n+1) in the plane.
This also bounds the analogous plane restriction C−U in planar strict GP, since strong Delaunay edges are plane there. One may use the affine-span dimension instead of d. The constants are coarse; no improved best universal coefficient is claimed.

Together with the independent exact six-point repeated-family theorem U=C=7m−1,D=9m−1, n=6m, every m≥1, strict GP, this settles the correct planar **worst-case growth order in β**, namely Θ(β), without dependence on n or coordinate aspect ratio. More precisely the supremum of D−U over stocks with U−n+1=β≥1 is bounded above by 441β and below by 2β. At β=0 it is exactly zero. This replaces the falsified historical conjecture D−U≤β by a proved order theorem; whether coefficient 2 or a larger finite sharp coefficient is correct is not settled. It is not a result about the original A3 Euclidean-length objective or ANN latency/recall.

## 2. A metric separation lemma for length filtration

For a threshold r>0, let G_{<r} contain all sites and just the selected edges of length strictly less than r. Distinct components of G_{<r} are mutually separated by distance at least r/2 between **every pair of their sites**. Otherwise, with ||x−y||<r/2, strict navigation from x to target y gives a path on which every vertex has distance ≤||x−y|| from y. Each edge on the path has length at most the sum of its endpoints' distances to y, strictly less than r. Hence x and y were in the same component, a contradiction. The strict decrease would also handle equality at r/2, but the weak separation is enough.

For an arbitrary spanning subgraph F on these n vertices write β(F)=|E(F)|−n+c(F), with c(F) its number of components, including isolated sites. This is the ordinary dimension of its GF(2) cycle space; β(F) is nondecreasing when edges are added. Contracting every component of a subgraph K⊂H while retaining all other edges of H with their original identities (including parallel edges and loops) yields a multigraph H/K with
                      β(H/K)=β(H)−β(K).
Indeed it has c(K) vertices, |E(H)|−|E(K)| edges and c(H) components. A loop is a one-edge cycle and parallel edges form a two-edge cycle in the corresponding GF(2) cycle space.

## 3. Non-Gabriel edges yield uniformly short cycles in a multiscale quotient

Let e=ab be a non-strong-Gabriel edge, length L>0. There is a third site w in the closed diameter ball. By the Euclidean diameter-ball identity,
                  l_a²+l_b²≤L²,   l_a=||w−a||>0, l_b=||w−b||>0.
In particular l_a,l_b<L. Actual strict navigating paths from w to a and from w to b stay respectively in the closed balls centered at a,b of radii l_a,l_b. Neither path can use e: the path targeting a never sees b at distance L>l_a, and conversely. Their union gives an a-to-b walk avoiding e, all of whose edges have lengths <2L (strict since they are bounded by sums of distances ≤2l_a or ≤2l_b). Its vertices lie in B(a,l_a)∪B(b,l_b).

Partition all positive lengths into bins [s_j,s_{j+1}), j∈Z, with s_j=2^(j/2). Assign e to its unique bin j, so L<s_{j+1}=sqrt(2)s_j. Let
                      K_j=G_{<s_j},     H_j=G_{<s_{j+3}}.
Since 2s_{j+1}=s_{j+3}, both the alternative walk and e are in H_j. Edge e is not an edge of K_j and therefore remains as an edge of the quotient H_j/K_j, possibly a loop. Distinct K_j components meeting the walk have representative sites chosen from its actual vertices in B(a,l_a)∪B(b,l_b). Their pair distances are at least s_j/2 by Section 2. The open ambient balls about these representatives of radius s_j/4 have disjoint interiors and lie in the union
                 B(a,l_a+s_j/4) ∪ B(b,l_b+s_j/4).
The volume ratio bounds their number N by
             N ≤ (1+4l_a/s_j)^d + (1+4l_b/s_j)^d
               < 2(1+4sqrt(2))^d.
Thus N≤M_d. In d=2 a better exact calculation uses
              l_a²+l_b²≤L²<2s_j²,   l_a+l_b≤sqrt(2)L<2s_j.
It gives
             N ≤ 2+8(l_a+l_b)/s_j+16(l_a²+l_b²)/s_j² <50,
hence N≤49. Bounding by the sum of ball volumes needs no disjointness of the enclosing balls. Balls in the packing may touch; using open balls or measure ignores those zero-volume boundaries.

If e becomes a loop in H_j/K_j, it lies on the one-edge cycle consisting of itself. Otherwise the projected alternative walk connects the distinct endpoints of e without using that edge identity. Erase loops/repeated vertices to obtain a simple path in the quotient, still avoiding e and using only vertices among the N represented components (parallel edges retain identity). Adding e produces a simple cycle, possibly a two-edge parallel cycle, of length at most N. This proves that **every individual non-Gabriel edge assigned to bin j has a quotient cycle of length at most M_d containing that very edge**, with the planar 49 improvement. It is not necessary for these cycles to be disjoint or for G itself to be plane.

## 4. Cycle-space accounting across bins

In the GF(2) cycle space of H_j/K_j, select one such short cycle for each non-Gabriel edge of bin j. Choose a linear basis of their span from among these original selected cycles (not from arbitrary long sums). The basis size is at most β(H_j/K_j)=β(H_j)−β(K_j), and every basis cycle has length ≤M_d. The union of its edge supports contains the support of every cycle in the span: over GF(2), an edge absent from all basis vectors is absent from their every sum. In particular it contains every one of the actual non-Gabriel edges in the bin, each retained by identity. Hence the count of those edges is at most
                      M_d [β(G_{<s_{j+3}})−β(G_{<s_j})].
Nothing is claimed about one particular fundamental-cycle basis of G or an injective one-edge-per-cycle matching. This quotient-and-span argument accommodates many non-Gabriel edges on the same true cycle.

Sum over all integers j. There are only finitely many nonzero window rank differences, because finitely many strictly positive edge lengths occur. The three-step difference telescopes as a sum of three adjacent threshold differences:
           Σ_j [β(G_{<s_{j+3}})−β(G_{<s_j})] = 3 β(G).
Below the smallest length β is zero, above the largest it is β(G). Therefore g≤3 M_d β; in the plane g≤147β. This gives a dimension-dependent constant independent of aspect ratio, vertex count and graph topology beyond β. This is stronger than a mere bound on the ambiguous non-Delaunay subset, and its derivation uses the actual strict navigation paths.

## 5. Local inversion converts a non-Delaunay edge to at most d facet neighbors per endpoint

Fix a source p. Put w_q=2(q−p)/||q−p||² for every other site q, and let C_p=conv({0}∪{w_q}). An ambient query x permits strict progress from p to q iff w_q·(x−p)>1. All inversions are nonzero and distinct.

Each nonzero extreme vertex w_z of C_p corresponds to an actual strong Delaunay neighbor z: there is a linear functional g strictly maximized at w_z among the finite generating points, including 0. Its support value g·w_z>0, so rescale to a vector h with w_z·h=1 and w_q·h<1 for every other q. The sphere with center p+h and radius ||h|| contains p,z precisely on its boundary and every other site strictly outside, since the squared distance difference is ||q−p||²−2 h·(q−p). Conversely a strictly empty sphere through p,z provides exactly this exposing functional, so this characterization holds even with degeneracies. Work in the affine span of P translated by p, of dimension at most d, if needed.

Given any original selected neighbor q, go along the ray from 0 through w_q to its farthest point y=λ w_q in the compact C_p, λ≥1. It lies on the relative boundary of C_p, hence on a proper face of dimension ≤d−1. By face Carathéodory, y is a convex combination of at most d extreme vertices of C_p; 0 may occur and is then ignored as a replacement label. If w_q·(x−p)>1, then y·(x−p)>1 too, so at least one of these nonzero vertices has dot product >1 and is an actual strong Delaunay neighbor improving toward x. Thus every individual old source-edge's progress set is covered by at most d actual facet-neighbor progress sets. This includes all ambient queries, not only old target labels; nothing is required if that old edge does not improve.

Keep every original strong Delaunay edge. For each non-strong-Delaunay edge pq remove it and add the at most d replacement incident edges at p and at most d at q, interpreted as undirected edges. Each old source-edge's improvement is preserved in the stated existential sense, so every navigation row remains valid. Duplicates and already retained edges need not be added. For b removed edges, |H|≤|G|−b+2db=|G|+(2d−1)b. Since strong Gabriel is a subclass of strong Delaunay, b≤g≤3M_d β. Apply to an optimal U graph to prove the unit-price bound.

This need not preserve the original exact greedy transcript or shortest routing distances. Strong Delaunay itself is finite and navigating as also follows from the same local convex-hull characterization applied to the complete graph.

## 6. Exact native verification and prior scope

The standard-library Python replay independently checks actual strict navigation graphs, including nonoptimal graphs, multiscale and tied integer stocks in dimensions two, three and four. For each non-Gabriel edge it obtains true strict paths to its endpoints, builds the actual length-filtration components, checks all cross-component pair separation, obtains a short simple cycle in the explicit quotient preserving edge identity, computes GF(2) rank and support coverage, and directly verifies the three-window telescoping count. Planar controls independently determine strong Delaunay membership by exact circle-center intervals, match it with the rational inversion hull's extreme vertices, search actual radial one/two-site replacements, and verify exact strict improvement on labels and additional ambient query samples for each replaced endpoint, as well as final true navigation. The proof of the theorem is analytic; the sample maxima do not set its constants.

The elementary geometric graph definitions, finite convex hull/Carathéodory and graph cycle-space rank identities are standard. Our finding is their particular navigation-driven scale quotient argument and resulting topological excess bound. A literature search confirms ordinary greedy drawing/Delaunay/proximity routing studies; no priority claim is made without fuller bibliographic comparison. This is not a statement about greedy t-spanners or the usual Delaunay graph's approximate metric stretch.