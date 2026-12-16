# 196　同时观察许多竖直切片时，哪些换面位置可以自由移动

2026-12-16 · [手册原题](151_handbook47_cuttings_and_exact_subdivisions.md) · [需要计数的换面点](190_extrema_and_the_projected_size_of_sliced_cells.md) · [同组连续换面与两张切片的恢复](197_rigid_strips_and_two_slice_recovery.md)

固定了三角形在水平面上的投影以后，可以任意微调每张三角形的三个高度。一个换面点的横坐标由两张真面的高度相等决定。全体换面点同时移动时，哪些位置是真正独立的？以下给出精确的秩判据、恢复结论和用途边界。

<a id="upstream"></a>

## 1　从上游借用什么

固定研究分支 [8927910 的 C7 原文](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/cubic-switch-matroid/README.md#L23)。从 5967cb1 起沿第一父线有 32 次非合并提交和 1 次合并。这里检查新增方向与第 7 问的关系，未把整批证书并入书稿。

- [C7 的换点拟阵](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/cubic-switch-matroid/README.md#L65)把自由指定的横坐标和系数实际生成的横坐标分开。本文沿用这个区别。每次相遇只需求一次方程，允许不同坐标来自不同切片。无须依赖高次多项式的根选择或伽罗瓦群结论。
- [预定时刻的奇数次包络](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/odd-universal-envelopes/README.md)和[有限字母表枚举](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/cubic-extrema-twenty-three-twenty-four/README.md)处理整轴多项式。第 7 问中的截段有左右端点，交点位置由同一份几何输入产生。整轴、任意指定时刻的线性界不能套到这里。[七标签球迹](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/c7-p7-full-layout-46-coplanar-direction-obstruction/README.md)处理另一问题。
- [C6 的平面图角点计数](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/c6-large-ridge-caps-cubic/README.md)按相邻低度顶点和面长分配余量。它针对单个三维多胞体的共面点对，四维问题是其应用。[本地的交叉图册](192_rectangular_patches_in_two_overlaid_subdivisions.md)允许投影重叠和不配对的边，不具备同一张三连通球面图的前提。共同之处在于把不能重复收取的角逐一列出。本文不使用 C6 的系数。
- **后续找到的直接应用。** [相对近似的过渡公式](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/relative-crossover/README.md#L116)可以用在[实际单形的分数覆盖](234_finite_boxes_for_real_simplex_cuttings.md)上。取主指数 $a=d$、浅层指数 $b=0$。[控制每个点至少覆盖多少次](235_relative_crossover_for_multiple_simplex_covers.md)时有改进，仍未保证不同单元内点不交。
- [多尺度的相对近似](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/8927910c655f1d4469fe4b20be6da1df8003ce0bff839d5baa91fa605145575a/experiments/frontier_followup/relative-many-scales/README.md)直接涉及[第 9 问后续](141_relative_profiles_and_spectral_inverse.md)的同一样本条件。按迹数得到抽样大小后，还须证明每次切割所得单形内部的冲突数以及分割的总大小，不能由前者跳到后者。

## 2　把横坐标写成一次方程

固定 $h\ge2$。在 $\mathbb R^{h-1}$ 上有 $n$ 个仿射函数 $H_i$。把它们的 $h$ 维系数向量叠成一个列向量 $c$。固定一批参数直线 $x=p_a+t u_a$，$u_a\ne0$。每个事件 $g=(a,i,j)$ 指定一条直线及一对不同标签。在这条线上令 $H_i=H_j$，取交叉参数 $t_g$。只讨论横穿，因而分母非零。

设 $b_{ij}$ 是第 $i$ 个坐标向量减第 $j$ 个坐标向量，定义两个行向量与它们的张成空间
$$
 A_g=b_{ij}\otimes(1,p_a),\qquad
 B_g=b_{ij}\otimes(0,u_a),\qquad
 V_g=\operatorname{span}(A_g,B_g).
$$
记 $D(F)=\dim\sum_{g\in F}V_g$。于是
$$
 t_g=-A_gc/(B_gc),\qquad R_g=A_g+t_gB_g,\qquad
 R_gc=0,\qquad dt_g=-R_g\,dc/(B_gc).                     \tag{1}
$$
系数一般指避开固定投影下有限多个非恒零多项式的零集。如果指定的有限一组实际换面可在系数开集内实现，则判据可在该开集内同时使用。这里固定的是投影和标号，未预先指定数值横坐标。

<a id="rank"></a>

**定理 1。** 一般系数下，对任意事件集 $I$ 以下条件等价。

1. 其中各位置能在当前值附近自由独立指定，其他位置可随之调整。
2. $R_g$，$g\in I$，线性无关。
3. 每个非空 $F\subseteq I$ 都满足
   $$
                        |F|\le D(F)-1.                     \tag{2}
   $$

取整个事件表的一组极大无关行 $I$。给定投影、事件的直线与标签，以及 $I$ 上的横坐标，全部其余位置可用有理运算恢复。这里“一般”只用于秩公式和独立性的可实现性。实际数据上只要指定的是实际行基，横穿恢复本身总成立。

**证明。** 由 (1)，雅可比的行和 $R_g$ 只差非零倍数，且 $R_g$ 张成 $V_g\cap c^\perp$。每个非空子集都要损失至少一维，因为 $B_gc\ne0$。由 [Lovász 的一般超平面截面公式，Raz–Wigderson 定理 5.2](https://www.math.ias.edu/~avi/PUBLICATIONS/RazWi2019.pdf#page=18)，一般 $c$ 下有
$$
 \operatorname{rank}\{R_g:g\in I\}
    =\min_{\mathcal P}\sum_{F\in\mathcal P}(D(F)-1),        \tag{3}
$$
其中 $\mathcal P$ 遍历 $I$ 的非空块划分。若某些 $V_g$ 相同，先去重不改变秩，在极小式中也可把相同空间并入同一块。故 (2) 恰好保证满行秩。满行秩由局部满射定理给出独立指定。秩有缺失时，在一般点的一个邻域内秩恒定，常秩定理排除局部满射。更一般地，如果 (2) 在某个 $F$ 上失败，该子表只依赖 $\sum V_g$ 上的线性泛函的一条射影射线，维数至多 $D(F)-1$，不可能覆盖一个开集。

最后，已知基行后解齐次线性系统 $R_g c'=0$，$g\in I$。取同时避开各 $B_g c'=0$ 的解。这样的解存在，因为原来的 $c$ 就是一个。其余各实际行在基行的张成中，故 $c'$ 在所有事件上给出同一份 $t_g$。也可逐个事件取核空间的一个基向量，只需它在对应 $B_g$ 上不为零。无需从这些解重建一份满足所有不等式的几何输入。证毕。

<a id="slice"></a>

## 3　单张切片及多张切片

固定三维三角形的非退化投影，则三个顶点高度和三项仿射系数一一线性对应。每条原边给出一条固定的投影直线。不同真实面在这条直线上的限制，正是 §2 的情形。实际出现的换面点只取事件表的一个子集，(2) 同时适用。若提前选好所用的有限个方向，也可逐方向另取坐标计算。

在**同一张**切片中，若 $F$ 的标签图用了 $v$ 个顶点、有 $c_F$ 个非空连通分支，则 $D(F)=2(v-c_F)$。这是因为所有事件使用同一对独立的仿射行，而关联向量的秩是 $v-c_F$。把 (2) 逐连通分支使用，得到
$$
       |I(W)|\le 2|W|-3 \quad\text{对每个 }|W|\ge2,        \tag{4}
$$
其中 $I(W)$ 是两端都在 $W$ 中的交叉。反过来，(4) 对各分支相加比 (2) 所需的还强。故单张切片上的判据正是平面刚性中的 $(2,3)$ 稀疏条件。这里的未知量是各真面在直线上的斜率和截距。

同时观察**全部切片**，$n\ge2$ 时都在同一个 $3(n-1)$ 维行空间中，故有
$$
                 \operatorname{rank}\{R_g\}\le3n-4 .       \tag{5}
$$
这相当于同时加上一张仿射函数和作同一倍数的伸缩，不改变相等位置。对 $h$ 项仿射系数同理得到 $h(n-1)-1$。若投影也变化，则不使用 (5)。

(5) 没有给出实数位长界，也没有省掉事件表所需的离散数据。特别是[可见墙的构造](163_visible_edge_walls_and_segment_envelopes.md)中，把全部严格见证稍微扰动到一般位置，仍可有 $\Omega(n^2\alpha(n))$ 个必须记录的可见换面位置，尽管只需要至多 $3n-4$ 个自由实数来恢复给定表上的横坐标。要省下四面体，必须还原跨过旧墙的实际区域，不能把秩解释成分割大小。

[下一篇](197_rigid_strips_and_two_slice_recovery.md)只去掉线性多个事件，使相继换面的真面落在同一组。这比只列出一个位置基多了连续性。由[六张公共面](211_six_triangles_for_visible_affine_calibration.md)还能[反向将原题限制到可见换面满秩的情形](212_full_visible_rank_preserves_the_cutting_problem.md)，不改动任何真实相交元组。由[同一垂直次序的鞍面网格](230_a_saddle_grid_with_the_same_vertical_order.md)还可让[满秩的完整表只改变一个位置](231_one_visible_switch_controls_the_full_quadratic_gap.md)，最小切割数就相差 $\Theta(r)$ 倍。
