# 1170　同时抽顶点和支撑，裁剪单形的顶点数与面数都缩小

2026-12-24 UTC · [多对数直线穿越](1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md#main) · [双抽样](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) · [按面裁剪](1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md#sample) · [English proof](#english)

<a id="main"></a>

## 1　有界额外费用

设 $P$ 是简单紧满维 $d$ 维多胞体，顶点数为 $v$，面数为 $h$。以下 $d$ 固定，所有直线都计开穿越，划分不要求共形。置 $2\le t\le v$，$\lambda=\log(2+t)$。

**定理 1。** 可将 $P$ 划成至多 $C t^C$ 只开部不交的满维闭凸体。每只体 $R$ 都满足
$$
  v_R\le C(1+v/t),\quad h_R\le C(1+h/t),\quad
  \text{在同一点紧的面数}\le 2d+1 .                             \tag{1}
$$
任一直线只遇到至多 $C\lambda^C$ 只开体。进一步可划成单形，满足
$$
   \boxed{\displaystyle
      \text{总数}\le C v t^C,\qquad
      \text{直线穿越数}\le C\lambda^C(1+v/t).}                    \tag{2}
$$
所有常数仅依赖 $d$。这里不要求弦端点在指定的面上。

<a id="samples"></a>

## 2　两种样本

先取 $O_d(t\lambda)$ 个顶点组成 $U$，要求任何包含多于 $v/t$ 个顶点的**开半空间**都含 $U$ 中一点。按 1157 第 2 节的双抽样，以 $\min(1,c_d t\lambda/v)$ 为概率。对两批之并中 $z$ 个点，半空间符号表由 $d+1$ 个系数参数的线性排列给出，至多 $C_d(1+z)^{d+1}$ 种。故同一证明适用。加上任意 $d+1$ 个仿射独立顶点，写 $P_-=\operatorname{conv}U$。

再如 1162 第 2 节取 $O_d(t\lambda)$ 张支撑，保证被多于 $h/t$ 张原支撑穿过的开单形一定被入样支撑穿过。与一只严格包住 $P$ 的大单形 $W$ 一起给出外体 $P_+$。故
$$
                           P_-\subseteq P\subseteq P_+ .
$$
两个样本的用途不同。特别地，$P_-$ 可能有很多张面，但各面都由至少 $d$ 个仿射独立的所选顶点确定，故面数是 $t$ 的多项式。

用 1169 在 $W$ 内分别对 $P_\pm$ 作内外判别，取共同细分。开交块由两只单形给出，先以常数代价单形化。总数 $t^{O_d(1)}$，直线穿越数 $(\log(2+t))^{O_d(1)}$，因为开区间端点数相加。外体以外的略去，内体以内的单形直接保留。其余单形 $S$ 的开部在外体内、在内体外。保留满维的 $R=S\cap P$。

<a id="cap"></a>

## 3　用同一个开半空间付清全部新顶点

其余单形 $S$ 的开部与 $P_-$ 不交。由凸分离，可取仿射函数 $f$ 使 $f\le0$ 于 $P_-$ 而 $f>0$ 于 $S^\circ$。不可直接把闭半空间 $f\ge0$ 的顶点数套入开半空间抽样。

先把 $S$ 朝其内点略微缩小至 $S'$。对任一 $R'=S'\cap P$ 的顶点 $x$，取 $P$ 的含它的最小面 $F$，允许 $F=P$。因为 $f(x)>0$，$F$ 至少有一个顶点位于 $f>0$。这个开半空间没有样本点，故这样的顶点合起来至多 $v/t$ 个。每个原顶点只在至多 $2^d$ 个面上，包括全体。固定 $F$ 后，$x$ 必为 $F\cap S'$ 的一个顶点且在 $F$ 的相对内部，故可由 $S'$ 的至多 $d$ 张支撑在 $\operatorname{aff}F$ 中确定。每只 $F$ 只产生常数个。由此 $v_{R'}\le C_d v/t$。

若 $R$ 满维，则 $S^\circ\cap P^\circ\ne\varnothing$，向其一点插值可知 $R'$ 趋于 $R$。对 $R$ 每个顶点取唯一暴露它的泛函，其在 $R'$ 上的任一最优顶点趋于原顶点。对不同原顶点取不交小邻域，就得到相同的顶点数上界。这一步也可直接使用 $S$ 朝 $S^\circ\cap P^\circ$ 中一点的缩小。

除 $S$ 自身的墙外，只有穿过 $S^\circ$ 的原支撑才可能提供另一张面。该开单形完全在 $P_+$ 内，故至多另有 $h/t$ 张面。紧面数由 $P$ 的简单性及 $S$ 的 $d+1$ 张面给出。这证明 (1)。

<a id="consequence"></a>

## 4　先单独看直线

每个 $R$ 的顶点至多紧 $2d+1$ 张面，故完整面旗标数为 $O_d(v_R)$。用各面相对内点按旗标切单形，得到 (2)。没有新增直线到访原先未命中的开体。$\square$

例如对任意 $\eta>0$，只要取 $t=v^a$，$a>0$ 足够小，调整小规模常数，即得
$$
     \text{总数 } O_{d,\eta}(v^{1+\eta}),\qquad
     \text{直线穿越数 } O_{d,\eta}(v^{1-a/2}).
$$
这给出以顶点数计的严格次线性界。若 $v$ 至多是 $h$ 的常数倍就也给出按面数的严格次线性界。一般高维中，不能直接把 $v^{1-a/2}$ 改为 $h^{1-a/2}$。本结论只算一轮，若递归使用 (1)，须控制新增紧面的累积或每次先作一般位置处理，还须另算规模。

<a id="english"></a>

## English proof

Sample vertices to hit every open halfspace containing more than $v/t$ vertices, and supporting planes to hit every open simplex crossed by more than $h/t$ of them. Apply Note 1169 to the inner hull and the outer relaxation. Their common decision subdivision has polynomial size in $t$ and polylogarithmic line cost. An exterior simplex of the inner hull is separated from it by an open halfspace containing its interior.

Shrink the simplex slightly. Every vertex of its clip lies in the relative interior of an original face having a vertex in the open cap. At most $v/t$ original vertices lie there. Simplicity bounds the number of faces per vertex, and the simplex gives constantly many new vertices per face. Pass to the limit using exposing functionals. The outer sample gives the facet bound simultaneously. Bounded incidence now yields a linear number of flags per clip, proving (2).
