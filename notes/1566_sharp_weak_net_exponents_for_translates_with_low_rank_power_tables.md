# 1566　任意平移表的弱网，平移幂秩决定可达到的主幂

2026-12-25 UTC · 手册第 2 问 · [一致划分](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) · [取整超平面](1301_dimension_thresholds_for_rational_images_of_rounded_hyperplanes.md#english) · [平方误差下界](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#english) · [English proof](#english)

<a id="main"></a>
## 1　原格子可以换成任意表，点也可以任意摆放

给定 $T\ge2$，令 $F$ 是行数任意、列数 $N$ 任意的实矩阵，$|F_{ij}|\le T$。第 $j$ 列可使用任意有限集的整数高度 $y$，每个标号 $(j,y)$ 映成 $\mathbb R^d$ 中的一个点。对一行 $i$ 和任意平移 $|b|\le T$，取
$$
                    |y-b-F_{ij}|\le C_1
$$
中的任意至少 $\eta N$ 个标号，测试其像的凸包。$d,C_1,\eta$ 固定，$C_1\ge1$，$0<\eta\le1/2$。允许同一列使用多个合格高度。

**定理。** 如果把 $\big[(F_{ij}+u+v)^m\big]$ 排成行 $(i,u)$ 和列 $(j,v)$ 后秩至多 $r$，那么这些测试的横截数为
$$
         O_\xi(T^{s+1+\xi}),\qquad
         s=\max\left\{j\ge0:\binom{j+m+1}m\le r\right\}
$$
对任意固定 $\xi>0$ 成立。平移幂也可以有 [1565](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) 中的固定绝对误差。约束的是生成表，摆放标号的映射完全自由。若 $d\ge\binom{s+3}2-2$，则存在需要 $\Omega(T^{s+1})$ 个点的实例。

尤其在通过 $d$ 维坐标和一项公共高度读平方误差时，$r\le d+2$。下表列出这类构造的最坏主幂。

| 环境维数 | 1–3 | 4–7 | 8–12 | 13–18 | 19–25 |
|---|---:|---:|---:|---:|---:|
| 平移平方表 | 1 | 2 | 3 | 4 | 5 |

## 2　限制在什么地方

上界只管**一行中正比例列数**的子集，且平移平方的低秩约束要在整张交叉表上成立。若每边每个标号都能取三个不同平移量，精确平方公式已足够。一般凸集没有给出这种表。即使在三维，已有其他方法达到 $T^{3/2}$ 下界。这张表不能用作一般凸集的上界。

新结果解释了为什么只改变取整格子、同时保持这种平方公式，很难在五维推到三次。它不排除同一幂次上的额外对数，也不要求所有可能的下界方法都能归入这种模型。

<a id="english"></a>
# Sharp weak-net exponents for translated rows with low-rank power tables

**Abstract.** We replace the grid of rounded hyperplanes by arbitrary finite arrays and allow arbitrary placements of the resulting labels. If the independent translates of a fixed power have rank at most $r$, the worst piercing exponent is at most the largest $e$ with $\binom{e+m}{m}\le r$. The bound is attained in sufficiently large fixed ambient dimension. For squared losses represented by an affine reading and one common height, the dimensional thresholds of the rounded hyperplane examples are optimal throughout this class.

## 1. The tests

Fix a dimension $d\ge1$, integers $m\ge1$, $r\ge m+1$, and numbers $C_1\ge1$, $0<\eta\le1/2$. Let $T\ge2$ and let $F$ be any nonempty finite matrix with $N$ columns and $|F_{ij}|\le T$. With every column $j$ associate any finite set $Y_j$ of integers. Assign an arbitrary point $P(j,y)\in\mathbb R^d$ to each label $(j,y)$ with $y\in Y_j$. Repeated positions are allowed. For each row $i$ and real number $|b|\le T$, take all tests
$$
       \operatorname{conv}\{P(j,y):(j,y)\in S\},\qquad
       |S|\ge\eta N,\qquad |y-b-F_{ij}|\le C_1\quad ((j,y)\in S).
                                                                        \tag{1}
$$

**Theorem 1.** Suppose $\rho_m(F)\le r$, or more generally that the translated power matrix satisfies [the bounded-error hypothesis of Note 1565, equation (1)](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) for a fixed $C_0$. Write
$$
                        e=\max\left\{k\ge1:{k+m\choose m}\le r\right\}.
$$
For every $\xi>0$ all tests (1) can be pierced by $O(T^{e+\xi})$ points. Constants can depend on the displayed fixed parameters and $\xi$. If $d\ge\binom{e+2}2-2$ there are examples, even with exact rank control, for which $\Omega(T^e)$ points are necessary.

## 2. A finite row list and simultaneous coverage

In the notation of [Note 1565](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english), let $s=e-1$. Taking the coefficient of $u^{m-1}$ at $v=0$ by interpolation in the translated power matrix gives a matrix of rank at most $r$ differing from $F$ entrywise by at most a fixed constant $C_2$. Its rows have maximum norm at most $T+C_2$. A maximal unit-separated subset of them has size at most $(1+2(T+C_2))^r$ by volume comparison in their linear span. Keep the corresponding original rows of $F$. Every original row is within $C_3=1+2C_2$ of some retained row in maximum norm. For (1) it suffices to handle the retained rows with width $C_4=C_1+C_3$.

Let $h=2\lceil C_4\rceil+1$ and $\delta=\eta/(4h)$. Apply [Theorem 1 of Note 1565](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) to the retained rows and all columns with uniform probabilities and exponent allowance $\xi/2$. There are $O(T^{s+\xi/2})$ disjoint rectangles of mixed oscillation at most a fixed $L$ whose union leaves at most a $\delta$ fraction of the pairs uncovered. In at least half of the rows, at most $2\delta N$ columns are uncovered. Assign these rows to this round and remove them. Repeat on the remaining rows, retaining all columns. The power rank hypothesis is hereditary, and the number of rounds is $O(\log(2T))$ by the preceding row bound. Each row uses just the rectangles of its assigned round.

## 3. Piercing one rectangle

In a selected rectangle $I\times J$, fix $i_0\in I,j_0\in J$ and set
$$
       U_i=F_{i j_0},\qquad V_j=F_{i_0 j}-F_{i_0 j_0}.
$$
Then $|F_{ij}-U_i-V_j|\le L$. For every integer $l$ with $|l|\le2T+1$ take the list
$$
        \mathcal P_l=\{(j,y):j\in J,\ y\in Y_j,\
                                |y-l-V_j|\le C_4+L+1\}.
$$
It has size at most $C_5 |J|$ with $C_5$ fixed. Choose a weak net of constant size on its images hitting the hull of every subset of at least $\eta |J|/2$ labels. This is the classical fixed-density weak-net theorem, as reviewed in [Mustafa and Varadarajan, Section 47](https://arxiv.org/pdf/1702.03676). Empty or undersized lists require nothing. The list version follows by perturbation and compactness or by using the weighted theorem.

Fix a retained row with a test of width $C_4$ and a shift $b$. Its uncovered columns in its assigned round account for at most $2\delta Nh=\eta N/2$ labels in that test. The column sets $J$ for rectangles containing this row are disjoint within the round. Some such $J$ therefore carries at least $\eta|J|/2$ test labels. They are all in the list for $l=\lfloor b+U_i\rfloor$. The corresponding net hits their hull, hence the test. This works for all tests and all shifts. Each rectangle costs $O(T)$ points, so the total cost is
$$
                     O(T^{1+s+\xi/2}\log(2T))=O(T^{e+\xi}).
$$

## 4. Matching examples and scope

For $s\ge1$ take integer parameters $a$ and positions $x$ in $\{0,\ldots,M-1\}^s$ with $M=\lfloor T/(s+1)\rfloor$. Use
$$
              F_{a x}=a\cdot x/M,\qquad 0\le b<M,\qquad
              0\le y<(s+1)M
$$
with integer shifts and heights. The translated power has rank at most $\binom{s+m+1}m$ by the monomial expansion of [Note 1564, Proposition 1](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english). Use the embedding
$$
                 (x,y)\longmapsto (x,y,(x_i x_j)_{i\le j},xy)
$$
of dimension $\binom{s+3}2-2$. The tests contain the half-subset tests for $y=b+\lfloor a\cdot x/M\rfloor$. Their lower bound $\Omega(M^{s+1})$ follows from [Note 1520, Sections 1 and 2](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#english) or [Note 1301, Section 2](1301_dimension_thresholds_for_rational_images_of_rounded_hyperplanes.md#english). In higher dimension pad by zero. For $s=0$ take one column and the zero function with distinct points for integer heights $0$ to $\lfloor T\rfloor$. The singleton tests give the lower bound. $\square$

**Corollary 2.** Suppose the error $(y-b-F_{ij})^2$ is given on the full product of the available row shifts and column heights by a common height $g(j,y)$ minus an affine function $L_{i,b}(P(j,y))$. If at least three distinct shifts are available for each row and three heights for each column, then $\rho_2(F)\le d+2$ by interpolation and the $d+2$ functions $1,g,P_1,\ldots,P_d$. The worst exponent for (1) in this class is precisely
$$
                      \max\left\{e\ge1:{e+2\choose2}\le d+2\right\}.
$$
Indeed the lower examples have the stated affine formula with $g=y^2$ and can use all shifts. For $e=1$ choose the height itself as the first coordinate.

This is an upper bound on tests extracted from full translated tables at fixed relative row density. It does not cover arbitrary heavy subsets of the whole label set. For example [Bhore, Browne and Zheng, Section 2.2](https://arxiv.org/pdf/2610.40982#page=7) obtain a three-dimensional lower bound of order $R^{3/2}$ for general weak nets, whereas this squared-loss class has exponent one in that dimension.
