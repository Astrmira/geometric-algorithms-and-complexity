# Exact first 15 continuous contrast-path segments extend PD+ND convex obstruction to r≈1.00825404

The previous same rational near-circle polynomial family proved, via an exact Bernstein certificate, all contrasts 0<δ=r−1≤1/2000; see T10800-c5-bernstein-contrast. Here an explicit rational piecewise-linear path of planar stocks and contrasts extends that result continuously to
  0<δ≤8254041852680173/1000000000000000000.
This is a strict continuous existence theorem for every generalized-eigenvalue contrast in that interval, not a discrete list of samples. It remains a local ten-site opposite-definite and physically same-radius construction; it is not any H16 conclusion or a statement about all contrasts.

## Exact path
nodes.json contains 16 rational nodes (δ_j,P^j), each P^j a 10-point planar stock. The initial δ=1/2000 stock equals exactly the prior polynomial family's proved endpoint. The last δ is the exact value above. On each of the 15 segments s∈[0,1], set
  δ(s)=(1−s)δ_j+sδ_{j+1},
  P_i(s)=(1−s)P_i^j+sP_i^{j+1},
and use q_A=x²+y², q_B=−(1+δ(s))x²−y². The two target22-triple families are the unchanged exact list from the prior proof. As before, 120 strict ordered planar three-minor inequalities ensure convex position, and136 branch-A plus142 branch-B forced four-circuit determinant inequalities ensure all those target triples are strict affine traces on every intermediate stock. There are398 required inequalities per segment. Each is now a rational polynomial in s of degree at most5, from affine coordinates and the linear contrast.

The verifier constructs every exact polynomial, converts to Bernstein coefficients on [0,1], and checks strict positivity via convex-combination bounds. Where necessary de Casteljau dyadic subdivision at 1/2 is used, preserving exact rational arithmetic. Every one of the398 inequalities on all15 consecutive segments passes; the first14 need depth0, the last needs only depth1. The start node is independently compared to the explicit previous family at δ=1/2000, and the node contrasts are strictly increasing. Thus these segment intervals join each other with no gap, and join the earlier (0,1/2000] certificate. The unchanged44 strict target triples cover all252 five-sets for every point of each path, by the affine-circuit criterion. Physical ordinary common-radius local realization follows from the same congruence and strict sphere-witness transfer as the previously established theorem.

Numerical continuation generated these candidate shapes, but only the exact rational nodes and all-segment polynomial sign proof support the result. Later candidate continuation segments are not automatically certified and are excluded from this package. No claim that all lifted determinant signs (including unforced ones) stay nonzero throughout every segment is needed.
