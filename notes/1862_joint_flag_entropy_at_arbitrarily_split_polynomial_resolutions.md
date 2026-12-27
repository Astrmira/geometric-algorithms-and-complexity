# 1862　把精度分给互不相容的实画法，联合旗标和给定端点后的熵同时相加

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [统一权](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [观测](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) · [伸缩](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) · [旗标盒](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main) · [应用](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#main) · [有限核验](../experiments/handbook_20261223/real_flag_frames_and_entropy.py) · [English proof](#english)

<a id="main"></a>

## 1　一套固定的实坐标，所有大子表

取满足 [1855 式 (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 和 [1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 的 $11/20$ 矩形条件的图 $G$。后者可先取诱导子图得到。让图带有任意固定 $k$ 份 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的实画法，要求对每个固定常数 $C_*$，最终无两份满足该篇式 (1)。精确情形只需两两不射影等价。每份画法本身可以随 $m$ 改变。

在 $G$ 上按 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 选一次保留旗集 $E_*$ 及权 $\pi$，使每旗有 $m^{-4+o(1)}$ 的质量及该篇的两条不等式。这个选择与各份画法、精度无关。各画法用同一 $\pi$ 各自作实点平衡，以下读数都在这些**预先固定**的标架内取。

任取非负实数 $a_1,\ldots,a_k$，$A=\sum a_j$，$D=\min(A,1)$。令 $C_j$ 为第 $j$ 份画法按 [1861 引理 1](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main) 在半径 $m^{-a_j}$ 的格号，$C=(C_1,\ldots,C_k)$。写 $L=\log m$。熵使用自然对数。

**定理。** 在 $E_*$ 的任意 $m^{4-o(1)}$ 面旗组成的子集 $S$ 上均匀抽一面旗 $W=(p,i)$。则
$$
 \boxed{\qquad H(C)=4DL+o(L),\qquad
             H(C\mid p)=DL+o(L),\qquad H(C\mid i)=DL+o(L).\qquad}    \tag{1}
$$
若 $A<1$，只需以 $\epsilon$ 满足 $A<1-\epsilon$，取 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 中相应的一个充分大的 $C_*$。任取 $A\ge1$ 时，结论已达到旗和两种星上的总熵。尤其 $A=1$ 也包括在内。各格给定一个端点后剩下的是一维读数。

当 $A\le1$，还有一个不用旗标盒的结论。各份单独把射影点按半径 $m^{-a_j}$ 分格，令 $P$ 为这些点格的元组，$Q$ 为同样的法向格元组。可用极大分离网按次序分配。则
$$
                         H(P)=H(Q)=2AL+o(L).                        \tag{2}
$$
例如同时把三份画法读到 $m^{-1/2},m^{-3/10},m^{-1/5}$，不论选哪一大子表，旗格、给行后的旗格、点格分别给出 $(4+o(1))L,(1+o(1))L,(2+o(1))L$ 的信息。此处格号皆为原标号的确定函数。

<a id="record"></a>

## 2　把同一面旗观测到指定时刻

先证 $A<1$。在 $S$ 上使用 [1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main)。初始均匀，丢掉不用的端点。[1855 式 (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 仍成立，必要时加大 $F=o(L)$。注意 $S$ 本身未必有 $11/20$ 条件。[1858 的证明](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#path) 中只在从第零检查点的 $m^{3-o(1)}$ 个已知标号传播至全图时需要这个条件。此时直接在 $G$ 上传，所以该篇和 [1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) 全部适用。后验只给出传播的起点。

安排第 $j$ 份用 $\lfloor4a_jL/q\rfloor$ 个普通观测，按任意固定次序。记 $T$ 为至此检查点为止的公开记录，包括所有附加问题，若早停就用停下的记录。剩下的普通步数可以任意排满，以使用全程定理。由 1857 和互信息链式法则，
$$
                I(W;T)=4AL+o(L),\qquad
       I(W;T\mid p)=I(W;T\mid i)+o(L)=AL+o(L).                     \tag{3}
$$
后一式用 $I(p;T),I(i;T)$ 都等于 $3AL+o(L)$。

先把 [1860 的伸缩界](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) 的起点改为固定的 $\pi$ 标架。$\pi$ 满足 [1858 第 3、4 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 用于单份画法的条件。具体地，各顶点和旗的质量有双向次幂界，有界测试取 [1846 式 (2)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main)，小球证明中的矩形界取该篇式 (3)，其 $m^{-1+o(1)}$ 项在充分小的固定幂次范围内可吸收到加法项。故有实均匀极限及 [1859 式 (4)](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#kl) 的带界。

均匀律在 $S$ 上相对于 $\pi$ 的密度至多 $m^{o(1)}$。到第零检查点，在好记录上这个上界仍成立。故此处 $D_{\rm KL}(\lambda_0\Vert\pi)=o(L)$，由 [1859 引理 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#kl) 或其中的大伸缩论证，第一个相对矩阵及逆的范数均为 $m^{o(1)}$。乘上它以后，每个奇异值的对数至多改变 $o(L)$。于是以概率 $1-o(1)$，从预定标架到各次普通步前的点平衡矩阵都有 [1861 第 2 节](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#distort) 所需的三个奇异值，其中 $b$ 是对应画法的已用普通时间除以 $4L$，在 $[0,a_j]$ 中。每个累计矩阵作为两次直接平衡的相对变换有 $B^{O(1)}$ 的界。确实左旋转不改变范数，而点平衡的正定代表由 [1859 第 2 节](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#derivative) 的唯一性确定。

## 3　已知稍细的格号后，记录几乎不再增加信息

固定 $\xi>0$，把各 $a_j$ 都加 $\xi$ 所得的元组写成 $C^+$。我们证明
$$
                        I(W;T\mid C^+)=o(L).                       \tag{4}
$$
这也给出再条件于任一端点的版本，因为端点是 $W$ 的函数。给定记录的已有部分，附加问题再条件于 $C^+$ 后关于 $W$ 的互信息只会减小，所以合计仍为 $o(L)$。

考虑一次普通步。当前标架及所用的基已经由历史确定。取相应细格的预选旗标代表，用从预定标架到当前标架的变换，再取两个投影之差除以 $\sqrt2$，得到信号预测 $\widehat S$。这个预测只读历史和 $C^+$。对真正的信号 $S_0$，有
$$
                          \mathbb E\|S_0-\widehat S\|^2=o(1)        \tag{5}
$$
在所排普通步中一致成立。确实，能在当时记录中检验的奇异值范围、平衡标架的相对条件数和均匀极限的近似均以概率 $1-o(1)$ 成立。只在这些历史中再用当时后验，按 1861 式 (2) 去掉 $o(1)$ 质量，式 (3) 便说明投影预测误差是 $o(1)$。无需给未来好记录作条件化。预测与真值都有一致界，早停时可补固定输出。近似旗标按 1861 的规则修正。

给定历史和隐藏旗，当次输出律是 [1855 式 (3)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 的 $K(S_0)$。预测律 $K(\widehat S)$ 各项至少为 $1/(4d)$。由 $\log x\le x-1$，
$$
 D_{\rm KL}(K(S_0)\Vert K(\widehat S))
                           \le C q\|S_0-\widehat S\|^2 .
$$
给历史及 $C^+$ 后的条件互信息至多为此相对熵的平均。把预测律换成真正的条件混合律只会减去混合律到预测律的相对熵。因此每一步至多 $o(q)$，至多 $O(L/q)$ 步给出 (4)。可把有限记录树补齐到固定深度，按链式法则只在该类观测实际发生时计费。

<a id="entropy"></a>

## 4　上下界及饱和

由 (3)、(4)，$H(C^+)$ 至少为 $4AL-o(L)$，给定任一端点后至少为 $AL-o(L)$。由 1861 引理 1，每个原格只交 $O(m^{4\xi})$ 个细格，故
$$
                           H(C^+\mid C)\le 4k\xi L+O_k(1).
$$
两分割不需要嵌套。先令 $m\to\infty$，再令 $\xi\downarrow0$。这就得到 (1) 的三个下界。反向直接用总格数、固定任一端点的格数。$A\ge1$ 时，把各精度指数按比例改至总和 $1-\eta$，每个原格只交常数个新格。用已证下界再令 $\eta\downarrow0$。上界用总旗数与最大度数即可。

为证 (2)，在单份画法中用 $r$ 表半径。点在一个直径 $O(r)$ 的普通球内的旗标，只能取 $O(r^{-2})$ 个旗格。确实这些格的网点的点坐标也在扩大常数倍的球内。相应的不交小盒都落在这个点限制的常数倍放大范围内，后者的实均匀旗标体积是 $O(r^2)$，每个小盒的体积是 $\Omega(r^4)$。法向同理，正交化误差可忽略。因此 $H(C\mid P),H(C\mid Q)\le2AL+O_k(1)$。结合 (1) 以及两侧各自的球覆盖数即得 (2)。$\square$

结论只规定指数。独立均匀的弱极限本身不推出这些式子，(4) 中在多项式精度的预测正是为此所需的新一步。

---

<a id="english"></a>

# Splitting resolution among incompatible real drawings adds both flag entropy and the entropy given either endpoint

## 1. One set of fixed coordinates for all large subsets

Let $G$ satisfy [Note 1855, (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english) and the $11/20$ rectangle condition of [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). One may first pass to an induced subgraph to arrange the latter. Take any fixed number $k$ of real drawings as in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). For each fixed $C_*$ eventually no two are to satisfy (1) there. For exact drawings it suffices that they are pairwise projectively inequivalent. The drawings may vary with $m$.

Choose a retained set of flags $E_*$ and weights $\pi$ once using [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). Each flag has mass $m^{-4+o(1)}$ and both inequalities there hold. This choice is independent of the drawings and scales. Point-balance each drawing over the reals using the same $\pi$. All readings below use these **fixed** frames.

Take any nonnegative reals $a_1,\ldots,a_k$, $A=\sum a_j$, $D=\min(A,1)$. Let $C_j$ be the cell index in drawing $j$ at radius $m^{-a_j}$ using [Note 1861, Lemma 1](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english), and $C=(C_1,\ldots,C_k)$. Write $L=\log m$ and use natural logarithms.

**Theorem.** Take a uniform flag $W=(p,i)$ in any subset $S$ of $m^{4-o(1)}$ flags of $E_*$. Then
$$
 \boxed{\qquad H(C)=4DL+o(L),\qquad
             H(C\mid p)=DL+o(L),\qquad H(C\mid i)=DL+o(L).\qquad}    \tag{1}
$$
For $A<1$ one sufficiently large $C_*$ from [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) for any $\epsilon$ with $A<1-\epsilon$ suffices. For $A\ge1$, including equality, the quantities saturate the entropy of the flag and of the two kinds of stars. With one endpoint given, each flag index records a one-dimensional reading.

For $A\le1$ there is also a conclusion using ordinary balls alone. Partition points separately in each drawing at radius $m^{-a_j}$, and denote the tuple of point indices by $P$, that of normal indices by $Q$. A maximal separated net with assignment in order suffices. Then
$$
                         H(P)=H(Q)=2AL+o(L).                        \tag{2}
$$
For example, reading three drawings at $m^{-1/2},m^{-3/10},m^{-1/5}$ gives $(4+o(1))L,(1+o(1))L,(2+o(1))L$ for the flags, the flags given the row, and the points, on every such large subset. All indices are deterministic functions of the original labels.

## 2. Observing the same flag for a prescribed time

First let $A<1$. Use [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english) on $S$ starting with the uniform law, dropping unused endpoints. The hypotheses of [Note 1855, (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english) still hold upon increasing $F=o(L)$ if needed. The set $S$ itself may fail the $11/20$ condition. The [proof of Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) uses this only to propagate from $m^{3-o(1)}$ known labels at checkpoint zero to the entire graph. Do this directly in $G$. Thus that note and [Note 1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#english) apply in full. The posteriors only supply a starting set for propagation.

Use drawing $j$ for $\lfloor4a_jL/q\rfloor$ ordinary observations, in any fixed order. Let $T$ be the public record up to the resulting checkpoint, including all extra questions, truncated in case of early stopping. Schedule any remaining ordinary steps arbitrarily to invoke the full process. By Note 1857 and the chain rule,
$$
                I(W;T)=4AL+o(L),\qquad
        I(W;T\mid p)=I(W;T\mid i)+o(L)=AL+o(L).                    \tag{3}
$$
Here both $I(p;T)$ and $I(i;T)$ are $3AL+o(L)$.

Change the starting frames of [Note 1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#english) to the fixed $\pi$-frames. The law $\pi$ has the single-drawing hypotheses used in Sections 3 and 4 of [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). Its vertex and flag masses have two-sided exponent bounds. Use [Note 1846, (2)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) for bounded tests and (3) there for rectangles in the small-ball argument, absorbing the $m^{-1+o(1)}$ term in the additive error over a small fixed power range. Thus we have the real uniform limit and the strip estimate of [Note 1859, (4)](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english).

The uniform law of $S$ has density at most $m^{o(1)}$ relative to $\pi$. On good records this upper bound persists at checkpoint zero. Hence $D_{\rm KL}(\lambda_0\Vert\pi)=o(L)$ there. By [Note 1859, Lemma 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english), or its large-stretch argument, the first relative matrix and its inverse have norms $m^{o(1)}$. Multiplication by it changes each log singular value by at most $o(L)$. With probability $1-o(1)$, all point-balancing matrices from the fixed frames to the starts of ordinary steps therefore have the three singular values of [Note 1861, Section 2](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english), with $b$ equal to ordinary time already spent on that drawing divided by $4L$, in $[0,a_j]$. The cumulative matrix compares two direct balances, so has $B^{O(1)}$ bounds. Left rotations preserve norms, and the positive representative of point balance is unique by [Note 1859, Section 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english).

## 3. Once slightly finer indices are known, little information remains in the record

Fix $\xi>0$ and denote by $C^+$ the tuple obtained by adding $\xi$ to all $a_j$. We claim
$$
                         I(W;T\mid C^+)=o(L).                      \tag{4}
$$
This also bounds the version further conditioned on either endpoint since each endpoint is a function of $W$. Given the past, further conditioning on $C^+$ can only decrease the information of an extra answer about $W$. Thus the sum for extra questions remains $o(L)$.

At an ordinary step the frame and basis are known from the past. Take the preassigned flag representative of the relevant finer cell, transport it from the fixed frame to the current one, and take the difference of projections divided by $\sqrt2$. This predicts the signal using only the past and $C^+$. For the true signal $S_0$ and prediction $\widehat S$ we have
$$
                          \mathbb E\|S_0-\widehat S\|^2=o(1)        \tag{5}
$$
uniformly over scheduled ordinary steps. Indeed the singular value ranges, relative condition numbers of the two balances and approximation to the uniform limit, all checkable from the current history, hold with probability $1-o(1)$. Within these histories use just the current posterior, dropping mass $o(1)$ by Note 1861, (2). Its (3) gives $o(1)$ error in the projections. This avoids conditioning on future good records. Both signals are bounded, and an early stop can be padded with deterministic output. Correct approximate flags as in Note 1861.

Given the past and flag, the current output law is $K(S_0)$ in [Note 1855, (3)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english). The predicting law $K(\widehat S)$ gives each entry at least $1/(4d)$. By $\log x\le x-1$,
$$
 D_{\rm KL}(K(S_0)\Vert K(\widehat S))
                           \le C q\|S_0-\widehat S\|^2 .
$$
Conditional information given the past and $C^+$ is bounded by the average of this divergence. Replacing the prediction by the true conditional mixture subtracts the divergence of the mixture from the prediction. Each step thus costs $o(q)$ and there are $O(L/q)$ steps, proving (4). One may pad the finite record tree to fixed depth and charge each kind of answer only where it occurs in the chain rule.

## 4. Matching bounds and saturation

By (3) and (4), $H(C^+)$ is at least $4AL-o(L)$ and the entropy given either endpoint is at least $AL-o(L)$. By Note 1861, Lemma 1 each original cell meets only $O(m^{4\xi})$ finer cells, so
$$
                          H(C^+\mid C)\le 4k\xi L+O_k(1).
$$
No nesting is needed. Let $m\to\infty$ first, then $\xi\downarrow0$. This gives all three lower bounds in (1). Use the total and fixed-endpoint counts for the upper bounds. When $A\ge1$, reduce exponents proportionally to sum $1-\eta$. Each original cell meets a bounded number of the new cells. Apply the proved lower bounds and let $\eta\downarrow0$. For upper bounds use the total number of flags and the maximum degree.

For (2) write $r$ for one radius. Flags with point in an ordinary ball of diameter $O(r)$ use only $O(r^{-2})$ flag cells. Indeed the point coordinates of their centers are in a constant enlargement of this ball. The corresponding disjoint small boxes all lie in a further constant enlargement in the point coordinate, of uniform real flag volume $O(r^2)$, while each box has volume $\Omega(r^4)$. The same holds for normals, with negligible correction error. Thus $H(C\mid P),H(C\mid Q)\le 2AL+O_k(1)$. Use (1) and the ordinary ball covering counts on both sides to get (2). $\square$

These conclusions concern exponents. Independence of uniform weak limits alone would not give them. The prediction at polynomial resolution in (4) supplies the additional step.
