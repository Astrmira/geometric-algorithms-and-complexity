# 1884　从一个次幂小块读出接近完整一次幂个倍增值，全程不用除法

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [交错生成](1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#main) · [弓高倍增](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main) · [小块](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) · [算术代价](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#main) · [有限核验](../experiments/handbook_20261223/alternating_degrees_and_arithmetic_matrices.py) · [English proof](#english)

<a id="main"></a>

## 1　小块实际坐标的整数多项式

在 [1882 第 1 节](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 的弱网主幂假设及早、后两段下，取满足该篇式 (1) 且 $T=m^{o(1)}$ 的任意尺度。写
$$
              g=\log M_0/\log T,\qquad
                 \nu=\log 2/\log((1+\sqrt3)/2).
$$
这里 $M_0=m^{1+o(1)}$，$g\to\infty$，后段的最小及最大宽度为 $h,H_*$，早段最大宽度为 $\tau$，有 $\tau/h,H_*\le\exp(-m^{1-o(1)})$。

**定理。** 取 [1883](1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#main) 的底块 $H$。任取其中点侧至少 $T^{5/2}$ 个点，令 $\xi$ 为这些点的实际仿射坐标表。存在
$$
       D\le g^{\nu+o(1)},\quad W=m^{1-o(1)},\qquad
                    P_1,\ldots,P_W\in\mathbb Z[\mathbf X]
$$
满足下列条件。每个 $P_j$ 总次数至多 $D$，系数绝对值之和至多 $\exp(CD)$，涉及至多 $2D$ 个坐标，且
$$
 \boxed{\quad h m^{-C D}\le |P_1(\xi)|,\qquad
       8|P_j(\xi)|\le |P_{j+1}(\xi)|,\qquad
       |P_W(\xi)|\le H_* m^{C D}.\quad}                             \tag{1}
$$
还可把每个标号的三个齐次分量作为变量，此时各多项式分别齐次，涉及至多 $D$ 个标号的 $3D$ 个分量，输入实际点时末分量取一。也可另选由线侧任意 $T^{5/2}$ 个标号起步的底块，输入改为割线的斜率和截距。全部结论都只涉及真实近似数据，无需任何精确画法。

<a id="raw"></a>

## 2　保留每个叉积的原始长度

用 1883 生成 $m^{3+o(1)}$ 个点。每步只取两个已知邻居，代表点用 $(x,y,1)^\top$，代表线用 $(-s,1,-b)^\top$。从种子起反复作叉积，始终保留所得列的三个分量原值。若一个树有 $d$ 片叶，则其三个输出为整系数齐次式，次数 $d$，每个系数绝对值之和至多 $2^{d-1}$。叶可重复，代入仿射常数后次数不增。

只在证明误差时按长度归一。记生成轮数为 $r=O(\log g)$。每个实际输入对的夹角正弦至少 $c/m$，因为是同行两点或同束两行。由实际关联误差 $O(\tau)$，归一叉积的射影误差每步至多扩大 $Cm$ 倍再加 $Cm\tau$。故每层误差至多 $m^{O(r+1)}\tau$，且生成时所用两列的夹角正弦始终至少 $c/(2m)$。逐树相乘，原始列的范数在
$$
                        [(c'/m)^{d-1},C^d]                         \tag{2}
$$
内，因初始范数在 $[1,C]$ 内。最终点可除末分量作仿射比较，末分量模与范数相差常数倍。最后只对三个原始点列取行列式，不实际作除法。把三棵树的总叶数以 $D=3\cdot 2^r$ 控制，仍有 $D\le g^{\nu+o(1)}$。行列式符合定理的次数、输入数与系数预算。

## 3　把后段弓高放入行列式

在生成的点标号中选 [1336 第 1 节](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main) 的倍增三元组。为明确这一步对现有早、后段的适用性，设标号数 $n=m^{3+o(1)}$。固定小 $\eta>0$。在后段只计这些标号，去掉少于 $m^{1-\eta/2}$ 项的行，仍有 $m^{4+o(1)}$ 面旗。每累计至少 $2n\lceil m^\eta\rceil$ 面旗结束一块，末尾丢掉不足的一块，整块数为 $m^{1-\eta+o(1)}$。一行的旗数至多 $m^{1+o(1)}$，故每整块计数不超过 $3n\lceil m^\eta\rceil$。

在一整块中略去每个标号的最初 $\lceil m^\eta\rceil$ 次出现，但保留其历史。取尚有至少一半项的行。设块首尾宽度为 $h_0,h_1$。对余项两端之弦，用 [1818 式 (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main)，半宽 $h_0/16$ 的带中至多 $m^{1-\eta+o(1)}$ 项，故还有带外点。由行宽控制取三元组的实际弓高绝对值在
$$
                             (h_0/16,h_1/50]
$$
内，连续整块之间倍率大于三。令 $\eta$ 充分慢地趋零，得到 $m^{1-o(1)}$ 组。将各点换成生成点的仿射列，横距至少 $1/(2m)$，弓高的变化为 $m^{O(r+1)}\tau=o(h)$。仿射行列式的模为端点横距乘弓高的模，再乘三个末分量的模即得原始行列式的模。由 (2)，每个读数与原弓高只差 $m^{O(D)}$ 倍。

每隔 $\lceil C_1 D\log m\rceil$ 组保留一组，取 $C_1$ 充分大，便得 (1)。因为 $D\le(\log m)^{O(1)}$，抽稀后仍有 $W=m^{1-o(1)}$ 项。$\square$

**稳定性。** 把 $\xi$ 的每个分量改动不超过 $h\exp(-m^\delta)$，其中 $0<\delta<1$ 固定，允许复扰动。次数与系数预算使每个读数的改变量至多 $\exp(O(D))h\exp(-m^\delta)=o(hm^{-CD})$。故同一批多项式仍给出至少四倍的逐项增长。

---

<a id="english"></a>

# Nearly a full power of successive doublings from a subpower block without division

## 1. Integer polynomials in actual coordinates of a small block

Use the weak-net exponent hypothesis and early and late stages of [Note 1882, Section 1](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#english). Take any scale satisfying (1) there with $T=m^{o(1)}$. Put
$$
               g=\log M_0/\log T,\qquad
                   \nu=\log 2/\log((1+\sqrt3)/2).
$$
Here $M_0=m^{1+o(1)}$, $g\to\infty$. The minimum and maximum late widths are $h,H_*$ and the maximum early width is $\tau$, with $\tau/h,H_*\le\exp(-m^{1-o(1)})$.

**Theorem.** Take the bottom block $H$ of [Note 1883](1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#english). Choose any $T^{5/2}$ or more of its point labels and let $\xi$ be their actual affine coordinate list. There exist
$$
        D\le g^{\nu+o(1)},\quad W=m^{1-o(1)},\qquad
                      P_1,\ldots,P_W\in\mathbb Z[\mathbf X]
$$
such that each $P_j$ has total degree at most $D$, sum of absolute coefficients at most $\exp(CD)$ and uses at most $2D$ coordinates, and
$$
 \boxed{\quad h m^{-C D}\le |P_1(\xi)|,\qquad
       8|P_j(\xi)|\le |P_{j+1}(\xi)|,\qquad
       |P_W(\xi)|\le H_*m^{C D}.\quad}                              \tag{1}
$$
Using all three homogeneous entries per label gives homogeneous polynomials on at most $D$ labels with $3D$ entries, evaluated with final component one at actual points. Alternatively select a block starting from any $T^{5/2}$ line labels and use secant slopes and intercepts. These assertions use actual approximate data and require no exact drawing.

## 2. Keeping the raw lengths of cross products

Use Note 1883 to generate $m^{3+o(1)}$ points, selecting two known neighbors per step. Represent points by $(x,y,1)^\top$ and lines by $(-s,1,-b)^\top$. Starting from the seeds take cross products without rescaling. For a tree with $d$ leaves each of the three outputs is an integer homogeneous polynomial of degree $d$ and sum of absolute coefficients at most $2^{d-1}$. Leaves may repeat. Substituting affine constants cannot increase degrees.

Normalize by length only to analyze errors. Write $r=O(\log g)$ for the number of rounds. Each pair of actual inputs has angular sine at least $c/m$, being two points on a row or two lines in a pencil. With actual incidence error $O(\tau)$ the normalized cross product multiplies the projective error by at most $Cm$ and adds at most $Cm\tau$. The errors stay below $m^{O(r+1)}\tau$ and the sine between the two columns used in each step stays at least $c/(2m)$. Multiplying through the tree, the raw column has norm in
$$
                              [(c'/m)^{d-1},C^d],                    \tag{2}
$$
since initial norms lie in $[1,C]$. The final point can be compared in affine coordinates by dividing by its last entry, of modulus comparable with the norm. Our polynomial is just the determinant of three raw point columns, with no division. Bound the total leaf count by $D=3\cdot2^r\le g^{\nu+o(1)}$. The degree, variable count and coefficient bounds follow.

## 3. Putting late chord deviations into the determinants

Use the doubling triples of [Note 1336, Section 1](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#english) among the generated point labels. To check applicability here, let $n=m^{3+o(1)}$ be their count. Fix small $\eta>0$. Count just these labels in the late stage and remove rows shorter than $m^{1-\eta/2}$, leaving $m^{4+o(1)}$ flags. End a block whenever at least $2n\lceil m^\eta\rceil$ flags have accumulated. Dropping the final incomplete block leaves $m^{1-\eta+o(1)}$ whole blocks. Each has at most $3n\lceil m^\eta\rceil$ flags since a row has at most $m^{1+o(1)}$.

Within a whole block skip the first $\lceil m^\eta\rceil$ appearances of each label while retaining the history. Choose a row still having at least half its entries. Write $h_0,h_1$ for the first and last widths of the block. By [Note 1818, (2)](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english), at most $m^{1-\eta+o(1)}$ remaining entries are in the strip of half-width $h_0/16$ about the chord of the remaining endpoints. Choose another point outside it. The row width then places the absolute chord deviation in
$$
                               (h_0/16,h_1/50].
$$
Consecutive blocks give ratios above three. Let $\eta$ tend to zero sufficiently slowly to obtain $m^{1-o(1)}$ triples. Replacing points by generated affine columns leaves horizontal spacing at least $1/(2m)$ and changes chord deviations by $m^{O(r+1)}\tau=o(h)$. The affine determinant has modulus equal to the horizontal endpoint separation times the absolute deviation. Multiply by the three last-entry moduli to get the raw determinant modulus. By (2) this reading differs from the original absolute deviation by a factor $m^{O(D)}$.

Retain one in every $\lceil C_1 D\log m\rceil$ triples for sufficiently large $C_1$ to get (1). Since $D\le(\log m)^{O(1)}$, this still leaves $W=m^{1-o(1)}$ readings. $\square$

**Stability.** Change each entry of $\xi$ by at most $h\exp(-m^\delta)$ for fixed $0<\delta<1$, allowing complex perturbations. Degree and coefficient bounds change each reading by at most $\exp(O(D))h\exp(-m^\delta)=o(hm^{-CD})$. The same polynomials still give at least fourfold successive growth.
