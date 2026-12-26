# 1647　平面凸集弱网的第五重迭代对数

2026-12-26 UTC · 手册第 2 问 · [降参不等式](1646_ordering_the_price_classes_in_each_row.md#main) · [参数树与弱网](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) · [平面下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>
## 1　上界

对 $R\ge1$，记 $f_2(R)$ 为任意有限支撑平面概率的最小弱 $1/R$ 网大小的上确界。刺点可取全平面的点，要求刺中所有质量至少 $1/R$ 的凸集。对数以二为底，令 $l_0(t)=t$，$l_{i+1}(t)=\log(2l_i(t))$。固定次数的 $l_i$ 在无穷处与通常的迭代对数渐近相等。

**定理 1。** 对任意固定整数 $a\ge0$ 和 $\eta>0$，
$$
 f_2(R)\lesssim_{a,\eta}
 R^{3/2}l_1(R)
 \sqrt{l_2(R)\left(\prod_{i=0}^{a-1}l_{5+2i}(R)\right)
                         l_{5+2a}(R)^{1+\eta}}.                      \tag{1}
$$
空乘积为一。例如取 $a=1,\eta=1$ 得到
$$
            f_2(R)\lesssim R^{3/2}l_1(R)\sqrt{l_2(R)l_5(R)}\,l_7(R).
$$
相对于[第四重迭代对数的界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)，上式之比趋于零。主幂仍为 $3/2$。

## 2　递推和单端坐标熵

为缩短公式记
$$
              g_b(t)=\left(\prod_{i=0}^{a-1}l_{b+2i}(t)\right)
                              l_{b+2a}(t)^{1+\eta}.
$$
由[有限价格比归约](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main)和[行内排序](1646_ordering_the_price_classes_in_each_row.md#main)，存在绝对常数 $A,c$ 使
$$
              \mathcal P(s)\le A l_1(s)\mathcal P(\lceil c l_2(s)\rceil).
$$
先证 $\mathcal P(s)\lesssim_\eta l_1(s)^{1+\eta}$。取 $s$ 充分大，则 $v=\lceil c l_2(s)\rceil<s$ 且 $A l_1(v)^{1+\eta}\le l_1(s)^\eta$。在有限初段用 $\mathcal P(s)\lesssim 2^s$，其后直接归纳。再把递推显式代入 $a$ 次，得
$$
                            \mathcal P(s)\lesssim_{a,\eta} g_1(s).
$$
这里只取固定次数。把每次输入乘固定常数或作取整，对后面的固定次迭代对数至多造成常数倍影响。

现在对任意两个有限平面概率列 $\mu,\nu$ 和乘积上限内的边权，设总重为 $\alpha>0$，以两端为对角的闭轴平行矩形最大深度为 $D$。笔记 1644 定理 1 的第二式给出
$$
                    \alpha^2\lesssim_{a,\eta}
                   D(1+H(\mu_x))\,g_4(1/\alpha).                     \tag{2}
$$
允许交换端点和坐标轴。尤其该式只对一个端点列的一条坐标收取熵。

## 3　从前缀到参数树

沿用[笔记 1472](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) 的前缀标记和树标记模型。对总重 $U$、门槛 $w\le U$ 的前缀问题，(2) 给出
$$
                O_{a,\eta}\big((U/w)(1+H_t)g_4(U/w)\big)
$$
个标记，其中 $H_t$ 是记录的到达时间熵。确切地说，把一个方向的记录归一化时保留全列，以查询和质量 $w/(2U)$ 的合格子权为测试。任意测试分布给出 (2) 中的表。有限极小极大给出一个共同刺点概率，若有质量 $w/(2U)$ 的合格记录其矩形概率均低于
$$
                c_{a,\eta}\,{w/U\over (1+H_t)g_4(U/w)},
$$
就在这些记录上取测试而矛盾。用矩形的线性弱网，反向再做一次。这里 $g_4(2t)=O_{a,\eta}(g_4(t))$。

在有 $s$ 个标号的参数树上，按笔记 1472 引理 2 处理质量至少 $sq$ 的路径。对质量在 $[q,sq)$ 内的路径，质量小于 $q$ 的批次仍用总重界，其他批次在同一表上应用上述前缀估计。顶端质量为 $M$、批次质量为 $u_i$ 时，费用至多
$$
        C_{a,\eta}g_4(s)\sum_i{u_i\over q}
                        \left(1+\log{M\over\max(q,u_i)}\right).
$$
每条记录在下一路径所属的批次含上一条路径的顶端子树，故对数差可相加，累计至多 $\log s$。质量层只有 $O(l_1(s))$ 个。树标记总数为
$$
                        O_{a,\eta}((U/q)l_1(s)g_4(s)).               \tag{3}
$$

## 4　几何递推

在[平面归约](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english)中，以 (3) 代替引理 2a，在引理 2b 和 6 中取 $D(s)^2=l_1(s)g_4(s)$。引理 3–5 不用这个系数。令
$$
 T=\lceil l_1(R)\rceil,\quad E=\sqrt{l_1(T)g_4(T)},\quad
 s=2^{\lceil\log(MT^3)\rceil},\quad r=\lceil\sqrt R\,E\rceil .
$$
这里 $M$ 是固定的划分常数。$s\le r$ 对充分大的 $R$ 成立，且 $D(s)^2=O_{a,\eta,M}(E^2)$。如笔记 1472 的末段，非递归代价为
$$
     O_{a,\eta,M}\left(RrT+r^2+R^{5/4}+{R^2 T E^2\over r}\right)
                        = O_{a,\eta,M}(R^{3/2}TE).
$$
两类子问题分别是 $B$ 个参数 $200R/B$、$Bs$ 个参数 $2CTR/(Bs)$ 的调用。由 $TE$ 单调，其相对系数至多 $200^{3/2}/\sqrt B$ 和 $(2C)^{3/2}/\sqrt{BM}$。按原归约的次序先取足够大的 $B$，再定 $C$，最后取足够大的 $M$，使两项各小于 $1/4$。有界参数用二次界初始化，等权复制、一般位置扰动与有限概率逼近同原归约。由 $l_1(T)g_4(T)\lesssim_{a,\eta}l_2(R)g_5(R)$，得到 (1)。

该证明只使用双探针的有限价格比估计。它没有给出[假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) 所要求的统一常数，也没有确定[手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)的紧阶。

<a id="english"></a>
# A fifth iterated logarithm for planar weak nets

**Abstract.** The grid and price estimates improve the unrestricted planar upper bound. The fourth iterated logarithm under the square root can be replaced by the fifth times a factor smaller than every fixed positive power of the fifth.

## 1. Statement

Let $f_2(R)$ be the supremum, over finitely supported planar probabilities, of the minimum number of arbitrary points meeting every convex set of mass at least $1/R$. Use binary logarithms, $l_0(t)=t$ and $l_{i+1}(t)=\log(2l_i(t))$. For fixed integer $a\ge0$ and $\eta>0$ put
$$
                  g_b(t)=\left(\prod_{i=0}^{a-1}l_{b+2i}(t)\right)
                                   l_{b+2a}(t)^{1+\eta}.
$$

**Theorem 1.** For each such $a,\eta$,
$$
           f_2(R)\lesssim_{a,\eta}
              R^{3/2}l_1(R)\sqrt{l_2(R)g_5(R)}.                     \tag{4}
$$
For instance $a=1,\eta=1$ gives $R^{3/2}l_1(R)\sqrt{l_2(R)l_5(R)}\,l_7(R)$ up to an absolute factor. This is little-oh of the [previous bound](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english). The leading power is unchanged.

## 2. Entropy

By [the bounded-price reduction](1644_entropy_with_a_floor_from_a_bounded_price_range.md#english) and [row ordering](1646_ordering_the_price_classes_in_each_row.md#english),
$$
                  \mathcal P(s)\le A l_1(s)\mathcal P(\lceil c l_2(s)\rceil)
$$
with absolute constants. First $\mathcal P(s)\lesssim_\eta l_1(s)^{1+\eta}$. Indeed for all sufficiently large $s$, the integer $v=\lceil c l_2(s)\rceil$ is smaller and $A l_1(v)^{1+\eta}\le l_1(s)^\eta$. Induct from the finite initial range, using $\mathcal P(s)\lesssim 2^s$ there. Expanding the recurrence another fixed $a$ times gives $\mathcal P(s)\lesssim_{a,\eta}g_1(s)$. Fixed multipliers and rounding affect subsequent fixed iterates by at most constant factors.

For any two finite planar probability lists $\mu,\nu$ with product-bounded pair weights of total $\alpha>0$ and maximum closed rectangle depth $D$, the second estimate of Theorem 1 of Note 1644 therefore gives
$$
                     \alpha^2\lesssim_{a,\eta}
                          D(1+H(\mu_x))g_4(1/\alpha).
$$
Either coordinate of either list can pay the entropy.

## 3. Prefixes, trees and the planar recurrence

Use the prefix and tree models of [Note 1472](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english). With total record weight $U$, threshold $w\le U$ and arrival-time entropy $H_t$, the number of prefix marks is
$$
                     O_{a,\eta}((U/w)(1+H_t)g_4(U/w)).
$$
For one orientation take the entire normalized record list and test a query together with eligible subweights of mass $w/(2U)$. Every law on tests gives the preceding rectangle inequality. Finite minimax yields a common point distribution. Eligible mass $w/(2U)$ on boxes of probability below $c_{a,\eta}(w/U)/((1+H_t)g_4(U/w))$ would give a contradicting test. Use a linear weak net for rectangles and repeat for the other orientation, using $g_4(2t)=O_{a,\eta}(g_4(t))$.

In the parameter tree with $s$ labels use Lemma 2 of Note 1472 unchanged on paths of mass at least $sq$. On each path in the range $[q,sq)$ use the total-weight estimate on batches smaller than $q$ and the new prefix estimate on the others as one list. For top mass $M$ and batch masses $u_i$ the cost is at most
$$
           C_{a,\eta}g_4(s)\sum_i (u_i/q)
                              (1+\log(M/\max(q,u_i))).
$$
The next batch of a record contains the preceding top subtree. Thus the logarithmic drops of one record sum to at most $\log s$, across $O(l_1(s))$ mass levels. The tree bound becomes $O_{a,\eta}((U/q)l_1(s)g_4(s))$.

In [the planar reduction](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) use this bound in place of Lemma 2a, setting $D(s)^2=l_1(s)g_4(s)$ in Lemmas 2b and 6. Lemmas 3–5 do not use this coefficient. Put
$$
 T=\lceil l_1(R)\rceil,\quad E=\sqrt{l_1(T)g_4(T)},\quad
 s=2^{\lceil\log(MT^3)\rceil},\qquad r=\lceil\sqrt R\,E\rceil .
$$
Here $M$ is a fixed partition constant. Eventually $s\le r$ and $D(s)^2=O_{a,\eta,M}(E^2)$. As in Note 1472 the nonrecursive cost is
$$
 O_{a,\eta,M}\left(RrT+r^2+R^{5/4}+R^2 T E^2/r\right)
                         = O_{a,\eta,M}(R^{3/2}TE).
$$
The two recursive terms use $B$ calls at $200R/B$ and $Bs$ calls at $2CTR/(Bs)$. By monotonicity of $TE$ their relative coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. In the order of the reduction choose $B$ large, then $C$, then $M$ large enough that each contribution is below $1/4$. Start with the quadratic bound at bounded parameters and use replication, perturbation and approximation as in the reduction. Since $l_1(T)g_4(T)\lesssim_{a,\eta}l_2(R)g_5(R)$ this gives (4). $\square$

The argument uses only bounded price ranges. The uniform constant in [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) and the sharp order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remain open here.
