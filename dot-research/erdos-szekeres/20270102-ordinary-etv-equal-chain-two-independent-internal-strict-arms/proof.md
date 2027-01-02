# An arbitrary equal-link chain with two independent internally attached strict arms

## Theorem and scope

Use the ordinary physical planar ETV framework: actual general-position stock with first-edge ranks U<=p, C<=q (edges) and no convex (p+q)-gon; all column labels occupied. Middle X is a nonincreasing q-row width vector in [0,p-1] with X_q=0; W(X)=(p,X_1+1,...,X_(q-1)+1), and A_j(X) has its first j rows from W(X), rest from X. Both X and W(X) are actual for each double. Full columns give their true p-cup. Every strict actual ideal inclusion P>Q forces the real edge P->Q, with rank cell (U,C) in P\Q. Nondecreasing U strips imply a strict geometric cap by the first-edge cup recurrence. Canonical slot j from A_j(X) to A_(j-1)(X) uses U in [X_j+1,W(X)_j]. Coordinates are one-based throughout.

Consider a connected consecutive-cut component of a globally distinct-cut tree of actual doubles with row holes of same-cut degree two, as in the preceding branching proofs. Every tree edge at cut j changes only row j, its common A_j missing; each double's incident tree holes are exactly its incident edges. The component has the following shape:

1. An arbitrary equal-link chain on [a,b], 1<=a<b<=q-1. Write L_j,H_j for its low and high widths, L_j<H_j on these rows, H_j=L_(j-1)+1 for a<j<=b, and all outside rows fixed. Let D_i (i=a-1,...,b) be its actual vertex with rows a..i high and i+1..b low. Thus H=D_b and L=D_(a-1) are its endpoints and H->L lowers b,b-1,...,a. This is an actual chain, not a hypothetical path between two shapes.
2. Optional upper outward strict threshold arm on [u,n], u=b+1, n<=q-1, attached at any **internal** chain vertex D_z, a<=z<b (no requirement that it is the lower attachment vertex). Its low/high widths l_j<h_j, h_j<=l_(j-1) for internal cuts j>u; D_z is its all-high endpoint. Write Y_r (r=u,...,n+1) for the actual arm vertices with high rows r..n and low earlier rows, Y_u=D_z, Z=Y_(n+1). Since D_z has row b low, h_u<=L_b. If absent take n=b.
3. Optional lower outward strict threshold arm on [m,l], l=a-1, m>=1, attached at any **internal** chain vertex D_w, a<=w<b. Its low/high widths l_j<h_j, h_j<=l_(j-1) for j>m; D_w is its all-low endpoint. Write X_r (r=m,...,a) for actual arm vertices high at r..l, low earlier, X_a=D_w, J=X_m. Since D_w has row a high, l_l>=H_a. If absent take m=a.
4. No other component branches. All coordinates outside an indicated modified interval are retained. The component is a tree; the two attachment vertices may be distinct.

Assume each mixed row-only label in the component coordinate box not a tree hole is actual (or precisely the mixed labels below are not blocked by outside stock row holes). At grid-end cuts 0,q, mixed inner/outer preimages used here must actually be present. The exterior cut value adjacent to either end of a consecutive component is inactive; other tree branches cause no extra blocked labels inside the box by the distinct-cut support lemma.

**Theorem.** Such a component has an actual ordinary selector V, with true (n-m+2)-edge cap A_(n+1)(V)->A_(m-1)(V), first U>=V_(n+1)+1, last U<=W(V)_m, all labels real. The full tree when of this form is impossible in the ETV stock by canonical padding and the actual column cup. For a larger global tree this gives one ordinary macro-selector, combinable with other proved selectors by incidence sink.

The earlier central equal inversion with two arbitrary strict arms is the b=a+1 specialization. Here the lengths of the equal chain and each strict arm are independent, and their two attachments can differ. This is not a theorem for arbitrary equal-link branching clusters: attachments at the chain's endpoints or several extra in-cluster branches require separate repair. No unrestricted ETV or ES claim.

