# 1703　平面弱网上界的二重对数因子降到次幂以下

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [上界归约](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) · [原上界](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#main) · [生成](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main) · [代数模型](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 对任意有限支撑平面概率，令 $R\ge2$，$T=\lceil\log_2(2R)\rceil,\ b=\log(2T),\ c=1+\log(2+b)$。对全部凸集可取大小至多
$$
          \boxed{R^{3/2} T^{-1/2}\exp(C\sqrt c)}                    \tag{1}
$$
的弱 $1/R$ 网，$C$ 为绝对常数。特别地，对任一 $\epsilon>0$ 可取 $O_\epsilon(R^{3/2}(\log R)^{-1/2}(\log\log R)^\epsilon)$。主幂仍为 $3/2$。

沿用 [1694](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) 的符号，在其式 (3) 取
$$
                   z=\sqrt T\exp(-C_0\sqrt c),\qquad
                   \Delta=c_2 z^{-2/3}.
$$
固定充分大的 $C_0$。对充分大的 $R$ 有 $1\le z\le\sqrt T$，故该篇第 1 至 4 节到式 (7) 给出所需双向割线图，$m=\sqrt R$，两侧各 $m^{3+o(1)}$ 个顶点，旗数至少为两侧大小乘积的 $2/3$ 次方乘 $\Delta$，每个两侧比例为 $x,y$ 的矩形内旗比例至多 $(xy)^{11/20}$。置 $M=\Delta^{-3}=O(z^2)$。下文在一个远小于整图的子图上确定代数模型，再从它读出其余坐标。

## 1　在中间尺度取只有一个密度条件的子图

令 $s=\lceil T^c\rceil$。按 [1686 定理 2](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) 的外层切分，最底尺度改为 $s$，向上依次取 $5/4$ 次幂。因为 $s=(1/\Delta)^{\omega(1)}=m^{o(1)}$，该切分及同时剥离适用。取一条余边所在的嵌套块。最底块顶点数 $n_0\le C s^3$、边数除以顶点数 $d_0\ge c_3\Delta s$，且 $n_0/d_0^3\le C M$。该块的任一侧只要已知至少 $s^{2.7}$ 个顶点，就可按 1686 第 2 节逐级生成整图，额外轮数 $O(1+\log\log m)=O(b)$。

在此块内最大化 $e(W)/|W|^{11/10}$，得诱导图 $H$。写 $n=|H|,\ d=|E(H)|/n,\ x=n/n_0$。由最大性和割线界，
$$
 d\ge d_0 x^{1/10},\qquad
          n/d^3\le (n_0/d_0^3)x^{7/10}\le CM,\qquad
          n\gtrsim d^3 .                                            \tag{2}
$$
第三式中 $d\to\infty$，这先由 $x\ge1/n_0$ 知道。故 $x^{7/10}\gtrsim1/M$。于是 $n=s^{3+o(1)},\ d=s^{1+o(1)}$，即使缩小也保持 (2) 的费用。由最大性，最小度至少 $d$，比例 $u$ 的顶点至多含 $u^{11/10}$ 比例的边。

取 $Z=\log_2(2n)=O(bc)$，$Y=\log_2(2Z)=O(c)$，有 $d\ge 2 Z^{100}$。由 [1702](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main)，生成 $H$ 可取种子数 $S$ 和轮数 $h$ 满足
$$
            S(1+h)\le CM\exp(C\sqrt c),\qquad h\le b^{O(1)}.          \tag{3}
$$
两种清单均满足。$H$ 的较大侧已超过所需 $s^{2.7}$ 个。

## 2　刚性也在这个尺度上取得

记合并后的误差为 $\tau'\le4\min(1,H_-)e^{-G/2}$，取 [1694](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) 的 $\mathcal B=16m^6/\xi$。任意固定 $C$ 均有
$$
                       b^C\log\mathcal B=o(G).                       \tag{4}
$$
这使用合并前选取的坐标及间距余量。以下只在 $H$ 内选择方程。

为使用 [1655 定理 1](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main)，先在 $H$ 内选一张满足双侧比例界的图。删掉度数超过 $sL$ 的顶点，其中 $L=s^{o(1)}$ 足够大。具体可取 $L=(1+s^4/|E(H)|)^2\log(2s)$。高点数至多 $O(s^3/L)$，其相接边数由割线界至多 $O(s^4/L^{2/3}+s^3)=o(|E(H)|)$。对余图最大化 $e/(uv)^{11/20}$，$u,v$ 为两侧大小，得 $H'$。比值至少 $s^{7/10-o(1)}$。同时由最大度和割线界
$$
 \frac{e}{(uv)^{11/20}}
 \le C(uv)^{7/60}
       +C\,\frac{\min(u+v,sL\min(u,v))}{(uv)^{11/20}} .
$$
第二项至多 $s^{1/2+o(1)}$，因为 $\min(u+v,sL\min(u,v))\le\sqrt{2sLuv}$。故 $uv\ge s^{6-o(1)}$，两侧均为 $s^{3+o(1)}$，边数为 $s^{4+o(1)}$。这里删高点只为取 $H'$，生成仍用完整的 $H$。

在 $H'$ 上用 1655，取 $\omega=\xi/4$，邻居重数为一。标架来自 $H'$ 的四个实际点，变换正逆均有 $\mathcal B^{O(1)}$ 界。把同一标架用于 $H$，每个标号固定原有最大模分量为一。$H'$ 已知比例为 $n^{-o(1)}$，由 [1702 第 4 节](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main) 的根增长计算，在 $H$ 中 $O(Y)$ 轮即可全知。该计算只需初始比例远大于 $1/d$ 且负对数为 $O(Z)$。故以 $f$ 记 $H$ 的全部旗方程，在原归一坐标 $z^0$ 有
$$
       \|w\|_\infty\le \mathcal B^{O(Y)}\|Df(z^0)w\|_\infty .
$$
事实上在 $H'$ 上由 1655 已有此界。向外每轮把两个已知邻居代入两条旗微分，解出新顶点的两个坐标变化，行列式模至少 $\mathcal B^{-O(1)}$，同 1687 式 (3) 后的间距和叉积分量估计。此步传播只证明左逆估计，不增加 (3) 的代数清单深度。

## 3　长清单只影响最后一个读数

按 1687 第 3 节在 $H$ 上取 (3) 的清单，把四个标架点直接放作常数。自由种子坐标数 $r\le2S$。用归一化叉积代入 $f$，拉回左逆，选绝对行列式最大的 $r$ 行，取附近的正则根。式 (4) 使该篇的导数、左逆和压缩映射界都适用，移动量至多 $\mathcal B^{b^{O(1)}}\tau'$。$r=0$ 直接使用清单。随后按第 1 节把全部标号读出。额外 $O(b)$ 轮各付 $\mathcal B^{O(1)}$ 的误差放大，故回到原图的总移动量仍至多 $H_-e^{-G/3}$。

代数估计时，清分母的 $r$ 个方程次数及对数系数和至多 $q=2^{O(1+h)}$。待测三点行列式的分子分母则至多 $Q=2^{O(1+h+b)}$，取 $Q\ge q$。用 1687 第 4 节的幂次形变，次数取 $q+1$（取整 $q$）。乘法矩阵阶数为 $(q+1)^r$。对待测多项式，初始总次数至多 $rq+Q$，每步替换至少降一次，故清去形变参数分母后矩阵项的对数系数和至多 $O((rq+Q+1)(q+1))$。取特征多项式后剥去公共最低幂、令参数归零并用双向根界，正则根处非零读数的模至少 $\exp(-W)$，其中
$$
 \begin{aligned}
 \log W
 &\lesssim 1+r\log(q+1)+\log((r+1)Q)\\
 &\lesssim S(1+h)+1+h+b
 \ \le CM\exp(C\sqrt c)+b^{O(1)}=o(T).
 \end{aligned}                                                       \tag{5}
$$
最后一步由 $M=O(T\exp(-2C_0\sqrt c))$，固定 $C_0$ 充分大。关键是额外 $O(b)$ 轮只在 $\log Q$ 中出现。若标架内改用模型处最大分量归一，只多常数倍。

于是 $W=m^{o(1)}$。由 [1694 第 4 节](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) 的同一中段三点，归一行列式仍非零且模至多 $\exp(-G/2)$，与 $G\ge m^{1-o(1)}$ 矛盾。其第 5 节的费用 $O(m^3/z)$ 及归纳保持，得到 (1)。$\square$

<a id="english"></a>

# A subpower of the double logarithm in the planar weak net upper bound

**Theorem.** For every finitely supported planar probability, all convex sets admit a weak $1/R$ net of size (1), with $T=\lceil\log_2(2R)\rceil$, $b=\log(2T)$ and $c=1+\log(2+b)$. In particular any fixed positive power of $\log\log R$ suffices beside $R^{3/2}/\sqrt{\log R}$.

**Proof.** Use [1694](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) with $z=\sqrt T\exp(-C_0\sqrt c)$ and $\Delta=c_2 z^{-2/3}$. Through its (7) only $1\le z\le\sqrt T$ is needed. With $m=\sqrt R$, this gives a two-sided secant graph with side sizes $m^{3+o(1)}$, edge count at least $\Delta$ times the product of sizes to power $2/3$, and edge fractions at most $(xy)^{11/20}$ on rectangles of side fractions $x,y$. Write $M=\Delta^{-3}=O(z^2)$.

Apply the outer nested cuts in [1686, Theorem 2](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) starting at $s=\lceil T^c\rceil=(1/\Delta)^{\omega(1)}=m^{o(1)}$. Follow a surviving edge. The bottom block has $n_0\le Cs^3$ vertices, ratio of edges to vertices $d_0\ge c_3\Delta s$, hence $n_0/d_0^3\lesssim M$. From $s^{2.7}$ known vertices on either side of this block, the growth argument there reads the full graph in $O(b)$ further rounds.

Within the bottom block maximize $e(W)/|W|^{11/10}$, obtaining $H$. Its vertex count $n$ and edge-to-vertex ratio $d$ obey (2) by maximality and the incidence bound. Indeed $x\ge1/n_0$ already implies $d\to\infty$, so $n\gtrsim d^3$ gives $x^{7/10}\gtrsim1/M$. Thus $n=s^{3+o(1)}$ and $d=s^{1+o(1)}$. All vertex fractions $u$ span at most edge fraction $u^{11/10}$. With $Z=\log_2(2n)=O(bc)$ and $Y=\log_2(2Z)=O(c)$ we have $d\ge2Z^{100}$. Either schedule of [1702](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main) gives (3). The larger side of $H$ exceeds $s^{2.7}$ vertices.

It remains to prove a left inverse estimate on this same $H$. The error and coordinate bounds inherited from 1694 are $\tau'\le4\min(1,H_-)e^{-G/2}$ and $\mathcal B=16m^6/\xi$, satisfying (4). To find a subgraph $H'$ for [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main), delete vertices of degree above $sL$ with $L=(1+s^4/|E(H)|)^2\log(2s)=s^{o(1)}$. By the incidence bound the incident edges number $O(s^4/L^{2/3}+s^3)=o(|E(H)|)$. Maximize $e/(uv)^{11/20}$ on the remainder with side sizes $u,v$. Its value is at least $s^{7/10-o(1)}$. The displayed bound in Section 2 follows by combining the incidence and degree bounds. Its second term is at most $s^{1/2+o(1)}$ by a geometric mean. Hence $uv\ge s^{6-o(1)}$ and $H'$ has both sizes $s^{3+o(1)}$ and $s^{4+o(1)}$ edges.

Apply 1655 on $H'$ with $\omega=\xi/4$ and multiplicity one. Use its four actual frame points for all of $H$ and normalize each label in an original largest component. Both frame transformations have norm $\mathcal B^{O(1)}$. The known fraction from $H'$ is $n^{-o(1)}$. The final argument of 1702 applies since this is much larger than $1/d$ and its negative log is $O(Z)$. It propagates to all of $H$ in $O(Y)$ rounds. Each pair of known neighbors gives a two-coordinate linear system for the differential, with determinant bounded below in modulus by $\mathcal B^{-O(1)}$ as in [1687](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main). For the flags $f$ of $H$ this proves $\|w\|_\infty\le\mathcal B^{O(Y)}\|Df(z^0)w\|_\infty$. This propagation is only used for the differential.

Now use the generation list (3) of the full $H$, taking frame points as constants. There are $r\le2S$ free seed coordinates. Substitute normalized cross products into $f$, pull back the left inverse, select $r$ rows of largest absolute determinant and take a nearby regular root as in Section 3 of 1687. For $r=0$ use the list directly. By (4) the displacement is at most $\mathcal B^{b^{O(1)}}\tau'$. Reading the rest of the graph in $O(b)$ further rounds still gives displacement at most $H_-e^{-G/3}$ in the original chart.

Only the final readings require the longer list. The cleared equations have degrees and log coefficient norms at most $q=2^{O(1+h)}$, taken integral. The numerator and denominator for a tested determinant have bounds $Q=2^{O(1+h+b)}\ge q$. Deform by powers of degree $q+1$ as in 1687. The multiplication matrix has size $(q+1)^r$. Starting degrees are at most $rq+Q$, with each reduction decreasing total degree. Thus after clearing the parameter denominators the log coefficient norms of entries are $O((rq+Q+1)(q+1))$. Remove the common lowest parameter power from the characteristic polynomial and specialize to zero. Regular continuation and two-sided root bounds give (5), using $M=O(T\exp(-2C_0\sqrt c))$ and sufficiently large fixed $C_0$. Changing to largest components at the model costs a constant factor.

Hence $W=m^{o(1)}$. The same middle triple as in Section 4 of 1694 gives a nonzero normalized determinant of modulus at most $\exp(-G/2)$, impossible since $G\ge m^{1-o(1)}$. The cost and induction in Section 5 there are unchanged at $O(m^3/z)$, proving (1). $\square$
