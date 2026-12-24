# 1147　按叶数平分每批蓝并，得到常面数旧格的全部固定阶矩

2026-12-24 UTC · [原操作](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#bank) · [实际宽度](1115_the_total_leaf_price_at_the_actual_width_and_maximal_extension_of_a_batch.md#main) · [截停](1121_stopping_the_priority_sweep_at_an_arbitrary_rate_bounds_both_ends.md#early) · [分段图](1125_a_linear_sum_of_squares_for_pairs_below_any_spliced_roof.md#side) · [外侧计价](1126_the_actual_exterior_prices_of_all_internal_blue_lines_over_every_insertion.md#exterior) · [English proof](#english)

<a id="main"></a>

## 1　为重新合并先切成常面数体

三维，按 1066 在参数 $u$ 作几何抽样，$q=u/n$。写
$$
 N=u^2+mq^3,\qquad A=\mathcal A(u),\qquad L_*=1+\log(2+A).
$$
下文的非真闭权为 $q+{\bf1}_{i\in L}$，$L$ 不带下标时是标记表。每批蓝并用实际叶数 $h_K$，将有序叶表从中间分成两段，递归到单叶。每个内部节点把两孩子合并成一块，按 629 用常数只常面数凸体。红拆仍按原操作，省去零体积。所有这些旧格组成 $\mathcal P_*$，在时刻 $t$ 以前的部分记 $\mathcal P_{\le t}$，同一批一起进入。

用 $a^\circ_P,x^\circ_P$ 计实际原片、实际原边进开格的标号数乘 $q$。**定理 1。** 对每个固定整数 $j\ge0$ 及 $0<t\le1$，
$$
 \boxed{\begin{split}
  \mathbb E\sum_{P\in\mathcal P_*}(1+a_P^\circ)^j
                         &\le C_j N L_*^{\,j+1},\\
  \mathbb E\sum_{P\in\mathcal P_{\le t}} x_P^\circ
                         &\le C N t^{1/8}.
 \end{split}}                                                     \tag{1}
$$
这一树形可以与 839 用于证明 1115 的延长树不同。这里只取延长树已经给出的整批及叶表的估计，并不要求新树的各区间满足延长条件。

<a id="lists"></a>

## 2　只计真正撤去的分界

每个实际宽度档 $W$，红拆数、蓝批叶数的期望都至多 $C\min(N,u^2 A/W)$，见 1118 第 4 节。红拆用 1115 的旧图和 1072 的两孩子入边价，蓝批用 1115 的整批 $d_K=\omega(V_K)$、$x_K$ 及 $h_K e^{c x_K}$。这些量所需的指数矩每档总计 $O(N)$。按宽度求和，用 Cauchy 将指数减半并乘上数量上界的平方根，得到
$$
 \mathbb E\sum_K(e^{c' d_K}+h_K e^{c'x_K})=O(N L_*)              \tag{2}
$$
以及红拆对应的式子。这里 $K$ 只取蓝并整批。

在蓝批的 $h_K-1$ 道**实际撤线** $\lambda$ 上，按 1125 以整批两条红侧定义 $P_{K\lambda}$。这些线是 1126 的内部蓝线的一部分，故
$$
  \mathbb E\sum_{K,\lambda} e^{c P_{K\lambda}}\le C u^2 A,\qquad
  \mathbb E\sum_K (h_K-1)\le C N L_* .
$$
在 $C_j L_*$ 截断，大值用半指数矩，取 $C_j$ 充分大。于是对任意固定正整数 $j$，
$$
          \mathbb E\sum_{K,\lambda} P_{K\lambda}^{\,j}
                           \le C_j N L_*^{\,j+1}.                \tag{3}
$$
这里没有把所有未撤的换面也当作叶表分点。

<a id="depth"></a>

## 3　同一深度合计一次底弦和原边

固定一批。在新树的任一深度，取仍有后代或恰在此层的各区间。较早结束的叶子补在空位上，使其形成分段；下式左侧只数真正处于该深度的节点。设所用分界为 $\Lambda$。由 1125 第 2、3 节，对 $j\ge1$，
$$
   \sum_{I\text{ 在本层}}\omega(V_I)^j
      \le C_j\left(d_K^j+x_K^j+
                      \sum_{\lambda\in\Lambda}P_{K\lambda}^j\right).
                                                                    \tag{4}
$$
为说明幂次，底弦接触、侧面原边和分段下图原边接触，各自先按所有段合计，分别是 $O(d_K)$ 或 $O(x_K)$，用 $\sum z_i^j\le(\sum z_i)^j$。竖边及横线则每段至多两端且每端最多供两段，逐项取幂。这样没有给 $d_K$ 乘上该层的节点数。

令 $D=\lceil\log_2 h_K\rceil$。在深度 $d$ 被用作二分点的撤线，至多在随后 $D-d$ 层出现，包括使用较早结束的叶补齐的层。以 $m_\lambda$ 计该重数，有
$$
  \sum_\lambda m_\lambda^2\le\sum_{d=0}^{D-1}2^d(D-d)^2\le C h_K .
$$
所以 (4) 合计的端价按 Cauchy 至多为
$$
 C_j\left(\mathbb E\sum_K h_K\right)^{1/2}
       \left(\mathbb E\sum_{K,\lambda}P_{K\lambda}^{\,2j}\right)^{1/2}
                   \le C'_j N L_*^{\,j+1}.                       \tag{5}
$$
底弦及原边在每批重复 $D+1$ 次，按 $(D+1)^2\le C h_K$、(2) 和 Cauchy 只需 $O_j(N L_*)$。

<a id="mass"></a>

## 4　开体命中和提前截停

对一次二并，进入其开层的片可从命中点追到两个孩子图之一或到原边，见 629。具体地，取母图在投影处达到的仿射上支撑，向一个片平面高于该支撑的母角走。两孩子拼成的上图在该角取真值，进入点在上图下方。若先遇原边，该点属于母区间的完整层。故每步的片量不超过两孩子图价之和加 $x_K$。一张孩子图只供一步，$x_K$ 即使每个内部节点都用也由 (2) 的 $h_K e^{c'x_K}$ 支付。红拆用 1118 第 2 节。全部开部避开真面，非真闭权支配 $q$。结合 (4)、(5) 得 (1) 第一式，零次由旧格数量直接给出。

对原边量要另计。在同层分段中，把每段四角图接起来得凹图 $G$。高于 $G$ 且低于真上沿 $U$ 的一条原边至多有两个开区间，因为低于 $U$ 的部分是区间，再去掉不高于 $G$ 的区间。各内部分界上 $G=U$，故每段开区间只进一个子层。每一根原边在这一深度只给常数次进入。同一标号三条边，故每批只需
$$
                      C(1+\log h_K)x_K .                          \tag{6}
$$
红拆用 1114 的两孩子，仍只需常数倍。

按 1121 第 2 节，早于 $t$ 的蓝根及红拆孩子的 $x$ 合计期望至多 $C N t^{3/8}$。对全部蓝根用同档的两个界插值。对任意固定 $0<\beta<1$，逐档有
$$
 \begin{aligned}
   \mathbb E\sum_{K:\ w_K\in[W,2W)}(1+\log h_K)^2 x_K
   &\le C_\beta\mathbb E\sum_K h_K^{1/2}x_K\\
   &\le C_\beta
      \left(\mathbb E\sum_K h_K x_K\right)^{1/2}
      \left(\mathbb E\sum_K x_K\right)^{1/2}
      \le C_\beta N W^{-\beta/2}.
 \end{aligned}
$$
右边所有求和均限同一档，使用 1115 和 1114 式 (2)。二进求和为 $O(N)$。最后在 (6) 用上述界与早期一阶矩再作 Cauchy，得到 $O(N t^{3/16})$，足以给出 (1) 第二式。$\square$

<a id="english"></a>

## English proof

Use a balanced binary tree on the actual leaves of each blue batch. The extension tree is only needed for the already established root estimates. Note 1126 controls prices at all interior switches, whereas only the removed dividers are used here. Truncation at a large multiple of $L_*$ yields (3). At one tree depth, sum the bottom and rim terms before taking powers and charge each divider twice. Its squared multiplicity over depths sums to $O(h_K)$ over the dividers of a batch. Cauchy gives (5). A face meeting a binary layer reaches a child graph or a physical rim. This proves all the stated fixed moments.

At a given depth a straight rim has at most two intervals between the spliced concave graph and the true roof, each in a single subinterval. Hence the entire batch costs (6). Interpolation of the first rim moment with the leaf-weighted moment makes the logarithm squared summable over width bands. Another Cauchy estimate with early arrival proves (1).