## 1. Real label rule and rank conventions

For any valid G in the global coordinate endpoint box, A_k(G) cannot equal a row hole of a different cut j: if k<j its row j is G_j<=max_j whereas the hole's row j equals W(X)_j>max_j by the actual high endpoint's validity (p at j=1); if k>j its row j+1 is G_j+1>=min_j+1 whereas the hole's row j+1 equals X_(j+1)<=min_j by the low endpoint's validity. At k=j two labels are equal only if all other middle coordinates agree, since A_j retains exactly those other coordinates, shifting the prefix. Thus to exclude the potential samecut hole it suffices to exhibit one differing context coordinate. Distinct tree cuts give fixed extrema and each exterior branch's cluster coordinates are constant at its unique actual attachment vertex; outside coordinates are fixed in the component box. All mixed shapes below lie in the component box. Descending lowerings keep nonincreasing validity because smaller-coordinate neighbors are lowered first; raising a specified row of a true D_i to the next chain vertex is valid, as are its combinations with valid arm widths (the adjacent inequalities h_u<=L_b and l_l>=H_a give uniform validity for every chain vertex). All displayed labels are strict nested differences (row strips listed explicitly).

A cap window A_h(V)->A_k(V) with h-k edges and compatible extremal U bounds extends to the cluster's full window by ordinary canonical edges of V, provided its incident component holes are covered. We check this directly for each selector. In particular if an upper-arm threshold other than its attachment is selected, its lower canonical labels in the equal-chain region cannot have the old arm-all-high context, and vice versa for lower-arm thresholds. If H or L is selected, only its one chain endpoint incidence exists since both arm attachments internal. No candidate relies on repairing another unseen branch.

## 2. True equal chain connector

Let R=A_u(L), Q=A_l(H). They are actual: if the upper arm present, its cut u hole has core D_z with row a high unlike L; if the lower arm present, its cut l hole has core D_w with row b low unlike H. Otherwise these cuts are inactive. Their difference consists exactly of row a, U [H_a+1,W(L)_a], and row u=b+1, U [L_u+1,L_b+1]. Every interior row j=a+1,...,b has equal width L_(j-1)+1=H_j. Denote the two real rank rows by HIGH and LOW.

If HIGH and no upper arm, use the unblocked upper bank A_u(H), A_u(D_(b-1)),...,A_u(L)=R, then true R->Q. Upper lowering j has U [L_j+2,H_j+1]; consecutive strips fit because H_j=L_(j-1)+1. Last max H_a+1 fits HIGH min. This repairs H from u to l in b-a+2 slots. If LOW and no lower arm, cross R->Q then use lower bank A_l(D_(b-1)),...,A_l(L); the lower strips [L_j+1,H_j] fit LOW max L_b+1 and each next strip. Repair L in the same number of slots. The real rank strips at the outer ends match canonical padding. The opposite arm, if present, does not block these windows: attachment internal, selected endpoint not its attachment, and R,Q actual as proved.

## 3. HIGH and upper strict arm at internal D_z

Put P=A_u(D_(z-1)) and M=A_(n+1)(Z). The label P is at cut u, but core row z is low rather than D_z's high, so real; M at exterior inactive n+1. M>P, and its difference is precisely:
* row z+1, U [L_z+2,H_z+1]=[H_(z+1)+1,H_z+1];
* rows r=u+1,...,n, U [h_r+1,l_(r-1)+1];
* row n+1, U [L_(n+1)+1,l_n+1] (outside row fixed).
Row u=b+1 is equal L_b+1 (both core vertices row b low since z<b). All other rows equal. Every strip nonempty. Use the actual M->P rank row, not a chosen abstract one.

### 3a. Row r>=u+1: select actual arm threshold Y_r

