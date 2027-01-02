# Direct triangular count with two local-one forests: all sizes

## Model and result

Let I_0,I_1,I_2 be three strict rank permutations of n>=1 roots. Assume no two roots increase in all three ranks; in particular, reversing their order is also forbidden. All root role weights in this theorem are one. Subscripts are cyclic modulo 3. A role-r chain increases in both ranks I_r and I_(r+1). Its maximum length in the rectangle I_r >= a, I_(r+1) <= b is L_r(a,b). Let q_r(x)=L_r(I_r(x),I_(r+1)(x)), the local capacity at root x; let g_r be the maximum unrestricted chain length.

Compatible chains have the last rank of each chain in its second coordinate <= the first rank of the next chain in its first coordinate. The chains can share roots in different roles; equality of adjacent cut ranks is permitted. D is the positive integer degree body of all compatible triples of nonempty chains, down-closed within strictly positive degrees. D_rs is the corresponding positive pair degree body of compatible role-r and role-s chains (cyclic adjacency, in the indicated order). For example D_01 contains (i,j) if a chain of role 0 and a chain of role 1 of these lengths have compatible shared rank 1.

**Theorem.** If q_1(x)=q_2(x)=1 for every x, then n<=|D|. No condition on q_0. This proves the direct count inequality for two local-one roles, by cyclic permutation for any two roles. It holds in the weak three-order model, hence for all actual triangular instances satisfying the hypothesis. It does not settle the unrestricted three-order inequality.

## 1. Reduction to two faces

Two facts are useful and are proved here rather than assumed.

First, any nonempty compatible pair of consecutive roles r,r+1 can be extended by a singleton in role r+2. Let x be the first root of the first chain, z the last root of the second. Then I_(r+1)(z)>=I_(r+1)(x). If I_(r+2)(z)<=I_(r+2)(x), use x as third singleton. Otherwise I_(r+2)(z)>I_(r+2)(x). In that event z!=x, so strict ranks and compatibility give I_(r+1)(z)>I_(r+1)(x). The forbidden simultaneous increase implies I_r(z)<I_r(x). Use z as third singleton. Thus the pair body is precisely the projection of the triple body onto those degrees.

Second, fix a compatible triple and let x,y be the first and last roots in the role-0 chain. Along that chain rank 2 is nonincreasing (strict between different roots). If the role-1 chain is longer than q_1(x)=1, its last rank 2 must exceed I_2(x): otherwise every root of this chain satisfies I_1>=I_1(y)>=I_1(x) and I_2<=I_2(x), contradicting local capacity. If the role-2 chain is longer than q_2(y)=1, its first rank 2 must be below I_2(y): otherwise every root satisfies I_2>=I_2(y) and I_0<=I_0(x)<=I_0(y). These two conclusions cannot both hold, since the role-1 last rank 2 is <= the role-2 first rank 2 and I_2(y)<=I_2(x). Hence every point of D has its role-1 or role-2 degree equal to one.

All axis degrees (i,1,1), 1<=i<=g_0, occur: take a role-0 chain, then role-1 singleton at its last root y and role-2 singleton at its first root x; the rank-2 inequality holds. Using both facts gives the exact identity

|D| = |D_01|+|D_20|-g_0.                                      (1)

## 2. Two opposing forests are interval forests

Define the opposing strict order N_r by x<_N_r y iff I_r(x)<I_r(y) and I_(r+1)(x)>I_(r+1)(y). Two distinct roots are comparable in exactly two opposing orders, in opposite directions, and incomparable in the third. Incomparability in N_r is exactly comparability in role r (as an undirected pair).

The upper ideal of x in N_r, including x, is the rectangle defining q_r(x). Thus q_r(x)=1 says this ideal is itself a chain, as any incomparable pair is role-r comparable. When all upper ideals are chains, the order is a rooted forest ordered from descendants toward ancestors. In particular, comparable roots have nested subtrees; incomparable ones have disjoint subtrees. This follows directly because a nonmaximal element has a unique least strict ancestor, and every ancestor is obtained by iterating that parent.

Order all roots by increasing shared rank 2, using integer positions d_x=I_2(x). In N_1 every ancestor precedes its descendants in d; in N_2 it follows them.

The N_1 subtree of x is an interval [d_x,R_x]. Indeed let z be a descendant of x and let d_x<d_w<d_z. If I_1(w)<I_1(x), w is a descendant of x. Otherwise I_1(w)>I_1(x)>I_1(z), and w is an ancestor of z; both w and x are then ancestors of z but incomparable in N_1 (their rank 1 and rank 2 orders agree). This contradicts the ancestor-chain property. The endpoint R_x is the position of an N_1 leaf, since any descendant of that endpoint would occur still later in the subtree of x. Roots with equal R are necessarily comparable in N_1. The mirrored argument in N_2, where ancestors come later in d, gives subtree [L_x,d_x], endpoint L_x an N_2 leaf, and equal L implies comparability in N_2. For completeness, if z is an N_2 descendant of x and d_z<d_w<d_x, then if I_0(w)>I_0(x) w is descendant of x; otherwise I_0(w)<I_0(x)<I_0(z), so w and x are two incomparable ancestors of z, impossible.

