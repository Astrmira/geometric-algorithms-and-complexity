# Fixed-rim bipartite price cap: stronger outer-face debt, coefficient 1/2 instead of 3/4

## Result and prior dependency
The published T3100 archive, "Quadratic paid-pair compression preserving the prescribed two-color disk rim" (dot-research/abc/2026-12-30-T3100-b5-fixed-rim-quadratic-compression/proof.md), proves actual fixed circular bipartite demand realizations need at most (3/4)n min(a,b)+(5/4)n paid pairs, after ordinary directed planar reductions and local signed ring splitting. Here the exact same reduction, not a new abstract assumption or a free relocation, yields the sharper bound
                         t <= (1/2)n min(a,b) + n.
For balanced old color sides the leading cap is n²/4 instead of 3n²/8. More precisely for a nontrivial connected reduced component with l old vertices, m=min(a_local,b_local), l>=3:
                         t_component <= (l-2)m/2 + (l-1).
The l=2 case costs one pair, isolated roots zero. No claim is made that the new constant is optimal (the known 4k-root k² grid lower remains n²/16), or that the result applies to nonbipartite demands.

## 1. Recall precisely the T3100 certified reduced network
For a feasible bipartite old graph with prescribed disk rim (including arbitrary old multiplicities/isolates), T3100 constructs a true ordinary directed plane graph of exact terminal reachability, contracts SCCs, deletes redundant transitively implied edges, and contracts eligible degree-one/equal-P/equal-Q arcs relative to the marked rim, until each nonterminal v has indegree,outdegree>=2, and every hidden-hidden arc u->v has strictly growing predecessor-source set P(u)⊊P(v) and strictly shrinking successor-sink set Q(u)⊋Q(v). Hidden vertices are all productive. The final simple ordinary graph is a DAG with triangle-free underlying graph; old A sources and B sinks retain their boundary positions and purity. No direct old-old physical wire has been introduced in the signed output: any temporary direct old arc is ultimately realized by one paid pair on its existing plane arc, and every ordinary hidden vertex v is locally split into its r_v alternating incoming/outgoing block paid-pair ring, preserving actual plane rotation and reachability.

For a connected final component with l old vertices, h hidden, E edges, D temporary direct old arcs, let d0 be exterior facial walk length (edge-side occurrences), s0 its same-sign corner count. All old vertices occur on this outer walk. Let N_P be the number of directed paths in the T3100 arc partition (pair incoming/outgoing arcs injectively as far as possible at hidden vertices; no old transit). T3100's identity/inequalities are
                  2N_P <= 2E-4h <= 4l-4-d0,
                  sum_hidden(r_v-1) <= (2l-2-s0)/2 <= (l-2)/2,
                  t_component = h + sum_hidden(r_v-1) + D.
Every hidden is visited by >=2 paths in the partition, every direct old arc is its own singleton path, and successive hidden vertices in a path have strictly growing P and shrinking Q. These are all existing T3100 statements, including the correct old-relative planar surgeries. We only strengthen their quantitative ingredients.

## 2. New outer walk lower bound
Let D_o be the number of outer-face edge-side occurrences of direct old-old arcs (each occurrence of a bridge counted separately). Select one occurrence on the exterior facial walk for each of its l distinct old vertices. List these l chosen positions in their walk cyclic order. There are l consecutive gaps between chosen positions; every gap has length at least 1, and a gap of length exactly 1 traverses an actual direct old-old arc side. Thus there are at most D_o such short gaps. Every other gap contributes at least 2, so
                            d0 >= 2l-D_o.                   (1)
This does not assume the exterior walk is simple, that old vertices occur just once, or that there are no bridges. The chosen positions are distinct because their labels are distinct. Each one-edge gap is a different walk step and is counted at most once. Hidden vertices and additional unselected old occurrences only increase gap length.

Let B denote the number of direct old-old arcs which are bridges of the full ordinary reduced connected component. A nonbridge edge of a connected plane graph has two different facial incidences, hence appears at most once on the exterior face; a bridge may appear twice. Therefore
                            D_o <= D+B.                     (2)
All direct bridges form a forest on old vertices; in particular B<=l-1. Let B' be the number of bridges of the old-only graph K consisting of all old vertices and all D direct arcs regarded undirected. Since removing more edges cannot make a full-graph bridge nonbridge, B<=B'. K is a genuine bipartite outerplanar graph on l vertices (its inherited old-old arcs do not cross, all its vertices on the disk rim). No assumption that K is connected or bridgeless is made.

