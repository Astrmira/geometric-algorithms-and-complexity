# C5: one global 68-pair equality shape excluded by the new common-five rule

**Proposition (new).** No sixteen-point no-safe-five stock can have exactly 68 true exact ball pairs and a missing-pair graph \(H\) with exactly eight vertices of degree six forming an **independent set**, and the remaining eight vertices all having degree seven. This targets one specific low-degree incidence shape at the established 68-pair lower bound, not all boundary profiles. It uses the new global geometric result that a common \(H\)-neighborhood of five labels must induce exactly one \(H\)-edge, plus the old completion capacity. The proof is fully analytic; a separate complete eight-column enumeration using two independent generators corroborates it.

## 1. Eight omitted pairs on eight columns

Let \(L\) be the eight independent degree-six vertices, and let \(R\) be the eight degree-seven columns. Each low vertex sees precisely six of the eight columns in missing-pair graph \(H\). It omits exactly two columns. Two distinct low vertices cannot omit the same pair, since then they have six common \(H\)-neighbors, contradicting the main pair-local bound five. Thus the eight omitted pairs are distinct edges of a simple graph \(D\) on the columns \(R\). Denote by \(J=H[R]\) the induced column graph.

Write \(d_v=\deg_D(v)\). Column \(v\) sees \(8-d_v\) low vertices, so \(\deg_J(v)=7-(8-d_v)=d_v-1\). Hence \(d_v\ge1\), \(|E(D)|=8\), \(\sum d_v=16\), \(|E(J)|=4\). A leaf of \(D\) is necessarily isolated in \(J\).

**Wedge equation.** Let \(va,vb\) be two different edges of \(D\) meeting at \(v\). Their two low rows have five common \(H\)-neighbors, namely the other five columns. By the new theorem their induced \(H\)-graph has exactly one edge. Since \(J\) has four total edges, exactly three are incident to \(R_0=\{v,a,b\}\), so \(\sum_{i\in R_0}\deg_J(i)=3+e_J(R_0)\). Therefore
\[
d_v+d_a+d_b=6+e_J(\{v,a,b\}).
\]
For a fixed center \(v\) put \(p_i=d_i-\mathbf 1_{vi\in J}\) on each \(D\)-neighbor \(i\). Then
\[
\mathbf1_{ab\in J}=d_v-6+p_a+p_b\quad(a,b\in N_D(v), a\ne b).
\]
All \(p_i\ge1\): if \(d_i=1\), it is J-isolated; otherwise subtracting a binary indicator leaves at least one.

**Column-edge capacity.** Consider any \(pq\in J\), i.e. a missing pair between columns. Let \(s\) be the number of common low \(H\)-neighbors of \(p,q\), equivalently the number of \(D\)-edges avoiding both columns. Thus
\[
s=8-d_p-d_q+\mathbf1_{pq\in D}.
\]
Among the six other columns, any seeing at least two of those \(s\) low labels must complete \(pq\) to a true triple (it has two common \(H\)-neighbors with that pair). Missing pair completion capacity is at most three. Thus at least three other columns see at most one such low, and each omits at least \(s-1\) of them. Every such low omits exactly two columns, both distinct from \(p,q\), so the total omissions are exactly \(2s\). It follows \(3(s-1)\le2s\), i.e. \(s\le3\). At equality \(s=3\), exactly three columns each omit two and the rest omit none. The three avoiding \(D\)-edges consequently form a triangle (and the residual other columns are isolated). In particular
\[
d_p+d_q-\mathbf1_{pq\in D}\ge5\quad(pq\in J),
\]
and no J-edge can join two degree-two \(D\)-vertices.

These facts use only true geometric trace necessities: the new common-five exactly-one rule, the established two-common-neighbor forced triple lemma, and missing-pair completion capacity.

## 2. Eliminate degree at least four in D

By the wedge equation, for a vertex with \(d_v\ge6\), \(p_a+p_b\ge2\) forces a J-edge value at least two, impossible. If \(d_v=5\), every pair sum must equal two (the allowed J-edge values zero or one give sums one or two). Thus all five neighboring \(p_i=1\) and every pair of them is a J-edge. But \(p_i=1\) means either D-degree one, with no J-neighbor at all, or D-degree two with its only J-neighbor already \(v\). Either contradicts edges within the neighbor set. Hence \(d_v\le4\).

Suppose \(d_v=4\). Pairwise sums of the four \(p_i\)'s are two or three. At most one \(p_i\) is two, all others one. If there is a \(p_i=2\), the wedge equation requires its J-edges to all other three neighbors, whose \(p=1\) leaves no available J-edge among neighbors for the reason just used. Thus all four \(p_i=1\): the D-neighbors of \(v\) are leaves or degree-two vertices already linked to \(v\) in \(J\). In particular no other D-high (degree at least three) is a D-neighbor of \(v\).

Not all four neighbors can be leaves: after deleting \(v\) the four leaves become isolated, leaving three vertices to support the remaining four D-edges, impossible in a simple graph. Choose a degree-two D-neighbor \(u\). It is joined to \(v\) in \(J\), hence this J-edge has \(s=8-4-2+1=3\). Deleting \(v,u\) leaves a D-triangle as established above. The graph \(D-v\) therefore consists of a triangle and one additional edge incident to \(u\), which has residual degree one. It has at most one degree-three vertex and no higher degree vertex. No other original high vertex was adjacent to \(v\), so there is at most one other original high, and if present it has degree three.

