# 1221　给一端标记的顶点对，微分式的系数在奇偶维都恰为维数

2026-12-24 UTC · [同向棱](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#main) · [面偶微分](1198_a_deletion_inequality_for_the_second_moment_of_window_cell_complexity.md#main) · [两份平方和](1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md#moment) · [English proof](#english)

<a id="pairs"></a>

## 1　两个余维须分开选

在 $D\ge1$ 维有界满维简单多胞体 $C$ 中，部分定义超平面带标记。假设每个顶点恰有 $D$ 道紧约束。记 $v(C)$ 为顶点数，$v_R(C)$ 为至少紧一张标记墙的顶点数。$c_i(C)$ 数余维 $i$ 的非空面，$c_i^R(C)$ 只数落在至少一张标记墙上的面。置
$$
           a=\lfloor D/2\rfloor,\qquad b=\lceil D/2\rceil .
$$

**引理 1。** 有
$$
   v\le 2c_a,\qquad v_R\le 2c_b^R,\qquad
   \tfrac14 v v_R\le c_a c_b^R\le 4^D v v_R .                    \tag{1}
$$

**证明。** 第一式是 1183 式 (1)。对带标记的顶点，先固定其一张标记墙。在这张墙内的 $D-1$ 条出棱中，按一般线性函数选至少 $\lceil(D-1)/2\rceil=a$ 条同向棱。取其中 $a$ 条，张成一张维数 $a$、余维 $b$、仍在标记墙上的面。该点是此面上该函数的唯一极小或极大点，每面至多被收两次。$D=1$ 时取顶点自己。上界只需用每个顶点包含于至多 $2^D$ 张面，以及一张标记面上的全部顶点都有标记。$\square$

在奇数维只用 $c_a^R$ 可能无法按以上方法保留那张标记墙。两种余维之和仍为 $D$，这是后面保留正确幂次的原因。

<a id="main"></a>

## 2　只允许输入墙携带标记

使用 1198 的一轮模型。标号全集中有一个固定子集 $R$。在各窗内，凡标号在 $R$ 中的输入墙都带标记，旧窗壁可含先前轮次已激活的标记墙。根框的人工墙不标记。观察 $D$ 维横截平面 $L$ 上的截格，标记按紧等式继承。

名单固定时，以 $z$ 为本轮独立入样概率。置
$$
 Y^R_L(z)=\mathbb E\sum_C c_a(C)c_b^R(C),\qquad
 V^R_L(z)=\mathbb E\sum_C v(C)v_R(C).
$$
对标号 $i$，只看可激活它的旧窗，在 $L\cap H_i$ 上排除 $i$ 后读同样的顶点乘积，记作 $V^{R,-}_{L,i}(z)$。作为测试平面的 $H_i$ **不算作标记墙**，即使 $i\in R$。零维定义该乘积为零。

**定理 2。** 对 $0<z\le1$ 有
$$
     z\,(Y^R_L)'(z)\le D\,Y^R_L(z)+
                         C_D z\sum_i V^{R,-}_{L,i}(z).          \tag{2}
$$
特别地，两项之间没有未标记顶点平方和的附加项。

**证明。** 固定其余标号的结果，插入 $H_i$。每个新格的有序面偶第一面余维 $a$，第二面余维 $b$ 且有标记。凡一面包含于 $H_i$，就按这一位收费。跨标号相加并乘入样概率后，每个面偶至多按紧约束表并集的大小被收取，即至多 $a+b=D$ 次。新标记恰由 $i$ 带来的情形已经全部包含在这里。

剩余面偶由原有面偶裁剪得到。第二面的标记来自原先的紧约束，故原来的第二面确有标记。两面均被切开时至多多出一对。此时在截格 $C\cap H_i$ 上，两个交面各自保留原来的余维，且第二面仍有原来的标记。由紧墙恢复可知不同重复面偶给出不同的有序交面偶。其数至多 $4^D v(C\cap H_i)v_R(C\cap H_i)$。若 $b>D-1$，第二面为点，不会被切出重复。于是额外项只用不计 $i$ 自己的低维标记量。对期望的多重仿射多项式求导，即得 (2)。$\square$

<a id="scope"></a>

## 3　不能在事后给标号着色

此处 $R$ 只要求在本轮抽样之前固定。当把 (2) 逐轮迭代并向较低维空间转移时，须使用同一个事先选定的标号集。对一只固定母窗，可以取实际边界面进入该母窗的全部标号。不能先看哪些顶点为虚，再假设这些标号有相同的独立入样律。

<a id="english"></a>

## English proof

Use an ordered pair of faces of codimensions $a=\lfloor D/2\rfloor$ and $b=\lceil D/2\rceil$, with the second contained in a marked wall. At a marked vertex choose one incident marked wall. Among the $D-1$ edges in that wall at least $a$ have the same orientation under a generic objective. They give a marked face of codimension $b$ with that vertex as unique minimum or maximum. Together with Note 1183 this proves (1).

When a wall is inserted, charge every pair with a member supported on that wall to the inserted label. In any realization the two defining lists use at most $a+b=D$ labels. Every other pair comes from an old pair whose second member was already marked. Duplication requires both members to be split, so their traces retain the mark without counting the inserted wall as a mark. This gives the lower-dimensional term of (2). Differentiating the Bernoulli polynomial finishes the proof.
