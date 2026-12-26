# 1650　压缩价格范围时去掉递推前的对数因子

2026-12-26 UTC · 手册第 2 问 · [有界价格函数](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) · [同格层区间](1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

采用[笔记 1644](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) 的 $\mathcal P(s)$，对数以二为底。两个有限平面概率列 $\mu,\nu$ 之间只在 $p\le z$ 上放边，边权在 $[0,\mu_p\nu_z]$ 内，总重 $\alpha>0$。$S$ 是闭矩形深度。若正价格比至多 $2^u$，$2\le u\le s$ 为整数，且任意两个终点满足
$$
                   S(z\wedge w)\le b_z+b_w,\qquad B=\sum_z\nu_z b_z ,
$$
则用 $\alpha^2/[B(\log(8/\alpha)+u^{64})]$ 取上确界，并让结果至少为一，得到 $\mathcal P(s)$。

**定理 1。** 存在绝对常数 $C$ 使
$$
              \mathcal P(s)\le C\mathcal P(\lceil13\log s\rceil)
                                 \qquad (s\ge2).                       \tag{1}
$$

[笔记 1646](1646_ordering_the_price_classes_in_each_row.md#main) 的递推前有一个 $\log(2s)$ 因子。以下保留每层全部价格增量，用同格层区间的长度支付不同链的代价。所用的局部量是单元的总终点质量，避免了[价格乘以同一终点坐标信息的障碍](1648_a_joint_price_and_coordinate_information_bound_fails.md#main)。

## 2　水平探针与保留的边

先证水平探针版本。设终点价格比至多 $2^M$，整数 $M\ge2$，$S(x,y_z)\le b_z$ 对一切 $x\le x_z$ 成立，总重记为 $e>0$。取
$$
 \begin{gathered}
 L=\log(8/e)+M^{64},\quad N=M^2,\quad W=\lceil L/N\rceil,\\
 \lambda=\sqrt B,\qquad \beta=2^{2W}\lambda,\qquad u_*=\lceil13\log M\rceil .
 \end{gathered}
$$
我们要证
$$
                          e^2\lesssim BL\,\mathcal P(u_*).              \tag{2}
$$
有 $D=\max S\le\max b_z\le2^M B$。把共同点上移到覆盖它的矩形中最低的顶边即可。可设 $B<1$。

在每条轴上打破并列，起点在先。横向用 $N$ 轮等终点质量的细分，每次分支 $2^W$。纵向也细分标号，使每条水平线的终点质量至多 $\beta$。若同一标号沿两轴都要切开，把其质量区间上的两套切点取并集，按子区间顺序排列两轴上的副本，入边同比例切开，价格保持。把横向划分按次序扩展到所有起点。还原并列和副本时，每条边的所有被计部分都被原来的闭矩形覆盖，水平探针也映到原来的左向射线上，故价格控制保持。

横向到最后仍未分开的边至多重 $2^{-NW}\le e/8$，逐行用乘积上界即可。用[同格区间引理](1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#main) 去掉没有同格层的其余边，代价至多
$$
                     2N2^W D/\beta\le 2N2^{M-W}\sqrt B
                                        \lesssim\sqrt B .
$$
每条余边的区间 $[h,j]$ 按该引理第 2 节进入唯一的一条链和其中一层。二幂 $r\le N$ 对应四条链，合计不超过 $N/r$ 层。所有链的总层数至多 $2N$。

## 3　按行扫描价格

取 $Q=M^8$，以最小价格起步，按左闭右开的 $[t_\ell,Qt_\ell)$ 划档，$t_{\ell+1}=Qt_\ell$，至多 $M$ 档。第 $\ell$ 档终点总质量 $n_\ell$ 满足 $t_\ell n_\ell\le B$。

每条链内每一行按层号递增扫描。进入一层前，取之前各层的最小档号 $i$，无前层时用最高档号。当前边档号 $\ell\ge i+2$ 时称为越档。对固定层与当前档 $\ell$，每个有越档边的行选一个在前层达到其最小档号的终点 $v_p$。该点严格偏右偏下，且 $b_{v_p}\le t_\ell/Q$。只为估计这些越档边，把每个原始起点的纵坐标提高到 $y_{v_p}$。若新矩形相交，取相交族中最高的抬升坐标及共同点横坐标，所得点在所有原矩形内，且位于提供这一抬升坐标的终点的左向水平射线上。因此新深度至多 $t_\ell/Q$。

这样的组至多 $2NM$ 个。略去总重至多 $e/(16M^3)$ 的各组，合计至多 $e/8$。对其余各组用[矩形密度界](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)，起点列表取全体，终点取第 $\ell$ 档，归一化后的对数为 $O(L)$。各组重量的平方至多 $C n_\ell t_\ell L/Q\le CBL/Q$，故越档合计至多
$$
                      e/8+O(M^3\sqrt{BL/Q})=e/8+O(\sqrt{BL}).
$$

对剩余边，在给定链上为每行使用的每个二元组（层，档）复制一次起点质量。一层内档号至少为之前最小档号的至多两档，其余每个新低档号都可向该最小值的下降收费。若链有 $m$ 层，起点副本总质量至多 $2m+M$。这个估计在一条链内只支付一次 $M$。

## 4　固定一条链与一档

固定一条链及档 $\ell$。对剩余边用[逐列深度增量引理](1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#increment) 中逐层固定的起点移动，定义 $A_k,F_k,d_k$。同一原边在此至多一次。对全档每个终点有 $\sum_k d_k(z)\le b_z$，无入边的终点也包括在内。移动后总深度至多 $D_\ell=Qt_\ell$，仍可取最低顶边作证。

把每层每格内的 $F_k$ 值按 $[0,D_\ell]$ 上的 $K=M^{12}$ 个等长带分组，内界划给高带。带宽 $\tau_\ell=D_\ell/K=t_\ell/M^4$。由[单调函数跨层界](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) 交换两轴，固定层和档中跨带的边总重至多
$$
                4K\sqrt{D_\ell n_\ell}\le4M^{16}\sqrt B .
$$
这里每层每档起点副本质量至多一。按所有层与档求和，代价为 $O(M^{19}\sqrt B)=O(\sqrt{BL})$。

在一个单元的一个带内取该档所有终点，起点取移入其中的副本，质量分别记为 $b,a$，边总重 $f$。起点移动与终点无关，所以一层一档内起点列表彼此不交。对任意两个这样的终点，增量引理给出的坐标最小值处深度至多
$$
                       \tau_\ell+d_k(z)+d_k(w).
$$
故可用新价格 $\pi_z=\tau_\ell+d_k(z)$。价格比至多 $1+K\le2^{u_*}$。

略去 $f\le a\lambda/M^6$ 的部分，在所有层、档上合计至多 $2NM\lambda/M^6$。否则 $b\le\beta$ 给出
$$
         \log(8ab/f)+u_*^{64}
            \le 3+2W+6\log M+u_*^{64}\lesssim W ,
$$
其中 $W\ge M^{62}$，且 $(1+\log M)^{64}=O(M^{62})$。两列除以 $a,b$，边与价格都除以 $ab$，应用 $\mathcal P(u_*)$ 的定义，得到
$$
                    f^2\lesssim a W\mathcal P(u_*)
                                    \sum_{z\ {\rm 在此部分}}\nu_z\pi_z .
$$

## 5　链长求和

固定链，先对各层、各档、各单元和带使用柯西不等式。每个终点仅属于一档，在每层至多使用一次。其在链上支付的价格总和至多
$$
                 b_z+m\tau_\ell\le (1+N/M^4)b_z\le2b_z .
$$
起点质量之和至多 $2m+M$，故该链余边的总重为
$$
                         O\left(\sqrt{(2m+M)WB\mathcal P(u_*)}\right).
$$
二幂求和给出
$$
 \sum_{\rm 链}\sqrt{2m+M}
     \lesssim \sum_{r=1,2,4,\ldots\le N}
                       (\sqrt{N/r}+\sqrt M)
     \lesssim \sqrt N+\sqrt M\log(2N)\lesssim\sqrt N .
$$
这里 $N=M^2$ 正是为使重复的价格代价可吸收。因 $NW\le2L$，加回略去的边，把 $e/4$ 移至左边，便得 (2)。

最后对 (1) 原来的双探针表应用[相反象限归约](1646_ordering_the_price_classes_in_each_row.md#main) 第 4 节。或者 $\alpha^2\le128B$，或者交换坐标后可保留至少 $\alpha/16$ 的重量，以原价格的两倍控制全部左向射线。后者价格比不变。以 $M=u$ 代入 (2) 并用 $\mathcal P$ 的单调性即得 (1)。$\square$

<a id="english"></a>
# Reducing the price range without a logarithmic loss

**Abstract.** Conditional ordinate partitions let us replace the factor before the previous price recurrence by an absolute constant. The number of horizontal refinements is quadratic in the logarithm of the price ratio. This absorbs the cost of using several price classes within a row, even after sorting the intervals of common cells by length.

## 1. Price recurrence

Use the [bounded price function](1644_entropy_with_a_floor_from_a_bounded_price_range.md#english) and binary logarithms. Two finite planar probabilities $\mu,\nu$ give pairs $p\le z$ weights in $[0,\mu_p\nu_z]$ of total $\alpha>0$, with closed rectangle depth $S$. For positive prices of ratio at most $2^u$, $2\le u\le s$ integral, suppose $S(z\wedge w)\le b_z+b_w$ at all target meets. Put $B=\sum_z\nu_z b_z$. The function $\mathcal P(s)$ is the supremum of $\alpha^2/[B(\log(8/\alpha)+u^{64})]$ with a floor of one.

**Theorem 1.** For an absolute constant $C$,
$$
                  \mathcal P(s)\le C\mathcal P(\lceil13\log s\rceil).
$$

First consider horizontal probes $S(x,y_z)\le b_z$ for $x\le x_z$, prices of ratio at most $2^M$ with $M\ge2$ integral, and total weight $e>0$. Set
$$
 \begin{gathered}
 L=\log(8/e)+M^{64},\quad N=M^2,\quad W=\lceil L/N\rceil,\\
 \lambda=\sqrt B,\qquad \beta=2^{2W}\lambda,\qquad u_*=\lceil13\log M\rceil .
 \end{gathered}
$$
We will show $e^2\lesssim BL\mathcal P(u_*)$. The maximum depth satisfies $D\le\max b_z\le2^M B$ by moving a common point up to the lowest top side. We may assume $B<1$.

Split ties with sources first. Use $N$ refinements of equal target mass in the abscissa order, with branching $2^W$. Split the ordinate list as needed to keep the mass on every horizontal line at most $\beta$. When both orders require splitting a label take the union of their breakpoints on its mass interval. Order copies by the pieces on both axes, dividing incoming weights proportionally and preserving prices. Extend the horizontal partitions to sources in order. Every covered portion is still covered on collapsing copies and ties, and the probe maps into the original horizontal ray.

Edges never separated horizontally cost at most $2^{-NW}\le e/8$, summing the capacity bound in each row. By [Lemma 1 on common cells](1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#english) the remaining edges with no common level cost at most
$$
                       2N2^W D/\beta\le 2N2^{M-W}\sqrt B
                                           \lesssim\sqrt B .
$$
Sort the nonempty intervals $[h,j]$ into chains and layers as in Section 2 there. For each power of two $r\le N$ we have four chains and at most $N/r$ layers in total. The overall number of layers is at most $2N$.

## 2. The scan in each row

Use $Q=M^8$ and consecutive price classes $[t_\ell,Qt_\ell)$ starting at the minimum price. There are at most $M$ classes. Their target masses satisfy $t_\ell n_\ell\le B$.

In one chain of $m$ layers, scan each source row in increasing layer order. On entry to a layer let $i$ be the smallest class index seen in earlier layers, using the highest index by default. An edge is exceptional if its class $\ell$ has $\ell\ge i+2$. Fix a layer and such a current class. On each contributing row take a previous target $v_p$ attaining that row's previous minimum. It is strictly farther right and lower by the separation of the intervals, with $b_{v_p}\le t_\ell/Q$. To estimate these edges alone raise each original source ordinate to $y_{v_p}$. In a subfamily with a common point take the greatest raised ordinate and the common abscissa. Every original box covers this new point and it lies on the leftward ray of the target supplying that ordinate. Thus the new depth is at most $t_\ell/Q$.

There are at most $2NM$ such groups. Omit those with weight at most $e/(16M^3)$ at total cost at most $e/8$. In the others use the [rectangle density bound](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) with the whole source list and class $\ell$ of the target list. The logarithm after normalization is $O(L)$, so each squared weight is at most $C n_\ell t_\ell L/Q\le CBL/Q$. All exceptional edges together cost at most $e/8+O(M^3\sqrt{BL/Q})=e/8+O(\sqrt{BL})$.

In each row make one source copy per remaining layer and class pair used. In a layer at most two remaining class indices are at least the previous minimum. Charge all lower occupied indices to the decrease of that minimum. Thus all source copies in this chain have mass at most $2m+M$.

## 3. Local use of the price function

Fix a chain and class. Apply the moves and depth increments $A_k,F_k,d_k$ of [Lemma 2](1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#english) to its remaining edges. Each original edge occurs at most once. For each target of the class, even one with no incident edge, $\sum_k d_k(z)\le b_z$. The maximum depth after moving is at most $D_\ell=Qt_\ell$, again by the lowest top side.

In each cell of each layer group the values of $F_k$ into $K=M^{12}$ equal bands on $[0,D_\ell]$, assigning interior boundaries to the upper band. The width is $\tau_\ell=t_\ell/M^4$. By the [level crossing bound](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english) with axes exchanged, the edges crossing bands in one layer and class have total weight at most
$$
                          4K\sqrt{D_\ell n_\ell}\le4M^{16}\sqrt B .
$$
Here the source mass per layer and class is at most one. Over all layers and classes the cost is $O(M^{19}\sqrt B)=O(\sqrt{BL})$.

In one band of one cell take all targets there of this class and all source copies moved into it. Let $a,b$ be the source and target masses and $f$ the weight within the piece. The source moves are fixed per layer, so source lists are disjoint within a layer and class. At every meet of two targets of the piece, the depth there is at most $\tau_\ell+d_k(z)+d_k(w)$. Thus the new prices $\pi_z=\tau_\ell+d_k(z)$ suffice. Their ratio is at most $1+K\le2^{u_*}$.

Omit pieces with $f\le a\lambda/M^6$, at total cost at most $2NM\lambda/M^6$. Otherwise $b\le\beta$ gives
$$
     \log(8ab/f)+u_*^{64}
         \le 3+2W+6\log M+u_*^{64}\lesssim W ,
$$
since $W\ge M^{62}$ and $(1+\log M)^{64}=O(M^{62})$. Divide the lists by $a,b$ and both the weights and the prices by $ab$. The definition gives
$$
                   f^2\lesssim a W\mathcal P(u_*)
                                       \sum_{z\ {\rm in\ piece}}\nu_z\pi_z .
$$

## 4. Summing the chains

In one chain sum by Cauchy over layers, classes, cells and bands. A target belongs to a single class and occurs at most once per layer. It pays at most $b_z+m\tau_\ell\le(1+N/M^4)b_z\le2b_z$ in the chain. The total source mass is at most $2m+M$. Thus the remaining weight in the chain is $O(\sqrt{(2m+M)WB\mathcal P(u_*)})$. Finally
$$
 \sum_{\rm chains}\sqrt{2m+M}
    \lesssim\sum_{r=1,2,4,\ldots\le N}(\sqrt{N/r}+\sqrt M)
    \lesssim\sqrt N+\sqrt M\log(2N)\lesssim\sqrt N .
$$
The choice $N=M^2$ absorbs the repeated cost of the price classes. Since $NW\le2L$, adding the discarded terms and absorbing $e/4$ proves the horizontal assertion.

For the original two-probe table use the [opposite-quadrant argument](1646_ordering_the_price_classes_in_each_row.md#english) of Section 4. Either $\alpha^2\le128B$ or, possibly exchanging axes, we retain weight at least $\alpha/16$ with all horizontal probes controlled by twice the given prices. The ratio is unchanged. Take $M=u$ and use monotonicity of $\mathcal P$ to obtain the theorem. $\square$
