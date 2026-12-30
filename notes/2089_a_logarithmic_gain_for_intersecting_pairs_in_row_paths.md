# 2089　逐行任意连路，即使拆成短段也需要额外一个对数的相交边对

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [相交图](2088_intersecting_strings_for_flags_with_fragmented_rows.md#main) · [短精度](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) · [早段上界](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [English proof](#english)

<a id="main"></a>

在 [2088](2088_intersecting_strings_for_flags_with_fragmented_rows.md#main) 的母表及子表中，假设两侧最大度至多 $m^{1+o(1)}$。取相同的 $N,A,T,L,r$。把每行的所选点任意分成若干非空序列，共 $D$ 段。将 $N$ 个标号重新放到平面上不同位置，逐段连接连续项。每条边可用任意连续曲线，只要求不经过端点之外的标号。令 $Y$ 为没有共同端点、但图像相交的无序边对数。每对只计一次。

**定理。** 存在绝对常数 $c,c'>0$，使得
$$
                D\le c rT\quad\Longrightarrow\quad
                \boxed{Y\ge c'\,\frac{A^3} {N^2}\ln m .}           \tag{1}
$$
换边重排、改变标号的位置、对不同段采用不同的画法，结论均相同。每行可以任意排列。

**证明。** 每段的每条边在参数中点一分为二，把两半分别给对应端点的旗。每旗所得两半边或一半边组成一条连续曲线，单项段只取点。每点的旗曲线共用该点，同段相邻的旗曲线相遇，故 [2088 式 (2)](2088_intersecting_strings_for_flags_with_fragmented_rows.md#main) 中可取 $b=2$。设 $d_p$ 为标号 $p$ 的旗数，画出的边在它处的度至多 $2d_p$。旗曲线的相交对数至多
$$
                    4Y+O\left(A+\sum_p d_p^2\right).
$$
同一条边只给两个端旗，不同边对至多给四对端旗。涉及单项段的相遇只能发生在它的标号处。这些事实已包括图像重叠和边的自交。误差项至多 $m^{5+o(1)}=o(T^2)$。取 $c$ 小即得 (1)。$\square$

<a id="length"></a>

## 1　段数可以大到什么程度

可直接取 2088 式 (1) 的最大 $r$。因此只须
$$
                  D\le c\min\left(\frac A{L^{K+2}},
                                   \frac{L A^3}{N^2 Q L^2}\right). \tag{2}
$$
两项都是 $m^{4+o(1)}$。例如任取固定 $\delta>0$，$D\le m^{4-\delta}$ 即够。若母表三项规模与 $m^3,m^3,m^4$ 只相差固定对数幂，所选的 $A,N$ 也有同样条件，则 (2) 包含 $D\le A/L^{C_0}$，其中 $C_0$ 可依赖这些固定幂。故只需**平均段长**为足够大的对数幂。若每面旗单设一段，没有边也没有相交对。

在理想的平衡规模 $N\asymp J\asymp m^3/z,\ A\asymp m^4/z^2$ 下，(1) 给出
$$
                      Y\gtrsim J^2\,L/z^2 .
$$
若 $z\asymp\sqrt L$，则每种画法都需要 $\Omega(J^2)$ 对独立边相遇。只有在额外控制每对行至多贡献常数对边时，才能据此断言有 $\Omega(J^2)$ 对不同的行相遇。该式本身仍容许 $z\asymp\sqrt L$。

<a id="trees"></a>

## 2　可以改用树

在每个序列的点集上改画一棵连通树，允许各树私有的额外顶点，所有端点以外的顶点均须避开边的内部。不同标号的位置互异。设 $g_v$ 为所有树在顶点 $v$ 处的合计度数，私有点也计。则 (1) 仍在以下条件下成立，
$$
                         \sum_v g_v^2=o(T^2).
$$
事实上沿每棵树往返遍历，在先后首次到达的所选标号之间保留对应子路，首尾之外的部分可以丢弃。每条树边只经过两次，故每条原边最多参与四条按子路中点分配的旗曲线。相交的原边对只给有界数目对旗。共用端点、同边和单项段的费用为 $O(\sum_v g_v^2+\sum_p d_p^2)$，由此再用 2088。这里直接对分配后的曲线用相交图，故子路途中经过其他标号也无妨。

特别地，各树在原标号上的度若有固定上界，总计 $\sum_p g_p^2\ll\sum_p d_p^2$。去掉无用的私有叶和压缩二度私有点后，一棵含 $l$ 个所选标号的树有 $O(l)$ 条边，私有点的度平方和为 $O(l^2)$。若一开始就只用这种约化树，私有点总费用为 $m^{5+o(1)}$ 以内。

---

<a id="english"></a>

# A logarithmic gain for crossing pairs in arbitrary row paths, even after fragmentation

In the parent and subtable of [2088](2088_intersecting_strings_for_flags_with_fragmented_rows.md#english) suppose both maximum degrees are at most $m^{1+o(1)}$. Keep its $N,A,T,L,r$. Split the selected points on each row into arbitrary nonempty sequences, $D$ sequences in total. Place the $N$ labels at any distinct planar sites and join consecutive entries of each sequence by continuous edges avoiding other sites. Let $Y$ count unordered pairs of edges with disjoint endpoints and intersecting images, just once per pair.

**Theorem.** For absolute $c,c'>0$,
$$
                D\le crT\quad\Longrightarrow\quad
                Y\ge c'(\ln m) A^3/N^2.                            \tag{1}
$$
The order, placement, and drawings can be chosen anew.

**Proof.** Cut each edge at its parameter midpoint, assigning its halves to the endpoint flags. The one or two halves at a flag form a continuous string. Use the site alone for a singleton. Strings at one point meet, and consecutive strings on a path meet, so we may use $b=2$ in [2088](2088_intersecting_strings_for_flags_with_fragmented_rows.md#english). If $d_p$ is the flag count at $p$, the edge degree there is at most $2d_p$. The string intersection count is at most
$$
                   4Y+O\left(A+\sum_p d_p^2\right).
$$
An edge is used by two flags, distinct edges give at most four pairs of flags, and singletons can meet only at their sites. This also handles overlaps and self-intersections. The error is at most $m^{5+o(1)}=o(T^2)$. Choose $c$ small. $\square$

## 1. How many pieces are allowed

Using the largest $r$ in (1) of 2088, it suffices that
$$
            D\le c\min\left(\frac A{L^{K+2}},\frac{L A^3}{N^2 Q L^2}\right).
$$
Both entries are $m^{4+o(1)}$, so $D\le m^{4-\delta}$ suffices for any fixed $\delta>0$. If the parent sizes and the selected $N,A$ are within fixed logarithmic powers of their nominal scales, $D\le A/L^{C_0}$ suffices for a sufficiently large fixed $C_0$. Only the average sequence length matters. With one sequence per flag no edges remain.

At the balanced scales $N\asymp J\asymp m^3/z,\ A\asymp m^4/z^2$ this gives $Y\gtrsim J^2L/z^2$. Thus at $z\asymp\sqrt L$ every drawing needs $\Omega(J^2)$ independent edge pairs. Inferring that many different row pairs requires an additional bound on the contribution per row pair. The estimate itself still allows $z\asymp\sqrt L$.

## 2. Trees in place of paths

Connect the labels of each sequence by a tree, allowing private extra vertices. Place distinct vertices at distinct sites and require edge interiors to avoid nonendpoint vertices. Write $g_v$ for the combined edge degree at each vertex, including private ones. Then (1) still holds if $\sum_v g_v^2=o(T^2)$.

Traverse each tree in both directions, keeping the subwalks between consecutive first visits to designated labels and dropping the initial and final tails. Each edge is used twice, hence occurs in at most four strings after assigning the halves of the subwalks. An intersecting original edge pair contributes boundedly many string pairs. Shared endpoints, repeated edges, and singletons cost $O(\sum_v g_v^2+\sum_p d_p^2)$. Apply 2088 directly to these strings, allowing subwalks through other sites.

If each tree has bounded degree at the original labels then $\sum_p g_p^2\ll\sum_p d_p^2$. In a tree reduced by pruning private leaves and suppressing private degree-two vertices, $l$ designated labels give $O(l)$ edges and $O(l^2)$ squared degree sum at private vertices. For drawings of such reduced trees the total private cost is at most $m^{5+o(1)}$.
