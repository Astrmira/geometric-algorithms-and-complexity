# All two-site supports excluded for the specific abstract 12-hole target by exact inversion quadratic outer cuts

This closes the remaining two candidate supports in the preceding 43-of-45 two-site obstruction package. As before, literal actual starting stock h16-joint-neutral-1547-2900 has 13 safe five-sets, h=4, e=87, b3=209. The required full target sign row differs in exactly the three finite five-bases {0,1,4,7,10}, {0,1,4,7,13}, {0,1,4,9,10}, and its abstract necessary contact/GP table has 12 safe five-sets and 210 triples. We do not claim the target is an actual stock, nor solve unrestricted H(16,3).

**Theorem.** Realization of this exact prescribed full sign row from the starting physical stock must move at least THREE of its labelled coordinates (if it is physically realizable at all).

Proof: any support of two site movements must meet all three changed bases. There are 45 eligible pairs. The preceding proof independently excludes 43 by one-variable Farkas contradictions and/or bilinear determinant product-cell certificates. The only remaining pairs {0,1} and {0,4} are excluded here by tightening the separate convex outer cells with valid plane consequences of the remaining single-mover sphere constraints. Combining with the separate one-site exclusion establishes the theorem for zero, one, or two moved sites.

## Inversion and sphere-side quadratic consequences

Fix pole p outside the moving pair {m,k}. Translate p to the origin. For constraints containing pole p and exactly one mover m, use the preceding exact inversion chart plane inequality B+A·y>0, with y=d_m/||d_m||². These plane constraints yield a necessary bounded closed outer cell, constructed exactly as in the previous package.

We now also use a five-basis K containing mover m but neither pole p nor other mover k (north may be one of the four fixed labels). Write the translated finite lifted row as W_j=(1,d_j,||d_j||²) and north row as (0,0,0,0,1). Cofactors of the four fixed rows in K\\{m}, expanding determinant along the first (mover) row, give an affine-in-lift expression c0+c_vec·d_m+c4||d_m||². Since original sign changes translate identically and reordering a basis gives only a fixed parity, determine the required strict sign by the old nonzero expression on actual mover, reversed exactly if K is one of the three target bases. Thus the signed inequality is strictly positive.

Under inversion d_m=y/||y||², multiply by ||y||²>0. The signed inequality becomes

  g(y)=a||y||²+B·y+C>0,

where (a,B,C) are exactly the desired signed cofactor coefficients (c0,c_vec,c4). This identity is algebraic and uses no geometric approximation. For these two candidate movement pairs all target flips contain both movers, so every single-mover sphere inequality keeps the old side, but the checker handles either sign. Only necessary conditions are used here.

### Concave case: tangent upper plane

For a<0 and any rational point t, by expanding the square,

  g(y)=g(t)+∇g(t)·(y−t)+a||y−t||² 
      ≤ C−a||t||²+(B+2at)·y.

If g(y)>0 then the displayed affine tangent expression is strictly positive. Set t=v/d with integer d>0 and v∈Z³. Multiplying by d²>0 gives integer linear inequality

  [C d²−a∑v_j², (B_j d²+2a v_j d)_{j=1}³] · (1,y)>0.

Any rational t gives a necessary outer halfspace, even if t itself is not feasible. We can take t near a currently outer-cell vertex with g(t)<0 to remove that vertex, but discovery choices are not proof assumptions.

### Convex case: secant upper plane on a certified coordinate box

For a>0 and a box l_j≤y_j≤u_j, the elementary identity (y_j−l_j)(u_j−y_j)≥0 gives

  y_j²≤(l_j+u_j)y_j−l_j u_j.

Hence throughout the box,

  g(y)≤ C−a∑l_j u_j + ∑(B_j+a(l_j+u_j)) y_j.

Again actual g>0 requires this affine upper expression strictly positive. Use l_j=L_j/D, u_j=U_j/D, D=10^24 fixed positive. Multiply by D² to get exact integer row

  [C D²−a∑L_j U_j, (B_j D²+a(L_j+U_j)D)_{j=1}³].

