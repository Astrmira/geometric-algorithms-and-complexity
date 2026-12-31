# 2415　一批相位先各自取小数部分，再合成一个多项式，进位只牵涉低次项

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2265](2265_prescribed_phases_at_points_with_pinned_inputs.md) · [2299](2299_power_precision_and_rank_defect_after_short_lifts.md) · [2412](2412_branching_interpolation_trees_with_prescribed_leaf_positions.md) · [2414](2414_total_small_singular_value_cost_for_rational_row_polynomials.md) · [有限核验](../experiments/handbook_20261223/branching_trees_adaptive_seeds_and_polynomial_carries.py)

<a id="main"></a>

<a id="s1"></a>

## 1　问题和数量

仍用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 的 $G$。各行横坐标互异、为亚幂位有理数，可以在每行分别选取。给每个点一个 $k$ 维实向量 $W_p$，$k=m^{v+o(1)}$，$v\ge0$ 固定，分量模至多一。假设在每条行上都能写成
$$
               W_p=a_i+x_{ip}b_i+n_{ip}+E_{ip},\qquad
               \|E_{ip}\|_\infty\le\eta\le1 .                     \tag{1}
$$
这里 $n_{ip}$ 的各分量为亚幂位有理数，可逐旗选择。无需对 $a_i,b_i$ 的大小另作控制。给一个固定次数 $d\ge1$ 的整系数齐次式 $F$，系数一范数至多 $\exp(m^{o(1)})$。问题是，逐点重读 $F(W_p)$ 时，需要共同存放多少个实数。

取 $s_j=3-2/j$，$j\ge1$。足够用
$$
  \boxed{\quad m^{\beta+o(1)},\qquad
    \beta=\max_{1\le j\le d}\{s_j+v\min(j,d-j)\}\quad}             \tag{2}
$$
个。每个输出可写成多项式多项的和，逐项用亚幂位有理数乘一个存数或常数一，允许同一存数出现多次。误差至多 $\eta\exp(m^{o(1)})$。若所有 $n_{ip}$ 都为整数，**每个输出所用系数还可用一个亚幂位的公分母**。更一般地，同一面旗的所有进位有一份亚幂位公分母便足够。没有这一条件时，下文对不同进位分量的求和须单独处理，详见第 3 节。

例如三次组合给出的主幂是 $\max(7/3,2+v)$。更一般地，若 $d\ge2$ 且 $v\le 2/(d(d-1))$，则 $\beta=s_d$。事实上 $s_d-s_j=2(d-j)/(dj)$，对每个 $j<d$ 足以盖过 $v\min(j,d-j)$。

<a id="s2"></a>

## 2　只保存用到的导数或单项式

先假设同一面旗有一份亚幂位公分母。以 $F^{[\lambda]}$ 表示 $F(Z+T)$ 中 $T^\lambda$ 的系数。在次数 $j$ 留下的一组齐次式 $\mathcal F_j$ 如下。

* $j>d/2$ 时，取全部 $F^{[\lambda]}$，其中 $|\lambda|=d-j$。最高次只取 $F$。
* $1\le j\le d/2$ 时，取全部次数 $j$ 的单项式。
* 零次只取一。

每级的数量至多 $O_d(k^{\min(j,d-j)})$。对 $G_0\in\mathcal F_j$，
$$
            G_0(W_p)-G_0(W_p-n_{ip})
$$
是全部低级读数的有理线性组合。这是直接展开。两级都取导数时用
$$
   (F^{[\lambda]})^{[\nu]}
             =\binom{\lambda+\nu}{\lambda} F^{[\lambda+\nu]}.
$$
到单项式那一侧时直接摊开，不再需要回到导数。每个这样的展开共用的分母至多是本旗公分母的 $d$ 次幂，分子一范数至多 $\exp(m^{o(1)})$。使用的项数为多项式量。由 (1) 和 $W_p,n_{ip}$ 的界，$G_0(W_p-n_{ip})$ 在行内距一个 $x$ 的 $j$ 次以下多项式至多 $\eta\exp(m^{o(1)})$，取 $G_0(a_i+xb_i)$ 即可。

每级用 [2412](2412_branching_interpolation_trees_with_prescribed_leaf_positions.md#s1) 选至多 $m^{s_j+o(1)}$ 条种子行，在每条上存 $j+1$ 个锚点处 $\mathcal F_j$ 的全部读数。先重建低级，再重建这一级。行内插值前，先在锚点扣去已知的低级组合，在待测点加回该处的低级组合。沿恢复树展开，所得每个输出的误差倍率和系数一范数都是 $\exp(m^{o(1)})$。

核对公分母时，给每一级预先固定插值次序，同级的所有式子共用。一个位置所依赖的较低级位置集合，由树和次数决定，与具体的导数、单项式无关。固定余量下，这些位置加起来只有固定多个。把每个位置的进位公分母和每次插值的公分母按路径重数相乘即可。最后如 [2414](2414_total_small_singular_value_cost_for_rational_row_polynomials.md#s2) 取余量趋零，得 (2) 和公分母结论。

<a id="s3"></a>

## 3　分量的分母不同怎么办

若每旗的分母不能统一，沿用第 2 节的存法，**保留未合并的同类项**。固定余量时，从最高次往下换级至多 $d$ 次，逐层对多项式多个导数或单项式展开。同级的树只有固定大小。故展开总项数仍为多项式量，路径上只乘固定多个亚幂位有理数。让余量趋零时，每次换级的选项至多为树大小乘 $O_d((1+k)^{2d})$，仍可取统一的多项式上界。没有对合并后的有理系数高度作保证。

<a id="s4"></a>

## 4　取模一给出的实际输入

假定有理横坐标达到 $5/4$。给定 $k$ 个实数 $t_l$，满足 $|t_l|\tau\le\zeta\le1$，其中 $\tau$ 是早行宽度上限。用 $W_{pl}$ 表示 $t_l y_p$ 的任一模一代表，模不超过一。每行固定左右端点 $u,w$。写 $\lambda=(x_p-x_u)/(x_w-x_u)$。早段读数给出
$$
          W_{pl}=(1-\lambda)W_{ul}+\lambda W_{wl}
                        +n_{ipl}+O(\zeta),
              \qquad n_{ipl}\in\mathbb Z+\lambda\mathbb Z .
$$
$n_{ipl}$ 的模有统一常数界，且同旗所有分量共用 $\lambda$ 的分母。这就满足 (1) 的公分母版本，误差取 $O(\zeta)$。即使 $t_l$ 本身大到不能短写，这个分母仍只由横坐标决定。[2265](2265_prescribed_phases_at_points_with_pinned_inputs.md#s1) 和 [2299](2299_power_precision_and_rank_defect_after_short_lifts.md#s2) 所选的多个相位也可如此处理。

(2) 针对一个合成后的多项式。改变 $F$ 可以改变存数，改变相位还可以改变进位。没有把全部相位的乘积当成逐行精确多项式，也没有由此排除 $5/4$。
