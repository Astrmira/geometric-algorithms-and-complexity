# 475　两个坐标都可动时，小块受亚幂个固定点控制

2026-12-18 · [English proof](#english) · [常数相对分离](473_constant_relative_transversality_by_local_line_parameters.md#main) · [四元组](474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#main) · [精确关联的刚性背景](https://arxiv.org/abs/2409.06115)

<a id="main"></a>

## 1　允许有误差的线性方程

采用 474 的条件和四元组，再有 473 的公共档表，$B=m^{o(1)}$ 且 $\sqrt L\sum_i\sqrt{b_i}=o(I)$。这些条件都适用于 [405](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 的近极值表。可先指定任一部分行，仅在指定行内做下面的事。损失总按原来的 $I$ 计算。

对标号任意赋向量 $v_u=(X_u,Y_u)$，写
$$
                      f_i(u)=Y_u-s_i X_u .
$$
在同一四元组中，以另三项里分居中间空隙两侧的 $p,q$ 估计 $u$，用真实横坐标的仿射系数 $\lambda=(x_q-x_u)/(x_q-x_p)$。令
$$
    R_i(u;p,q)= f_i(u)-\lambda f_i(p)-(1-\lambda) f_i(q).
$$

**定理 1。** 可再去掉 $o(I)$ 个四元组，在每块 $D$ 选至多 $m^{o(1)}$ 个固定标号。对每个余组的每个出现，$f_i(u)$ 都有一个线性估计，只用该块固定标号的向量。若对所有余组及上述全部选择
$$
                        |R_i(u;p,q)|\le \epsilon d,                \tag{1}
$$
则估计与 $f_i(u)$ 相差至多 $m^{o(1)}\epsilon d$。每个估计是这些固定标号处保留投影值 $Y_a-s_jX_a$ 的线性组合，系数绝对值之和至多 $m^{o(1)}$。只需使用同一 $d$ 的投影。固定的标号、投影和系数都先于 $v,\epsilon$ 选取。

特别地，在固定标号处令 $v_a=0$ 即可控制全部剩余投影。这里的线性估计可以使用原来的横坐标和方向。仅知道少数真实点的坐标时，尚不能直接计算这些系数。

<a id="delete"></a>

## 2　只记导致整组被删的那一次出现

在每块按 $d$ 分表，把标号 $u$ 在不同表中的使用视为不同副本。同一原行仍只是一行，在同一原位置至多保留一个副本。副本总数 $M\le m^{3+o(1)}$。取 $t=m^{1-o(1)}$ 使 $Mt=o(I)$，再取 $h=\lfloor t/((B+1)L^3)\rfloor=m^{1-o(1)}$。

只保留指定行。若某次出现 $(i,u)$ 在本副本处找不到两组各 $h$ 条其他现存行满足 [473 式 (2)](473_constant_relative_transversality_by_local_line_parameters.md#main)，删去它的整个四元组，指定它为本次删除的原因。反复进行直到稳定。将所有出现按删除次序的反序排列，幸存者在最前。对每个副本使用此序。因为一组内标号互异，对导致删除的出现，排在它之前的行在删除时仍然存在。若其中至少有 $t$ 条，取覆盖全部的半径，它必为 473 的例外。其余原因至多 $Mt$ 个。对 473 始终使用长行，删项后表外对数只减。故共删去 $o(I)$ 个组。以下就在这个稳定的子表上工作。

<a id="average"></a>

## 3　用不重对把每个系数摊薄

固定一块的一份宽度表，即同一个 $d$。每个还出现的副本取两条投影，分别为现存最小和最大斜率。把这些值列为 $z\in\mathbb R^n$，$n\le2|D|$。本表各投影都是同一标号的两个所选值的凸组合。

对 $z$ 的每个位置，设其投影为 $f_i(u)$。取第 2 节的两组行，任意一一配对。每对 $j,k$ 满足
$$
 f_i(u)=\frac{s_k-s_i}{s_k-s_j} f_j(u)
             +\frac{s_i-s_j}{s_k-s_j} f_k(u).
$$
两系数绝对值各至多 $4096$。用各自四元组另两项替换 $f_j(u), f_k(u)$，每次按 (1) 误差至多 $\epsilon d$。最后将 $h$ 个结果平均。经过 $u$ 的 $2h$ 条行所用的其他标号彼此不同，否则两行共用两个标号。写成矩阵即
$$
  \|z-Tz\|_\infty\le8192\epsilon d,\qquad
  \max_r\sum_s |T_{rs}|\le C_0,\qquad
  \max_{r,s}|T_{rs}|\le C_0/h,\qquad C_0=9\cdot8192.             \tag{2}
$$
特别地每行二范数至多 $C_0/\sqrt h$，全矩阵的 Frobenius 范数平方至多 $C_0^2n/h$。

<a id="inverse"></a>

## 4　只在小奇异值上求逆

将 $T=U+V$ 按奇异值大于 $1/2$ 和其余部分分开。于是
$$
       \operatorname{rank} U\le4C_0^2 n/h,\qquad \|V\|_{2\to2}\le1/2 .
$$
$V$ 是 $T$ 右乘一个正交投影，每行二范数仍至多 $C_0/\sqrt h$。令 $e=z-Tz$，则
$$
 z=(1-V)^{-1}Uz+(1-V)^{-1}e,\qquad
 \|(1-V)^{-1}e\|_\infty\le(1+2C_0\sqrt{n/h})\|e\|_\infty.        \tag{3}
$$
第二式对 $e+V(1-V)^{-1}e$ 使用行范数界。这一步保住逐项误差的亚幂损失。

设第一项所在的固定像空间维数为 $k$。在其一组基组成的 $n\times k$ 矩阵中取绝对行列式最大的 $k$ 行。每个其他行均为它们的线性组合，系数绝对值各至多一，否则替换一行会增大行列式。由所选位置的真实 $z$ 值作此估计，逐项误差至多 (3) 右侧的 $1+k$ 倍。$k=0$ 时估计为零。每份表只需固定这些位置所属的标号。由于 $n/h\le m^{o(1)}$，每块只有 $m^{o(1)}$ 份表，再对未选方向取凸组合即得定理。$\square$

这里借鉴 [Currier–Solymosi–Yu 的分块后局部刚性思路](https://arxiv.org/abs/2409.06115)和 [Dvir–Garg–Oliveira–Solymosi 的分块矩阵秩方法](https://arxiv.org/abs/1610.08923)。此处仅对局部平均算子作截断。没有假定原三点方程组的最小正奇异值有下界，也没有从精确共线的维数定理推出数值稳定性。

<a id="english"></a>

## English proof

**Theorem.** Assume [474](474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#main) and the common list of [473](473_constant_relative_transversality_by_local_line_parameters.md#main) with $B=m^{o(1)}$ and $\sqrt L\sum_i\sqrt{b_i}=o(I)$. Specify any subfamily of rows and measure losses against the original $I$. Write $f_i(u)=Y_u-s_iX_u$ for arbitrary vectors $v_u=(X_u,Y_u)$. Let $R_i(u;p,q)$ be the signed error in affine interpolation of $f_i(u)$ at the original abscissa from two other members of its quadruple on opposite sides of the central gap. One may remove $o(I)$ further quadruples and fix $m^{o(1)}$ labels per block. For each remaining incidence there is a linear estimator of $f_i(u)$ from projections at those labels in the same width class. Its coefficient one-norm is at most $m^{o(1)}$, and under (1) on the remaining quadruples its error is at most $m^{o(1)}\epsilon d$. All choices are independent of $v,\epsilon$.

**Proof.** Within each block make a separate copy of a label for each width $d$ using it. Keep each long row intact with at most one copy at each original position. There are at most $M=m^{3+o(1)}$ copies. Choose $t=m^{1-o(1)}$ with $Mt=o(I)$ and $h=\lfloor t/((B+1)L^3)\rfloor$. On the specified rows delete a whole quadruple whenever an incidence cannot find two groups of $h$ other surviving rows at its copy satisfying (2) of 473. Record only the triggering incidence. Use reverse deletion order with survivors first at each copy. Every predecessor of a trigger was still present at deletion since a quadruple has distinct labels. If a trigger has at least $t$ predecessors it fails 473 with a radius covering them all. At most $Mt$ have fewer. Missing pairs from the common list can only decrease. Thus only $o(I)$ quadruples are deleted.

In a block and width class retain the two extreme slope projections at each surviving copy as entries of $z\in\mathbb R^n$, $n\le2|D|$. Other projections are convex combinations at their own label. For each entry pair the two groups arbitrarily. In a pair $j,k$, the affine formula of §3 expresses $f_i(u)$ in their projections with coefficients bounded by $4096$. Replace each by interpolation from two other labels in its quadruple and average the $h$ formulas. All $2h$ rows use mutually distinct other labels by pair uniqueness. This proves (2), so each row has Euclidean norm at most $C_0/\sqrt h$, and $\|T\|_F^2\le C_0^2n/h$.

Keep singular values above $1/2$ in $U$ and the rest in $V$. Then $\operatorname{rank}U\le4C_0^2n/h$. Right projection preserves the row norm bound for $V$. Identity (3) follows by writing the noise term as $e+V(1-V)^{-1}e$, using $\|(1-V)^{-1}\|_{2\to2}\le2$. For a basis matrix of the image of $(1-V)^{-1}U$, of dimension $k$, choose a largest absolute minor of order $k$. Every other row is a linear combination of the chosen rows with coefficients of absolute value at most one by row replacement. Using actual entries of $z$ at these positions costs a factor at most $1+k$ on the right of (3). When $k=0$ take zero estimates. We have $n/h\le m^{o(1)}$ and only $m^{o(1)}$ widths per block. Taking convex combinations for other projections completes the proof. $\square$

The approach was motivated by the cellwise rigidity argument of [Currier–Solymosi–Yu](https://arxiv.org/abs/2409.06115) and the block design matrices of [Dvir–Garg–Oliveira–Solymosi](https://arxiv.org/abs/1610.08923). The coefficients may depend on the original abscissae and directions. This linear estimate does not give a construction of the original point coordinates from the fixed labels alone.
