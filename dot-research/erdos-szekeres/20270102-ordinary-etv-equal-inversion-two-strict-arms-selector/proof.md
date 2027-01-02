# Equal inward inversion with two arbitrary strict-threshold outward arms

## Exact scope

The ordinary physical ETV rank framework has p-cup and q-cap edge limits, no convex (p+q)-gon, and full actual column labels. A middle is a nonincreasing q-row width vector X with entries in [0,p-1], X_q=0. Write W(X)=(p,X_1+1,...,X_(q-1)+1) and A_j(X) for its first j rows from W(X) and remaining rows from X. A double has both X and W(X) occupied. The actual full column chain is a p-cup from W(X) to X. Strict containment of actual outgoing ideals A>B forces the actual edge A->B, whose (U,C) first-edge rank cell lies in A\B. Nondecreasing U guarantees a strict cap turn by the first-edge cup recurrence. In particular canonical slot A_j(X)->A_(j-1)(X) has U in [X_j+1,W(X)_j]. Below all upper/lower coordinates are one-based and "high row" means larger numerical index only when explicitly stated.

Consider a globally distinct-cut tree of real doubles with same-cut degree-two row vacancies, as in the preceding branching-tree packets. Each actual tree edge at cut j varies only row j, and its common canonical label A_j is the associated missing row type. The cuts incident to a double are precisely its canonical holes. Let a connected consecutive-cut component have exactly this structure:
* A central actual double D, with cut b toward E (lower row b from s to e), and cut c=b+1 toward F (raise row c from t to f). Here D_b=s, D_c=t, e<s, t<f, and **f=e+1**. All shapes are valid, so s>=f, e>=t.
* Optionally, a lower outward arm on [m,l], l=b-1. It is a strict threshold path attached at its all-low endpoint D; row j has low l_j=D_j and high h_j>l_j, h_j<=l_(j-1) on internal adjacent arm cuts. Its vertices are the actual X_z (z=m,...,b) with high rows z,...,l, low earlier rows, X_b=D. In particular h_l>l_l>=s. If absent, m=b.
* Optionally, an upper outward arm on [u,n], u=c+1. It is a strict threshold path attached at its all-high endpoint D; row j has high h_j=D_j and low l_j<h_j, with h_j<=l_(j-1) on internal adjacent arm cuts. Its vertices are actual Y_z for z=u,...,n+1, high rows z,...,n, low earlier rows, Y_u=D. In particular h_u<=t. If absent, n=c.
* No additional edges in this component. The whole cluster spans [m,n], 1<=m<=b<c<=n<=q-1. The four arms may be absent (lower/upper outward only) or arbitrarily long.

Assume every mixed row-only label in the component coordinate box that is not a specified tree hole is actual, or equivalently exclude all exterior stock row holes from the specific-label tests below. At cuts 0,q the indicated mixed inner/outer preimages must be actual; full columns alone do not imply arbitrary mixed preimage occupation. Exterior distinct tree cuts not in this consecutive cluster are inactive at its adjacent boundary. Thus the ordinary distinct-cut box lemma also excludes all other tree row holes. We explicitly assume mixed endpoint preimages when the cluster touches the grid boundary.

**Theorem.** There is an actual ordinary selector of the cluster: some actual member X has a true (n-m+2)-edge cap A_(n+1)(X)->A_(m-1)(X), with first U>=X_(n+1)+1 and last U<=W(X)_m, using only actual labels. If this is the whole vacancy tree, canonical padding outside the interval (and full column p-cup) gives a convex (p+q)-gon, contradiction. For a component in a larger tree, its ordinary selector can be combined by the earlier macro-incidence sink theorem when the other components have their corresponding selectors.

This is specifically the single adjacent equal inward link and two strict outward arms. It does not cover arbitrary equal-inversion chains/branches, a selected helper with additional branches within this cluster, repeated cuts, or general ETV. The two possible arms are genuinely allowed to contain multiple cuts; it is not merely the four-edge Y/star result.

## 1. Real availability and padding

Use the elementary distinct-cut box fact: for a valid middle G in the component coordinate box, a hole from a tree edge at cut j can equal A_k(G) only if k=j. Indeed if k<j its row j is G_j<=h_j (the maximal width of the unique tree cut j), whereas the hole's row j equals W(X)_j>h_j by validity of that edge's high endpoint (use W(X)_1=p at j=1). If k>j its row j+1 is G_j+1>=l_j+1, whereas the hole's row j+1 is X_(j+1)<=l_j by validity of the low endpoint. Both contradict equality. At k=j membership requires all context rows except j to coincide with that edge, since A_j retains all coordinates of G except j, with the preceding j-1 incremented and shifted. The exterior tree branches can intersect the connected cluster box only at their actual attachment vertex. This follows from distinct coordinate changes along the unique tree path: all cluster coordinates are fixed along that exterior component at its attachment, and outside coordinates are fixed throughout the component box. At any inactive cut no hole in this component occurs. A row label in the box at an active cut is therefore real whenever its relevant context differs from that cut's sole edge context. This applies to all labels below, alongside the stipulated nonhole and grid-end occupation.

