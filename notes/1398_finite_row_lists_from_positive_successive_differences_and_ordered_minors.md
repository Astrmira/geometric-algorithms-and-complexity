# 1398　连续差分给出定长行表，二秩及同向子式的情形

2026-12-24 UTC · 手册第 2 问 · [实矩阵条件](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [余子式检验](1397_cofactor_columns_and_disjoint_scale_sets_for_finite_rank_matrices.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同向排列的行

设 $a_1,\ldots,a_M$ 是 $\mathbb R^r$ 中的向量，所有按升序取的 $r$ 阶行列式严格同号。允许事先逐行作非零伸缩和重排。给每行的正数表可以在看到任意列方向之前给出。

**定理。** 对任意 $\gamma>0$，存在大小至多 $K_{r,\gamma}$ 的行表。对任意 $x\in\mathbb R^r$，存在大小至多 $C_{r,\gamma} M^\gamma$ 的一份正数表，使所有非零的 $|a_i\cdot x|$ 都可在因子 $r$ 内用同行和本列各一个数的乘积读出。特别地 $\mathcal C(2)$ 成立。定理的常数不要求行列式绝对值之间有任何比较关系。

若一份行表是至多 $O_\gamma(M^{\gamma/2})$ 份这种序列的并，在每份上用 $\gamma/2$ 再合并列数也够用。各序列可以有不同的张成空间和不同的次序。这没有说明任意高秩矩阵都能作所需的划分。

<a id="diff"></a>

## 2　只需连续首列式为正

对 $r=1$ 直接用行、列标量的绝对值。对 $r\ge2$，若 $M<r$，列上逐行列出即可。保留最前 $r-1$ 行为锚点，它们在列上也逐行给出。设余下长度为 $N$。若 $N<r$ 可再逐行处理。否则定义 $r$ 个线性形式 $f_0,\ldots,f_{r-1}$，使前 $j$ 个形式的公核是前 $r-j$ 个锚点的张成空间。选嵌套的对偶基便可。前 $j$ 个形式在任意递增的 $j$ 个余下向量上的求值行列式，是把前 $r-j$ 个锚点补到它们之前得到的行列式乘以一个非零固定数。逐次定符号可使这些首列式全正。特别是 $f_0>0$。

每行除以 $f_0$，对应数值在最后乘回该行的正因子。现在一组有 $N$ 行、$r$ 列的函数，第一列全一，任意连续 $j$ 行与前 $j$ 列的方阵行列式为正。对第 $\ell$ 行及其后继，取第二列的增量 $w_\ell>0$。将所有列取相邻后项减前项，再除以对应的 $w_\ell$，去掉原常数列，得到新的 $N-1$ 行、$r-1$ 列系统。第一列仍全一。新的连续 $j$ 阶首列式等于旧的连续 $(j+1)$ 阶首列式除以相应 $j$ 个 $w_\ell$ 的乘积，由从下向上做行差得到。因此可以迭代。

对任意查询函数在归一化表中的取值 $h_0$，存在这份由行表决定的正系数，使
$$
      h_{j+1}(i)=\frac{h_j(i+1)-h_j(i)}{w_{ji}},\qquad
         0\le j<r-1,\quad 1\le i<N-j,                               \tag{1}
$$
且 $h_{r-1}$ 为常数。各差分表的长度为 $N-j$。在任一 $h_j$ 中忽略零后的变号次数至多 $r-1-j$。事实上原表取到交替正负的 $s+1$ 个位置，则间隔不交的 $s$ 段中可各找到一个归一差分，符号依次交替，故下一表至少有 $s-1$ 次变号。由末层反推即可。

<a id="tree"></a>

## 3　不含变号位置的区间只需一份端值

对一个行区间 $[a,b]$，仅看由其中各项产生的 $h_j$，即位置 $a$ 至 $b-j$。空层跳过。若每层的非零项均同号，称为合用。则每层 $|h_j|$ 皆单调，因为下一层同号且 (1) 的权为正。对末层或只有一项的层取常值，对其他层从绝对值较小的一端累加。具体地，若从左端起就有
$$
             |h_j(i)|=|h_j(a)|+\sum_{v=a}^{i-1} w_{jv}|h_{j+1}(v)|. \tag{2}
$$
从右端起改用 $|h_j(b-j)|$ 和从 $i$ 至 $b-j-1$ 的和。零层无碍。不断代入得到每个 $|h_0(i)|$ 为至多 $r$ 个非负项的和，每项为一个逐层选出的端值与非负固定系数的乘积。对每种左右选择，系数仅由区间、位置和行表确定。枚举至多 $2^r$ 种选择，把非零系数乘回行因子后存入行表。列方向只需存实际使用的至多 $r$ 个非零端值。每行保留最大项就得到因子 $r$。

取分支数 $B=\max(2,\lceil M^\gamma\rceil)$，反复等分行区间至单项，深度至多 $\lceil1/\gamma\rceil+1$。事先对每个节点枚举上述系数，每行只出现在一条路径上。查询时仅拆开不合用的节点。每层两两不交的区间中至多有 $\sum_{j=0}^{r-1}(r-1-j)$ 个不合用，因为每个必须完整包含某层相邻非零项的一次变号。停止的合用节点总数至多 $1+O_r(B(\lceil1/\gamma\rceil+1))$。记录这些节点的端值，加上前面的锚点，即得所需行、列数表。$\square$

<a id="ranktwo"></a>

## 4　秩二无须次序假设

删去零行，每份成比例的行只保留一行代表。用一个不在任何行核内的方向归一，使每个行向量的第一坐标为一。按另一个坐标排序，所有递增二阶行列式都为正。比例类中其余行只需把本类行表乘回各自的绝对比例。配合秩一情形可得 $\mathcal C(2)$。

另有多项式参数版本。若各行分别来自同一条曲线，写成用参数 $t_i$ 决定的有界次多项式行向量 $(p_1(t_i),\ldots,p_r(t_i))$，则先用矩曲线 $(1,t_i,\ldots,t_i^B)$ 作行表，$B$ 为次数上界，$a_i\cdot x$ 是相应的多项式求值。范德蒙德行列式给出同向性。分母不为零的有理参数式清分母即可。次数有界时得到定长行表。若多项式像出现在**列**侧且 $B\ge1$，简单互换两边不能保持定长的是行表。在这时对每个行多项式分解实线性因子和共轭因子，应用秩二结论到所有实部与列参数之差，一个共轭因子 $|t-z|$ 用 $\max(|t-\Re z|,|\Im z|)$ 在 $\sqrt2$ 倍内读取。按全部根取乘积，行表长度依然有界，以 $\gamma/B$ 代替 $\gamma$ 即得列数上界。常数因子与非零分母各自并入对应一侧，零多项式跳过。

<a id="english"></a>

## English proof

Let $M$ row vectors in dimension $r$ have all increasing full determinants of one strict sign after rescaling and reordering. We prove the conclusion of 1396 for these rows with accuracy factor $r$. Such rows may be used in a bounded or subpower number of separate lists by taking a union of the resulting column lists.

Reserve the first $r-1$ rows as anchors and handle them directly. Small lists are immediate. Choose a basis of linear forms such that the common kernel of the first $j$ is spanned by the first $r-j$ anchors. The leading $j$ forms evaluated at increasing $j$-tuples of the remaining rows have determinant proportional to the full determinant with these anchors prepended. Choose signs successively to make all leading minors positive. Divide each row by its first value, remembering that factor for its row list.

It now suffices to have positive consecutive leading minors and first column one. Replace every nonconstant column by its forward difference divided by the forward difference of the second column, which is positive. A consecutive leading minor of size $j$ in the new table equals the corresponding original minor of size $j+1$ divided by the product of the $j$ normalizing differences. This follows by subtracting consecutive rows from bottom to top. Iteration gives (1) for every query with positive weights independent of the query and final difference constant. Each $h_j$ has at most $r-1-j$ sign changes ignoring zeros, since successive opposite signs force a difference of their new sign somewhere in between.

Call an interval good if the differences internal to it at each level have a single weak sign. Each absolute difference sequence there is monotone. Starting from its smaller end, its values equal the endpoint value plus the positive weighted sums of the absolute differences at the next level. Substitute recursively, obtaining a sum of at most $r$ terms, each a coefficient determined by the row data and the choices of ends times one actual absolute endpoint value. Include all nonzero coefficients for all $2^r$ possible choices in the row list, with the original normalizing factor. Store the at most $r$ actual nonzero endpoints in the column list. A largest term suffices.

Split into $B=\max(2,\lceil M^\gamma\rceil)$ equal consecutive parts up to rounding, repeatedly to singletons. A row lies in only $O_\gamma(1)$ nodes. For each query split only bad nodes. There are at most $r(r-1)/2$ of these per level by the sign-change bound, so the number of good terminal nodes is $O_{r,\gamma}(M^\gamma)$. This proves the assertion. Rank two follows by taking representatives of proportionality classes, normalizing the first coordinate in a generic chart to one and sorting on the second. $\square$

Bounded-degree polynomial or rational rows follow by the moment curve and row scalings. If the parametrized family occurs on the column side, factor each row polynomial into complex roots. Apply rank two to differences of real parts and column parameters, using also the absolute imaginary parts on the row side. Taking maxima gives each absolute root distance within factor $\sqrt2$, and products over the bounded number $B$ of roots with exponent $\gamma/B$ give the result. Treat constant polynomials separately.
