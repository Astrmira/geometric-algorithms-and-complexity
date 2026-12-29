# 1886　早段小块的近似多项式关系，秩不能过满也不能过早稳定

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [底块读数](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) · [矩阵代价](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#matrix) · [有限核验](../experiments/handbook_20261223/alternating_degrees_and_arithmetic_matrices.py) · [English proof](#english)

<a id="main"></a>

## 1　可由整数矩阵直接检查的条件

取 [1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 的种子表 $\xi$ 及 $D,g$，变量数 $n\le C T^3$。记 $v_s(\xi)$ 为次数至多 $s$ 的全部单项式列，含一，长度 $N_s=\binom{n+s}s$。固定 $\eta>0$ 及 $C_0$。将任意多条整系数近似关系作为矩阵行，每行 $R$ 满足
$$
               |R v_s(\xi)|\le m^{C_0(1+\log\log(4m))}\tau .        \tag{1}
$$
其中可有任意形式的关系，输入时无须知道多少个公共精确零点。取一组行基 $R_1,\ldots,R_l$，记
$$
             Q=1+\sum_{i=1}^l \log (2+\|R_i\|_1),
                      \qquad r=N_s-l .
$$
假设 $1\le s\le D,\ Q\le m^{1-\eta}$，令 $j=\lceil D/s\rceil$。

**定理 1。** 必有 $r\ge1$ 且
$$
                       \boxed{\quad Q\binom{r+j-1}{j}
                                          \ \ge\ m^{1-o(1)} .\quad}  \tag{2}
$$
例如在 $s=o(g)$ 时 $N_s=m^{o(1)}$。只要各行对数系数和均为 $m^{o(1)}$，就自动有 $Q=m^{o(1)}$，故
$$
                      \log r\ge (1-o(1))\log m/j .                  \tag{3}
$$
这里用的是 $\binom{r+j-1}{j}\le r^j$。可以让 $g\to\infty$ 充分慢，使 $D=(\log m)^{o(1)}$ 作为上界成立。

**证明。** 选可逆 $l$ 阶子式 $A$，把其余 $r$ 列对应的实际单项式组成 $Y$。由 Cramer 法则存在整矩阵 $U$ 和非零整数 $b=\det A$，满足
$$
       \|b v_s(\xi)-U Y\|_\infty
                    \le \exp(O(Q))m^{C_0(1+\log\log(4m))}\tau,
            \qquad |b|,\ \max_i\|U_{i,*}\|_1\le\exp(O(Q)).          \tag{4}
$$
确实对新列求和时可先取原余列部分的行绝对值和，再用余子式按其各行的范数相乘估计。对自由列用 $b$ 倍单位阵，空基取 $b=1$。常数单项式为一，故 $r=0$ 不可能。

把每个 $P_i$ 的每个单项式拆成 $j$ 个不超过 $s$ 次的单项式，空位以一补齐。用 (4) 逐项代入，得到 $Y$ 的 $j$ 次齐次整系数多项式 $G_i$，对数系数和至多 $O(D+jQ)$，且
$$
         |b^jP_i(\xi)-G_i(Y)|\le
                \exp(O(D+jQ))m^{C_0(1+\log\log(4m))}\tau .
$$
估计误差时各因子可用 $|b|\exp(O(s))$ 加上 (4) 中的误差为界。因 $D,j\le(\log m)^{O(1)},\ \tau/h\le\exp(-m^{1-o(1)})$，右端为 $o(hm^{-CD})$。注意所有读数用的是**同一个** $b^j$。故 $|G_i(Y)|$ 仍逐项翻倍。把齐次单项式当成一个列向量，用 [1885 式 (1)](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#main) 或 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) 的整数行引理。整数行的欧氏范数至多 $\exp(O(D+jQ))$，无需再付列数的对数，用秩上界 $\binom{r+j-1}{j}$ 即得 (2)。$\square$

<a id="flat"></a>

## 2　最高次列不能全部消去

**定理 2。** 仍用同一矩阵。若最高次为 $s$ 的各列在关系矩阵中线性无关，即可以把所有 $s$ 次单项式同时消成低次项，则
$$
                       \boxed{\quad r Q\ge m^{1-o(1)}.\quad}       \tag{5}
$$
特别在 $s=o(g)$ 及各行对数系数和为次幂时，最高次列必线性相关。等价地，有一个非零的齐次顶层向量，低次位置补零后被全部关系行消去。

**证明。** 将所有最高次列扩成列基，再用 (4)。这样 $Y$ 各分量次数至多 $s-1$，每个 $\xi_lY_j$ 都是 $v_s$ 中的一项。因此取 $U/b$ 的相应各行给出 $r$ 阶有理矩阵 $A_l$，使
$$
          \|A_lY-\xi_lY\|_\infty
                    \le \exp(O(Q))m^{C_0(1+\log\log(4m))}\tau .
$$
由 (4) 的常数项知 $\|Y\|_\infty\ge\exp(-O(Q))$，除去其范数后保持同阶。因同一分母，各 $h_+(A_l)=O(Q)$。若 (5) 失败，过子列 $r Q\le m^{1-\gamma}$，$\gamma>0$ 固定。按 [1885 第 2 节](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#matrix) 的逐字乘积估计，全部误差仍至多 $\exp(m^{1-\gamma+o(1)})\tau=o(hm^{-CD})$，而每个输出行的高度为 $O(D^2 Q+D\log(2r))$。故 (1) 的线性形式估计要求 $r(Q+\log(2r))\ge m^{1-o(1)}$，矛盾。$\square$

**低次消元的限制。** 若某批方程在 $\xi$ 的残差为 $O(\tau)$，乘以单项式后仍满足 (1) 就可以把这些乘积全部列入，行数本身不计费。例如种子是实际仿射点时，可用同行三点行列式及其单项式倍数。定理 2 也允许加入不由原方程显式生成的近似关系。顶层向量只是线性方程组的解，不要求它是一个点的单项式列。由它推出新的精确点线画法仍缺步骤。

---

<a id="english"></a>

# Rank and failure of early stabilization for approximate polynomial relations on one early block

## 1. A condition on an integer matrix

Use the seed list $\xi$ and $D,g$ of [Note 1884](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#english) with $n\le C T^3$ variables. Write $v_s(\xi)$ for the column of monomials of degree at most $s$ including one, of length $N_s=\binom{n+s}s$. Fix $\eta>0$ and $C_0$. Take an arbitrary number of integer relations as matrix rows, each satisfying
$$
              |R v_s(\xi)|\le m^{C_0(1+\log\log(4m))}\tau .         \tag{1}
$$
The relations may have any form. No prior count of common exact zeros is needed. Choose a row basis $R_1,\ldots,R_l$ and write
$$
                 Q=1+\sum_{i=1}^l\log(2+\|R_i\|_1),
                       \qquad r=N_s-l .
$$
Assume $1\le s\le D,\ Q\le m^{1-\eta}$ and put $j=\lceil D/s\rceil$.

**Theorem 1.** We have $r\ge1$ and
$$
                   \boxed{\quad Q\binom{r+j-1}{j}
                                           \ge m^{1-o(1)} .\quad}    \tag{2}
$$
For instance $s=o(g)$ gives $N_s=m^{o(1)}$. Subpower logarithmic coefficient sums per row then imply $Q=m^{o(1)}$, giving
$$
                     \log r\ge (1-o(1))\log m/j .                   \tag{3}
$$
Here $\binom{r+j-1}{j}\le r^j$. Taking $g\to\infty$ sufficiently slowly allows a bound $D\le(\log m)^{o(1)}$.

**Proof.** Take an invertible minor $A$ of order $l$ and collect the actual monomials corresponding to the remaining $r$ columns into $Y$. Cramer's rule gives an integer matrix $U$ and a nonzero integer $b=\det A$ with
$$
      \|b v_s(\xi)-U Y\|_\infty
                   \le \exp(O(Q))m^{C_0(1+\log\log(4m))}\tau,
       \qquad |b|,\ \max_i\|U_{i,*}\|_1\le\exp(O(Q)).               \tag{4}
$$
Indeed, when summing over new columns first take the absolute row sums of the original free part and bound the cofactors by products of the other row norms. On free coordinates use $b$ times the identity. For an empty basis take $b=1$. The constant monomial excludes $r=0$.

Split each monomial in each $P_i$ into $j$ monomials of degree at most $s$, padding with ones. Substitute (4) to obtain degree-$j$ homogeneous integer polynomials $G_i$ in $Y$ of logarithmic coefficient sum at most $O(D+jQ)$ and
$$
       |b^jP_i(\xi)-G_i(Y)|\le
                   \exp(O(D+jQ))m^{C_0(1+\log\log(4m))}\tau .
$$
For the error bound each factor costs at most $|b|\exp(O(s))$ plus the error in (4). Since $D,j\le(\log m)^{O(1)}$ and $\tau/h\le\exp(-m^{1-o(1)})$, the right side is $o(hm^{-CD})$. All readings carry the **same** factor $b^j$, so the $|G_i(Y)|$ still double successively. Regard the homogeneous monomials as a column and apply [Note 1885, (1)](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#english) or the integer row lemma of [Note 1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Euclidean row norms are at most $\exp(O(D+jQ))$, so there is no further cost for the logarithm of the column count. Use rank at most $\binom{r+j-1}{j}$ to obtain (2). $\square$

## 2. The top columns cannot all be eliminated cheaply

**Theorem 2.** For the same matrix, suppose the columns indexed by degree exactly $s$ are linearly independent, so all top monomials can be eliminated simultaneously in favor of lower ones. Then
$$
                       \boxed{\quad r Q\ge m^{1-o(1)}.\quad}       \tag{5}
$$
In particular for $s=o(g)$ and subpower logarithmic coefficient sums per row the top columns must be dependent. Equivalently, there is a nonzero vector supported in the top homogeneous layer annihilated by every relation row.

**Proof.** Extend all top columns to a column basis before using (4). Then the entries of $Y$ have degree at most $s-1$ and each $\xi_lY_j$ occurs in $v_s$. Thus appropriate rows of $U/b$ give rational matrices $A_l$ of size $r$ with
$$
       \|A_lY-\xi_lY\|_\infty
                \le \exp(O(Q))m^{C_0(1+\log\log(4m))}\tau .
$$
The constant entry in (4) implies $\|Y\|_\infty\ge\exp(-O(Q))$, so normalization preserves the form of the bound. The common denominator gives $h_+(A_l)=O(Q)$. If (5) failed, pass to a subsequence with $r Q\le m^{1-\gamma}$ for some fixed $\gamma>0$. By the word evaluation estimate of Note 1885, Section 2, the final errors are still at most $\exp(m^{1-\gamma+o(1)})\tau=o(hm^{-CD})$ and each output row has height $O(D^2Q+D\log(2r))$. The linear form estimate in Note 1885, (1), then requires $r(Q+\log(2r))\ge m^{1-o(1)}$, a contradiction. $\square$

**Limitation of low-degree elimination.** For equations with residual $O(\tau)$ at $\xi$, include all monomial multiples still satisfying (1), with no cost for the number of rows itself. For actual affine point seeds this includes determinants of triples in a row and their monomial multiples. Theorem 2 permits adding approximate relations with no explicit derivation from the original equations. The top vector is only a solution of linear equations. It need not be an evaluation column at a point, and extracting an exact incidence drawing remains open.