Whenever we give a cap window A_h(X)->A_k(X), with h-k edges and boundary rank strips fitting the adjacent canonical edges, pad to [m-1,n+1] with canonical edges of X. We check that all its incident component holes lie inside the repaired window. There is then no missing canonical label in the padding. Canonical coterminal turns have nondecreasing U; first/last required bounds are those of the corresponding canonical cut even at grid ends. We do not assume an arbitrary set of mixed canonical preimages outside the stock.

## 2. The equal connector

Put P=A_(c+1)(E), Q=A_(b-1)(F). They are actual: if the upper arm exists, cut c+1's context has b=s, unlike P's b=e; if the lower arm exists, cut b-1's context has c=t, unlike Q's c=f. If absent, the respective cuts are inactive. They are strictly nested and P\Q consists precisely of
* row b: U in [s+1,W(D)_b] (HIGH);
* row c+1: U in [D_(c+1)+1,t+1] (LOW).
Row c is common width f=e+1, the equal-link obstruction to the direct strict one-row bridge. Both strips are nonempty by validity and W(D)_b>D_b. The actual connector's true rank lies in one of these rows.

If HIGH and upper arm absent, use
 A_(c+1)(F) -> A_(c+1)(D) -> P -> Q .
First two U strips [t+2,f+1] and [f+1,s+1] (lowering c then b in the upper bank) join HIGH [s+1,W(D)_b]. All cut c+1 labels are real, and Q differs from lower-arm context if any. The three slots exactly run from c+1 to b-1 on F; no other component hole of F. If LOW and lower arm absent, use
 P -> Q -> A_(b-1)(D) -> A_(b-1)(E).
The successive U strips are LOW, [t+1,f], [e+1,s]; f=e+1. This repairs E, with only its c/b neighborhood, and the boundary rank strips fit its canonical padding. In particular the argument also covers absent arms and b=1 or c=q-1 subject to the actual grid-end preimage assumption.

## 3. HIGH with upper arm

Write Z=Y_(n+1) for the all-low upper endpoint (fixed core D). M=A_(n+1)(Z) is actual at exterior cut n+1. M strictly contains P; its difference consists of row c, U in [f+1,s+1], plus rows z=u+1,...,n+1. At u+1<=z<=n the U strip is [h_z+1,l_(z-1)+1], and for n+1 use [D_(n+1)+1,l_n+1]. All are nonempty. Row u is equal t+1 on both M,P, and all other rows are equal. The actual M->P has a true rank row among exactly these options. The following construction uses that actual row; no choice of a favorable hypothetical rank is made.

### 3a. True rank at z>=u+1

Select Y=Y_z, whose row u is low because z>u. At fixed upper cut n+1 start A_(n+1)(Y). Lower upper-arm coordinates n,n-1,...,z (if any) to their lows, reaching M. These n-z+1 edges have successive U strips [l_j+2,h_j+1]. The last max h_z+1 is at most the selected connector's min; at z=n+1 there is no such prefix. Cross M->P, whose true U in row z lies in the strip above. Now at fixed cut u (P=A_u(E)), beginning with middle E lower upper-arm coordinates z-1,z-2,...,u+1, one at a time. These z-u-1 edges have U strips [l_j+1,h_j], nondecreasing in the path's order, and the first min l_(z-1)+1 is at least the connector max. If there are no such edges, the next min l_u+1 equals the connector's upper bound. When done, change middle row u to its low l_u and switch to cut c (u-1), giving A_c(G) for G=E with every upper-arm coordinate as in Y. This one edge changes only row u, U in [l_u+1,t+1]. The previous last max h_(u+1)<=l_u. Finally go to A_b(Y), changing just row c, U [t+1,f]. Its max f<=s+1=W(Y)_c, and the next canonical slot b has min s+1. All transitions strictly decrease one row except the real M->P. The number of edges is
 (n-z+1)+1+(z-u-1)+1+1=n-b+1,
 exactly the window from n+1 to b. The first U>=Y_(n+1)+1, including z=n+1 when the connector is first. Y's incident cluster cuts are in the upper arm only, all covered.

Availability: the upper bank uses inactive cut n+1. The fixed-cut u suffix bank has core row b=e, distinct from that arm hole's b=s. The switched cut c label has row b=e (different from the c-hole context), and row u low rather than D_u high. A_b(Y) has u low whereas the core b hole has the upper-arm context all high. All shapes used are between coordinate endpoints, each mixed row valid: descending lowerings leave lower rows already reduced or unchanged, and row u lowering is compatible with t and its already-low lower neighbors. Thus all actual by Section 1.

### 3b. True rank at c

