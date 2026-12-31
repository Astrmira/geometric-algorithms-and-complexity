# 2315　当二次部分有小秩时，测试条数可以任意大

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2313](2313_a_critical_planar_block_passes_all_short_lists_of_quadratic_tests.md) · [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　秩界

给 [2312](2312_a_gap_for_few_arbitrary_quadratic_tests_with_many_linear_constraints.md#s1) 的有理系统，变量数 $n$，系数位长上限 $H$，允许任意有限多条二次条件。设它们的二次部分张成空间中，最大矩阵秩为 $R$。若 $0<t_*\le1$，则
$$
          \ln(1/t_*)\le (H+1)\,(2+n)^{C(R+1)}                      \tag{1}
$$
其中 $C$ 绝对。此处测试条数不出现在右边。即使二次部分线性无关的数量远大于 $R$，也只按 $R$ 计。若本来已有一个余维 $R'$ 的有理子空间，所有二次部分在其中恒为零，且它的定义方程位长至多 $H'$，还可直接用 $R'$ 和 $\max(H,H')$。

**证明。** 在二次部分中取线性基，长度至多 $n(n+1)/2$。可在其整数线性组合中取一个达到最大秩的 $D$，各组合系数在 $0,\ldots,R$ 中选。因为某个 $R$ 阶小式在组合系数上为非零多项式，每个变量次数至多 $R$，逐变量使用一元根数界即可。$R=0$ 直接取零。$D$ 的有理位数至多为 $(H+1)(n+2)^{O(1)}$。如 [2312 第 2 节](2312_a_gap_for_few_arbitrary_quadratic_tests_with_many_linear_constraints.md#s2)，$\ker D$ 是所有二次部分的公共全零子空间，即每个二次型限制到其中恒为零。

现在取 $R$ 个独立有理坐标 $x$ 描述商，沿核用 $n-R$ 个自由坐标 $y$。可取 $D$ 的独立行作用于原变量作 $x$，选可逆主元后，$y$ 直接用原变量的非主元分量。由 Cramer 法则变换位数仍为 $(H+1)(n+2)^{O(1)}$。把原坐标盒完整写回条件，另保留 $y$ 盒。每条原条件加 $t$ 后在 $y$ 上至多一次，在 $x,t$ 上的系数多项式次数至多二。逐行清分母后用 [2314](2314_a_gap_for_parametric_linear_feasibility_with_unbounded_parameters.md#s1)，得到 (1)。若已知公共全零子空间就从它的定义行直接作这次换元。$\square$

<a id="s2"></a>

## 2　可同时选择许多方向

在 [2313](2313_a_critical_planar_block_passes_all_short_lists_of_quadratic_tests.md#s1) 的一般平面临界输入上，仍取 $n,H=m^{o(1)}$。若 $r\ln(2+n)=o(\ln m)$，则对于近似点所通过的任何一批测试，只要固定某 $r$ 个有理线性读数的值以后，其余方向上线性出现，就存在一份精确公共解。这里给的是测试的形式，$r$ 个读数的值由求解时自己选择。直接用 (1) 的最后一种形式即可。

例如给 $r$ 个一次式 $L_1,\ldots,L_r$，可把每个 $L_i$ 与全部其他坐标、全部可用的一次式的乘积都要求等于相应的二次矩。它们的二次部分在 $\bigcap_i\ker L_i^{\rm lin}$ 上同时为零，$L_i^{\rm lin}$ 表示去掉常数的部分。也可在更大的矩表中令每个 $L_i$ 乘任意已存的单项式，并要求等于相应的更高矩，只要没有超出总变量数和位数限制。真实点取值满足这些条件，故可保留全部原线性约束同时精确做到。未被选中的两个方向之间的乘法一致性仍然没有保证。

<a id="s3"></a>

## 3　整批二阶锥

若给出许多 $\|A_i u+b_i\|_2\le l_i(u)$，每个 $l_i$ 仿射，并且所有 $A_i$ 的行和 $l_i$ 的线性部分共同张成维数至多 $r$，则加上 $l_i\ge0$ 后可平方，直接使用第 2 节。还可在系数位长允许时，用这一子空间上一切有理向量的方差等式及与余下方向的混合矩等式。这里不要求锥的数量小，重要的是它们能共用同一份余维控制。
