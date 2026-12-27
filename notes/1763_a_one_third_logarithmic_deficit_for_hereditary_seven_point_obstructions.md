# 1763　有遗传七点条件的平面标号，关联数损失对数的三分之一次幂

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [七点条件](1659_a_logarithmic_loss_required_by_ordered_rows_with_a_later_height_gap.md#main) · [双侧聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [原来的损失](1661_a_logarithmic_deficit_on_the_early_table_itself.md#main) · [短精度模型](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) · [English proof](#english)

<a id="main"></a>

沿用 1659 第 1 节的假设。$m\to\infty$，有 $m^{3+o(1)}$ 个实平面标号，半径为 $\rho$。任取固定 $\epsilon>0$，从中任取至少 $m^{2+\epsilon}$ 个标号，各移动至多 $\rho$ 后，仍能取一个有序四点标架 $F$ 和三点 $p,q,r$，使
$$
                   0<D_F(p,q,r)\le \exp(-m^{1-o(1)}) .              \tag{1}
$$
这里 $D_F$ 为把 $F$ 送到三个坐标点及全一向量后，将三点分别按最大模分量归一所得行列式的模。允许三点与标架共享标号，误差对给定 $\epsilon$ 一致。

取其中 $N\ge m^{2+\epsilon}$ 个标号和 $J$ 条直线标号。设
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
 \qquad D=1+\log\log(4a)+\log M/\log a .
$$

**定理。** 有绝对常数 $K,C$。若 $a\ge(\log(4M))^K$，则下列各情形的关联数均至多
$$
                    \boxed{C I/(\log(4M))^{1/3}} .                  \tag{2}
$$

1. 各点移动至多 $\rho$ 成互异实点，取互异实直线，计全部精确关联。
2. 先移动至多 $\rho/2$，在仿射图中坐标的模至多 $B$，指定旗满足 $|y-sx-b|\le\tau$。同行横距与同束斜率差均至少 $w\in(0,1]$，且
$$
        B\ge8(N+J)/w,\qquad \tau\le B^{-2CD},
                              \qquad B^{CD}\tau\le\rho/2 .          \tag{3}
$$
3. 在第 2 项中，若 $M\le a^\lambda$，可将间距改成以下两条重数条件。每行横坐标、每束斜率在长 $w$ 的任一闭区间内各至多有 $a^{1/50}$ 项。任一侧两个不同标号也至多有 $a^{1/50}$ 个共同邻居。此时只在 (3) 中将 $C$ 增大为 $C_\lambda$。

**证明。** 先看前两项。第一项取一般仿射图，$\tau=0$，允许任意小的 $w>0$。第二项由 $4\tau<w^2$ 得 [1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) 的两向割线表示。令
$$
                   \Delta=A(\log(4M))^{-1/3},
$$
其中 $A$ 是足够大的绝对常数。假设旗数至少 $\Delta I$。按 [1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) 取模型，先固定有理式复杂度以确定该篇的常数 $C_0$。取七个归一列，以前三列为基，把后三个待测点的各基分量除以第四标架点的对应分量，再分别按最大模分量归一。所取分量下标可以依赖模型。只有固定多种整系数有理式，故 $C_0$ 绝对。即使一开始使用对偶标架，模型的点也已在同一射影平面中，可以直接作该检验。

取 $K$ 充分大即满足 1762 的规模要求。$M\le N\le M^3$，所以 $\log M\asymp\log m$，又有 $D=o(\log M)$。取 $A$ 使 $C_0 A^{-3}<1/20$。模型中非零检验值的模至少为
$$
                   \exp(-W),\qquad
   \log W=C_0(\Delta^{-3}+D)\le(\log M)/10\le(1/3)\log m
$$
对充分大 $m$ 成立。诱导子图中有至少 $c\Delta^3 N\ge m^{2+\epsilon/2}$ 个点标号。送回原图后的总移动量至多 $\rho$，用 (1) 取七点。射影不变性由 1658 第 2 节的基分量公式得到，故与上面的非零下界矛盾。这里完全不需要模型已满足所有旗方程。

最后用 [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)。$M\le a^\lambda$ 时该文的最后半径 $r_k\ge B^{-O_\lambda(1)}$。取 $C_\lambda$ 充分大，删去至多 $Ia^{-1/8}$ 条旗后，间距为 $r_k^2$，用放大到 $B^{O_\lambda(1)}$ 的坐标界即可执行前一项。因 $K$ 可取大于八，被删数可吸收。$\square$

特别地，若一般平面凸集弱网上界没有固定幂次改进，则 [1661 第 2 节](1661_a_logarithmic_deficit_on_the_early_table_itself.md#main) 的真实早期表本身满足 (2)，其中 $N,J=m^{3+o(1)}$。这给出指定的 $1/3$，也适用于上述任意不平衡子表和重新选取的行。取整个弱网归约中的密度门槛 $\Delta\asymp z^{-2/3}$，这个损失对应 $z\asymp\sqrt{\log m}$，一般上界仍为 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 的量级。

<a id="english"></a>

## A one-third logarithmic deficit under a hereditary seven-point condition

Assume the $m^{3+o(1)}$ planar labels of 1659 §1 satisfy (1) after moving any subset of at least $m^{2+\epsilon}$ labels by at most $\rho$, for every fixed $\epsilon>0$ with uniform error. Here $D_F$ is the absolute determinant of the three columns normalized by largest components in the frame $F$ sent to the three coordinate points and the all-ones vector. Labels can be shared between the frame and the test triple.

Take $N\ge m^{2+\epsilon}$ of these labels and $J$ line labels, with $I,a,M,D$ as above. There are absolute $K,C$ such that $a\ge(\log(4M))^K$ implies (2) in the following cases.

1. Distinct real points after movements up to $\rho$ and distinct real lines, counting all exact incidences.
2. Movements up to $\rho/2$, affine coordinates bounded by $B$, specified errors at most $\tau$ and first coordinate and slope gaps at least $w\in(0,1]$ in each row and pencil, under (3).
3. In case 2 with $M\le a^\lambda$, allow at most $a^{1/50}$ neighbors per closed interval of length $w$ in each row and pencil, and at most $a^{1/50}$ common neighbors per pair of different labels on either side. Enlarge only the constant in (3) to $C_\lambda$.

**Proof.** For exact incidences take a generic affine chart with arbitrarily small positive gap. For approximate incidences $4\tau<w^2$ gives both secant representations by 1305. Suppose there are at least $\Delta I$ edges with $\Delta=A(\log(4M))^{-1/3}$ and $A$ a large absolute constant. In the model of 1762 the test uses only a finite list of rational expressions. In the basis of the first three frame points divide each coordinate by the corresponding coordinate of the fourth, normalize the test columns by largest components, and take the determinant. This also works in the plane determined by a dual frame. Fix the resulting absolute constant $C_0$ of 1762.

Choose $K$ large enough for the size condition. Since $M\le N\le M^3$, $\log M\asymp\log m$ and $D=o(\log M)$. Take $C_0 A^{-3}<1/20$. Every nonzero test value in the model has modulus at least $\exp(-W)$ with $\log W=C_0(\Delta^{-3}+D)\le(\log M)/10\le(\log m)/3$ for large $m$. At least $c\Delta^3N\ge m^{2+\epsilon/2}$ point labels are retained. Move back to the original chart with total displacement at most $\rho$ and apply (1). The projective invariance from 1658 §2 contradicts this lower bound. Exactness of all specified incidences in the model is unnecessary.

For case 3 apply 1660. Its final radius is at least $B^{-O_\lambda(1)}$, so with sufficiently large $C_\lambda$ delete at most $I a^{-1/8}$ edges and apply case 2 with the squared final radius and size parameter $B^{O_\lambda(1)}$. Absorb the loss by taking $K>8$. $\square$

In particular the actual early table from 1661 §2 under failure of a fixed power improvement satisfies (2). The exponent $1/3$ corresponds to the same general weak-net bound as 1707 via the threshold $\Delta\asymp z^{-2/3}$.
