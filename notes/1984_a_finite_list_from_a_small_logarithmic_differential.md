# 1984　对数微分小的读数落在有限多个已知值附近

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [小梯度值](1944_controlled_charts_and_values_at_small_gradients.md#critical) · [固定维消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [锚点方程](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#main) · [有限核验](../experiments/handbook_20261223/logarithmic_differentials_and_ordered_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　不求公共根

给定实多项式 $F_1,\ldots,F_s,Z$，自变量 $w\in\mathbb R^n$。各式还可以有公共的外部参数 $u$。次数和变量个数给定上界。这里的微分只取 $w$ 变量。

**定理。** 只由多项式和外部参数决定的有限非空实数集 $E(u)$，可以取得使下列估计同时成立。若在某点 $w$，用任意实数 $\lambda_i$ 有
$$
                         dZ=\sum_{i=1}^s \lambda_i\,dF_i ,
$$
则
$$
            \boxed{\quad \operatorname{dist}(Z(w),E(u))
                        \le C\sum_{i=1}^s|\lambda_i F_i(w)| .\quad}     \tag{1}
$$
$C$、集合大小和集合的半代数描述复杂度只依赖 $n,s$、次数和参数个数。允许 $F_i(w)=0$，也允许微分线性相关。统一公式可以把多项式的系数一同视为参数。特别地，右端的容差、$w$ 和 $\lambda_i$ 都不进入 $E$ 的定义。

若 $s=n$ 且 $DF$ 可逆，右端是行向量
$$
                     dZ(DF)^{-1}\operatorname{diag}(F_i)
$$
的一范数乘常数。可以估计输出而不估计未知点的位置。系统 $F_i=0$ 甚至可能没有实公共根。

<a id="log"></a>

## 2　一元的对数导数

设 $f$ 在开区间 $J$ 内是半代数函数，描述复杂度有界。可用有界个点切开，使每个开段上 $f$ 恒零，或解析且处处非零，并对一个有界大小的集合 $D\subset\mathbb R$ 有
$$
                    |f'(v)/f(v)|\le C/\operatorname{dist}(v,D).
                                                                         \tag{2}
$$
只在 $v\notin D$ 使用。$D$ 可统一按原参数半代数地选取，含所有有限分点及有限端点，再添零。

**证明。** 按 [1944 第 1 节](1944_controlled_charts_and_values_at_small_gradients.md#main) 的分解，在每个非零开段上取实际非零的方程
$$
                  \sum_{j=0}^b P_j(v) f(v)^j=0 .
$$
细分使 $|f'/f|$ 单调且 $f'/f$ 不变号。将非零 $P_j$ 的全部复根的实部加入 $D$，可用实部、虚部的两式消元。所有数量和次数有统一界。

固定 $v\notin D$，令 $r=\operatorname{dist}(v,D)>0$。在 $[v-r/2,v+r/2]$ 上，每个非零 $P_j$ 的绝对值与在 $v$ 处相差至多固定倍数，因为每个一次复因子的模比介于 $1/2$ 和 $3/2$。由方程，最大项与另一项在固定倍数内可比。因此这段上 $\log|f|$ 落在有界个有界长度的区间内，区间中心可取为
$$
                  \frac{\log |P_i(v)/P_j(v)|}{j-i}\quad(i<j).
$$
连续性给出总振幅有界。在 $|f'/f|$ 不小于其在 $v$ 处值的一侧积分，长度 $r/2$，因不变号得到 (2)。$\square$

<a id="values"></a>

## 3　只在一条选定曲线上求导

固定外部参数。令 $\mathcal S$ 为满足微分恒等式的 $(w,\lambda)$ 集合，令
$$
           W(w,\lambda)=\sum_i|\lambda_i F_i(w)|,\qquad
           m(v)=\inf\{W(w,\lambda):(w,\lambda)\in\mathcal S,\ Z(w)=v\}.
$$
只在非空纤维上定义 $m$。它有统一有界复杂度的半代数描述，由下界及任意更大数不再是下界表达。

给 $\epsilon>0$，在每条非空纤维中选取 $W<m(v)+\epsilon$ 的一份 $(w(v),\lambda(v))$。可用定复杂度半代数选择，且在有界个开段上解析。确实在参数及 $\epsilon,v$ 之后依次分解其余坐标，根层取该根，区间层取中点，无界侧可用有限端点加减一，整轴取零。将所有孤立值、有限分点以及各个
$$
                           f_i(v)=F_i(w(v))
$$
在第 2 节所需的点放入 $E_\epsilon$，含零。$v$ 在定义域且不在此表时，在所选开段上有
$$
       1=\frac{d}{dv}Z(w(v))=\sum_i\lambda_i(v) f_i'(v).
$$
恒零项不贡献。由 (2)，
$$
              \operatorname{dist}(v,E_\epsilon)
                         \le C W(w(v),\lambda(v))\le C(m(v)+\epsilon).
                                                                         \tag{3}
$$
$v$ 在表上时 (3) 也成立。

把 $E_\epsilon$ 按递增顺序列出，不足统一上限的以最后一项补齐。每一项在 $\epsilon\downarrow0$ 时都有扩充实数极限，这是单变量半代数单调性。只保留有限极限，得到 $E$，其中有零。各有限极限都可由有界个量词描述。对每个固定 $v$，(3) 的左端趋于 $\operatorname{dist}(v,E)$，再取任意纤维中的 $W\ge m(v)$，即得 (1)。$\square$

<a id="reading"></a>

## 4　用于逐标号读数时不增加连续参数

若 $u$ 包含某个标号 $x$ 及 $b$ 个未知公共实参数 $\Theta$，其余为已知数据，则 $E$ 中每个非零数的模在固定倍数内是
$$
                  |P(x,\Theta)/Q(x,\Theta)|^{1/j},\qquad j\ge1,    \tag{4}
$$
其中 $P,Q$ 遍历有界个预选的有界次多项式，$j$ 有界。消去量词后，有限集合中每个值必是关于输出变量的一份实际非零多项式的根，否则在附近所有符号不变。取该根处模最大的项和另一可比项即可。若 (1) 右端至多为 $|Z|/2$ 且 $Z\ne0$，这也给出 $|Z|$ 的读数。对所有 (4) 的系数表按 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 选公共锥，增长指数至多是 $b$。固定的多项式个数和次数决定单份读数的单位数上界，标号可以使用不同的项。

---

<a id="english"></a>

## A finite list for a reading with small logarithmic differential

Let $F_1,\ldots,F_s,Z$ be real polynomials in $w\in\mathbb R^n$, with possible external parameters $u$. Bound all degrees and numbers of variables. Differentiate only in $w$.

**Theorem.** There is a nonempty finite set $E(u)\subset\mathbb R$ such that whenever $dZ=\sum_i\lambda_i\,dF_i$ at $w$,
$$
                   \operatorname{dist}(Z(w),E(u))
                          \le C\sum_i|\lambda_i F_i(w)|.
$$
The constant, list length and semialgebraic description complexity depend only on the given bounds and $s$. Coefficients may themselves be parameters. Neither $w$ nor $\lambda$ nor an error threshold is used to define $E$. Zeros among the $F_i$ and dependent differentials are allowed. When $s=n$ and $DF$ is invertible, the bound uses the $\ell_1$ norm of $dZ(DF)^{-1}\operatorname{diag}(F_i)$. No real common zero of the equations is needed.

**One-variable estimate.** For a semialgebraic function $f$ on an interval, with bounded description complexity, one can select a bounded finite list $D$ so that between its entries $f$ is identically zero or analytic and nonzero, with
$$
                     |f'(v)/f(v)|\le C/\operatorname{dist}(v,D).
$$
Indeed decompose as in Note 1944, Section 1. On each nonzero piece take an actual nonzero equation $\sum_{j=0}^b P_j(v) f(v)^j=0$. Subdivide so that $|f'/f|$ is monotone and $f'/f$ has fixed sign. Include in $D$ the finite endpoints, all subdivision points, zero and the real parts of all complex roots of nonzero coefficients $P_j$. These operations are uniformly semialgebraic.

For $v\notin D$ let $r=\operatorname{dist}(v,D)$. On $[v-r/2,v+r/2]$ the modulus of each linear complex factor changes by a factor between $1/2$ and $3/2$ relative to its value at $v$. Thus each nonzero coefficient stays within a bounded factor of its modulus at $v$. A largest term in the equation has another term comparable to it. Hence $\log|f|$ lies in a bounded number of intervals of bounded length with centers $\log|P_i(v)/P_j(v)|/(j-i)$, $i<j$. Its oscillation is bounded by continuity. Integrate on the half interval where $|f'/f|$ is at least its value at $v$, using the fixed sign.

**Proof of the theorem.** On the semialgebraic set $\mathcal S$ of $(w,\lambda)$ satisfying the differential identity put $W=\sum_i|\lambda_iF_i(w)|$. For each nonempty fiber $Z(w)=v$ in $\mathcal S$ let $m(v)$ be the infimum of $W$. For $\epsilon>0$ choose on every such fiber a point $(w(v),\lambda(v))$ with $W<m(v)+\epsilon$. All these functions have bounded semialgebraic complexity. For the selection decompose with the parameters, $\epsilon$ and $v$ first, then use a specified root, an interval midpoint, a finite endpoint shifted by one on a ray, or zero on a full line.

Include in $E_\epsilon$ all isolated values and finite endpoints of the pieces of analyticity and the lists for $f_i(v)=F_i(w(v))$ in the one-variable estimate, including zero. On the remaining open pieces,
$$
                 1=\frac{d}{dv}Z(w(v))=\sum_i\lambda_i(v) f_i'(v).
$$
The terms with identically zero $f_i$ contribute zero. Consequently
$$
               \operatorname{dist}(v,E_\epsilon)\le C(m(v)+\epsilon).
$$
The same inequality holds at list entries. Sort each list and pad it to the uniform length bound by repeating its last entry. Each entry has a limit in the extended real line as $\epsilon\downarrow0$ by semialgebraic monotonicity. Keep the finite limits, including zero, to form $E$. Limits have bounded first-order descriptions. At every fixed $v$ in the domain the distances converge to $\operatorname{dist}(v,E)$. Use $W\ge m(v)$ at the originally given point. $\square$

**Reading the list.** If the parameters consist of a known label $x$ and $b$ common unknown real numbers $\Theta$, every nonzero value in $E$ has modulus comparable to $|P(x,\Theta)/Q(x,\Theta)|^{1/j}$ for a bounded menu of bounded-degree polynomials and bounded positive integers $j$. Indeed after quantifier elimination an isolated output must be a root of a nonzero specialized polynomial in the output variable. Compare its largest term with another of comparable modulus. When the bound is at most $|Z|/2$ and $Z\ne0$, this also estimates $|Z|$. The cone procedure of Note 1976, Section 4, thus has growth exponent at most $b$.
