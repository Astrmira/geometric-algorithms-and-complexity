# 2208　全部坐标一起求导，扣掉原来的关联法向后每个缺口只余一列

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2204](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md) · [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md) · [2206](2206_one_pivot_per_hidden_variable_for_many_small_residuals.md) · [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) · [有限核验](../experiments/handbook_20261223/local_pivots_incidence_normals_and_mixed_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把关联方程也留在表中

沿用 [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) 的概率、参数、$j$ 和长度范围。现在用开路全部 $2(n+1)$ 个或闭路全部 $2n$ 个坐标。按出现位置分别取变量，闭路末位与首位识别。令
$$
               e_i=u_i+u_{i+1}-t_i t_{i+1},\qquad
               B=\mathrm d(e_1,\ldots,e_n)
$$
表示所有相邻位置的有符号关联残差及其雅可比，边按行走顺序编号。各 $|e_i|\le C\tau$。

**定理。** 以至少 $1-m^{-\sigma}$ 的概率，同时对任意有限多条 [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) 预算的整路有理函数 $F_i$ 成立下述结论。要求 $|F_i|\le r$，所有值与导数均取在真实输入。写 $J_i=\mathrm dF_i$，令
$$
      w_i=1+\frac{m^4\tau}{r}\|J_i\|_\infty,\qquad
                        J'_i=J_i/w_i .
$$
则 $B$ 为满行秩，存在矩阵 $U,N$ 使
$$
            \operatorname{rank}N\le j,\qquad
            \|J'-UB-N\|_{\max}\le\exp(-m^\zeta).                   \tag{1}
$$
常数 $\sigma>0$ 可依赖 $D,L,\theta,\rho,\zeta$。权只在估计里用，函数可逐条另选。特别是当每行导数至多 $\exp(m^\xi)$、$\xi<1$ 固定时，可直接对 $J$ 作 (1) 的分解。因为 $\tau/r\le \exp(-m^{1-o(1)})$，此时 $w_i\le2$，先略增 $\zeta$ 再乘回权即可。

若只测开路的首位置两坐标和其余第一坐标，或只测闭路与开路依次经过的全部点的两坐标，(1) 在这批变量上给出误差 $\exp(-m^\zeta)$ 的秩 $j$ 近似，仍按 $w_i$ 缩放。各项都允许对偶选择。

<a id="s2"></a>

## 2　三步连接只有一个自由实数

用 [2207 第二节](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md#s2) 的分段。这里开路从起点分就够了。每段取首位置两坐标和其余第一坐标，合称 $A$，段内借助 $e$ 递推其余坐标。每个缺口有三步，写成 $a,p,i,b$，端点 $a,b$ 分属两段，取 $z=t_p$。依次记三条边残差为 $e',e'',e'''$，则
$$
 \begin{split}
 u_p &= t_a z-u_a+e',\\
 t_i &=\frac{u_a+u_b-t_a z+e''-e'-e'''}{t_b-z},\\
 u_i &= t_i t_b-u_b+e''' .
 \end{split}                                                       \tag{2}
$$
这是把三条关联式直接消元。无立即折返时 $|t_b-z|\ge1/m$。全部 $z$ 合称 $Z$。开路上的立即折返总概率至多 $nm^{-1+o(1)}$。闭路上固定一处折返，把该处长二的片段保留，其余路用 [2204 式 (2)](2204_three_step_buffers_for_stationary_walks_and_weighted_cycles.md#s2) 和 $Z_n\ge1$，仍至多 $m^{-1+o(1)}$。故可忽略有折返的记录。

由 (2)，全列原坐标 $Y$ 与 $(A,Z,e)$ 在实际位置局部有理互逆，后者都直接选取或按边计算，行数恰好相同。所以 $B$ 满行秩。前向微分 $\mathrm d(A,Z,e)/\mathrm dY$ 逐列只有常数个有界项。逆向求导时，每段长有固定上界，除法只用在紧邻的三步，单项导数为 $O_L(m^2)$，只改动一个 $e$ 时至多改变 $O_L(1)$ 个原坐标。这些都是实际位置处的界。

<a id="s3"></a>

## 3　对各段分别用同一份真实缺口

固定一段，将外部距离至少三步的全部真实标号作为附加输入。该段坐标列称为 $V$，它在 $A$ 中。留下相邻缺口的 $z$ 作 [2206](2206_one_pivot_per_hidden_variable_for_many_small_residuals.md) 的 $X$，左右至多两个。将段内及这些缺口的全部关联残差作 $E$，维数仅依赖 $L$，取 $\eta=C\tau$。用 (2) 改写各 $F_i$。有理次数和对数系数和的预算符合 [2205 第二节](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s2) 的固定维用法。具体地，只有本段和两侧缺口的坐标需要展开，可用至多两个分母的乘积的 $D$ 次方清分母。其余 $O(n+1)$ 个坐标各自就是一个实参数。

对局部残差块的偏导 $H_i$ 有
$$
                    \eta\|H_i\|_\infty\le C_L m^2\tau\|J_i\|_\infty
                                                    \le r w_i .
$$
用 [2206](2206_one_pivot_per_hidden_variable_for_many_small_residuals.md) 和 [2205](2205_simultaneous_tests_on_adaptively_selected_segments_of_long_walks.md#s2)，取 $\zeta<\zeta'<\theta_1<1$、$\lambda=\exp(-m^{\zeta'})$。以所需的高概率对所有段同时排除投影后的短方程。这时在 $(A,Z,e)$ 坐标中，按权相除后的 $V$ 偏导列由对应 $z$ 偏导列组合，逐项误差至多 $\lambda$。外部用的端点不随这一段移动，局部求得的偏导就是全局换元中保持其他坐标不动的偏导。

合在一起，在 $e$ 以外的全部列上只需保留 $|Z|\le j$ 列。$e$ 列原样保留。右乘 $\mathrm d(A,Z,e)/\mathrm dY$，由第 2 节的稀疏性，误差只放大常数倍。$e$ 部分变成 $UB$，余下部分秩至多 $j$，即 (1)。

<a id="s4"></a>

## 4　回到指定的自由坐标

在开路上给定首位置两坐标和其余第一坐标的任一微分，沿路递推保持 $\mathrm de_i=0$，每个系数有常数界。这给切空间上一份右逆。对只测点列的情况，自由移动每个点，行用相邻两点的关联式保持 $\mathrm de=0$。两条方程的系数行列式为两点横距，故解出行的变化代价 $O(m)$。端上若是行，可固定其斜率，再解截距。

把 (1) 右乘这份右逆，$UB$ 消失，秩不增，误差至多放大 $O((1+n)m)$。略增原证明中的 $\zeta$ 即得第 1 节末尾的陈述。与 [2207](2207_few_independent_jacobian_rows_even_for_equations_using_the_whole_walk.md) 的取舍是，列数减半时仍可能有来自 $\tau$ 的微小误差，且要管理很大的导数。
