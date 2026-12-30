# 2166　先扣除各档精度共用的整数关系

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2162](2162_projecting_observations_removes_the_old_covolume.md) · [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　什么费用可以预先扣掉

对 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s1) 的数据，固定每一级有理子空间上的非负有界函数 $w_j$。要求 $w_j(0)=0$，随包含单调，且超模。先于精度和抽样选定，所有轮次、所有样本用同一个函数。

从 $F_{0,h}=0$ 开始，记 $U=K_j$，$B=K_{<j}$，$V=K_{j-1}$，定义
$$
\begin{split}
  P_{j,h}(U,V)&=3H(U)-w_j(U)+L_h(\Pi_{V^\perp}A_j|_U),\\
  F_{j,h}(K)&=P_{j,h}(U,V)+F_{j-1,h}(B),\\
  F^-_{j,h}(K)&=P_{j,h}(U,V)+\tfrac12 F_{j-1,h}(B).
\end{split}
$$
唯一的数值限制是在最粗精度 $h_*=\max_i h_i$ 要求
$$
                   F^-_{j,h_*}(K)\ge0\quad\text{对一切 }j,K.        \tag{1}
$$
在更细精度处自动成立。给 $F,F^-$ 各加第 $j$ 级的观察费 $L_\eta(\Pi_{U^\perp}Y)$，取极小并除以 $g$，定义本篇的 $r_{j,h}(Y),r^-_{j,h}(Y)$。有界的扣除量保证极小值取到。把 $G_j,B_{i,j}$ 都按这些函数重算。

**结论。** [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s1) 的计数式原样成立，常数仍只依赖 $d$。在选定全表后，可以对所有满足 (1) 的扣除方案取下确界。

<a id="s2"></a>

## 2　次模性和子表比较

$F_{j,h}-2H(U)$ 联合次模。归纳时写成
$$
 C_{j,h}(U,V)-w_j(U)+F_{j-1,h}(B)-H(V).
$$
相同理由给出 $F^-_{j,h}$ 次模，因为 $\frac12 F_{j-1,h}-H(V)$ 次模，且 $F^-_{j,h}$ 在第 $j$ 级还多留了两份 $H(U)$。故加观察后仍然联合次模。

写 $R_{j,h}(K;Y),R^-_{j,h}(K;Y)$ 表示加观察后、未取极小也未除以 $g$ 的费用。对 $ZZ^*\preceq YY^*$ 有
$$
                  \tfrac12 r_{j,h'}(Z)\le r_{j,h}(Z)+G_j(Y).         \tag{2}
$$
照 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s2) 可先令 $Z$ 是子列阵。取 $r_{j,h'}(Y)$ 与 $r_{j,h}(Z)$ 的极小点 $K=(U,B)$、$K'=(U',B')$。记 $D=U\cap U'$，$V'=K'_{j-1}$。用 $K+K'$ 试算 $r^-_{j,h}(Y)$。在旧精度对 $R^-$ 用次模性，并保留第一份费用中的精度差与半份低次费用，得到
$$
\begin{split}
 &R_{j,h'}(K;Y)+R_{j,h}(K';Z)-R^-_{j,h}(K+K';Y)\\
 &\ \ge R^-_{j,h}(K\cap K';Z)+\tfrac12 F_{j-1,h'}(B)
     +P_{j,h'}(U,V)-P_{j,h}(U,V).
\end{split}
$$
最后的差非负，把 $U$ 缩成 $D$ 只会减小，理由见 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s2)。又
$$
 R^-_{j,h}(K\cap K';Z)\ge
 \tfrac12[P_{j,h}(D,V)+L_\eta(\Pi_{D^\perp}Z)] .
$$
事实上左边非负，又不小于方括号本身，因为 $V\cap V'\subset V$。合并可得右边至少是 $\tfrac12 R_{j,h'}((D,B);Z)$。这里不要求 $P$ 本身非负。取极小即得 (2)。

<a id="s3"></a>

## 3　下一级观察

[2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s3) 的式 (3) 也成立。在 [2162](2162_projecting_observations_removes_the_old_covolume.md#s2) 的交换中用 $K+P$ 试算旧精度费用，此处 $P$ 表示各级差列张成的子空间组。每个 $w_k$ 都不减，故估计增加量时可忽略扣除。未扣除的 $F_{j,h}$ 恰是 [2162](2162_projecting_observations_removes_the_old_covolume.md#s1) 前 $j$ 级的未观察费用再加一份 $H(K_j)$。这一份的增加至多 $H(P_j)=O(nM)$。交换后下一级的观察仍能配半份 $F_{j-1,h}$，因此
$$
  \tfrac12 r_{j-1,h}(X_{j-1})
   \le G_j(Y)+r_{j,h'}(Y+D_j)-r_{j,h'}(Y)+O(jnM/g).
$$
第零级仍用原约定。至此 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s2) 的抽样与相加逐步适用。所有精度用同一批 $w_j$，所以固定全表的费用仍能单调求和。

<a id="s4"></a>

## 4　按嵌套的子空间给出扣除量

选定较低次的函数后，给第 $j$ 级一条有理子空间链 $0=U_0\subsetneq U_1\subsetneq\cdots\subsetneq U_b$。设
$$
 p_l=\min_{\substack{T\supseteq U_l\\ B}}
 \left[3H(T)+L_{h_*}(\Pi_{V^\perp}A_j|_T)+\tfrac12 F_{j-1,h_*}(B)\right],
 \qquad V=K_{j-1}\text{ 来自 } B.
$$
有 $0=p_0\le p_1\le\cdots\le p_b$。取
$$
                  w_j(T)=\sum_{l=1}^b(p_l-p_{l-1})
                                    \mathbf1_{\{U_l\subseteq T\}} .
$$
包含固定子空间的指示函数超模。每次只扣掉 $T$ 所含最大一档的 $p_l$，故 (1) 成立。还可以给几个这样的方案取凸组合。这里的链不必逐维增加。
