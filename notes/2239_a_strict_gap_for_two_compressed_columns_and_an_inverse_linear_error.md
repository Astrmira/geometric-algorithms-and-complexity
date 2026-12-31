# 2239　两列同时大幅压缩有严格损失，单层最优值与二元熵只差逆一次量

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md) · [2238](2238_resampling_at_the_same_shift_and_three_conditional_summands.md) · [有限核验](../experiments/handbook_20261223/two_splices_and_the_cost_of_a_shared_marker.py)

<a id="main"></a>

<a id="s1"></a>

## 1　压缩的量及代价

用 [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md) 的全表支持数，记 $\alpha_i=A_i/(NC_i)$。分母是所有可能的平移与移后读数的组合数。把 $\alpha_i$ 按从小到大排列。考察固定 $0<r<1/2$，令
$$
 \Phi(u,v)=(u+v)\ln(u+v)-u\ln u-v\ln v,\qquad
 L_r=\begin{cases}
  \Phi(r,1-5r/2),&0<r<2/7,\\
  \dfrac{2(4-5r)}9\ln 2,&2/7\le r<1/2 .
 \end{cases}
$$
若有 $b$ 列满足 $\alpha_i\to0$，则
$$
                         \liminf\mathcal D\ \ge b L_r .              \tag{1}
$$
在 $r=1-\beta_G/3$ 处 $2L_r\approx0.68805140$，$\mathcal E\approx0.64947055$。因此分给两列、使两列的 $\alpha_i$ 都趋零，代价严格高于 [2237 第四节](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s4) 的一列构造。

**证明。** 取有限下极限的子列即可。令 $P_i,R_i$ 同 [2238](2238_resampling_at_the_same_shift_and_three_conditional_summands.md#s1)。由 [2237 式 (4)、(5)](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s3) 的同一支持比较，在每个压缩列上
$$
                 P_i+R_i\ge2\ln 2-o(1).
$$
对 $r\ge 2/7$，再用 [2238 式 (3)](2238_resampling_at_the_same_shift_and_three_conditional_summands.md#s2) 的 $v=1/2$ 得 $I(U;W)+I(U;B)\ge 2b\ln 2-o(1)$。代入该篇式 (2)，用 $t+c=(4-5r)/9$ 即得 (1)。对 $r<2/7$，用该篇式 (1) 的第二行得
$$
 D\ge r I(U;W)+(1-5r/2)I(U;B).
$$
将这两个权归一化使用该篇式 (3) 即可。

<a id="s2"></a>

## 2　误差的阶

**定理。** 若 $2L_r>\mathcal E$，则对全部 $N$ 有
$$
 \boxed{\mathcal D\ \ge\ \mathcal E-O_r(1/N).}                       \tag{2}
$$
对所有充分大的 $N$，存在例子使 $\mathcal D\le \mathcal E-1/N+O_r(1/N^2)$。所以上述误差的阶不能再减。这里没有确定 $1/N$ 前的最优常数。

事实上对任意 $0<\gamma<2L_r-\mathcal E$，凡 $\mathcal D\le\mathcal E+\gamma$ 的表，均有
$$
 \alpha_2,\alpha_3\ge c(r,\gamma)>0,\qquad
                  A_1\le C(r,\gamma) C_1.                           \tag{3}
$$
否则取第二小比值趋零的序列，与 (1) 矛盾。最后一条再用 [2237 第三节](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s3) 的乘积恒等式。现取 $\gamma$ 为允许上界的一半。对 $\mathcal D\le\mathcal E$ 的表，代回 2237 式 (5) 得 $p_1+q_1\le 1+O_r(1/N)$，由该篇式 (4) 即得 (2)。反例方向用该篇第四节。

例如 $0<r\le 37/100$ 都满足 $2L_r>\mathcal E$。在 $0<r\le1/4$ 用 $1-5r/2\ge(1-r)/2$ 和 $\Phi$ 严格递增、一次齐次。在 $1/4\le r<2/7$ 用 $1-5r/2\ge r$，故 $2L_r\ge4r\ln 2\ge\ln 2$。其余区间用 $L_r$ 递减，$\mathcal E$ 递增，右端分别有 $2L_r>0.6623$，$\mathcal E<0.6590$。

<a id="s3"></a>

## 3　近最优表中能读回多少

取均匀律。设 $\mathcal D\le\mathcal E+\epsilon$，$0\le\epsilon\le\gamma$，仍在 (2) 的参数范围。记 $\eta=\epsilon+1/N$。由 (3)、[2237 式 (2) 至 (5)](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s2) 可知
$$
 \begin{aligned}
  D_{0,-1}+D_{1,-1}+\mathcal D-D &=O_{r,\gamma}(\eta),\\
  |p_1-r|+|q_1-\lambda|&=O_{r,\gamma}(\sqrt\eta),\\
  H(U\mid X_2)+H(U\mid X_3)&=O_{r,\gamma}(1).
 \end{aligned}                                                       \tag{4}
$$
第一式把所有非负余量保留。第二式用 $p_1+q_1\ge e^{-\epsilon}$ 及二元相对熵
$D_{\rm KL}((r,\lambda)\Vert(p_1,q_1)/(p_1+q_1))=O_{r,\gamma}(\eta)$，在最小点附近二阶展开即可。最后一式因 $H(X_i)\ge\ln A_i-O_{r,\gamma}(\eta)$，而
$H(U\mid X_i)=H(U,Y_i)-H(X_i)\le\ln(NC_i)-H(X_i)$。特别地，当 $N\to\infty,\epsilon\to0$ 时，$U,Y_2,Y_3$ 的联合律与各支持上均匀律的乘积的相对熵趋零。

对许多层一起编码，(2) 仍只收一次费。只有逐层可拆成相应单层表且费用相加时，才能直接逐层使用 (2)。
