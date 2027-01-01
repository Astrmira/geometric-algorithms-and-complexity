# Weak paired majority representation: genuine asymmetric escape

This packet defines a weaker algebraic sufficient condition for the Erdős–Szekeres bound and verifies an exact six-point example where the earlier real orthogonal rank and ground-triangular positive-local-metric rank both equal 5 while this weaker paired representation has dimension 4=K. No universal existence theorem is claimed.

## 1. Definition and exact implication

Let P be a planar general-position set, G its copoint graph, and fix any ordering of the ground labels. Assign each copoint c at x two nonzero real d-vectors u_c,v_c. Require for x<y and adjacent c,e at x,y, respectively, that u_c·v_e=0. No reverse zero is required. At each ground label x choose an odd integer k_x≥1 and two k_x-dimensional subspaces U_x,V_x. For every consecutive majority block I of the odd cyclic copoints at x, each of U_x,V_x has intersection dimension >k_x/2 with the span of the respective u- or v-vectors from I. Finally the restricted cross-pairing between U_x and V_x has nonzero determinant. Neither a common local linear map relating the lists nor positivity of the local quadratic form nor any individual diagonal pairing is required.

Then N≤2^(d−1). Indeed choose decomposable nonzero wedges q_x and p_x from respective bases U_x,V_x. The matrix H_(x,y)=<q_x,p_y> in Λ^odd R^d vanishes when x<y: for unequal degree the graded pairing vanishes; for equal degree k, take the mutually containing copoint blocks supplied by the self-contained angular lemma in the preceding packet. Their spans have zero one-way pairing, and majority intersection subspaces of dimensions a,b>k/2 yield an a×b zero block in the cross-Gram matrix. Since a+b>k it has determinant zero. The diagonal entries are nonzero by definition. Thus H is triangular of rank N and factors through the odd exterior algebra, which has dimension 2^(d−1). In fact it suffices to require edge zeros between ground labels of the SAME assigned degree; pairs of differing degrees vanish automatically.

## 2. Exact dimension 4 six-point bank

The actual integer stock is the same as the two preceding packets:
  (60,48),(82,61),(64,45),(95,87),(15,5),(97,33).
Its copoints in fixed order are
  [(0,54),(0,46),(0,24),(1,53),(1,29),(1,40),(2,43),(2,27),(2,48),(3,55),(4,47),(5,31)]
where a pair records ground label and membership bitmask. Its convex maximum is K=4. Ground order is 3,4,5,0,1,2. Write e1,e2,e3,e4 for the ordinary coordinate vectors in R4.

Copoint index | v | u
0 | e4 | e4
1 | e2+e4 | e4
2 | e4 | e4
3 | e1 | e1
4 | e3 | e4
5 | e2+e4 | e3
6 | e2 | e2
7 | e3 | e3
8 | e1+e4 | e1
9 | e1 | e1
10 | e2 | e2
11 | e3 | e3

At hull labels 3,4,5 the single copoint gives U=V its coordinate line (degree 1), cross determinant 1. At label 0 choose U=V=span(e4), also degree 1. Each majority block is a pair of its three copoints, and at least one v in any pair equals e4; every u equals e4. So strict majority intersection is automatic. Cross determinant 1.
At label 1 choose U and V the respective full three-vector spans (degree 3); every pair in either list independent, hence intersection dimension 2>3/2. With the displayed ordered bases their cross matrix is [[1,0,0],[0,0,1],[0,1,0]], determinant −1.
At label 2 use the analogous full three-vector spans (degree 3), cross matrix identity. Every pair independent.

Upper-direction edge zeros: the hull copoints at labels 3,4,5 have u=e1,e2,e3. Each later copoint containing that hull label has zero corresponding v coordinate, as directly seen from the bitmasks/table. Hull–hull pairings zero. Between any two of interior labels 0,1,2, their full adjacency is the complete bipartite graph between their first two copoints, and there are no other inter-interior edges. The first two u at label 0 span e4, perpendicular to later primary v=(e1,e3) or (e2,e3). The first two u at label 1 span(e1,e4), perpendicular to label 2 primary v=(e2,e3). This exhausts all upper edge constraints. Thus dimension 4 suffices even when edge zeros are required across *different* degrees too. It is minimal: the generic implication N≤2^(d−1) implies d≥4 when N=6. No reliance on numerical factorization.

The earlier stronger models fail in d=4 because their local row/column relations force selected small group blocks to have equal span rank and nondegenerate self pairing. This new example uses different local row/column rank at label 0 and a singular primary two-copoint cross block at label 1. Their full majority wedge pairings remain nonzero.

## 3. Additional necessary grade count
For each label let m_x be the number of its copoints (odd). The assigned grade must satisfy k_x≤m_x: every majority block has (m_x+1)/2 vectors, so a strict majority of a k_x-dimensional odd space cannot fit if k_x>m_x. Independently in each odd degree k, the triangular matrix argument bounds the number of labels of that degree by binom(d,k). Hence if this weaker model holds with d=K, then for every odd r
  #{x:m_x≤r} ≤ Σ_(odd k≤min(r,K)) binom(K,k).
For r=1 the count is hull vertices≤K. For higher r this is a potentially falsifiable geometric necessary condition, not a proven geometric theorem outside this representation. No full d=K assertion yet.

## 4. Replay
Run `node check.js`. Independently reconstructs copoints by exact integer determinants, confirms K=4, checks every one-way adjacency dot product (all grades), verifies the local majority intersections on every cyclic block (here m=1 or m=3, so every pair for m=3), evaluates each local cross determinant, and checks the entire 6×6 graded wedge-pairing matrix is triangular with nonzero diagonal.
