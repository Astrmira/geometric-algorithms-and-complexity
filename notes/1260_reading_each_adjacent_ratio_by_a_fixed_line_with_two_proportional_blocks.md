# 1260　投影中固定一条直线，读出单形内一个顶点的比值

2026-12-24 UTC · 手册第 2 问 · [有序点组](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) · [横截整表](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　让直线后半段一起变化

沿用 1259 的记号。给定 $t$ 个按序排列的非空点组 $A_1,\ldots,A_t$，只要求投影坐标正性及相邻比值的组间分离。取仿射图 $u_0=1$，即对每个点同时除以 $u_0$，包括末坐标 $z$。本节在投影后的 $t$ 维空间中工作。

**引理 1。** 对每个 $1\le i\le t$，只用矩阵和各组的比值区间就能固定一条直线 $\ell_i$ 和线上仿射坐标 $q$。任取 $a_j\in A_j$，其投影单形被 $\ell_i$ 唯一地横截于相对内部，且交点满足
$$
                          r_i(a_i)/2 < q < 2r_i(a_i).
$$
特别是各组内部没有任何尺度跨度限制。

对 $1\le l<i$，取常数 $s_l$ 在 $A_l,A_{l+1}$ 的第 $l$ 个比值区间之间。对 $i<l\le t$，取 $s_l$ 在 $A_{l-1},A_l$ 的第 $l$ 个比值区间之间。均用左区间上界与右区间下界的几何平均数，故两向至少相隔 $\sqrt H$ 倍。定义
$$
    w_0(q)=1,\qquad
    w_l(q)=\begin{cases}
                q\,w_{i-1}(q)&l=i,\\
                s_l w_{l-1}(q)&l\ne i .
           \end{cases}
$$
前 $i$ 个坐标固定，后面全部与 $q$ 成正比，得到所求直线。只让一个坐标变化会使某个相邻比值随之倒向变化，本构造保持其余比值固定。

<a id="proof"></a>

## 2　横截和精度

记 $q_0=r_i(a_i)$，仅在证明中按行除以 $w_l(q_0)>0$。各投影列再按自身最大坐标归一。对于 $j<i$，相邻坐标在第 $j-1$ 行之前快速上升，此后快速下降，故归一列距 $e_{j-1}$ 至多 $H^{-1/2}$，用无穷范数。对于 $j>i$，峰值在第 $j$ 行。列 $i$ 在第 $i-1,i$ 行并列取到最大值，距 $e_{i-1}+e_i$ 至多 $H^{-1/2}$。这也适用于 $i=1,t$。记归一列为 $c_j$。

于是要解
$$
              \sum_{j=1}^t \lambda_j c_j
                    - h\sum_{l=i}^t e_l=\sum_{l=0}^{i-1} e_l,
                         \qquad h=q/q_0 .                            \tag{1}
$$
把各列换为相应的标准列或双峰列时，唯一解为全一向量。理想矩阵的逆在最大行和范数下至多为 $3$。事实上，对任意右端 $b$，先读 $\lambda_j=b_{j-1}$（$j\le i$），再读 $h=b_{i-1}-b_i$，最后 $\lambda_j=b_j+h$（$j>i$）。实际误差矩阵的最大行和至多 $t/\sqrt H$。由几何级数，实际矩阵可逆，解与全一向量之差的无穷范数至多
$$
                      \frac{3t/\sqrt H}{1-3t/\sqrt H}<1/2 .
$$
故 $h$ 在所需区间中且各系数正。还原行列正缩放后，第零行给出仿射归一。可逆性同时说明投影列仿射无关、直线方向与单形仿射包横截，故交点唯一。$\square$

<a id="bins"></a>

## 3　恒定比例的各组如何同时缩小到窄档

设 $n>R^t$，$k=\lceil n/R\rceil$，$E=\exp\sqrt{\log(2R)}$，每一组至少 $c k$ 项，其中 $c>0$ 固定。矩阵和各区间界均预给，而点组可在取网之后选择，来自一个未被命中的凸集。只使用 $u_0>0$ 的标号，变换到上述图。所取网点若不在原图的像中则丢弃，其余取逆像。该像为正半空间，变换在这两个半空间间保线段，故可对凸集与半空间相交后取像。

取固定 $C>2/c$，若 $n\le(CR)^t$ 则取全部标号。否则将图内表任意补足到 $n$ 项，令 $R'=CR$。把各组的并扩充或截取到 $k'=\lceil n/R'\rceil$ 时，须保持每个位置有固定比例的代表。具体可从每组各选 $\lfloor k'/t\rfloor$ 项，再从各组补足余数，仍全部在凸集内。对每条 $\ell_i$ 的原像二维平面与坐标 $q$，用 [1258 定理 1](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main)，取 $L=1$，原点零，费用 $R^t E^{O_d(1)}$，这里 $c,H$ 仅依赖 $d$。

选出的各组直积中，除 $o((k')^t)$ 个元组，$q$ 落在同一份 $E^{O_d(1)}$ 档的表内。若 $r_i$ 不在这些档各向两侧扩两档的并中，该标号与其余各组的**所有**组合均属例外。因此这种标号只有 $o(k')$ 个。对每个 $i$ 分别取 $r_i$ 的一个倍率至多 $1+1/H$ 的细档，保留至少 $k/E^{O_d(1)}$ 项。这些选择可全部在证明中完成，不向预取网收取枚举实际档号的费用。

<a id="english"></a>

## English proof

Use the positive projected coordinates and separated ratio intervals of [1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) on $t$ ordered nonempty groups $A_1,\ldots,A_t$. Divide all coordinates including $z$ by $u_0$, and work in the projected chart $u_0=1$. For each $i$ one can prescribe a line, with affine coordinate $q$, meeting every projected simplex of $a_j\in A_j$ transversally in its relative interior, with $r_i(a_i)/2<q<2r_i(a_i)$. Only the chart and interval bounds are needed to prescribe the line.

For $l<i$ take $s_l$ to be the geometric mean of the upper bound for $r_l$ on $A_l$ and the lower bound on $A_{l+1}$. For $l>i$ use $A_{l-1}$ and $A_l$ instead. The factors to either group are at least $\sqrt H$. Starting from $w_0=1$, put $w_l=s_l w_{l-1}$ except $w_i=q w_{i-1}$. This is an affine line because the whole suffix is proportional to $q$.

For the proof only, divide row $l$ by $w_l(q_0)$ at $q_0=r_i(a_i)$ and each projected column by its new maximum. Adjacent entries change by factors of at least $\sqrt H$ up to and down from the peak, except for the two equal maxima of column $i$. The normalized columns $c_j$ are within $H^{-1/2}$ in maximum norm of $e_{j-1}$ for $j<i$, $e_{i-1}+e_i$ for $j=i$, and $e_j$ for $j>i$. Solve (1) for the coefficients and $h=q/q_0$. The ideal system has solution all ones and inverse of maximum row sum at most three. On right side $b$ its solution is $\lambda_j=b_{j-1}$ for $j\le i$, $h=b_{i-1}-b_i$, then $\lambda_j=b_j+h$ for $j>i$. The perturbation has row sum at most $t/\sqrt H$, so the actual system is invertible and its solution differs by at most $(3t/\sqrt H)/(1-3t/\sqrt H)<1/2$. All coefficients are positive. Undoing positive scalings gives affine normalization in row zero. Invertibility proves transversality and uniqueness.

Suppose the chart and intervals are prescribed but each group of at least $ck$ labels can be chosen inside a missed convex set after the net, where $k=\lceil n/R\rceil$, $E=\exp\sqrt{\log(2R)}$ and $c,H$ depend only on $d$. Use only labels with $u_0>0$. This projective chart preserves segments between its domain and image halfspaces. Discard net points outside the image and invert the rest. Fix $C>2/c$. If $n\le(CR)^t$ take all labels. Otherwise pad the transformed list to $n$ arbitrarily and use $R'=CR$, $k'=\lceil n/R'\rceil$. Take a balanced union of $k'$ labels from the groups, each contributing at least $\lfloor k'/t\rfloor$. Apply [1258](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) with $L=1$ to the inverse images of the lines under the projection, using $q$ and origin zero. This costs $R^t E^{O_d(1)}$.

All but $o((k')^t)$ tuples of the product use a common list of $E^{O_d(1)}$ bins for $q$ on line $i$. Each label of group $i$ whose $r_i$ avoids these bins enlarged by two bins each way contributes every completion to the exceptions. Thus only $o(k')$ such labels exist. In each group take one refined bin of ratio at most $1+1/H$ for its own $r_i$, keeping at least $k/E^{O_d(1)}$ labels. The bins themselves need never be guessed in the net. $\square$
