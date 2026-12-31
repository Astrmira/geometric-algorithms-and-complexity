# 2313　若一般平面主幂达到 $3/2$，小块必须通过任意少量二次检验

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2092](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md) · [2312](2312_a_gap_for_few_arbitrary_quadratic_tests_with_many_linear_constraints.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一般平面的局部输入

这里回到一般平面输入，假设
$$
                  \limsup_{R\to\infty}\frac{\ln f_2(R)}{\ln R}
                                      =\frac32 .
$$
取 [2092 第 3 节](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md#s3) 的有理局部系统。把所有活动变量放进盒中，原坐标和线性引入的矩均用对应的有理缩放。可沿用该节的三个事实。

* 有 $d=m^{o(1)}$ 个变量的一个局部二次系统，在盒中没有精确解，但有一份盒中实赋值 $u^0$，所有关联误差至多 $\exp(-m^{1-o(1)})$。
* 赋值的次数至多三的各个单项式都可列成新变量。取这份点取值，所有指定矩等式误差仍至多 $\exp(-m^{1-o(1)})$，所有指定的正半定块真实满足。
* 若矩线性条件和 [2092 定理 A](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md#s1) 中的全部块都要精确满足，则没有解。系数位数为 $m^{o(1)}$。

下面的检验既可在原盒中做，也可在扩充的矩盒中做。只用一般平面假设，未使用短横坐标的 $5/4$ 临界图。

<a id="s2"></a>

## 2　少量任意二次条件均有精确公共解

取上述近似赋值，可再加任意盒中实数，使总变量数 $n=m^{o(1)}$。给任意有限批有理线性条件和 $k$ 条有理二次不等式，所有系数位长至多 $H=m^{o(1)}$。要求同一份赋值对所有条件的违反量均不超过 $\exp(-m^{1-o(1)})$，预算统一。条件可以在看到近似赋值以后选。若这些条件没有精确公共解，则
$$
          (k_*+1)\ln\frac{e(r_*+1)}{k_*+1}\ \gtrsim\ \ln m,
       \quad r_*=\min(n+1,R_2+k),\quad k_*=\min(k,r_*) ,           \tag{1}
$$
其中 $R_2$ 为二次部分线性组合的最大秩。这直接用 [2312 式 (2)](2312_a_gap_for_few_arbitrary_quadratic_tests_with_many_linear_constraints.md#s1)，因为正的最小违反量满足 $\ln\ln(1/t_*)\ge(1-o(1))\ln m$。特别地，
$$
                        k\ln(2+n/k)=o(\ln m)
$$
就足以保证存在精确解，$k=0$ 按零计。这里的精确解随所选条件改变。

原盒中可选择的检验包括原关联方程的任意短有理线性组合。矩盒中则可保留所有原线性条件，并检验任意短有理方向上的方差、某些协方差等式、各个二阶块的行列式或这些行列式的短线性组合。等式按两个方向计。若每个二次部分的秩有绝对上限，则 $r_*=O(k)$，(1) 迫使 $k\gtrsim\ln m$。对原先选定的二阶主块，[2092](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md#s3) 的底数 $16$ 更具体，这里扩大了检验的种类。

<a id="s3"></a>

## 3　一次可以检验高维方差

例如令 $Z=(Z_1,\ldots,Z_b)$ 为一批有理一次式，在矩表中 $\overline{Z_i}$、$\overline{Z_i^2}$ 均是线性读法。一次检验可直接用
$$
              \sum_{i=1}^b\overline{Z_i^2}
                                \ge \sum_{i=1}^b\overline{Z_i}^{\,2}.
$$
甚至可要求等号，因为真实点取值满足等号。一般的二阶锥 $\|Az+b\|_2\le c^\top z+d'$ 只需一次二次检验和一个线性符号条件。允许使用所有盒变量。若各组长度和各项位数均为亚幂，清分母后的位数仍是亚幂。任给固定 $C$，当 $n\le(\ln m)^C$ 时，任意 $o(\ln m/\ln\ln m)$ 个这样的锥都可一次加入。

单独知道许多方差的和为零，不能把各协方差一律置为零。取两变量的一次矩皆零，二次矩的两个对角取零、混合项取 $1/2$。坐标方差和为零，但差方向的方差为 $-1$。这个小例子只检验合并操作，未声称它还满足整张关联方程表。
