# 2356　两端之间有误差，仍可在整段路径上保住固定维数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md) · [2353](2353_differentials_between_two_error_thresholds.md) · [2354](2354_integrating_residual_differentials_on_a_cell.md) · [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md) · [有限核验](../experiments/handbook_20261223/projected_roots_exterior_products_and_weighted_peeling.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把两个端点放进同一列

沿用 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1)，给定 $0<\theta<\lambda$。记左端矩阵为 $A_e=J(u_e)a_e$，右端矩阵为 $B_e=J(u_e)b_e$。用一个共同超滤子，以下结论先在它的一个成员上成立。

**引理。** 每个端点的旗可分成至多 $O(1)S^{c_d}$ 组。按这些组拆开端点后，每个连通分量有一个维数至多
$$
                  K=K(q,d),\qquad q=r+2Dd,\qquad D=\binom{r+d}{d} \tag{1}
$$
的实线性子空间，内部每面旗的原 $w_e$ 到这个空间的距离至多 $\exp(-m^\theta)$。用欧氏距离。$K$ 来自 [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md#s1)，$c_d$ 只依赖 $d$，两者与 $M$ 无关。

<a id="s2"></a>

## 2　对共同坐标求导

取固定 $\theta<\lambda'<\lambda$，在 [2353](2353_differentials_between_two_error_thresholds.md#s1) 用 $(\lambda',\gamma_2)$，不再给任何端点索引。此时实际变量为
$$
                              z=(u,a,b)\in\mathbb R^q.
$$
第一组是 $u$，次数预算 $S$。第二组是两张系数矩阵的全部项，次数预算一。$A=J(u)a,\ B=J(u)b,\ w=R(u)$ 均为允许的适中表达式。由 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1) 知在这个域中
$$
                              [w]\in\operatorname{col}[A]
                                             \cap\operatorname{col}[B].
$$
确实各端的乘法系数可取 $w$ 的若干行，行号在超滤子上固定。也可以在 $[A]$ 与 $[B]$ 中各自选非零列的单位子式位置。上一阶段按原端点给的真实系数无须作为新域的常数。

取 $\Omega^\vee$ 中消去 $[A]$ 全部项的导子空间的一组基，再取对 $[B]$ 的相应一组。对于第一组中每条 $X$，写 $[w]=[A]c$，则 $X^j[w]=[A]X^j c$。第二组用 $[B]$。由 [2353](2353_differentials_between_two_error_thresholds.md#s3)，所有交换子仍在同一个至多 $q$ 维的空间中。因此 [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md#s1) 给出
$$
         \dim_F\langle\text{上述两组导子的所有词作用于 }[w]\rangle
                                                \le K(q,d).         \tag{2}
$$
这里 $F$ 使用本节的两个新门槛。

<a id="s3"></a>

## 3　导数为零的方向足够多

对 (2) 左边空间取基，按 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s2) 在适中代表上选最大子式并归一，得到有理矩阵 $W(z)$。所选行在实际值上构成单位阵，各项模至多一。若空间为零，可用空矩阵。每条所选导子作用在 $[W]$ 上都为零。因此对每个分量
$$
          d[W_{ij}]\in
                \langle d[A_{kl}]\rangle_F\cap
                \langle d[B_{kl}]\rangle_F .                       \tag{3}
$$
因为在线性空间 $\Omega$ 中，消去一个子空间的全部泛函所共同消去的恰是原子空间。

只看左端的一个旧片，按 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1) 它有固定矩阵 $A^0$ 使 $A-A^0$ 在新的门槛下可忽略，可从片内任取一份。用 [2354](2354_integrating_residual_differentials_on_a_cell.md#s1) 的 $P=A$、输出 $W$。该文式 (2) 所需的组内参数取
$$
            (t,y)=(t_{pe},(a_e,b_e)),\qquad
                       \widetilde z=(U P_p t,a_e,b_e),
$$
$P_p$ 为 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1) 的原来近似张成矩阵。$u_e=Uw_e$ 在这次代换中只改动 $O_M(e^{-m^\rho})$，可以取 $\gamma_2<\sigma<\rho$。特别地，$t$ 只有 $d$ 项。新次数在 $t$ 上为 $O(S)$，在 $y$ 上为 $O(1)$，所以每个旧片只再分成 $O(1)S^{c_d}$ 组。右端改用 $P=B$，应用 (3) 的另一半。将两次分片的指数相加，仍只依赖 $d$。

<a id="s4"></a>

## 4　合并整条路径

在一个共同成员上，每组内 $W$ 变化至多 $\exp(-m^{\xi'})$，某个固定 $\xi'>\lambda'$。而 $[w]\in\operatorname{col}[W]$，乘法系数可以取 $w$ 在所选行的值。换回 $w_e$，这些系数至多 $m^C+1$，表示的误差也是可忽略量。可把 $\xi'$ 略减小到两条估计共用的指数。

每个连通分量固定一面旗作为起点。经过同组的旗依次比较 $W$，一条无重复的路径至多用 $m^{O(1)}$ 步。若初始规模上界取 $m^C$，就至多用 $m^C$ 步。因此全部旗共用起点的列空间，误差至多 $m^{O(1)}\exp(-m^{\xi'})$，小于 $\exp(-m^\theta)$。这一步使用同一套归一行号。即使相邻的两个近似子空间各自含有同一个向量，也不能只凭这点把它们沿路径合并。
