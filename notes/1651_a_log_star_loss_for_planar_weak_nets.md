# 1651　平面凸集弱网上界中的迭代对数次数

2026-12-26 UTC · 手册第 2 问 · [价格递推](1650_reducing_the_price_range_without_a_logarithmic_loss.md#main) · [前缀与参数树](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>
## 1　统一的余因子

令 $f_2(R)$ 是在所有有限支撑平面概率上，击中质量至少 $1/R$ 的全部凸集所需最少点数的上确界。刺点位置任意。取二进对数，$\log^* t$ 是对 $t\ge1$ 反复取对数直到首次不大于一所需的次数。写 $L(t)=\log(2t)$。

**定理 1。** 存在绝对常数 $A>1$，使 $G(t)=A^{\log^*t}$ 满足
$$
                  f_2(R)\lesssim R^{3/2}L(R)
                               \sqrt{L(L(R))G(R)} .                  \tag{1}
$$
其中 $G$ 比任意预先固定次数的迭代对数的任意正幂都慢。这个结论改进了[五重对数界](1647_a_fifth_iterated_logarithm_for_planar_weak_nets.md#main)。$G$ 仍会增长，$R$ 的幂次与[下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) 仍有差距。

令 $v(s)=\lceil13\log s\rceil$。充分大时 $v(s)<s$ 且 $v(v(s))\le\log s$。由[笔记 1650](1650_reducing_the_price_range_without_a_logarithmic_loss.md#main) 连用两次和 $\mathcal P$ 的单调性，在代价 $C^2$ 下可把参数从 $s$ 降至至多 $\log s$。在有限初始段用 $\mathcal P(s)=O(2^s)$，取 $A\ge\max(2,C^2)$ 即有 $\mathcal P(s)=O(G(s))$。对一切固定 $a,b>0$，充分大时 $at^b\le2^t$，所以 $G(at^b)\le A G(t)$。当 $m=\log^* t$ 趋于无穷时，任何固定 $j$ 次对数都超过高度为 $m-j-1$、从一开始的二幂塔，故 $G(t)=o((\log^{(j)}t)^\eta)$ 对任意固定 $\eta>0$ 成立。

[单侧熵归约](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) 的第二式立即给出
$$
                       \alpha^2\lesssim D(1+H(\mu_x))G(1/\alpha).       \tag{2}
$$
这里两列概率之间的边权不超过两端概率之积，总重 $\alpha>0$，闭矩形最大深度 $D$，允许所有朝向。任一列任一坐标的熵都可使用。

## 2　前缀与树

用[笔记 1472](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) 的前缀和树模型。总记录权重 $U$，前缀阈值 $0<w\le U$，到达时刻的熵 $H_t$。在固定一个标签方向后，把记录的时刻和切口作为一端，询问的截止时刻和锚标签作为另一端。用全记录概率及每次询问选取的 $w/(2U)$ 子权重作有限极小极大。由 (2)，有共同的刺点概率，使每个询问中矩形所得概率低于
$$
                 \frac{c w}{U(1+H_t)G(U/w)}
$$
的合格记录质量小于 $w/(2U)$。否则可在它们上取一个相反测试。对该概率用线性矩形弱网，对两种方向分别执行，前缀标记数为
$$
                      O((U/w)(1+H_t)G(U/w)).
$$

树上标签数为 $s$，选取阈值为 $q$，每标签最多 $q/4$。质量至少 $sq$ 的路径部分保持笔记 1472 引理 2 的处理。在 $[q,sq)$ 的每个二倍质量层内，对一条路径的批次 $u_i$ 及顶部质量 $M$，小于 $q$ 的批次仍用总权重前缀界，其余批次作为一个表使用上式。因 $G(4s)=O(G(s))$，费用至多
$$
                      C G(s)\sum_i (u_i/q)
                            (1+\log(M/\max(q,u_i))) .
$$
一个记录在下一条路径的批次包含上一条路径顶部整棵子树，故对数和至多 $\log s$，常数项至多 $O(L(s))$。总标记数为 $O((U/q)L(s)G(s))$。

## 3　平面递推

在[平面归约](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#main) 的引理 2b 与 6 中取 $D(s)^2=L(s)G(s)$。固定归约中按序选取的常数 $B,C,M$，令
$$
 T=\lceil L(R)\rceil,\quad E=\sqrt{L(T)G(T)},\quad
 s=2^{\lceil\log(MT^3)\rceil},\quad r=\lceil\sqrt R\,E\rceil .
$$
于是充分大时 $s\le r$，$D(s)^2=O_M(E^2)$。引理 3 至 5 与每个标记转成两个点的步骤都不变。非递归费用为
$$
 O\left(RrT+r^2+R^{5/4}+R^2TE^2/r\right)
                            =O(R^{3/2}TE).
$$
其余为 $B$ 个参数 $200R/B$ 的子问题与 $Bs$ 个参数 $2CTR/(Bs)$ 的子问题。$TE$ 单调，故相对系数分别至多 $200^{3/2}/\sqrt B$ 和 $(2C)^{3/2}/\sqrt{BM}$。依次选择常数使它们都小于 $1/4$。用有界参数上的二次界起步，仍按原归约处理复制、扰动与概率逼近。由 $G(T)=O(G(R))$ 得 (1)。$\square$

以上只用有限价格比的估计。它没有给出[排列耦合的绝对常数](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main)，也没有确定手册原问所求的紧阶。

<a id="english"></a>
# A log-star loss for planar weak nets

**Abstract.** The recurrence for bounded prices leaves a factor exponential in the number of logarithms needed to reach one. This improves the one-sided entropy estimate for rectangle selection, the cost of marks on a parameter tree and the planar upper bound for unrestricted convex sets.

## 1. Estimates

Let $f_2(R)$ be the supremum over finitely supported planar probabilities of the minimum number of arbitrary points meeting all convex sets of mass at least $1/R$. Use binary logarithms and put $L(t)=\log(2t)$. For $t\ge1$ let $\log^* t$ count the logarithms needed to reach a value at most one.

**Theorem 1.** There is an absolute $A>1$ such that $G(t)=A^{\log^*t}$ gives
$$
                   f_2(R)\lesssim R^{3/2} L(R)
                              \sqrt{L(L(R))G(R)} .
$$

For $v(s)=\lceil13\log s\rceil$ we have $v(s)<s$ and $v(v(s))\le\log s$ for all sufficiently large $s$. Applying the [price recurrence](1650_reducing_the_price_range_without_a_logarithmic_loss.md#english) twice reduces the parameter to at most $\log s$ at cost $C^2$. On the bounded initial range use $\mathcal P(s)=O(2^s)$. Taking $A\ge\max(2,C^2)$ gives $\mathcal P(s)=O(G(s))$. For fixed $a,b>0$ eventually $at^b\le 2^t$, so $G(at^b)\le A G(t)$. For $m=\log^*t$ tending to infinity, any fixed $j$ iterates of the logarithm leave more than the result of iterating $x\mapsto 2^x$ from one for $m-j-1$ steps. Thus $G(t)=o((\log^{(j)}t)^\eta)$ for every fixed $\eta>0$.

The second assertion of the [one-sided entropy reduction](1644_entropy_with_a_floor_from_a_bounded_price_range.md#english) now yields
$$
                    \alpha^2\lesssim D(1+H(\mu_x))G(1/\alpha)
$$
for arbitrary product-bounded weights of total $\alpha>0$ on two probability lists with maximum closed rectangle depth $D$. Either coordinate of either list suffices. This improves the [fifth iterated logarithm bound](1647_a_fifth_iterated_logarithm_for_planar_weak_nets.md#english).

## 2. Consequences for marks

Use the [prefix and forest models](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english) with total record weight $U$, prefix threshold $0<w\le U$ and time entropy $H_t$. For a fixed label direction take the full record law and tests selecting subweights of mass $w/(2U)$ at an eligible query. The preceding depth estimate and finite minimax give a common point distribution. At each query the eligible records with rectangle probability below $cw/[U(1+H_t)G(U/w)]$ have mass less than $w/(2U)$, since otherwise they admit a contradicting test. Apply the linear weak rectangle net separately in each direction. The number of prefix marks is $O((U/w)(1+H_t)G(U/w))$.

For $s$ labels and selection threshold $q$ with cap $q/4$ per label, use Lemma 2 of Note 1472 unchanged on the paths of mass at least $sq$. In each doubling level of $[q,sq)$ take a path with top mass $M$ and batch masses $u_i$. Use the total-weight prefix estimate on batches below $q$ and the preceding prefix estimate on the remaining list together. Since $G(4s)=O(G(s))$, the cost is at most
$$
                   C G(s)\sum_i(u_i/q)(1+\log(M/\max(q,u_i))) .
$$
On each record's route the next batch includes the preceding top subtree. Thus the logarithms sum to at most $\log s$ and there are $O(L(s))$ terms. This gives $O((U/q)L(s)G(s))$ marks.

## 3. Planar recurrence

In Lemmas 2b and 6 of the [planar reduction](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) use $D(s)^2=L(s)G(s)$. With constants $B,C,M$ chosen in the order of that reduction, set
$$
 T=\lceil L(R)\rceil,\quad E=\sqrt{L(T)G(T)},\quad
 s=2^{\lceil\log(MT^3)\rceil},\quad r=\lceil\sqrt R\,E\rceil .
$$
Eventually $s\le r$ and $D(s)^2=O_M(E^2)$. Lemmas 3 through 5 and the conversion to two points per mark are unchanged. The nonrecursive cost is
$$
 O\left(RrT+r^2+R^{5/4}+R^2TE^2/r\right)
                            =O(R^{3/2}TE).
$$
There are $B$ calls at $200R/B$ and $Bs$ calls at $2CTR/(Bs)$. By monotonicity of $TE$ the relative coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. Choose the constants in order to make both less than $1/4$. Start with the quadratic estimate on bounded parameters. Use replication, perturbation and probability approximation as in the reduction. Since $G(T)=O(G(R))$, this proves the theorem. $\square$

The argument uses only bounded price ratios. The uniform constant for [permutation couplings](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) and the sharp order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remain open here.
