# 467　有任意多个三重交时，凸窗口也能按实际拼合计费

2026-12-18 · [English proof](#english) · [无三重交的情形](464_opening_slits_by_different_convex_windows_on_each_triangle.md#main) · [少数面](466_selected_faces_in_a_window_by_actual_crossings.md#main) · [永久切口](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main)

<a id="main"></a>

## 1　只在有保留横穿的小段上拼合

取 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的三维一般位置分割。令 $N=1+n^2+m$，$X$ 为原普通横穿总数，$L=\log_2(4+X/N)$，$W=1+\log^*(2+L)$。允许 $m$ 任意。沿用 464 的两端独立凸窗口、保留横穿、遗漏数 $E$ 及每张 $e,T$ 表的换窗总数 $Z$。窗口边除沿原边的部分外取一般位置，尤其避开三重交。两端各做一次，参数相加。

一条真交段与两开窗口相交后，先在**每个三重交**处断开。只在含有保留横穿的开小段上，按 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 所指定的两岸留下拼合。如此得到 $g$ 条接缝。每只窗口内沿全部真交段切开，只取参加这些拼合的平面开面，闭包按扇区分开。以所取的面为顶点、接缝为边得到多重图 $G$。记

* $d$ 为用到的窗口边数之和。逐窗按 466 数 $t$，即所取面用到的交段在窗口开内部的原端点总数；
* $h$ 为拼合前各片第一同调秩之和。$b(G)=|E(G)|-|V(G)|+c(G)$，$v$ 为拼合得到的曲面内部的三重交副本数，每个完整的内点链环只计一次。

**定理 1。** 令 $a=d+g+t$。三维自由零冲突分割满足
$$
 \begin{aligned}
 \tau_0
   &=O\left(N+E+Z+(a+\sqrt{a m})W+(h+b(G)-v)L\right),\\
 \tau_0
   &=O\left(N+E+Z+(d+g+t)L\right).                             \tag{1}
 \end{aligned}
$$
第一行的秩项非负。可以把根号中的 $m$ 换成各窗口中 466 的 $j$ 之和。无论多少三重交，没有一笔按全体 $mL$ 收取的费用。若三重交把**真正用到的**接缝分成许多小段，$g$ 仍可能很大。

<a id="rank"></a>

## 2　拼合前后各数一次

每一平面片是带边界的平面域，按扇区切开后，孔只可能来自与窗口边界不相接的段图分支。具体地，先把窗口外框也加入图。对平面嵌入图的各分支取互不相交的细邻域，在球面上每个补分支均为去掉若干开盘的球面。按包含关系从外框出发，每多一个不连外框的图分支，给它外侧的补分支多一个边界圈，且只有这一次。沿窄带和顶点扇区收回去得到原面的边界游走。对选中面，每个额外边界圈围住的对应图分支至少有一条段沿这一圈走。该段两端都在窗口内部，故
$$
                              2h\le t .                          \tag{2}
$$

令所得曲面为 $Q$。先看开内部，去掉拼出完整内圈的三重交。它由原片的开内部和接缝的开带组成，可以令开带靠近端点时宽度趋零，彼此不交。每条带和两片各沿可缩条带相接。它们对第一同调的贡献就是图的回路秩。只拼出链环的一部分时，按连通扇区记作边界，在普通原交段端点也没有完整内圈。由 337 的局部模型，只有三重交可能给出遗漏的内点。将每个被去掉的内点补回使第一同调秩减一。确实每个分支都有边界，否则一般平面线性函数不能达到最大，挖去一只小圆盘使欧拉示性数减一且不改变分支数。因此
$$
                       \beta_1(Q)=h+b(G)-v .                    \tag{3}
$$
这个减项也可直接看成在所有扇区都接回时填入三角形回路。

<a id="budget"></a>

## 3　未被选中的交段仍然要画

总共至多 $2g$ 张平面片。在各个有用窗口上应用 466。不同窗口开内部不重叠，每个三重交每端至多在三只窗口内计为段的横穿。将各窗的根号项用柯西不等式相加，得所取各片边数之和为 $O(a+\sqrt{a m})$。再加入接缝两端的必要分点，仍在这个界内。各片沿直线图补三角形，保留边界分点，按接缝接回，便有 [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) 的 $H,P=O(a+\sqrt{a m})$。

所有保留横穿都是 $Q$ 的内点，故 $V=O(N+E)$。一条原红小段的任一端是特殊点或遗漏横穿时，仍只付 $O(N+E)$。若两端都是保留横穿，按 [464 第 4 节](464_opening_slits_by_different_convex_windows_on_each_triangle.md#red) 检查经过的那一张 $e,T$ 表。同一窗口时，开段内没有真交段，因而全段在所取片及两端拼合的内部。异窗交给 $Z$。这证明 $J=O(N+E+Z)$。三重交已属特殊顶点，不会出现在开红小段中。把这些估计和 (3) 代入 463 得第一行。又
$$
        W\sqrt{a m}\le (m+aW^2)/2,\qquad W^2=O(L),\qquad
                          h+b(G)\le t/2+g ,
$$
故得第二行。$\square$

<a id="truncation"></a>

## 4　每一小段的计数可以截断

预选所有在两端所要求的开窗口中的普通横穿，遗漏 $E_0$ 个，换窗数 $Z_0$。令 $x_J$ 为每一可能接缝小段上的预选横穿数。$d_0,t_0$ 按预选时取值。则
$$
       \boxed{\tau_0=O\left(N+E_0+Z_0+(d_0+t_0)L+
                                   \sum_J\min\{x_J,L\}\right).}   \tag{4}
$$
保留 $x_J>L$ 的小段上的全部预选点。其余按遗漏计。删掉表中若干项不能增加相邻换名次数，参加拼合的平面片也只会减少。代入 (1) 即得。仍须按小段截断，同一真交段上相隔许多三重交的两批横穿不能直接合成一项。

<a id="english"></a>

## English proof

Use the actual three-dimensional construction in general position with arbitrary $m$. Write $N=1+n^2+m$, $X$ for the ordinary crossing count, $L=\log_2(4+X/N)$ and $W=1+\log^*(2+L)$. Use separate convex windows and selections on the two endpoint surfaces as in [464](464_opening_slits_by_different_convex_windows_on_each_triangle.md#english), summing counts. Avoid triple points on window boundaries. Write $E$ for omitted crossings and $Z$ for changes of window name along the selected lists on each $P_e\cap T$.

Split the intersection of each true fold and a pair of open windows at every triple point. Glue the prescribed banks only along open pieces containing a selected crossing. Count the seams by $g$. Cut inside each window along all true segments. Keep only planar faces incident to seams. They form the vertices of the gluing multigraph $G$ with seams as edges. Write $d$ for the total number of sides of used windows, $t$ for the sum of the interior endpoint counts in [466](466_selected_faces_in_a_window_by_actual_crossings.md#english), $h$ for the sum of first Betti numbers of the planar pieces before gluing, and $v$ for the number of triple-point copies restored as interior points with complete links. Put $a=d+g+t$ and $b(G)=|E(G)|-|V(G)|+c(G)$.

Every extra boundary circle of a selected planar piece comes from a distinct segment graph component missing the window boundary. To see this, include the frame and take thin connected regular neighborhoods of graph components on the sphere. The incidence graph of neighborhoods and complementary components across boundary circles is a tree, as each circle separates the sphere. Root it at the frame. A complementary region with $l$ boundary circles has $l-1$ child neighborhoods. Each such child has a segment used by that face and both original ends of that segment in the open window. Thus $2h\le t$.

In the open interior of the retained surface $Q$, puncture the complete triple-point links. The result consists of open planar pieces joined by disjoint thin bands along open seams with widths tapering to zero at their ends. Each band attaches along two contractible strips. Partial links are boundary sectors, and by [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) no other seam ends can have complete interior links. This gives rank $h+b(G)$ before filling the punctures. Every component has boundary by taking a generic projected linear maximum. Filling each puncture reduces the rank by one, so $\beta_1(Q)=h+b(G)-v$.

There are at most $2g$ selected pieces. Apply 466 in each used window. A triple point contributes at most three crossings per surface because window interiors on each sheet are disjoint. Cauchy–Schwarz, followed by adding seam endpoints and triangulating the planar pieces, bounds both the true triangulation and boundary sizes by $O(a+\sqrt{a m})$. One may instead use the sum of the restricted crossing counts from 466 in place of $m$. All selected crossings are interior to $Q$. As in 464, an original red interval between two selected crossings stays inside $Q^\circ$ if the windows on its sheet agree. Its open part meets no true segment, and triples are already special vertices. Other intervals cost $O(N+E+Z)$. Applying [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#english) gives
$$
 \begin{aligned}
 \tau_0&=O\left(N+E+Z+(a+\sqrt{a m})W+(h+b(G)-v)L\right)\\
       &=O\left(N+E+Z+aL\right),
 \end{aligned}
$$
using $W\sqrt{a m}\le(m+aW^2)/2$, $W^2=O(L)$ and $h+b(G)\le t/2+g$.

Given preliminary choices with counts $E_0,Z_0,d_0,t_0$ and $x_J$ selected crossings on each possible open seam piece $J$, drop the pieces with $x_J\le L$. Passing to subsequences cannot increase the number of changes, and selected planar faces can only disappear. Hence
$$
          \tau_0=O\left(N+E_0+Z_0+(d_0+t_0)L+
                                     \sum_J\min(x_J,L)\right).
$$
Different pieces of the same true segment still count separately.
