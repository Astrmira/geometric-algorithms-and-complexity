# C1: a partial-pair (convex proxy) section-net certificate

This is a direct extension of c1_whole_cloud_affine_section_obstruction to true ball rows that need not be whole-cloud rows. Its denominator is the **number or weight of completely contained auxiliary pairs/clouds**, not the original physical hit count unless a separate incidence premise connects them.

Let P be any finite stock of distinct physical sites in R^3. Choose M auxiliary nonempty subsets S_j of P, of sizes at most g; these auxiliary subsets may overlap arbitrarily, and may even be indexed repetitions. Give them positive weights w_j of total W. With the actual ordinary-ball lift v(p)=(p,||p||²), choose a proxy point
\[
                 q_j\in\operatorname{conv}(v(S_j))
\]
on one of a fixed palette of L affine hyperplanes in R^4. No actual physical realization of q_j on the paraboloid is required. Assume the target family of actual balls B has
\[
                          \sum_{j:S_j\subseteq B\cap P}w_j
                                            \ge u>0            \tag{1}
\]
for every member. There is a strong net of actual labels of size
\[
                                O(g L W/u).                    \tag{2}
\]

For proof the true ball has affine power f_B in the lifted space. If S_j is completely hit then f_B>0 throughout its lifted convex hull, so q_j is hit. Conversely **if f_B(q_j)>0, at least one actual label of S_j is hit**: if they all had nonpositive true power then every convex combination would have nonpositive power. Thus the proxy trace of each target ball has weight at least u by (1); conversely any hit proxy certifies at least one of its associated physical labels is a hit (not necessarily all).

Assign each proxy to one of its section hyperplanes, with total group weight W_i. Some nonempty group has proxy hit weight >=u W_i/W for every target ball. On each group the actual proxy traces are ordinary affine halfspaces in a copy of R^3. Apply the linear weighted epsilon-net theorem for three-dimensional halfspaces at this relative threshold; each group costs O(W/u) selected proxy indices. There is no requirement that the query itself intersect a cloud uniformly outside the fully contained sets of (1). Coincident proxies may be combined as a weighted location, since their actual affine query signs always coincide. Finite strictification and rational-replication perturbation give the same weighted/duplicate extension as in c1_whole_cloud_affine_section_obstruction. For each selected proxy (or one representative index per coincident selected position) output **all** at most g physical labels of its auxiliary subset. Since a hit proxy has at least one genuine physical hit among them, the output hits the target ball. Overlaps of output subsets only reduce cost. This proves (2).

In particular if the stock is arranged into a disjoint matching of N/2 actual pairs whose lifted pair segments are stabbed by L hyperplanes, and every relevant heavy ball with at least k physical hits has >=alpha k/2 fully contained pairs, then take g=2, W=N/2, u=alpha k/2 to obtain O(L(N/k)/alpha). Arbitrarily many other pairs may be split or unaffected. This condition is strictly weaker than exact full-pair/product rows. More generally a stock-specific graph of O(N) auxiliary physical pairs with the same section property and Omega(k) fully contained graph edges in each relevant true row gives the same linear bound for fixed L. The pair graph may have high physical-degree vertices: the denominator is a count of complete indexed pair edges as in (1), not a count of distinct covered vertices.

A single global separating ball for pairs is enough because its lifted hyperplane crosses each opposite-side lifted segment (boundary endpoints allowed), but the abstract hyperplane palette formulation is more general. The result is a sufficient certificate; it does not assert an arbitrary stock or an arbitrary heavy ball has such a shared graph of complete pairs, or that a near-circle inverse theorem automatically produces these pairs.


The exact physical companion has 104 integer stock sites and 148 overlapping auxiliary pairs/triples, two lifted section palettes and three coinciding proxies of distinct physical subsets with unequal weights. It evaluates 134,784 true physical powers and 191,808 exact proxy classifications, with 40,450 complete-subset hits and 6,463 hit proxies of only partial subsets. All 628 target actual rows (624 with split subsets) pass their proportional weighted section obligation and are hit by the selected physical endpoints of six proxies, twelve distinct sites. This is an exact certificate interface test, not a finite asymptotic hard-family or general pair availability claim.
