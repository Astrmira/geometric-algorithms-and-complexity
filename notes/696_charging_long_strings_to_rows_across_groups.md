# 696　按经过的组数控制交段，组内经过多少列都可以

2026-12-19 · [English proof](#english) · [角点论证](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#cap) · [公共行](659_an_intersection_segment_cannot_change_all_rows_without_paying_at_both_ends.md#common) · [分批选界](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice) · [每串的两个端点](695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#chains)

<a id="main"></a>

## 1　把原列换成每组的两只根

用 693–695。给每个根 $K$ 定义例外名单 $E_K$。它含满足以下任一条件的非真面标签。

1. 原边碰到 $Y_K=[V_K,U]$，或实际三角形碰到图 $V_K$。
2. 实际碰到从此根首行或末行延长所得的**整条实际极大行图**。用该行的真高度。

记 $e_K=\sum_{i\in E_K}\mu_i$。以 $D$ 记任一实际极大行所遇连续组数的共同上界，取 $D\ge1$。这里按一次给定的分组计。$D$ 与 693 的加权量 $D_\rho$ 不同。

**定理 1。** 逐份样本与分组均有
$$
          \boxed{\displaystyle
            \sum_A I_A\le C D\,\mathcal L+C D^2\sum_K e_K^2 .}       \tag{1}
$$
$A$ 遍历全部节点，$K$ 只遍历各组上下半的根。列的上下端可任意折返。

<a id="regular"></a>

## 2　只要有一个标签没有记账，就保有一条公共行

固定 695 的一个根串，考虑其中任何连续段。若一张标签 $i$ 在经过的每个根都不在 $E_K$，则这些根共享一条实际行。

先看任一次到访。$i$ 有实际点严格在 $V_K$ 与 $U$ 之间。若其平面高 $g_i$ 在某角不高于真高度，朝该角走，由 $U-g_i$ 凹，一路不高于 $U$，至迟到角遇到底图。此前没有原边截停，与没有记账矛盾。因此四角全严格偏高，从而 $g_i>V_K$ 遍及投影。在闭集 $\{g_i\le U\}$ 上都是实际三角形点，因为它凸且整个位于这两图间，能从到访点走到。这里平面和图的比较均在根内。

沿串对齐根区间 $[\alpha,\beta)$。相邻两根共享红侧上开部有厚度的位置，故有公共单位，两根的所有公共单位都过墙。若首次交空发生于根 $B$，反向行序后可设其下端至少是此前上端最小值 $b$。取此前一只上端为 $b$ 的根 $A$。从 $A$ 到 $B$ 之前，行 $b-1$ 通过全部根及组间墙。尤其每一中间根的下端小于 $b$，上端至少为 $b$。投影离开 $A$ 时在横线 $b$ 的低行号侧，进入 $B$ 时已在另一侧，必在这段连续横线上取到一点。交段在这里低于真高度。

但是在 $A$ 的这道蓝边上 $g_i$ 两角均严格偏高。沿该横线到刚才的点必有等高。由上一段这是实际接触，且在 $A$ 末行的整条实际行图上，违反 $i\notin E_A$。这证明了公共行断言。它使用同一整行经过各根，未要求整条实际交段始终投到该行上。

<a id="square"></a>

## 3　每一组只有两份名单

每串分成连续 $D+1$ 项的整段和至多 $D$ 项的余段。余段按 695 式 (3) 支付。整段内两张标签各至少出现一次例外，否则一行经过 $D+1$ 个不同组。对组 $s$ 置 $e_s^*$ 为两根价格之和。为两张标签各选一次例外，组号分别为 $s,t$，有 $|s-t|\le D$。给定这两个组和标签对，所选位置的到访只有常数种，因为每组只有两个根、每根在整条交线上至多被到访两次。整段彼此不重叠。因此所有整段的权按段计至多
$$
           C\sum_{|s-t|\le D}e_s^*e_t^*
                    \le C'(1+D)\sum_K e_K^2 ,
$$
每条路径分别计。乘上段长，加入非根的 695 式 (2)，得 (1)。$\square$

<a id="density"></a>

## 4　分组以前的一个充分条件

对每条实际极大行 $\rho$，只在该行通过的**内部间隙**上求和，
$$
       T_\rho=\sum_{j:\rho\ \text{通过间隙 }j}
         \min\left(1,\frac{1+|a_{j+1}-a_j|+|b_{j+1}-b_j|}
                            {\min(h_j,h_{j+1})}\right).           \tag{2}
$$
对 673 的选择，每个结果下该行遇到的组数至多 $C(1+T_\rho)$。确实 666 将权至少 $\theta=1/64$ 的间隙直接选中，其余每个满批累积至少 $\theta$ 且只选一处。满批在全路上互不交，跟这一行相遇而未被该行全部包含的满批至多两个。行端可能恰在组界不影响上界。

**推论 2。** 若 $T_\rho\le D_0$ 一致成立，$D_0$ 固定，则
$$
                \mathbb E\sum_A I_A
                         =O_{D_0}(N+\mathbb E\mathcal E).        \tag{3}
$$

事实上 $A_\rho,D_\rho\le1+T_\rho$，首个块另算一份。行数期望 $O(N)$，故 693 的 $\mathcal D$ 和 694 的 $\mathcal R$ 都有期望 $O_{D_0}(N)$。每根的例外权至多 $x_K+\omega(V_K)$ 加两条实际行图权。每行在每组当首末行至多常数次。按 630、693、694，
$$
                  \mathbb E\sum_K e_K^2
                        =O_{D_0}(N+\mathbb E\mathcal E).
$$
结合 695 式 (1) 和本篇 (1) 即得。没有对上端或下端的跳幅单独加界。

<a id="english"></a>

## English proof

Use Notes 693–695. For each root $K$ let $E_K$ contain nonreal labels with an original edge meeting $Y_K=[V_K,U]$, with the actual triangle meeting $V_K$, or with the actual triangle meeting either of the two full maximal row graphs extending the first and last row of $K$. Write $e_K=\sum_{i\in E_K}\mu_i$. If each actual maximal row meets at most $D\ge1$ groups in this partition, then
$$
                   \sum_A I_A\le C D\,\mathcal L+C D^2\sum_K e_K^2 .
$$
Here $A$ ranges over all nodes and $K$ ranges over the two roots per group.

Consider a consecutive part of a root string in Note 695 on which one label $i$ avoids every exceptional list. In each visited root the triangle has a point strictly between $V_K$ and $U$. If its plane $g_i$ is at or below true height at a corner, move toward that corner. Concavity of $U-g_i$ keeps it below the roof until it hits the lower graph, and an edge cannot intervene. This contradicts regularity. Hence $g_i$ is strictly higher than the true height at all four corners and thus strictly above $V_K$ everywhere. The entire convex set $\{g_i\le U\}$ in the projection gives actual points of the triangle by connecting them to the visited point inside the layer.

Align the successive root intervals. Adjacent roots overlap on a unit since the crossing is strictly between both graphs and their true roofs. All common units continue. If the first empty cumulative intersection occurs at $B$, reverse row order if necessary so that its lower end is at least the previous minimum upper end $b$. Choose an earlier root $A$ ending at $b$. Row $b-1$ passes through every root from $A$ until just before $B$ and through the intervening walls. The projection of the segment must cross its continuous edge $b$, since it leaves $A$ on the low-index side and enters $B$ on the other. At that crossing it is below the true height. But $g_i$ starts strictly above on the blue edge of $A$, by comparison at both corners. Equality along the continuation is an actual hit by the first paragraph and belongs to the complete last row graph of $A$. This contradicts $i\notin E_A$. Thus a regular part has a common actual row.

Break each string into disjoint runs of $D+1$ visits and a remainder of at most $D$. Charge remainders by Note 695. In each full run each label is exceptional somewhere since the groups are distinct. For group $s$ let $e_s^*$ be the sum of its two root prices. Pick one exception for each label, in groups $s,t$ with $|s-t|\le D$. A specified pair of labels and groups can be used only constantly often, by at most two visits per root and pair on the whole line. Thus the weight of full runs is at most
$$
         C\sum_{|s-t|\le D}e_s^*e_t^*\le C'(1+D)\sum_K e_K^2
$$
on summing separately along paths. Multiply by run length and add nonroots from Note 695.

Before grouping define
$$
 T_\rho=\sum_{j:\rho\ \mathrm{crosses\ gap}\ j}
       \min\left(1,\frac{1+|a_{j+1}-a_j|+|b_{j+1}-b_j|}
                                      {\min(h_j,h_{j+1})}\right).
$$
Every outcome of Note 673 has at most $C(1+T_\rho)$ groups on this row. Indeed each mandatory boundary has weight at least $1/64$ and each other selected boundary comes from a disjoint batch of weight at least $1/64$ by Note 666. Only two batches can straddle the ends of the row. If $T_\rho\le D_0$ uniformly, then
$$
                        \mathbb E\sum_A I_A=O_{D_0}(N+\mathbb E\mathcal E).
$$
Indeed $A_\rho,D_\rho\le1+T_\rho$ by allowing one initial block, so the expected $\mathcal D,\mathcal R$ are $O_{D_0}(N)$. Each root price is bounded by $x_K+\omega(V_K)$ plus its two full row weights. Each row can supply constantly many such terms per group. Notes 630, 693 and 694 bound the expected sum of squares by $O_{D_0}(N+\mathbb E\mathcal E)$. Use Note 695 and the string bound.
