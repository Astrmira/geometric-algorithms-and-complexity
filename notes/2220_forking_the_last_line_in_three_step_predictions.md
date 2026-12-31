# 2220　三步路在同一个中间点另抽末行，四份到达空间同时直和

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) · [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md) · [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md) · [2176](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md) · [有限核验](../experiments/handbook_20261223/terminal_forks_two_triangles_and_weighted_quarter_bound.py)

<a id="main"></a>

<a id="s1"></a>

## 1　要从点线表取出哪些空间

在 [2176](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md#s1) 的 $3/2$ 假设和三步预测模型中，沿用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的短式、温和界、可忽略误差和满幂。设有 $t$ 个位置，每个位置在同一中心行 $i$ 上取一个角 $(i,p_h,j_h)$。固定若干不同位置间的箭头 $h\to k$，要求
$$
                            p_h,i,p_k,j_k
$$
预测成功。位置 $h$ 的起点可另存 $a$ 个实数，位置 $k$ 的末行可另存 $b$ 个实数，各位置方案可不同。若同时成功的记录有 $m^{3+2t-o(1)}$ 份，令
$$
                 u=\lfloor a/2\rfloor,\qquad v=\lfloor b/4\rfloor.
$$

**引理。** 在同一个特征零域上的有限维空间中，每个位置 $h$ 可以取任意预先固定数目 $n\ge5$ 的下列三元组
$$
                S_{hc},\quad T_{hc1},\quad T_{hc2},\qquad 1\le c\le n.
$$
它们满足

1. $\dim S_{hc}\le u$，$\dim T_{hce}\le v$。同一位置的维数分别相同。
2. $T_{hc1}\cap T_{hc2}=0$。记 $Y_{hc}=S_{hc}+T_{hc1}+T_{hc2}$，则 $Y_{hc}\cap Y_{hd}=0$ 对 $c\ne d$ 成立。
3. 每个位置任取四个不同 $c$，相应四个 $T_{hc1}$ 成直和。
4. 有箭头 $h\to k$ 时，任意 $S_{hc}$ 与任意 $T_{kde}$ 都有非零交。

第 2 条中两份到达空间共用同一个 $p$，末行不同。由此任取两个不同的 $c$ 就有四份到达空间成直和。第 3 条允许再把四个 $p$ 也分开。没有要求一份内的 $S$ 与两个 $T$ 的和相交为零。

<a id="s2"></a>

## 2　先把单角的选法固定下来

依 [2173](2173_normalizing_endpoint_data_for_many_simultaneous_predictions.md)、[2174 第一、二节](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s1)，过子列并保留满幂。每个位置各用一套读法，同一出发旗或到达角沿用同一矩阵。记中心行的有界向量为 $L_i=(s_i,b_i,C_i)$，按 $m^3$ 条行避开短方程。出发和到达在 $L_i$ 上的约束行阵为 $A_{ip}$ 和 $B_{ipj}$，均含
$$
                       (-x_p,-1,0).
$$
暂省位置下标。在 $B$ 的其余 $v_h\le v$ 行，是某些末行标记 $V_R$ 减去
$$
                  \Phi(L_i,x_p,s_j,V_F)
$$
在 $L_i$ 上的导数。$V_F,V_R$ 为末行有界标记的两组，式子可逐角换。各 $B$ 均有 $1+v_h$ 阶子式有统一温和下界。对 $A$ 有相同结论，行数为 $1+u_h$，$u_h\le u$。不同位置的成功箭头使相应 $A,B$ 叠阵的行数阶子式全部可忽略。

先作两个不集中选择，均在单角上。用 [2122 第二节](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 的最小维数法，允许每次按投影剥到补法数只差次幂因子，选完带回原补法。

* 按 $i$ 分组，把去掉前两列的 $B$ 的后 $v_h$ 行的全部 $v_h$ 阶子式列为向量 $z_{ipj}$。每行单角数尺度为 $m^2$。取得逐行固定维数的空间 $Z_i$，各向量到它可忽略地近。在任一真子空间的某个统一温和厚度内，向量数至多 $m^{2-\eta}$。$v_h=0$ 时用常数一。
* 按 $(p,i)$ 分组，为第三节的矩阵取同样的最高阶子式向量，组内尺度为 $m$。取得相应空间和 $m^{1-\eta}$ 的真子空间界。

这里及下文 $\eta>0$ 可减小。以后再限满幂时原例外数上界仍有效。一条固定次多线性式若在相应空间的单位向量上有温和见证，把其余见证固定，对第一个变量排除一个核的邻域。逐个变量重复，得到在独立选取的元组中，除有固定幂节省的例外外，式子有温和下界。向量本身的温和上界及到空间的可忽略误差允许这些逐步替换。

<a id="s3"></a>

## 3　同一点上另抽一条末行

把 $v_0=(p,i)$ 看作点 $p$ 上的一份记录。它有向量
$$
   (P,s_i,C_i)=(x_p,y_p,s_i,C_i),\qquad b_i\simeq y_p-s_i x_p .
$$
这个向量按 $m^4$ 避开短方程。确实先对 $L_i$ 加入固定 $i$ 后的 $x_p$，再作可逆多项式换元。给末行 $j$ 数据 $(s_j,b_j,V_F,V_R)$。对每角写 $1+v_h$ 条方程
$$
          y_p-s_jx_p-b_j\simeq0,\qquad
 V_R-\Phi((s_i,y_p-s_ix_p,C_i),x_p,s_j,V_F)\simeq0 .                 \tag{1}
$$
在等价坐标 $(L_i,x_p)$ 上看导数，矩阵 $G_{ipj}$ 的前一组列正是 $B_{ipj}$ 至可忽略误差，最后一列来自对 $x_p$ 求导。首行可整体变号。故 $G$ 有温和的行满秩子式。代入近似的截距只损失可忽略量，因为一、二阶导数温和。换回 $(P,s_i,C_i)$ 时同组所有 $j$ 使用同一个可逆列变换，范数和逆范数温和。

对固定 $(p,i)$ 的两个不同末行，把两份 $G$ 叠起。除去有固定幂节省的组，至少一个满阶子式作为第二节所选空间上的双线性式有温和见证。否则有满幂组使全部这些双线性式在单位向量对上可忽略，组内所有末行对都降秩，违反 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md#s1) 对记录 $v_0$ 的结论。此处 $b$ 在该篇记录计数中取一，附加的末行数据只随 $j$ 变。将门槛缓慢放宽的细节同 [2174 第三节](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s3)。于是除每组 $m^{2-\eta}$ 对外，叠阵具温和的行满秩子式。

在每个位置把末行另抽一份，保持 $i,p$ 和其它位置不变，要求原有箭头对两份都成立。由 Cauchy 不等式，单次复制把记录尺度乘 $m$，仍保留满幂。具体地，固定除该末行外的资料，每种有 $d$ 个成功选项，平方和至少为总数平方除以固定资料种数。反复做 $t$ 次。立即重复及上面的坏对都可舍去，得到 $m^{3+3t-o(1)}$ 份记录。

对保留的每份 $(i,p,j_1,j_2)$，去掉叠起的 $G$ 最后一列，秩至多掉一，故在 $L_i$ 上
$$
       \operatorname{rank}\begin{pmatrix}B_{ipj_1}\\B_{ipj_2}\end{pmatrix}
                           \ \ge\ 1+2v_h .                          \tag{2}
$$
这里秩表示相应阶至少一项子式有温和下界，按所删列展开即知。两份阵的首行相同，所以恰好如此。还不能在这一步直接丢掉 $s_i,b_i$ 两列。

<a id="s4"></a>

## 4　再换中间点

对同一份 $(i,p,j_1,j_2)$，把 $A_{ip},B_{ipj_1},B_{ipj_2}$ 全部叠起，按 [2174 第三节](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s3) 选温和极大秩 $d_h$ 并取其独立行 $D_{ipj_1j_2}$。各行仍是原短方程在 $L_i$ 上的导数。选择有限种下标后可保留满幂，余行由选中行以温和系数表示至可忽略误差。

以 $i$ 为根，按 $m^3$ 份 $(p,j_1,j_2)$ 的尺度对 $D$ 的最高阶子式向量再用第二节的不集中选择。仍由 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) 的对偶形式，除有固定幂节省的行，在每行除至多 $m^{6-\eta}$ 份有序对外，两份 $D$ 叠起都具温和行满秩子式。事实上若一批满幂行全组降秩，就对每个 $p$ 只保留使中心行最多的 $(j_1,j_2)$，损失至多 $m^{2+o(1)}$ 倍，仍有满幂旗。此时 $P,U_p$ 和两份末行数据都是逐点固定的，故 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) 适用。这个选择只用于导出矛盾。

