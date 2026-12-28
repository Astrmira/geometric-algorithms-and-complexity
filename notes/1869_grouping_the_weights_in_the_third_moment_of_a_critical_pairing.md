# 1869　按权重分段配对三次矩，给分离方向数省去一个误差的四次方根

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [混合第四矩](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#square) · [熵变分](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md#main) · [一般三次检验的平方根界](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#main) · [画法数](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [有限核验](../experiments/handbook_20261223/paired_fourth_moments_and_exact_drawings.py) · [English proof](#english)

<a id="main"></a>

沿用 [1868](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#main) 的 $f,g,d,\rho$。取任意一端的列 $z=f$ 或 $g$，令 $T=\mathbb E z^{\otimes3}$。两端三次式的有界线性组合也可用下文的估计。

**定理。** 给定 $c>0$。在 $d$ 维单位球中取一张有限表 $\mathcal X$，满足
$$
          T[x,x,x]\ge c\quad(x\in\mathcal X),\qquad
          |\langle x,y\rangle|\le\epsilon_c\quad(x\ne y)
$$
其中 $\epsilon_c>0$ 足够小，只依赖 $c$ 和统一矩界。则
$$
             \boxed{\quad \log|\mathcal X|\le
                         C_c(d^{3/8}+\rho^{1/4}\sqrt d).\quad}       \tag{1}
$$
这里与下文的对数均为自然对数。[1632](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#main) 对一般有界三次检验给出的 $\sqrt d$ 阶是尖锐的。本篇利用 $T$ 来自临界配对这一额外条件。

## 1　小权上的总费用

令 $A\succeq0,\ \operatorname{tr} A^2\le1$，在特征基中写 $a_i$ 为其特征值。对两个指标集 $I,J$ 有
$$
 \sum_{i\in I,\ j,k\in J}a_i a_j a_k T_{ijk}^2
 \le C\left(\alpha_J^2\sum_{i\in I}a_i+\rho^{1/4}+\alpha_J\right),
          \qquad \alpha_J=\max_{j\in J}a_j.                        \tag{2}
$$
空集时直接略去。为证此式，在 [1868 式 (3)](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#square) 中只保留 $A$ 在 $J$ 的部分，记为 $A_J$。令 $L$ 的列为 $\mathbb E w_z z_i,\ i\in I$。由于 $z_i$ 正交标准，$LL^\top\preceq\mathbb E w_z w_z^\top$。以 $L=U(L^\top L)^{1/2}$ 作极分解，$U$ 为部分等距。左边恰为
$$
          \operatorname{tr}(A_I L^\top L)
                   =\operatorname{tr}(U A_I U^\top LL^\top)
$$
因为 $\mathbb E z_i=0$。在右边套用上述两步半正定上界。$2A_J\otimes A_J$ 的算子范数至多 $2\alpha_J^2$，余项与 $UA_I U^\top$ 用 Hilbert–Schmidt 内积，此后者的范数至多一。这就得到 (2)。

若 $\max a_i\le d^{-3/16}$，则
$$
           \langle T,A^{\otimes3}T\rangle
                         \le C(\rho^{1/4}+d^{-1/8}).                \tag{3}
$$
按三个权重的最大值取段。最大值在 $(d^{-b},d^{-a}]$ 内时，按对称性可把最大权放在第一位置，至多计三次。取 $I$ 为该段指标，另两位置只要求权重至多 $d^{-a}$。权重在 $I$ 上的和至多 $d^b$，故 (2) 的首项至多 $d^{-2a+b}$。取
$$
                   (a,b)=(3/16,1/4),\quad(1/4,5/16).
$$
两段都有 $2a-b\ge1/8$。最后三权均至多 $d^{-5/16}$ 的部分，第一位置用和 $\sqrt d$，首项至多 $d^{-10/16+1/2}=d^{-1/8}$。用同一截断同时估计全部位置会丢掉这个节省。

<a id="cap"></a>

## 2　换权后哪些方向可以去掉

设 $n=|\mathcal X|\ge2$，$u$ 为均匀概率。固定很小的常数 $\eta>0$。对任意维数不超过 $d^{3/8}+1$ 的子空间 $V$，都有
$$
             \#\{x:\|P_Vx\|>\eta\}
                            \le\exp(C_\eta(d^{3/8}+1)) .            \tag{4}
$$
取单位球面的 $\eta/2$ 网，大小至多 $(1+4/\eta)^{\dim V}$。每个入选项与某网点的内积至少 $\eta/2$。对应同一网点的 $r$ 项平均向量的范数平方至多 $1/r+\epsilon_c$。取 $\epsilon_c\le\eta^2/8$ 得 $r\le8/\eta^2$。零空间显然也满足 (4)。

可设 $\log n$ 大于 (4) 中对数上界的两倍，否则已有 (1)。对任意满足 $D(p\Vert u)\le b\log n$ 的概率 $p$，每个这样的 $V$ 都有
$$
                   \mathbb E_p\|P_V x\|
                              \le\eta+2b+2\log 2/\log n .           \tag{5}
$$
这是把相对熵投到 (4) 的事件与它的补集，二元熵至多 $\log 2$。空间可依赖于 $p$。

## 3　只对剩余指标用熵的二阶变分

令 $h=\rho^{1/4}+d^{-1/8}$，在 [1631 定理 1](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md#main) 取 $\kappa=C_* h$。得到概率 $p$、均值 $b_p$、协方差 $\Sigma$ 和三阶中心矩 $M_3$，满足
$$
 D(p\Vert u)\le C_*h\sqrt d,\qquad
 \sum_{i,j,k}\frac{(M_3)_{ijk}^2}{s_i s_j s_k}\le\frac4{C_* h},
                  \qquad s_i^2=\lambda_i(\Sigma).                  \tag{6}
$$
在协方差特征基中求和，零特征值的项不计。若 $C_*h\sqrt d>b\log n$，则 (1) 成立。否则取 $V$ 为 $s_i>d^{-3/16}$ 的方向再加上均值的张成空间。因 $\operatorname{tr}\Sigma\le1$，其维数满足第 2 节。记 $Q$ 为去掉这些大特征值的正交投影，此处**只去特征方向**，额外加入均值仅供 (5) 使用。于是
$$
      \mathbb E_p\|x-Q(x-b_p)\|\le2\mathbb E_p\|P_V x\| .
$$
$T$ 的三线性算子范数有一致上界，由三阶矩及 Hölder 得到。先取 $\eta,b$ 足够小，再设 $\log n$ 充分大，故
$$
                \langle T,Q^{\otimes3}M_3\rangle\ge c/2 .          \tag{7}
$$
但对 $A=Q\sqrt\Sigma$ 有 (3)，与 (6) 用加权 Cauchy 得 (7) 左边的绝对值至多 $(4C/C_*)^{1/2}$。取足够大固定的 $C_*$ 即矛盾。这证明了 (1)。$\square$

---

<a id="english"></a>

# Grouping the weights in the third moment of a critical pairing

Use $f,g,d,\rho$ of [1868](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#english). Take $z=f$ or $g$ and put $T=\mathbb E z^{\otimes3}$. Bounded linear combinations of the two cubics work as well.

**Theorem.** Fix $c>0$. Suppose a finite list $\mathcal X$ in the $d$-dimensional unit ball satisfies
$$
          T[x,x,x]\ge c\quad(x\in\mathcal X),\qquad
          |\langle x,y\rangle|\le\epsilon_c\quad(x\ne y),
$$
where $\epsilon_c>0$ is sufficiently small in terms of $c$ and the uniform moment bounds. Then
$$
             \boxed{\quad \log|\mathcal X|\le
                         C_c(d^{3/8}+\rho^{1/4}\sqrt d).\quad}       \tag{1}
$$
All logarithms are natural. The order $\sqrt d$ for general cubic tests in [1632](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#english) is sharp. The extra hypothesis here is the origin of $T$ in a critical pairing.

## 1. The estimate on small weights

For $A\succeq0,\ \operatorname{tr} A^2\le1$, work in an eigenbasis with eigenvalues $a_i$. For two index sets $I,J$ we have
$$
 \sum_{i\in I,\ j,k\in J}a_i a_j a_k T_{ijk}^2
 \le C\left(\alpha_J^2\sum_{i\in I}a_i+\rho^{1/4}+\alpha_J\right),
          \qquad \alpha_J=\max_{j\in J}a_j.                        \tag{2}
$$
Empty sets can be skipped. In [1868, (3)](1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md#english) use the part $A_J$ supported on $J$. Let $L$ have columns $\mathbb E w_z z_i$ for $i\in I$. Since the $z_i$ are orthonormal, $LL^\top\preceq\mathbb E w_z w_z^\top$. Write $L=U(L^\top L)^{1/2}$ with a partial isometry $U$. By centering of $z_i$ the left side of (2) equals
$$
          \operatorname{tr}(A_I L^\top L)
                   =\operatorname{tr}(U A_I U^\top LL^\top).
$$
Apply the two positive semidefinite upper bounds. The operator norm of $2A_J\otimes A_J$ is at most $2\alpha_J^2$. Pair the remainder with $U A_I U^\top$ in the Hilbert–Schmidt inner product, where the latter has norm at most one. This gives (2).

If $\max a_i\le d^{-3/16}$, it follows that
$$
           \langle T,A^{\otimes3}T\rangle
                         \le C(\rho^{1/4}+d^{-1/8}).                \tag{3}
$$
Split according to the largest weight. When it belongs to $(d^{-b},d^{-a}]$, put such an index first at a cost of at most three by symmetry. Take $I$ to be this range, and only require the other two weights to be at most $d^{-a}$. The sum of weights on $I$ is at most $d^b$. The first term in (2) is at most $d^{-2a+b}$. Take
$$
                   (a,b)=(3/16,1/4),\quad(1/4,5/16).
$$
In both ranges $2a-b\ge1/8$. When all three weights are at most $d^{-5/16}$, use the bound $\sqrt d$ for the sum in the first slot. This gives $d^{-10/16+1/2}=d^{-1/8}$.

## 2. Discarding directions after the change of measure

Write $n=|\mathcal X|\ge2$ and let $u$ be the uniform law. Fix a small constant $\eta>0$. For any subspace $V$ of dimension at most $d^{3/8}+1$,
$$
             \#\{x:\|P_Vx\|>\eta\}
                            \le\exp(C_\eta(d^{3/8}+1)).              \tag{4}
$$
Use an $\eta/2$-net of the unit sphere of size at most $(1+4/\eta)^{\dim V}$. Each selected entry pairs to at least $\eta/2$ with a net point. The mean of $r$ entries assigned to one net point has squared norm at most $1/r+\epsilon_c$. Taking $\epsilon_c\le\eta^2/8$ gives $r\le8/\eta^2$. The zero space also satisfies (4).

We may suppose $\log n$ exceeds twice the log upper bound of (4), since otherwise (1) holds. For any law $p$ with $D(p\Vert u)\le b\log n$ we have, for every such $V$,
$$
                   \mathbb E_p\|P_V x\|
                              \le\eta+2b+2\log 2/\log n .           \tag{5}
$$
Apply relative entropy to the event in (4) and its complement, using $\log 2$ as an upper bound on the binary entropy. The subspace may depend on $p$.

## 3. Applying the entropy variation to the remaining indices

Let $h=\rho^{1/4}+d^{-1/8}$ and take $\kappa=C_* h$ in [1631, Theorem 1](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md#english). The resulting law $p$, mean $b_p$, covariance $\Sigma$ and third centered moment $M_3$ satisfy
$$
 D(p\Vert u)\le C_*h\sqrt d,\qquad
 \sum_{i,j,k}\frac{(M_3)_{ijk}^2}{s_i s_j s_k}\le\frac4{C_* h},
                  \qquad s_i^2=\lambda_i(\Sigma).                  \tag{6}
$$
Use a covariance eigenbasis and omit zero eigenvalues. If $C_*h\sqrt d>b\log n$ then (1) holds. Otherwise let $V$ be spanned by the eigenvectors for $s_i>d^{-3/16}$ together with the mean. Its dimension is admissible by $\operatorname{tr}\Sigma\le1$. Let $Q$ discard just these large eigendirections. The mean was included in $V$ only for (5). We have
$$
      \mathbb E_p\|x-Q(x-b_p)\|\le2\mathbb E_p\|P_Vx\|.
$$
The trilinear operator norm of $T$ is uniformly bounded by Hölder and the third moments. Choose $\eta,b$ sufficiently small and suppose $\log n$ sufficiently large. Thus
$$
                \langle T,Q^{\otimes3}M_3\rangle\ge c/2 .          \tag{7}
$$
Apply (3) to $A=Q\sqrt\Sigma$ and weighted Cauchy to (6). The absolute value in (7) is at most $(4C/C_*)^{1/2}$. Take $C_*$ sufficiently large for a contradiction. $\square$
