# 2238　给定总和再拆成三项，交叉配对的余量控制三项的相关

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [2215](2215_overlap_through_one_intermediate_reading.md) · [2216](2216_resampling_implicit_positions_for_sparse_translation_tables.md) · [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md) · [有限核验](../experiments/handbook_20261223/two_splices_and_the_cost_of_a_shared_marker.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两个恒等式

沿用 [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s2)，记录律任意。记
$$
 \begin{aligned}
 B&=\sum_i Y_i,\qquad W=U+B,\qquad F=U+W,\qquad D_1=x+y-2s,\\
 P_i&=I(X_i;Z_i),\qquad R_i=I(Y_i;Q_i),\\
 J&=\sum_i H(Q_i)-h-2s,\qquad K=\sum_i H(Y_i\mid W)-H(Y_1,Y_2,Y_3\mid W),\\
 L&=\sum_i D_{1,-i},\qquad M=\sum_i I(Y_i;Z_i).
 \end{aligned}
$$
这些量中 $J,K,L,M$ 都非负。$J$ 是给定 $U$ 后三对 $Y$ 的熵之和减去三元联合熵的两倍，按链式法则展开即可。$D=aD_0+rD_1$。

把 [2104 第二节](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s2) 中两次放弃的量都保留，得
$$
 \begin{aligned}
    3D_1-D_0 &= \sum_i P_i+J+L,\\
    2D_1+D_0-2I(U;W)&=J+L+K+M,\qquad
    \sum_i R_i=D_0+J.                                               \tag{1}
 \end{aligned}
$$
确实，$\sum_i H(Z_i)=2x+2y-h-2s-J-L$。对第一式用 $P_i=H(X_i)+H(Z_i)-s$。对第二式用
$$
 \sum_i H(Z_i)+y=M+3H(W)+\sum_i H(Y_i\mid W)
                       =M+2H(W)+s+K,
$$
最后一步因为 $W$ 与三列 $Y$ 一起能恢复记录。第三式直接展开。

特别地，当 $2/7\le r<1/2$ 时，取
$$
 t=2(1-2r)/3,\qquad c=(r-t)/3=(7r-2)/9 .
$$
在 (1) 中以 $c$ 乘第一式、$t/2$ 乘第二式，用 $D_0\ge I(U;B)$ 及第三式，得到
$$
 \boxed{D\ \ge\ t[I(U;W)+I(U;B)]+c\sum_i (P_i+R_i).}              \tag{2}
$$
确切余量为 $t[D_0-I(U;B)]+(t/2)(J+L+K+M)+cL$。因此同时在几列使用 [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s3) 的乘积律测试时，可以把同一份相关重复出现的部分从 $J$ 里扣掉。

<a id="s2"></a>

## 2　另抽一条同平移的记录

现在取均匀律，设 $\mathcal D\le C_*$，$r$ 固定在 $(0,1/2)$。写
$$
                 \alpha_i=\frac{A_i}{NC_i}.
$$
若一批列 $i\in I$ 满足 $\alpha_i\to0$，则对任意固定 $0<v<1$，
$$
 \boxed{vI(U;W)+(1-v)I(U;B)
              \ge |I|[-v\ln v-(1-v)\ln(1-v)]-o(1).}                \tag{3}
$$
这里只给一个总标记，允许它没有预先给出的加法分解。将证明中所有误差合起来，在非空 $I$ 及 $d=\min_{i\in I}\ln(1/\alpha_i)\ge 10$ 时，$o(1)$ 可换成 $O_{r,v,C_*}((1+\ln d)/d)$。

**证明。** 由 [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s2) 及 (1)，$D_0,D_1,\mathcal D_0,I(U;W),I(U;B),K$ 都有界。给定 $U$ 后，按原来的条件律独立重抽一条记录，记其变量为 $W',Y_1',Y_2',Y_3'$ 等。于是
$$
               U=W'-Y_1'-Y_2'-Y_3'.
$$
给定 $W'$，三元组 $Y'$ 和 $U$ 互相决定。一个方向由等式给出，另一个方向因为 $F'=U+W'$ 单射。

依任意次序依次读三项。读到 $Y_i'$ 前，旁信息 $A$ 为 $W'$ 及已读各项，未读的其余项合记为 $T$。把已知常量并入尾部，有
$$
 U=-Y_i'+u_T,\qquad B=W-U,\qquad F=W+U .
$$
对 [2215 第一节](2215_overlap_through_one_intermediate_reading.md#s1) 考察的中间读数，有
$$
 I(Y_i'; B-Y_i'\mid A)
      \le I(Y_i';T\mid A)+I(Y_i';W\mid A,T)
      \le K+I(U;W).                                                 \tag{4}
$$
第一项用给定 $W'$ 后三项的总相关控制。第二项先并入全部重抽变量，再用它们与实际记录给定 $U$ 后独立。该引理中的两个总互信息同样有界，外推歧义为零。

给定 $A,T$ 就是给定 $(W',Y_{-i}')$。其不同取值数至多 $A_i C_jC_k$，因为可用 $(X_i',Y_{-i}')$ 恢复。重抽的整条记录仍服从均匀律，故
$$
 \mathbb E\max_b\Pr(Y_i'=b\mid A,T)
     \le A_i C_j C_k/S=\alpha_i e^{\mathcal D_0}.                  \tag{5}
$$
对 $i\in I$ 在 2215 中取阈值 $L_*=d/10$，$\delta=1/L_*$。用 (5) 和 Markov 不等式，其重标签概率至多 $e^{\mathcal D_0-3d/10}$。由 (4) 及该引理得
$$
 vI(Y_i';W\mid A)+(1-v)I(Y_i';B\mid A)
             \ge -v\ln v-(1-v)\ln(1-v)-O_{r,v,C_*}((1+\ln d)/d).
$$
对三项相加，未收费列用零下界。左边按链式法则合并，补回 $W'$ 所给的信息，恰为 (3) 左边。证毕。

这里的重抽与 [2216](2216_resampling_implicit_positions_for_sparse_translation_tables.md) 作用不同。由 (1) 先控制 $K$，在 (4) 中便只需一次重抽。即使两列的 $\ln(1/\alpha_i)$ 相差任意大，(5) 仍对每列分别有效。
