# 1977　另一端只取两条坐标线，省去三个实参数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端比较](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) · [读数表](1976_reading_one_of_two_affine_forms_or_their_quotient.md#main) · [有限核验](../experiments/handbook_20261223/endpoint_steps_and_pure_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　不取末端的混合偏导

在 [1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) 中平移起点为零，记终点为 $(u,v)$，$uv\ne0$，仍要求两端符号不同。写
$$
    P(X,Y)=\sum c_{ij}X^iY^j,\qquad
    P(u+X,v)=\sum b_i X^i,\qquad P(u,v+Y)=\sum d_j Y^j .
$$
设 $D\ge1$ 为次数上界。一份允许的读数为非零系数绝对值的乘积，指数为分子、分母有界的有理数，界只依赖 $D$。因而所有读法可以预先列出。下文 $\asymp$ 的两个常数也只依赖 $D$。

**定理。** 可以读 $|u|$ 或 $|v|$ 至固定倍数，或者有一个 $1\le n\le D$ 使
$$
             |u/v|\asymp |c_{0n}/c_{n0}|^{1/n}
                    \asymp |d_n/b_n|^{1/n}.                      \tag{1}
$$
在后一情形，分子分母均非零。这里不要求 [1974 式 (1)](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) 的整张有符号系数表结论。两种单端比值仍在同一阶。

<a id="corner"></a>

## 2　矩形的另两个角给出一份匹配

把 $c_{ij}$ 乘 $u^iv^j$ 组成矩阵 $M$，未出现的位置补零。置
$$
          H=100(D+1)2^D,\qquad K=H^4 .
$$
若某行或某列的最大非零项与次大非零项之比不超过 $K$，取两项原系数的模之比及相应次方根就能读 $|v|$ 或 $|u|$。对两张表 $b_i u^i,\ d_j v^j$ 也作这个判断。以下均按最大项模严格大于其他各项的 $K$ 倍处理。只有一个非零项时无需比较。

记 $A=\max_{ij}|M_{ij}|>0$。设 $d_j v^j$ 的最大项下标为 $n$，模为 $T$。这张表不能全零，否则 $P(u,Y)$ 恒零，$M$ 的每列和均为零，与非空列的独占性矛盾。对每个 $j$ 有
$$
             \sum_i M_{ij}=\sum_{\ell\ge j}
                             \binom{\ell}j (-1)^{\ell-j}d_\ell v^\ell .  \tag{2}
$$
当 $j\le n$，右侧模在 $[T/2,2^{D+1}T]$ 内。当 $j>n$，模至多 $H T/K$。非空列的和与列中最大项同号，模在其一半至两倍之间。因此 $T/4\le A\le H T$。由此可知
$$
         \{j:\max_i |M_{ij}|\ge A/H^2\}=\{0,\ldots,n\}.             \tag{3}
$$
事实上前 $n+1$ 列各有一项至少 $T/4\ge A/(4H)$，其余列每项至多 $2HT/K\le8HA/K$。交换两坐标，若 $b_i u^i$ 的最大项下标为 $m$，同一门槛下恰有第 $0,\ldots,m$ 行出现。

所有模至少 $A/H^2$ 的位置构成匹配，因同一行或列不能有两项达到该门槛。故 $m=n$。若 $n=0$，由 (2) 的 $j=0$ 及该匹配，$d_0$ 与 $c_{00}$ 同号，矛盾。

在第 $n$ 列设最大项的行号为 $i$。由 (2)，$|c_{in}u^i|\asymp |d_n|$。若 $i>0$ 就读出了 $|u|$，否则 $|c_{0n}|\asymp|d_n|$。第 $n$ 行同样读出 $|v|$ 或给出 $|c_{n0}|\asymp|b_n|$。最后 $|d_n v^n|\asymp A\asymp |b_n u^n|$，得 (1)。$\square$

**进一步的排除。** 上述证明在到达 (1) 以前，读长度只须两项模之比的一个根，根次数不超过 $D$。若匹配有 $i+j\ne n$ 的位置，由 $|c_{ij}u^iv^j|\asymp |d_n v^n|$ 以及 (1) 也能读出 $|v|$。故可要求仅留方向时所有大项恰在反对角线上。对这条反对角线由 (2) 还有
$$
             c_{n-j,j}u^{n-j}v^j
               =\binom nj(-1)^{n-j}d_n v^n +O(H A/K).
$$
确实 (2) 中除去主项的误差至多 $HT/K$，左边同列其余项的总模至多 $D A/K$。

<a id="cost"></a>

## 3　两张较小的锥表

