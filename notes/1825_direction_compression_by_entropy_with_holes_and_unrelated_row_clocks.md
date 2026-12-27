# 1825　带缺口的逐行取点仍能用熵压缩方向，整数坐标只需沿方向给出

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [等差列的方向熵](275_progressions_sparse_supports_and_entropy.md#main) · [格线](298_sparse_boxes_and_rounding_a_linear_speed.md#main) · [射影切向](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) · [装填的紧阶](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) · [核验](../experiments/handbook_20261223/direction_entropy_and_depth_limit.py) · [English proof](#english)

<a id="main"></a>

## 1　沿一个方向各行可以各自缺项

在任意维实向量空间取 $N$ 个互异点组成 $P$，给定有限多个非零向量 $v_i$。令 $q_0\ge2$，$0<\delta\le1$，$b,M\ge1$ 为整数。对每个 $i$，有至多 $b$ 个固定实数 $\theta_{ij}$，取
$$
        \mathcal C_i=\left\{\sum_{j=1}^b a_j\theta_{ij}:
                a_j\in[-M,M]\cap\mathbb Z\right\}.
$$
假定能在 $P$ 内选到互不交的块，合计至少 $\delta N$ 个点。每块有至少 $q_0$ 个点，包含在某个 $p+\mathcal C_i v_i$ 内。只在**同一** $i$ 的这些块之间要求不交。起点 $p$ 任意，各块可取完全不同的时刻。$b=1$ 时可把 $\theta_{i1}$ 吸进 $v_i$，只要求沿这个方向有一份共同的实步长单位。

**定理 1。** 可从给定方向选取
$$
                t\le\frac{2\log_2 N}{\delta\log_2 q_0}               \tag{1}
$$
个，使每个 $v_i$ 都有一个非零实倍数，等于这 $t$ 个方向的 $bt$ 个向量 $\theta_{hj}v_h$ 的整系数线性组合，系数绝对值至多 $8bM$。当 $b=1,\theta_{i1}=1$ 时，左边的非零倍数也可取绝对值至多 $8M$ 的整数。实步长和源位置的位数都不计。即使每块内所有非零有序时差都没有重复，结论不变。

**证明。** 所有熵用二为底，$Z$ 在 $P$ 上均匀。令 $U_i$ 是任意相互独立且与 $Z$ 独立的有限支撑向量，设
$$
                     c_i=H(U_i\mid Z+U_i).
$$
如果对下标集 $S$，在支撑的直积上向量和是单射，则
$$
                         \sum_{i\in S} c_i\le H(Z).                  \tag{2}
$$
事实上对 $S$ 任意排序，独立加噪不增加互信息，故
$$
\begin{aligned}
  \sum_{i\in S}H(U_i)-H(Z)
   &\le H(Z+\sum_{i\in S}U_i)-H(Z)\\
   &=\sum_{i\in S} I(U_i; Z+\sum_{j\in S,\ j\le i} U_j)\\
   &\le\sum_{i\in S} I(U_i; Z+U_i).
\end{aligned}
$$
第一步给定 $Z$ 并用单射性。此处沿用 [275 引理 2](275_progressions_sparse_supports_and_entropy.md#main) 的熵差。

令 $K=8bM$，取 $W_i$ 在 $\{0,\ldots,K-1\}^b$ 中均匀，$U_i=\pi_i(W_i)$，其中 $\pi_i(a)=\sum a_j\theta_{ij}v_i$。不要求 $\pi_i$ 单射。给定 $Z$ 所在的块 $B$（余点各自成单点），对该块每点固定一种表示 $Z=p+\pi_i(a(Z))$。在非单点块内，
$$
\begin{aligned}
 H(U_i\mid Z+U_i,\,Z\in B)
   &=H(Z\mid Z+U_i,\,Z\in B)\\
   &\ge H(Z\mid a(Z)+W_i,\,Z\in B)\\
   &\ge \log_2|B|-b\log_2(1+2M/K)
    \ \ge\ \tfrac12\log_2 q_0 .
\end{aligned}
$$
确实，知道和时两加数互相确定，知道整数和比只知道向量和更充分。整数和在各坐标上至多有 $K+2M$ 种值，给定 $Z$ 后仍有 $b\log_2 K$ 的熵。最后用 $b\log_2(1+1/(4b))<1/2$。按块平均，$c_i\ge(\delta/2)\log_2 q_0$。

取使 (2) 的单射条件成立的极大 $S$，即得 (1)。再加任何其他下标，两个不同取值组会给相同的和。它们在新增下标的**向量值**必不同，故两组相减得到指定表示。已选方向可取任一非零生成元。$\square$

## 2　不对时刻作算术假设时仍有一个结论

若改为任意有限实集 $C_i$，每个上述块使用 $C_i$ 中至少 $q_0$ 个时刻，且 $|C_i|\le A q_0$，则可选至多
$$
                           (2A/\delta)\log_2 N
$$
个方向，使其余每个方向都有一个非零倍数可写成所选方向的线性组合。每个系数属于该所选方向自己的 $C_h-C_h$，左边的倍数也在自己的差集中。

取 $U_i$ 在 $C_i v_i$ 上均匀。在一个有 $a$ 个点的已选块上，若平移时刻也属于该块用到的时刻且与 $Z$ 的时刻不同，交换这两个时刻不改观测到的和。给定块后所有输入对等概率，该事件概率为 $(a-1)/|C_i|\ge1/(2A)$，在这些观测处条件熵至少一。故 $c_i\ge\delta/(2A)$，仍由 (2) 及极大性得到结论。这里没有控制差集元素的算术复杂度。

## 3　给逐线曲线带来的限制

采用 [1824 第 1 节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 的平面像及其逐点导数兼容条件，用定理 1 代替该节条件 (1)。允许每条源直线任意取点，不要求查询使用上面计熵的块，只要求其方向在给定表中。记 $R=N/k\ge2,\ L=\ln(2R),\ E=\exp\sqrt{(\ln2)L}$，
$$
                  s=\max(1,bt),\qquad W=\log_2(2sbM).
$$
则每行任取至少 $k$ 个点的像凸包，横截数至多
$$
                      O_D\big(R E L^{18}s^4 W\big).                \tag{3}
$$
若所有非直线图像段已具有二阶导数绝对值变化至多两倍的条件，且只需有界多段，则可将 $E L^{18}$ 换为 $L^3$。

事实上把 $bt$ 个向量作列得实矩阵 $C$。所有源方向均为 $Cw$ 的非零倍数，$w$ 为绝对值不超过 $8bM$ 的整向量。矩阵不必有满秩。直接在每个标号用 $L_p C$ 和 $Q_p\circ C$ 计算 [1824 式 (8)](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main)。非零二阶导数只占 $O(s^4W)$ 个二进档。按该篇的平面曲线分段，用 [1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) 即得 (3)。

特别地，若 $\log N/\log q_0=R^{o(1)}$，$b,\delta^{-1},\log(2M)$ 都是 $R^{o(1)}$，这些查询的代价至多 $R^{1+o(1)}$。各方向可以用完全不同的实生成元。单有第 2 节的实差集表示不能推出这个推论。

---

<a id="english"></a>

# 1825　Compressing directions by entropy with holes and independent row choices

## 1　Different subsets of times on parallel rows

Let $P$ consist of $N$ distinct points in an arbitrary real vector space. For finitely many nonzero vectors $v_i$, take $q_0\ge2$, $0<\delta\le1$ and positive integers $b,M$. For each $i$ fix real numbers $\theta_{ij}$ and set
$$
           \mathcal C_i=\{\sum_{j=1}^b a_j\theta_{ij}:
                                    a_j\in[-M,M]\cap\mathbb Z\}.
$$
Assume there are disjoint blocks covering at least $\delta N$ points for each $i$. Each block has at least $q_0$ points and lies in a translate of $\mathcal C_i v_i$. Disjointness is only within one direction. The origins and subsets of available times may vary between blocks.

**Theorem 1.** Select at most
$$
                   t\le 2\log_2 N/(\delta\log_2 q_0)                 \tag{1}
$$
directions. Every $v_i$ has a nonzero multiple represented as an integer combination of the $bt$ selected vectors $\theta_{hj}v_h$ with coefficients of magnitude at most $8bM$. When $b=1$ and $\theta_{i1}=1$ for all $i$, the multiplier on the left can also be a nonzero integer of magnitude at most $8M$. The real units and source locations have unrestricted precision. No repeated nonzero time difference is needed.

Use binary entropy. Let $Z$ be uniform on $P$ and let $U_i$ be independent finitely supported vectors independent of $Z$. Put $c_i=H(U_i\mid Z+U_i)$. If addition is injective on the product of supports for an index set $S$, then
$$
                           \sum_{i\in S} c_i\le H(Z).                \tag{2}
$$
Indeed, order $S$ arbitrarily. Conditioning on $Z$ and then using data processing for independent noise gives
$$
\begin{aligned}
 \sum_{i\in S}H(U_i)-H(Z)
   &\le H(Z+\sum_{i\in S}U_i)-H(Z)\\
   &=\sum_{i\in S} I(U_i;Z+\sum_{j\in S,\ j\le i}U_j)\\
   &\le\sum_{i\in S} I(U_i;Z+U_i).
\end{aligned}
$$
This is the entropy difference used in [275, Lemma 2](275_progressions_sparse_supports_and_entropy.md).

Take $K=8bM$, $W_i$ uniform on $\{0,\ldots,K-1\}^b$ and $U_i=\pi_i(W_i)$ for $\pi_i(a)=\sum a_j\theta_{ij}v_i$. The map need not be injective. Condition on the block of $Z$, leaving uncovered points as singletons. In each nonsingleton block $B$ fix representations $Z=p+\pi_i(a(Z))$. Then
$$
\begin{aligned}
 H(U_i\mid Z+U_i,\,Z\in B)
   &=H(Z\mid Z+U_i,\,Z\in B)\\
   &\ge H(Z\mid a(Z)+W_i,\,Z\in B)\\
   &\ge\log_2|B|-b\log_2(1+2M/K)\ge\tfrac12\log_2 q_0 .
\end{aligned}
$$
Given the sum either summand determines the other. The integer sum gives at least as much information as the vector sum. It has at most $K+2M$ values in each coordinate and entropy $b\log_2 K$ given $Z$. Use $b\log_2(1+1/(4b))<1/2$. Averaging yields $c_i\ge(\delta/2)\log_2 q_0$.

Take $S$ maximal with injective addition to obtain (1). Adding another index gives two representations with equal sums. At this new index the actual vector values differ. Subtraction gives the claimed representation. For selected directions use a nonzero generator. $\square$

## 2　Arbitrary real times

Suppose instead that all blocks in direction $i$ use at least $q_0$ times each from a finite real set $C_i$ of size at most $A q_0$. One can select at most $(2A/\delta)\log_2 N$ directions such that each remaining direction has a nonzero multiple in the span of the selected ones, using one coefficient in $C_h-C_h$ per selected direction and a multiplier in its own difference set.

Take $U_i$ uniform on $C_i v_i$. In a covered block of size $a$, if the translation time is used by the block and differs from the time of $Z$, swapping times preserves the sum. Given the block all input pairs have equal probability. This event has probability $(a-1)/|C_i|\ge1/(2A)$ and its outputs have conditional entropy at least one. Thus $c_i\ge\delta/(2A)$ and (2) and maximality give the result. This leaves the arithmetic complexity of the differences uncontrolled.

## 3　Application to planar images

Use the planar images and consistency of derivatives of [1824, Section 1](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#english), replacing its condition (1) by the hypotheses of Theorem 1 above. The rows of queries can have arbitrary spacing and need only use directions from the list. They need not be the blocks used for entropy. Put $R=N/k\ge2$, $L=\ln(2R)$, $E=\exp\sqrt{(\ln2)L}$, $s=\max(1,bt)$ and $W=\log_2(2sbM)$. The transversal number for all hulls of images of at least $k$ labels within a row is at most
$$
                            O_D(R E L^{18}s^4 W).                   \tag{3}
$$
If a bounded number of graph pieces already suffice with $|g''|$ varying by at most a factor two on each nonlinear piece, replace $E L^{18}$ by $L^3$.

Use the $bt$ vectors as columns of a real matrix $C$. Every direction is a nonzero multiple of $Cw$ for an integer vector bounded by $8bM$. Full rank is unnecessary. At each label apply (8) of 1824 with $L_p C$ and $Q_p\circ C$. Nonzero second derivatives occupy $O(s^4W)$ dyadic bins. Split the images as in that proof and apply [1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#english).

In particular if $\log N/\log q_0$, $b$, $\delta^{-1}$ and $\log(2M)$ are $R^{o(1)}$, the bound is $R^{1+o(1)}$. Different directions can use unrelated real generators. The difference sets of Section 2 alone do not imply this conclusion.
