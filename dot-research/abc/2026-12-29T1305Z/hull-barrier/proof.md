# C5 — Hull-depth limitation of the near-cyclic thirteen-point local method

The preceding thirteen-site theorem applies to strict ordered spatial four-volume signs with at most two exceptions to a common sign. This note proves a necessary convex-hull property of this class and a real limitation on the current H16 search stock. It is not a counterexample to the safe-five conclusion.

## 1. At most two physical interior labels

Let n≥7, no four sites coplanar, and suppose an order has at most two sorted four-row determinants of (1,p) with the sign opposite to all others. Then at most two sites are not physical convex-hull vertices. In particular the at-most-two-flip thirteen-site condition requires at least eleven hull vertices.

Proof. A nonextreme site x lies in the convex hull of the other sites. Carathéodory gives it as a convex combination of at most four of them; independence of every four augmented rows rules out three or fewer, so x is the strict interior point of a tetrahedron on four other sites. Equivalently on that five-set the unique affine dependence has one singleton sign (x) against the other four. Conversely such a dependence makes x nonextreme.

Before any flips the five-set cofactor signs, up to overall sign, are +−+−+ in increasing order. Flipping a four-base Q contained in the five-set reverses just the weight of its extra label z. If a five-set contains only one flipped base, a singleton is possible only when z is in position 1 or 3 (zero-based), i.e. one of the two originally negative weights. The singleton is then the other originally negative position, which is a fixed label of Q once the insertion gap of z is specified. A flip in an even position leaves two-versus-three signs and no singleton.

Recall the rank-four Plücker classification: one reversed base is a cyclic four-window, and two are either two nonadjacent cyclic windows or a cyclic window plus its near-window obtained by replacing its first label by the preceding label or last label by the following label.

* For a cyclic four-window Q, all outside labels z lie in its unique cyclic gap. If this gap crosses the linear cut, the possible insertion positions are 0 or 4 (both even), so no singleton. Otherwise all z have the same insertion position. At most one singleton label is possible from single-flip five-sets containing Q.
* For two nonadjacent windows, they share at most two labels (n≥7), hence no five-set contains both. Each can contribute at most one nonextreme label by the preceding argument.
* For a near-window pair Q,R, let Q be the nonwindow and R the window. The nonwindow Q has exactly two nonempty **adjacent cyclic gaps**. Only insertions in these gaps arise. Of the gaps with an odd linear insertion index, positions 1 and 3 are opposite cyclic gaps, not adjacent; the wrap gap permits only positions 0 or 4. Thus at most one of Q's two nonempty gaps can contribute a singleton label in a one-flip five-set, so Q contributes at most one; R at most one.

In the last case the only five-set with both flips is U=Q∪R. It is a consecutive cyclic five-block, and the two flipped coefficient labels (the two unique labels of Q versus R) are cyclic neighbors at the first two or last two positions along that block. If they are adjacent also in the **linear** sorted order of U, their initial signs are opposite, so flipping both retains a two-versus-three partition; no new singleton. Otherwise they straddle the linear cut, hence are the two endpoint positions 0 and 4 in U, both originally positive, and the cut divides the consecutive five-block into a 1-label piece and a 4-label piece because the two exceptional labels are the first two or last two of the cyclic block. The true window R is precisely the four-block away from the cut, hence is nonwrapping and supplies no singleton in one-flip five-sets (all its outside insertion positions are even). The Q-type one-flip candidate plus the one possible singleton in U contributes at most two total. This exhausts all possibilities, proving the bound. The common zero-flip case has no singleton circuit and all sites extreme.

This uses the geometric Plücker classification and actual affine circuit signs, not a heuristic assumption that order types near a moment curve are convex.

## 2. A concrete real obstruction to using this local method on the strongest current search stock

The integer sixteen-site stock in input.json is the earlier best H16 search control with 31 safe five-sets (81 exact pairs, 202 exact triples, four physical hull vertices; actual trace inventory and distinct generic signs independently certified in the upstream cavity/quantitative-gap packets). The present audit examines *every one* of its binomial(16,13)=560 thirteen-label restrictions.

Exact hull-size histogram:
```
h=4 : 233 restrictions
h=5 : 106
h=6 : 166
h=7 :  43
h=8 :  11
h=9 :   1
h≥10:   0
```
In particular the largest hull has only nine vertices (unique label mask 56255 in zero-based bit encoding). These thirteen-site restrictions cannot admit **any labeling order** with at most two opposite sorted four-volumes: the theorem above would require at least eleven hull vertices. As a result the strong new thirteen-site near-cyclic guarantee, including all one-/two-flip extensions, cannot be a uniform explanation of this concrete difficult free-position sample. This is not a free H16 twelve-hit witness: the stock still has its independently known 31 safe five-sets.

The supplied restriction list rows in input.json was generated by exact oriented hull-facet tests (each supporting triangular plane requires all remaining labels on one side). audit.js independently reconstructs every tetrahedral containment by direct Cramer barycentric interpolation in actual spatial coordinates. Each of 21,840 point-versus-tetrahedron tests is strict (no-four-coplanar), all 1,062 positive tetrahedral containment certificates have their four exact affine-coordinate equalities verified (4,248 equations). A site is extreme in a restriction precisely if none of its strictly containing tetrahedra is wholly present there. The complete 560 hull **masks**, not only their counts, agree with the original facet catalogue. No orientation ordering enumeration is necessary, because hull size is invariant under label permutation.

**Scope:** a geometric necessary condition for the at-most-two-flip order type and a verified concrete method obstruction. Neither bounds the unrestricted H(16,3) directly and neither rules out other local geometric certificates for this stock.