在 [1975 式 (1)](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 中，$U$ 有两列 $U_1,U_2$。计算 $b_i$ 只需 $B$ 及 $U_1$，计算 $d_j$ 只需 $B$ 及 $U_2$。各列分开按一个非零分量归一，整列的尺度只在 $i$ 阶或 $j$ 阶给出一份公共幂次单位。每列归一后只有一个实参数。于是 [1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 标号端的参数数目可由 $2k$ 改为
$$
                            2(k-2)+1=2k-3 .
$$
这里给 $b_i$ 和 $d_j$ 各用一份锥，例外子表数相加。锥的选择数在局部公式数中相乘。零端仍使用原来的全部系数。允许读数的有理指数和项数有界，只增加有界种公共单位。因而 1976 的三类子表严格可加的范围扩展到
$$
                        p>\max\{d/2,d-k,2k-3\}.                    \tag{4}
$$
当 $k=3$ 时，标号端的费用指数为三。这一步改进的是读数的子问题计数。

---

<a id="english"></a>

# Two coordinate lines at the second endpoint save three parameters

## 1. No mixed derivatives at the second endpoint

Translate the first endpoint of [Note 1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) to zero. Let $uv\ne0$ and assume the signs at the endpoints differ. Use the tables
$$
 P(X,Y)=\sum c_{ij}X^iY^j,\qquad
 P(u+X,v)=\sum b_i X^i,\qquad P(u,v+Y)=\sum d_j Y^j .
$$
An allowed reading is a product of nonzero coefficient moduli to rational powers with numerators and denominators bounded in terms of the degree bound $D$. All comparisons below are up to factors depending only on $D$.

**Theorem.** The tables give an allowed reading of $|u|$ or $|v|$, or for some $1\le n\le D$ give
$$
                     |u/v|\asymp |c_{0n}/c_{n0}|^{1/n}
                                      \asymp |d_n/b_n|^{1/n}.
$$
This conclusion retains two separate quotient readings, without the full signed tensor assertion of Note 1974.

## 2. A matching from the other two corners

Form the matrix $M_{ij}=c_{ij}u^iv^j$, padding with zeros. Set $H=100(D+1)2^D$ and $K=H^4$. If in a row or column the largest and second largest nonzero moduli differ by a factor at most $K$, a root of the ratio of the two original coefficient moduli reads $|v|$ or $|u|$. Perform the same test on $b_i u^i$ and $d_j v^j$. Otherwise the largest modulus in each nonempty list exceeds every other modulus by a factor greater than $K$.

Let $A=\max_{ij}|M_{ij}|>0$. Let $n$ maximize $|d_j v^j|$ and write $T$ for its value. This list cannot vanish identically, as then $P(u,Y)=0$ and every column sum would be zero, contradicting dominance in a nonempty column. At the corner $(u,0)$,
$$
        \sum_i M_{ij}=\sum_{\ell\ge j}\binom\ell j(-1)^{\ell-j}d_\ell v^\ell.
$$
For $j\le n$ the right side has modulus in $[T/2,2^{D+1}T]$. For $j>n$ it has modulus at most $HT/K$. Each nonempty column sum has the sign of its largest term and modulus within a factor two of that term. Thus $T/4\le A\le HT$. Precisely the columns $0,\ldots,n$ contain an entry of modulus at least $A/H^2$. Indeed each such column has an entry of modulus at least $T/4\ge A/(4H)$, whereas all later entries are bounded by $2HT/K\le 8HA/K$. By symmetry precisely the rows $0,\ldots,m$ appear at this same threshold, where $m$ maximizes $|b_i u^i|$.

The positions above or at the threshold form a matching by row and column dominance. Hence $m=n$. If $n=0$, the zero-index column sum shows that $d_0$ and $c_{00}$ have the same sign, a contradiction.

Let $i$ be the maximizing row of column $n$. The corner identity gives $|c_{in}u^i|\asymp|d_n|$. If $i>0$ this reads $|u|$, and otherwise $|c_{0n}|\asymp|d_n|$. The last active row likewise reads $|v|$ or gives $|c_{n0}|\asymp|b_n|$. Finally $|d_n v^n|\asymp A\asymp|b_n u^n|$, proving the quotient assertion. $\square$

**Further exclusion.** Each length reading before reaching the quotient assertion needs only a root of a ratio of two moduli, of order at most $D$. For a matched entry with $i+j\ne n$, combine $|c_{ij}u^iv^j|\asymp|d_n v^n|$ with the quotient assertion to read $|v|$. Thus in the direction-only branch one may require the reverse permutation. The corner identity then gives
$$
        c_{n-j,j}u^{n-j}v^j=\binom nj(-1)^{n-j}d_n v^n+O(HA/K)
$$
by bounding the other terms on the two sides by $HT/K$ and $DA/K$.

## 3. Two smaller cone covers

In [Note 1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) the $b_i$ use $B$ and the first column of $U$, while the $d_j$ use $B$ and its second column. Normalize each column separately by one nonzero component. Only one parameter remains per column, with powers of the scale included among the common units. Each cover thus needs $2(k-2)+1=2k-3$ parameters. Add their exception counts and multiply the local formula counts. The zero-end table still uses all coefficients. The bounded set of rational powers only adds boundedly many unit combinations. The child ratios in [Note 1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#main) now have a strict summability range
$$
                        p>\max\{d/2,d-k,2k-3\}.
$$
For $k=3$ the label-end exponent is three. This improves the sublist cost for readings.
