# Equality structure of angular three-unlocker cross pairs and injective facet charges

This refines the preceding angular cross-pair capacity packet. It applies to the common-direction angular model, not arbitrary ordinary absent cross pairs. Let both layer sizes exceed four, and assume strong general position: any three competitor rows of each cross-pair strict linear system are independent. This can be arranged by arbitrarily small perturbation on the fixed spheres while preserving all strict trace wins; each prohibited determinant is a nonidentically zero polynomial on the product of sphere sites (one can choose its independent difference vectors in the involved one or two layers), so their finite union has empty relative interior. The four controls independently verify this entire strong condition.

## 1. Exact full cone equality characterization

Suppose an absent angular cross pair has exactly three unlockers with rows v1,v2,v3. By the positive-circuit theorem, every minimal positive circuit contains them. Their rank is three, so each such circuit has four rows. Choose one further row w with w=−sum_i lambda_i v_i, all lambda_i>0.

For each i, the deletion witness u_i satisfies v_j·u_i>0 for j≠i and w·u_i>0. Thus writing y_j=v_j·u_i we have sum_j lambda_j y_j<0. Consider any nonessential competitor row r=sum_j c_j v_j. If M=max_j c_j/lambda_j>=0, take an index i attaining it. For its deletion witness,
r·u_i = M sum_j lambda_j y_j + sum_{j≠i}(c_j−M lambda_j)y_j <=0,
contrary to the required strict r·u_i>0. This proves **every nonessential row has all three coefficients strictly negative in the essential basis**, including the chosen w. Conversely, if three independent rows are given and every other row has all three coefficients strictly negative in this basis, there is a positive circuit of the three plus any other row. For each essential row, choose its dual coordinate sufficiently negative and the other two positive; all the finitely many negative-combination rows then have positive scores. Hence all three essentials unlock. If there are at least two additional rows, deletion of any nonessential leaves a positive circuit, so exactly three unlockers result.

This is a complete equality-cone characterization under the strong GP and extra-row hypotheses, not merely a capacity inequality.

## 2. The three essential labels must split 2+1 across layers

For two distinct labels x,y on a sphere centered at o, (x−o)·(x−y)=||x−y||²/2>0. If all three essentials are from the same layer, each essential row has strictly positive scalar product with its anchor's inward-from-center vector. An additional same-layer row exists since layer size exceeds four, but as a strict negative combination it would have negative scalar product, contradiction. Thus the three essential competitors split 2+1 or 1+2.

Suppose the absent pair is a in A, b in B with essential competitors a1,a2 in A and b1 in B. Write v1=a−a1, v2=a−a2, w1=b−b1. The cone equality characterization says every other A label x outside F={a,a1,a2} obeys
x−a = c1 v1+c2 v2+c3 w1, c1,c2,c3>0,
and every other B label y outside {b,b1} similarly obeys
y−b = d1 v1+d2 v2+d3 w1, d1,d2,d3>0.

Choose the normal n to the plane of F with n·v1=n·v2=0 and n·w1>0 (possible because the basis is independent). All other A labels have n·(x−a)>0. Thus F is a strict triangular facet of conv(A) whose outward direction is −n. In the opposite layer, along this outward direction b1 strictly exceeds b, since b1−b=−w1; every other B label y strictly lies below b because n·(y−b)>0. Therefore b1,b are the unique ordered top-two in B at F's outward normal. In the associated prismatoid the actual side tetrahedron at base facet F is F∪{b1}: choose affine constants on layers so these four tie strictly above all other sites.

## 3. At most one equality case can charge each base triangular facet

Charge a 2+1 equality case to F in A. Its outward normal uniquely fixes opposite ordered top-two b1,b, hence w1=b−b1, independent of which vertex of F serves as the absent-pair anchor. Project along w1 onto the facet plane (w1 is transverse). Every other A label x, of which at least one exists, projects to
a+c1(a−a1)+c2(a−a2).
Its barycentric coefficients in the triangle F are (1+c1+c2,−c1,−c2) relative to the order (a,a1,a2). Exactly the anchor coefficient is positive and the other two are strictly negative. Exterior cones at different triangle anchors are therefore pairwise disjoint by uniqueness of barycentric coordinates. The same projected outside label cannot satisfy two different anchor choices. With the already fixed opposite pair, at most one 2+1 equality case charges this F. Symmetrically at most one 1+2 equality case charges each B triangular facet.

Thus in generic balanced 8+8, the total number of absent angular cross pairs with three unlockers is at most 12+12=24, and each case corresponds to one actual side tetrahedron plus a unique opposite second label. This is compatible with, and refines the structure of, the prior mixed trace count upper; it does not close the balanced angular case or unrestricted H(16,3).

## 4. Exact replay

Prerequisite: preceding angular-cross-unlockers packet replay (python planar8.py && python verify.py), giving input.json and replay.json, SHA-pinned in this manifest. Alongside its shell.py/core.py/circuits.py, run python charge.py. This checks all 64*binom(14,3)=23,296 rank-three competitor minors for each of the four physical spherical stocks, rather than relying on numerical GP. For every actual three-unlocker pair from the independent prior circuit catalogue, reconstruct all nonessential basis coefficients by rational Cramer's rule, verify their exact row identities and strict negativity, verify split2+1, all facet plane signs, the actual opposite ordered top-two, projection barycentric identities, and each facet charge uniqueness. Four source stocks give respective charge counts by layer (1,1),(0,2),(0,2),(4,6), total16 cases, 528 strict negative basis coefficients, and no collisions. The equality characterization and per-facet injection are analytic; controls check physical scope. No solver used.