We certify that the box contains the ENTIRE previous closed bounded outer cell, not only selected numerical trial points: reconstruct every exact homogeneous vertex v=(v0,v1,v2,v3), with v0>0, and verify L_j v0≤D v_j≤U_j v0 for all three coordinates of every vertex. Any point of the bounded polytope is their convex combination, so each of these linear coordinate bounds holds throughout. All possible physical positions were already in that previous outer cell; therefore every secant plane is a valid necessary restriction. When adding a batch of cuts, each secant box is checked against the entire outer cell at the start of that batch; it remains valid after any further cuts.

## Closure certificates for the last two pairs

As in the previous 43-pair proof, each initial closed separate outer cell is bounded by a supplied four-normal positive dependency of rank three (the signed cofactors are all positive). Every final narrower cell is then closed and bounded. The replay enumerates ALL vertices by all triples of its current constraint planes, using exact signed cofactor homogeneous null rows, positive denominator, integer gcd normalization, and exact feasibility tests. No approximate vertex discovery or active-set assumption is used in the independent replay; all original and added constraints are retained.

For movers {0,1}, fixed pole=7, use 29 and 28 selected initial plane constraints, then add five concave tangent cuts to each cell. The exact final closed outer cells have 20 and 10 vertices. For the basis {0,1,4,7,10}, target sign is a strictly signed determinant G(x,y) (pole row transforms to an affine-chart determinant) separately affine in the two mover positions. All 200 final outer-cell vertex pairs give a NONPOSITIVE value for the required sign. Thus every pair of points within the product outer cell gives nonpositive value by separate convex interpolation, contradicting its required strict positive value.

For movers {0,4}, fixed pole=1, use 36 initial plane constraints for each separate mover cell. Then use two batches of exact sphere-derived upper planes:
- First mover 0: six convex secants and two concave tangents in batch1, five convex secants and three concave tangents in batch2.
- Second mover 4: six convex secants and two concave tangents in each of the two batches.
For every single secant constraint, reconstruct its exact box and verify all vertices of the preceding closed cell satisfy every coordinate bound before adding it. The final exact closed cells have 22 and 12 vertices. All 264 vertex pairs give a NONPOSITIVE value of the required sign for the same target original basis {0,1,4,7,10}; target needs it strictly positive. This contradicts all possible physical simultaneous positions of these two moved sites.

For homogeneous vertex rows v,w, evaluating the determinant with them in place of (1,x),(1,y) multiplies its separately affine value by v0 w0>0. Hence the integer signed vertex checks are valid. The fixed other chart rows may likewise remain homogeneous with positive first coordinate. No claim of sufficiency or existence from these outer halfspaces is made.

These two final forbidden pairs are the only ones not excluded by the earlier 43 exact certificates. Therefore every two-label support is impossible for this particular full sign target.

## Independent replay and scope

Run node replay.js stock.json pair-01.json pair-04.json. The verifier independently regenerates all initial plane and sphere-polynomial coefficients from literal actual stock, all bounding normal cofactor weights, all tangent and secant upper constraints, every entire closed vertex list after each batch, and final signed determinant values on the full product vertex inventory. It validates every secant bound against every previous vertex using exact integer cross-multiplication. The included result records all counted checks. The preceding 43-pair package provides the remaining exclusions.

Numerical discovery used approximate nearest-plane selection, cutting outer vertices, optional removal of strict redundant inactive rows, and incremental vertex updates to locate certificates. None is needed to trust the exact replay: it retains every original plane and every derived halfspace and directly enumerates all intersections of triples. The stored vertices are only proposed inventory and must be exactly regenerated. All decisions in the final certificate verifier use BigInt. The method extends naturally to many quadratic-derived outer halfspaces, but no assertion is made for other movement supports or other abstract sign tables.

This is a scoped but complete local physicality theorem: the particular GP-consistent abstract 12-hole target cannot be reached by moving at most two labeled sites from the specified actual 13-hole stock. It is not an unrestricted H(16,3) solution, and it does not rule out realization by three or more jointly moving sites or by a different sign row.