两个这样的 $D$ 在 $L_i$ 的前两列方向上分别含 $(-x_p,-1)$ 和 $(-x_{p'},-1)$。二者温和独立，横距至少 $1/m$。所以各自与前两列平面的交恰是一维，投影掉该平面后，两份总行空间仍相交为零。由 (2)，每份中的两组 $B$ 投影后合计维数为 $2v_h$，各为 $v_h$。出发部分投影后维数为 $u_h$。这些秩结论可先在 [2174 第四节](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s4) 的特征零域中陈述，也可在取有限份以前按子式展开。具体地，两个 $D$ 的独立行分别换基保留一个首行，按这两个首行展开满阶子式，剩下的行投影后仍有温和的满阶子式。对 (2) 选出的独立行可同样先补到 $D$ 的基。

<a id="s5"></a>

## 5　同时得到所需的有限图样

每个保留位置在每条余中心行上有 $m^{3-o(1)}$ 份 $(p,j_1,j_2)$，可先按此剥度。由第四节选两份见证，则有四个 $z_{ipj}$ 的外积有温和范数下界。故相应的四线性式在 $Z_i$ 上有温和见证。用第二节第一项，四个独立单角中例外至多 $m^{8-\eta}$ 份。给每个单角补另一个末行，至多乘 $m^{4+o(1)}$。因此四份独立的 $(p,j_1,j_2)$ 中只取各自第一个末行，所需直和也只损失固定幂比例。$v_h=0$ 时自动成立。

最后固定一条有满幂补法的中心行。每位置独立抽取 $n$ 份 $(p,j_1,j_2)$，要求从各位置各取一份的全部 $n^t$ 个组合都在保存的记录中。同 [2176 第一节](2176_eight_reals_at_each_end_miss_a_third_of_stationary_three_step_walks.md#s1)，逐位置用 Jensen 不等式，成功概率仍为 $m^{-o(1)}$。第四节和本节的例外合计只有固定幂比例，可以同时避开。对有限份数据转到上述特征零域，取去掉前两列后的行空间为 $S,T$。不同位置的箭头用 [2174 第四节](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md#s4)，得到第 4 条。其余各条由两次抽取和投影所得。$\square$
