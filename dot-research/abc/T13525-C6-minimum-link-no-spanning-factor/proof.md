# C6 — even neighborly minimum-link graph need not have a spanning 2-factor

Here is an actual GP inscribed neighborly 4-polytope with eight vertices whose nine degree-three edges do not contain a spanning 2-regular subgraph. Even assigning fractional edge weights in [0,1] with weighted degree 2 at every label is impossible. This rules out a tempting stronger uniform spanning structure supplementing the recently proved universal N lower bound, not that count itself or the valid per-vertex minimum-degree-two law.

The exact homogeneous sphere rows [positive denominator, four numerator coordinates] are:

7634 -2634 -4200 3900 4300
5023 23 1700 4700 500
4489 511 -3300 2400 1800
5889 889 2400 3800 -3700
6178 -1178 -500 -4700 3800
6822 1822 -1900 -4400 4500
4986 14 -3700 2100 2600
5110 110 2000 -2900 3700

Each row has squared numerator norm equal to squared denominator. Exact homogeneous integer determinants for all 56 five-site subsets are nonzero. There are exactly 20 strict supporting tetrahedral facets (full list in control.json), all 28 edges exist, hence the polytope is neighborly. Its min-link edges (degree three in the facet incidence count) are exactly

  {02,36,24,14,15,37,16,27,05}.

The min-link degree vector is (2,3,3,2,2,2,2,2). Any spanning 2-factor would use exactly eight edges and so delete exactly one of these nine edges. The only two labels of excess degree are 1 and 2, but no 12 min-link edge exists. Thus no such factor. The fractional obstruction is even more immediate: every edge incident to a degree-two label must have weight 1 to meet weighted degree 2 under the unit caps. All three neighbors of vertex 1 (labels 4,5,6) are degree-two labels; hence its three incident weights would all be 1, impossible. No claim is made about unrestricted fractional weights or general existence of a perfect matching.

The standalone check.js verifies all actual geometric signs and exact facet catalog directly from these eight rational sphere rows, without the earlier random generation or the Gale theorem. It then checks the stated degree obstructions combinatorially. This also provides a short reproducible genuine noncyclic example with s=9>N=8 and a concrete warning not to manufacture stronger regularity properties from Shannon's sharp count.

