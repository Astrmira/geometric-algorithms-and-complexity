# 465　原边同室的局部计数能同时控制折棱和裂缝

2026-12-18 · [English proof](#english) · [真端点定位](462_localizing_direct_and_lateral_switches_at_true_edges.md#main) · [不同凸窗口](464_opening_slits_by_different_convex_windows_on_each_triangle.md#main) · [整张三角形的名单](416_shared_lists_from_the_order_of_section_slopes.md#exact)

<a id="main"></a>

## 1　先用空间平面分室，再只在三角形内部使用窗口

三维一般位置，$m=0$。固定 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的切片和墙序，按 464 用 $X,L,W$。任选 $D\ge1$ 张一般位置测试平面，不必把它们用作三维输出的墙。令 $C$ 遍历所分出的开室。若 $T$ 有原边开部遇到 $C$，称 $T$ 在 $C$ 活跃。用 $a_C$ 计活跃三角形数。定义
$$
  K=\sum_C\#\{\{T,T'\}:\ T,T'\text{ 在 }C\text{ 活跃},
                              \ T\cap T'\cap C\ne\varnothing\}.
$$
同一真实交段可以按室重复计数。令 $K_{\rm use}$ 只计至少有一个 462 的就近普通横穿的记录，$K_{\rm tip}$ 只计交段在开室内有真实端点的记录。两者可以重合。

**定理 1。** 恒有
$$
 \begin{aligned}
  \tau_0 &= O\!\left(n^2\mathcal A(\min\{D,n\})
          +n(D+1)^2 W+(K_{\rm use}+K_{\rm tip})L\right),\\
  K_{\rm use}+K_{\rm tip}
        &\le 2K\le 2\sum_C\binom{a_C}2
                         \le 3n(D+1)\max_C a_C .                  \tag{1}
 \end{aligned}
$$
更细的计数是 $O(n^2\mathcal A(\min\{D,n\})+(d+g+s)W+(h+b(G))L)$，其中 $d,g,s,h,G$ 只看第 2 节实际保留的窗口和片。无须用全部裂缝数乘 $L$。

**一个充分条件。** 若 $n(D+1)^2 W=O(n^2)$ 且 $K_{\rm use}+K_{\rm tip}=O(n^2/L)$，则
$$
                       \tau_0=O\!\left(n^2\mathcal A(D)\right).
$$
例如，若能对 $D=\lceil L\rceil$ 取到 $\max_C a_C=O(n/D^2)$，则得到这个界。仍须处理 $\mathcal A(D)$ 的增长。若另有不就近普通横穿仅 $O(n^2)$ 的证明，前述两个条件即给出二次界。

<a id="windows"></a>

## 2　证明

取每只活跃 $T$ 在相应开室中的截片的闭包作窗口。对每侧，保留全部就近普通横穿。窗口在 $T$ 上是平面直线排列裁在三角形内的格，所有窗口总边数为 $O(n(D+1)^2)$，因为每张 $T$ 上至多有 $D$ 根测试直线。边界恰过特殊点时可先作一般微动。由 [462 定理 1](462_localizing_direct_and_lateral_switches_at_true_edges.md#main)，
$$
                 E=O(n^2\mathcal A(\min\{D,n\})).
$$
在每张 $e,T$ 表上，窗口由整条截段的两个真实端点之一确定，故 [464 第 4 节](464_opening_slits_by_different_convex_windows_on_each_triangle.md#red) 给 $Z=O(n^2)$。

按 [464 第 2 节](464_opening_slits_by_different_convex_windows_on_each_triangle.md#pieces)，一次拼合的两个窗口来自同一个室。每室内一条真实交段在每侧至多给一个拼合，故 $g\le2K_{\rm use}$。若一个窗口内部有裂缝尖端，该点落在另一只三角形的原边上，因此另一只也在本室活跃。这是一份 $K_{\rm tip}$ 记录，每份在两张图册上至多贡献四次。于是
$$
            h\le s\le4K_{\rm tip},\qquad b(G)\le g .
$$
代入 464 式 (1) 即得首式。每条原边至多遇到 $D+1$ 个开室，对 $a_C$ 求和得第二行。$\square$

<a id="example"></a>

## 3　局部记录可以全部消失，而原有裂缝是二次量

取 [390 例 2](390_slits_and_the_graph_of_true_folds_without_triple_points.md#example) 的 $k$ 张水平三角形 $A_i$ 和 $k$ 张互不相交的窄板 $B_j$。把各 $A_i$ 放大，使其投影内部严格包含全部窄板的投影，再留出正余量。取一只内部包含全部窄板投影、闭包仍在各 $A_i$ 投影内部的矩形。用它四边所在的四张竖直平面分室。所有真实交段都在矩形内部的竖直柱中，但柱内没有任何 $A_i$ 的原边，故 $K=0$。另一方面，所有 $k^2$ 条真实交段在各 $A_i$ 内都是两端内部的裂缝。

把柱在有限高度盒内的严格包含和严格排除保住，再对输入和测试平面作一般扰动，结论不变。因 $D=4$，本篇给二次上界。390 已有这族例子的直接二次分割。这里说明同一局部判据可以忽略二次多的原始孔。一般位置下只要求所有交段在固定个开室中且其中每份相交对都至少一张不活跃时，同样有 $K=0$，不要求水平或平行。

**限制。** 一般输入未得到所需的同室上界。选择测试平面时只须估计真实同室记录或入选片上的尖端。直接把每个开室内全部原边两两配对可能大幅高估。结论针对无三重交的零冲突分割，未作任意 $r$ 的删样传递。

[有理数核验](../experiments/verify_exit_lines_and_roof_windows.py)在 140 组无三重交输入上重建 849 条真交段，对截段的 5,456 次判断分别按开室名和出口参数计算，核对 2,042 份换窗次序和 1,651 次活跃尖端归属。这里检查一般切片上的全部真实横穿，未把它们都算成可见换面。另查 6,613 个仿射接触位置。程序不验证一般曲面重剖的存在或渐近界。

<a id="english"></a>

## English proof

Assume $m=0$ in general position and fix the actual walls, with $X,L,W$ as in [464](464_opening_slits_by_different_convex_windows_on_each_triangle.md#main). Use $D\ge1$ generic test planes. In each open chamber $C$, call a triangle active if an open original edge meets $C$. Let $a_C$ count active triangles. Count a record for a pair of active triangles whose true intersection meets $C$, writing $K$ for the total over chambers. Let $K_{\rm use}$ count records with a local ordinary crossing in the sense of [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#main), and let $K_{\rm tip}$ count records containing an actual segment endpoint in the open chamber. Then
$$
 \begin{aligned}
  \tau_0&=O\big(n^2\mathcal A(\min\{D,n\})+n(D+1)^2 W+
                                 (K_{\rm use}+K_{\rm tip})L\big),\\
  K_{\rm use}+K_{\rm tip}&\le 2K\le2\sum_C\binom{a_C}2
                              \le3n(D+1)\max_C a_C.
 \end{aligned}
$$

For each active triangle use the closures of its sections by the corresponding chambers as windows. On any one triangle the traces form an arrangement of at most $D$ lines. Hence total window complexity is $O(n(D+1)^2)$. Keep all local ordinary crossings. The omitted number is $O(n^2\mathcal A(\min\{D,n\}))$ by 462. Each ordered list for $e,T$ uses only the windows of the two original section endpoints, so $Z=O(n^2)$.

Each retained gluing is in a single chamber and a pair gives at most one gluing per chamber on each surface. Thus $g\le2K_{\rm use}$. A slit tip internal to a window lies on an original edge of another triangle, making that other triangle active in the same chamber. Both surfaces together give $h\le s\le4K_{\rm tip}$. Use $b(G)\le g$ in 464. The second line follows by summing the chamber visits of the original edges. In particular, if $n(D+1)^2W=O(n^2)$ and $K_{\rm use}+K_{\rm tip}=O(n^2/L)$, the result is $O(n^2\mathcal A(D))$. An independent $O(n^2)$ bound on omitted crossings would remove this remaining factor.

In [390, Example 2](390_slits_and_the_graph_of_true_folds_without_triple_points.md#example), enlarge each horizontal triangle so that the projections of the disjoint narrow plates fit strictly inside one rectangle contained strictly in the projection of each horizontal triangle. Four vertical test planes around the rectangle give $K=0$: every fold is inside the central column where the horizontal triangles have no edges. All $k^2$ original interior slits persist. Generic perturbations preserve the strict placements in a bounded box. This illustrates the local criterion on an example with a known quadratic subdivision. No such chamber bound is established in general, and the result concerns only the conflict-free case with no triple point.

[Exact checks](../experiments/verify_exit_lines_and_roof_windows.py) cover 140 triple-free inputs, 849 true segments, 5,456 endpoint tests, 2,042 window orders, 1,651 active tips and 6,613 affine contacts. The program checks all true crossings on generic test sections without asserting visibility. It does not certify the general remeshing or the asymptotic bounds.