For d_x<d_y, N_1 comparability is equivalent to d_y<=R_x, and N_2 comparability to L_y<=d_x. At least one of these holds because the pair is comparable in two of three opposing orders. Both hold exactly when the pair is role-0 comparable. Thus a particularly useful criterion is

d_x<d_y: (x,y) role-0 comparable iff R_y<=R_x and L_y<=L_x.    (2)

The forward implication is nested-subtree monotonicity in the two forests. For the reverse implication, R_y>=d_y and L_x<=d_x yield the two needed containment inequalities.

## 3. Rank pairs and a bipartite graph

Let p_x and s_x be the longest role-0 chain ending at x and starting at x, respectively. Let v_x be the longest role-1 chain starting at x, and u_x the longest role-2 chain ending at x.

The possible later members of a role-1 chain starting at x are exactly the roots with d>R_x. In fact a later d inside the subtree has the opposite rank 1 direction; one outside the subtree has increasing rank 1, else it would be a descendant. The suffix d>R_x is closed under N_1 descendants, and its maximum incomparable set size equals its number of global N_1 leaves: leaves form an antichain and any antichain has disjoint subtrees, each containing a leaf. A role-1 chain is precisely an N_1 antichain sorted by its common rank order. Consequently

v_x = 1 + #{N_1 leaves after R_x}.

Likewise u_x = 1 + #{N_2 leaves before L_x}. Since R_x and L_x themselves are leaf positions, v uniquely identifies R and u uniquely identifies L. By concatenating role chains at x, (p_x,v_x) belongs to D_01 and (u_x,s_x) belongs to D_20.

Construct a bipartite graph G whose left vertex labels are the distinct pairs (R_x,p_x), and right labels the distinct pairs (L_x,s_x). Each root x is one edge between its two labels. This graph is simple. Otherwise two roots would share R and L, hence be comparable in both opposing forests and therefore role-0 comparable; their p ranks must be different, impossible.

We prove a stronger structural fact: G is a forest, and every connected component has its root edges pairwise incomparable in role 0.

If roots x,y share a left vertex, their common R gives N_1 comparability. Equal p forbids role-0 comparability, so they are incomparable in N_2. Their N_2 subtree intervals [L_x,d_x], [L_y,d_y] are disjoint; consequently L changes strictly in the same direction as d in such a move. If roots x,y share a right vertex, equal L gives N_2 comparability, equal s forbids role-0 comparability, and their N_1 intervals [d_x,R_x], [d_y,R_y] are disjoint. Consequently R changes strictly in the same direction as d.

Consider a three-edge turn x,y,z where x,y share a left vertex and y,z share a right vertex. If the L change and R change both increase then d_x<d_y<d_z. Disjointness gives

d_x < L_y=L_z,    R_x=R_y < d_z.

Hence x,z are incomparable in both N_2 and N_1, impossible. If both changes decrease, reverse the path, which gives a right-then-left increasing turn. For that order the same argument applies directly: R_x<d_y<d_z and d_x<d_y<L_z. In either increasing or decreasing, same-direction changes are impossible. Thus changes at every turn have opposite signs.

Along the successive edges of any simple bipartite path, moves alternate left sharing/right sharing. Their L changes therefore all have the same strict sign, their R changes the opposite strict sign. A cycle would force return to the initial values despite these monotone changes; no cycle can exist. Between any two distinct edges of a connected component take the unique alternating path of edges in this forest. If they share a vertex, they are already role-0 incomparable by the equal p or s argument. Otherwise the two endpoint roots have L and R changes of strictly opposite signs, so (2) forbids role-0 comparability. This proves the structural fact without imposing any stronger shape such as a bounded diameter.

## 4. Conclusion

Let c be the number of connected components of G. A longest role-0 chain meets distinct components, so c>=g_0. There are n edges; a forest has n+c vertices. By the leaf-rank identities, its left labels inject into D_01 via (p,v) and right labels into D_20 via (u,s). Therefore

|D_01|+|D_20| >= n+c >= n+g_0.

Subtract g_0 by (1). This proves n<=|D|.

## 5. Scope, independent controls

The proof uses only three strict permutations excluding a common monotone pair, so no actual additive coordinate realization needs to be assumed. It applies with unit root-role weights, not arbitrary weighted children. The unrestricted one-forest or full local-capacity case remains open.

Run `node check.js` to reproduce control.json. This exhaustively generates the hereditary two-forest order class through n=9 by adding the last rank-0 root at each pair of insertion positions, testing every new pair and triple. The triples suffice: a local-one failure is a comparable pair of role roots inside the upper ideal of a third root; if one is the ideal root itself it cannot be role-comparable to another root in its own opposing ideal. Thus local-one violations have three distinct roots. It checks the graph forest property, component role-0 antichain property and c>=g_0 in every generated case. For n<=7 it additionally reconstructs both interval forests, both leaf-rank formulas, all role-0 pair equivalences and the exact degree bodies independently from all cut triples, verifying (1), the injected degree labels, and the final count.
