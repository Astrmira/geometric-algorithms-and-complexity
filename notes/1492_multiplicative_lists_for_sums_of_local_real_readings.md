# 1492　两端局部实读数相加，列数不进入精度界

2026-12-25 UTC · 手册第 2 问 · [首个非零位置](1491_leading_positions_of_sums_of_subspaces.md#english) · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [乘积表](1404_multiplicative_lists_for_low_rank_matrices_and_a_conditional_weak_net_bound.md#english) · [English proof](#english)

<a id="main"></a>
## 1　允许每一项使用不同的有理系数

共有 $M\ge2$ 行，列数任意有限。行 $i$ 附 $a$ 个实数 $x_i$，列 $j$ 附 $b$ 个实数 $y_j$。$a,b$ 固定。要读的数为
$$
            d_{ij}=p_{ij}\cdot x_i+q_{ij}\cdot y_j .
$$
系数逐项任选，每个分子绝对值和正分母都至多 $2^H$，$H\ge1$。没有要求矩阵秩小。实参数可以任意接近彼此，且不限位数。

**定理。** 给定 $\gamma>0$，能给每行常数个正数、每列 $O_{a,b,\gamma}(M^\gamma)$ 个正数，使每个非零项都能在两张表中各取一数 $u,v$ 满足
$$
             \left|\log_2\frac{|d_{ij}|}{uv}\right|
                          \le C_{a,b} M(H+\log_2 M).                \tag{1}
$$
其中一项可取为一。若非零读数的绝对值可分成若干组，任意两组之间所有比值以大除小都至少为 $2^{C_{a,b} M(H+\log M)+1}$ ，每组内的比至多二，精度可取二。具体分离条件见下文推论 2。

证明先在每列按绝对值从小到大选至多 $b$ 个主项，消去该列所带的实数。若留下的数没有解释原读数，该列的主项就能解释。否则只剩 $aM$ 维空间中的有理读数。把有理读数按大小选基，反过来读第一个非零位置即可用 1491。第一步避免了列数进入右侧。

## 2　适用范围

在秩分解 $\sum_k r_{ik}s_{kj}$ 中，若每个乘积至少一端是 $H$ 位有理数，可逐项把另一端放在对应的行或列上，即得 (1)。还允许行、列整体各乘一个任意非零实数。对一般实矩阵，两端可同时含任意精度的实数。此处没有处理这种相乘，也没有在 (1) 中取得与 $M$ 无关的常数精度。

<a id="english"></a>
# Multiplicative lists for sums of local real readings

**Abstract.** A matrix entry is a rational linear combination of bounded lists of real numbers at its two endpoints. Coefficients may differ at every position. We give a constant number of scales to each row and an arbitrarily small power of the row count to each column. The logarithmic error is bounded by the row count times a constant multiple of the sum of the bit bound and the logarithm of that count. Elimination at each column removes the number of columns from this estimate.

## 1. Statement

Take $M\ge2$ rows and any finite number of columns. Let $x_i\in\mathbb R^a$, $y_j\in\mathbb R^b$ be arbitrary and write
$$
              d_{ij}=p_{ij}\cdot x_i+q_{ij}\cdot y_j.              \tag{1}
$$
All coefficients are rational with numerators of absolute value and positive denominators at most $2^H$, $H\ge1$. Only a subset of the entries need be prescribed.

**Theorem 1.** For fixed $a,b\ge1$ and $\gamma>0$ there are positive lists of length $O_{a,b,\gamma}(1)$ at each row and $O_{a,b,\gamma}(M^\gamma)$ at each column. For every nonzero specified entry one of its two lists contains a number $w$ with
$$
               |\log_2(|d_{ij}|/w)|\le E,
            \qquad E=C_{a,b} M (H+\log_2 M).                     \tag{2}
$$
All numbers used as $w$ can be taken from the nonzero absolute specified readings. Adjoining the number one to each list gives a multiplicative representation. With arbitrary nonzero row and column rescalings apply the corresponding absolute rescalings to the multiplicative lists.

**Corollary 2.** If any two absolute nonzero readings have ratio, larger over smaller, either at most $C\ge1$ or greater than $2^E$, the lists have accuracy factor $C$. In particular this applies to groups of readings within factor two of each other with every cross-group ratio greater than $2^E$ in the larger direction.

Theorem 1 includes fixed-length sums of products $r_{ik}s_{kj}$ when each product has at least one coefficient of the indicated rational height. Assign the other endpoint as the real parameter for that term. No rank bound on the matrix in (1) is needed.

## 2. Removing the column parameters

Regard $X=(x_1,\ldots,x_M)$ as a single vector. For a fixed column, scan the specified positions in nondecreasing order of absolute reading, including zeros. Select a position if its $q_{ij}$ increases the span of the previously selected ones. There are at most $b$ selected positions. Put the nonzero absolute selected readings on this column.

For every position express its $q_{ij}$ using only selected rows $s$ up to and including that step, with coefficients $\alpha_s$. Use the identity for a selected position. All coefficients have numerator and denominator bounded by $2^{O_b(H)}$ by clearing denominators and using a nonsingular minor. Inserting the $p$-vectors into the corresponding blocks of $\mathbb R^{aM}$, put
$$
       w_{ij}=p_{ij}^{[i]}-\sum_s\alpha_s p_{sj}^{[s]},\qquad
       D_{ij}=w_{ij}\cdot X=d_{ij}-\sum_s\alpha_s d_{sj}.
$$
The first term lies in a fixed $a$-dimensional row space and the subtracted term lies in the span of the at most $b$ selected vectors of this column. Every $w_{ij}$ has at most $a(b+1)$ nonzero coordinates and can be multiplied by an integer in $[1,2^{O_{a,b}(H)}]$ to give an integer vector of norm at most $2^{O_{a,b}(H)}$.

We have $|D_{ij}|\le 2^{O_{a,b}(H)}|d_{ij}|$. If $0<|d_{ij}|$ and $|D_{ij}|<|d_{ij}|/2$, some selected reading has magnitude between $2^{-O_{a,b}(H)}|d_{ij}|$ and $|d_{ij}|$ by the triangle inequality. This is already covered. Keep only positions with
$$
                 0<|d_{ij}|/2\le |D_{ij}| .
$$
The estimate in the other direction still holds.

## 3. A common ordered basis

Scan all remaining $w_{ij}$ in nondecreasing order of $|D_{ij}|$. Retain a vector whenever the span increases. Write the resulting basis as $z_1,\ldots,z_r$, $r\le aM$. If there are no remaining positions we are done. Extend it to a basis of the full row parameter space and represent vectors in that basis in reverse order.

A retained or unretained $w_{ij}$ has a last nonzero coefficient, say at $z_k$ in the original order. All the basis vectors it uses were scanned no later than $w_{ij}$. The coefficients have absolute value at most $2^{O_{a,b}(rH)}$. Indeed scale the basis rows and the target separately to integer rows as above. In a nonsingular $r$-column minor the denominator has absolute value at least one and the numerator is at most the product of the row norms by Hadamard's inequality. Undoing the scalings costs at most one further factor $2^{O_{a,b}(H)}$. Thus
$$
       0<|z_k\cdot X|\le|D_{ij}|
          \le r\,2^{O_{a,b}(rH)}|z_k\cdot X| .
$$

By Theorem 1 of Note 1491 applied to the transformed row and column spaces, the first nonzero position in reverse order is present at one endpoint, with the stated list lengths. Choose the degree parameter there so that $3/(h+1)\le\gamma$. At position $k$ store the absolute original reading of the entry that supplied $z_k$. Its ratio to $|z_k\cdot X|$ is within $2^{O_{a,b}(H)}$ by Section 2. Discard unused positions in the extension of the basis. This proves (2) after increasing $C_{a,b}$. Corollary 2 follows because the stored readings are actual absolute values. $\square$

The approximation in (2) permits a polynomial error on the logarithmic scale for polynomial coefficient bit bounds. A constant-factor estimate for all real low-rank matrices would be stronger in both the class of inputs and the precision.
