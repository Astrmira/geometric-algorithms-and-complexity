# 1860　任意分配实画法的观测时间，每份标架只按自己的时间伸缩

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [校正](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) · [分离](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) · [单步伸缩](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#main) · [有限核验](../experiments/handbook_20261223/real_flag_frames_and_entropy.py) · [English proof](#english)

<a id="main"></a>

## 1　所有中间乘积的三个奇异值

在 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 下固定 $k$ 份两两不相容的实画法，$k$ 为任意固定正整数。作 [1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) 的观测与附加提问。每个普通步骤从这 $k$ 份中选一份，选择可依赖历史。用实的两侧共同平衡来观测。

记录每份画法在第零检查点的实点平衡坐标。此后每个普通步骤后及下一整段附加问题后均重新作点平衡，选相对正定矩阵。记从第零检查点到检查点 $j$ 为止第 $a$ 份的有序矩阵乘积为 $A_{a,j}$，新因子乘在左侧。令
$$
           T_a(j)=q\,\#\{\text{前 }j\text{ 个普通步骤中选了第 }a\text{ 份}\}.
$$
用 $\sigma_1\ge\sigma_2\ge\sigma_3>0$ 记奇异值。

**定理。** 以 $1-o(1)$ 的概率走完，而且同时对所有 $a,j$ 有
$$
 \boxed{\quad
       (\log\sigma_1,\log\sigma_2,\log\sigma_3)(A_{a,j})
                  =(T_a(j)/4,\,0,\,-T_a(j)/4)+o(L).\quad}          \tag{1}
$$
特别地，如果从不选第 $a$ 份，它在全过程中的相对条件数始终为 $m^{o(1)}$，即使其余几份合计用去 $4(1-\epsilon)L+O(q)$ 的时间。这里控制的是矩阵**乘积**。逐步相加对数条件数并不能给出 (1)。

## 2　两种更新的累计量

给每份乘积和它的逆转置各选一个固定起始单位向量 $u$。每次更新之前把已有像归一化为 $v$，该 $v$ 可由已知记录计算。相对矩阵为 $e^H$ 时，两个乘积的对数长度增长分别为 $\log|e^H v|$ 与 $\log|e^{-H}v|$，各用自己的当前方向。这用到了 $(AB)^{-*}=A^{-*}B^{-*}$。

对普通步骤，用 [1859 式 (1)](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#main) 减掉条件均值。中心差模至多 $C\delta$，故鞅平方期望至多 $O(J\delta^2)=O(L)$。最大绝对偏差以概率 $1-o(1)$ 是 $o(L)$，例如停在首次超过 $L^{3/4}$ 处估计平方期望。沿好记录，条件均值主项的和为 $T_a(j)/4$，其余是 $O(L/q)$ 个统一 $o(q)$ 的和，即 $o(L)$。

现在把一次普通步骤后的全部附加问题看成一个随机更新。设其起始旗律为 $\pi$，结束时为 $\rho$，包括被迫停止时所到达的后验。由 [1857 式 (6)](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#stop) 与互信息链式法则，
$$
                     \mathbb E\sum D(\rho\Vert\pi)=o(L).            \tag{2}
$$
也可直接逐段将对数似然比拆成各回答对数比的和，再取期望。记录树有确定的有限深度。于是以概率 $1-o(1)$，相对熵的累计值为 $o(L)$。在好记录上每一段的后验密度增益都有次幂上界。用 [1859 引理 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#kl) 得所有非线性余项的绝对值之和为 $o(L)$。线性项
$$
                  \int f_v^\pm\,d(\rho-\pi)
$$
是鞅差。其累计平方期望由 (2) 控制，再用一次最大偏差估计即得全程 $o(L)$。

以上两次鞅估计均可在原始记录空间进行。具体地，普通增量仅在当前 $v$ 已定义、所有可能输出都可作局部平衡且伸缩量至多 $C\delta$ 时启用。这些条件在回答之前就能检查，否则使用零增量。先取足够大的固定 $C$，在好记录的每个普通步骤上条件都成立。减去的是这样定义的增量在原记录空间中的条件均值。附加提问的线性项也只在段首判定 $v$ 和有界系数是否可用，若可用就在**所有回答**上取同一个系数，即使某个回答不能继续平衡。因而没有将未来的好事件加入当前滤过。余项和条件均值的渐近公式最后只在好记录上使用。

取 $u$ 依次为三个标准基向量。算子范数与三列最大长度之比在 $[1,\sqrt3]$ 内。因此 $\log\|A_{a,j}\|,\log\|A_{a,j}^{-*}\|$ 都是 $T_a(j)/4+o(L)$。因行列式一，中间奇异值的对数为 $o(L)$。有限次并集即得 (1)。$\square$

**范围。** 这里只对固定多份实画法同时跟踪。判定相容时允许复射影变换。若所有画法精确，(1) 的假设只需它们在原图上两两不射影等价。

---

<a id="english"></a>

# Each real frame stretches according to its own observation time

## 1. Singular values of every intermediate product

Fix any constant number $k$ of pairwise nonagreeing real drawings as in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). Use the observations and extra questions of [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english). At each ordinary step select one of these drawings, possibly based on the history. Use real simultaneous balance for the observation.

Record the real point-balanced coordinates of each drawing at checkpoint zero. Restore point balance by positive definite relative matrices after each ordinary observation and again after the following run of extra questions. Let $A_{a,j}$ be the ordered product for drawing $a$ from checkpoint zero up to checkpoint $j$, with new factors on the left. Write
$$
        T_a(j)=q\,\#\{\text{ordinary steps selecting }a
                                       \text{ among the first }j\}.
$$
Denote singular values by $\sigma_1\ge\sigma_2\ge\sigma_3>0$.

**Theorem.** With probability $1-o(1)$ the process finishes and simultaneously for every $a,j$,
$$
  \boxed{\quad
       (\log\sigma_1,\log\sigma_2,\log\sigma_3)(A_{a,j})
                  =(T_a(j)/4,\,0,\,-T_a(j)/4)+o(L).\quad}          \tag{1}
$$
In particular a drawing never selected maintains relative condition number $m^{o(1)}$ throughout, even if the other drawings use a total of $4(1-\epsilon)L+O(q)$ units of time. The estimate concerns the matrix **products**. Adding the individual log condition numbers would lose the conclusion.

## 2. Accumulating the two kinds of update

For each product and its inverse transpose fix an initial unit vector $u$. Before an update normalize the current image to $v$, computable from the record. With relative matrix $e^H$ the two log length increments are $\log|e^H v|$ and $\log|e^{-H}v|$, using the respective current directions. This uses $(AB)^{-*}=A^{-*}B^{-*}$.

At ordinary steps subtract the conditional mean in (1) of [Note 1859](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english). The centered differences are bounded by $C\delta$, so the martingale has second moment $O(J\delta^2)=O(L)$. Its maximal absolute deviation is $o(L)$ with probability $1-o(1)$, for instance by stopping at first passage of $L^{3/4}$ and estimating the second moment. Along good records the main terms of the conditional means sum to $T_a(j)/4$. The remaining $O(L/q)$ terms are uniformly $o(q)$, hence sum to $o(L)$.

Now regard all the extra questions after one ordinary observation as a single random update. Write $\pi$ for its starting flag law and $\rho$ for its final posterior, including the posterior at forced stopping. By (6) of [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english) and the chain rule for mutual information,
$$
                         \mathbb E\sum D(\rho\Vert\pi)=o(L).        \tag{2}
$$
Equivalently, split the segment log likelihood ratio into successive log ratios and average. The record tree has a deterministic finite depth bound. Thus the sum of relative entropies is $o(L)$ with probability $1-o(1)$. On good records each segment has posterior density gain at most a subpower. Lemma 2 of [Note 1859](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english) gives a total absolute nonlinear remainder $o(L)$. The linear terms
$$
                         \int f_v^\pm\,d(\rho-\pi)
$$
are martingale differences. The second moment of their sum is controlled by (2), so another maximal estimate gives $o(L)$ throughout.

Both martingale arguments can be performed on the original record space. Specifically, enable the ordinary increment only if the current $v$ is defined and all possible outcomes admit local balancing with log stretch at most $C\delta$ in modulus. These conditions can be checked before the answer. Otherwise use zero. For sufficiently large fixed $C$ the conditions hold at every ordinary step on good records. Subtract the conditional mean of this increment on the original record space. For the extra questions test availability of $v$ and the bounded linear coefficient only at the start of the segment. If available use that coefficient for **every outcome**, even one for which balancing cannot continue. Thus the current filtration contains no future success condition. Use the asymptotic remainder and drift formulas only on good records at the end.

Use the three standard basis vectors in turn for $u$. The ratio of operator norm to largest column length lies in $[1,\sqrt3]$. Thus $\log\|A_{a,j}\|$ and $\log\|A_{a,j}^{-*}\|$ both equal $T_a(j)/4+o(L)$. The determinant is one, giving log middle singular value $o(L)$. Take a finite union to conclude (1). $\square$

**Scope.** We track any fixed number of real drawings. Agreement allows complex projectivities. For exact drawings the separation assumption simply requires pairwise projective inequivalence on the original graph.