Start A_(n+1)(Y_r), lower n,...,r at fixed n+1 to M, then true M->P. The n-r+1 initial upper strips [l_j+2,h_j+1] end at max h_r+1 fitting connector (no prefix if r=n+1). From P at fixed cut u, middle D_(z-1) with upper arm all high, lower rows r-1,...,u+1 to their lows (r-u-1 edges), with lower strips [l_j+1,h_j]. The first min l_(r-1)+1 fits connector and successive strips fit. Now lower row u to l_u and shift cut u to b, keeping modified core D_(z-1) and upper-arm Y_r context. This changes row u from L_b+1 to l_u, U [l_u+1,L_b+1]. Its predecessor max h_(u+1)<=l_u or, when previous pure suffix empty, connector max l_u+1. From this A_b(G) successively take ordinary canonical slots b,b-1,...,z+1 for the fixed middle G; end A_z(G)=A_z(Y_r) because their only core difference is row z, omitted at cut z. These b-z final slots have U min of first L_b+1 and max of last L_z+1 (=H_(z+1)), compatible with subsequent canonical slot z min H_z+1. Thus all turns are certified even at both ends. In particular no "rank choice" in the true secondary connector besides its actual row is needed.

The total is (n-r+1)+1+(r-u-1)+1+(b-z)=n-z+1 edges, precisely n+1 to z. First U>=Y_(n+1)+1 and last U<=W(Y)_(z+1), with canonical cut z subsequent. At fixed cut n+1 no hole. At cut u all modified labels have core z low unlike its unique hole. At cuts b down to z the context has row u low (Y_r_u=l_u), whereas every original equal-chain hole has upper arm all high. All shapes valid as in Section 1. Y_r has only upper-arm incidences; all covered, so padding safe.

### 3b. Row z+1: select actual high endpoint H

Start A_(n+1)(H) and lower all arm rows n,...,u to low at fixed cut n+1. Next lower chain rows b,...,z+1 in same bank to M. The first group uses [l_j+2,h_j+1], last max h_u+1<=L_b+1, the next first min L_b+2. The second group uses [L_j+2,H_j+1], last max H_(z+1)+1=L_z+2. Cross true M->P (U [L_z+2,H_z+1]). Continue at fixed cut u lowering chain rows z-1,...,a to L, hence reach R. The first min L_(z-1)+2=H_z+1 and the last max H_a+1 (if no remaining rows, z=a and connector max H_a+1). Then true HIGH R->Q. Edge count
 (n-u+1)+(b-z)+1+(z-a)+1=n-a+2,
 exactly n+1 to l. First and last U fit H's canonical bounds. All upper labels at n+1 actual. The postsecondary labels at cut u have core row z low (unlike D_z high); R,Q actual; lower arm hole at l has row b low unlike Q's high core. Thus the repaired H uses only actual labels, and no other incident component holes remain.

## 4. LOW and lower strict arm at internal D_w

Put Q'=A_l(D_(w+1)), N=A_(m-1)(J). Q' real at cut l because core w+1 high unlike D_w low; N at inactive exterior m-1. Q'>N with difference exactly:
* row w+1, U [L_(w+1)+1,H_(w+1)];
* rows r=m,...,l, U [h_r+1,l_(r-1)+1], interpreting the upper bound at m as fixed exterior row D_(m-1)+1 or p if m=1.
Row a=l+1 equals H_a in both, and all other rows equal. Each strip nonempty. True Q'->N chooses one row.

### 4a. Row r<=l: select actual lower-arm threshold X_r

