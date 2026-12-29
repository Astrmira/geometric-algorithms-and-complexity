# A4: fixed K=3 lower bound 3/2 in arbitrary thin annuli

A simple independent supplement to the new K3 upper bound 9/5. The older main chapter 15 hyperbola family has m core candidates U and m witnesses T, all in the first quadrant, with K=2 and W=1+1/m. Add the site \(z=-u_1\), opposite any one original core vector. This has precisely an existing radius, so it neither increases the radial spread nor the number of radius levels. It has negative dot product with every original site and conversely; hence it has no cross coverage at all and covers only itself. The total coverage matrix is exactly a block diagonal union.

Both integer and fractional optima are additive for disjoint coverage components, so this finite rational actual stock has
\[
 K=3,\qquad W=2+1/m,\qquad K/W=3m/(2m+1)\longrightarrow3/2 .
\]
This is valid for arbitrarily thin prescribed positive-width annuli by the established old hyperbola construction. The new quantitative universal K3 upper 9/5 thus leaves the general planar fixed-K3 supremum in [3/2,9/5]. The heptagon value 9/7 remains the exact maximum for **one radius**, not a general-radii lower limit.

The same isolated-point construction applies to the new exact finite-L K2 families of A4-planar-K2-finite-radial-levels-sharp.md. There all directions have absolute angle less than 1.18 radians, hence positive x coordinate. Choose \(z=(-r_1,0)\) with the existing rational radius r_1. The resulting gap is \(3(2L-1)/(4L-1)\) with exactly L radii and any thin annular allowance. It is not asserted to be the fixed-L K3 maximum. For L=1 the heptagon is better; for L=2 the isolated family gives 9/7; for L≥3 it improves that lower bound.

## Exact control

A4-planar-K3-three-halves-lower-replay.js builds actual rational main hyperbola stocks directly: inverse core points \((a_i,1/a_i)\); actual core their inversions; witnesses \((1/a_i,a_i)/(4+2\varepsilon)\). It chooses a_i in rational tiny neighborhoods just above \(\sqrt{2+\sqrt3}\), with exact fourth-degree inequality and positive epsilon, and adds the rational same-radius negative of the first core. It checks the complete coverage table, including all cross noncoverage, and explicit primal/dual optimum: core weights 1/m, witnesses 1/m², isolated weight 1 in the primal, reversed core/witness weights in the dual. A distinct core pair plus isolated point covers all sites, and no single old candidate covers all old sites. All 18 banks (m=2,3,5,10,20,50; three scales) attain the exact formula, including widths at most 1+10^-13. 558 sites, 37,554 exact strict-predicate checks, 1,080 cross-isolation checks, 558 primal and 558 dual checks, 4,422 core-pair cover checks all pass. This is a direct block-sum result, not an attempted new interacting construction.
