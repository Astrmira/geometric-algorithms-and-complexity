# 1400　任意固定秩的定长行表，从单形划分树得到的基准

2026-12-24 UTC · 手册第 2 问 · [读数条件](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [二秩紧阶](1399_the_sharp_list_size_tradeoff_for_all_rank_two_matrices.md#main) · [English proof](#english)

<a id="main"></a>

## 1　定理

令 $e\ge2,h\ge1$ 为整数。任意秩至多 $e+1$ 的实矩阵，行数 $M\ge2$，列数任意有限。存在误差因子 $2(e+1)$ 的乘积读数表，长度满足
$$
          K\le 1+(e+1)(h-1),\qquad
          L\le C_{e,h} M^{1-1/e+1/(eh)}.                            \tag{1}
$$
其中 $K$ 是每行的最大长度，$L$ 是每列的最大长度。每行存的数可在给定行向量以后、给出查询列之前选定。固定误差因子可用在列上乘定长等比表的方法降到任意 $C>1$。

因此对秩三可以把列长做到 $O_\xi(M^{1/2+\xi})$，对秩六做到 $O_\xi(M^{4/5+\xi})$。这两个指数都还不满足 1396。这里不主张一般矩阵的最优指数。

<a id="proof"></a>

## 2　证明

在齐次坐标中逐行归一化到 $(1,p_i)$，其中 $p_i\in\mathbb R^e$。零行略去，统一选首坐标在非零行处不为零。这里可将向量嵌入更高维。逐行伸缩在最后乘回。考虑任意列，即一个仿射函数 $f$。

先处理一般位置行点。置 $B=\lceil M^{1/h}\rceil$。从全部行开始，在多于 $B$ 行的节点上作 Matoušek 单形划分，参数 $B$，最多划分 $h-1$ 层。用到的版本见 [Rubin，定理 2.8](https://arxiv.org/pdf/2104.12654#page=11)。不计空部，每次至多有 $B$ 个子部，每部行数至多 $2\lceil n/B\rceil\le4n/B$，其中 $n$ 是当下节点的行数。有包含相应行点的单形，任一超平面穿过至多 $c_e B^{1-1/e}$ 个这样的单形。仅在顶点取值有严格正、负两种符号时才计入穿过。若有重叠归属，每个点固定选一部即可，大小上界不变。

每行保存 $1$，再为其下降路径的每个子部保存该点在相应单形中的正重心系数，至多 $e+1$ 个。若一个子部未被 $f=0$ 穿过，$|f(p_i)|$ 是这些系数与各顶点上 $|f|$ 的乘积之和。因此列上仅存顶点非零绝对值，取最大贡献即有误差因子 $e+1$。常数函数也适用。仅对穿过的子部下降。叶子上直接列出非零绝对值，行上用 $1$。

深度 $j$ 至多有 $(c_e B^{1-1/e})^j$ 个待处理节点。每节点新增列值 $O_{e,h}(B)$ 个，包括提前终止的小部和最终叶子，因为后者行数至多 $4^{h-1}M/B^{h-1}\le4^{h-1}B$。求和即得 (1)。

为处理退化点，先用 [余子式化简](1397_cofactor_columns_and_disjoint_scale_sets_for_finite_rank_matrices.md#main) 的思路，或直接按下述有限逼近。对给定任意有限列，把行点扰到一般位置，保持每个原来的非零绝对值在因子 $2$ 内。原来的零值没有要求。于是对每份有限查询都已得到 (1)。若要一次预定行表，可在原始行张成的空间中先只取余子式查询作上述扰动，误差因子预先用列端等比表压至 $2$。然后对每个真实查询使用 1397 的同号分解。列长多乘一个依赖 $e$ 的常数，误差因子至多 $2(e+1)$。$\square$

<a id="english"></a>

## English proof

For integers $e\ge2,h\ge1$, matrices of rank at most $e+1$ admit row lists of length $1+(e+1)(h-1)$ and column lists of length $O_{e,h}(M^{1-1/e+1/(eh)})$, at factor $2(e+1)$. The row lists can be chosen before the columns are known.

Normalize the nonzero rows to $(1,p_i)$ in a generic chart, restoring row factors at the end. Pad coordinates if necessary. For row points in general position set $B=\lceil M^{1/h}\rceil$. Apply Matoušek's simplicial partition theorem, in the form of [Rubin, Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11), at nodes with more than $B$ points up to depth $h-1$. A node of size $n$ has at most $B$ children with at most $4n/B$ points each, each enclosed in a simplex. At most $c_e B^{1-1/e}$ simplices have both strict signs for any one affine functional. Resolve any multiple membership by retaining one child per point.

Give each row one and its positive barycentric coordinates in the child simplices on its path. For a query $f$, at any visited node list the nonzero absolute vertex values of the uncut children. The absolute affine evaluation is a nonnegative sum there, so its largest term suffices within factor $e+1$. Descend only into crossed children. At leaves list the actual nonzero magnitudes. At depth $j$ at most $(c_eB^{1-1/e})^j$ nodes are visited. Each costs $O_{e,h}(B)$ column entries since even a final leaf has at most $4^{h-1}B$ rows. Summing proves the bound.

For arbitrary rows and a finite set of columns perturb to general position while changing all original nonzero magnitudes by at most a factor two. To handle all columns with one choice of row lists, first do this for the finite cofactor queries of 1397 in the original row span. Improve the accuracy factor to two by multiplying column entries by a fixed geometric mesh. Then transfer to every query by the same-sign decomposition in 1397, costing at most a factor $e+1$ in length and accuracy on the column side. $\square$
