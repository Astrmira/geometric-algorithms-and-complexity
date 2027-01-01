# C6: No infinitesimal multiscale escape from the simplex-facet budget

## Theorem (arbitrary small inscribed clusters)

Let P be a full-dimensional simplicial 4-polytope with k distinct vertices u_i on S³. For each original vertex i, write T_i=u_i^⊥ and define

m_i = max over nonzero v in T_i of #{original facets F incident to i for which n_F·v=0},

where n_F is a nonzero outward normal of F. Fix integers N_i ≥ 1. There is a radius ρ>0, depending on P and the N_i, such that every collection of N_i distinct daughter points on S³ within distance ρ of u_i produces a new polytope P' with at least

f₃(P) − Σ_i m_i e*(N_i)

**actual tetrahedral facets**, specifically among the unique four-parent descendants of the original facets. Here e*(1)=0, e*(2)=1, and e*(s)=3s−6 for s≥3. A simpler but slightly weaker bound replaces e*(s) by 3(s−1).

No fixed tangent shape, common scale, separation of scales, generic position, or continuity of daughter motions is assumed. The radius is uniform over the shapes for the specified finite counts; it is not asserted uniform for unbounded daughter count or over changing macro stocks. All points are physical sphere vertices; this is not a result about a general arbitrary 4D polytope without the small-cluster condition.

For the rational cyclic inscribed macros with generic normal multiplicity m_i=2 established in the separate normal-multiplicity record, the estimate implies at least f₃(P)−6(N−k) simplex descendants (N=Σ_i N_i). Since f₃(P)=k(k−3)/2, eliminating every simplex facet by arbitrarily fine clustering requires N−k≥k(k−3)/12. In particular bounded branching, or any o(k²) total daughters, cannot remove even a positive proportion of the original facets in this local limit. The exact e* bound gives a modestly stronger count. This extends the fixed single-scale tangent-bank obstruction, including arbitrary finite degeneracy cascades.

## Proof

We use the earlier universal transversal simplex-lift lemma (T1950): if the clusters are sufficiently small, for every original tetrahedral facet F of P a unique facet G_F of P' touches all four parent clusters of F and no outside cluster. Its unit outward normal tends to n_F/||n_F|| as the maximum daughter-to-parent distance tends to zero. Different F have different G_F. This last convergence also follows directly by choosing one contact daughter from every parent: any limiting support plane contains the four affinely independent original vertices and supports P, hence is the unique original facet plane, with its outward orientation.

Suppose the claimed uniform radius does not exist. There is a sequence of positive radii tending to zero and labeled daughter stocks of the given finite sizes in which more than Σ_i m_i e*(N_i) descendants G_F fail to be tetrahedra. Pass to a subsequence fixing the set of such original facets and, for each, the complete list of its contact daughter labels (there are finitely many lists). Each failing G_F has at least five vertices, because it contains four different parents and is a 3-dimensional facet; at least one parent must therefore occur with two distinct daughter labels.

We now extract a finite rooted hierarchy for **each** parent, simultaneously by finitely many nested subsequences. At a node S with at least two daughter labels, let Δ_S be the maximum Euclidean distance of its distinct actual points in the current stock, and choose a fixed reference label o∈S. The normalized vectors

v_a = lim (p_a−p_o)/Δ_S, a∈S

exist after a subsequence, since the vectors lie in the closed unit ball. Some pair of these limits has distance 1: one can fix a diametral pair along a subsequence, or take the limit of the finite maximum. Group labels by equality of v_a. This yields r≥2 child groups with pairwise different limit representatives, a finite point set V_S. Recurse within every nonsingleton child at its own actual diameter. The hierarchy terminates, since every child has fewer labels than its parent. All new extractions preserve the older limits. Each root with N_i leaves thus has a finite rooted tree whose internal nodes have r≥2 children. Only the limiting tree is used, not a numerical hierarchy imposed on the actual inputs.

**Tangency at every scale.** Let u=u_i and let p_a,p_o be unit sphere points approaching u. The identity (p_a−p_o)·(p_a+p_o)=0 gives

|u·(p_a−p_o)| ≤ ||u−(p_a+p_o)/2|| ||p_a−p_o||.

After division by Δ_S the right side tends to zero, no matter how much smaller Δ_S is than the global cluster radius. Hence all limits v_a belong to the *same original* three-dimensional T_i, even for arbitrarily deep nodes. This is the essential use of the sphere.

Choose a failing F and two distinct contact labels a,b of G_F belonging to the same parent i. In the hierarchy for i, let S be their lowest common ancestor, so a,b belong to different children of S. For every label c∈S the actual supporting normal n_current of G_F satisfies n_current·(p_a−p_c)≥0, n_current·(p_b−p_c)≥0; also n_current·(p_a−p_b)=0. Divide by Δ_S and pass to the limit. Since n_current→the fixed unit n_F, these inequalities prove that the two distinct child points v_a,v_b maximize n_F·v on V_S. We did not need a rate for normal convergence: the divided differences are bounded. Their maximizing set in conv(V_S) is an exposed face of positive dimension. If the functional is constant, it is the whole hull. In either case the face contains an actual edge of that tangent hull, whose nonzero direction v lies in T_i and obeys n_F·v=0.

Thus every failing F is covered by an edge direction from some hierarchy node of one incident parent. Any fixed such direction covers at most m_i original facets. It remains to bound the number of edges in the entire hierarchy. If a node has r different child representatives, the convex hull is at most three-dimensional. It has at most one edge for r=2, at most 3r−6 for r≥3 (the polygon or 3D planar graph bound; a segment has just one edge). In particular the number is ≤3(r−1)−2, and ≤3(r−1)−3 if r≥3. Over a tree with s leaves, Σ_internal(r−1)=s−1. With no internal nodes the edge total is zero. With s=2 there is one binary node and at most one edge. With s≥3 and exactly one internal node, its r=s bounds the edge total by 3s−6. With s≥3 and two or more internal nodes, the total is at most 3(s−1)−4<3s−6. These cases prove the claimed e*(s) bound.

The fixed failing set has cardinality at most Σ_i m_i e*(N_i), contradiction. As every nonfailing G_F contains exactly four vertices, they are actual tetrahedral facets of P', not tetrahedra of a chosen triangulation. This proves the theorem.

## Finite control and scope

The replay generates rational sphere coordinates for several cyclic macro stocks, clustered with three explicit successively separated scales and projected tangent directions at intermediate sphere points. It enumerates actual supporting planes, verifies every old facet has exactly one full-parent descendant, and checks the direction budget. An independent equatorial example has a genuine five-vertex daughter facet caused only by a second-scale tie: the first split moves in the vertical direction, so an upper support selects one branch strictly; its two children then split horizontally at fixed height, together with the other three old facet parents. The nested tangent direction is perpendicular to the facet normal while the first split direction is not. This tests the reason the previous single-scale proof was insufficient, and verifies the new theorem is not assuming all top-level winners unique forever.

The theorem is an obstruction to local elimination of simplexes around an existing inscribed macro with bounded normal multiplicity. It supplies neither an unrestricted upper bound on α(P) nor a proof that every inscribed 4D polytope has simplex facets. Nonlocal changes of the macro, higher ambient dimension, and daughter counts tending to infinity with the radius are outside its uniform statement.
