# 1183　裁剪后的顶点，只按高维旧面和少数新约束计数

2026-12-24 UTC · [抽取原顶点](1170_sampling_both_vertices_and_supports_limits_the_cost_of_each_clipped_simplex.md#cap) · [大室的总量](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　顶点处选择同向棱

设 $P\subset\mathbb R^d$ 为有界满维简单多胞体，有 $h$ 张面和 $v$ 个顶点。下文的面数只计余维一的面。记 $c_j(P)$ 为余维 $j$ 的非空面数，$c_0(P)=1$。令 $a=\lfloor d/2\rfloor$。则
$$
              v\le 2c_a(P),\qquad c_j(P)\le {d\choose j}v .
                                                                    \tag{1}
$$
确实，以在所有顶点处取值互异的线性函数定向。每个顶点至少有 $d-a$ 条升棱或至少有 $d-a$ 条降棱。简单性使选出的 $d-a$ 条同向棱张成一张余维 $a$ 面的切锥，该点是这一面上线性函数的唯一极小点或唯一极大点。一面至多用两次。第二式按顶点处紧约束的子集计。

<a id="clip"></a>

## 2　把一只凸体裁到某一小侧

加上至多 $T$ 个半空间，将 $P$ 裁出一只满维简单多胞体 $D$，假定每个顶点恰有 $d$ 个定义不等式取等号。令 $f$ 是一个在 $D^\circ$ 上严格为正、在 $D$ 上非负的仿射函数，且它的零超平面避开 $P$ 的原顶点。记 $m_f$ 是严格正侧的原顶点数。允许用常数 $f=1$ 和 $m_f=v$。

**引理 1。** 新体的顶点数满足
$$
  \boxed{v(D)\le 2{d\choose a}m_f+
                    2\sum_{i=1}^a {T\choose i} c_{a-i}(P).}      \tag{2}
$$
在五维中，具体为
$$
                   v(D)\le 20m_f+2Th+T(T-1).                    \tag{3}
$$

**证明。** 用 (1) 在 $D$ 中选余维 $a$ 面。若只用原约束，它来自 $P$ 的同余维面，且原面上一点的 $f$ 值非负。由于原顶点没有零值，原面必有严格正值顶点。原顶点每个至多关联 $\binom da$ 张这种面，且原面裁后至多留下一张。若用 $i$ 道新增约束，其余的原约束确定 $P$ 的余维 $a-i$ 面。每份选择的交是凸的，至多确定一张所计的面。乘以二即得。$\square$

特别地，五维中每一个顶点的费用只需在**两张**紧面上找到位置。无须先枚举四张原面与一张新面的交。这会同时用于一块的最大规模和全部块的总规模。

<a id="english"></a>

## English proof

Orient the edges by a generic linear functional. At every vertex of a simple $d$-polytope at least $d-\lfloor d/2\rfloor$ incident edges have a common orientation. Choose this many. They span the tangent cone of a face of codimension $\lfloor d/2\rfloor$ on which the vertex is a unique extremum. Each face pays at most twice.

Apply this to the clip. An all-old paying face comes from an old face meeting the nonnegative side of $f$. That face contains a positive old vertex because no old vertex has value zero. If $i$ new inequalities are used, choose those inequalities and the old face of codimension $a-i$. Each choice determines at most one face. This gives (2), in particular (3) in dimension five.
