# 535　只数两条交段和两堵墙围住的障碍

2026-12-18 · [English proof](#english) · [四边形](533_contracting_the_quadrilateral_faces_between_marked_seams.md#count) · [保留子曲面](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#main) · [两种次数](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#protect)

<a id="main"></a>

## 1　用闭四边形的边界作检验

沿用 534 的一般位置、两端、$N,L,E,g$。本篇在每张三角形 $T$ 内只画三边和全部真交段作 $B_T$。在两端均为保留点的红小段中，允许先放弃总计 $Z$ 条的保证。其余照 533 画成连线。只画标记段和这些连线，取该篇第 2 节结束时的凸四边形，称为候选面。

对每张 $T$ 和每一端任选平面上的实多项式 $p_T$，次数至多 $d$。称 $\{p_T\ne0\}$ 的一个连通分支为一室，任选其中若干室为活跃室。允许 $p_T$ 恒零，此时没有室。计以下两项，均按三角形、端分别相加。

* $b$ 为开内部遇到 $B_T$、且**边界**没有全部包含在一个活跃室中的候选面数。
* $a$ 为在活跃室内且严格在 $T$ 内的真交段原端点数。可只数落在某候选面开内部的端点。这里不计三重交产生的分点。

**定理 1。** 有
$$
              \boxed{\tau_0=O\big(N+E+Z+(g+a+b+nd^2)L\big).}      \tag{1}
$$
各室无须凸，选定的室也不必相互可达。即使许多连线经过零集，只要它们旁边没有被阻挡的候选面，就不会增加 $b$。证明不需要为多项式零集作折线逼近。

<a id="island"></a>

## 2　每个被挡住的候选面给出一对端点或一个极值

在一张图内，设候选面 $U$ 的开内部遇到 $B_T$。由 533 第 3 节，它包含一整个不通外框的分支。该分支有一条完整真交段。这是因为 $B_T$ 除外框外由闭真交段的并组成，遇到一条就包含其所有分点和两端。因此若闭四边形全部在一个活跃室内，就至少用掉 $a$ 的两个不同端点。各候选面开内部不交，这一类至多 $a/2$ 个。

其余未列入 $b$ 的被挡住面，边界都在一个活跃室中，但开内部遇到 $Z(p_T)$。否则闭四边形连通，整只都在同一个室内。证明在同一张图内这类面至多 $O(d^2)$ 个。

只需考虑非常数的非零限制。取其去重因子之积 $p$，取一般仿射坐标，使每个不可约因子都依赖 $y$，从而 $p,p_y$ 互素。每个这样的四边形内，零集与闭四边形的交非空紧致且不遇边界。取横坐标最小的零点。若此点 $p_y\ne0$，隐函数定理给出向左延续的零点，矛盾。故每只四边形给出一个不同的 $p=p_y=0$ 的点。

为明确次数，关于 $y$ 的结式非零，故公共零点只落在有限多条竖线上，每条线上的公共零点也有限，否则有公共直线因子。对这两个已固定的多项式再一般地线性换元，使有限个公共点的第一坐标互异。其结式由阶至多 $2d$、各项次数至多 $d$ 的行列式给出，次数至多 $2d^2$。这就够用。第二次换元时不重新求导。

因此被挡住的候选面总数至多
$$
                         a/2+b+O(nd^2).                           \tag{2}
$$
在 533 第 3、4 节中，$h$ 只用作此数的上界。用 (2) 替入，先放弃的 $Z$ 条各只付一次。再按 534 第 2 节取子曲面、计角和红小段，便得 (1)。$\square$

<a id="two"></a>

## 3　对两种次数的直接推论

对 521 第 1 节的任意保留表，粗多项式 $f$ 的次数至多 $d$，细名单为 $B_D$。有
$$
 \boxed{\tau_0=O\left(N+E+
       (nd^2+n^2/d+n^2(d+1)/D+M_{\rm sep})L\right).}             \tag{3}
$$

**证明。** 在 $T$ 上取 $p_T=f|_T$，凡所在三维开室遇 $T$ 的原边，就称这个平面室活跃。位于 $T$ 内的真交段原端点若属于 $a$，则另一张三角形也有原边遇该三维开室，故此对在粗名单 $B_d$，每对每端至多给四个端点。因此 $a=O(n^2/d)$。

拼合区间照 521 第 2 节选择，故 $g=O(n^2(d+1)/D+M_{\rm sep})$。每条区间都在一个活跃室中，因为包含保留点，且不碰零集。对每份 $e,T$ 截段表，能通左端的保留点分给左端，其余分给右端。两端分配不同的红小段不作连线，按相邻性合计 $Z=O(n^2)$。每条其余连线全在对应的活跃室内，故每个候选面边界都在一个活跃室，$b=0$。代入 (1) 即得 (3)。$\square$

式 (3) 将 534 式 (2) 中 $n(d+1)^3$ 的量级改为 $nd^2$，并省去连接尖端的步骤。取 $D=d^2$，$1\le d\le n^{1/3}$ 时，普通几何费用只剩 $O((n^2/d+M_{\rm sep})L)$，另加 $O(N+E)$。取 $d=\lceil n^{1/3}\rceil$ 时，括号内非三重交的项为 $O(n^{5/3})$。这些估计没有预设 $E$ 在随 $d$ 增大时仍然小。

<a id="english"></a>

## English proof

**The obstructions enclosed by two seams and two walls.** Use the hypotheses and notation $N,L,E,g$ of [534](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#english) with just the frame and all true intersection segments as $B_T$. Among red elementary edges with both ends retained, allow $Z$ exceptions in total. Draw the other edges as connectors. The convex quadrilaterals left at the end of the initial face count in [533](533_contracting_the_quadrilateral_faces_between_marked_seams.md#english) are the candidates. A candidate is blocked if its open interior meets $B_T$.

On each triangle and for each end choose a real polynomial $p_T$ of degree at most $d$ on its plane. Select arbitrary components of $\{p_T\ne0\}$ as active rooms. The zero polynomial has no rooms. Count $b$ blocked candidates whose boundary is not entirely contained in one active room. Count $a$ original endpoints of intersection segments inside $T$ in active rooms, omitting subdivision points at triples. We may restrict $a$ to endpoints in open candidates. All counts are summed over the two ends and the triangles. Then
$$
                 \tau_0=O\big(N+E+Z+(g+a+b+nd^2)L\big).          \tag{1}
$$

A blocked candidate contains a whole component of $B_T$ off the frame by the separation argument of 533. It contains at least one complete intersection segment, including its two original endpoints, since every segment meeting that component belongs to it in its entirety. Thus the blocked candidates contained with their closures in active rooms consume at least two endpoints apiece. Their interiors are disjoint.

Each remaining blocked candidate outside the count $b$ has its boundary in an active room and meets the zero set in its interior, by connectedness. On one plane there are at most $O(d^2)$ such disjoint interiors. Only a nonconstant nonzero restriction needs consideration. Pass to the square-free part $p$ and choose coordinates so that every irreducible factor depends on $y$. Then $p,p_y$ are coprime. The zero set meets the closed quadrilateral in a nonempty compact set disjoint from its boundary. At a leftmost point we have $p_y=0$ by the implicit function theorem. Different quadrilaterals yield different common zeros.

Indeed the nonzero resultant in $y$ confines the common zeros to finitely many vertical lines, each containing only finitely many common zeros since there is no common line factor. Apply a fresh generic linear change to the two fixed polynomials to separate these points in their first coordinates, without differentiating again. Their resultant is a determinant of order at most $2d$ with entries of degree at most $d$. Its degree is at most $2d^2$. The total blocked count is at most $a/2+b+O(nd^2)$. This substitutes for $h$ throughout the band construction of 533 and the subsurface argument of 534. The $Z$ exceptions each cost one lost guarantee. This proves (1).

**Two partitions.** In [521](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#english) use $p_T=f|_T$ for the coarse polynomial of degree at most $d$. Call a planar room active whenever the ambient open chamber meets an original edge of $T$. Each endpoint counted by $a$ is on an original edge of the other triangle, so the pair belongs to $B_d$. At most four endpoints per pair per end give $a=O(n^2/d)$. Use the seam intervals of 521, with $g=O(n^2(d+1)/D+M_{\rm sep})$, where $D$ is the degree parameter for the fine list. Each interval contains a retained point and avoids the zero set, so lies in an active room. On a trace assign every retained point able to reach its left endpoint to that endpoint and all others to the right. Omit the connectors that change assignments. There is at most one such transition per trace, giving $Z=O(n^2)$. All other connectors are in active rooms. Candidate boundaries are connected, so $b=0$. Hence
$$
 \tau_0=O\left(N+E+
       (nd^2+n^2/d+n^2(d+1)/D+M_{\rm sep})L\right).              \tag{3}
$$
For $D=d^2$ and $1\le d\le n^{1/3}$ the terms in parentheses are $O(n^2/d+M_{\rm sep})$. Taking $d=\lceil n^{1/3}\rceil$ gives $O(n^{5/3}+M_{\rm sep})$. This argument needs neither polygonal approximations nor a forest joining the slit tips. It gives no uniform bound for $E$ as $d$ grows. $\square$
