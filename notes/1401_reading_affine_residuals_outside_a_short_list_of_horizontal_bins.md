# 1401　秩三读数的剩余部分可限到逐行少量横坐标档

2026-12-24 UTC · 手册第 2 问 · [有限矩阵问题](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [逐线分离定理](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english) · [秩二读数](1399_the_sharp_list_size_tradeoff_for_all_rank_two_matrices.md#main) · [English proof](#english)

<a id="main"></a>

## 1　剩下的条目有两重限制

齐次向量在一般坐标中归一后，秩三的读数问题包括
$$
                    h_i=y-a_i x-b_i,\qquad 1\le i\le M.
$$
实际要求读出 $|h_i|$ 的非零值。给定有限行与有限列，可统一选坐标使非零行、列的归一分母不为零，保留的各行、列因子在最后乘回。

**定理。** 给定 $\gamma>0$。在任何查询之前，每行可以存 $O_\gamma(1)$ 个正数，另指定至多
$$
                 F_*(M)=O\!\left(\sqrt{\log(2M)}
                       \exp\sqrt{(\log 2)\log(2M)}\right)             \tag{1}
$$
个整数 $X_i$。对每个 $(x,y)$ 只需存 $O_\gamma(M^\gamma)$ 个正数，就可按 1396 的办法在绝对常数倍内读出全部非零项，允许留下的条目必须同时满足
$$
       x\ne0,\qquad \lfloor\log_2|x|\rfloor\in X_i,\qquad
       |h_i|< M^{-A}\max(|y|,|a_i x|,|b_i|),                         \tag{2}
$$
其中 $A>0$ 可预先任意固定，列长常数可另依赖 $A$。每行的 $X_i$ 是指出剩余范围的集合，不作为可用的读数存入行表。在该范围内若有满足相同长度要求的另一套读数，则两套取并即得 $\mathcal C(3)$。

<a id="greedy"></a>

## 2　按余高从小到大挑行

先看 $x>0,h_i>0$。用 1362 定理 1 的第二种分离结论，取横坐标排除表 $X_i$，使表长与在同一 $(x,y)$ 上可有的分离行数均受 (1) 控制。不用高度排除表。只对横坐标未排除的正余高行，按 $h_i$ 非降扫描。若与每个已选 $j$ 都满足
$$
                           x|a_i-a_j|>128 h_i,
$$
则选取 $i$。选中的至多 $F_*(M)$ 行构成一份分离表。每个参与扫描的行都有一条选中行 $j$（允许等于自己）满足
$$
 \begin{aligned}
                  h_j&\le h_i,\\
          x|a_i-a_j|&\le128 h_i,\qquad
          |b_i-b_j|\le129 h_i .
 \end{aligned}
$$
最后一个界由 $b_i-b_j=h_j-h_i-x(a_i-a_j)$ 得到。故
$$
       h_i/3\le\max(h_j,x|a_i-a_j|,|b_i-b_j|)\le129 h_i.             \tag{3}
$$

在行表上对 $a_i$ 与 $b_i$ 两个数表分别使用 1399，取固定 $K$ 使 $1/K<\gamma/2$。对每个选中的 $j$，列上保存 $h_j$、与 $a_j$ 作差的列值乘 $x$、与 $b_j$ 作差的列值。各行另存 $1$。选 (3) 的最大项，对应的乘积读数已有所需精度。费用是 $O_\gamma(F_*(M)M^{1/K})=O_\gamma(M^\gamma)$。首项为零时不必存储，差为零同理。四种符号只需反射横坐标或同时反射纵坐标与函数值，逐行合并四张表。$x=0$ 直接用 $b_i$ 的秩二表。

<a id="small"></a>

## 3　只须考虑很深的抵消

每行另存 $1,|a_i|,|b_i|$ 的正值，每列把 $|y|,|x|,1$ 的正值乘以从 $2^{-\lceil A\log_2 M\rceil}$ 到 $4$ 的二幂。只要 (2) 的最后一个严格不等式失败，$|h_i|$ 就在三项最大者的 $M^{-A}$ 到 $3$ 倍之间，由此可以读出。此项只用 $O_A(\log(2M))$ 个列值。$\square$

对任意固定数目的坐标选法都可并行套用，未解部分须在每套坐标中都满足 (2)。另一方面，直接给每行所列的每个横档各存一份新表，行长会随 $M$ 增长，不能这样推出 1396。

<a id="english"></a>

## English proof

For $M$ affine functions put $h_i=y-a_i x-b_i$. For every fixed $\gamma,A>0$ we can read the nonzero $|h_i|$ with constant row lists and $O_{\gamma,A}(M^\gamma)$ entries per column, except possibly when (2) holds. Here each horizontal list $X_i$ has size bounded by (1) and is used only to specify the possible exceptions. Normalizing in a generic coordinate system gives this form for any finite rank-three matrix, up to row and column factors.

Consider $x>0,h_i>0$. By the separation version of 1362, Theorem 1, choose horizontal lists so that the size of every separated family outside the lists is bounded by (1) as well. Scan the eligible rows in nondecreasing order of $h_i$. Select a row if $x|a_i-a_j|>128h_i$ for every previously selected row $j$. There are at most $F_*(M)$ selected rows. For every scanned $i$ some selected $j$, possibly itself, has $h_j\le h_i$ and $x|a_i-a_j|\le128h_i$. Thus $|b_i-b_j|\le129h_i$. The three magnitudes in (3) dominate $h_i/3$ by the triangle inequality.

Use 1399 separately on the slopes and intercepts with $1/K<\gamma/2$. Include one per row. For each selected $j$ use its height and the two lists of differences from its parameters, multiplying the slope list by $x$. Choosing the largest term in (3) and approximating that term suffices at a fixed factor. This costs $O_\gamma(F_*(M)M^{1/K})$ column entries. Reflect the axes for the other signs, taking unions of the horizontal lists. For $x=0$ use differences from the intercepts.

Finally include the positive values among $1,|a_i|,|b_i|$ on each row and multiply the positive values among $|y|,|x|,1$ on each column by the dyadic powers from $2^{-\lceil A\log_2 M\rceil}$ to $4$. Outside the last inequality of (2) the largest term and one such power give factor two. This completes the proof. $\square$
