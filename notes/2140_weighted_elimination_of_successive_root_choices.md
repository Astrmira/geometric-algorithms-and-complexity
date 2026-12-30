# 2140　多次读根只按各步次数的乘积计费

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2137](2137_eliminating_private_variables_and_a_common_linear_block.md) · [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md) · [2139](2139_projective_return_maps_for_vertices_with_one_given_neighbor.md) · [有限核验](../experiments/handbook_20261223/penalty_roots_and_projective_returns.py)

<a id="main"></a>

用 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 的实根符号计算。公共输入 $X$ 各个权重为一。逐次引入 $r$ 个实数 $u_i$，第 $i$ 个是一个关于它本身次数至多 $d_i\ge1$ 的一元式的实根。要求该式在实际输入上非零，用它在该根处的各阶导数符号指明所选根。实际次数可以下降，允许重根。

给 $u_i$ 正整数权重 $w_i$。要求读根式的每个系数均为 $X$ 和以前的 $u_j$ 的整系数多项式，按这些变量的权重计算，次数至多 $w_i$，对数系数和至多 $H w_i$，其中 $H\ge1$。在全部变量上还给任意多项符号检验，次数和对数系数和分别至多 $W,HW$，$W\ge\max(1,w_1,\ldots,w_r)$。

**引理。** 全部根的存在、上述分支及这些检验的布尔组合，可写成只对 $X$ 的无量词式。新次数及对数系数和分别至多
$$
              W\prod_i(2d_i)^C,\qquad HW\prod_i(2d_i)^C            \tag{1}
$$
其中 $C$ 绝对。若还要指定一个输出，将它作为权重一的新变量。只要输出单值，就得到它的无量词图。

<a id="s1"></a>

## 1　每次只按读根式的次数放大

消去最后的 $u$，权重记为 $w$，读根式为 $f$，次数上限 $d$。固定实际次数 $h\in[1,d]$，用系数符号检验。对任一带 $u$ 的待检验式 $P$，要在指定根上判断其符号。用 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 的迹矩阵，乘子为 $P$ 与各个 $f^{(j)}$ 的零、一、二次幂的乘积。也单独统计指定根是否存在。各项可以分别消，因为这次只取同一个指明的根。

要作模 $f$ 的降次时，算入迹矩阵各项及求迹所乘的基向量，$u$ 的幂至多
$$
                   k=2\lfloor W/w\rfloor+O(d^2).
$$
其余变量的加权次数至多 $2W+O(dw)$，对数系数和至多 $2HW+O(dHw+d^2\log(2d))$，后项含求导代价。以 $f$ 的首项系数清分母，每降一次幂，各分支的加权次数至多增加 $w$，总系数和至多乘 $(d+1)\exp(Hw)$。各项统一用最多 $k+2$ 次首项因子，取偶次清分母。

因此一个矩阵元涉及的加权次数及对数系数和分别为 $O(W(2d)^3)$ 与 $O(HW(2d)^4)$。大小至多 $d$ 的特征行列式仍只付 $(2d)^{O(1)}$。对这些新多项式只用其符号，按第一个式子规定的导数符号识别根，即可得到所有真值。$P$ 的次数仅以 $W$ 的**一次**出现。令新的 $W$ 为 $W(2d)^C$，原来更早的读根式和权重都不动，归纳得 (1)。$\square$

<a id="s2"></a>

## 2　用于回路

在 [2139](2139_projective_return_maps_for_vertices_with_one_given_neighbor.md#s3) 中，允许每份输出用到的单回路定根数 $d$ 也增长。把该篇 (4) 改为
$$
                (s+1)\left(1+d+\sum_j\log(2+h_j)\right)
                                     \le c_\delta\log m.           \tag{2}
$$
仍有同一结论，常数只依赖 $\delta$。整组使用不同根的总数依然不限。

取该篇第 4 节的 $K_j=\prod_{l\le j}(C_4(2+h_l))$。第 $j$ 轮作单回路定根时先把读根式清分母，给所读标量权重 $K_j$。当取的是非实根的实部时直接用有理式，并记录判别式符号。每轮读根前后的有理运算都在带权多项式上进行。读根前只涉及以前的权重，次数、对数系数和至多 $C_6(2+h_j)K_{j-1}$。读根后，长度 $h_j$ 的传递矩阵仍只用以前的参照，最后在线性分式中用新根一次。为明确常数，可把历轮末的次数和对数系数和上界定为 $4K_j$，轮内引入的根权重为 $K_j$，取 $C_4$ 充分大即能保持。记录各分母非零。所有标号分别用 (1)，无量词图的次数和对数系数和不超过
$$
                              O(K_{\rm end})\,4^{Cd}.
$$
精度方面，每条路径至多开方 $d$ 次，$c_\delta$ 可取到 $2^d\le m^{1/10}$，进入末步前余下的误差指数至少 $m^{9/10}/2^d-O(K_{\rm end}\log m+\log m\cdot m^{1/3})$。故 [2139](2139_projective_return_maps_for_vertices_with_one_given_neighbor.md#s4) 的输入误差验证仍成功。代回 [2138](2138_logarithmic_parameter_groups_and_growing_random_trees.md#s1) 即得。
