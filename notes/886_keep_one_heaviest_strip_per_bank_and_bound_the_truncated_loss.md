# 886　每岸只留最重一组，其余横段的截断总量

2026-12-19 · [English proof](#english) · [两色近点](879_localizing_filled_direct_walls_after_two_colour_sampling.md#segments) · [三重交](881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#main) · [绕行](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [岸](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [被动切痕](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#arc)

<a id="main"></a>

## 1　只作一次选择

固定 $L,R$，沿用 879 的条件抽样。取 885 第 2 节的一端画法，连线是原边竖平面中的直段，两端都是 884 的 $b$ 可达横穿，$b\ge0$。两端可以走不同的路。以 $z_g$ 记组 $g$ 的连线数，固定平局顺序。在每条岸上保留最大的组，一组要在两端都被保留才留在图中。其余组记为 $F_0$。在真实交段间隔构成的图上，留图每点至多两度，且若有两度则分别用两张不同的面。

**定理 1。** 对任何整数 $t\ge1$ 以及看过全部结果后作出的上述画法，有
$$
       \boxed{\displaystyle
       \mathbb E\left[\sum_{g\in F_0}\min(z_g,t)\ \middle|\ L,R\right]
        \le C_{\theta_0}
          \left((1+b)u^2\mathcal A(2+t+b)+
                       \frac{m_R}{(2+t+b)^2}\right).}             \tag{1}
$$
取最大组的规则不依赖 $t$。这里真面之间所有交段都是障碍，其他 $L$ 原边在真面上的实际交点也作障碍。

<a id="good"></a>

## 2　每个有好连线的组取一条

按 879 用深度 $k$，取 $B_k=(1+k)^2 2^{-k}u^2$。好连线要求两端近、全段同室。同面连线开部不交，故按 879 式 (2) 和 884 式 (1)，坏连线总数 $E$ 满足
$$
                    \mathbb E[E\mid L,R]
                  \le C_{\theta_0}(1+b)u^2\mathcal A(c^k).         \tag{2}
$$
对每个有好连线的组，任选一条好代表。在原岸 $a$ 上记这些代表所接组数为 $r_a$。下证逐份样本有
$$
                    \sum_a(r_a-1)_+\le C(B_k+Y_{b+1}) .           \tag{3}
$$
这里 $Y$ 按 881 用全部活跃真面为底表，目标只有室外和 $L$ 原边。

先在每个活跃真面上取 541 的室内闭板，沿本室其他活跃真面实际截痕切开。只看带代表的片。在边界上按活跃交段的本端所用一侧取岸，先只按活跃三重交分段。标记在交段开部的代表接点可用稍短的闭区间同时包住。暂不加人工障碍。

这些片的边界总分段数、片数与孔数之和是 $O(B_k+Y_{b+1})$。确实，板边界复杂度和交段区间数在按三重交断开前是 $O(B_k)$，由 540、541。若一个活跃三重交 $y$ 邻接这样的片，在所用板上从 $y$ 沿本片开部走到一个代表端点 $x$，再用 $x$ 的可达路径。第一段在本片内部只沿 $y$ 的一张定义板走，在 $x$ 处至多另遇一张板。第二段至多遇 $b$ 张其他在场板，遇原边或室外可提前停止。故 $y$ 属于 $Y_{b+1}$。每个三重交只有常数次局部入射。这也计入接在同片上却远离所选连线的顶点。

<a id="passive"></a>

## 3　先切去被动截痕，再合回同一条岸

在上述片上沿其余真面的实际截痕切开。其原边不遇本室闭包，故没有内部自由端。这一步按 559 的弧不等式，合计的
$$
                           (d-2)_++2h
$$
不增，$d$ 数岸，$h$ 数孔。截痕在一张板上为直段，不会从同一岸离开再回到这条岸。使用缩短岸时，可先用整条岸、切完后再缩短。再把 $L$ 原边的孤立命中点作小孔，每个所用板标号和边标号在该室都活跃，故只增加 $O(\sum_C s_C^2)$。点在裂口上时按原障碍处理。代表都留在相应片上。

两条不同代表若在这一步的同片上和两岸围盘，盘内没有实际障碍，按 885 就是同一原组，矛盾。故 885 式 (2) 给出 (3) 在**分室后的岸**上的版本。合回时，同一对真面的整条交段在所有两面均活跃的室中合计有若干区间。对全部对，区间总数为 $O((1+k)\sum_C s_C^2)$。每条原岸上，除了第一份含代表的区间，以后每份都要用一个新的区间起点。不同原岸在同一面同一对上的开部不交。两岸分别计，额外副本至多 $O(B_k)$。合并两份使超额至多加一，得 (3)。

<a id="sum"></a>

## 4　把任意代表改为固定最大值

在一条岸上，先假想保留一个有好代表的组，如没有就任意。其他有代表的组各至多付 $t$，无代表者按其全部坏连线支付。实际保留最重者只会使该岸未保留的截断总量更小。每条连线只有两端，故
$$
                     \sum_{g\in F_0}\min(z_g,t)
                            \le 2E+Ct(B_k+Y_{b+1}).              \tag{4}
$$
用 881 式 (1) 与本篇式 (2) 的坏连线界，记 $H=2+t+b$，取 $k=\lceil(8+4/\eta)\log_2 H\rceil$。同 883，
$$
         \mathbb E[Y_{b+1}\mid L,R]
               \le C_{\theta_0}(m_R+u^2) H^{-4}.
$$
代回即得 (1)。$\square$

真实交段图中仍可能有整圈。另一个问题是同一组中的多个连线区间可能在长列曲面里分属不同接触。本式没有按这些接触逐条收 $t$。

<a id="english"></a>

## English proof

Condition on $L,R$ as in 879. Use one end in the straight drawing of 885 §2. Each connector is on an original edge plane and both endpoints are $b$-reachable crossings in the sense of 884. Use the true traces and the actual edge hits of $L$ as obstacles. At each bank choose one group of maximum size $z_g$, breaking ties consistently. Keep a group only if chosen at both banks. The remaining graph on true pair intervals has degree at most two and any two incident groups use opposite banks. For the set $F_0$ of discarded groups and every integer $t\ge1$,
$$
        \mathbb E\left[\sum_{g\in F_0}\min(z_g,t)\ \middle|\ L,R\right]
             \le C_{\theta_0}\left((1+b)u^2\mathcal A(2+t+b)+
                                              m_R/(2+t+b)^2\right).
$$
The drawing can be selected after sampling and the maximum rule is independent of $t$.

Use the depth-$k$ tree. A good connector has near endpoints and lies in one leaf. By disjointness, 879 (2) and 884 (1) bound the conditional expected number $E$ of bad connectors by $C_{\theta_0}(1+b)u^2\mathcal A(c^k)$. Take one good representative per group admitting one. Write $r_a$ for the number of these groups at an original bank $a$. We claim
$$
                         \sum_a (r_a-1)_+\le C(B_k+Y_{b+1}),
$$
with the targets in 881 consisting just of the outside of the leaf and the original edges of $L$.

On each active real plate cut first along all other active real traces. Keep the pieces containing representatives and designate the appropriate banks on their boundary intervals, initially split only at active triple points. The total boundary complexity, number of pieces and holes are $O(B_k+Y_{b+1})$. Before splitting at triples the plate boundaries and pair intervals cost $O(B_k)$ by 540 and 541. From any incident active triple $y$ travel through the piece interior on its own plate to a representative endpoint $x$, and then follow the path for that endpoint. The first part stays on one defining plate of $y$, meeting at most one extra plate at $x$. Stop upon reaching an original edge or leaving the leaf. This witnesses $y\in Y_{b+1}$, with bounded local incidence.

Cut the pieces along the actual passive real traces. Passive edges miss the leaf closure, so these cuts have no interior free ends. The sum of $(d-2)_++2h$ for bank counts $d$ and hole counts $h$ does not increase by 559. A straight cut never returns to its starting bank. Shorten the banks after splitting. Isolated hits from edges of $L$ cost $O(\sum_C s_C^2)$ tiny holes since both labels are active. Representatives remain in their pieces. Two distinct representatives cannot bound a disk there with the same two banks, since that would give an empty quadrilateral in the original drawing. Apply 885 (2). When restoring original banks, each extra copy carrying representatives consumes a new interval start on a pair line in a leaf with both labels active. Across the disjoint original intervals, counting both banks, there are $O((1+k)\sum_C s_C^2)$ such starts. Merging two copies increases excess by at most one. This proves the claim even if one leaf interval contains many mixed triples.

At a bank one could keep any one represented group if possible and charge the other represented groups at most $t$ each. All unrepresented groups consist of bad connectors. Keeping a heaviest group can only reduce the truncated discard cost there. Hence
$$
                       \sum_{g\in F_0}\min(z_g,t)\le
                                       2E+Ct(B_k+Y_{b+1}).
$$
Set $H=2+t+b$ and $k=\lceil(8+4/\eta)\log_2 H\rceil$. By 881 the conditional expectation of $Y_{b+1}$ is at most $C_{\theta_0}(m_R+u^2)H^{-4}$. Substitution gives the theorem. It charges a group once, without separately truncating each fragment left by artificial cuts.
