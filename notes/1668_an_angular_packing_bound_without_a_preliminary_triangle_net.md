# 1668　无需预先刺穿重三角形的方向配权界

2026-12-26 UTC · 手册第 2 问 · [双重约束](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) · [抽样](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) · [有序表](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　只检验有共同下边的梯形

取 $n$ 个横坐标互异的平面点，$1\le t\le n$，$D=n/t$。一行 $i$ 有 $t$ 个标号 $T_i$ 和仿射函数 $b_i$，所有标号满足 $0<x_p\le1/2$ 及 $h_i(p)=y_p-b_i(x_p)>0$。写
$$
 z_{ip}=(x_p,y_p-h_i(p)/2),\qquad
 C_{ip}=[b_i'-1000h_i(p)/x_p,\ b_i'+1000h_i(p)/x_p].
$$
用 $A_i(a,b)$ 表示从 $a,b$ 向下至基线的两条竖段的凸包。端点 $a,b$ 可从 $T_i$ 和 $(0,b_i(0)),(1,b_i(1))$ 中选，允许相同。

**定理 1。** 给有限多行非负权 $\lambda_i$，总和为 $W$。对每个 $p,\theta$ 和每个正权行的上述梯形分别要求
$$
 \sum_{i:\,p\in T_i,\,\theta\in C_{ip}}\lambda_i\le1,\qquad
 \sum_j\lambda_j\,\#\{p\in T_j:z_{jp}\in A_i(a,b)\}\le2t.       \tag{1}
$$
则对某个绝对常数 $\delta>0$，
$$
                    W=O\left(D^{3/2}(\log(2D))^{-\delta}\right).       \tag{2}
$$
不限制三角形中的输入点数。若只求 $O(D^{3/2})$，抽样后只需 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的割线关联界，不需代数模型。

**证明。** 去掉零权行。每项权至多一。记 $d=W/D$。固定 $p$，选含它的行中高度最大的一行，用 $a=b=p$。所有在 $p$ 的平移都落在该竖段，总权至多 $2t$，所以 $Wt\le2nt$ 且 $d\le2t$。可设 $d\ge4096$，否则 $W=O(D)$ 已足够。

对每次出现定义
$$
              L_i(p)=\sum_{j:\,p\in T_j,\,h_j(p)\le h_i(p)}\lambda_j.
$$
仅保留 $L_i(p)\ge d/8$ 的出现。按高度排序并包含整个平局组，每个点丢弃的权至多 $d/8$，全体丢弃的旗权至多 $nd/8=Wt/8$。**计算 $L_i$ 和 (1) 始终用删除前的权。**

独立地以概率 $c\lambda_i$ 选行，以概率 $\pi=u/t$ 选点，其中 $u=d/2048$，$c>0$ 为小常数。写 $V_i$ 为 $T_i$ 中入样的点，包括小 $L_i$ 的点。保留出现的初始期望至少为 $7cWu/8$。同一点的方向区间相交时删掉两次出现，按落在另一区间的端点收费，期望至多 $4c^2 Wu$。

对每行另取 $V_i$ 与两基线端点的凸包 $K_i$，只留上链的顶点，同样用原样本判定。$K_i$ 是至多 $|V_i|+1$ 个允许梯形的并。每个 $p\in T_i\cap K_i$ 使它在 $L_i(p)$ 中的全部平移落入 $K_i$，因为从 $p$ 向下到基线的竖段在 $K_i$ 内。因此
$$
    \#\{p\in T_i\cap K_i:L_i(p)\ge d/8\}
                  \le (16t/d)(|V_i|+1).                              \tag{3}
$$
被抽到却不是顶点的 $p$ 在去掉自身的凸包内，后一个事件与抽中自身独立。恢复自身只会增大凸包，所以在选中该行的条件下，由此损失的保留项期望至多
$$
               \pi(16t/d)(u+1)=16u(u+1)/d\le u/64 .
$$
上链顶点的割线在左右端均不低于基线，故属于各自的方向区间。最后至少有常数倍 $Wu$ 条旗的期望。点和行数期望分别为 $Du=W/2048$ 与 $cW$，由 [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的关联界和二项和的二阶矩有 $Wu=O(W^{4/3}+W)$。代入 $u$ 得 $W=O(D^{3/2})$。

若 (2) 对所有正指数失效，沿一列 $D\to\infty$ 取 $m=\sqrt D,\ L=\log(2m)$，便有 $W=m^3L^{o(1)},\ u=mL^{o(1)}$。用 [1664 的统一历史估计](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main)。其检验只用 $A_i(a,b)$，只需每个被保留的样本端点对和三元组，故仍成立。具体地，若梯形内来自同一点的平移权至少为 $q/4$，则这样的点至多 $8t/q$ 个，抽中者除概率 $m^{-30}$ 外至多 $O(u/q+L)$ 个。否则同一点在梯形内的入样行数达到 $q\ge C L$ 的概率至多 $m^{-30}$。固定行条件于其入样，分别条件于端点或三元组入样，再计入标号元组入样概率后求和，代价为 $O((1+u)^3(1+W)m^{-30})$，与 $t$ 无关。按原权估计的非负计数仍控制删后子表。行数、点数与行长的尾界及旗数二阶矩同 1664，得到一次保留 $m^4L^{-o(1)}$ 条旗的好抽样。其余共同横档、高度分组和历史论证不变，矛盾于 [1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main)。$\square$

## 2　给定全部重集合时的结论

每个候选凸集 $Q$ 含有横跨 $[0,1]$ 的基线和在其上方满足上述横坐标要求的至少 $2t$ 个指定点。由 [1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) 的对偶与投影论证，取大于 (2) 两倍的预算 $W_0$，第二种情况不可能。可得总权至多 $tW_0$ 的方向记录和一个公共概率 $\mu$，使每个 $Q$ 满足以下至少一项。

* 其某个 $A_i(a,b)$ 的 $\mu$ 质量至少为 $1/(2W_0)$。
* 逐点把相容方向权截到一，和至少为 $t/2$。

这里 $i$ 遍历 $Q$ 的全部 $t$ 元测试，投影论证中的最大值也只对该测试的上述有限梯形取。由有界 VC 维定理，第一项可用 $O(W_0\log(2W_0))$ 个点一次处理。把第二项送入 [1667](1667_saving_a_fixed_power_of_the_logarithm_in_planar_convex_weak_nets.md#main) 的短区间步骤，得到同阶一般平面弱网，不再预设三角形网。这个改写保留了从连续配权到实际刺点时的对数费用。

<a id="english"></a>
# An angular packing bound without a preliminary triangle net

Take $n$ planar labels with distinct abscissae, an integer $1\le t\le n$ and $D=n/t$. Each of finitely many rows $i$ has $t$ labels $T_i$ with $0<x_p\le1/2$ and $h_i(p)=y_p-b_i(x_p)>0$ above an affine baseline $b_i$. Shift each down by half this height to $z_{ip}$. Give the occurrence a closed slope interval $C_{ip}$ centered at the baseline slope with radius $1000h_i(p)/x_p$. Let $A_i(a,b)$ be the hull of the downward segments from two entries to the baseline. Allow either baseline endpoint at zero or one as an entry and allow repetitions.

**Theorem.** Give the rows nonnegative weights $\lambda_i$ of sum $W$. Assume at each label and slope the sum of weights of occurrences covering that slope is at most one. For each prescribed trapezoid $A$ of any positive-weight row require
$$
               \sum_j\lambda_j\#\{p\in T_j:z_{jp}\in A\}\le2t .
$$
Then $W=O(D^{3/2}(\log(2D))^{-\delta})$ for some absolute $\delta>0$. No triangle count on the input is assumed.

**Proof.** Omit zero weights. Put $d=W/D$. At a given label take the row of greatest height there. The vertical segment to its baseline contains all shifts there. Thus the load is at most $2t$ per label and $d\le2t$. We may take $d\ge4096$. Define $L_i(p)$ as the sum of original row weights at $p$ of height at most $h_i(p)$. Discard occurrences with $L_i(p)<d/8$, losing at most $nd/8=Wt/8$ in flag weight by taking complete tie groups.

Independently sample rows at rates $c\lambda_i$ and labels at rate $\pi=u/t$ with $u=d/2048$. The initial expected retained flag count is at least $7cWu/8$. As in [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english), dropping both flags of each slope interval conflict costs at most $4c^2 Wu$ in expectation. Form the hull $K_i$ of the whole row sample $V_i$ and the two baseline ends before any deletions. This hull is the union of at most $|V_i|+1$ prescribed trapezoids. Each label of $T_i\cap K_i$ has its entire segment to the baseline in the hull, hence contributes all its original $L_i(p)$ there. Thus at most $16t(|V_i|+1)/d$ such labels have $L_i(p)\ge d/8$. A sampled nonvertex is in the hull formed without it, an event independent of sampling that label. Restoring it can only enlarge the hull. Conditional on row selection the expected loss from requiring upper vertices is therefore at most $16\pi t(u+1)/d\le u/64$.

For small fixed $c$ this leaves expected count $\Omega(Wu)$. Every retained secant is above the baseline at the slab ends and lies in both flag intervals. The site and row counts have second moments $O(W^2)$. By [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english), $Wu=O(W^{4/3}+W)$, giving $W=O(D^{3/2})$.

If no fixed logarithmic saving holds, along a sequence with $m=\sqrt D\to\infty$ and $L=\log(2m)$ we have $W=m^3L^{o(1)}$, $u=mL^{o(1)}$. The uniform history argument of Note 1664 uses only the prescribed trapezoids. A trapezoid has at most $8t/q$ labels of shift mass at least $q/4$, of which $O(u/q+L)$ are sampled with high probability. For smaller shift mass the probability of reaching $q$ selected contributing rows at one label is at most $m^{-30}$ for $q\ge CL$. Condition on the row and the sampled endpoints or triple as in that note. Summing with tuple sampling probabilities gives failure probability $O((1+u)^3(1+W)m^{-30})$ per selected row. Original counts bound the thinned ones. The same second moment and tail bounds give a good sample with $m^4L^{-o(1)}$ flags. Horizontal localization, height grouping and histories now contradict [Note 1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#english). $\square$

For hulls carrying the baseline across the slab and at least $2t$ designated labels above it on the left half, use all $t$-element tests. The projection argument of [Note 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english) needs only the finite trapezoid list per test. Take $W_0$ larger than twice the packing bound. This gives a common probability and record weights totaling at most $tW_0$. Every hull either contains a listed trapezoid of probability at least $1/(2W_0)$ or receives compatible weight at least $t/2$ after capping at one per start. A bounded VC dimension net and the short intervals of [Note 1667](1667_saving_a_fixed_power_of_the_logarithm_in_planar_convex_weak_nets.md#english) give the same weak-net bound without the preliminary triangle net. The cost of turning weights into actual hits still includes a logarithm.
