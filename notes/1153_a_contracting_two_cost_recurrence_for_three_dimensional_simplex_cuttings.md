# 1153　给实际原边到访数单独赋权，三维递推出现严格收缩

2026-12-24 UTC · [接触与微扰](1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md#main) · [删除接缝](1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md#main) · [局部补抽](1152_refining_the_merged_cells_with_a_separate_bound_for_physical_edge_visits.md#main) · [English proof](#english)

<a id="main"></a>

## 1　粗切割可以任取

在固定大四面体内放 $n$ 张三角形，全部顶点坐标在 $\mathbb Q$ 上代数独立。记 $m$ 为有公共点的三元组数。对开部不交、覆盖大框的一份四面体划分 $\mathcal D$，令
$$
     F(\mathcal D)=|\mathcal D|,\qquad
     X(q,\mathcal D)=q\sum_{\Delta\in\mathcal D}
           \#\{e:e\cap\Delta^\circ\ne\varnothing\},
$$
$e$ 遍历有身份的 $3n$ 条原边。说划分满足参数 $q$ 的配额，是指每只开四面体碰到至多 $1/q$ 个标号。

**定理 1。** 有绝对常数 $s>1,\lambda\ge1,p_0>0,A<\infty$。若 $q=u/n$，$u\ge1$，$p=sq\le p_0$，$r=np$，则从任何满足 $q$ 配额的划分 $\mathcal D$，能得到满足 $p$ 配额的划分 $\mathcal D'$，使
$$
 \boxed{\displaystyle
    F'+\lambda X'\ \le\
       \tfrac12 s^2(F+\lambda X)+A(r^2+mp^3).}                   \tag{1}
$$
这里 $F,X$ 对应 $\mathcal D,q$，带撇者对应 $\mathcal D',p$。新划分允许穿过旧边界。$s,\lambda,p_0$ 依次选取，均不依赖输入及层数。

<a id="generic"></a>

## 2　暂时让三角形对固定旧划分一般

写 $\ell=\log s$，$b=\ell^4$，取 $s$ 充分大，$1000p\ell\le1$。先固定旧划分，对它使用相对一般的测试输入。暂设每只旧四面体的闭接触数乘 $q$ 至多为 2，记测试输入的原边量为 $X_0$，其真实三元组数至多 $m$。

应用 1151，$H=\lceil b^2\rceil$，$D=\lceil b^4\rceil$。有 $bq\le1$，且 $2D,D(4+H)\le\ell^{32}$。先作合并，再给定合并结果使用 1152 的局部抽样。记 $M=mp^3$。两次取期望给出
$$
\begin{aligned}
 \mathbb E F' \le C\big[&
 s\ell^{65} b^3 F
 +s^2\ell^2(u^2+b m q^3+F/b+bX_0)\\
 &+\ell^3 M+s^3\ell^{67}(X_0+C b u^2)\big],\\
 \mathbb E X' \le C\big[&
                s\ell(X_0+C b u^2)+\ell^2 r^2\big].
\end{aligned}                                                     \tag{2}
$$
所以存在绝对常数 $C_0$ 和只依赖 $s$ 的有限数 $B_s$，使
$$
\begin{aligned}
 \mathbb E F' &\le
    C_0(s\ell^{77}+s^2/\ell^2)F+B_s(X_0+r^2+M),\\
 \mathbb E X' &\le C_0s\ell X_0+B_s r^2.                         \tag{3}
\end{aligned}
$$
要点是第二行没有 $F$，第一行的 $F$ 系数又是 $o(s^2)$。各自的原因分别是原边与平面的唯一相交、以及用触框区域限制未删接缝。

<a id="choose"></a>

## 3　常数及两项的顺序

先取 $s$ 充分大，使
$$
         C_0(s\ell^{77}+s^2/\ell^2)\le s^2/8,\qquad
                          C_0s\ell\le s^2/8.
$$
再取 $\lambda\ge1$ 使 $B_s\le \lambda s^2/8$。于是
$$
         \mathbb E(F'+\lambda X')
                 \le (s^2/8)F+(\lambda s^2/4)X_0
                     +(1+\lambda)B_s(r^2+M).                     \tag{4}
$$
最后取 $p_0>0$，使 $1000p_0\ell\le1$，$36\lambda p_0\le1$。这些选择完全在归纳之前完成。

<a id="test"></a>

## 4　固定原来的划分，抵消测试误差

原输入对自身的旧划分可能有大量精确重合。按 1145 的行列式论证，对一只旧四面体至少有下列一种接触的标号合起来至多十二位。

* 三角形碰闭格却不进开格。
* **有某条**原边碰闭格，而**这条边**不进开格，允许同标号另一条原边进入。

第二点按边用同一论证。对每个异常标号只选一个作证的三角形或边 $T$。四面体减 $T$ 的差体有一张过原点的面，在其上选三个仿射独立的顶点差，行列式为零，整体平移该标号可知关系非平凡。在四面体顶点的域上每个异常标号少一个超越次数，而旧四面体只有十二个坐标。故至多十二个异常标号、至多三十六条异常边。

取趋于原输入、对固定旧划分一般的测试序列。原来不碰闭格的仍不碰，原无公共点的三元组仍无公共点。有限性给出同时的
$$
        a_P\le1+12q\le2,\qquad
        X_0\le X+36qF,\qquad m_{\rm test}\le m .
$$
代入 (4)，$36\lambda q\le1$，所以旧 $F$ 的系数至多 $3s^2/8$，旧 $\lambda X$ 的系数至多 $s^2/4$。逐次选一份加权费用不超过期望的结果，取 $A=(1+\lambda)B_s$。

各测试结果四面体总数一致有界。用 151 第 3 节的紧性取极限。若一条原边或一个三角形进入极限四面体的开部，以相同凸组合取测试边或片上的点，它最终也在相应测试四面体的开部。因而逐格配额、四面体数与原边量的加权总界均保持。这给出 (1)。$\square$

<a id="english"></a>

## English proof

Freeze a coarse tetrahedral partition. On a relatively generic test input with closed local mass at most two, apply Note 1151 with $b=(\log s)^4$ and then Note 1152 conditionally on its output. The two bounds in (3) follow directly. First choose the fixed scale factor $s$ so both diagonal coefficients are at most $s^2/8$. Then choose the weight $\lambda$ on open physical edge visits so that $B_s\le\lambda s^2/8$. This proves (4).

A tetrahedron, however chosen, has only twelve coordinates. On algebraically independent input the argument of Note 1145 charges at most twelve exceptional labels, including any label with an individual edge touching the closed tetrahedron but missing its interior. Thus a generic test input sufficiently close to the true input has $X_0\le X+36qF$. Choose the upper probability cap $p_0$ last so $36\lambda p_0\le1$. Select an outcome of at most average weighted cost and take limits. The new partition need not refine the old one.
