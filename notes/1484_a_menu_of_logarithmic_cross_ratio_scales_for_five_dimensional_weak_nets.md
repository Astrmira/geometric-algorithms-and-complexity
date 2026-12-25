# 1484　五维弱网只需预选行列式交比的对数尺度

2026-12-25 UTC · 手册第 2 问 · [五维证明](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md) · [原值的少数区间](1446_a_finite_number_of_scale_intervals_and_projective_projections_in_dimension_five.md) · [多项式商](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md) · [English proof](#english)

<a id="main"></a>
## 1　只给增长量分档

给定 $\mathbb R^5$ 中的 $n$ 个标号，允许重复。记 $v_p=(1,x_p)$，$[I,p]$ 为五列 $I$ 后接第 $p$ 列所得行列式。对标号表 $T$ 定义
$$
 \mathcal D(T)=\left\{\log_2
       \left|\frac{[I,p][J,q]}{[I,q][J,p]}\right|
            \ \middle|\ I,J\in T^5,\ p,q\in T\right\}\cap[1,\infty).                       \tag{1}
$$
集合收集满足下限的**实数**，四项必须非零。以下使用的 $I,J$ 甚至可以要求共用四列，因有序抽取的相邻两行正有此形式。可逆齐次变换和各列任意非零缩放保持 (1)。

**定理。** 固定 $0<\eta\le1$、正整数 $Q$ 和 $\delta>0$。给出 $P\ge1$ 个区间 $[a,aL]$，其中 $a\ge1,L\ge2$。每个 $k=\lceil n/R\rceil$ 项子表含至少 $\eta k$ 项的 $T$，使 $\mathcal D(T)$ 落在这批区间中的至多 $Q$ 个里。所用区间可逐表不同。则存在大小至多
$$
                 R^3\exp(C_{\eta,Q,\delta}\log^{2/3}(2R))
                              P L^\delta                           \tag{2}
$$
的凸集弱 $1/R$ 网。特别是 $L=R^{O(1)},P=R^{o(1)}$ 时上界为 $R^{3+o(1)}$。区间之间的空隙任意，单位是交比取对数后的数值。低于六秩的 $T$ 自动合格。

<a id="extract"></a>
## 2　保留原始行，先选尺度再放大

沿用 [1395 定理 1 的证明](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english)，只更改额外投影、放大前的选取和未定切口的数表。合格条件对子表遗传。以参数 $R/\eta$ 处理合格表，以下在递归节点用当前参数和门槛。若正比例降秩到至多五，直接用其中定理 2 的四维情形。

满秩时不再取额外投影，保留原空间以及原证明的两种工作投影。在常数样本上按 [1379 引理 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 同时抽取。原始六行 $F_0,\ldots,F_5$ 用样本锚点的行列式给出。从此不改变原始行。令 $S_j=F_j/F_{j-1}$。按两个可能的切口 $j=2,4$，给每对先后样本点 $p<q$ 标记分别包含 $\log_2(S_j(q)/S_j(p))$ 的区间，限用这张表的 $Q$ 个区间，重叠时任选。增长超过二，故有至多 $Q^2$ 种颜色。有限 Ramsey 定理留下所需长度。放大每组时照旧要求各比值留在该组样本极值之间，因而不同组中任意 $A<B$ 都满足
$$
             a_j\le\log_2(S_j(B)/S_j(A))\le a_j L .                \tag{3}
$$
下端取前组的最大值和后组的最小值，上端反过来。着色不进入放大区域的定义，原来的迹数和双样本论证都适用。工作投影表可以随后作微扰，(3) 始终在原始表上使用。

## 3　平移并伸缩数表

1395 第 3 节的预选和恢复给出两处切口中至多一处尚缺一侧读数。若已读右行 $V$，用第 4 节的固定列 $Z_0,\ldots,Z_{m+1}$，取 $m>2/\delta$。相邻增长量 $w_i=\log_2(S_j(Z_{i+1})/S_j(Z_i))$ 均在同一 $[a,aL]$，故某处 $w_{i+1}\ge L^{-1/m}w_i$。左块位于 $Z_i,Z_{i+1}$ 之间，右块在预留段之后。对任意左标记 $A$，
$$
 x=\log_2(S_j(Z_{i+1})/S_j(A))\in[a,w_i].
$$
从 $a$ 出发公比 $1+L^{-1/m}$，到首个不小于 $aL$ 的数为止。首个不小于 $x$ 的数 $z$ 落在 $[x,x+w_{i+1}]$。取 $(W_V(A)/W_V(B))2^z$。只读左行时反转两序，原区间仍有效，取负指数。固定参考单形不随标记变化。

每个区间只用 $O_\delta(L^{1/m}\log(2L))$ 个数，合并全部选择后代入 1395 第 5 节的局部费用。四种递归子表均沿用同一批区间和同一个固定费用 $P L^\delta$，故费用占比不变。当此费用超过当前参数的六次方时直接用经典上界，否则额外对数被当前参数的对数吸收。于是得到 (2)。任意实输入是否都能以足够小的总费用这样处理仍开放。

<a id="english"></a>
# A menu of logarithmic cross-ratio scales for weak nets in dimension five

**Abstract.** A short list of possible scales for logarithms of determinant cross-ratios suffices for an almost cubic bound in dimension five. The intervals can be arbitrarily far apart and different heavy lists can use different subcollections. This is a sufficient condition for a class of inputs.

## 1. Statement

On a list of $n$ points in $\mathbb R^5$ write $v_p=(1,x_p)$. Repetitions are allowed. Write $[I,p]$ for the determinant on five columns $I$ followed by column $p$. On a sublist $T$ let $\mathcal D(T)$ consist of the values at least one of
$$
                  \log_2\left|\frac{[I,p][J,q]}{[I,q][J,p]}\right| \tag{1}
$$
with all columns in $T$ and all four factors nonzero. One may even require $I,J$ to have four columns in common throughout. These values are unchanged by invertible homogeneous transformations and by arbitrary separate nonzero column scalings.

**Theorem.** Fix $0<\eta\le1$, a positive integer $Q$ and $\delta>0$. Give $P\ge1$ intervals $[a,aL]$, with $a\ge1$ and $L\ge2$. Put $R\ge2$ and $k=\lceil n/R\rceil$. Suppose each $k$-list contains a sublist $T$ of at least $\eta k$ labels for which $\mathcal D(T)$ is covered by at most $Q$ of the intervals. The choices can depend on $T$. Then there is a weak $1/R$-net for convex sets of size at most
$$
                 R^3\exp(C_{\eta,Q,\delta}\log^{2/3}(2R))
                              P L^\delta .                         \tag{2}
$$
In particular $P=R^{o(1)}$ and $L=R^{O(1)}$ give $R^{3+o(1)}$ by allowing each fixed $\delta>0$. Every list of rank below six qualifies automatically.

We give the changes to the [five-dimensional proof, Theorem 1](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english), denoted by I. We use its ordered groups, preselection, one-sided choice of coefficients and counting argument. Here the scales concern the growth of adjacent ratios directly. No bounds on the extreme original values are required.

## 2. Selecting intervals before enlargement

The qualification of $T$ is hereditary since restriction only removes determinants. It suffices to hit qualifying lists at parameter $R/\eta$. In the recursion use the current threshold and parameter. A reduction to rank at most five on a fixed fraction is handled by the four-dimensional case of I, Theorem 2, at a constant multiple of the current parameter.

In full rank omit the extra image of I, Section 2. Keep the original span and the two working projections. Apply the simultaneous ordered extraction on the constant sample as there. Use the original rows $F_0,\ldots,F_5$ given by determinants against sample anchors in the [ordered group lemma, Section 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english). Keep these original rows fixed. Consecutive anchor lists have four common columns. Write $S_j=F_j/F_{j-1}$, with cuts at $j=2,4$.

For each pair of ordered sample entries $p<q$ in the extracted sequence, color it by the two choices of intervals covering $\log_2(S_j(q)/S_j(p))$, $j=2,4$. The separation exceeds two, so both numbers belong to (1). Use only the chosen cover for this list, with at most $Q^2$ colors for the pairs. Finite Ramsey gives a subsequence of any prescribed constant length. During enlargement impose the same extrema of the sampled adjacent ratios on each group as in the ordered group lemma. For every two labels $A,B$ from earlier and later groups we have
$$
              a_j\le \log_2(S_j(B)/S_j(A))\le a_j L .               \tag{3}
$$
Indeed to minimize the quotient use the last sampled value in the earlier group and the first in the later one, and reverse the extrema for the maximum. Both are among the colored pairs. No new tests enter the enlarged regions. The sample sizes, trace bound, small concentration cutoff and choice of the common perturbation of the working projections are justified as in I, Section 2. In particular (3) holds on the original data, independent of any such perturbation.

## 3. One scaled progression per interval

Use the preselection and recovery of I, Section 3. Of the two cuts at most one is still undetermined and it has a reading on at least one side. Assume the right row $V$ has a reading $W_V$. Take the spare columns $Z_0,\ldots,Z_{m+1}$ of I, Section 4, for an integer $m>2/\delta$. At this cut write $S=S_j$ and $a=a_j$. By (3),
$$
              w_i=\log_2(S(Z_{i+1})/S(Z_i))\in[a,aL].
$$
Since $w_m/w_0\ge1/L$, some $i<m$ satisfies $w_{i+1}\ge L^{-1/m}w_i$. Put the left block between $Z_i$ and $Z_{i+1}$ and the right block after the reserved stretch. For each choice of the left mark $A$,
$$
                  a\le x=\log_2(S(Z_{i+1})/S(A))\le w_i .
$$
Use a geometric progression starting at $a$, in ratio $1+L^{-1/m}$, stopping at the first term at least $aL$. Its first term $z\ge x$ satisfies
$$
                  x\le z\le x+L^{-1/m}x\le x+w_{i+1}.
$$
Choose $(W_V(A)/W_V(B))2^z$ with right mark $B$. As in I the threshold $S(A)2^z$ lies between the two fixed reference ratios. If only the left row is read, reverse both orders and use a negative exponent. The logarithmic increments in reversed order for the reciprocal ratio have exactly the same bounds. The common simplex argument is unchanged.

Each interval costs $O_\delta(L^{1/m}\log(2L))$ choices. Pool them all, using either orientation, for the local count in I, Section 5. This introduces the multiplier $P L^\delta$ in the induction. Pass the same dictionary and multiplier to every child. The four recursive shares are unchanged. If the multiplier exceeds the sixth power of the current parameter, use the classical weak-net bound at that node as in I. Otherwise the additional logarithm in the local strong-net cost is absorbed by the logarithm of twice the current parameter. This proves (2), with constants enlarged to account for $\eta$. $\square$

This proof does not show that arbitrary real inputs admit dictionaries of sufficiently small cost.
