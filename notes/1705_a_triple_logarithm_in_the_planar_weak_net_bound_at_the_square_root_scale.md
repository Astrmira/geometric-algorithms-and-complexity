# 1705　平面弱网上界的平方根对数旁只需三重对数的固定次幂

2026-12-26 UTC · 手册第 2 问 · [最小子图生成](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) · [两种清单](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main) · [中间尺度模型](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 对任意有限支撑平面概率，$R$ 充分大时，全部凸集的弱 $1/R$ 网可取大小
$$
                \boxed{O\!\left(\frac{R^{3/2}(\log\log\log R)^C}
                                             {\sqrt{\log R}}\right)}
$$
其中 $C$ 绝对。这里没有确定最小的 $C$ 或降低 $R$ 的主幂。

**证明。** 先在 1702 的结论中写 $Z=\log_2(2n)$，$Y=\log_2(2Z)$，$M=n/d^3$。可将其式 (1) 的快方案换为
$$
                          S\le C M Y^{C_1},\qquad h\le C Y^2 .         \tag{1}
$$
确实，最低层最小度下界为 $a_0=\epsilon Z^{100}$，单块大小至多 $CM Z^{300}$。在这里用 [1704](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) 的两个同时界，正好只需 $CMY^{C_1}$ 个种子，轮数 $O((1+\log(2Y))^2)$。沿链成功的每层只加 $O(Y)$ 轮，共 $O(Y)$ 层。若改用慢方案，先前的清单不再需要，1702 式 (4)、(6) 的费用保持。所以不论哪种情况都能取
$$
                S(1+h)\le C M Y^{C_1+2},\qquad h\le C Z Y^2 .       \tag{2}
$$

现在取 $T=\lceil\log_2(2R)\rceil,\ b=\log(2T),\ c=1+\log(2+b)$，在 [1703](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) 开头改取
$$
             z=\sqrt T/c^{C_2},\qquad \Delta=c_2 z^{-2/3},
                  \qquad C_2>C_1+3 .
$$
仍有 $1\le z\le\sqrt T$ 以及 $s=\lceil T^c\rceil=(1/\Delta)^{\omega(1)}=m^{o(1)}$，$m=\sqrt R$。故其中间图 $H$ 仍满足 $n/d^3\lesssim z^2,\ Z=O(bc),\ Y=O(c)$，可用 (2)。局部微分估计及全图额外 $O(b)$ 轮读取不变。该篇式 (5) 遂给出
$$
         \log W\lesssim z^2 c^{C_1+2}+b^{O(1)}=o(T).
$$
仍有 $W=m^{o(1)}$，与中段非零行列式的上界矛盾。[1694 第 5 节](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) 的总费用为 $O(m^3/z)$，证毕。$\square$

<a id="english"></a>

# A triple logarithm in the planar weak net bound at the square root scale

For every finitely supported planar probability, the size of a weak $1/R$ net for all convex sets is at most $O(R^{3/2}(\log\log\log R)^C/\sqrt{\log R})$ for large $R$, with an absolute constant $C$.

**Proof.** In [1702](1702_fast_partial_generation_or_a_smaller_dense_subgraph.md#main), put $Z=\log_2(2n)$, $Y=\log_2(2Z)$, $M=n/d^3$. A bottom block has minimum degree at least $\epsilon Z^{100}$ and size at most $CMZ^{300}$. The simultaneous bounds of [1704](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) give seed cost $CMY^{C_1}$ and depth $O((1+\log(2Y))^2)$. The fast chain has $O(Y)$ levels of $O(Y)$ further rounds each, giving (1). A switch to the slow schedule replaces all previous work, so the bounds (4) and (6) in 1702 still apply. Thus (2) holds for either schedule.

Use $T,b,c,z,\Delta,C_2$ as above in [1703](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main). The range $1\le z\le\sqrt T$ persists and $s=\lceil T^c\rceil=(1/\Delta)^{\omega(1)}=m^{o(1)}$ for $m=\sqrt R$. The intermediate graph still has $n/d^3\lesssim z^2$, $Z=O(bc)$ and $Y=O(c)$. Apply (2). The differential bound and the extra $O(b)$ rounds for the final readings are unchanged. Equation (5) of 1703 gives $\log W\lesssim z^2c^{C_1+2}+b^{O(1)}=o(T)$. Hence $W=m^{o(1)}$, contradicting the small nonzero middle determinant. The cost in [1694, Section 5](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) is $O(m^3/z)$ as claimed. $\square$
