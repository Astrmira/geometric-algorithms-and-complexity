# 1904　两条三步路共用末行，四个数远离任意低次超曲面

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三步路重数](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) · [切片](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) · [三维分割](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#main) · [同时选路](1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main) · [有限核验](../experiments/handbook_20261223/paired_three_step_paths_and_algebraic_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　两次观察

取 [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#main) 的实点线图。带误差为 $O(m^{-\kappa})$，$\kappa>0$ 固定。要求每条行上的横坐标和每点处的斜率在任意长度 $1/m$ 的区间内各至多出现 $m^{o(1)}$ 次。这些条件都在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的早段成立，也允许精确点线图。

固定任意点 $p_0$。对任意部分行 $j$，独立选定一条三步路
$$
                 p_0\longrightarrow i_0\longrightarrow q_0
                                   \longrightarrow j .
$$
记 $v_j=s_{i_0}$。再从任意点 $p$ 走一条
$$
                  p\longrightarrow i\longrightarrow q
                                   \longrightarrow j,\qquad t=s_i .
$$
第二条路计重，允许回退。这里一个固定 $p_0$ 配一张选路表。

**定理。** 对每个固定 $\epsilon>0$ 有 $\sigma>0$。给每个 $p$ 任意非零四元实多项式 $F_p$，次数至多 $m^\sigma$，则
$$
       \boxed{\quad
       \#\{(p,i,q,j):(t,s_j,b_j,v_j)
                         \in N_{m^{-\epsilon}}Z(F_p)\}
                                     \le m^{6-\sigma}.\quad}         \tag{1}
$$
只计有第一条路的 $j$。界对 $p_0$、第一条路的选择和全部系数一致。还可对调点与行，用 $(s,-b)$ 对应点、$(x,-y)$ 对应行。

若有 $m^{3-o(1)}$ 个可达 $j$，且每个顶点的度为 $m^{1+o(1)}$，总共有 $m^{6-o(1)}$ 条第二路。可达性由 [1900 式 (1)](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 和二次均值保证。虽然知道两端后中间位置通常只有次幂个候选，(1) 说明即使再知道第一条路的一个斜率，也不能在完整主幂数量的路径上给出一个低次关系。第二路的每个起点可用一套自己的关系。

<a id="one"></a>

## 2　固定起点后的三个数

先只看一条路，固定 $p$。依次选择 $t,x=x_q,s=s_j$，每步都满足 [1902 的网格推论](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main)。三面旗给出
$$
             b_j=y_p-tx_p+(t-s)x+O(m^{-\kappa}).                    \tag{2}
$$
所以对每个非零三元式 $H$，次数 $m^{o(1)}$，任意固定 $\delta>0$，有
$$
          \#\{(i,q,j):(t,s_j,b_j)\in N_{m^{-\delta}}Z(H)\}
                                    \le m^{3-c},                     \tag{3}
$$
其中 $c>0$ 可统一选取。

确实，置 $\gamma=\min(\kappa,\delta,1)/4$。$|t-s|\le m^{-\gamma}$ 的路径至多 $m^{3-\gamma+o(1)}$ 条，按最后一步计即可。其余路径若满足所测条件，取附近的零点 $(t',s',b')$，令
$$
                x'=(b'-y_p+t'x_p)/(t'-s').
$$
则 $|x'-x|=O(m^{-3\gamma})$。代换
$$
                (t,x,s)\longmapsto(t,s,y_p-tx_p+(t-s)x)
$$
把非零式拉回非零式，因为在 $t\ne s$ 上有有理逆。次数至多翻倍，故网格推论适用。特别地，对任意固定 $p_0$ 和选路表，$(s_j,b_j,v_j)$ 在每个此类曲面邻域中均满足 (3)，只需变换变量顺序。

<a id="two"></a>

## 3　从许多失败路径取出逐点曲线

若 (1) 失败，令 $\sigma\downarrow0$ 取反例列。于是次数至多 $m^{o(1)}$，命中至少 $m^{6-o(1)}$ 条路。取 $\gamma=\min(\kappa,\epsilon,1)/4$。对每个 $p$ 舍去第 2 节的小斜率差情形，仍有 $m^{6-o(1)}$ 条。按同一有理逆，得到
$$
         (t,x_q,s_j,v_j)\in N_{m^{-2\gamma}} Z(\widetilde F_p),
 \qquad \widetilde F_p(T,X,S,V)=F_p(T,S,y_p-Tx_p+(T-S)X,V).
$$
每个 $\widetilde F_p$ 非零，次数至多 $m^{o(1)}$。这里移动 $V$ 也允许。

对前两项和后两项应用 [1902 式 (1)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main)，得某个固定 $\eta>0$。对每个 $p$，落入例外切片的 $(i,q)$ 至多有 $m^{2-c'}$ 个，$c'>0$，由前两步的网格推论。计入最后一步与全部 $p$ 后仍有幂次节省。故还有 $m^{6-o(1)}$ 条路满足
$$
             (s_j,v_j)\in N_{m^{-\eta}}Z(G_{p,i,q}),
$$
其中 $G_{p,i,q}$ 是由前两步固定的非零二元式，次数至多 $m^{o(1)}$。

对每个 $q$，进入它的 $(p,i)$ 至多 $m^{2+o(1)}$ 个。保留给出最多末行的一个前缀，得到 $m^{4-o(1)}$ 面不同的末旗 $(q,j)$，每个 $q$ 只用一条曲线。由 [1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#main)，至少 $m^{3-o(1)}$ 个 $(s_j,b_j,v_j)$ 在一个次数至多 $m^{o(1)}$ 的曲面之 $m^{-\min(\eta,\kappa/2)/2}$ 邻域中。这违反第一路的 (3)。证毕。$\square$

本证明只用两向的间距、带宽和遗传关联界。(1) 对单一零集使用距离，若逐行任选 $m^{o(1)}$ 个低次零集，可先将定义式相乘。它没有允许对每条三步路各选一个完全自由的多项式。

---

<a id="english"></a>

# Four coordinates from two three-step paths ending at the same line

## 1. Two observations

Use the real point-line graph of [Note 1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#english) with strip error $O(m^{-\kappa})$ for fixed $\kappa>0$. On each line the abscissas and at each point the slopes have multiplicity at most $m^{o(1)}$ in any interval of length $1/m$. These hypotheses hold for the early graph in [Note 1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Exact incidences are allowed as well.

Fix any point $p_0$. For any subset of lines $j$, independently specify one path each
$$
                 p_0\longrightarrow i_0\longrightarrow q_0
                                   \longrightarrow j .
$$
Write $v_j=s_{i_0}$. Now take a second path
$$
                  p\longrightarrow i\longrightarrow q
                                   \longrightarrow j,\qquad t=s_i ,
$$
counting all choices with multiplicity and allowing backtracking. There is one table of first paths for the fixed $p_0$.

**Theorem.** For every fixed $\epsilon>0$ there exists $\sigma>0$ with the following property. Give each $p$ any nonzero real polynomial $F_p$ in four variables of degree at most $m^\sigma$. Then
$$
       \boxed{\quad
       \#\{(p,i,q,j):(t,s_j,b_j,v_j)
                         \in N_{m^{-\epsilon}}Z(F_p)\}
                                     \le m^{6-\sigma}.\quad}         \tag{1}
$$
Only lines with a first path count. The bound is uniform in $p_0$, its choices of paths and all coefficients. The dual statement follows by using $(s,-b)$ as points and $(x,-y)$ as lines.

If $m^{3-o(1)}$ lines are reachable and all degrees are $m^{1+o(1)}$, there are $m^{6-o(1)}$ second paths in total. Reachability follows from [Note 1900, (1)](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) by Cauchy–Schwarz. Even when the endpoints typically leave only a subpower number of choices, adding one slope from the first path still precludes a low-degree relation on a family of second paths of full exponent. Each starting point of a second path gets its own relation.

## 2. Three numbers with a fixed start

For one path starting at a fixed $p$, successively choose $t,x=x_q,s=s_j$. Each step satisfies the grid hypothesis in [Note 1902](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english). The three flags give
$$
             b_j=y_p-tx_p+(t-s)x+O(m^{-\kappa}).                    \tag{2}
$$
For every nonzero trivariate $H$ of degree $m^{o(1)}$ and fixed $\delta>0$, one has
$$
          \#\{(i,q,j):(t,s_j,b_j)\in N_{m^{-\delta}}Z(H)\}
                                    \le m^{3-c},                     \tag{3}
$$
for some uniform $c>0$.

Indeed take $\gamma=\min(\kappa,\delta,1)/4$. At most $m^{3-\gamma+o(1)}$ paths have $|t-s|\le m^{-\gamma}$ by the last step. For every other path passing the test take a nearby zero $(t',s',b')$ and let
$$
                x'=(b'-y_p+t'x_p)/(t'-s').
$$
Then $|x'-x|=O(m^{-3\gamma})$. The substitution
$$
                (t,x,s)\longmapsto(t,s,y_p-tx_p+(t-s)x)
$$
pulls a nonzero polynomial back to a nonzero polynomial because it has a rational inverse for $t\ne s$. It at most doubles the degree. This proves (3) by the grid bound. In particular, for any fixed $p_0$ and table of first paths the lifts $(s_j,b_j,v_j)$ satisfy (3) after permuting coordinates.

## 3. Extracting a curve at each point

If (1) fails take a counterexample sequence with $\sigma\downarrow0$. The degrees are then at most $m^{o(1)}$ and at least $m^{6-o(1)}$ paths pass the test. Put $\gamma=\min(\kappa,\epsilon,1)/4$. At each $p$ discard the small slope gaps of Section 2. Still $m^{6-o(1)}$ paths remain. The same rational inverse gives
$$
         (t,x_q,s_j,v_j)\in N_{m^{-2\gamma}} Z(\widetilde F_p),
 \qquad \widetilde F_p(T,X,S,V)=F_p(T,S,y_p-Tx_p+(T-S)X,V).
$$
Each pullback is nonzero of degree at most $m^{o(1)}$. The perturbation can move $V$ as well.

Apply [Note 1902, (1)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english) to the first and last pairs of variables, obtaining a fixed $\eta>0$. For each $p$ the first two steps yield at most $m^{2-c'}$ exceptional prefixes $(i,q)$ for some $c'>0$, by the grid estimate. Counting the last step and all $p$ still gives a power saving. Thus $m^{6-o(1)}$ paths remain with
$$
             (s_j,v_j)\in N_{m^{-\eta}}Z(G_{p,i,q}),
$$
where the prefix fixes a nonzero bivariate polynomial of degree at most $m^{o(1)}$.

For each $q$ there are at most $m^{2+o(1)}$ entering pairs $(p,i)$. Keep one prefix giving the most terminal lines. This leaves $m^{4-o(1)}$ distinct last flags $(q,j)$, with just one curve at each $q$. By [Note 1903](1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#english), at least $m^{3-o(1)}$ lifts $(s_j,b_j,v_j)$ lie within $m^{-\min(\eta,\kappa/2)/2}$ of a single surface of degree at most $m^{o(1)}$. This contradicts (3) for the first paths. $\square$

The proof uses only the two spacing bounds, the strip error and the hereditary incidence bound. A choice among $m^{o(1)}$ low-degree zero sets per starting point is allowed by taking products. Taking an unrestricted polynomial separately for every path is outside (1).