Start A_(w+1)(X_r). Raise its chain row w+1 to H_(w+1) and shift cut w+1 to w: the resulting single changed row w+1 decreases from H_w+1 to H_(w+1), U [H_(w+1)+1,H_w+1]. Continue canonical slots w,w-1,...,a on this altered middle with lower arm as X_r, reaching A_l(G). These w-a+1 slots begin min H_w+1, end max h_l+1. At fixed l now lower arm rows l-1,...,r one at time, with upper strips [l_j+2,h_j+1]; first min l_(l-1)+2>=h_l+1, last max h_r+1. We have reached Q' (the A_l map omits active row l, and all earlier arm rows are now low). If no such lowerings, r=l and preceding max h_l+1 fits secondary connector. Cross true Q'->N with U in its selected row r. From N at fixed m-1 lower arm rows r-1,...,m to reach A_(m-1)(X_r), with lower strips [l_j+1,h_j]. Their first min l_(r-1)+1 fits connector max (if r=m no steps, connector max fixed outer bound). Edge count
 1+(w-a+1)+(l-r)+1+(r-m)=w-m+2,
 precisely w+1 to m-1. First U>=X_(w+1)+1 and last U<=W(X)_m. True X_r's incident cuts all within lower arm.

All labels at cuts w+1,...,a have lower-arm row l high unlike original chain's l low. Fixed cut l labels have core w+1 high unlike its own hole. All others at inactive m-1. All valid inside box; strict real turns as listed. Canonical padding on this actual X_r meets no further component holes.

### 4b. Row w+1: select true low endpoint L

Start true LOW R->Q, then at fixed cut l lower chain rows b,...,w+2 one at a time to reach Q'. The lower strips [L_j+1,H_j] start min L_b+1 fitting LOW max and end max H_(w+2)=L_(w+1)+1; if empty, w=b-1 and LOW already fits. Cross actual Q'->N with U [L_(w+1)+1,H_(w+1)]. From N at fixed m-1 lower chain row w to L_w (U strip [L_w+1,H_w], with H_(w+1)=L_w+1). Then lower remaining chain rows w-1,...,a and then arm rows l,...,m at that same fixed exterior cut. These lower strips [L_j+1,H_j] and [l_j+1,h_j] fit in order; the last chain max H_a<=l_l (including w=a). End A_(m-1)(L). Counting
 1+(b-w-1)+1+1+(w-a)+(l-m+1)=b-m+2
 gives exact window u to m-1. First U>=L_u+1 and last U<=W(L)_m. The initial cut-l bank from H to D_(w+1) has core w+1 high rather than actual hole context D_w's low. Other labels used after N at inactive m-1. R real even with upper strict arm, since L is not D_z. All actual and L has no other component incidence.

## 5. Composition and reproducibility

HIGH/LOW first selects the direction of necessary bank repair. Because the upper and lower arms attach at arbitrary but internal chain vertices, each branch above either chooses the corresponding endpoint and jumps over its blocked bank or a genuine threshold of that arm and repairs that arm with an exact canonical-length shift into the equal-chain strip. No branch needs a missing label of the other arm; all pads belong to actual endpoint/threshold with no other incident holes. The branch proof includes distinct internal attachments z,w without imposing their numeric order, and all edge counts and end-rank compatibility are exact. Thus obtain ordinary selector of full component. If entire tree, full q-cap and full column p-cup have the same endpoints, interiors on opposite sides of the chord, yielding forbidden p+q convex vertices. For a larger tree apply only the earlier genuine macro-selector combination theorem, not a hypothetical simultaneous choice of best rank.

Verifier uses deterministic exact integer row families and checks every possible real connector rank row, monotone U strip extrema, strict nesting, true padding, all missing labels and exact length. 23,663 symbolic families; 10,921 equal chains at least three cuts, 372 both arms, 62 both arms at different internal vertices, 1,212 arms of at least two cuts. Separately 39 actual integer full Pascal stocks / 3,900 marked-hole tests with exact BigInt orientation/rank recurrences, actual all six branches, true HIGH arm/core 15/28 and LOW arm/core 130/314; 25,200 actual strict turns. Marked holes in full banks are controls only: removing them may change actual rank labels; no demonstration of a forbidden original stock is claimed.
