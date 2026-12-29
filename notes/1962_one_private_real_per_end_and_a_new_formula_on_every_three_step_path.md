# 1962　三步路两端各查一个私有实数，逐路换公式仍不能预测第一步

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [按起点选式](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main) · [单端私表](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) · [固定两端的长路](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) · [有限核验](../experiments/handbook_20261223/fixed_end_paths_and_cycle_selections.py) · [English proof](#english)

<a id="main"></a>

## 1　两端都能存数据

假设一般平面弱网主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。考虑全部三步路
$$
                          p\;-\;i\;-\;q\;-\;j .
$$
给定点 $p$ 和行 $j$ 的两组真实仿射坐标，目标为第一条行的斜率 $s_i$。每个点、每条行各有一张自己的实数表。每次可从 $p$ 和 $j$ 的表里**各取一个实数**，再选一组公共实参数。允许数据看过整张图后再存，表值无界。选择哪一项、哪一组、哪一个公式都可以依赖整条实际路径。

**定理。** 固定非负整数 $b_0,d_0$。存在 $C,\sigma>0$，使当 $m$ 充分大且
$$
       2\le D\le m^\sigma,\quad H\ge1,\quad B=D^C(H+\log(2m))\le L
$$
时，若每张私表至多 $m^\sigma$ 项，公共表至多 $m^\sigma$ 组、每组至多 $b_0$ 项，则以下两类各至多有 $m^{6-\sigma}$ 条三步路。

1. 用上述输入的单值公式能把 $s_i$ 读到误差 $e^{-B}$。局部量词数至多 $d_0$。
2. 将上述输入代入选定整式，得到关于目标的一元式 $P$，满足
$$
                    P\ne0,\qquad |P(s_i)|\le e^{-B}\|P\|_\infty.    \tag{1}
$$

所有整式在代入前总次数至多 $D$，系数绝对值和至多 $e^H$。也可改读 $x_q$。全图有 $m^{6+o(1)}$ 条三步路。若次数固定且整数系数和至多 $m^A$，$A$ 固定，误差条件可取某一固定负幂。没有对 (1) 代入后的系数范数另设下界。

[1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) 在一端给私表时允许每组有多个实数。[1918](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main) 允许一端有任意固定存储维数，另一端可指定实系数公式，要求同一起点的公式共用。这里着重处理**两端有私表且逐路改式**的情形。仍未处理每端每次都取两个或更多独立实数的同样结论。

<a id="concatenate"></a>

## 2　先固定各顶点的用表位置，再接三段

**证明。** 否则取 $C\to\infty,\sigma\downarrow0$ 的反例列，成功数为 $m^{6-o(1)}$。沿用 [1949 第 4 节](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 的预算，$D=m^{o(1)}$，$B$ 合格。第二项按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 取近邻复根的实部，即得可忽略误差的短单值读数。这一步先代入精确实数，再用一元式的比值，故系数很小也不影响下文。

每条成功路先固定一种读法。固定最常用的公共组，并固定两端各自所查的下标（不查可设一空号）。三项选择总数为 $m^{o(1)}$，故所留成功路仍有完整主幂。现在每个点只用一个固定数 $U_p$，每条行只用一个固定数 $V_j$。先去掉有立即回退的路，代价至多 $m^{5+o(1)}$。

按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 三步重数在全体端点对上的平方和至多 $m^{6+o(1)}$。由 Cauchy，所留路覆盖 $m^{6-o(1)}$ 对端点。每对选一条这样的路，得点与行之间的简单二部图 $G$。按平均度的四分之一剥度后，仍有 $m^{6-o(1)}$ 条边，最小度 $m^{3-o(1)}$。在 $G$ 中顺次选
$$
                 A\;-\;p\;-\;j\;-\;B_0
$$
其中 $A$ 是行，$B_0$ 是点。这里对 $B_0$ 使用下标以区别精度预算 $B$。将第一条和第三条代表路反向走，第二条正向走，得到
$$
       A\;-\;t\;-\;r\;-\;p\;-\;i\;-\;q\;-\;j\;-\;k\;-\;h\;-\;B_0. \tag{2}
$$
$t,p,q,k,B_0$ 为点，$A,r,i,j,h$ 为行。这样的九步游走至少有 $m^{12-o(1)}$ 条，且可由游走恢复 $G$ 中的原选择。段与段交界处允许回退。

固定两端 $A,B_0$ 后至多 $m^{6+o(1)}$ 条，因为中间只需指定 $p,j$，每条代表路已固定。对 (2) 使用 [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) 的第二项，取 $l=9$，预算按第 3 节的固定运算放宽。该处有固定幂节省的例外端点至多影响 $m^{12-\delta+o(1)}$ 条，$\delta>0$ 固定。故仍有某一对合格端点支持 $m^{6-o(1)}$ 条 (2)。

<a id="recover"></a>

## 3　六个实输入读出七个自由坐标

对这对端点，把 $A,B_0$ 的真实坐标、$V_A,U_{B_0}$ 及原公共组全部作为该对的固定参数。对 (2) 每条游走只再给六个实输入
$$
                         x_p,y_p,s_j,b_j,U_p,V_j .
$$
对三条代表路分别使用原本为它们选好的公式，输入端点分别是 $(p,A),(p,j),(B_0,j)$。故得 $s_r,s_i,s_h$，均至可忽略误差。注意反向走路时仍按原来的点到行方向调用公式。

1961 的前两步读 $x_t,s_r$，后七步从 $r$ 到 $B_0$，取五项 $x_q,s_j,b_j,x_p,s_h$。所缺仅为
$$
          x_t\simeq\frac{y_p-s_r x_p-b_A}{s_A-s_r},\qquad
          x_q\simeq\frac{y_p-s_i x_p-b_j}{s_j-s_i}.                \tag{3}
$$
第一式来自 $A,r$ 在 $t$ 相交且 $r$ 经过 $p$，第二式来自 $j,i$ 在 $q$ 相交且 $i$ 经过 $p$。两分母由段内无立即回退及斜率间距保证绝对值至少 $1/m$。近似关联和读数的误差只乘 $m^{O(1)}$。$U_p,V_j$ 直接精确输入三个原公式，无需扰动它们或估计这些公式的导数。

于是七项都由六个实数及该对公共参数短读。新增量词数有固定界，次数 $D^{O(1)}$，对数系数和 $(H+\log(2m))D^{O(1)}$。误差仍符合 1961 的要求。取该处固定的维数、量词数及放宽后预算，其次数最终小于所要求的 $m$ 的固定正幂。故这与 $m^{6-o(1)}$ 条 (2) 矛盾。对偶图反向用相同论证即得 $x_q$ 的结论。$\square$

---

<a id="english"></a>

# Predicting the first step with one private real queried at each endpoint and a fresh formula per path

Assume exponent $3/2$ for general planar weak nets and use the early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). For $p-i-q-j$ give the reader both endpoint coordinate pairs and ask for $s_i$. Each point and row has its own real list. Query one entry at each end and choose a common parameter group. Storage can depend on the graph and values may be unbounded. Indices, group and formula may depend on the whole realized path.

**Theorem.** Fix $b_0,d_0\ge0$. There exist $C,\sigma>0$ such that for sufficiently large $m$, $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, each of the following classes has at most $m^{6-\sigma}$ paths. Each private list has at most $m^\sigma$ entries and there are at most $m^\sigma$ common groups of at most $b_0$ reals.

1. A single-valued formula with at most $d_0$ local quantifiers reads $s_i$ from these inputs with error at most $e^{-B}$.
2. Substituting the inputs into a polynomial gives a univariate $P\ne0$ with $|P(s_i)|\le e^{-B}\|P\|_\infty$.

All integer polynomials before substitution have degree at most $D$ and coefficient sum at most $e^H$. The same holds for $x_q$. The total is $m^{6+o(1)}$. For fixed degrees and polynomially bounded integer coefficients a fixed inverse power accuracy suffices. No lower bound is imposed on the specialized norm.

[1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#english) allows several reals per group at a single end. [1918](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#english) allows any fixed storage dimension at one end and a real formula at the other, common to each start. Here both ends have private storage and the formula may change per path. The analogous conclusion with two or more independent reals queried at both ends remains outside this argument.

**Proof.** Along counterexamples with $C\to\infty,\sigma\downarrow0$ there are $m^{6-o(1)}$ successes. Use the sequence budget of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english), so $D=m^{o(1)}$ and $B$ is admissible. In part 2 read the real part of a nearby complex root by [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english) after exact parameter substitution. Only the univariate ratio matters. This gives a short single-valued reading with negligible error.

Fix one reading per success, then fix a most frequent combination of the common group and the two private list indices, allowing a dummy index. There are $m^{o(1)}$ combinations. Thus each point now uses one number $U_p$ and each row one $V_j$. Removing immediate backtracks costs at most $m^{5+o(1)}$ paths. By [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) the sum of squares of three-step multiplicities over all endpoint pairs is at most $m^{6+o(1)}$. Cauchy gives $m^{6-o(1)}$ distinct successful pairs. Choose one representative path per pair to make a simple bipartite graph $G$. Peel below a quarter of the average degree to retain $m^{6-o(1)}$ edges with minimum degree $m^{3-o(1)}$.

Take consecutive vertices $A,p,j,B_0$ in $G$, with $A$ a row and $B_0$ a point. Traverse the first and third representative paths in reverse and the middle one forward, obtaining
$$
             A-t-r-p-i-q-j-k-h-B_0 .
$$
Here $t,p,q,k,B_0$ are points. There are at least $m^{12-o(1)}$ such nine-step walks since the original choices are recoverable. Backtracking at a join is allowed. Fixing $A,B_0$ leaves at most $m^{6+o(1)}$ choices since $p,j$ specify the representatives. Apply part 2 of [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#english) with $l=9$ and the enlarged budget below. Pairs meeting the exceptional endpoint set account for at most $m^{12-\delta+o(1)}$ walks for fixed $\delta>0$. Some allowed pair therefore supports $m^{6-o(1)}$ walks.

Take the coordinates of $A,B_0$, their $V_A,U_{B_0}$ and the original common group as fixed parameters for this pair. Use only six additional inputs per walk,
$$
                            x_p,y_p,s_j,b_j,U_p,V_j .
$$
The three original formulas on $(p,A),(p,j),(B_0,j)$ read $s_r,s_i,s_h$ with negligible error, always in the original point-to-row direction. The seven entries of 1961 are $x_t,s_r$ followed by $x_q,s_j,b_j,x_p,s_h$. Recover the missing two by
$$
          x_t\simeq\frac{y_p-s_r x_p-b_A}{s_A-s_r},\qquad
          x_q\simeq\frac{y_p-s_i x_p-b_j}{s_j-s_i}.
$$
Both denominators have modulus at least $1/m$ by within-segment nonbacktracking and separation. Errors grow by at most polynomial factors. Private values enter the original formulas exactly and need no derivative control.

All seven entries are now short-readable from six inputs. The number of extra quantifiers is bounded, degrees are $D^{O(1)}$ and log coefficient sums are at most $(H+\log(2m))D^{O(1)}$. Errors fit 1961 and enlarged degrees eventually meet its fixed power cap. This contradicts the count for the chosen pair. Reverse the walk under duality for $x_q$. $\square$
