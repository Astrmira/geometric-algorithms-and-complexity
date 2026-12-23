# 1005　真实公共点全局付一次，把单名所需的矩降低近一阶

2026-12-23 UTC · [单色匹配](1004_a_single_label_matching_criterion_for_all_dimensions_with_moving_heights.md#result) · [逐面读回](994_recovering_each_facet_separately_even_when_its_projection_collapses.md#price) · [各维界](182_single_logarithm_cuttings_in_all_dimensions.md#result) · [三维界](210_three_logarithmic_factors_in_the_sparse_cutting.md#result) · [副本](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [English proof](#english)

<a id="local"></a>

## 1　按实际单形分别选择局部切割

取固定 $d\ge3$，一般位置与 1004 相同。记
$$
   G_d(t)=
   \begin{cases}
     (1+\log(2+\alpha(\lceil t\rceil+3)))^{3/\eta},&d=3,\\
     1+\log(2+t),&d\ge4 ,
   \end{cases}
   \quad H_d(t)=(1+t)^{d-1}G_d(t).
$$
这里 $\eta$ 来自 210。可将三维的 $G_3$ 换成 $1+\log(2+t)$。令 $M$ 为所有实际有公共点的 $d$ 元组的 $\mu$ 权积和。给任意一批内点不交的满维闭单形，$w_\sigma$ 计进入开部的输入权。

**引理 1。** 这些单形可以分别细分，开部冲突至多 $1/p$ 且避开 $L$。总规模至多
$$
        C_d\left(M+\sum_\sigma H_d(w_\sigma)\right).                \tag{1}
$$
同一实际公共点不能因在许多单形边界上而重复收费。对本篇抽样，$\mathbb E M=O_d(mp^d)$。

**证明。** 每只单形先略向内缩，仅取在内框中相遇的原输入。取各片同内框的交，丢掉空交。可取一般内框，使非空截片为满相对维。每片顶点数有维数界，三角化为常数只 $(d-1)$ 维单形。$L$ 内标签用 $1+\lceil1/p\rceil$ 份，其他标签用一份。先对整张输入作极小的平行移动，同源副本彼此隔开，再与内框相交并作上述三角化。用与截片组合型变化位置错开的内框，平移量小到截片组合型稳定。

为免共面子片产生假的 $d$ 重交，将每张平移后的每个剖分子片向自己的相对内点缩小同一微小比例。这样同一原标签的所有子片和副本两两不交。每个来自 $d$ 个不同标签的交点只能来自原来在该内框内已有公共点的那一组，因为空交的有限组在紧集上有正余量。可作再小的一般扰动。按 182 或 210 取切割，输入数为 $n'$，参数为 $p n'$（小于一时直接留整格）。即使取 $p=1$ 也不超过 $n'$。切回内框，每格只需维数常数只单形。数量第一项由 $p n'=O_d(w_\sigma)$ 得 $O_d(H_d(w_\sigma))$。第二项至多为原内框内各 $d$ 元组权积的常数倍，因为每个原标签的全部剖分子片及副本总数至多 $C_d\mu_i/p$。

先令子片缩量及副本位移趋零，再让内框趋近原单形。由紧性选收敛子列。若实际原片进入一个极限开子格，在交片内有相对开的一小块进入其中。每份副本充分靠近时都至少有一张缩小后的子片进入该开格。故一个大权标签也不容许进入。舍掉退化单形后仍覆盖，且开部不交。原支撑一般位置使每组 $d$ 张原片至多有一个公共点，所有内框开闭均在各自原开单形内，故第二项合计不超过 $C_d M$。各原标签独立且 $\mathbb E\mu_i\le3p$，最后取期望即可。$\square$

<a id="mass"></a>

## 2　对单角恢复和整面恢复的代价

在 1004 条件下 $D$ 为固定常数。给单名 $v$ 预先正容量 $b_v$，重复使用次数为 $h_v$。为填完这批大表单形，所需期望数现在至多
$$
 C_{d,D}\left[
    N_d+\frac{1}{\delta}\mathbb E\sum_v
       \left(b_v+h_v H_d(\log(2+h_v/b_v))\right)\right].          \tag{2}
$$
证明中 $N_d$ 包括 993 的重心项。$H_d$ 单调，固定倍伸缩只改常数，且 $H_d(t)=O_d((1+t)^d)$。把 1004 式 (3) 代入 (1) 后，只要分别计 $h_v H_d(U_v)$。若 $U_v$ 不超过 $C\log(2+h_v/b_v)$ 便直接支付，超过时用条件指数矩及充分大的 $C$。这是 (2)。

在 994 的整面恢复中，以同样方式可把小表价格 $(1+\log(2+b(q)))^d$ 改为 $H_d(\log(2+b(q)))$。这次用 990 式 (1) 的尾界。两种方法选用一种即可。三维中，原来用重数 $h$ 乘三次对数的位置，现在可用
$$
                h(1+\log(2+h))^2 G_3(\log(2+h)).
$$
这只是改善了足够条件。单标签匹配或候选表长度的几何控制没有因降幂而自动成立。

<a id="english"></a>

## English proof

In each open parent take an inner simplex and clip the inputs. Use one copy for each label and an additional $\lceil1/p\rceil$ copies for each marked one. Separate parallel copies by tiny translations before clipping. Triangulate each section with bounded complexity, and contract each piece slightly toward its own relative interior. Thus no two pieces of the same original label meet. Make a smaller generic perturbation. Compactness prevents intersections between any $d$ distinct original labels whose intersection in the inner parent was empty.

Apply Note 182 or Note 210 with parameter $p$ times the number of pieces, using the trivial cell if the parameter is below one. Each original label contributes $O_d(\mu_i/p)$ pieces. The first term costs $O_d(H_d(w_\sigma))$. Each genuine $d$-fold intersection costs at most a constant times the original weight product. Restrict to the parent and take limits, first restoring the pieces and then the parent. An open hit of an original input has a relative open patch there, so every copy contributes at least one hit in the approximations. This enforces the quota and excludes marked labels. In general position a genuine common point belongs to at most one open parent. This proves (1). The exponential tails for individual names in Note 1004 and the load comparison give (2), using the centroid estimate separately. A whole-facet version follows from the maximum-list tail of Note 990.
