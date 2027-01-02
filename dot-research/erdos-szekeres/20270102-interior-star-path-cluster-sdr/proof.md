# Interior star-cluster selector and mixed path/star macro-tree local SDR

## Exact scope

Use the ordinary full-column ETV rank model and local vacancy graph: actual general-position planar stock, cup/cap first-edge ranks <=p,q counting edges, no convex (p+q)-gon, all column-only types present. Middle ideal X has width<=p-1,height<=q-1, W_X=(p,x_1+1,...,x_{q-1}+1), A_j(X)=first j rows of W_X followed by X's remaining widths, I_j(X)=[X_j+1,W_{X,j}]. Each actual double X,W_X has the true p-cup; a q-cap between its actual endpoints is forbidden. The local vacancy neighbors include its canonical row holes and any genuinely missing middle differing in two of its incident-hole coordinates.

Consider a family of actual doubles whose canonical row-hole incidence is a same-cut tree T as in the previous macro-tree theorem: each hole has exactly two incident doubles of the family at one common cut, all cuts globally distinct, these are the only canonical holes on the family doubles, and the ordinary graph of doubles (one edge per hole) is a tree. Cluster its edge cuts into maximal consecutive value intervals. Each is required to be either:

* a simple path monotone in its cut ordering, with arbitrary increasing/decreasing width changes, as in the earlier path-cluster theorem; or
* an arbitrary star, all edges in this cluster incident to one central double D. Its cuts are [a,b], with **a>1,b<q-1**, so the cluster and its immediately adjacent row-bank boundary cuts lie in the grid interior. Each cut v in this cluster has a helper E^v differing just in coordinate v, and no other hole of this cluster on that helper's canonical path. Helpers may have additional holes in outside value clusters.

