# Sharp neutral-class boundary for Walsh parity profile compression

Addendum to the actual supplied graphic parity-flow Walsh aggregate profile theorem. Its acquired rank has an especially simple exact structural meaning, which limits the claim.

Let t in GF2^h parametrize bijectively the full ordinary parity solution affine space p=a+M t (modulo 2), and let ell_e be the corresponding readout normal on edge e. Group all ordinary edges with the same nonzero l into a class S_l. Define C_l=sum_{e in S_l} (-1)^a_e B_e as before. Call S_l neutral if C_l=0 and every edge of the class has odd upper capacity. Exactly these classes lose their normal from the list of retained characters; zero constant normals do not count.

## 1. Exact independent-factor theorem, any integer matrix

The following argument works for arbitrary integer ordinary direction matrix A (provided the rest of the query theorem has an exact scaled bounded-integer solver). If C_l=0, reduce the integer signed sum modulo 2. This gives A 1_{S_l}=0 mod2, where 1_{S_l} is the binary support indicator. Since the homogeneous chart is bijective onto ker(A mod2), there is a unique shift u_l with M u_l=1_{S_l}. Thus

    l dot u_l = 1,
    j dot u_l = 0   for EVERY other observed nonzero normal j.

These are actual independent parameter directions: evaluating l on linear combinations of the u's gives their coefficients. The entire observed-normal set spans the h-dimensional dual parameter space because M is injective. Delete the neutral normals. The retained span W then satisfies

    h - dim W = number of neutral classes.

Indeed adding back one normal per neutral class restores full span, so the lost rank is at most their count; their independent isolated shifts lie in W^perp, so lost rank is at least their count. Moreover W^perp is EXACTLY the direct span of those isolated shifts, and their affine parity action toggles the whole corresponding class and no other edge. This proves the rank quotient only removes these independent binary factors. It cannot obtain an additional hidden saving via linear dependence among removed characters; their own signed cancellation implies their independence modulo every other normal.

This assertion refers to the exact global translation-period rank of the full scaled-flow tuple. Distinct tuples may still coincide at particular parameter points, or a separate nonlinear algorithm may avoid enumerating them. No general solver lower bound.

## 2. Graphic classification

Take actual signed vertex-arc incidence columns of an undirected underlying multigraph with directed labels and distinct edge IDs; loops have zero column and a parallel pair is allowed. Homogeneous parity words are precisely even subgraphs, the ordinary GF2 cycle space. Therefore nonzero normal classes are exactly sets of edges occurring together in every even subgraph (equivalently every simple cycle). Constant normals are bridges, excluding loops; these are already fixed by the affine parity demand.

If C_l=0, the signed arcs of S_l are balanced at every vertex (equivalently use their directions reversed precisely for a_e=1). The underlying support is then nonempty even-degree, so contains a simple cycle D (a loop or a two-parallel-edge cycle is permitted). All edges of a class have identical readouts on EVERY homogeneous parity word, hence every cycle containing one edge of S_l contains ALL edges of S_l. Applying this to D subset S_l yields D=S_l. So the entire class is exactly the edge set of one simple cycle, and no other simple cycle can touch it: any intersecting cycle must contain all of S_l, and a simple cycle cannot properly contain another simple cycle's edge set. Conversely for any such isolated simple cycle, its edges occur together in every even subgraph (decompose into simple cycles), have nonzero normals, and no outside edge shares the normal (use the cycle indicator). Therefore its edge set is a full normal class.

Within such a class, C_l=0 iff the signed orientations given by (-1)^a_e align to make a consistently directed circulation around that cycle. At each cycle vertex with its two incidences this is exactly one entering and one leaving adjusted arc; loops automatically have zero column. Toggling the entire affine phase reverses all adjusted arcs and preserves balance, so the criterion does not depend on which affine representative of the same full parity solution space was chosen. Finally, neutrality requires every capacity in this cycle odd; any nonconstant even-capacity readout still appears as an individual scaled bound and prevents dropping this cycle normal.

Thus the rank reduction equals the number of actual isolated simple cycle blocks with odd capacities and the correct signed affine residue circulation. It gives arbitrary reductions on the earlier growing independent even-cycle carrier, but gives NO rank reduction on ordinary graphs lacking these classes, irrespective of complicated cycle-space dimension. In particular, no hidden general global Walsh cancellation on a dense ordinary 2-connected block has been proved.

Mechanical verification: normal grouping and actual vector sums already give the result, with no need to recognize a graph block. This sharper characterization is an honest method boundary, not a limitation on other parity-flow algorithms or native B2 reductions.

Mother: graph-audit-source-actual-compressed-menu-parity-flow-Walsh-aggregate-divergence-even-capacity-profile-exact-period-quotient-rank-query-proof-20261227.md
