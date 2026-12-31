# 2327　临界早图上一套线性读数的关联误差必须有高秩

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2326](2326_propagating_bounded_spans_along_incidence_walks.md) · [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md) · [有限核验](../experiments/handbook_20261223/contact_selectors_masks_and_homogeneous_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只计算读数之间的不一致

取 [2320](2320_late_scales_on_sparse_subsets_and_linear_parameter_costs.md#s1) 的固定早图，$L=\ln(1/\tau)$。沿用 [2321](2321_seven_thirds_for_rational_single_coordinate_predictions.md#s2) 的对偶约定。位置可以是原点也可以是原行，相邻两端满足
$$
                 z_p=c_i t_p+d_i+O(\tau).
$$
同位置相邻各行斜率间距、同行各位置的第一坐标间距都大于 $1/m$。给子图，其位置度与行长分别是 $m^{u+o(1)},m^{b+o(1)}$，两者主幂为正，且
$$
                              2u+b>2 .                          \tag{1}
$$
假设有一列任意多的公共实数 $Z$，和如下读数
$$
                   t_p^0,\qquad y_p Z,\qquad s_i Z,\qquad e_i Z ,
$$
分别读出 $t_p,z_p,c_i,d_i$，误差至多 $e^{-B}$。$t_p^0$ 为有理数，其余三个读数的系数是有理行。可往 $Z$ 中放一项一。所有有理数或行的高度约定为**同一行共用一个正整分母**，该分母及所有整数分子的模至多 $e^H$，$H\ge1$。各行可分别清分母。定义
$$
                 R=\operatorname{rank}_{\mathbb Q}
                   \{y_p-t_p^0 s_i-e_i:(p,i)\text{ 为指定旗}\}.
$$
即使读数在真实 $Z$ 上极准，这一秩仍然只看系数。

**结论。** 不可能有
$$
                 \frac{\min(B,L)}{(R+1)(H+\ln(2m))}
                                 \longrightarrow\infty .          \tag{2}
$$
不计 $Z$ 的长度，也没有要求实际参数有界。若 $H=m^{o(1)}$，读数精度达到 $\exp(-m^{1-o(1)})$，就要求 $R\ge m^{1-o(1)}$，因而 $Z$ 的长度也至少为这个量级。这里先给一个假设 (1) 下可直接核对的版本。

<a id="s2"></a>

## 2　只修正主元坐标

取 $R$ 个独立误差行组成矩阵 $A$。每个读数在真值处有绝对常数界，故
$$
                       \|AZ\|_\infty\le C(e^{-B}+\tau).
$$
行内统一清分母只需增加 $O(H)$ 位。取一组可逆主元列 $A_I$，把 $Z_I$ 改成 $Z_I-A_I^{-1}AZ$，其他项不改，记新列为 $Z'$。若 $R=0$ 此步为空。由子式展开，修正量至多
$$
       (e^{-B}+\tau)\exp\big(C_0(R+1)(H+\ln(2m))\big).
$$
用了 $R$ 不超过总旗数，故 $\ln(R+1)=O(\ln(2m))$。即使表很长也只改变 $R$ 项，所有读数的变化量有同样的界，常数可以加大。若原表放入常数一，修正后该槽可以变化，后面不用它仍为一。

更重要的是可对整个 $\ker A$ 使用行消元。把每个系数行限制到该核，保留非主元列为坐标，记限制后的行加横线。由 $A_I$ 的同一份行列式作分母，各行的统一分母及整数分子的对数仍至多
$$
                           H_1=C_1(R+1)(H+\ln(2m)).
$$
现在作为向量恒等式有
$$
                         \bar y_p=t_p^0\bar s_i+\bar e_i .         \tag{3}
$$
新的实际参数取 $Z'$ 的非主元分量。由 (2)，全部读数误差至多 $\exp(-\min(B,L)/2)$，且 $t_p^0$ 仍在同行互异。

<a id="s3"></a>

## 3　用空间的维数代替全部自由变量数

对位置赋向量 $v_p=\bar y_p$。每行的全部向量由 (3) 落在至多二维空间。取充分小的 $\eta>0$，由 [2326 第 4 节](2326_propagating_bounded_spans_along_incidence_walks.md#s4) 得至少 $m^{2u+b-\eta}$ 条原行，每行至少两个位置的向量都在同一个固定维空间里。因 $t_p^0$ 互异，由两位置相减亦知这些行的 $\bar s_i,\bar e_i$ 均在该空间里。

从所得系数行中取一组基，长度至多固定的 $K$。以至多 $K$ 个主元列用 Cramer 法则，每个待用行都是基的有理线性组合，分子分母位数至多 $O_K(H_1)$。把每根基在新实际参数上的作用值各当作一个公共实数，得到上述原行的两个坐标各自的单值读数。所用整式是一次式，系数对数一范数至多 $O_K(H_1)$。

取 $2u+b-\eta>2$。由 (2)，[1901 第 1 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 或 [2318](2318_growing_shared_parameter_lists_for_two_coordinate_predictions.md#s1) 的精度预算均满足。如此多的同侧标号同时读出两个坐标，与平方门槛矛盾。

请注意 (3) 只在先按误差行的秩付过一次高度预算后成立。若原来每个纵坐标都直接占一个独立槽，$R$ 可能很大，不能直接把真实的近似共线当作向量恒等式。
