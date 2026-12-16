# 207　三维指定尺度的余量降到反 Ackermann 函数的对数的固定次幂

2026-12-16 · [题面](151_handbook47_cuttings_and_exact_subdivisions.md) · [单轮改动](202_sublinear_power_of_inverse_ackermann_at_every_scale.md) · [精确端](204_nested_roofs_for_exact_spatial_subdivisions.md) · [顶点数](205_counting_real_planes_between_successive_roofs.md) · [候选表](206_recovering_a_layer_from_two_ages_of_walls.md)

<a id="result"></a>

## 1　结论

设三维输入有 $n\ge1$ 张有标号的闭三角形，$m$ 个相交三元组，$1\le r\le n$。取
$$
              p=r/n,\quad a=mp^3/r^2,\quad
              A=1+\alpha(\lceil r\rceil+2),\quad
              L=1+\log(2+A).
$$
$\eta>0$ 为 198 引理 1 的固定常数，取 $\eta<1$。

**定理 1。** 存在覆盖全空间、内点不交的单形切割，每格内部至多遇到 $1/p$ 张输入，大小至多
$$
             \boxed{O\big(mp^3+r^2(1+a)^{1-\eta} L^6\big).} \tag{1}
$$
特别地，对于任意 $m$ 可取
$$
              O\big(mp^3+r^2 L^{6/\eta}\big),               \tag{2}
$$
而 $mr\le n^3$ 时为 $O(r^2 L^6)$。给定任何**固定**实数 $\delta>0$，(2) 也给出 $O_\delta(mp^3+r^2 A^\delta)$。没有令 $\delta$ 随输入改变。

<a id="proof"></a>

## 2　证明

当 $a>A$ 时 166 式 (1) 为 $O(mp^3)$。其余取 $s=\max(2,\lceil A\rceil)$。在 198 的最后一批原边处理完毕时进行 203–204 的多轮改动。依 205 式 (1)，活跃部分最后的取锥四面体数期望
$$
                         O(r^2(1+a)^{1-\eta} L^3).
$$
由 206 定理 1，在只减半 $U$ 时，期望候选表长不超过
$$
                (1+s)^{O(1)} O(r^2 A+mp^3)
                            =r^2(1+A)^{O(1)}.
$$
每个大样本四面体仍以绝对正概率列在小样本候选中。对进入开内部的输入数 $w$，用 202 §3 的条件补回论证，$pw\ge y$ 的活跃部分四面体期望至多
$$
    \min\left\{ C r^2(1+a)^{1-\eta} L^3,\
                   C r^2(1+A)^{C'}e^{-y/2}\right\}.
$$
在充分大的固定常数倍 $L$ 处分开积分，三次冲突矩的期望至多 $O(r^2(1+a)^{1-\eta}L^6)$。非活跃腔室始终不作修改，按 202 式 (6) 只付 $O(mp^3)$。取一份不超过总期望的分割，在每个 $pw>1$ 的单元内用参数 $pw$ 的超平面切割并裁回。最后按 151 §3 作极限和补无界部分，得 (1)。

用 $(1+a)^{1-\eta} L^6\le(1-\eta)(1+a)+\eta L^{6/\eta}$，得到 (2)。对固定 $\delta>0$，$L^{6/\eta}=O_{\delta,\eta}(A^\delta)$，即得其余结论。证毕。

<a id="cost"></a>

## 3　六次幂中的每个因子

| 来源 | 此处的费用 | 对原题仍然需要什么 |
|---|---|---|
| [相邻两轮的公共块](203_one_sided_slits_and_nested_rectangular_grids.md) | $O(L)$ 轮 | 限制全部轮次的总切口代价，或另行填充 |
| [竖列](199_weighted_columns_and_boundary_chords.md)和[各层侧壁](205_counting_real_planes_between_successive_roofs.md) | 每轮至多另乘 $O(L^2)$ | 控制实际选中位置上的截线二次矩，避免取指数尾的截断点 |
| [只保留少数支撑](206_recovering_a_layer_from_two_ages_of_walls.md) | 冲突矩另乘 $O(L^3)$ | 避免以全部候选表长控制尾部，或直接控制重冲突格的局部切割 |

在完全避开输入的精确端，后两项不存在。稀疏精确端的剩余因子为 $O(L)$，见 204。第一个问题已经是一个不涉及抽样的几何问题。[上游 C7 引出的同时恢复](197_rigid_strips_and_two_slice_recovery.md)能限制大块中重复交叉的位置，但本证明没有把位置的自由度当作块的数目，也不依赖整轴三次多项式的已知小规模极值。

(1)–(2) 仍未给出手册第 7 问的完整上界。即便三维完全消去余量，[维数传递](173_dimension_transfer_for_unrestricted_cuttings.md)仍只会把上界传往更低维。高维指定尺度的结果见[一般单对数界](182_single_logarithm_cuttings_in_all_dimensions.md)。

[有理数核验](../experiments/verify_nested_roofs.py)覆盖 776 组单轮、8,116 组相邻轮、89,027 个公共块和 9,837 种沿线状态。倾斜配置中包含 359 处旧块被横向截窄、383 次多带叠合、3,463 次两张上壳裁剪及 70 组逐层体积核对。这里没有用有限枚举代替一般的投影与删样证明。

**后续。** [保住同一个块](208_keeping_a_selected_grid_when_last_walls_disappear.md)和[保住实际的取锥四面体](209_constant_support_for_actual_layer_tetrahedra.md)消除了第三项。[指定尺度](210_three_logarithmic_factors_in_the_sparse_cutting.md)在稀疏时改为 $O(r^2L^3)$。
