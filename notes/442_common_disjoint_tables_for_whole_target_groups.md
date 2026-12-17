# 442　同一批不交稀疏表可以同时推出整组目标

2026-12-18 · [English proof](#english) · [一次抽样](441_sparse_tables_that_preserve_earlier_affine_constraints.md#main) · [一般弱网的后果](443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)

<a id="main"></a>

## 1　分组固定，稀疏表也固定

采用 [441 第 1 节](441_sparse_tables_that_preserve_earlier_affine_constraints.md#main) 的记号和假设，包括 (1)。$L=\log_2(2r)$。

**定理 1。** 存在
$$
            b=\left\lfloor\frac{\min(m,D)}{L^{95}}\right\rfloor
$$
份表 $(\mathcal B_j,A_j)$。行集 $\mathcal B_j$ 两两不交，标号集 $A_j$ 也两两不交，且
$$
        |\mathcal B_j|\le rL^{76},\qquad |A_j|\le rL^{94},\qquad
           2\le |S\cap A_j|\le L^{94}\quad\text{对每条原行 } S .
                                                                    \tag{1}
$$
除 $O(J/L^6)$ 条原行外，每行可保留至少 $(1-4/L^2)m$ 项，划分为每组至少 $m/(2L^{14})$ 项的若干组。**分组与表号无关。** 对每个目标行、每份表和每个保留标号 $u$，都可事先选定一条经过它的本表早期行 $S_j(u)$，使本表早期系统的每个解均满足
$$
          \bigl(x_u,l_{S_j(u)}(x_u)\bigr)
                       \quad\text{在每组内共线}.                    \tag{2}
$$
这里早期系统只在 $A_j$ 上要求公共取值。选行可以依赖目标行及表号，不依赖要检验的三元组。

特别地，对任何组内三元组 $P$，每表只在 $A_j$ 上保留早期行，再将 $P$ 各项添到自己的选定行上，即可精确推出 $P$。由 (1)，行函数可由保留项唯一确定。每个选定行在三元组上用相应标号的真实高度，故 (2) 正是 [434 的线性推论](434_affine_dependencies_on_sparse_earlier_layers.md#main)。同一份表可供所有目标使用。不同份对于固定 $P$ 在 $P$ 外没有共同标号。

<a id="dense"></a>

## 2　把经常出现的三元组固定下来

对一条原目标行的三元组，称它在 441 的随机表中成功，如果能选三条早期行（允许重复），使每份解中该三元组的表示共线。只要增添行或内部标号，已经成功的三元组仍然成功。成功概率至少 $L^{-60}$ 的称为常见三元组。

由 441，除 $O(J/L^6)$ 条原行外，每行能按该篇定理分组的概率至少 $1/2$。固定这样一行。在随机表中，成功却不常见的三元组期望数至多 $m^3 L^{-60}$，故可找一份实现使分组成功，且这种三元组至多 $m^3 L^{-58}$ 个。此时只记录分组，可以对不同目标行使用不同实现。

每个原组大小 $g\ge m/L^{14}$，组内不常见的三元组至多 $g^3/L^{16}$ 个。删掉属于超过 $g^2/1000$ 个这种三元组的标号，至多删 $3000g/L^{16}$ 个。对剩余组 $G$，每个 $u\in G$ 至少与 $99\%$ 的组内无序对 $\{v,w\}$ 组成常见三元组，这个比例以 $\binom{|G|}2$ 为分母，含 $u$ 的对算作失败。分组大小和保留总量满足定理要求。

<a id="anchors"></a>

## 3　同时选出能协调所有代表的标号

令 $n=|G|$。称一对 $a,b$ 合格，若至少有 $0.9n$ 个标号 $v$ 使 $a,b,v$ 常见，记这些标号为 $C_{ab}$。对组内各标号的 $99\%$ 条件求和，合格对占比至少 $90\%$。对每个合格对和每个 $u\in G$，至少一半的组内无序对 $c,d$ 满足
$$
                    c,d\in C_{ab},\qquad u,c,d\ \text{常见}.        \tag{3}
$$

独立抽取 $\lceil L^{63}\rceil$ 份 441 的表并取并。每个常见三元组仍然失败的概率至多 $\exp(-L^3)$，故全部常见三元组同时成功的失败概率小于 $r$ 的任意固定负幂。另独立抽取一份标号样本，概率仍为 $p=L^{30}/m$，添到并表内。对于每组，这批附加标号以同样高的概率包含一对合格的 $a,b$，且对所有合格对及所有 $u$ 都包含一对满足 (3) 的 $c,d$。

确实，每组附加标号期望数至少 $L^{16}/2$。对任一占比至少一半的对族，条件于取得至少 $2\lceil L^2\rceil$ 项，随机排列后先看 $\lceil L^2\rceil$ 个不交对。逐步暴露时删去 $O(L^2)=o(n)$ 个标号不会把该对族的密度降到三分之一以下。全错过的概率不超过 $(2/3)^{\lceil L^2\rceil}$。用二项尾界和多项式次并界即可。

在扩大后的系统中，凡是附加标号且有代表行，它的所有代表都取同一高度。对每组先选上述 $a,b$。由 $a,b,c$ 和 $a,b,d$ 的成功，所选 $c,d$ 的高度都在过 $a,b$ 的直线上。再用 $u,c,d$ 的成功，为 $u$ 选定一条代表行，就有 (2)。这些选择对每个解都适用。这个步骤排除了同一组中不同三元组给一个标号指定不同高度的问题。

<a id="colours"></a>

## 4　让各份表不交

单份扩大后的表仍是两类独立的伯努利样本，行概率至多 $2L^{75}/D$，标号概率至多 $2L^{93}/m$ 且至少为 $p$。由二项尾界，(1) 以同样高的概率成立。分别将行和标号独立均匀染为 $b$ 色，并在各色内以相应边缘概率的 $b$ 倍独立保留。保留概率不超过一，每种颜色的分布等于一份扩大后的表。第 3 节只需成功三元组和所需标号都存在于表中，不必保存附加标号的身份。对全部颜色取并界即得定理。$\square$

这里选择对数的幂次只为了把各个损失分开，没有追求小的常数。

<a id="english"></a>

## English proof

### 1. The same groups in all tables

Use the notation and assumptions of [441](441_sparse_tables_that_preserve_earlier_affine_constraints.md#english), including its degree bounds. Write $L=\log_2(2r)$.

**Theorem 1.** There exist $b=\lfloor\min(m,D)/L^{95}\rfloor$ tables $(\mathcal B_j,A_j)$ with pairwise disjoint row sets and pairwise disjoint label sets such that
$$
     |\mathcal B_j|\le rL^{76},\qquad |A_j|\le rL^{94},\qquad
     2\le |S\cap A_j|\le L^{94}\quad\text{for every original row } S .
                                                                    \tag{1}
$$
Except for $O(J/L^6)$ original rows, each row admits a partition of at least $(1-4/L^2)m$ entries into groups of size at least $m/(2L^{14})$. The groups are independent of the table index. For each target row, table and retained label $u$, one can fix an earlier row $S_j(u)$ of this table containing $u$, so that in every solution of the table's earlier system
$$
      \bigl(x_u,l_{S_j(u)}(x_u)\bigr)
                   \quad\text{are collinear within each group}.       \tag{2}
$$
The only required agreements in that system are on $A_j$. The choices may depend on the target row and table but are fixed across triples and solutions.

For any triple $P$ of one group, restrict the earlier rows of each table to $A_j$ and add each member of $P$ to its chosen row. By (1) these rows determine affine functions from their entries. Thus (2) yields the exact implication of [434](434_affine_dependencies_on_sparse_earlier_layers.md#english). The same tables serve all targets. For fixed $P$ the tables share no labels outside $P$.

### 2. Fixing frequent triples

A target triple succeeds in the random table of 441 if three representatives, possibly repeated, give collinear values in every solution. Success is preserved by adding sampled rows or labels. Call a triple frequent if its success probability is at least $L^{-60}$.

By 441, except for $O(J/L^6)$ targets, the probability of grouping as in that theorem is at least $1/2$ per target. Fix such a target. Its expected number of successful infrequent triples is at most $m^3L^{-60}$. Thus some realization gives a grouping with at most $m^3L^{-58}$ successful infrequent triples. Only the grouping is recorded, so different realizations may be used for different targets.

In each group of size $g\ge m/L^{14}$, at most $g^3/L^{16}$ triples are infrequent. Remove labels in more than $g^2/1000$ such triples, losing at most $3000g/L^{16}$ entries. In the remaining group $G$, every label $u$ forms a frequent triple with at least $99\%$ of all $\binom{|G|}2$ unordered pairs, counting pairs containing $u$ as failures. The claimed sizes follow.

### 3. Coordinating the representatives

Put $n=|G|$. Call a pair $a,b$ good if the set $C_{ab}$ of labels forming frequent triples with it has size at least $0.9n$. Summing the $99\%$ bounds gives at least $90\%$ good pairs. For any good pair and any $u\in G$, at least half of all pairs $c,d$ have
$$
                      c,d\in C_{ab},\qquad u,c,d\text{ frequent}.     \tag{3}
$$

Take the union of $\lceil L^{63}\rceil$ independent tables of 441. A frequent triple fails with probability at most $\exp(-L^3)$. Thus every frequent triple succeeds simultaneously except with probability smaller than any fixed inverse power of $r$. Add another independent label sample at rate $p=L^{30}/m$. With the same probability guarantee, in each group the added labels contain a good pair $a,b$ and, for every good pair and every $u$, a pair satisfying (3).

Indeed the expected added count per group is at least $L^{16}/2$. For any family of density at least one half among the pairs, condition on sampling at least $2\lceil L^2\rceil$ entries. In random order expose the first $\lceil L^2\rceil$ disjoint pairs. Removing $O(L^2)=o(n)$ entries leaves density at least one third. The miss probability is at most $(2/3)^{\lceil L^2\rceil}$. Apply a binomial tail estimate and a polynomial union bound.

In the enlarged system all representatives of any added label agree. Fix the selected $a,b$ in each group. Success of $a,b,c$ and $a,b,d$ puts the selected $c,d$ on the line through $a,b$ in every solution. Success of $u,c,d$ gives one representative of $u$ on this same line. These choices work for all solutions, proving (2).

### 4. Disjointness

Each enlarged table still consists of two independent Bernoulli samples. Row probability is at most $2L^{75}/D$ and label probability is between $p$ and $2L^{93}/m$. Binomial tails give (1) with the same probability guarantee. Independently color the rows and labels uniformly with $b$ colors. Within each color thin independently at $b$ times the corresponding marginal probability, at most one. Each color has the distribution of an enlarged table. The preceding argument only requires the existence of the indicated labels and successful triples in that table. A union bound over the colors proves the theorem. $\square$