* If \(v\) is the only high vertex, degree sum forces two leaves and five degree-two vertices. Each degree-two vertex must have one J-neighbor, not a leaf or another degree-two vertex, hence \(v\). This would give \(v\) at least five J-neighbors rather than its degree three.
* Otherwise let \(q\) be the only other high, degree three. There are three leaves and three degree-two vertices. As \(q\) is not D-adjacent to \(v\), it must retain degree three in \(D-v\). Its degree three can only occur as the triangle vertex incident to the one extra edge \(qu\). The two other vertices of the triangle must be the two other degree-two vertices (neither leaves nor \(u\) can be on it). Thus \(q\) is D-adjacent to all three degree-two columns. A J-edge from \(q\) to any of them would have \(d_q+d_i-1=4<5\), forbidden by capacity. Its only possible J-neighbor is then \(v\), but it must have J-degree two. Contradiction.

Thus D has degrees only one, two or three.

## 3. Eliminate degree-three configurations

Let \(r\) be the number of degree-three vertices. Since \(D\) has average degree two and minimum degree one, it also has \(r\) leaves and \(8-2r\) degree-two vertices. Each degree-two column must have a J-neighbor of degree three, since leaves have no J-degree and a degree-two pair cannot be a J-edge. The high vertices have total J-degree \(2r\), so \(8-2r\le2r\). Hence \(r\in\{2,3,4\}\) (if \(r=0\), J has four edges all joining degree-two columns, immediately forbidden).

At a degree-three center \(v\), the wedge equation asks pair sums of the three \(p_i\)'s to be three or four. With positive integers, the possibilities are exactly \((1,2,2)\) or \((2,2,2)\). The latter gives a J-triangle on those three neighbors. A \(p_i=2\) neighbor is either degree two not linked to \(v\) in J (so total J-degree one, insufficient for the triangle), or degree three already linked to \(v\) in J (so at most one other J-edge, likewise insufficient). Thus the pattern is always \((1,2,2)\), and the two \(p=2\) neighbors are J-adjacent to one another.

Next, two degree-three vertices \(v,w\) cannot be D-adjacent. If they were, the \(p=2\) requirement at each center forces \(vw\in J\). The remaining \(p=2\) neighbor \(t\) of \(v\) is J-adjacent to \(w\); symmetrically the remaining \(p=2\) neighbor \(s\) of \(w\) is J-adjacent to \(v\).
* Neither of \(t,s\) can be degree three, since then its p=2 requires its J-edge to the corresponding center too, resulting in a triangle of high vertices in J. For \(r=2\) there cannot be such a third high; for \(r=3\) the high triangle uses all high J-degrees while two degree-two columns need high J-neighbors; for \(r=4\) there are no degree-two columns and J on four highs is a simple 2-regular graph, necessarily a four-cycle without triangles.
* Thus \(t,s\) are degree two and distinct (each has total J-degree one). High vertices \(v,w\) now use both their J-edges, one to one another and one to \(s,t\) respectively. If \(r=2\), the other two degree-two columns have no high J-neighbor. If \(r=3\), the third high has no available J-neighbor: \(v,w\) and the two degree-two columns have used all J-edges. If \(r=4\), degree-two columns do not exist. In every case impossible.

Thus D-edges never join two degree-three columns. For \(r=3\), their total D-degree nine exceeds all nonhigh D-degree available \(3+2\cdot2=7\); for \(r=4\), twelve exceeds the four leaf degrees. For \(r=2\), take a degree-three center; both \(p=2\) neighbors must be degree-two columns (no D-high neighbors, and leaves have p=1), and must have a J-edge to each other by the wedge equation, forbidden by capacity. All cases contradict the necessary geometry.

This completes the analytic exclusion of the stated independent-low-eight shape. No claim is made for nonindependent low rows, different degree profiles, or all 68-pair equality cases.

## 4. A slightly broader immediate corollary

Any 68-exact-pair, no-safe-five stock whose missing-pair graph has minimum degree at least six must have an edge between two degree-six vertices. Indeed its degree sum is 104, so the number of degree-six vertices is at least eight (otherwise every other vertex has degree at least seven, giving a larger total). If these low vertices were independent and there were at least nine of them, then their six-neighbor sets live on at most seven high vertices. Those sets must all be distinct, since identical sets have six common missing-pair neighbors, but on seven labels there are only seven six-subsets (and fewer on six or fewer labels). Thus exactly eight lows remain, and degree sum forces the other eight degrees to be seven. This is the excluded shape.

## 5. Independent complete eight-column enumeration

For additional assurance, enumerate every nondecreasing degree list \(d\) on eight columns with sum16 and minimum1 (20 lists). For each generate every simple labeled \(D\) graph with degrees \(d\), and each \(J\) graph with degrees \(d-1\), by exact recursive row assignment. This enumerates a superset of isomorphism classes since equal-degree label permutations are not quotiented. Independently enumerate all \(\binom{28}{8}=3,108,105\) unordered eight-edge subsets for \(D\), and all \(\binom{28}{4}=20,475\) four-edge subsets for \(J\), keep nondecreasing degree orders and join by degree list. The two implementations agree exactly on every nonempty list's D count, J count, wedge pass count and capacity pass count. Nine degree lists have nonempty D and J families, comprising 8,682 D graphs and 193 J graphs in total per-list. Every wedge-equality survivor belongs to the degree list \((2,2,2,2,2,2,2,2)\), exactly 25,200 labeled D/J combinations. All violate the edge capacity \(s\le3\) on a J-edge, so zero survive. The finite audit is supplemental; the above proof establishes the proposition independently.
