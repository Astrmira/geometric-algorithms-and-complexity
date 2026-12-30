# 2117　两个独立标记沿两步传回时，根至少要存五项

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2114](2114_doubling_the_number_of_independent_leaf_marks.md) · [2115](2115_one_private_real_against_four_on_a_three_step_path.md) · [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md) · [有限核验](../experiments/handbook_20261223/changes_of_scalar_coordinates_and_two_private_reals.py)

<a id="main"></a>

沿用 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md)、[2114](2114_doubling_the_number_of_independent_leaf_marks.md) 的树及短方程口径。给一侧可用的 $m^{3+o(1)}$ 个标号各附 $a\ge2$ 个有界实数。要求两坐标加这些数避开短方程，按不同标号计。

<a id="s1"></a>

## 1　从 $a$ 到 $2a-1$

令 $r_0=a,\ e_0=0$，第零棵树只有带标记的根。以后在新根下接 $r_d$ 份已有树，令
$$
       e_{d+1}=r_d(1+e_d),\qquad
       r_{d+1}=2r_d-1,\qquad r_d=1+2^d(a-1).
$$
对任意固定 $d$，在任意 $m^{3+e_d-o(1)}$ 份保边映射中，树叶均为可用标号，则可过子列、留满幂映射，从全部叶标记分量里指定 $r_d$ 项，与根的两坐标及全体 $e_d$ 个树坐标一起避开短方程。

证明按 [2114](2114_doubling_the_number_of_independent_leaf_marks.md#s2) 从第零层起做。第一支加新根坐标时由 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 取一条新边，从旧根到新根，添完新根第一坐标以后换到新根两坐标和旧根第一坐标。以后每支若不能增加一个独立标记，则 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s1) 式 (2) 要求已留至少 $2r_d-1$ 个。补法的剥离、添加未读树坐标和次数预算完全相同。特别地，$a=2$ 时，第一层两叶可选三项，第二层六叶可选五项。第二层有九条边。

<a id="s2"></a>

## 2　可另给同一根上的一棵树

考虑 $m^{3+l+d-o(1)}$ 份记录。每份有一棵任意固定的 $l$ 边有根树及一条从同一根起步的 $d$ 步路。路的末端为带标记的可用标号。由根的两坐标、$l$ 个树坐标及 $d$ 个路上新位置第一坐标，另加至多 $b$ 个任意实数和固定维公共参数，能短读路末端的全部 $a$ 个标记。要求这 $b$ 个数只依赖根和那棵 $l$ 边树的实际选择，在不同路上相同。则
$$
                                  b\ge 1+2^d(a-1).                  \tag{1}
$$

先固定每份 $l$ 边树作为前缀，再在路上按 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s1) 删低度前缀。每步候选上界仍为 $m^{1+o(1)}$，故可在 $m^{3+l-o(1)}$ 个初始记录上各复制第 1 节的树，得到 $m^{3+l+e_d-o(1)}$ 份记录。删去初始树补法太少的第 $d$ 层映射，在余下满幂映射上用第 1 节，再还原初始树。这样在 $2+e_d+r_d$ 个独立项后还能添 $l$ 项。确实以全部第 $d$ 层数据作根的私有参数，按 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 逐根取最坏值，例外根和每根的例外树均损失固定幂。可容许任意逐记录换式。若 $l=0$ 就不用添。与 $2+e_d+l+b$ 项可读输入比较，按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 得 (1)。

<a id="s3"></a>

## 3　两份参照不能把对侧的两个数全部读出

取 [2116](2116_replacing_two_unbounded_private_reals_by_observed_path_coordinates.md#main) 的 $P,U_p,J,V_j$。看同一 $i$ 上的两个点 $p,p'$，再走 $i,q,j$，两路均须属于所选关系。全部位置一共有五个，四条边，满幂为七。

* $(s_i,b_i,x_p,x_{p'},U_p,U_{p'})$ 的四项标记里至少能选三项，与前四项一起避开短方程。可从任一个点的两项标记开始，再加对方一项。若不能加，$a=b=2$ 时违反 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) 式 (2)。
* 只用上面八项及 $x_q,s_j$，不能在满幂记录上短读 $V_j$ 两项。用 (1)，$l=2,d=2,a=2,b=4$。初始树正是 $p,i,p'$，从根 $i$ 向 $q,j$ 走。第二层需要五项。
* 若先在两点的标记中留独立的三项或四项，可将 $x_q,s_j$ 都添入，保持独立。用 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md)，对每个 $i$ 固定使坏路最多的一份点对和数据即可。

限制在满幂子族时，上述“不能”仍成立。需要先保留三项时按第 1 节处理补法。交换点与行同理。
