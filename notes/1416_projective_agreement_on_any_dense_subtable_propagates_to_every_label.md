# 1416　从任一高关联子表的相容性传播到全表

2026-12-24 UTC · 手册第 2 问 · [取临界图](1307_a_common_critical_subgraph_for_all_projective_realizations.md) · [已知集合的传播](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md) · [近似表的距离](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一张图承载任意多份坐标

取 1412 第 1 节的图 $G$，两侧大小 $N,J=m^{3+o(1)}$，边数 $I=m^{4+o(1)}$。增加一个条件。对任意两侧顶点集合，若其大小占本侧的比例为 $u,v$，则相连边的比例不超过 $(uv)^p$，其中 $p=11/20$。这个条件只用图。需要时先取一张这样的诱导子图，规模的指数不变。事实上按 1307 第 2 节在 $uv\ge m^{-1/8}$ 处最大化边比例除以 $(uv)^{3/5}$。由 1412 式 (1)，最优两比例及所取边比例均至少为 $m^{-o(1)}$。对小于该截断的子矩形，由最大度及 (1) 合并得边比例至多 $m^{o(1)}(uv)^{3/5}$，故换成本侧比例后可降为所需的 $p$。对其余子矩形由最优性直接成立。具体地，设 $u\le v$，则
$$
           \min(u,v/m)\le u^{2/5}(v/m)^{3/5}
                    \le m^{o(1)}(uv)^{3/5}
$$
用到非空时 $u\ge m^{-3-o(1)}$。任一本侧的最小度至少为其平均度的 $p$ 倍，直接取去掉一个顶点后的矩形。

在这张图上使用 1412 第 2 节的实坐标条件。为便于共同计误差，使用共同上界 $B\ge 2(N+J)/\omega$，窗口长度 $\omega\le1$、窗口内重数上界 $g=m^{o(1)}$。各坐标绝对值至多 $B$，边上的未归一关联误差至多 $\tau$。记
$$
         L=1+\log\log(4m),\qquad
                     \tau\le B^{-L h_m},\quad h_m\to\infty .          \tag{1}
$$
零误差允许。1412 的条件数和小球证明用 $B$ 的此种放大仍然成立。[平面弱网的早期表及高度差](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md) 有余量满足 (1)。

## 2　带误差的双向传播

**引理。** 已有至少 $m^{3-o(1)}$ 个标号知道坐标，分布在任一端或两端。用两个已知邻居生成一个顶点，要求在一份基准表上横距或斜率差至少为 $\omega$。则 $O(L)$ 轮即可生成全图。

**证明。** 设一次开始时点和线已知比例为 $u,v$，都只增不减。每轮同时加入有多于 $g$ 个已知邻居的顶点，得 $u',v'$。由最小度、矩形界，以及任一端加入后仍未知的顶点与原已知邻居的边合计占比至多 $m^{-1+o(1)}$，有
$$
      p u\le (uv')^p+m^{-1+o(1)},\qquad
      p v\le (u'v)^p+m^{-1+o(1)} .                                  \tag{2}
$$
当 $w=\max(u,v)\ge m^{-o(1)}$，下一最大比例至少为 $c w^{1/p-1}$，$c=(p/2)^{1/p}$。故至多 $O(L)$ 轮达到固定正比例。这里和下文从 $w$ 迭代到常数的理由是 $\log(1/w)$ 满足系数小于一、常数项固定的仿射上界，而非空初值的对数至多 $O(\log m)$。

若 $(u+v)/2$ 在任一固定紧子区间 $[b,1-b]\subset(0,1)$ 内，已知与未知之间的边占比至少为
$$
       1-(uv)^p-((1-u)(1-v))^p
                         \ge 1-z^{2p}-(1-z)^{2p},\quad z=(u+v)/2.
$$
右端有正常数下界。除去 $m^{-1+o(1)}$ 的损失，其余跨边全是新加入的顶点的边，矩形界给出固定正的顶点比例增量。故在固定轮数内可达任意预定的小未知比例。

最后令 $a=1-u,b'=1-v'$。因每个仍未知的线至少有其度数减 $g$ 个邻居在原未知点中，
$$
                       p b'/2\le (ab')^p .
$$
于是 $b'\le (2/p)^{1/(1-p)}a^{p/(1-p)}$，反向同理。取未知初值足够小，$O(L)$ 轮后低于最小非零比例。$\square$

对两份表用单位方向及射影距离比较。若有变换 $A$ 满足 $\|A\|,\|A^{-1}\|\le B^C$，将第二份在这些初始标号上对应到第一份，最大距离误差为 $e$，则**同一个** $A$ 在全表的最大误差至多
$$
                             B^{C' L} (e+\tau).                     \tag{3}
$$
常数 $C'$ 只依赖 $C$ 和固定矩形指数。验证时，每次两个已知邻居的基准单位方向夹角正弦至少为 $\omega/(9B^2)$。两个待比较的目标方向在这两个基准方向上的内积分别为 $O(\tau)$ 和 $O(B^{2C}\tau+e_{\rm now})$，后者用变换后单位归一的条件数及已知方向的当前误差。这使它们到同一正交补直线的距离至多多损失 $O(B^2/\omega)$，不要求另一份表中的两输入也分离。逐层迭代即证 (3)。

<a id="separate"></a>

## 3　子表上独立，或在母表上统一对应

每张图可取任意固定个数的坐标，满足第 1 节条件。任选 $m^{4-o(1)}$ 条边组成子表，删孤立顶点后仍满足 1412 的图假设。此时 $B$ 仍可用原值。对子表重新选权、平衡及按 1414 分组。

**定理。** 有绝对常数 $C_0$，使子表上任何同组的两份坐标，在**原图所有标号**上都有同一射影对应，矩阵和逆的范数均至多 $B^{C_0}$，所有单位方向距离误差至多 $B^{C_0 L}\tau$。正负号按各自方向处理。

**证明。** 由 1414，至少 $1-o(1)$ 的子表权重给出同一变换下的一致误差 $B^{O(1)}\tau$。这一步换回原坐标也只损失 $B$ 的固定幂，因为 1412 的平衡矩阵及其逆有此界。这里可用 $\|A\|\|A^{-1}\|$ 控制射影方向的距离放大率，直接将一个向量减去其在另一个上面的投影。单个顶点权重至多 $m^{-3+o(1)}$，故起始集合大小至少 $m^{3-o(1)}$。代入 (3)。$\square$

因此只要两份原表不存在上述全图对应，那么在**任何**保有 $m^{4-o(1)}$ 条边的子表上重新加权与平衡，二者必为异组。对固定多份两两不对应的坐标，这给出每张这类子表上的联合独立极限和 1415 的逐行、逐束结论。这个逆否判断不要求子表是诱导子图。计数下界只对选定的边作要求。

<a id="english"></a>

## English proof

Suppose the incidence graph of Note 1412 also satisfies the first rectangle bound of Note 1307 with $p=11/20$. One can impose it by maximizing normalized edge mass divided by the product of side proportions raised to $3/5$, with the product at least $m^{-1/8}$. Near optimality costs only subpower factors. Below the cutoff combine the maximum degree and the mixed bound as in Section 1 to absorb those factors. Every minimum degree is at least $p$ times its side average by deleting a single vertex. Use a common $B$ as in Section 1 and the stronger small error (1).

Start from any $m^{3-o(1)}$ labels. In a round add all vertices with more than $g$ known neighbors. The two bounds (2) follow by charging known vertices their minimum degrees and observing that each still unknown opposite vertex accounts for at most $g$ of these edges. Thus the larger known proportion grows at least as a constant times its power $1/p-1<1$, until reaching a fixed positive fraction in $O(L)$ rounds. With the mean known proportion in any compact subinterval of $(0,1)$, the crossing fraction has a fixed positive lower bound by the two diagonal rectangle bounds and the arithmetic mean inequality. All but vanishing crossing mass reaches newly added vertices, giving a constant increment. Finally the larger unknown proportion decreases at least as fast as a fixed constant times its power $p/(1-p)>1$ once small enough. This gives full coverage in $O(L)$ rounds.

For a fixed projectivity and its inverse bounded by $B^C$, two known neighbors separated in the reference chart give a pair of unit vectors of angle sine at least $\omega/(9B^2)$. Both target directions are approximately orthogonal to them, with errors bounded by a constant times the previous error plus $B^{2C}\tau$. Project onto the span of the two vectors to obtain (3) by iteration.

Now keep any $m^{4-o(1)}$ prescribed incidences, reweight that subgraph and balance again. Two coordinates in the same class of Note 1414 agree up to one projectivity on retained vertices with uniform error $B^{O(1)}\tau$ after undoing the changes of chart. Both norms of the projectivity are bounded by fixed powers of $B$. The retained vertices number at least $m^{3-o(1)}$ by the weight cap. Hence there is an absolute $C_0$ giving a projectivity and inverse of norm at most $B^{C_0}$ and error at most $B^{C_0L}\tau$ on the entire original graph. Any fixed list of pairwise inequivalent charts at this tolerance therefore has independent balanced limits and the conditional uniformity of Note 1415 after reweighting on every such subgraph.