For path clusters retain the exact safe-gap and actual mixed-bank conditions of the companion theorem. For star clusters call v<w a **qualifying inward pair** when the lower helper E decreases D_v, the higher helper F increases D_w, and either w>=v+2, or w=v+1 with E_v>D_w and F_w<D_v. A qualifying pair is safe if E's actual canonical prefix through cut w and F's actual suffix below cut v are intact. We explicitly require no outside-hole support on its strict mixed intermediates. Other mixed row labels required in star repairs below must not be outside holes (automatic if the tree holes are all the stock's row holes). We prove they cannot equal a tree hole; no grid-end mixed preimage is needed due the star's interior bounds.

**Theorem.** If at least one cluster has a safe vacancy gap (path) or safe qualifying inward pair (star), then the entire tree family has a local SDR. Otherwise, if every path cluster has no vacancy gap and every star cluster has no qualifying inward pair, the stock is impossible under these actual bank conditions. Thus the local SDR holds in this union of cases. The novel star ingredient is a **selector**: given the interior star cluster with *no qualifying inward pair*, one of its actual vertices has a true cap from A_{b+1} to A_{a-1}, of b-a+2 edges, with the canonical boundary U fits. This is a partial cap inside the cluster, not a claim of completing that double's other holes. Qualifying pairs with unsafe hybrid prefixes/suffixes, general interior branching clusters which are not stars or monotone paths, repeated cuts, holes of degree>2, grid-boundary star cases are not resolved by this extension.

## 1. Rank facts, safe resources, and how to speak of a repaired window

Real first-edge cells lie in source ideal minus later ideal. Thus strict containment orders actual points and nondecreasing U ranges force strict caps. Slot j on a canonical row path has U in I_j. For A_j(X)=A_k(Y), different cuts require strict coordinate differences throughout the interval between the cuts, in particular at both ends; same-cut equality means agreement off its cut. All ideals supporting a row label are comparable.

A tree cut is globally unique: removing its edge partitions the tree into two sides each with that coordinate fixed at its respective endpoint value. For a safe inward pair at v,w inside a star, the old strict mixed chain from E to F is valid: if nonadjacent raise w then v; if adjacent with slack first raise w by one, then v to D_v-1, then w to F_w, final v to D_v. All strict intermediates G are incomparable to the central D (lower at v, higher at w) and differ in exactly the two incident hole coordinates. Deleting the two edges v,w leaves three tree components, whose actual nodes cannot simultaneously take the two offcorner values. Hence any other tree hole c is excluded for G: choose an endpoint agreeing at c (same fixed context outside v,w), ruling out distinct-cut sharing, and same-cut sharing would require equality in both v,w, impossible by the three components. With no outside-hole support all strict mixed G have complete intermediate spines. The actual one-cell hybrid q-cap and column p-cup prohibit outer-only→inner-only up a unit-cell chain. If none missing, safety forces its first strict G outer-only (E prefix intact), last inner-only (F suffix intact), contradiction. Thus some G genuine missing, adjacent to D. This is the same geometric gap mechanism as before but checked on the whole tree. For a safe path gap use the identical tree resource proof of the preceding macro-tree packet.

One such resource suffices: root T at its adjacent actual double. Assign that root G, every other double its incident hole corresponding to the unique parent edge. This is a full SDR of the family, regardless of other clusters.

For the remaining star selector proof define a **local repair of X** to be any actual path replacing its relevant canonical slots inside [a-1,b+1], with each edge U in its slot I_j(X), which avoids X's one cluster hole if X is a helper. It pads with X's actual canonical row pieces WITHIN this cluster to a cap of exactly b-a+2 edges from A_{b+1}(X) to A_{a-1}(X). Those canonical pieces are occupied: a helper has just one cluster hole and outside value clusters cannot use cuts in [a-1,b+1]. The center must repair all its cluster holes, not just one. The repaired path's first U>=X_{b+1}+1 and last U<=W_X[a]=X_{a-1}+1, precisely the standard outside-join bounds. We do not use or assume any canonical pieces of X outside this cluster. For the proof suppose NO actual vertex has such a local cap selector, and derive a contradiction by real local repairs. In particular the hypothesis is not that some helper's entire q-cap has already been repaired.

## 2. All row labels used below are real, even across the arbitrary exterior tree

The helper labels at cuts other than their sole own cluster hole are actual inside [a-1,b+1] by incidence and value separation. A center label at the neighboring a-1,b+1 is actual. All other derived row labels used below are A_t(G) with t in [a-1,b+1], and G a valid middle shape changing only central coordinates in this cluster. We explicitly give mixed preimages for the ad hoc equal-connector labels in Section 4. Since this interval is interior in the p×q grid, each such A_t is row-only, not an inner/outer preimage.

To exclude any outside-cluster TREE hole at c, choose its endpoint with width c agreeing with G (the context outside this cluster is the central D's, and tree coordinate c changes only on that edge). Because value intervals are maximal consecutive, c≠t. Distinct-cut sharing requires strict difference at c, impossible. For the center's own cluster holes, the explicit row inequality or incomparability below rules out equality to every A_j(D). Thus the labels are actual under the stated no-outside-hole condition. Full p×q row occupancy is not being inferred across grid endpoints; the interior bound is intentional.

## 3. Uniform and outward blocks as genuine cluster-window selectors

Signs plus/minus at a cut v mean E^v_v>D_v or E^v_v<D_v. For a plus helper propose the substitute L_v=A_{v-1}(E^v) at missing center layer v; for a minus helper propose R_v=A_{v+1}(E^v). Both labels are actual. The following is the old local strip argument, with its repairs interpreted as cluster windows rather than forbidden full q-caps.

**Boundary of the cluster / one substituted layer.** If A_{v+1}(D) is occupied and v plus, the edge A_{v+1}(D)→L_v has either LOW in the intended slot I_{v+1}(D), or HIGH in I_v(E^v). In the latter case the two actual edges
A_{v+1}(E^v)→A_{v+1}(D)→L_v
have the consecutive helper ranges [D_v+2,E^v_v+1] (with the exact pure strip bounded above by E^v_v+1) and [E^v_v+1,W_D[v]], repairing the helper's missing cut. They replace exactly the two slots v+1,v. The following center edge L_v→A_{v-1}(D), if present, is a correct one-row I_v(D) edge. Dually for a minus helper, A_{v+1}(D)→R_v is already correct when present; if R_v→A_{v-1}(D) is not in the intended HIGH I_v(D), its LOW branch followed by A_{v-1}(D)→A_{v-1}(E^v) repairs the helper's two slots. The rank endpoints are [D_{v+1}+1,E^v_v+1], [E^v_v+1,D_v], within I_{v+1}(E^v),I_v(E^v). In either wrong-rank branch we obtain a real selector after padding entirely within the cluster; the two-slot endpoints are in [a-1,b+1]. Under the no-selector assumption all occupied/substituted adjacent edges have the required center rank.

**Adjacent equal signs at v,v+1.** Write s=D_v,t=D_{v+1}. If plus-plus, let increased helper widths s_L>s,t_H>t. Here t_H<=s. L_{v+1}⊃L_v differs by LOW row v+1 [t+1,t_H] (correct center slot) or HIGH row v [s_L+1,W_{D,v}]. The HIGH branch gives actual two-edge repair A_{v+1}(E^v)→L_{v+1}→L_v for low helper E^v, with first U in [t_H+1,s_L+1]. If minus-minus, let decreased widths s_L<s,t_H<t, with s_L>=t. R_{v+1}⊃R_v differs by required row v+1 [s_L+2,s+1] or wrong row v+2 [D_{v+2}+1,t_H+1]. The wrong branch gives helper E^{v+1} the two-edge repair R_{v+1}→R_v→A_v(E^{v+1}), second range [t_H+1,s_L+1]. These repairs occupy precisely the respective two actual canonical slots and are interior to the cluster window. Under no selector all equal-sign center substitute edges are correct.

**Outward plus at v, minus at v+1.** Let E be plus at v with increased s_e>s, F minus at v+1 with decreased t_f<t, R=A_{v+2}(F), L=A_{v-1}(E). Their strict difference has three strips:
LOW row v+2 [D_{v+2}+1,t_f+1], MIDDLE row v+1 [t+1,s+1], HIGH row v [s_e+1,W_{D,v}]. MIDDLE is correct for the simultaneous center path. Define G from E by also decreasing row v+1 to t_f (equivalently from F also increasing row v to s_e). It is a valid mixed shape incomparable to D, so none of its A_j can share D's holes. These row types are real by Section 2 at the interior cuts.

If LOW, the three-edge helper repair is

    R → L → A_{v-1}(G) → A_{v-1}(F),

with successive U ranges LOW, [t_f+1,t], [s+1,s_e]. They fit I_{v+2},I_{v+1},I_v of F. If HIGH, repair E by

    A_{v+2}(E) → A_{v+2}(G) → R → L,

with ranges [t_f+2,t+1], [s+2,s_e+1], HIGH, fitting the same three slots of E. The window endpoints v+2,v-1 lie in [a-1,b+1]. Thus under no selector the actual outward edge must be MIDDLE. No outer/inner preimage at a grid boundary is needed because all these cuts are interior.

**Inward minus at v, plus at v+1.** Let E's decreased width e<s, F's increased width f>t. Because no qualifying inward pair, e=t or f=s, so f>=e+1. Proposed lower substitute R_v=A_{v+1}(E) and upper L_{v+1}=A_v(F) differ only in row v+1 with widths e+1 and f, respectively. If f>e+1 their real edge has U∈[e+2,f]⊆I_{v+1}(D). Otherwise equal labels make the direct route short by one edge; handle in Section 4.

No qualifying pair also excludes any nonadjacent inversion of signs minus→plus; any remaining adjacent inversion is unique (two separated such pairs would give a nonadjacent one). All signs below that inversion are plus and above it minus. Thus if there is no equal inversion, every center slot is covered by the preceding no-selector deductions. The resulting actual cap window (strict inclusion at every retained/substituted edge) is already a selector for D. Only the unique equal inversion remains to consider.

## 4. Equal inversion: all additional slots and explicit mixed row preimages

Let E minus at v, F plus at v+1, D_v=s,D_{v+1}=t, E_v=e, F_{v+1}=f=e+1. Set P=A_{v+2}(D), Q=A_{v-1}(D), B_F=A_{v+2}(F), P_E=A_{v+2}(E), Q_F=A_{v-1}(F), Q_E=A_{v-1}(E). All helper-derived types are actual. The true edge P_E⊃Q_F has only LOW row v+2 [D_{v+2}+1,t+1] or HIGH row v [s+1,W_{D,v}]. The equal middle row cancels.

If HIGH and P occupied, select F with the three slots v+2,v+1,v:
B_F→P→P_E→Q_F,
ranges [t+2,f+1], [e+2,s+1], HIGH. If LOW and Q occupied, select E via
P_E→Q_F→Q→Q_E,
ranges LOW, [t+1,f], [e+1,s]. Both fit canonical intervals, and padding within cluster is actual. This also covers a cluster outer boundary P or Q at b+1 or a-1, since those row labels are actual.

**HIGH and upper hole P absent.** Then v+2 lies in [a,b], and its helper H is minus by the unique inversion property. Write r=D_{v+2}, h_0=H_{v+2}<r. Let M=A_{v+3}(H). Its edge M→P_E has LOW row v+3 [D_{v+3}+1,h_0+1] or HIGH row v+1 [f+1,s+1].

If LOW, let X be P_E with row v+2 lowered to h_0. Here is its explicit mixed preimage: take G=E with coordinate v+2=h_0. Then X=A_{v+1}(G). G is valid (h_0<=r<=t, other widths unchanged) and changes only cluster coordinates v,v+2. X is not any center hole because row v+1 width f lies strictly between D_{v+1}=t and W_{D,v+1}=s+1. Its cut v+1 is interior. Section 2 proves actual occupancy even with arbitrary branches outside the cluster.

Use the three actual edges M→P_E→X→A_v(H), ranges LOW, [h_0+1,t+1], [t+1,f], in H's slots v+3,v+2,v+1. Their window endpoints v+3,v lie in [a-1,b+1] (because v+2 is a cluster cut). Pad H's other actual canonical pieces inside the cluster. This selects H.

If HIGH, set T=A_{v+3}(F) with row v+3 lowered to h_0+1. Explicitly G=F with coordinate v+2=h_0, T=A_{v+3}(G), valid and changes only v+1,v+2. T's row v+2 width f+1 exceeds both central possible widths r and t+1; hence it is not a center hole. The cut v+3<=b+1<=q-1 ensures T is row-only. It is actual by Section 2, not an inferred W preimage. The four real edges
A_{v+3}(F)→T→M→P_E→Q_F
have ranges [h_0+2,r+1], [t+2,f+1], [f+1,s+1], [s+1,W_{D,v}], fitting F's slots v+3,v+2,v+1,v. The endpoints v+3,v-1 are inside the cluster window. Pad only F's actual cluster pieces. This selects F.

**LOW and lower hole Q absent.** Then v-1 is a cluster cut; its helper H is plus. Write a_0=D_{v-1}, u=H_{v-1}>a_0 and let L=A_{v-2}(H). Q_F→L has LOW row v+1 [t+1,f] or HIGH row v-1 [u+1,W_{D,v-1}].

If HIGH, set T=A_{v+1}(H) with row v+1 lowered to f. Explicitly G=H with coordinate v+1=f, T=A_v(G). Valid G changes only v-1,v+1. T's row v width u+1>W_{D,v}=a_0+1 excludes every central hole. The real path A_{v+1}(H)→T→Q_F→L has ranges [f+1,s+1], [s+1,u+1], HIGH, in H's slots v+1,v,v-1. Its endpoints v+1,v-2 lie inside [a-1,b+1]. Only actual row cut v used for T. This selects H.

If LOW, set T' from L by lowering row v from s to e. Explicitly G=H with coordinate v=e, T'=A_{v-2}(G). Valid G changes only v-1,v. T' row v-1 width u lies strictly between a_0 and W_{D,v-1}; excludes every central hole. Its cut v-2>=a-1>=1 is interior, so T' is a real row type, not an inferred inner point. The four real edges P_E→Q_F→L→T'→A_{v-2}(E) have ranges [D_{v+2}+1,t+1], [t+1,f], [e+1,s], [a_0+1,u]. They fit E's slots v+2,v+1,v,v-1 in order. Window endpoints v+2,v-2 lie inside the cluster. This selects E.

Thus each possible actual HIGH/LOW edge returns a real partial cap repair of some cluster vertex. There is no need for the old grid-end preimage forcing: a>=2, b<=q-2 guarantees every explicitly required A_{v+3} or A_{v-2} row type lies between cuts 1 and q-1. Every local path is strict actual inclusion in the stated rank strip order, and padding through occupied cluster slots is valid. This contradicts the no-selector assumption and completes the interior star selector theorem.

## 5. Combine path and star clusters by the incidence sink

If one safe resource gap exists, Section 1 already gives the SDR for the entire tree. Otherwise under our hypothesis each cluster has no qualifying gap and its real selector: for path clusters use the previously proved arbitrary-mixed increasing-cut block selector, for star clusters use Sections 2–4 above. A selector is always padded to the same full cluster cap window A_{b+1}→A_{a-1} of its selected actual double.

Replace each connected cluster-edge subtree by a cluster node adjacent to its |E_C|+1 distinct double vertices. The resulting bipartite graph is connected, with d+c vertices and sum_C(|E_C|+1)=d+c-1 edges, since T is a tree. Hence it is a tree. For each cluster draw arcs from its nonselected double vertices to its selected vertex. This finite digraph is acyclic: a simple directed cycle would use a cluster at most once (all its arcs end at its same chosen vertex), and inserting its distinct cluster nodes would yield an alternating cycle in the bipartite tree. Thus there is a sink double D*. All clusters incident to D* select it.

Their true cap windows are value-separated by at least one inactive cut. Order them from higher to lower cut interval, filling the gaps with D*'s actual canonical chain. If the upper interval begins at c and the lower ends at b with c>=b+2, the upper cap ends at A_{c-1}(D*) and lower cap begins at A_{b+1}(D*); all intermediate labels are actual because the sink's own holes are already inside the selected windows. Their boundary U thresholds D*_{c-1}+1 and D*_{b+1}+1 fit those canonical edges, or the shared endpoint if c=b+2. Actual canonical prefix/suffix outside all incident windows also fit. Every repaired window fills its original slots, giving exactly q real edges W(D*)→D*, all cap, with the actual p-cup supplied by columns. Contradiction.

This combines the star and path cluster types without presuming any full helper cap across its outside tree branches. It does not assert a selector for an arbitrary cluster with multiple star centers overlapping each other along consecutive cut values; that remains a new problem.

## Exact controls

The verifier generates deterministic sample same-cut trees by attaching either monotone-cut paths or interior stars at arbitrary previous doubles (including a leaf attachment of a new star), all cut intervals globally separated. It verifies actual ideal incidence, safe gap hybrid formulas and explicit rooted hole+middle matching, excludes unsafe-only cases, and for no-gap stars checks all applicable outward/equal ad hoc mixed preimage identities and non-hole labels. A separate layered finite type search checks the existence of a rank-strip-compatible nested cap window among actual candidate labels with marked holes avoided (only a symbolic possible branch, not a physical rank assignment). For path clusters it uses the previous exact block cap construction. It chooses actual-type candidate windows and verifies the incidence sink's joined exact rank-strip path; this is corroboration, not the proof of the selector.

Independent physical full Pascal controls compute all true orientation/rank pairs; the star selector is checked by a separate layered search using actual rank cells and actual x-order, avoiding every marked hole and respecting each canonical U slot. It verifies the chosen real partial cap by true determinants. Path cluster repairs use their actual connectors. Their actual selected windows combine at an actual sink double, giving an exact q-cap and p-cup. Complete full Pascal banks intentionally contain the forbidden convex p+q; the physical controls do not assume removing their marked hole labels preserves ranks. The accompanying previous interior star repair proof covers the analytic branch inequalities, and this packet explicitly rechecks their new local-window ranges and ad hoc label expressions.

Run `node verify.js`, compare deterministic stdout with results.json.
