# 979　有限分团及三个投影的熵损失

2026-12-23 · [三方向与分团](978_three_distinct_limiting_directions_over_a_common_point_law.md#projection) · [English proof](#english)

<a id="cover"></a>

## 1　用两团引理覆盖几乎全部质量

记 978 的点律为 $\pi$，坐标为 $Z$。仍沿固定超滤取极限。任给正质量子集 $U$，以下用 $\sigma$ 表示 $\pi$ 在 $U$ 内归一化。已知任何正质量子集都能取出两团正质量部分，直径是中心距离的 $o(1)$ 倍，中心距离至少 $c\omega$。只要求两团各自有正质量，暂时无需统一的下界。

**引理 1。** 给定固定的 $0<\alpha,\delta<1$，在 $U$ 内可选有限个两两不交的子集 $U_j$，各有正极限质量且至多 $\alpha$，合计极限质量至少 $1-\delta$。可选中心 $z_j$，使各子集中所有点到中心的距离相对于任意两团间涉及该中心的距离都一致趋零，且任意两中心间距至少为 $\omega$ 的固定正常数倍。

**证明。** 用中心 $a$ 和尺度 $h\ge c\omega$ 定义一团。在半径 $\epsilon h$ 的球内取 $\sigma$ 质量的极限，再令 $\epsilon\downarrow0$。可选趋零足够慢的 $\epsilon_m$，使实际半径 $\epsilon_m h$ 的球在 $U$ 中取得这个极限质量。具体地，在同一指标上依次要求前 $k$ 个半径 $h/j$ 的质量与其极限相差至多 $1/k$，取满足条件的最大 $k\le m$，它沿超滤趋于无穷。只用质量为正的团。任何一致落在中心 $o(h)$ 范围内的点子集，去掉团内部分后质量趋零，因每个固定半径 $\epsilon h$ 都最终容纳二者。

比较两团，较大尺度记为 $h$。若两中心差为 $o(h)$，小团按质量包含在大团中，意即集合差质量趋零。否则中心间距至少为 $h$ 的固定正倍，两团实际分离。这里说的大小按尺度比较，不按实现该团的具体小半径比较。

称质量至多 $\alpha$ 的团为可选团。每一正质量集 $W\subset U$ 与某个可选团有正质量交。否则在 $W$ 中用 978 引理 3 得两团，以两中心间距作尺度，二者各与 $W$ 有正质量交。可对两份交集再作分裂。新尺度是母尺度的 $o(1)$ 倍，因两份新正质量部分均在母团中，且自身半径是两中心距离的 $o(1)$ 倍。故各子团按质量包含在母团中。任取深的固定层数可得多于 $1/\alpha$ 个分离的团，每个都与 $W$ 有正质量交，不能各自都大于 $\alpha$。

有限多个可选团的并可做到质量任意接近一。否则，每次加入一个可选团，使新覆盖的极限质量至少是当步上确界的一半。每一步增量为正且趋于零。如果有限并的质量始终不超过 $1-\delta$，对这可数列的前 $k$ 项未覆盖集取上述慢对角，可得一份质量至少 $\delta$、与每个既选团相交质量为零的点子集。由上一段，某个可选团与它有固定正的相交质量，故每一步可得的增量都不会趋零，矛盾。

从有限并去掉按质量被包含的团，相同者留一个。余下是所需的分离团。有限多个彼此分离的实际球沿超滤同时不交。如有必要在无关指标作任意选择。$\square$

<a id="loss"></a>

## 2　三个线性投影的缺额

下用二进熵，离散随机变量只取有限个值。设 $Z$ 为平面随机点，$A_1,A_2,A_3$ 是其在三个两两不平行的线性形式下的值。任意两个确定 $Z$。

**引理 2。** 存在绝对常数 $c_*>0$，使
$$
 \begin{aligned}
 \sum_{i=1}^3 H(A_i)-\tfrac32 H(Z)
    &=\tfrac12\sum_{i<j}I(A_i;A_j)\\
    &\ge c_*(1-\max_z\Pr\{Z=z\}).                                 \tag{1}
 \end{aligned}
$$
常数与支集大小、点间距离和三个方向的夹角均无关。

**证明。** 等式由两两可逆得到。写 $w=1-\max_z\Pr(Z=z)$。若 $0<w\le1/6$，在最大原子以外至少两个投影偏离该原子的相应值。故有一对投影同时偏离的联合概率 $a\ge w/3$，独立概率 $b\le w^2\le a/2$。对数和不等式将互信息下界为两项分布的相对熵。用自然对数计，
$$
        a\log(a/b)+(1-a)\log((1-a)/(1-b))
           \ge a\log(a/b)-a+b\ge a(\log2-1/2).
$$
换回二进制即得。$w=0$ 情形直接成立。

设 $w>1/6$。独立缩放三个投影，可记成 $X,Y,X+Y$。令 $d_X,d_Y$ 为上下 $1/32$ 分位之间的距离，即左连续分位数在 $31/32$ 与 $1/32$ 处的差。这两者不能同时为零，否则两个主原子各有至少 $15/16$ 质量，交至少 $7/8$。不妨 $d_X\ge d_Y$，故 $d_X>0$。

若 $I(X;Y)$ 和 $I(X;X+Y)$ 都小于 $10^{-6}$ 比特，则除质量小于 $1/32$ 的 $x$ 外，
$$
 d_{\rm TV}(\mathcal L(Y\mid x),\mathcal L(Y))<1/20,\qquad
 d_{\rm TV}(\mathcal L(X+Y\mid x),\mathcal L(X+Y))<1/20 .
$$
这里 $d_{\rm TV}$ 是集合概率差的上确界。由二项合并和二项相对熵的二阶导数至少四，自然单位的相对熵至少为 $2d_{\rm TV}^2$，再用 Markov 不等式并合并两个例外即可。

在 $X$ 的下、上尾各取一个这样的 $x,x'$，距离 $h\ge d_X$。条件于两者，和的律分别为平移过的条件 $Y$ 律。因此 $Y$ 的律与其平移 $h$ 后的距离小于 $1/5$，平移 $2h$ 后小于 $2/5$。但长 $d_Y\le h$ 的闭区间已含 $Y$ 至少 $15/16$ 的质量，平移 $2h$ 后与原区间不交，距离至少 $7/8$。矛盾。故可统一取 $c_*=10^{-7}$。$\square$

<a id="tree"></a>

## 3　把有限分团再分成有限棵树的节点

对引理 1 给出的一组中心，先以它们的最大间距 $r$ 为单位，取一中心为原点，求有限个有界向量的极限。按极限位置相同与否分成至少两个儿子。在每个有多个中心的儿子内重复。得到深度小于中心数的一棵有限树。所有内节点的单位 $r$ 均至少为 $\omega$ 的某个固定正倍。

设在三个取样试验中，点的边缘律完全相同，集中在这些团的并内。在第 $i$ 个试验中边上直线 $L_i$ 的斜率一致趋于 $c_i$，三极限互异，点到相应直线的纵向误差为 $o(\omega)$。对任一内节点给定点在该节点内。设儿子标记为 $J$，极限位置为 $Z_J=(t_J,z_J)$。则只知 $L_i$ 和当前节点就能确定
$$
                          z_J-c_i t_J .                            \tag{2}
$$
这是对充分大指标的有限表断言。若同一线标号可取两个不同投影值的儿子，取两边相减并除以该节点单位 $r$。点相对于其团中心的误差为 $o(r)$，线斜率差于极限为 $o(1)$，故两个不同的固定投影值之差是 $o(1)$，矛盾。有限个候选对可同时排除。这里允许同一投影对应多个儿子。

因此对这一节点，以它的实际条件点律计算，
$$
        \sum_i H(J\mid L_i,\text{本节点})
        \le\tfrac32 H(J\mid\text{本节点})
                   -c_*(1-\max_j\Pr(J=j\mid\text{本节点})).         \tag{3}
$$
确实每个条件熵至多为 $H(J)$ 减相应投影熵，再用 (1)。乘节点概率并沿树求和，主项按熵链式法则合并，缺额之和至少为 $c_*$ 乘根质量减最大叶质量。后一句可沿每次选最重儿子的路径求伸缩和。该叶的质量至多为最大叶质量。

<a id="english"></a>

## English proof

A cluster at scale $h$ and center $a$ means the mass in balls of radius $\epsilon h$ in the limit as $\epsilon$ decreases to zero. It is realized by actual balls with radii shrinking sufficiently slowly relative to $h$. These capture, up to null differences, every subset uniformly within $o(h)$ of the center. Two clusters are therefore nested modulo null sets or separated at least at a fixed fraction of the larger scale. By iterating the two-cluster conclusion of 978 within positive intersections, any positive set meets some positive cluster of mass at most $\alpha$. The scales of descendants are negligible relative to their parents. Greedily add such clusters attaining half the supremal new mass. If the residual masses stay bounded below, a slow diagonal remainder meets none of the countably many chosen clusters in positive mass but meets some available cluster positively. This contradicts vanishing increments. Take a finite union and keep maximal clusters.

Any two of the three linear projections determine the entire atom. The entropy surplus is half the sum of their mutual informations. Outside an atom of mass $1-w$, at least two projection values change. For $w\le1/6$ some pair changes together with probability at least $w/3$ against at most $w^2$ independently, giving a linear lower bound by binary relative entropy. Otherwise rescale to $X,Y,X+Y$. The larger of the two central quantile widths is positive, say that of $X$. Small mutual informations of $X$ with both other variables imply, off a small exceptional set, that each of their conditional laws is close in total variation to its marginal. Choose good $x$ in opposite tails. The law of $Y$ would be almost invariant under a translation at least its central width. Translating twice contradicts concentration on that central interval.

At every branch of the finite tree obtained by normalizing the diameter of the remaining centers, the limiting locations of the children are distinct. Given the line and the node, its limiting transverse projection on the child is determined, by subtracting two incidence equations and dividing by the node diameter. Apply the three-projection inequality at the node and sum by the chain rule. The accumulated deficit is at least the root mass minus the largest leaf mass times the absolute constant, as follows by following the heaviest child at each step.
