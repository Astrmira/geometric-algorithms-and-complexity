# 2184　路的两端可以带任意真值，中间用的每份公式都可以重选

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) · [2137](2137_eliminating_private_variables_and_a_common_linear_block.md) · [2183](2183_counting_increasing_walks_from_their_last_error.md) · [有限核验](../experiments/handbook_20261223/ordered_walks_tangent_exceptions_and_dual_curves.py)

<a id="main"></a>

<a id="s1"></a>

## 1　共同的实参数

令 $m\to\infty$。固定一张 $b$ 个任意实数的表 $\Theta$。再允许附上固定个实输入。短式指用整数多项式的符号、布尔运算和固定个实量词写出的公式。取总次数上界 $D\ge2$、对数系数和上界 $H\ge1$，要求
$$
 D+H=m^{o(1)},\qquad
                \binom{b+\lceil D^c\rceil}{b}=m^{o(1)}
                         \quad\text{对每个固定 }c>0 .              \tag{1}
$$
例如 $D$ 固定而 $b=m^{o(1)}$，或者 $b$ 固定而 $D=m^{o(1)}$。固定指有与 $m$ 无关的上界。要读出数值时，要求代入所给输入后输出单值。所有式子的预算一致。可把任意固定个实数并入共同表。

固定次合成仍可用短式。消去固定个量词后总次数至多 $D^{O(1)}$，对数系数和至多 $(H+1)D^{O(1)}$。用 [2137 第一节](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 的逐变量消元，做加法和乘法时用整数系数的绝对值和估计，未消去的实变量个数及公式总数不进入指数。实际取值时，举出某个非零一元多项式的一颗指定实根也可用短式，给出从一阶到最高阶的导数符号即可。唯一性可从最高阶往下看，每个符号条件在前面留下的区间上再截出区间，原多项式不能在非退化区间上恒为零。

<a id="s2"></a>

## 2　固定输入后同时数所有值

**引理。** 固定共同表和附加输入。所有能读出的非零数，其绝对值只占 $m^{o(1)}$ 个二进档。可选式子的数量不限，也无须给出非零分母下界。

消元后单值输出 $w$ 一定是某条代入后非零的整式关于输出的根。否则所有非恒零式子的符号在一小段内不变。对 $w\ne0$，取方程 $\sum a_j w^j=0$ 中绝对值最大的项和次大的项。若消元后次数上界为 $D'$，这两项之比的模在 $[1,D']$。所有可能的非零 $a_j$ 都是同一张单项式表的整系数线性形式，表长由 (1) 为 $m^{o(1)}$，系数位数亦如此。用 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) 后，$|a_j|$ 只占 $m^{o(1)}$ 个档。取两项的对数差，再除以非零的次数差，即知 $\log_2|w|$ 只落在 $m^{o(1)}$ 个长 $O(1+\log D')$ 的区间内。

例如，$x_p$ 都能从 $\Theta$ 读出时，全部非零 $|x_p-x_q|$ 只占 $m^{o(1)}$ 个档。这些档号之间的距离没有上界。

<a id="s3"></a>

## 3　局部公式在多层误差上的限制

在 [2183](2183_counting_increasing_walks_from_their_last_error.md) 的条件下，顶点数 $N=m^{O(1)}$，各状态是固定维实向量。在一条有向边上，转移只能用源端的输入向量和 $\Theta$，检验可用同样的输入以及终点的真值向量。两者各用短式。逐边选式时可以看全部真实数据。特别地，不能在每份式子里免费代入一个新的私有实数。

**结论。** 若每层每点至多接 $b_*=m^{o(1)}$ 条边，则
$$
                                |E|\le N m^{o(1)} .                  \tag{2}
$$
确实，对每个固定 $k$，沿路合成后只有起点和终点的真值是共同表以外的实输入。第 2 节给出 [2183](2183_counting_increasing_walks_from_their_last_error.md#s1) 的 $B=m^{o(1)}$。先固定 $k$ 得 $|E|/N\le m^{o(1)}N^{1/k}$，再让 $k$ 取任意大的固定整数。

若相邻区间只满足 $l_{i+1}\ge u_i$，且 $u_i/l_i\ge 2$，$\log(2K)=m^{o(1)}$，按层序模 $2+\lceil\log_2(16K)\rceil$ 分开即可。即使每个误差原有下界再除 $C$，上界再乘 $C$，只要 $\log(2C)=m^{o(1)}$，也只需把分组数中的 $16K$ 换成 $16KC^2$。
