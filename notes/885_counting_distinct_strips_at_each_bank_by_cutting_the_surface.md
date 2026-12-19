# 885　逐岸数不同的直条，不必逐交线合并两岸的度数

2026-12-19 · [English proof](#english) · [被动切痕](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#arc) · [两岸盘](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#region) · [真实交段上的组](585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main)

<a id="main"></a>

## 1　在有孔平面片上逐条切开

给一只连通紧平面曲面 $U$，允许有多条边界圈。沿裂口分别记局部扇区。设 $h=\dim H_1(U;\mathbb F_2)$。在边界给 $d$ 条互不相接的闭区间，称为岸。取一族内部互不交的恰当嵌入简单弧，端点在岸的相对内部，接点互异，每条连接两条不同岸。若两弧与两岸上的对应子区间围出 $U$ 中的盘，就视为同组。这里可以取该关系生成的等价关系。每组选一条代表，共 $r$ 条。在每条岸 $a$ 记所接不同组数为 $g_a$。

**引理 1。** 当 $d\ge2$ 时，
$$
                  r\le 2d-3+3h .                                \tag{1}
$$
对任意 $d$，有
$$
         \boxed{\displaystyle \sum_a (g_a-1)_+
                          \le 6\big((d-2)_++2h\big).}              \tag{2}
$$

**证明。** 沿全部代表切开，每个弧端把所在岸分成两条，切口自身不作岸。每次切开前，所连的两岸仍不同。分成两片时每片至少得两岸，不分开时第一同调秩减一。因此 $d\ge2$ 时最后各片 $U_j$ 满足
$$
    d_j\ge2,\qquad \sum_j d_j=d+2r,\qquad
                    \sum_j(d_j-2+2h_j)=d-2+2h=:D .
$$

若一只两岸盘有一岸的两个端点都由切口新生，则这一小岸是**同一原区间中两个不同接点之间**的一段。两接点来自不同代表。盘边沿这两道切口各走一次，都必接到盘的另一岸，回程只剩那条岸的子段。因而这两道不同代表原来就围盘，矛盾。故每只两岸盘至少消耗两个原岸端点，盘数至多为 $d$。其他各片有 $d_j\le3(d_j-2+2h_j)$。得到 $d+2r\le2d+3D$，即 (1)。

零岸或一岸没有弧。两岸盘至多一组，故左端为零。余下 $d\ge2$ 时 $d\le3D$，由 $\sum_a g_a=2r\le d+3D$ 得 (2)。$\square$

<a id="flat"></a>

## 2　按真实障碍确定分组

上端屋面取两张真面较低的一侧，下端独立翻转。在每个真三角形上以其他真面的实际交段作障碍，三重交处断开。再把其他标号的 $L$ 原边在本面的真实交点作为障碍，已在交段上的原端无需重复。只在两条真交段之间画直连线，开部在本面相对内部且避开障碍。接点在交段开部，使用本端所指定的那一侧。各连线开部在同面不交，同岸接点互异。每个三重交间隔在两张定义面上各给一条岸，可取足够长但不含两端的闭子段。不同的岸有不同身份。以实交段间隔作图点，每组给一条图边。

在同一平面上，连接同两岸的两条连线成组，恰当且仅当它们与岸上对应子段围成的四边形内部没有障碍。确实四个角都使用本片一侧，直段给出凸四边形。空四边形就是盘，反之盘的开部投在这只平面四边形中，不会越过障碍。直连线按一岸的次序排列，另一岸有对应次序，相邻的空四边形可以合并。若一条同岸连线在组区间中间出发，必穿到另一岸，因为它开部不能横过两条外连线，也不能再碰出发直线。这里用的是连线横截所接的岸。故各组在同岸上的接点区间互不交叠。

**推论 2。** $u=|L|$ 时，以上两端的组数均为 $O(u^2+m_R)$。允许在全部画法确定后删去任意连线，再按相同真实障碍重算组。

**证明。** 沿真交段切开三角形。按交段对、原端和三重交数，边界总复杂度为 $O(u^2+m_R)$。孤立障碍点至多 $3u^2$ 个，换作足够小的开圆孔，避开全部连线及需保留的空四边形。每只平面片若有孔，孔数也由总边界复杂度控制。对每片分别用 (1)。$\square$

这里只按实际交点打孔。若把每个投影墙角也挖成一个孔，就需要单独控制这些孔在叶室中的数目。

<a id="english"></a>

## English proof

On a connected compact planar surface $U$ of first Betti number $h$ designate $d$ disjoint closed intervals on the boundary as banks. Take properly embedded simple arcs with disjoint interiors and distinct endpoints in the interiors of distinct banks. Group two arcs if together with the corresponding subintervals of the two banks they bound a disk in $U$, taking the generated equivalence if needed. Choose one representative per group, $r$ in total, and let $g_a$ count groups incident to bank $a$. Then
$$
                 r\le2d-3+3h\quad(d\ge2),\qquad
                 \sum_a(g_a-1)_+\le 6((d-2)_++2h).
$$

Cut along all representatives. Each endpoint splits one bank, and cut copies are not banks. The attached banks remain distinct. A separating cut leaves at least two banks on each child, and a nonseparating cut decreases the first Betti number by one. Starting with $d\ge2$, the final pieces satisfy
$$
        d_j\ge2,\qquad \sum_j d_j=d+2r,\qquad
               \sum_j(d_j-2+2h_j)=d-2+2h=:D .
$$
If a bank of a two-bank disk had both ends created by cuts, they would be distinct contacts on the same original interval. The two representatives must be different. The copies leading away from these ends both reach the other bank of the disk, so the two representatives already bound a disk with the indicated bank subintervals, a contradiction. Every such disk uses at least two original bank ends. There are at most $d$ of them. All other pieces satisfy $d_j\le3(d_j-2+2h_j)$. This proves $d+2r\le2d+3D$. There are no arcs for $d<2$, and a two-bank disk has at most one group. Otherwise $d\le3D$ and $\sum_a g_a=2r\le d+3D$, proving the second bound.

For upper roofs use the bank on the locally lower side of each real supporting face along a true intersection. Reverse for lower roofs. On each real triangle cut along the true intersections of other real faces, split at triple points. Mark in addition the actual hits of original edges of $L$ of other labels. A connector joins two banks transversally, with interior inside the face missing all obstacles. Require the preceding disjointness and incidence conditions on that face. A real pair interval gives one bank on each of its two faces, shortened to include the contacts away from the ends. Make the interval a vertex and each group an edge.

In this straight realization the disk criterion is precisely that the quadrilateral between the two connectors and their bank intervals have no obstacle inside. The disjoint segments and prescribed sides give a convex quadrilateral, and any disk projects onto its interior. Consecutive empty quadrilaterals merge. Any connector departing inside a group's bank interval must reach the opposite bank since it cannot cross the bounding connectors or return to its starting line. Thus groups occupy disjoint intervals on a bank.

The cuts on real faces have total boundary complexity $O(u^2+m_R)$, where $u=|L|$. There are at most $3u^2$ isolated hits. Replace them by tiny holes avoiding all connectors and the finitely many empty quadrilaterals to preserve. Summing the first bound proves the same total bound for the groups, also for any subfamily recomputed with the same obstacles. Projected wall corners were not made into holes.
