# 751　平面弱网的近极值表只剩一个极小正奇异方向

2026-12-19 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [原来的常数维条件](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main) · [三个方向](748_three_small_singular_values_for_row_interpolation.md#main) · [五段](750_one_horizontal_width_for_early_recovery_and_middle_growth.md#main) · [凹链](421_strictly_concave_rows_and_rank_separated_chords.md#rank)

<a id="main"></a>

## 1　把正奇异空间压到一维

设平面凸集弱 $1/R$ 网的最坏最小大小 $f_2(R)$ 没有任何固定幂次改进 $O(R^{3/2-\epsilon})$。

**定理 1。** 沿一列 $m\to\infty$，有 $N=m^{3+o(1)}$ 个标号，横坐标 $x\in[0,1]^N$、真实高度 $Y\in\mathbb R^N$，有 $Q\ge8$ 和 $B=m^{1-o(1)}$。存在一个只用内插系数的矩阵 $M$，由早期表各行相对于两端的全部内插误差及额外一个三点式组成。记 $n$ 为早期表两侧大小之和，$A=(nQ)^{1+\log\log(4n)}$。有绝对常数 $C$ 使
$$
       \ker M=\operatorname{span}(1,x),\qquad
       0<\sigma_3(M)\le Q^{-B},\qquad \sigma_4(M)\ge A^{-C},        \tag{1}
$$
奇异值从小到大排列。令 $v$ 为 $Y$ 在第三右奇异方向上的正交投影。另有 $m^{3+o(1)}$ 条晚期行，每行保留 $m^{1-o(1)}$ 项，任意两行最多共用一个标号。写 $L_P$ 为三点按横序中间高度减去两端内插值的线性泛函。

* 每行的**所有**三点组在真实表上均有 $L_P(Y)>0$，并且同时有
$$
       \left|L_P(v)/L_P(Y)-1\right|\le Q^{-B},\qquad
       \min_{z^\top M=L_P}\|z\|_1\ge Q^B .                          \tag{2}
$$
* 每行可指定按横序相隔的三组位置，每组 $m^{1-o(1)}$ 项，任取三组各一项，$L_P(Y),L_P(v)$ 都在本行分到的正闭区间。不同区间依次至少隔两倍，同区间每标号只用 $m^{o(1)}$ 次。可取同区间标号不交的匹配，总三元组数至少 $NB$。相邻所选组之间的横距至少 $8/Q$。

这只在逼近 $3/2$ 时断言一维。对任意较小的固定指数反设，580 的常数维结论仍有自己的适用范围。

<a id="late"></a>

## 2　两次使用同一个长行选择

按 [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 作对角选择，附加 [421 推论 2](421_strictly_concave_rows_and_rank_separated_chords.md#main)。于是得到 750 的条件，且所有原行严格凹。具体地，$N_0,J_0=m^{3+o(1)}$，重复使用门槛的因子为 $\log^{O(1)}(2m)$，共点行方向区间不交。对非等权情形先按 580 的有理逼近处理，常数倍参数不影响是否存在固定改进。采用 750 的 $E,B_1,W,B_2,F,U,\tau,\tau_1,Q$，把该篇增长指数记为 $B_0$，记 $N=|U|$。

在 $W,F$ 中分别作以下选择。记所在段为 $G$，$h_*=\min_G H_i$。只用 750 第二项给的行及其 $l$ 个标号。取 $K=m^{o(1)}\to\infty$ 同时支配 $T,\log(2m),m/l,N_0/m^3,J_0/m^3$ 以及 $m^3$ 除以可用行数。初始至少 $m^4/K^2$ 次出现。取
$$
         t_*=\lfloor m/K^{10}\rfloor,\qquad t=\lceil K^{100}\rceil .
$$
先略去每标号本段前 $t_*$ 次使用，损失至多 $N_0 t_*$。历史仍含这些使用。在每个余项上，按原行号与本段倒数第 $t$ 次先前使用的行号差选二进档 $[d,2d)$，同 [373 §2](373_multiple_matchings_at_separated_scales_of_affine_error.md#time)。保留出现最多的一档，丢去此档不足 $\max(m/K^6,l/L^3)$ 项的行，$L=\log(2m)$。共有 $O(L)$ 档，所选档至少占可用行数乘 $l$ 的 $\Omega(1/L)$。第一门槛丢失至多 $J_0m/K^6$，第二门槛丢失至多可用行数乘 $l/L^3$，故仍有 $m^{4+o(1)}$ 次出现。

以原行号每 $d$ 行一块，第 $b$ 块的每个余项都有 $t$ 次先前高度至少为
$$
                h_b=\max(h_*,H_{\max(1,(b-2)d+1)})
$$
的使用。本块每标号至多留 $t$ 次。令 $H_b^+$ 为该块末行高度（末块截断）。只留按 $b$ 模三出现最多的一类，后一块的 $h$ 至少为前一块的 $H^+$。

按 [421 引理 3](421_strictly_concave_rows_and_rank_separated_chords.md#rank)，有 $t_*$ 次历史对应的秩门槛至多 $K^{16}$，有 $t$ 次的门槛至多 $m/K^{90}$。在每行按横序每隔 $\lceil K^{16}\rceil$ 项取一项，故**全部三点**有 $L_P(Y)>h_*/32$。在隔项前的序列取最前、中间、最后各八分之一，三组均保留 $m^{1-o(1)}$ 项。对跨组任意三点，
$$
                        h_b/32<L_P(Y)\le H_b^+/50.                  \tag{3}
$$
各组间原有超过 $l/L^4$ 个位置，用 750 即可。

将保留非空块按次序模四分组，取出现最多的一组。用区间 $[h_b/40,H_b^+/40]$。由 (3)，每个非空块有 $H_b^+>(50/32)h_b$。这样相邻入选块中间至少跳过三个原非空块，$(50/32)^3>2$。三组中逐行配出 $m^{1-o(1)}$ 个不交三元组，每个标号在该块至多被用 $t$ 次，贪心抽取匹配至多再损失 $3t$ 倍。总匹配数为 $m^{4+o(1)}$。

<a id="spectrum"></a>

## 3　额外三点式把精确核固定下来

用 750 的早期表建立端点内插矩阵 $M_0$。由 748 及 749 式 (2)，$\sigma_4(M_0)\ge A^{-C}$，且
$$
                         \|M_0Y\|_2\le m^{O(1)}\tau .
$$
从 $W$ 取上节给出的一个三点式 $L_0$，其值大于 $Q^{10B_0}\tau/32$。若 $M_0$ 的核恰有三维，则 $Y$ 到该核的二范数距离至多 $A^C m^{O(1)}\tau$。由于 $\|L_0\|_2\le2$，$L_0$ 不能在该核上恒为零。这里及下文使用
$$
            A^{O(1)}m^{O(1)}=Q^{o(B_0)}
$$
因为 $Q\ge8$ 及 $B_0=m^{1-o(1)}$。于是无论原核为二维还是三维，附加 $L_0$ 后的 $M$ 精确核都是 $\operatorname{span}(1,x)$。其第四小奇异值只会升高，且 $\|MY\|_2\le m^{O(1)}\tau_1$。

按 $Y=Y_{\rm aff}+v+z$ 正交分解，$z$ 为第四方向起的部分。故
$$
                    \|z\|_2\le A^C m^{O(1)}\tau_1 .
$$
而 $F$ 中全部保留三点有 $L_P(Y)>Q^{10B_0}\tau_1/32$。故 $v\ne0$，有 (2) 的相对误差，并且 $\sigma_3(M)\|v\|_2\le\|MY\|_2$ 给出 (1) 的上界。又 $L_P$ 消去精确核，故可由矩阵行表示，在 $Y$ 上求值即得 (2) 的系数下界。三组的 (3) 有足够余量容纳相对变化。最后把 $B$ 取成 $B_0$ 与总匹配数除以 $N$ 中较小者即可。$\square$

这个方向有极小的正奇异值。尚未排除它在同一份向量上承载全部分离尺度。

<a id="english"></a>

## English proof

Suppose the planar weak net exponent $3/2$ admits no fixed power improvement. Along a sequence $m\to\infty$ we obtain $N=m^{3+o(1)}$ labels, abscissae $x\in[0,1]^N$, heights $Y$, a scale $Q\ge8$ and $B=m^{1-o(1)}$. A matrix $M$ of endpoint interpolation errors on the early table plus one more triple satisfies (1), with $n$ the sum of the early side sizes and $A=(nQ)^{1+\log\log(4n)}$. Singular values are in increasing order. For the projection $v$ of $Y$ on the third right singular direction, (2) holds simultaneously on every triple of $m^{3+o(1)}$ late rows of $m^{1-o(1)}$ labels each. Here $L_P$ is middle height minus chord height, positive on the true rows. Two rows share at most one label. Each row has three groups in horizontal order of $m^{1-o(1)}$ positions each, with gaps at least $8/Q$. All choices of one position per group give real and projected errors in the row's positive closed interval. Successive intervals are separated by a factor of at least two. Each label occurs at most $m^{o(1)}$ times per interval, and one can obtain at least $NB$ triples in total, disjoint within each interval.

Use the diagonal selection of 405 §2 and the strict concavity of 421, Corollary 2. This gives 750 with $N_0,J_0=m^{3+o(1)}$ and polylogarithmic history factor. The passage from finite weights by rational approximation as in 580 costs only a fixed change in the net parameter. Use the five blocks and parameters of 750, writing $B_0$ for its growth exponent and $N=|U|$.

In either block $G=W,F$, put $h_*=\min_G H_i$ and use its rows of length $l$ in $U$ from 750. Take $K=m^{o(1)}\to\infty$ bounding $T,L=\log(2m),m/l,N_0/m^3,J_0/m^3$ and $m^3$ divided by the number of available rows. Initially there are at least $m^4/K^2$ incidences. Let $t_*=\lfloor m/K^{10}\rfloor$, $t=\lceil K^{100}\rceil$. Skip the first $t_*$ uses of each label in this block but still count them in the history. This costs at most $N_0 t_*$. At each remaining incidence use the dyadic bin $[d,2d)$ of the original row index difference to the $t$-th preceding use in this block, as in 373 §2. Keep the most frequent bin. Of $O(L)$ bins, this one contains at least an $\Omega(1/L)$ fraction of the initial incidences. Discard rows shorter in this bin than $\max(m/K^6,l/L^3)$. The two losses are at most $J_0m/K^6$ and the number of available rows times $l/L^3$, leaving $m^{4+o(1)}$ incidences.

In each block of original row indices $bd+1,\ldots,(b+1)d$, truncated at the end, every remaining label has $t$ previous uses of height at least $h_b=\max(h_*,H_{\max(1,(b-2)d+1)})$. Each label remains at most $t$ times there. Write $H_b^+$ for the final height of the block. Retain the heaviest residue class of $b$ modulo three. The next lower height is at least the previous upper height.

Lemma 3 of 421 gives rank thresholds at most $K^{16}$ using $t_*$ histories and $m/K^{90}$ using $t$ histories. Keep every $\lceil K^{16}\rceil$-th position in horizontal order, so every triple has $L_P(Y)>h_*/32$. In the original bin subsequence take its first, middle and last eighths. Each contains $m^{1-o(1)}$ retained positions and all cross-group triples satisfy (3). The intervening gaps contain more than $l/L^4$ positions before thinning, giving horizontal separations at least $8/Q$ by 750.

Take the heaviest class modulo four in the ordered list of remaining nonempty blocks and use $[h_b/40,H_b^+/40]$. Every nonempty block has $H_b^+>(50/32)h_b$. Consecutive chosen blocks skip at least three others, giving a ratio greater than $(50/32)^3>2$. On each row form $m^{1-o(1)}$ disjoint triples across groups. Greedy matching within a block costs at most a factor $3t$ by the label multiplicity bound. The total matching size is $m^{4+o(1)}$.

Let $M_0$ be the early endpoint matrix. By 748 and (2) of 749, $\sigma_4(M_0)\ge A^{-C}$ and $\|M_0Y\|_2\le m^{O(1)}\tau$. Take one chosen triple $L_0$ in $W$, with $L_0(Y)>Q^{10B_0}\tau/32$. If the early kernel has dimension three, the distance of $Y$ to it is at most $A^C m^{O(1)}\tau$. Since $\|L_0\|_2\le2$, the functional cannot vanish on that kernel. Here $A^{O(1)}m^{O(1)}=Q^{o(B_0)}$ as $Q\ge8$. Whether the early kernel has dimension two or three, appending $L_0$ gives $\ker M=\operatorname{span}(1,x)$. The fourth smallest singular value cannot decrease and $\|MY\|_2\le m^{O(1)}\tau_1$.

Decompose $Y=Y_{\rm aff}+v+z$ orthogonally. Then $\|z\|_2\le A^C m^{O(1)}\tau_1$. Every retained triple of $F$ has $L_P(Y)>Q^{10B_0}\tau_1/32$. This gives $v\ne0$, the relative bound in (2) and the upper bound in (1) by $\sigma_3(M)\|v\|_2\le\|MY\|_2$. Each $L_P$ annihilates the kernel. Evaluate any row representation on $Y$ for the coefficient lower bound in (2). The margins in (3) absorb the relative changes. Take $B$ to be the smaller of $B_0$ and the final matching size divided by $N$. $\square$

This one-dimensional conclusion is for the near-critical regime. It leaves open whether one positive singular direction can carry all these scales.