Select F. Start A_(n+1)(F), lower all upper-arm rows n,...,u to their lows at fixed n+1, in n-u+1 one-row edges with U strips [l_j+2,h_j+1], reaching T=A_(n+1)(F with upper arm low). Then T->M changes only row u=c+1, dropping f+1 to t+1, U [t+2,f+1]. Its predecessor max h_u+1<=t+1. The next true M->P uses U [f+1,s+1], followed by original HIGH P->Q with min s+1. All fit. The last max W(D)_b=W(F)_b; the first bound is canonical at n+1. The edge count n-u+1+3=n-b+2 gives the window n+1 to b-1 on F. Valid shapes and actual cut n+1 labels, P,Q as above. F's only incident component hole is c, covered; lower arm/other slots are ordinary padding on F.

## 4. LOW with lower arm

Let J=X_m denote the all-high lower-arm endpoint, fixed core D. N=A_(m-1)(J) is actual at exterior cut m-1. Q strictly contains N; its difference consists of row c, U [t+1,f], and rows z=m,...,l. The latter U strips are [h_z+1,l_(z-1)+1] with fixed exterior upper row D_(m-1) instead of l_(m-1) if m>1; if m=1 the maximum is p. All strips nonempty by strict separators and validity. The actual Q->N chooses its true rank row from these options. (Row b is common s, and all other rows equal.)

### 4a. True rank at z<=l

Select X=X_z, with lower-arm row l high. Start A_c(X), raise row c of its middle to f and switch to cut b (one edge; changes only row c from s+1 to f, U [f+1,s+1]). Switch to cut l=b-1 keeping that raised row c (one edge; changes only row b from h_l+1 to s, U [s+1,h_l+1]). Then at fixed l lower arm rows l-1,...,z (if any) to their lows while retaining row c=f. They are one-row upper strips [l_j+2,h_j+1], first min l_(l-1)+2>=h_l+1. The last max h_z+1 fits the selected connector. We have reached Q; true Q->N has U in the selected row strip. If z=l there were no upper lowerings and the preceding max h_l+1 equals connector min. From N at fixed m-1 lower arm rows z-1,...,m to their lows, reaching A_(m-1)(X). These z-m edges have lower strips [l_j+1,h_j]; the first min l_(z-1)+1 is at least connector max. At z=m there are no such edges; the connector then ends at the canonical upper bound for the previous slot m-1. The total number of edges
 2+(l-z)+1+(z-m)=c-m+1
 is exactly the window from c to m-1. Its first U>=X_c+1=t+1, its last U<=W(X)_m; X's incident component holes in the lower arm lie within this window.

Availability: the initial A_c(X) is not the c-hole because the lower-arm context differs (row l high). The cut b label with row c=f differs from the b-hole's t. The fixed l bank (including Q) has row c=f rather than lower-arm hole context t. All other labels at exterior m-1. Shapes valid because X_b=s>=f, and the arm rows are lowered in descending order to nonincreasing valid widths. All mixed labels lie in the coordinate box.

### 4b. True rank at c

Select E. Start P->Q (actual LOW; max t+1), Q->N (actual row c; U [t+1,f]). Then N->T where T=A_(m-1)(J with b lowered to e), changes row b only, U [e+1,s], compatible f=e+1. Finally lower all lower-arm rows l,...,m at fixed m-1 while keeping b=e. These l-m+1 one-row lower strips [l_j+1,h_j] begin at min l_l+1>=s+1. The endpoint A_(m-1)(E) is reached in 3+l-m+1=c-m+2 slots, precisely the window from c+1 to m-1. First U>=E_(c+1)+1 and last U<=W(E)_m (if m=1 this is p). All shapes valid, cut m-1 exterior, P,Q real as above. E's only cluster hole is b; its other canonical labels are usable for padding.

## 5. Conclusion and controls

The true P->Q chooses HIGH or LOW, and only the corresponding arm can obstruct the direct repair. With that arm present the true secondary connector selects either an actual arm threshold or the opposite core helper. Sections 3-4 then repair every incident cluster hole of the selected actual point while retaining exact canonical slot count and outer U bounds. Pad as in Section 1. When whole tree, actual cap and actual full-column cup have common endpoints W(X),X; strict cap and cup interiors lie on opposite sides of their chord, so their union is the forbidden convex (p+q)-gon.

The companion deterministic verifier independently generates exact integer row inventories, tests every true-rank-strip possibility of both connectors (not just one favorable strip), checks complete path length, nesting, all row-hole avoidance and nondecreasing U even at the first/last canonical edge, and also verifies the full complementary cup. It separately builds genuine general-position recursive-Pascal integer stocks with every ordinary rank ideal occupied, computes exact first-edge U,C via BigInt orientation DP, and follows the actual connector rows for the marked-deletion tests. Results: 14,209 symbolic families, 513 with both arms and 763 with an arm at least two cuts long; all six branch classes exercised. 39 physical banks and 3,120 marked-hole tests, true HIGH arm/core 34/80 and LOW arm/core 111/269, actual strict-turn checks 20,160. These are physical **full Pascal banks with marked row holes**, not assertions that deleting those rows preserves the original stock's exact rank labels. The theorem's implication uses actual stock ranks as stated; controls confirm the rank-turn constructions in truly geometric inventories. No unrestricted ETV claim.
