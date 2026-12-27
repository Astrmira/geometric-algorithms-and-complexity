# 1820　横纵坐标同时移动时，首次弯曲需要多少斜率系数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [关联上的秩界](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) · [固定横坐标的提升](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [核验](../experiments/handbook_20261223/vertical_ranks_and_paired_motions.py) · [English proof](#english)

<a id="main"></a>

设 $N$ 个标号，$J$ 条分层的行，共 $I>0$ 次出现。每行内基准横坐标 $x_p$ 互异。记 $Z=\lceil\log_2(4I)\rceil$，$b_p$ 为标号 $p$ 在同一层出现次数的最大值。统一设一行到自己所在层时，所规定的纵向读数与 $x_p$ 组成的点中，每条直线至多含 $B$ 项。

## 1　每层任意给两个运动分量

给每行一个实数 $s_r$，每步给标号任意实向量 $(u_i(p),v_i(p))$。第 $\ell$ 层的行要求
$$
                 v_i(p)-s_r u_i(p)
$$
在 $i<\ell$ 时是 $x_p$ 的仿射函数，在 $i=\ell$ 时满足上述 $B$ 限制。不同行的仿射函数独立。这包括对直线 $y=s_rx+b_r$ 的点和线同时作一阶运动，允许直线各有斜率变化和截距变化。这里各次一阶检验相对同一份基准坐标。

**推论 1。**
$$
                   I\ll J(Z^8+BZ^5)+ Z^7\sum_p b_p .                        \tag{1}
$$
确实，用各次读数作 [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) 的旗坐标。固定 $p$ 后是 $s_r$ 的一次式，故 $r_p(D)\le D+1$。这一步允许两坐标同时移动，$u_i$ 本身在行上没有仿射要求。

## 2　逐次累积的运动

再给每点一对实形式幂级数 $X_p(T),Y_p(T)$，$X_p(0)=x_p$。对第 $\ell$ 层行给任意斜率级数 $s_r(T)$ 和截距级数 $a_r(T)$。允许共用的一列阶数 $1\le n_1<\cdots<n_L$ 任意稀疏。要求
$$
           Y_p(T)-s_r(T)X_p(T)-a_r(T)=O(T^{n_\ell})                         \tag{2}
$$
对该行各点成立，即低于 $n_\ell$ 阶的系数都为零。以 $T^{n_\ell}$ 的系数作本层读数。只给至 $n_\ell-1$ 阶的斜率已足够，因为再改 $n_\ell$ 阶只给读数加一个 $x_p$ 的仿射函数。

固定 $p$，对经过它的行收集斜率系数向量
$$
                    S_r=([T^j]s_r)_{0\le j<n_L}.
$$
本行从 $n_\ell$ 阶起的系数可任意补齐。可在每个点独立选补法。令 $H_p(D)$ 是次数至多 $D$ 的实多项式在这些向量上的求值秩，可取所有补法中的最小值。

**推论 2。** 绝对常数 $C$ 下，
$$
       I\le CJ(Z^8+BZ^5)+CZ^2\sum_p b_p\,H_p(\lceil C Z^5\rceil).             \tag{3}
$$
**证明。** 在旗 $(p,r)$ 上取
$$
 Z_i(p,r)=[T^{n_i}]Y_p-
                  \sum_{j=0}^{n_i-1}[T^j]s_r\,[T^{n_i-j}]X_p .
$$
对 $i<\ell$，由 (2) 这是 $[T^{n_i}]a_r+x_p[T^{n_i}]s_r$，关于 $x_p$ 仿射。在 $i=\ell$ 时它与本层读数相差一个仿射函数。更晚的坐标无约束。对固定 $p$，每个 $Z_i$ 是补齐向量的仿射函数，故求值秩至多 $H_p(D)$，用 1819 即得。$\square$

**量级。** 在 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 所需的数量级 $N,J=m^{h+o(1)},\ I=m^{h+1+o(1)}$ 下，$h>0$ 固定。若 $B\le m^{1-\eta}$，$\eta>0$ 固定，$\max b_p\le m^{o(1)}$，则第 1 节的方案不可能。对第 2 节，若每点总度至多 $m^{1+o(1)}$，则至少 $m^{h-o(1)}$ 个点有
$$
                    H_p(\lceil C Z^5\rceil)\ge m^{1-o(1)} .                \tag{4}
$$
事实上 (3) 迫使秩和为 $m^{h+1-o(1)}$，而每项至多为该点总度数。对 (4) 中各点，即使只看该点且自由补尾，系数向量所张仿射空间的维数也至少为
$$
                 (1/4-o(1))\frac{\log m}{\log\log m}.                      \tag{5}
$$
因为维数为 $k$ 时秩至多 $\binom{D+k}{k}$，$D=O((\log m)^5)$。若 $k\le c\log m/\log\log m$，由单调性在端点用 $(e(D+k)/k)^k$，其对数至多 $(4c+o(1))\log m$。

还有一个容许大线性维数的限制。若同点的斜率系数向量可由固定 $d$ 个实参数以共同分母的次数 $E_p$ 的有理式给出（分母在所用参数处非零），则
$$
                        H_p(D)\le\binom{D E_p+d}{d}.