## 3. New path-length endpoint saving
In the final reduced ordinary graph every hidden vertex has |P(v)|>=2 and |Q(v)|>=2. Indeed if P(v)={a}, every incoming hidden predecessor would have nonempty predecessor set contained in {a}, hence equal P, impossible for a surviving hidden-hidden arc. All incoming predecessors would be old sources whose trivial predecessor singleton is {a}, so by simplicity there is only one possible incoming arc. This contradicts indegree>=2. The dual argument proves the Q assertion. (In particular when m=1 no hidden vertex remains.)

Thus along a directed path of the T3100 arc partition, its consecutive hidden vertices have P growing strictly from cardinality >=2 to at most a_local, and Q decreasing strictly from at most b_local to >=2. The path visits at most m-1 hidden vertices, improving T3100's m. With every hidden visited at least twice and all D direct-arcs singleton paths, this gives
                            2h <= (N_P-D)(m-1).             (3)
Using §1's degree/face inequality and new (1),
       N_P - D <= l-2 + D_o/2 - D.
Hence
       t_component <= (l-2 + D_o/2-D)(m-1)/2 + (l-2)/2 + D
                    = (l-2)m/2 + (m-1)D_o/4 + (3-m)D/2
                    <= (l-2)m/2 + B + (D-B)(5-m)/4,        (4)
using (2) and m>=1. The algebra also covers m=1 but the simple direct-only case could be handled separately.

## 4. Controlling the weighted direct-arc term for every m
Write c=(5-m)/4. If m>=5, c<=0, so B+(D-B)c<=B<=l-1. For m=1, K has only one old terminal on its smaller side; it is a star plus isolates, so D<=l-1, and c=1 gives the same bound.

For m=3,4, 0<=c<=1/2. Since c<=1 and B<=B', replacing B by B' increases the weighted expression, so
             B+(D-B)c <= B'+c(D-B').
Delete all bridges of K. Its connected components now comprise isolated vertices and bridgeless nontrivial bipartite outerplanar graphs. Each nontrivial such component on u vertices has u>=4, at most (3u-4)/2 edges by elementary outerplanar Euler (all bounded facial walks >=4, outer >=u), in particular at most (3/2)(u-1). With c<=1/2 this component's weighted edge count is at most u-1. The bridge forest connects these components without cycles; if K has d connected components, B'+sum_j(u_j-1)=l-d<=l-1, counting isolated components with u_j=1. Hence weighted expression <=l-1.

For m=2, c=3/4. In a bipartite outerplanar graph with at most two vertices on one side, at most two other-side vertices can be adjacent to both: three common neighbors would give K_(2,3) with three internally disjoint two-edge paths between two rim roots; the middle path's internal vertex must lie away from the boundary, a Jordan contradiction (or the elementary forbidden outerplanar K_(2,3) minor). Every cycle in K uses both small-side vertices and precisely two common neighbors, so there can be at most one cycle, a 4-cycle. After deleting bridges, either all components are isolated, or exactly one is a C4. In the latter case its c-weighted cost is 3, exactly u-1; in the former zero. The same bridge-forest sum proves B'+c(D-B')<=l-1. This covers every m, without charging a paid pair to a fictitious direct old-old physical edge.

Insert this bound into (4) to get
                         t_component <= (l-2)m/2 + l-1.
For l=2 T3100 already gives t=1, which agrees (m=1); isolated old labels cost0. Summing over genuine components, sum l_i<=n and m_i<=min(a,b), hence global t<=n min(a,b)/2+n. The original local signed ring conversion from T3100 is unchanged, so the improved numerical cap applies to actual physically planar signed networks on the prescribed marked rim, not an abstract graph sparsifier.

## 5. Nature of improvement and controls
This is a genuine tightening of the prior T3100 fixed-rim cap, by two elementary but independent sharpenings: each pair of selected exterior old occurrences spends two outer edge sides unless a real direct old arc saves one; and a surviving reduced hidden vertex cannot have only one reachable source or one reachable sink. The original T3100 Euler, contraction and ring proofs are credited and used unchanged. A native replay of the original independently audited T3100 plane stocks with the additional bridge, outer-walk, per-hidden cardinality and path-length assertions is supplied separately; it tests the actual underlying ordinary rotations and final signed price. The proof is all-size and does not depend on this finite control. The existing free-placement and arbitrary-H bounds on main are not replaced.
