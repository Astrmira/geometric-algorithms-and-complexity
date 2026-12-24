# 1176　两张三维底的判别规模和四维平行切片的穿越次数

2026-12-24 UTC · [三维内外层次](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md#main) · [逐层插值](1171_interpolation_of_parallel_sections_counts_only_the_original_vertices_on_each_test_flat.md#tree) · [只留邻接点](1172_only_edges_incident_to_interior_vertices_are_needed_for_the_gain_between_parallel_sections.md#main) · [共同细分的规模](1175_overlay_size_from_line_stabbing_by_paying_for_one_face_per_two_dimensions.md#main) · [English proof](#english)

<a id="shores"></a>

## 1　两张底

给四维空间中两只维数至多三的紧凸多胞体 $A,B$，顶点数分别不超过 $a,b$。设 $a\ge b\ge2$，记 $\ell_x=\log(2+x)$。在固定大单形内，对 $J(A,B)=\operatorname{conv}(A\cup B)$ 有一份内外判别，允许增加单形顶点，满足

$$
\begin{array}{c|c}
  \text{数量} & \text{上界}\\ \hline
  \text{单形总数} & C a b^2\ell_b^2\\
  \text{任一直线的开穿越数} & C\ell_a\ell_b\\
  \text{任意二维平面的开穿越数} & C a b\ell_b
\end{array}                                                        \tag{1}
$$

**证明。** 在 1161 中先变化较大的一岸 $A$，总共 $O(a)$ 个角。每只角只用常数个有界复杂度底与 $B$ 的共同凸包判别。每份判别在四维空间使用 $O(b)$ 只单形，直线开穿越数 $O(\ell_b)$。由 1175 的四维界，每角的交块单形化后至多 $O(b^2\ell_b^2)$ 只。在一个固定平面上，同一组判别限制到平面可用 1175 的二维界，交块至多 $O(b\ell_b)$ 只。每只四维交块的最终单形化只付常数。首尾两块分别以同样的估计计入。各角取真正的层差，故不再互相细分。直线仍只用每层至多两个角的原估计。

低维底可在包含它的三维仿射空间作薄化逼近。具体地，取该底与趋于零的三维四面体的 Minkowski 和，得到三维满维体，顶点数至多为原数四倍。若共同凸包满维，取单形极限，并保留内外标号，内部标号的开单形在极限中仍在凸包中，外部标号的开单形也不能碰到其内部。满维开单形若碰凸包边界也必碰其内部。若共同凸包低维，切一次包含它的超平面就能直接判别。$\square$

<a id="slabs"></a>

## 2　四维单体上的一组同时界

设 $P$ 是简单四维多胞体，顶点数为 $v$，面数为 $h$。同一份内部单形划分可令
$$
  \begin{aligned}
       \text{单形总数}&\le C v h^{36/7}\ell_h^6,\\
       \text{直线开穿越数}&\le C\ell_h^3,\\
       \text{二维平面 }\Pi\text{ 的开穿越数}
           &\le C \min\{h^{18/7} e,\ h^{12/7}v\}\ell_h^4,
             \qquad e=v(P\cap\Pi).
  \end{aligned}                                                    \tag{2}
$$
这是给出具体规模的直线界。其单形总数远超过四维手册证明用的 1164。

**证明。** 取 1171 的中位高度树。在任一内结点，令 $m$ 为开带内的顶点数。先给出两种选择。

**完整截面。** 按三层的顺序把 $P_a,P_c,P_b$ 记为 $U,V,W$。每只满三维截面至多由 $h$ 道不等式给出，按三维 Euler 公式至多 $2h$ 个顶点。高度极值处各只有一点。按 1171，在左半带只须作 $J(U,V)$ 与 $J(U,W)$ 两份判别，取前者减后者。右半带对称。每份判别的规模为 $O(h^3\ell_h^2)$。按 (1) 和 1175，在全空间内及限制于平面后分别叠加，两半合计的总数、直线与平面费用分别至多
$$
                      C h^6\ell_h^6,\quad
                      C\ell_h^2,\quad C h^2\ell_h^3.              \tag{3}
$$
这里在平面上先用 (1) 的最后一行再按 1175，开区间数仍只付 $O(\ell_h^2)$。加一道水平分界和对交块单形化只付常数。

**只取邻接点。** 取 1172 的三张表，以 $U,V,W$ 记各自的凸包，每只的顶点数 $O(m)$。此时中间一层必须补足两端插值。令
$$
           V_*=\operatorname{conv}\big(V\cup(J(U,W)\cap\{z=c\})\big).
$$
新加的截面来自两张表中一对点之间的高度 $c$ 插值的凸包。这是因为在固定中间高度，两岸的系数固定，各自作凸组合即可。故 $V_*$ 至多有 $O(m^2)$ 个顶点。三岸总凸包没有改变，而 $V_*$ 是它在中间高度的完整截面，因而在左半带仍只须比较 $J(U,V_*)$ 和 $J(U,W)$，右半带对称。用 1172 式 (1) 可知这与原差集完全一致。

第一份判别在 (1) 可用 $a=O(m^2+1),b=O(m+1)$，第二份用 $a,b=O(m+1)$。所以两份判别的规模分别为 $O(m^4\ell_h^2),O(m^3\ell_h^2)$。这里 $1\le m\le v\le\binom h4$，对数均为 $O(\ell_h)$。同样应用 1175，在四维用两个规模的乘积，在平面上用两份平面开穿越数的较大者再乘直线界。于是两半合计的总数、直线与平面费用分别至多
$$
                       C m^7\ell_h^6,\quad
                       C\ell_h^2,\quad C m^3\ell_h^3.             \tag{4}
$$

取 $m\le h^{6/7}$ 时用 (4)，否则用 (3)。对总数，按深度 $j$ 用 $\sum m\le v$ 及 $m\le v/2^j$。对 $m>h^{6/7}$ 的结点，按中位分割，大于给定阈值 $T$ 的结点总共只有 $O(v/T)$ 个：深度至多 $\log_2(v/T)$，该深度前的整棵二叉树也只有这个规模。对 $m\le T$ 的结点，从首次满足 $m\le T$ 的各子树根开始，按 1171 第 3 节在各子树求七次幂之和，至多 $O(v T^6)$。取 $T=h^{6/7}$，规模为 $O(v h^{36/7}\ell_h^6)$。

直线每层至多用两个结点。平面每层至多用 $e$ 个结点，另有 $\sum m\le v$。由于被选用的平面系数在小结点上至多 $T^3$ 且至多 $mT^2$，大结点上至多 $h^2$ 且至多 $mh^2/T$，对数以外的每层费用至多
$$
                 C\min\{h^{18/7}e,\ h^{12/7}v\}.
$$
对根至叶的 $O(\ell_h)$ 层求和即得相应估计。$\square$

<a id="english"></a>

## English proof

For a two-shore decision use the larger shore as the outer hierarchy. There are linearly many caps. Each cap requires constantly many decisions of linear size in the smaller shore and logarithmic line cost. Apply Note 1175 in dimensions four and two and sum over caps. The line cost adds over at most two caps per level.

For a simple four-polytope use Note 1171. In each half of a slab the gain is the difference of two two-shore joins. With full sections the cost is (3). With the local point lists from Note 1172, complete the middle section by the interpolation of the two end lists. This requires at most quadratically many points and gives (4). The median split allows summation at the threshold $h^{6/7}$. On each plane only slabs containing an original section vertex can contribute at that depth.
