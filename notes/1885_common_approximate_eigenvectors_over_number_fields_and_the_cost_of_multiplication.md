# 1885　一个共同近似特征向量需要多大的矩阵、数域和系数高度

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [整数行](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [无除法的读数](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) · [数域高度](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) · [有限核验](../experiments/handbook_20261223/alternating_degrees_and_arithmetic_matrices.py) · [English proof](#english)

<a id="main"></a>

## 1　数域上的线性形式，按秩付费

令 $K\subset\mathbb C$ 为次数 $d$ 的数域，选定这个嵌入。对有限数组 $A$ 写
$$
                h_+(A)=\sum_v w_v\log\max(1,\max_{ij}|A_{ij}|_v).
$$
用标准局部权 $w_v$ 和通常绝对值。这是把所有项和一放在一起算的一份绝对对数高度。

给任意 $Y\in\mathbb C^n$。设有限多行 $z\in K^n$ 的秩为 $r\ge1$，每行 $h_+(z)\le H$，在所选嵌入下至多有 $s$ 个非零项。所有 $|zY|$ 中正值的逐项至少翻倍序列长度满足
$$
        \boxed{\quad W\le C d r(1+H+\log(2s)).\quad}               \tag{1}
$$
允许 $Y$ 的分量超越，$n$ 可很大。

**证明。** 逐行欧氏范数至多 $B=\sqrt s\,\exp(dH)$。按 $|zY|$ 非降排序，每次秩增加时取一行 $z_j$，到旧复行空间的距离为 $b_j$。以 $V_j$ 记所取前 $j$ 行共轭转置的张成空间。置 $a_j=|z_jY|,\ v_j=B\|\operatorname{proj}_{V_j}Y\|,\ v_0=0$。第 $j$ 段（至下一次增秩之前）的读数在 $[a_j,v_j]$ 中。把左端改成 $c_j=\max(a_j,v_{j-1})$ 仍覆盖全部正读数，因为 $a_j$ 非降。新正交方向上的分量至多 $(a_j+v_{j-1})/b_j$，故 $v_j\le (3B/b_j)c_j$，略去 $v_j=0$ 的段。

$\prod b_j$ 为所取行的体积，至少为一个非零 $r$ 阶子式模。对其余各处用 Hadamard 界或超度量界，子式的 $h_+$ 至多 $rH+(r/2)\log s$，这里各行支撑的大小与嵌入无关。由乘积公式，$\prod b_j\ge\exp(-d r(H+\tfrac12\log s))$。因 $b_j\le B$，所有对数区间总长至多 $\sum_j\log(3B/b_j)$，即得 (1)。$\square$

<a id="matrix"></a>

## 2　无需矩阵彼此交换

在 [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 的底块和任意所选的种子标号上，以 $\xi_1,\ldots,\xi_n$ 为实际仿射分量。固定 $0<\delta<1$。给每个分量一张 $q$ 阶矩阵 $A_l$，同在数域 $K$ 内，令 $H=\max_l h_+(A_l)$。假定有**一个**复列 $u$ 满足
$$
          \|u\|_\infty=1,\qquad
              \|A_lu-\xi_l u\|_\infty\le h\exp(-m^\delta)
                                       \quad(1\le l\le n).         \tag{2}
$$
$h$ 是后段最小宽度。完全不要求 $u$ 在数域内，不要求矩阵正规、可对角化或交换。

**定理。** 若 $d(1+H+\log(2q))\le m^{\delta/2}$，则
$$
               \boxed{\quad d q(1+H+\log(2q))\ge m^{1-o(1)}.\quad} \tag{3}
$$
若把 (2) 的右侧换成 $m^{C_0(1+\log\log(4m))}\tau$，$C_0$ 固定、$\tau$ 为早段最大宽度，则 (3) 无需额外假设。特别地，在此精度下，即使以有理非交换矩阵和一个任意的隐向量来同时表示这些实数，系数整体位数为次幂时也需要至少 $m^{1-o(1)}$ 维。对底块规模这是超多项式的。

**证明。** 对 [1884 式 (1)](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 的每个 $P_j$，将每个单项式按任意次序代入矩阵，常数用单位阵，得 $P_j[A]$。取 $|u_b|=1$ 的同一位置，令 $z_j$ 为 $P_j[A]$ 的第 $b$ 行。

在原嵌入下各矩阵的无穷算子范数至多 $q\exp(dH)$，$|\xi_l|$ 有绝对常数上界。每个字从最右端开始，逐次把作用在 $u$ 上的矩阵换成相应标量，误差按左边尚存的矩阵乘积估计。因此
$$
     |z_j u-P_j(\xi)u_b|\le
         h\exp\big(-m^\delta+O(D(1+dH+\log(2q)))\big)
                                          =o(hm^{-CD}).              \tag{4}
$$
这里 $D\le(\log m)^{O(1)}$。在第二种精度下，为反设 (3) 不成立，过子列有左边的代价 $d q(1+H+\log(2q))\le m^{1-\eta}$，$\eta>0$ 固定。将 (4) 中的负项换成 $-m^{1-o(1)}$ 即可，不用 $\delta/2$ 的限制。

每一处分别取该多项式涉及的至多 $2D$ 张矩阵的最大项模与一的最大值。对总次数 $D$ 的乘积取其 $D$ 次幂。无穷处再付 $\exp(O(D))q^D$，有限处不另付。求和得
$$
                        h_+(z_j)\le 2D^2 H+O(D(1+\log(2q))).
$$
(4) 使 $|z_j u|$ 仍至少逐项翻倍。用 (1)，$s,r\le q$，便得
$$
       m^{1-o(1)}\le C d q(1+D^2 H+D\log(2q)).
$$
吸收 $D$ 的固定幂即证。$\square$

<a id="products"></a>

## 3　包括不结合的数值乘法表

给任意 $q$ 个复数 $u_1,\ldots,u_q$，其中有一项为一，允许在全体除去共同最大模以前给出。若每个种子坐标乘每个 $u_j$ 都能写成
$$
                    \xi_l u_j=\sum_{k=1}^q c_{ljk}u_k+e_{lj},
$$
系数在同一 $K$ 内、每个固定 $l$ 的系数表高度至多 $H$，而 $|e_{lj}|$ 至多定理的精度，则 (3) 适用。把全部 $u_j$ 同除最大模，误差不增，取 $A_l=(c_{ljk})_{jk}$ 即可。只规定这些乘法，不要求表内其他数也能相乘。即使所有表都给出，也无需这些**形式上的**乘法满足结合律。若只知道每项的高度至多 $B$，可用 $H\le q^2 B$。

这排除了把小块表示在一个低成本的近似乘法表中再恢复全图的可能。它没有说明此类低成本表示必定存在。第二问仍需排除更复杂的近似数据，或构造具有所需性质的表。

---

<a id="english"></a>

# Dimension, field degree and height for a common approximate eigenvector

## 1. Linear forms over a number field, paying by rank

Let $K\subset\mathbb C$ have degree $d$ with the indicated embedding. For a finite array $A$ put
$$
                 h_+(A)=\sum_v w_v\log\max(1,\max_{ij}|A_{ij}|_v)
$$
using standard local weights and absolute values. This is one absolute logarithmic height for all entries together with one.

Let $Y\in\mathbb C^n$ be arbitrary. Take finitely many rows $z\in K^n$ of rank $r\ge1$, each with $h_+(z)\le H$ and at most $s$ nonzero entries. A sequence among the positive $|zY|$ with at least successive doubling has length
$$
          \boxed{\quad W\le C d r(1+H+\log(2s)).\quad}              \tag{1}
$$
Entries of $Y$ may be transcendental and $n$ may be large.

**Proof.** Row norms are at most $B=\sqrt s\,\exp(dH)$. Scan in increasing order of $|zY|$, retaining a row $z_j$ each time the rank increases. Write $b_j$ for its distance to the old complex row space and $V_j$ for the span of the conjugate transposes of the first $j$ retained rows. Put $a_j=|z_jY|,\ v_j=B\|\operatorname{proj}_{V_j}Y\|,\ v_0=0$. Until the next increase readings are in $[a_j,v_j]$. Raising the left endpoint to $c_j=\max(a_j,v_{j-1})$ still covers all positive readings since $a_j$ is nondecreasing. The component along the new orthogonal direction has magnitude at most $(a_j+v_{j-1})/b_j$, so $v_j\le(3B/b_j)c_j$. Skip intervals with $v_j=0$.

The product $\prod b_j$ is the row volume, at least the modulus of a nonzero minor of order $r$. By Hadamard or the ultrametric inequality at each place, the minor has $h_+$ at most $rH+(r/2)\log s$, since supports do not change under embeddings. The product formula gives $\prod b_j\ge\exp(-d r(H+\tfrac12\log s))$. Since $b_j\le B$, the logarithmic intervals have total length at most $\sum_j\log(3B/b_j)$. This proves (1). $\square$

## 2. No commutation required

Use the bottom block and any allowed seed labels of [Note 1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#english), with actual affine entries $\xi_1,\ldots,\xi_n$. Fix $0<\delta<1$. For each entry take a matrix $A_l$ of size $q$ over the same number field $K$, with $H=\max_l h_+(A_l)$. Suppose **one** complex vector $u$ satisfies
$$
           \|u\|_\infty=1,\qquad
             \|A_lu-\xi_l u\|_\infty\le h\exp(-m^\delta)
                                      \quad(1\le l\le n).           \tag{2}
$$
Here $h$ is the minimum late width. The vector need not lie in the field. The matrices may be nonnormal, nondiagonalizable and noncommuting.

**Theorem.** If $d(1+H+\log(2q))\le m^{\delta/2}$ then
$$
               \boxed{\quad d q(1+H+\log(2q))\ge m^{1-o(1)}.\quad} \tag{3}
$$
Replacing the tolerance in (2) by $m^{C_0(1+\log\log(4m))}\tau$ for fixed $C_0$ and early maximum width $\tau$ removes the extra hypothesis in (3). In particular, at this precision even rational noncommuting matrices with an arbitrary hidden vector require dimension at least $m^{1-o(1)}$ at subpower coefficient height. This is superpolynomial in the size of the block.

**Proof.** For each $P_j$ in Note 1884, (1), substitute the matrices in any order in each monomial, using the identity for constants, obtaining $P_j[A]$. Fix one index $b$ with $|u_b|=1$ and let $z_j$ be row $b$ of $P_j[A]$.

At the chosen embedding the infinity operator norms are at most $q\exp(dH)$ and the $|\xi_l|$ are absolutely bounded. In each word start on the right, replacing the matrix acting on $u$ by the corresponding scalar and bounding the error by the remaining product on the left. Therefore
$$
     |z_j u-P_j(\xi)u_b|\le
           h\exp\big(-m^\delta+O(D(1+dH+\log(2q)))\big)
                                                =o(hm^{-CD}).        \tag{4}
$$
Here $D\le(\log m)^{O(1)}$. At the second tolerance, if (3) failed we could pass to a subsequence with $d q(1+H+\log(2q))\le m^{1-\eta}$ for some fixed $\eta>0$. Replace the negative term of (4) by $-m^{1-o(1)}$ without needing the condition involving $\delta/2$.

At each place take the maximum of one and the moduli of entries of the at most $2D$ matrices used by the polynomial. Raise to the power $D$ to bound products. At infinity pay another $\exp(O(D))q^D$, with no extra cost at finite places. Summing gives
$$
                         h_+(z_j)\le2D^2 H+O(D(1+\log(2q))).
$$
By (4) the $|z_j u|$ still at least double. Apply (1) with $s,r\le q$ to get
$$
             m^{1-o(1)}\le C d q(1+D^2 H+D\log(2q)).
$$
Absorb fixed powers of $D$ to conclude. $\square$

## 3. Nonassociative numerical multiplication tables

Take any $q$ complex numbers $u_1,\ldots,u_q$ including one entry equal to one before normalization. Suppose the products with seed coordinates can be written
$$
                   \xi_l u_j=\sum_{k=1}^q c_{ljk}u_k+e_{lj},
$$
with coefficients in a common $K$, coefficient array height at most $H$ for each fixed $l$, and errors bounded by the tolerance in the theorem. Then (3) applies. Divide all $u_j$ by the largest modulus without increasing the error and take $A_l=(c_{ljk})_{jk}$. Only these products are needed. Other entries need not be multipliable, and even a full **formal** multiplication table need not satisfy associativity. For individual coefficient height at most $B$ use $H\le q^2 B$.

This excludes representing the block in a low-cost approximate multiplication table before recovering the full configuration. It gives no existence assertion for low-cost tables. Question 2 still requires excluding more complex approximate data or constructing tables with the requisite properties.
