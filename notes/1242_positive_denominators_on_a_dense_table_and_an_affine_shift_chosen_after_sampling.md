# 1242　稠密表上的正分母与事后选择的平移

2026-12-24 UTC · 手册第 2 问 · [稠密截点表](277_slicing_spatial_weak_nets_by_a_plane.md#product) · [共同投影中心](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) · [English proof](#english)

<a id="main"></a>

## 1　把三维投影写成商

给定两份非空标号表 $A,B$。每项 $a$ 带 $(s_a,u_a)\in\mathbb R\times\mathbb R^2$，每项 $b$ 带 $(t_b,v_b)$。在 $s_a+t_b>0$ 时取
$$
                    q(a,b)=\frac{u_a+v_b}{s_a+t_b}.
$$
给定 $0<\delta\le1$。设至少 $\delta|A||B|$ 对分母为正且 $q(a,b)$ 在同一平面凸集 $D$ 内。称它们为好对。

**引理。** 有只依赖 $\delta$ 的 $c>0$，使下述结论成立。设所有标量坐标的绝对值至多 $U\ge1$，$0<h\le1$。在每一侧，任意长度 $2h$ 的闭区间都含至多该侧 $c$ 比例的标量坐标。必要时交换两侧后，存在一个有界复杂度半代数集 $W\subseteq\mathbb R^3$ 和 $B'\subseteq B$，满足
$$
            |A\cap W|\ge c|A|,\qquad |B'|\ge c|B|.
$$
对每个 $(s,u)\in W$，有一个中心 $z\in\mathbb R^2$，使对每个 $b\in B'$ 都有
$$
 \begin{split}
      &s+t_b>0,\qquad q=(u+v_b)/(s+t_b),\\
      &q\pm \frac{h}{3U}(q-z)\in D.                                \tag{1}
 \end{split}
$$
复杂度界与 $\delta$ 以外的参数无关。

<a id="shift"></a>

## 2　一张表只需一次平移

记 $d_b$ 为列 $b$ 的好对数。对每个 $b$，至少 $d_b^2/2$ 个有序对 $(a_0,a)$ 同时好且 $s_{a_0}\le s_a$。由平方和及平均，固定一个 $a_0$ 后，至少 $\delta^2|A||B|/2$ 对 $(a,b)$ 留下。取略小于 $s_{a_0}$ 的 $w$，使这些对全部满足 $s_a>w>-t_b$。这里只用有限多个严格下界。

两侧各保留满足相应严格条件的所有标号，记 $\delta_0=\delta^2/2$。两表分别至少保留原数的 $\delta_0$，好对相对密度至少 $\delta_0$。变换为
$$
  \left(-\frac1{s_a-w},\frac{u_a}{s_a-w}\right),\qquad
  \left(\frac1{t_b+w},\frac{v_b}{t_b+w}\right).
$$
截平面 $x=0$ 上的线段交点恰为 $q(a,b)$。用 [277 第 3 节](277_slicing_spatial_weak_nets_by_a_plane.md#product)，交换两侧后若有必要，得到含至少原 $A$ 的 $c_0=c_{\delta_0}\delta_0$ 比例的闭单形和至少原 $B$ 的 $c_0$ 比例的列 $B'$，单形中所有点从这些列投影都在 $D$ 内。交换时取相反的平移常数。变换及其逆在各自的开半空间内把线段映为线段，故单形的原像仍是至多四个顶点的闭单形 $T$，并且 $s>w$。

## 3　沿着弦同时移动

取 $c\le c_0/10$。从 $T$ 中去掉 $s$ 距某个顶点标量坐标小于 $h$ 的部分，并限制 $|s|\le U$。剩下的 $W$ 至少保留 $c_0-4c\ge c$ 比例，复杂度有界。按 [1240 引理 1](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) 的重心分组，对每个 $(s,u)\in W$，存在同一 $z$ 使 $(s+\lambda,u+\lambda z)\in T$ 对 $|\lambda|\le h$ 成立。其在列 $b$ 的像 $q_\lambda$ 满足
$$
       q_\lambda-z=\frac{s+t_b}{s+t_b+\lambda}(q-z).
$$
分母一直为正。两个端点给出的较小相对余量为 $h/(s+t_b+h)\ge h/(3U)$。由凸性得 (1)。$\square$

**选网时不需要猜 $w$。** 平移只出现在证明有一个合格的 $W$ 时。命中 $W$ 后，实际平面表中的点是原来的商。预做所有有定义的商即可，连分母的符号都无需事先知道。

<a id="english"></a>

## English proof

Suppose a $\delta$ fraction of a product $A\times B$ satisfies $s_a+t_b>0$ and $(u_a+v_b)/(s_a+t_b)\in D$ for a planar convex set $D$. The two scalar coordinates have absolute value at most $U\ge1$. There is a constant $c=c(\delta)>0$ with the following property. If each interval of length $2h$, $0<h\le1$, contains at most a $c$ fraction of either scalar list, one can exchange the lists if necessary and find a bounded-complexity semialgebraic $W$ containing a $c$ fraction of $A$ and a subset $B'$ of at least a $c$ fraction of $B$ satisfying (1) for every $(s,u)\in W$. The center may depend on $(s,u)$ but works for every $b\in B'$.

If column $b$ has $d_b$ good entries, at least $d_b^2/2$ ordered pairs of good entries have $s_{a_0}\le s_a$. Summing and averaging over $a_0$ fixes one $a_0$ retaining at least $\delta_0|A||B|$ pairs $(a,b)$, $\delta_0=\delta^2/2$. Choose $w$ just below $s_{a_0}$ so that $s_a>w>-t_b$ for all retained pairs. Restrict to these two strict halfspaces. Both lists retain at least a $\delta_0$ fraction and good density is at least $\delta_0$. The two transformations in Section 2 turn the quotient into the ordinary crossing of a plane by a segment. By [277, Section 3](277_slicing_spatial_weak_nets_by_a_plane.md#product) and possible exchange there is a simplex of anchors and a sublist $B'$ of columns each retaining at least a $c_0=c_{\delta_0}\delta_0$ fraction of the original labels. Under exchange negate $w$. The inverse transformation preserves segments on the halfspace, so the inverse image $T$ is still a closed simplex with at most four vertices.

Take $c\le c_0/10$ and retain only points of $T$ with $|s|\le U$ and with $s$ at distance at least $h$ from every vertex coordinate. This set $W$ retains at least a $c$ fraction. Splitting a barycentric representation below and above $s$ gives a chord $(s+\lambda,u+\lambda z)$ for $|\lambda|\le h$. Its image satisfies $q_\lambda-z=(s+t_b)(q-z)/(s+t_b+\lambda)$ with positive denominator throughout. The smaller relative allowance is at least $h/(3U)$, proving (1). The shift $w$ does not enter the quotient used for the net. $\square$
