# 1164　四维大室的附加填充费，只有全部顶点在旧面上时才需递推

2026-12-24 UTC · [顶点计价](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#cost) · [指定弦](1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md#sample) · [平面穿越](1163_counting_early_cut_edges_in_three_dimensions_gives_a_power_saving_for_plane_stabbing_in_four.md#combine) · [三维区域定理](https://doi.org/10.1137/0222031) · [English proof](#english)

<a id="main"></a>

## 1　按室分成三类

使用 1156、1157 的记号，令 $d=4$，$p=sq$，$r=np$，$\ell=\log s$，$b=s^\beta$。第一轮合并后每只 $Q$ 用严格内框，面为旧面。第二轮抽样切入的支撑面为新面，得到简单四维室 $C$。令 $v_C,f_C$ 分别为室的顶点数和面数，$g_C$ 为其中旧面数。由 1156、1157，
$$
        g_C\le C_1 b^7,\qquad
        f_C\le h=C_1s\ell b^7,\qquad
        \mathbb E|\mathcal Q|\le C_1 b^4 F.                     \tag{1}
$$
增大 $C_1$ 后 $h$ 也控制一只内框的全部新旧支撑数。

**定理 1。** 存在绝对常数 $\beta>0,\xi>0$，对充分大的固定 $s$，能在以上各室内同时选择单形划分，总数 $F'$ 满足
$$
       \boxed{\displaystyle
       \mathbb E F'\le o(s^3) F+
                 B_s\big(r^3+mp^4+\bar X_1+\bar X_2\big).}       \tag{2}
$$
$\bar X_j$ 为 1159 第 2 节在旧单形上定义的完整仿射截面量。每只室的划分中有
$$
 \begin{array}{ll}
    \text{旧面间任一直弦进入的开单形数} &\le C_2 s^{1-\xi},\\
    \text{任意平面进入的开单形数} &\le C_2 s^{2-\xi}.             \tag{3}
 \end{array}
$$
每室单形总数只依赖于 $s$。$o(s^3)$ 是 $s$ 趋大时的一致系数，$B_s$ 可很大。

以下区分三类室。小室用 $v_C\le s^{1/2}$ 定义。大室若有一个顶点只用新支撑，称为第一类大室。其余为第二类大室。所有室都要满足 (3)，但只有第二类大室的额外费用须与旧 $F$ 比较。

<a id="fill"></a>

## 2　先保证所有穿越数

小室用普通取锥，至多 $C v_C$ 只单形。四维室简单，各三维面顶点总数为 $4v_C$。故小室满足 (3)。

对大室令 $t=s^\alpha$，使用 1162、1163 的同一份划分。简单性给出 $v_C\le\binom{f_C}4$，故对 $\alpha<1/8$ 有 $t\le f_C$。即使没有两张旧面，也可用内点取锥，直弦条件为空。用一个绝对常数 $K$ 同时放大 1162、1163 的多项式次数和固定次数。每只大室的单形数至多 $C v_C(b^7 t)^K$，直弦和平面的穿越数分别至多
$$
        C b^{7K}\ell^3(1+h/t),\qquad
                  C(b^7 t)^K (1+h)^{2-\delta_0}.                \tag{4}
$$
若采用无旧面时的普通取锥，只需第二界。先取 $0<\alpha<1/8$ 使 $K\alpha<\min(\delta_0/4,1/8)$，再取 $\beta$ 足够小，使
$$
  (7K+7)\beta<\alpha/2,\quad
  (7K+14)\beta<\delta_0/4,\quad
  (7K+39)\beta<1/8,\quad 64\beta<1/2 .
$$
这些要求只涉及绝对常数。由 (1)、(4) 得 (3)，取足够小的 $\xi>0$ 即可。

<a id="easy"></a>

## 3　小室和第一类大室

小室总数费用直接按 1157 式 (1) 计。由
$$
                  (s\ell)^2 b^{64}+(s\ell)^3/b=o(s^3)
$$
可知其旧格项满足 (2)。

每个第一类大室选一个只用新支撑的顶点。一般位置下每个顶点至多用于十六只室。若四张面均来自进入该 $Q$ 且其边界面不进 $Q^\circ$ 的完整标号，则该顶点是真实四重公共点，只属于一个开 $Q$。否则有部分标号。1157 第 3 节对 $a=d$ 的计数直接给出，这些室的总数期望至多
$$
                       B_s\big(mp^4+\bar X_1+\bar X_2+r^3\big).
$$
每只室全部填充的费用有只依赖 $s$ 的上界。可合并为新的 $B_s$。此处没有使用含旧面顶点的总数乘上一个大因子。

<a id="zone"></a>

## 4　第二类大室，先在每张旧面内算平方和

以下是三维排列的一个直接估计。$H$ 张一般位置平面分割一只紧凸三维框，包括框面支撑在内一共至多 $H$ 张。所有三维室 $D$ 满足
$$
                       \sum_D v_D^2=O(H^3).                     \tag{5}
$$
确实 $v_D\le2 f_D$，故只需计 $\sum_D f_D v_D$。固定一张支撑，暂时略去它。原来在两侧与它有整面接触的室，来自它穿过的排列室。三维超平面区域定理使这些室的总面复杂度为 $O(H^2)$。切回这张面产生的新顶点也只来自被穿过的棱，因而在该支撑上的相邻室顶点数之和仍为 $O(H^2)$。在全部支撑上相加即得 (5)。包括框面时可直接在完整排列中计，再只保留框内的室。

固定一只 $Q$ 的内框及所抽标号。若 $C$ 属第二类大室，每个顶点都在至少一张旧面上，故
$$
       v_C\le\sum_{B\ {\rm 旧}} v_{C\cap B},
$$
只求有三维接触的旧框面。若一张旧面支撑在顶点紧，一般位置保证它是该室的整面支撑。指定旧面 $B$ 上的三维室只能对应一只位于框内的四维室。至多 $C b^7$ 张旧面，逐面用 (5) 和 Cauchy 不等式，得
$$
               \sum_{C\ {\rm 第二类}} v_C^2\le C b^{14} h^3 .   \tag{6}
$$

由于 $v_C>s^{1/2}$，有 $v_C\le s^{-1/2}v_C^2$。将第二节的规模上界乘回，使用 (1) 对 $Q$ 求和，得到这部分单形总数期望至多
$$
    C (b^7 t)^K s^{-1/2} b^{14} h^3 b^4 F
        \le C\ell^3 s^{3-1/2+K\alpha+(7K+39)\beta} F
        =o(s^3) F .
$$
至此 (2)、(3) 同时成立。$\square$

<a id="english"></a>

## English proof

Use the inexpensive coning for chambers with at most $s^{1/2}$ vertices. In all larger chambers use the sampled outer construction of Notes 1162 and 1163 with $t=s^\alpha$. First choose $\alpha$ small and then $\beta$ smaller to obtain both crossing savings in (4). If one vertex uses only new constraints, charge the whole chamber to a genuine quadruple or to a physical rim as in Note 1157. This pays for its size. The crossing requirements still apply there.

Every remaining large chamber has all its vertices on old facets. The sum of squared cell complexities on one such three-dimensional facet is $O(h^3)$ by applying the hyperplane zone theorem to each supporting plane in turn. Cauchy gives (6). Because these chambers have more than $s^{1/2}$ vertices, the resulting power saving pays for the entire additional polynomial cost. This proves (2) and (3) together.
