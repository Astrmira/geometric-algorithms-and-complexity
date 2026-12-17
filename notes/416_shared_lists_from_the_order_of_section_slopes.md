# 416　按切片斜率次序建立共同名单，切开名单外折棱

2026-12-17 · [English proof](#english) · [测试费用](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) · [裂缝](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) · [分支估计](391_cutting_selected_folds_and_charging_each_component_separately.md#main)

<a id="main"></a>

## 1　斜率次序不随平移改变

在三维中取一般位置和公共竖直方向。将支撑写作 $z=g_j\cdot x+c_j$，$x\in\mathbb R^2$。对每条原边 $e$，在其投影方向取非零向量 $u_e$。在全部 $n$ 个标签上按 $g_j\cdot u_e$ 排序。允许每个方向整体反转。假定各表均无并列，这是可附加的一般位置条件。设可归入 $g$ 份不同的排列。同一排列只管先后，实际斜率数值可以完全不同。

**命题 1。** 给整数 $1\le t\le n$，存在一份适用于所有门槛的标签对名单 $P_t$，使
$$
      |P_t|\le \frac{gn^2}{2t},\qquad
      \sum_{\{j,k\}\notin P_t}w_{jk}
                         =O(r^2\mathcal A(\min\{t,r\})).                    \tag{1}
$$
$w$ 用 [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) 的口径，直接、侧向均含在内。$t=n$ 时取空名单。以 $r=n$ 对 190 的实际普通横穿同样成立。

**证明。** 每份排列均分为 $t$ 个连续块，大小差至多一。将每一块的内部对收入名单。一份排列至多收入 $n(\lceil n/t\rceil-1)/2\le n^2/(2t)$ 对。对每个 $e$，在本次实际斜率的相邻两块之间各取一个无穷远方向作测试。任何名单外的对在本条原边所属的排列中必处于不同块，故被区分。应用 415 即得。$\square$

更一般地可以预先给一份共同名单。若每条原边上，删去不必检查的标签后，其余标签的斜率序列可分成至多 $t$ 个连续块且每块的所有待查对都在名单内，仍有费用界。不必检查是指没有任何需要计数的换线使用这个标签。特别可先做 [412](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main) 的删除。

<a id="exact"></a>

## 2　没有三重交时的精确分割

设 $m=0$，$h$ 为交段两端同属一张三角形边界的相交对数，即 [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) 的两端内部裂缝数。记
$$
          A=2+\alpha(n+2),\quad L=\log_2(2+A),\quad
                           W=1+\log^*(2+L).
$$

**定理 2。** 设一份共同名单 $P$ 在两端实际图册的名单外普通横穿总数为 $C$。则零冲突的四面体分割数满足
$$
              \boxed{\tau_0=O\big(n^2W+C+(h+|P|)L\big).}                  \tag{2}
$$
代入 (1)，取 $t=\min\{n,\lceil gL\rceil\}$ 得
$$
              \boxed{\tau_0=O\big(n^2(W+\mathcal A(g))+hL\big).}           \tag{3}
$$
例如 $g\le L^{O(1)}$ 且 $h=O(n^2/L)$ 时，得到 $O(n^2 W)$。这个结论允许 $I$ 为二次量。一般零冲突界里乘在 $I$ 上的 $L$ 仍可能需要用在 $h$ 上。

**证明。** 切开所有名单外的折棱。按 390，每端保留的第一同调秩至多 $h+|P|$。按 391 记各分支的普通横穿为 $X_U$，底图及平面片预算为 $N_U$，边界直段数为 $P_U$，第一同调秩为 $\beta_U$。有
$$
   \sum_U X_U=O(n^2 A),\qquad
   \sum_U(\beta_U+P_U)=O(n^2),\qquad
   \beta_U+P_U=O(N_U).
$$
由 [391 式 (1)](391_cutting_selected_folds_and_charging_each_component_separately.md#main) 除 $O(n^2+C)$ 以外，只须加总
$$
              \beta_U L_U+P_U W_U,\qquad
       L_U=\log_2(2+X_U/N_U),\quad W_U=1+\log^*(2+L_U).
$$
若 $y=X_U/N_U\le A$，直接取 $L,W$。否则 $L_U\le L+\log_2(y/A)$，$W_U\le W+O(1+y/A)$。后者例如用 $\log^*(2+2z)\le\log^*(2+z)+O(1)$ 并按倍增分段。额外项之和至多 $O(n^2+\sum_U X_U/A)=O(n^2)$，得 (2)。

若 $t<n$，则 $|P_t|L=O(n^2)$，若 $t=n$ 名单为空。又 $\mathcal A(t)=O(\mathcal A(g)+\mathcal A(L))$，由 $\mathcal A(x^2)=O(\mathcal A(x))$ 可见。$\mathcal A(L)=O(W)$，由 [326 式 (1)](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 中第四层开始至少按指数迭代增长即得。代回得到 (3)。$\square$

<a id="scope"></a>

## 3　几何适用范围

若三角形投影的边只有 $g_0$ 个无向方向，先对各个高度仿射式任意小扰动，令这些方向的全部斜率互异。再对各投影三角形和高度作更小扰动，以保持每条原边所属方向的排序。于是逼近列中 $g\le g_0$，原输入没有公共点的三元组仍无公共点。若要以原 $h$ 使用 (3)，还需保持端点归属，例如原本即为横截、交段两端各严格落在唯一的原边相对内部，且不交对有正距离。其他退化情形只沿具有统一参数界的逼近列取极限。

同一类投影方向少，并不要求真实三维支撑平面的法向量种类少。另一方面，对任意方向都有 $g\le3n$，直接用此界会失去改进。$W$ 随 $n$ 仍缓慢增长，所以 (3) 在 $g$ 有界且 $h=0$ 时也未给出手册要求的常数。

[有理数核验](../experiments/verify_convex_face_tests.py)检查 1,744 圈面游走中的 3,465 次有向交替、4,663 个含多种贯穿标号的子串和 7,714 项交点位置，另有 46,630 组支撑与取点测试及 227,836 项名单外区分。有限例不验证一般渐近界。

<a id="english"></a>

## English proof

Fix a generic vertical direction and write the supporting planes as $z=g_j\cdot x+c_j$. For each input edge $e$ take either orientation $u_e$ of its projection. Suppose the strict orders of the $n$ values $g_j\cdot u_e$ use at most $g$ permutations up to reversal. Strictness can be imposed generically.

Split each permutation into $t$ consecutive blocks of sizes differing by at most one, $1\le t\le n$. Take the union $P_t$ of all within-block pairs. Each permutation contributes at most $n(\lceil n/t\rceil-1)/2$. Tests at infinity between successive actual slope blocks separate every unlisted pair in each section. Hence [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) gives
$$
        |P_t|\le gn^2/(2t),\qquad
        \sum_{\{j,k\}\notin P_t}w_{jk}=O(r^2\mathcal A(\min\{t,r\})).
$$
The list is empty at $t=n$. This holds at all thresholds for direct and lateral switches together, and at $r=n$ for the actual ordinary crossings of 190. More generally the same cost applies to a given list whenever each relevant slope order admits at most $t$ consecutive blocks with all required within-block pairs listed. Labels supporting no required switches can be omitted, for example after [412](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main).

**Exact case without triple points.** Write $h$ for the number of intersection segments with both endpoints on the boundary of the same triangle, $A=2+\alpha(n+2)$, $L=\log_2(2+A)$ and $W=1+\log^*(2+L)$. If the ordinary crossings outside a common list $P$ total $C$ on the two surfaces, then
$$
      \tau_0=O(n^2 W+C+(h+|P|)L),\qquad
      \tau_0=O(n^2(W+\mathcal A(g))+hL).
$$

Indeed, cut all unlisted folds. Each surface has remaining first Betti number at most $h+|P|$ by [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main). With the component parameters of [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main),
$$
  \sum_U X_U=O(n^2 A),\qquad
  \sum_U(\beta_U+P_U)=O(n^2),\qquad
  \beta_U+P_U=O(N_U).
$$
In addition to $O(n^2+C)$, 391 charges $\beta_U L_U+P_U W_U$ per component with $y=X_U/N_U$, $L_U=\log_2(2+y)$ and $W_U=1+\log^*(2+L_U)$. For $y\le A$ use $L,W$. Otherwise $L_U\le L+\log_2(y/A)$ and $W_U\le W+O(1+y/A)$ by doubling. The excess sums to $O(n^2+\sum_U X_U/A)=O(n^2)$. This proves the first bound. For $t=\min\{n,\lceil gL\rceil\}$ the list costs $|P_t|L=O(n^2)$, using the empty list when $t=n$. Since $\mathcal A(t)=O(\mathcal A(g)+\mathcal A(L))$ by stability under squaring and $\mathcal A(L)=O(W)$ by [326, (1)](326_balanced_groups_and_unavoidable_envelope_switches.md#main), this gives the second bound.

With only $g_0$ unoriented projected edge directions one may first perturb the affine height functions to obtain distinct slopes in each direction and then perturb all data on a smaller scale preserving those orders. This gives $g\le g_0$ along the approximations. Disjoint triples remain disjoint. Keeping the original $h$ requires stable endpoint types, for instance transverse intersections with endpoints in unique relative edge interiors and positive distances for disjoint pairs. Otherwise use uniform bounds along the approximations. Few projected edge directions allow many spatial normals. When $g\le L^{O(1)}$ and $h=O(n^2/L)$ the bound is $O(n^2W)$ even with quadratically many pairs. The factor $W$ remains unbounded.
