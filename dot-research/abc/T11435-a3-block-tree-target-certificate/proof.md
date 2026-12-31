# A3 block-sublevel connectivity and bounded target witnesses after source deletion

This builds on the cycle nested-coverage theorem but concerns ordinary strict navigation for arbitrary graph cycle rank. No new global length approximation is implied. Its relevance is the separation of target constraints from topological complexity in a feasible graph.

## 1. Connected metric sublevels on every true bridge block

Let G be a connected strictly navigating finite Euclidean station graph. Delete all bridges; C denotes one remaining connected block with at least two vertices (no bridges internally, all its degrees at least2 for a simple graph). For any genuine target station t, its distance function on C has a unique possible weak local minimum with respect to internal G[C] adjacency.

Indeed, if t in C let g=t. Otherwise contract the original bridge blocks to the bridge tree, take the unique outward bridge from C toward t, and let g be its inward endpoint. The strict bridge-cut theorem proved earlier implies g uniquely closest to t among C. At each other v in C none of its bridges can improve to t: v lies on t's side of the corresponding cut, and the bridge gate on this side is strictly closer to t than its outward endpoint. Since G is globally navigating, v must have an improving internal neighbor. If t in C the same argument excludes every outward bridge; only t itself has no improving neighbor. 

For any real threshold h, the strict sublevel S_t(h)={v in C: |v-t|<h}, if nonempty, induces a connected G[C] subgraph. Otherwise each connected component of S_t has a minimum-distance vertex, which has no strictly improving adjacent vertex in C (outside neighbors have distance >=h; inside neighbors have at least the minimum). At most one such vertex can be g. This proves connectivity, including distance ties. The same reasoning is metric, not intrinsically planar; Euclidean geometry was needed earlier for separate bridge-cut embedding theorems, not for this elementary distance-gate implication.

## 2. Finite common-coverage target witness via a rooted tree

Fix internal edge e=su with its direction s->u. Let T be all actual targets where u improves s, and define S_t=S_t(|s-t|) on C. Each contains u and excludes s, so by the preceding connectivity each lies in one fixed component H of G[C] minus s, namely the one containing u.

Suppose H is a tree. Root it at u. Every connected S_t containing u is ancestor-closed: intersection with every root-to-leaf path in H is an initial prefix (at least u). For every leaf path choose a genuine target t attaining the shortest such prefix among T. The union of these chosen targets, T0 subset T, satisfies exactly

intersection_{t in T0} S_t = intersection_{t in T} S_t.

Proof pointwise: any w in H lies on some root-to-leaf path; if a genuine t excludes w, then the chosen target for that path also excludes it since its prefix is no longer. Thus the two intersections agree on H; all S_t vanish outside H already. This proves that whether any candidate station inside C improves ALL targets originally covered by s->u can be determined using at most the number of rooted leaves of H genuine target checks, even though there may be arbitrarily many actual target stations across many bridge subtrees.

The number of these leaves is <=deg_C(s)-1<=2 beta_C-1, where beta_C=|E(C)|-|V(C)|+1. Indeed H has at least two vertices because u has degree>=2 in C, and so root u is not a rooted leaf. Every nonroot tree leaf has degree1 in H, but original minimum degree2 forces adjacency to s, and these are distinct neighbors of s other than u. Finally sum_{v in C}(deg_C(v)-2)=2 beta_C-2, with all terms nonnegative, gives deg_C(s)<=2 beta_C. For a pure cycle beta_C=1 there is one root-to-leaf path, recovering the previous exact single hardest target law.

Scope: this certificate determines the intersection of improving vertex sets restricted to C, not the entire original optimum, and not all possible arbitrary-point helpers in the plane. H being a tree is essential to the simple prefix proof; no such linear target bound is established here for components H containing cycles.

## 3. Actual three-target necessity, sharp for three leaves

The bound by leaf count can be sharp even for real planar stocks; two targets do not universally suffice. Use integer precursor (all coordinates scaled from a rational picture):

s=0=(0,0), u=1=(20,0), a=2=(4,10), b=3=(4,-10), c=4=(200,0), p=5=(22,0), q=6=(102,-36), r=7=(130,48).

Let G contain all seven edges from s to the other sites, plus the H tree edges
u-a, u-b, u-p, p-q, q-r, r-c.
Each edge belongs to a triangle with s and an H adjacency, thus there are no bridges. Its cycle rank is 13-8+1=6. It is strictly navigating: all source rows at s or targeting s are direct; from a,b every remaining external-to-this-two-leaf pair target either s or u is strictly closer, as checked from the coordinates; between u,p,q,r,c along their ordered path every target on that path has monotonically decreasing distance when walking toward it; from any path vertex to a or b the direct s step improves unless source u (whose direct edge suffices). These statements are finite actual squared-distance inequalities, independently reproduced by the standalone checker. The H tree rooted at u has exactly leaves a,b,c.

For direction s->u, genuine targets T={u,c,p,q,r}. Among designated leaves a,b,c the excluded ones under each target are respectively:
t=u: excludes c only;
t=c: excludes none;
t=p: excludes c only;
t=q: excludes a only;
t=r: excludes b only.

This follows directly from comparing |v-t|² to |s-t|²; equivalently 2 t dot v > |v|² is improving when s=0. Every leaf is excluded from the full common intersection, while each target excludes at most one of these leaves, so every exact witness target set has >=3 members. The theorem's bound is exactly3 here, achieved by {u,q,r}.

The precursor has incidental collinearity (s,u,c,p) but all strict navigation rows (one strict witness per row) and all target membership/exclusion comparisons of the designated leaves, and membership in T, have strict margins. Thus a sufficiently small generic rational perturbation preserving these finitely many comparisons yields an actual no-three-collinear, all-pair-distance-distinct stock with the same graph and sharp certificate. The code constructs and checks five explicit such stocks. For example multiply coordinates by1000 and use exactly
[(3,-1),(20001,3),(4004,10005),(3995,-9998),(200000,-4),(22005,-4),(102001,-35995),(129999,48005)].
This is a real geometry counterexample to a potential planar two-target rule.

## 4. Native exact controls

check.js samples 500 additional integer GP stocks, five navigating graphs per stock by row-cover deletion and optional extra edges, plus five actual GP/all-distance-distinct three-witness stocks as above. It checks unique inward gate and every block's strict sublevel connectivity via BFS, tests every directed internal edge for tree-component applicability, checks ancestor-prefix structure on every root leaf path and computes the certificate. It independently compares intersection equality for every possible actual station in C and exhaustively enumerates candidate target subsets to find the exact minimum certificate size.

Observed 2505 graphs,2473 nontrivial bridge-free blocks,2607 original bridges,150283 gate/progress rows,171503 connected strict sublevel sets;50900 internal directions of which7259 satisfy tree component hypothesis; max local cycle rank12, max observed root leaf count4;22359 directed improving target rows,109592 root path checks,40647 equality tests and19072 exhaustive target subset comparisons. Minimum actual certificate histogram: 6845 size1,404 size2,10 size3. In particular the five explicit counterexample stocks have actual minimum3 for s->u. The leaf-number upper was achieved on 5605 directions, often leaf-count1. We do not claim maximum min3 universally; the exact general bound here is rooted leaf count. No new empirical result is treated as proof.