$$
将每面旗的求值行乘以其分母的 $D$ 次方，再数单项式即可。因此 (4) 迫使这些点的 $E_p\ge m^{1/d-o(1)}$。尤其不允许每个点的所有斜率系数只是一个参数的低次多项式，即使可按点更换参数化。

## 3　能用于小实参数的范围

若 (2) 来自收敛幂级数，一行的低阶系数均仿射，第一个不共线读数所在阶给出实际三点行列式的首项。具体地，从纵列减去 $s_r(T)X_p(T)+a_r(T)$，再取 $T^{n_\ell}$ 系数，所得就是 $x_p$ 与本层读数构成的三点行列式。故同一有限表上所有首项非零的三点组，在充分小的正参数处同时保持首项的符号和阶数。

一般实点表上的相差很大的三角形面积未必来自这样的级数模型。这里排除了两种生成办法，未将任意小的实误差当作精确为零，也未从 (3) 单独推出一般弱网的上界改进。

---

<a id="english"></a>

# Moving both coordinates and the cost of varying slope jets

There are $N$ sites and $J$ layered rows with $I>0$ incidences, $Z=\lceil\log_2(4I)\rceil$. Let $b_p$ be the largest number of rows through $p$ in one layer. The base abscissae $x_p$ are distinct along each row. At the row's own layer, we require that the graph of its specified reading against $x_p$ have at most $B$ entries on any line.

**Paired first-order tests.** Fix one real $s_r$ per row and arbitrary real vectors $(u_i(p),v_i(p))$ per site and step. On a layer $\ell$ row suppose $v_i(p)-s_r u_i(p)$ is affine in $x_p$ for $i<\ell$ and meets the stated $B$ condition at $i=\ell$. This includes independent infinitesimal motions of points and lines relative to a common base drawing. Then
$$
                        I\ll J(Z^8+BZ^5)+Z^7\sum_p b_p .
$$
Use these readings as coordinates in [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#english). At each site the vector is affine in $s_r$, so degree $D$ evaluation rank is at most $D+1$. The horizontal motions themselves need not be affine on any row.

**Accumulated motions.** Let $X_p(T),Y_p(T)$ be real formal series with $X_p(0)=x_p$. Take any orders $1\le n_1<\cdots<n_L$. For each layer $\ell$ row allow slope and intercept series $s_r(T),a_r(T)$ with
$$
                 Y_p-s_r X_p-a_r=O(T^{n_\ell})
$$
at its entries. The coefficient at $n_\ell$ is its reading. At each site collect the vectors of slope coefficients at orders $0,\ldots,n_L-1$ of incident rows. Complete all entries from order $n_\ell$ onward arbitrarily, even separately at each site. Let $H_p(D)$ be the minimum degree $D$ polynomial evaluation rank over these completions. Then
$$
      I\le CJ(Z^8+BZ^5)+CZ^2\sum_p b_p H_p(\lceil C Z^5\rceil).
$$
Indeed use the coordinates
$$
             Z_i=[T^{n_i}]Y_p-\sum_{j=0}^{n_i-1}[T^j]s_r\,[T^{n_i-j}]X_p.
$$
For $i<\ell$ this equals $[T^{n_i}]a_r+x_p[T^{n_i}]s_r$. At $i=\ell$ it differs from the specified reading by an affine function. Later values are unrestricted. At fixed $p$ the vector is affine in the completed slope vector, so 1819 applies.

With $N,J=m^{h+o(1)}$, $I=m^{h+1+o(1)}$, $h>0$ fixed, $B\le m^{1-\eta}$ for fixed $\eta>0$ and $\max b_p=m^{o(1)}$, the first-order tests are impossible. For accumulated motions, if all site degrees are at most $m^{1+o(1)}$, at least $m^{h-o(1)}$ sites have $H_p(D)\ge m^{1-o(1)}$ at $D=\lceil C Z^5\rceil$, by the forced rank sum and the degree bound. Their completed slope vectors must have affine dimension at least
$$
                     (1/4-o(1))\log m/\log\log m .
$$
In dimension $k$ the rank is at most $\binom{D+k}{k}$. For $k\le c\log m/\log\log m$ the logarithm of this expression is at most $(4c+o(1))\log m$ by monotonicity and the binomial bound at the endpoint. Even with large affine dimension, a rational parametrization at a site in fixed dimension $d$ with a common nonvanishing denominator and degrees at most $E_p$ would give rank at most $\binom{D E_p+d}{d}$ by clearing the denominator to power $D$. Thus these sites require $E_p\ge m^{1/d-o(1)}$.

For convergent series subtract $s_rX_p+a_r$ from the vertical column of each triple determinant. Its coefficient at $n_\ell$ is exactly the determinant of the base abscissae and the readings. All nonzero leading signs and orders persist simultaneously for sufficiently small positive parameters on any one finite table. This argument requires exact coefficient identities. It gives no such identities for arbitrary small real errors, so it does not yield a general power saving by itself.
