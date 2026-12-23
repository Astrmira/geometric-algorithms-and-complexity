# 1040　第一次例外处重编码，确定一般分层平移表的紧阶

2026-12-23 UTC · [原时刻表](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [前缀装填](1036_a_prefix_packing_bound_for_the_four_exponent_construction.md#main) · [不同位置表](1038_an_exponential_translation_loss_without_independent_marker_coordinates.md#main) · [只删反向输出](1039_a_half_norm_after_discarding_few_reverse_outputs.md#main) · [English proof](#english)

<a id="main"></a>

## 1　总表容量给出每层一半的损失

在任意交换群中给定 $k$ 张带编号的有限平移表 $x_{i,1},\ldots,x_{i,N_i}$，令 $A=\prod_i N_i$，给定 $Z_0,\ldots,Z_k$，各有至多 $K$ 个元素，$K\ge1$。一条记录是 $(z,r_1,\ldots,r_k)$，要求
$$
    v_i=z-\sum_{j\le i}x_{j,r_j}\in Z_i,\quad 0\le i\le k.
$$
所选记录上的映射
$$
               w=z+\sum_{j=1}^k x_{j,r_j}                          \tag{1}
$$
必须单射。设 $M$ 为记录数。表可共用位置，步号可使用相同平移量。不假设独立数字、互不重叠的数位或进位规则。

**定理 1。** 写 $\delta_j=N_j^{-1/5}$，$P=\prod_j(1+\delta_j)$。有
$$
 \boxed{\displaystyle
     M\le K A\,2^{-k} P
      \left(\sqrt{|Z_0|/K}+2\sqrt2
               \sum_{j=1}^k4^{j-1}\delta_j\right).}                \tag{2}
$$
若 $\sum_j4^{j-1}N_j^{-1/5}=O(1)$，则 $M=O(KA\,2^{-k})$。若该和是 $o(1)$，则 $M\le (1+o(1))KA\,2^{-k}$。这两个版本在群、平移表及容量可选的意义下均紧。

可以任意忽略一批层，固定它们的步号，将已固定的平移加回各张表，输出只差一个常量。对其余层按原次序重新编号应用 (2)，最后对固定步号求和。于是每跳过一层，$A$ 中的因子照旧，$2^{-k}$ 中相应的一半不再取得。

<a id="first"></a>

## 2　把例外输出当成新起点

为第 $i$ 层从 $Z_{i-1}$ 到 $Z_i$ 的所有可行边应用 1039，参数为 $\delta_i$。存在一张反向输出表
$$
       |Y_i|\le 2K N_i^{3/5},
       \qquad
       \sqrt{|Y_i|/(K N_i)}\le\sqrt2\,\delta_i.                   \tag{3}
$$
反向输出 $u+x_{i,r_i}$ 在 $Y_i$ 中的边称为例外边。其他边按 $1/N_i$ 归一化，算子范数至多 $(1+\delta_i)/2$。

一般地，从第 $s$ 层开始，给起点表容量比例 $\rho=|Z_{s-1}|/K\le1$，写
$$
        A_s=\prod_{i=s}^k N_i,\quad P_s=\prod_{i=s}^k(1+\delta_i),
        \qquad E_{k+1}=0,\quad
        E_s=2\sqrt2\,\delta_s P_{s+1}+4E_{s+1}.                    \tag{4}
$$
对所有输入表及任意 $K$ 归纳证明
$$
         M_s\le K A_s 2^{-(k-s+1)}
                          (P_s\sqrt{\rho}+E_s).                    \tag{5}
$$
空层时 $M_{k+1}\le K\rho\le K\sqrt{\rho}$。从 $s$ 开始从未用例外边的记录，每条在两端指示向量之间的矩阵乘积中给 $1/A_s$，由范数正好得到 (5) 的第一项。

考察第一次例外在第 $j$ 层的记录。先固定第 $s$ 至 $j-1$ 层的全部步号。令其平移和为 $q$，写 $x=x_{j,r_j}$，原起点为 $z$。在第 $j$ 步**不固定** $r_j$。把记录换成
$$
                       (y,r_{j+1},\ldots,r_k),\qquad
                 y=z-q+x\in Y_j .                                 \tag{6}
$$
有以下两个同时成立的事实。

1. 新输出 $y+\sum_{i>j}x_{i,r_i}$ 等于旧输出减 $2q$。因此在固定的这个前缀下，新记录仍互异，而且新输出仍单射。无须从 $y$ 单独解出 $x$。
2. 新路径在第 $\ell>j$ 层的位置等于旧位置加 $2x$。故新位置表可用
$$
                Z'_\ell=\bigcup_{r\in[N_j]}(Z_\ell+2x_{j,r}),
                        \qquad |Z'_\ell|\le K N_j .                \tag{7}
$$
新的总容量用 $K'=K N_j$。由 (3)，新起点比例的平方根至多 $\sqrt2\,\delta_j$。若 $Y_j$ 事先有冗余，只保留实际出现的值即可，起点至多也有 $K N_j$ 种。

对 (6)–(7) **重新**调用第 $j+1$ 层开始的归纳假设。新表要用新例外集，不能沿用旧分类。固定前缀数至多 $A_s/(N_j A_{j+1})$。与新容量相乘刚好消去 $N_j$，该类记录至多
$$
             K A_s 2^{-(k-j)}
                      \left(\sqrt2\,\delta_j P_{j+1}+E_{j+1}\right).
$$
按 (5) 的公共因子归一化，全部第一次例外合计用
$$
    \sum_{j=s}^k 2^{j-s+1}
                    \left(\sqrt2\,\delta_j P_{j+1}+E_{j+1}\right)
                  =E_s .
$$
等式由从后向前展开 (4) 得到。这证明 (5)，再用 $P_{j+1}\le P$ 得 (2)。$\square$

<a id="sharp"></a>

## 3　取等样例与第 931 篇

取 $D=\sum_i N_i$ 个三进制位，每层用独立的一组 $N_i$ 位，$Z_i=Z=$ 全体零一词，$K=2^D$。每层选一位，平移量是相应的三次幂。要求所选位原来为一。任意前缀相减都在 $Z$，加完全部标记后每层唯一的二指出该层步号，故 (1) 单射。记录数是 $KA\,2^{-k}$。这里可在整数加法中实现。

对 931 的层长略去最后一层，其余非末层有
$$
           \log_2 N_i\ge 2^{i-1}(\log_2 b_0-C).
$$
这是 931 式 (2) 所用的下递推，具体地
$N_i\ge b_0 A_{i-1}/(512(i+1)^2)$，取对数迭代后损失的归一化和有绝对界。因此 $b_0\to\infty$ 时
$\sum_{i<k}4^{i-1}N_i^{-1/5}=o(1)$，最后一层如有需要只丢常数二。

固定三个私有量，按 1036 §3 取每个前缀的零辅助平移。即使 $z$ 使用任意联合表，只要 (1) 正向编码及这些前缀条件保留，且每个阶段的表都不超过 $K$，仍至多有
$$
                         O(K A\,2^{-k})
$$
条。因而在该问题上从逐位容量改成总容量、允许各层相关、允许整数借位都不能消去 $2^k$。931 的零一词达到这一阶。这里比较的是给定标记层长的编码数，不限制其他时刻表、其他平移规则或其他平面构造，也没有给手册第 2 问的一般弱网上界。

<a id="english"></a>

## English proof

A record has an initial position and one translation index per stage. Its prefixes are subtracted and must land in prescribed sets of size at most $K$. Adding the full sum to the initial position must be injective on the records. For each stage apply Note 1039 with $\delta_i=N_i^{-1/5}$. The reverse outputs on the exceptions have cardinality at most $2K N_i^{3/5}$. After removing them the normalized transfer matrix has norm at most $(1+\delta_i)/2$.

Prove (5) simultaneously for all starting tables and capacities. The records using only ordinary edges are bounded by the matrix product between the endpoint indicators. At the first exception $j$, fix all earlier indices and let $q$ be their sum. Do not fix the exceptional index. With its translation denoted by $x$, replace the starting position $z$ by $y=z-q+x$ and drop the indices through stage $j$. The new positive output equals the old one minus $2q$, preserving injectivity. Every subsequent negative state is shifted by $2x$. Enlarge each subsequent set by taking the union over the $N_j$ possible shifts. The new capacity is $K N_j$, and the square root of the starting density is at most $\sqrt2\,\delta_j$.

Reapply the induction hypothesis to the new tables. The factor $N_j$ cancels because the exceptional index was not fixed. Summing by the first exception gives (4) and (5). Expanding the recursion yields (2). Independent binary words stored in ternary digits attain $KA2^{-k}$ exactly. In the growth regime of Note 931 all stages except possibly the last have a vanishing weighted error sum. Fixing the last index costs at most a factor of two. The conclusion concerns the prefix coding model only.
