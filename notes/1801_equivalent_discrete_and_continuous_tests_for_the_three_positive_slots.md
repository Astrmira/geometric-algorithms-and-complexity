# 1801　三正号列的离散与连续检验等价，固定四维高斯核就够

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [四位置几何](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [向量高斯](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [English proof](#english)

<a id="main"></a>

取 $6/5<\beta<2$，令 $l=\beta/3,\ r=1-l,\ c=2-5\beta/6,\ k=1-c$。记 $Y=(X_1,X_2,X_3,U)$，$X=(X_1,X_2,X_3)$，$F=\sum X_i$。用同一底的熵，考虑
$$
 \mathcal J_\beta(Y)=\beta h(Y)+k h(F)-(\beta-c)h(X)
                 -\sum_i[r h(X_i)+l h(X_i-U)]-2r h(U).             \tag{1}
$$
连续律用微分熵，离散律用普通熵。式 (1) 等于 1798 的目标，因 $(F,X_1,X_2)$ 与 $X$ 间的换元行列式绝对值为一。

**定理。** 下列各项等价。

1. 有限支撑的标量整数律使 1699 的 $\Phi>0$。
2. 有限支撑的标量整数律使 $\mathcal J_\beta>0$。
3. 某个 $m\ge1$ 下，四个槽各取值于 $\mathbb R^m$ 的绝对连续律使 $\mathcal J_\beta>0$，式中各熵有限。
4. 标量槽上的光滑紧支撑密度使 $\mathcal J_\beta>0$。
5. 预先任选一个非退化四维高斯核 $G$。存在有限支撑整数向量 $Z\in\mathbb Z^4$，使独立和 $Z+G$ 的 $\mathcal J_\beta>0$。可要求 $Z$ 的权重有理。

其中任一项成立时，每一种检验中的正余量都无上界。否则离散两类的上确界为零。在 $\beta=\beta_G$ 时这个零上界也适用于第 3、4 类且为最优。只要有严格正余量，就有
$$
 f_2(R)=\Omega\!\left(R\frac{(\log R)^4}{(\log\log R)^\beta}\right)
$$
以及 1742 的整点版本。特别地在 $\beta=\beta_G$ 时，若第 5 项成立，可将有限混合的同一组参数保留到某个严格更小的 $\beta$。

## 1　放大离散余量，固定连续噪声

离散式 (1) 正是 $\Phi+cH(X\mid F)$，故第 1、2 项由 [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) 等价。有限律可在固定支撑上用有理权逼近。对有正余量的律取 $n$ 份独立拷贝，所有熵同时乘以 $n$。取充分大的整数底数，四个槽用同一套整数幂编码，令每个读数的坐标跨度小于底数，就同时保住了所有读数的区别，且仍为标量槽。这也适用于有限支撑的任意维整数向量。

将编码后的四元组再整体乘正整数 $D$，然后加固定独立高斯 $G$。对每个读数 $B$，
$$
                 h(DBZ+BG)=H(BZ)+h(BG)-H(BZ\mid DBZ+BG).
$$
固定有限律而令 $D$ 增大，用最近点解码，误差概率趋于零。按正确与否分组，末项至多是误差指示的熵加上误差概率乘有限支撑数的对数，故趋于零。加核的总费用趋于与 $n$ 无关的常数 $\mathcal J_\beta(G)$，先选 $n$ 再选 $D$ 就得到第 5 项。用固定的光滑紧支撑噪声甚至能使所有读数精确分离，得到第 4 项。这些论证也给出余量无上界。

## 2　连续律返回整数律

只须证第 3 项蕴含第 2 项。先把输入限在递增紧盒中并归一化。对任一读数，若原密度为 $p$，则新密度逐点几乎处处趋于 $p$，充分大时不超过 $2p$，可由未归一化推前测度的单调性看出。写新密度为 $ap,\ 0\le a\le2$，用 $2|p\ln p|+C p$ 作控制函数，各熵收敛。再卷积趋向点质量的光滑紧支撑噪声。每个读数的熵因平移混合凹性不减，且在统一紧支撑上由 $L^1$ 收敛和相对熵下半连续性得上极限不超过原值。

现在输入密度光滑且紧支撑。取整数 $D$，把 $DY$ 逐分量下取整。式 (1) 每个 $b$ 行读数矩阵 $B$ 均可补成整数幺模矩阵，$F$ 和差读数可直接保留其余坐标完成。于是
$$
               H(B\lfloor DY\rfloor)=b\ln D+h(BY)+o(1)             \tag{2}
$$
用自然对数。确实，每个格点概率是输入密度在边长 $1/D$ 的小盒上的积分。完成幺模换元后，沿其余整数坐标求和，乘 $D^b$，得到边缘密度的 Riemann 和，误差一致趋于零，因只有 $O(D^{4m-b})$ 项且输入密度一致连续。把所得密度摊在输出小盒上则一致收敛且支撑有界，积分 $-p\ln p$ 即得 (2)。所有 $\ln D$ 项相消，因为 $1+2c+\beta=3+2r$。故充分细的有限表仍有严格余量，用第 1 节的同一整数编码压为标量。

若不存在严格正余量，离散点质量给出零。

## 3　应用范围

由第 1 项，使用 1699 的条件化及补齐，其末步只保留四个普通位置时可直接删去平方读数。更直接地，由 $\Phi>0$ 得 $H(U\mid X)>0$，令 $p=H(U),\ v=(2p+\sum H(X_i)-\sum H(X_i-U))/3$。由 1699 第 1 节的估计 $v>0$。按其第 3 节将三个正号槽对称化后用速率 $p/3$ 的三个特殊块及速率 $v$ 的自由平移，四位置预算减输出熵至多为 $\sum H(X_i)-H(F)+2p$ 加任意小误差，条件平移熵至少 $H(U\mid X)+v$ 减同样小误差。只用 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 即得两种平面结论，不需平方条件。临界参数下连续的零由 1798 最优高斯达到，光滑紧支撑类用第 2 节逼近。若第 5 项选用最优核，取中心恒定也达到零。$\square$

---

<a id="english"></a>

# Equivalent discrete and continuous tests for the three positive slots

For $6/5<\beta<2$ let $l=\beta/3,\ r=1-l,\ c=2-5\beta/6,\ k=1-c$. Write $Y=(X_1,X_2,X_3,U)$, $X=(X_1,X_2,X_3)$, $F=\sum_i X_i$ and put
$$
 \mathcal J_\beta=\beta h(Y)+k h(F)-(\beta-c)h(X)
                 -\sum_i[r h(X_i)+l h(X_i-U)]-2r h(U).
$$
Use discrete or differential entropies as appropriate. This is the functional of 1798 since replacing $X$ by $(F,X_1,X_2)$ is unimodular.

**Theorem.** The following strict tests are equivalent.

1. $\Phi>0$ in [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) for finitely supported scalar integer slots.
2. $\mathcal J_\beta>0$ for such slots.
3. $\mathcal J_\beta>0$ for an absolutely continuous law on four vector slots of some common finite dimension, with all displayed entropies finite.
4. $\mathcal J_\beta>0$ for a smooth compactly supported density on four scalar slots.
5. For any prescribed nonsingular four-dimensional Gaussian $G$, $\mathcal J_\beta(Z+G)>0$ for some independent finitely supported integer vector $Z$ with rational masses.

If one succeeds, each supremum is infinite. Otherwise the two discrete suprema are zero. At $\beta_G$ the suprema for tests 3 and 4 are then zero as well.

**Proof.** The equivalence of 1 and 2 follows from 1699 since the discrete functional equals $\Phi+cH(X\mid F)$. Rational approximation preserves strictness. Independent powers multiply all entropies, and a common large integer radix preserves every relevant readout of the resulting finite vectors in scalar slots. Now multiply the encoded centers by $D$. For each readout $B$,
$$
 h(DBZ+BG)=H(BZ)+h(BG)-H(BZ\mid DBZ+BG).
$$
With centers fixed, nearest-point decoding as $D$ grows gives error probability tending to zero. The last term is bounded by the binary error entropy plus the error probability times the log support size. The Gaussian contribution to the objective is a fixed constant, absorbed by the independent powers. With a smooth compactly supported kernel the readouts can even be separated exactly. This proves 4 and 5, both implying 3.

For 3 to 2 truncate the input to increasing compact boxes and normalize. For every output with density $p$ the resulting densities are $ap$, with $0\le a\le2$ eventually, converging almost everywhere by monotonicity before normalization. Entropies converge by domination by $2|p\ln p|+Cp$. Convolve next with a smooth compactly supported approximate identity. Output entropies cannot decrease by concavity under translations. The opposite upper limit follows by $L^1$ convergence and lower semicontinuity of relative entropy on a common compact set.

For a smooth compactly supported input every $b$-row matrix $B$ used here extends to an integral unimodular change of coordinates. Thus
$$
 H(B\lfloor DY\rfloor)=b\ln D+h(BY)+o(1).
$$
After completing the coordinates, summing probabilities of input cells over the other lattice coordinates and multiplying by $D^b$ gives a uniform Riemann sum approximation to the output density. There are $O(D^{4m-b})$ terms and the input density is uniformly continuous. Spreading the scaled values over output cells gives uniform convergence on bounded support, so one can integrate $-p\ln p$. All logarithmic scales cancel since $1+2c+\beta=3+2r$. Use the common integer radix once more. Point masses give the discrete zero, and the optimal Gaussian of 1798 gives zero at the critical parameter, with approximation for test 4.

Finally, for test 1 put $p=H(U)$ and $v=(2p+\sum H(X_i)-\sum H(X_i-U))/3$. Positivity implies $v>0$ by 1699. Symmetrize the three positive slots and use the three special blocks at rate $p/3$ and free translations at rate $v$ as in 1699. The total ordinary budget minus output entropy is at most $\sum H(X_i)-H(F)+2p$ up to arbitrarily small error, and the conditional translation entropy is at least $H(U\mid X)+v$ up to that error. Their strict comparison is exactly $\Phi>0$. The four-position criterion of [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) gives the general and integer planar lower bounds at exponent $\beta$ without any square condition. At $\beta_G$ strictness would persist at some smaller exponent by continuity. $\square$
