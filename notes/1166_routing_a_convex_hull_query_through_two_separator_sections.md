# 1166　凸包中先判别两道分界的截面，一条直线只剩首尾两块

2026-12-24 UTC · [两岸凸包](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md#difference) · [旧面间的弦](1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md#main) · [English proof](#english)

<a id="main"></a>

## 1　任意维的局部判别

以下固定环境维数 $d$，写 $J(A,B)=\operatorname{conv}(A\cup B)$，允许某一岸为空。令 $A$ 为一个非空紧凸多胞体，$B$ 为另一紧凸多胞体或空集，$K=J(A,B)$。只在 $\operatorname{aff} A$ 中取一份有限超平面表 $\mathcal H$，把 $A$ 按这份表切分。各个开符号的满维格（在该仿射包内）取闭包，记为 $A_\nu$。允许 $A$ 本身不满环境维。对 $H\in\mathcal H$ 写 $F_H=A\cap H$。

先测试
$$
       B,\qquad J(F_H,B),\qquad
       \operatorname{conv}(F_H\cup F_G\cup B)
                                       \quad (H,G\in\mathcal H). \tag{1}
$$
把属于其中至少一个集合的点称为已判定，它一定在 $K$ 内。其余点称为未定。对 $\mathcal H$ 为空时，仍保留对 $B$ 的测试。

**定理 1。** 有下列两个性质。

1. 对任意全部由未定点组成的开凸块 $D$，如果 $D\cap K\ne\varnothing$，则有唯一一个 $\nu$ 使
$$
         D\cap K=D\cap J(A_\nu,B)\ne\varnothing.                 \tag{2}
$$
其他 $J(A_\mu,B)$ 都不遇 $D$。
2. 在任一条直线上，$K$ 内的未定点合起来至多使用两种这样的 $\nu$。这条结论对整条直线给出，不因用很多 $D$ 盖住它而改变。

<a id="unique"></a>

## 2　唯一性

对未定点 $x\in K$ 的任一表示
$$
                         x=t a+(1-t)b
$$
必有 $t>0$，$a\in A$ 不在任何 $H$ 上，$b\in B$。$B=\varnothing$ 时只用 $x=a$。若两个表示给出不同符号，把 $(t,ta,(1-t)b)$ 线性插值后除回 $t$，可使 $a$ 落在一道分界上。这时 $x$ 属于 (1) 的一个集合，矛盾。

对 $D\cap K$ 内不同两点也作同样插值，插值点沿其连线且仍在 $D\cap K$。符号不能改变。这证明 (2)。因此给定这样的凸块，可以在数学上选择唯一需继续处理的 $A_\nu$。若 $D\cap K$ 为空可整块放在外部。需要显式作选择时，这仅是有限组凸多胞体的可行性判别。

<a id="ends"></a>

## 3　首尾之外都已判定

取 $K$ 和给定直线的闭交段，空集或单点显然。给两端各取一种表示。对整段用这一对表示线性插值。除 $t=0$ 的点已在 $B$ 内以外，$a$ 沿一条线段单调移动，或恒定。具体地，若端点系数为 $t_0,t_1$，插值比例为 $z$，则 $a$ 是 $a_0,a_1$ 的凸组合，第二项系数为
$$
                         \frac{z t_1}{(1-z)t_0+zt_1}.
$$
只有一端 $t$ 为正时岸上位置恒定。

若这条岸上路径全在一道分界内，所考察的原交段已全被 (1) 判定。否则，除首尾两块之外，每段开符号区间两端均落在分界上。该区间内的每个 $a$ 是两个分界点的凸组合。将它放回原表示，$x$ 已属于 (1) 最后一类。路径穿过多道分界的同一点时，任选相应分界即可。在首尾开符号上再用唯一性便得定理。$\square$

<a id="extension"></a>

## 4　高一维的定量版本

对任意仿射平面 $L$（任意维数），若 $K\cap L$ 有 $v$ 个顶点，将 (1) 扩为至多 $1+\dim A$ 道分界截面与 $B$ 的共同凸包，则 $K\cap L$ 内未定点至多使用 $v$ 个格号。

对截面各顶点固定一种表示，取其中 $t>0$ 的岸上点的凸包 $U\subseteq A$。任意截面点均可用这些表示混合，若 $t>0$，则所给的 $a$ 在 $U$ 内。对一只开符号格，若其中没有任何一个所选岸上点，则 $U$ 与对应闭格相交的每个顶点都落在某道分界上。确实严格满足全部切割符号的顶点只能是 $U$ 自身的顶点。按 Carathéodory 定理，该格中任意可用 $a$ 都是至多 $1+\dim A$ 个分界点的凸组合。故其 $x$ 已判定。其余格由严格位于其中的所选点分别指认，个数至多 $v$。$\square$

对直线，两个端点就够了。对维数更高的截面，(1) 里的辅助凸包本身在截面上可能有许多顶点，不能只按原来 $v$ 个点估计下一次判别的费用。

<a id="english"></a>

## English proof

Test the convex hull of the fixed shore and any two separator sections of the varying shore, including tests with fewer sections. For a negative answer inside the join, all representations use exactly one open sign cell of the varying shore. Indeed interpolate in perspective coordinates. This argument also applies to different points in a negative convex block, so the block needs at most one recursive join.

On the entire line segment in the join interpolate representations of its two endpoints. The varying point moves monotonically along a segment. Apart from the first and last sign cells every portion of this segment has both endpoints on separators, so its points already give positive answers. Thus at most two recursive cells occur on the line. For higher-dimensional sections take representations of their vertices and use Carathéodory on their projected convex hull in the varying shore.
