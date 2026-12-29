# 2074　相邻间距不能普遍是少数逐行实数的短倍数，允许只选孤立的配对

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [梯度秩](2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#main) · [删减](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#cramer) · [只读斜率](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#slope) · [数域读数](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#main) · [有限核验](../experiments/handbook_20261223/paired_cuts_slope_only_and_real_units.py) · [English proof](#english)

<a id="main"></a>

## 1　单独检验一个方向和一个排名层

假设平面弱网上极限主幂为 $3/2$。在 [2073](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#main) 的固定早图，记后段最小宽度为 $h$。任选一个方向，行内读横坐标，或在点上读邻行斜率。记所读参数为 $v$。每个中心独立给出 $r\le m^\sigma$ 个任意实数 $\beta_{i1},\ldots,\beta_{ir}$。使用本中心列表的排名，也允许在计排名前任意删项。

**定理。** 固定 $0<\theta<1$。在以下任一种情形，存在 $\sigma>0$，使充分大的 $m$ 时，排名相差至多 $m^\sigma$ 且满足
$$
       \left|(v_q-v_p)-\sum_{j=1}^r c_{ej}\beta_{ij}\right|
                          \le h\exp(-m^\theta),\qquad e=(p,q)        \tag{1}
$$
的不同有序对合计至多 $m^{4-\sigma}$ 个。总数跨全部中心。系数可逐对另选，代数数用绝对对数高度。

* **每次取一项。** 固定 $\rho,\delta\ge0$，$\rho+\delta<\theta$。系数在一个共同实数域 $K\subset\mathbb R$ 中，$[K:\mathbb Q]\le m^\delta$，高度至多 $m^\rho$，每对至多一个非零系数。
* **每次取任意多项。** 每个中心可自选数域，次数至多 $m^\sigma$，系数高度至多 $m^\sigma$。这时允许每对使用全部 $r$ 个实数。

特别地，固定任意 $0\le\rho<1$，取 $\rho<\theta<1$，次数为一即有理数时，在每行各自给定少数任意单位后，绝大部分**相继**间距不能是其中任一单位的分子、分母各至多 $m^\rho$ 位的有理倍数。若 $\rho=0$ 或需吸收常数，先将其略增。每个方向的相继对数为 $m^{4+o(1)}$，故例外比例有幂次节省。即使所有成功对都两两隔开，结论仍然有效。近似版须保留 (1) 中的因子 $h$。

<a id="field"></a>

## 2　两处使用数域的代价

先说明对第一种情形所需的推广。用 [1885](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#main) 中的 $h_+$ 计一行系数和一的共同高度，等于各处绝对值最大值与一取大后对数的加权和。记 $\Delta=[K:\mathbb Q]$。

* 在 [2072 第 2 节](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#cramer) 令矩阵条目在 $K$ 中，单项高度至多 $H\ge1$，仍要求第 1 节的子式条件。组合系数属于 $K$，每个 $h_+(a_{ej})$ 至多 $W=T^{3+o(1)}(1+H)$，误差上界改为 $\exp(O(\Delta W))\eta$。确实，方阵行列式的高度至多各行 $h_+$ 之和加 $\log(n!)$，由每处的排列展开可知。一行至多 $r+2$ 个非零项，所以行高度至多 $(r+2)H$。直接取两个行列式之商，不再逐行清分母。对非零分母由乘积公式取倒数不增高度。给定实处的权重至少 $1/\Delta$，故实际组合系数的模至多 $\exp(\Delta W)$，对残差求和即可。
* 在 [2073 引理 2](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#slope) 允许固定次式系数在同一 $K$ 中，单项高度至多 $m^{\rho'+o(1)}$，$\Delta\le m^\delta$。只要 $\rho'+\delta<1$，且实际读数误差是 $h\exp(-m^{\theta'})$、$0<\theta'<1$，仍得不可能。固定度、$m^{o(1)}$ 个变量只给 $m^{o(1)}$ 个单项式。固定轮的有理运算将单项高度和系数行高度保持在 $m^{\rho'+o(1)}$ 内。最终每个弓高是两条 $K$ 上线性形式的商，环境维数 $q=m^{o(1)}$。按 [1885 第 1 节](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#main) 的证明，分子或分母的非零绝对值分别可由至多 $q$ 个对数区间覆盖，总长至多 $m^{\rho'+\delta+o(1)}$。最后区间的右端可用全部行范数上界乘当前投影长度，因为未选行都在已选行的张成空间。作商至多 $q^2$ 个区间，总长至多再乘 $2q$。所以逐项翻倍仍至多 $m^{\rho'+\delta+o(1)}$ 次，违反后段要求。

第二种情形可直接化成有理组合。对一个中心，把所有系数生成的域次数记为 $d$，最大高度记为 $H\ge1$。次数至多 $d-1$ 的系数乘积中可选出一组有理基。确实，从一开始，逐次允许再乘一个系数，张成空间一旦稳定便成为包含各生成元的有限维子代数，已是整个域。每个基元的高度至多 $dH$。对每个系数在基中展开，取该域的 $d$ 个嵌入，嵌入矩阵可逆。可逆性也可由迹配对看出，对非零 $z$ 取 $z^{-1}$ 配对得 $d$。在同一个正规闭包中用行列式之商计算展开系数，由各嵌入保持绝对高度，所得有理数位长为 $O(d^3 H+d\log(2d))$。将基元乘入每个 $\beta_{ij}$，只把每中心实数个数放大至多 $d$ 倍。全程不改变误差。

<a id="proof"></a>

## 3　从互不相连的配对得到斜率

取 $\sigma\downarrow0$ 的反例列。在第二种情形先作上节有理化，令 $\delta=\rho=0$。两种情形都可取公共域，$\Delta\le m^\delta$，单项高度 $H\le m^{\rho+o(1)}$，每中心实数个数 $m^{o(1)}$。成功对数至少 $m^{4-o(1)}$。每一项至多参与 $O(m^\sigma)$ 个位置对，逐行贪心取不交匹配，仍有 $m^{4+o(1)}$ 对，每对固定一份系数。以下只写行内读横坐标的方向，对偶时用 [2073](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#main) 的交换。

取固定
$$
                   0<3\lambda<\theta-\rho-\delta .
$$
按 2073 引理 1 取 $T=m^\lambda$ 的底块。每行以 $c_{ej}$ 作 [2072](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#main) 中的矩阵 $C_i$。第二种情形的有理系数位长为 $m^{o(1)}=T^{o(1)}$。第一种情形，同列的非零系数都乘同一个真实数，且所测的原间距在 $[1/m,O(1)]$，误差 $o(1/m)$。所以该列非零项的模比至多 $O(m)$，其对数为 $T^{o(1)}$。两种情形分别符合 [2072 的两个充分条件](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#conditions)。该篇定理保有 $T^{4+o(1)}$ 对，梯度空间的维数为 $T^{o(1)}$ 或更小。

用底块的局部定标作六步估计，**计算差时仍用原来的 $x,y$**。点函数 $u=x$ 在 (1) 里直接满足要求。点函数 $u=y$ 也满足同一矩阵的要求，只需在第 $i$ 行改用 $s_i\beta_i$，因为
$$
              |(y_q-y_p)-s_i(x_q-x_p)|\le2\tau .
$$
故两列共用上节第一个结论的 $T^{o(1)}$ 个指定配对，取 $\eta=O(\tau+h e^{-m^\theta})$。以各指定配对的两个真实差作公共实数。对每个余对能以 $K$ 上线性形式读出两差，实际误差至多
$$
     \exp(m^{3\lambda+\rho+\delta+o(1)})(\tau+h e^{-m^\theta})
                         \le h\exp(-m^\xi),
        \qquad 3\lambda+\rho+\delta<\xi<\theta .                     \tag{2}
$$
系数的单项高度至多 $m^{3\lambda+\rho+o(1)}$。对每行取一个余对，用两差之商读斜率，因横距至少 $1/m$，分母非零，误差至多多乘 $m^{O(1)}$ 并加 $O(m\tau)$。将 $\xi$ 略减即可吸收。

以余对的全部端点旗作 $G$，有 $T^{4+o(1)}$ 面旗。刚刚只用 $m^{o(1)}$ 个公共实数便读出了每行斜率，次数一，$\rho'=3\lambda+\rho$，违反第 2 节的第二个结论。$\square$

**仍缺什么。** 此处从假设的短间距表示导出矛盾。还没有由深度条件证明这种表示必须在足够多位置上存在。特别地，不能由普通的有理舍入达到 (1) 所需的位长与误差。

---

<a id="english"></a>

# A power saving for isolated short multiples among consecutive gaps with row-specific units

## 1　One direction and one rank layer suffice

Assume the upper limiting planar weak-net exponent is $3/2$. In the fixed early graph of [2073](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#english), let $h$ be the smallest late width. Choose one direction, the abscissae on lines or slopes at points. Write $v$ for the parameter. Give each center its own $r\le m^\sigma$ arbitrary real numbers $\beta_{i1},\ldots,\beta_{ir}$. Ranks are in the list at that center, allowing arbitrary omissions before ranking.

**Theorem.** Fix $0<\theta<1$. In either regime below there is $\sigma>0$ such that for sufficiently large $m$ at most $m^{4-\sigma}$ distinct ordered pairs in total have rank difference at most $m^\sigma$ and satisfy
$$
       \left|(v_q-v_p)-\sum_{j=1}^r c_{ej}\beta_{ij}\right|
                         \le h\exp(-m^\theta),\qquad e=(p,q).        \tag{1}
$$
Count across all centers. Coefficients can vary by pair and heights of algebraic numbers are absolute logarithmic heights.

* **One term at a time.** Fix $\rho,\delta\ge0$ with $\rho+\delta<\theta$. Use one common real number field $K\subset\mathbb R$ of degree $[K:\mathbb Q]\le m^\delta$, coefficients of height at most $m^\rho$ and at most one nonzero coefficient per pair.
* **Unrestricted combinations.** Each center may use a separate number field of degree at most $m^\sigma$ with coefficients of height at most $m^\sigma$. Each pair can use all $r$ real numbers.

In particular for any fixed $0\le\rho<\theta<1$ and rational multipliers, almost all **consecutive** gaps avoid being a multiple of any of the few units given on their own line with numerator and denominator of at most $m^\rho$ bits. Increase $\rho$ slightly to cover $\rho=0$ or absolute constants. Each direction has $m^{4+o(1)}$ consecutive pairs, giving a power saving in the exceptional fraction. The bound applies even to successes isolated from one another. The factor $h$ in (1) matters for approximation.

## 2　Two costs of using a number field

We record the extensions for the first regime. Use $h_+$ from [1885](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#english) for the joint height of a coefficient row with one, obtained by taking the maximum modulus together with one at each place, taking logs and summing with local weights. Write $\Delta=[K:\mathbb Q]$.

* In Section 2 of [2072](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#english) take matrix entries in $K$ of height at most $H\ge1$, still assuming the minor condition of Section 1. The combination coefficients belong to $K$, each with height at most $W=T^{3+o(1)}(1+H)$. The error bound becomes $\exp(O(\Delta W))\eta$. Indeed a determinant has height at most the sum of the row heights plus $\log(n!)$ by expansion at each place. At most $r+2$ nonzero entries per row give row heights at most $(r+2)H$. Take ratios of determinants directly without clearing row denominators. Inversion preserves height by the product formula. The given real place has weight at least $1/\Delta$, bounding the actual moduli by $\exp(\Delta W)$. Sum the residuals.
* In Lemma 2 of [2073](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#english), allow bounded-degree expressions with coefficients in the same $K$ of individual heights at most $m^{\rho'+o(1)}$, $\Delta\le m^\delta$. Impossibility still holds if $\rho'+\delta<1$ and the actual error is $h\exp(-m^{\theta'})$ with $0<\theta'<1$. Bounded degrees in $m^{o(1)}$ variables give only $m^{o(1)}$ monomials. Boundedly many rounds of arithmetic keep individual and joint coefficient heights at most $m^{\rho'+o(1)}$. Each resulting chord error is the ratio of two linear forms over $K$ in ambient dimension $q=m^{o(1)}$. By the proof of Section 1 of [1885](1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#english), nonzero numerator and denominator moduli are each covered by at most $q$ logarithmic intervals of total length at most $m^{\rho'+\delta+o(1)}$. The final interval can use the uniform row norm bound times the current projection length because all unselected rows lie in the selected span. Quotients give at most $q^2$ intervals of total length increased by at most $2q$. Thus only $m^{\rho'+\delta+o(1)}$ successive doublings are possible, contradicting the late stage.

For the second regime reduce to rational combinations. At a center let $d$ be the degree of the field generated by the coefficients and $H\ge1$ their height bound. Choose a rational basis among products of length at most $d-1$ of the coefficients. Starting with one and allowing multiplication by one more coefficient each time, once the span stabilizes it is a finite-dimensional subalgebra containing the generators and hence the full field. Each basis element has height at most $dH$. Expand any coefficient in this basis using all $d$ embeddings. The embedding matrix is invertible, for example by nondegeneracy of the trace pairing since each nonzero $z$ pairs with $z^{-1}$ to give $d$. Take determinant ratios in a common normal closure. Each embedding preserves absolute height, giving rational bit lengths $O(d^3 H+d\log(2d))$. Absorb the basis elements into the $\beta_{ij}$, increasing the list size by at most $d$ and preserving the errors.

## 3　Slopes from disconnected pairs

Take counterexamples with $\sigma\downarrow0$. In the second regime first make the rational reduction and use $\delta=\rho=0$. In both regimes we have a common field of degree $\Delta\le m^\delta$, individual heights $H\le m^{\rho+o(1)}$ and $m^{o(1)}$ reals per center. There are at least $m^{4-o(1)}$ successful pairs. Each entry participates in $O(m^\sigma)$ such pairs, so greedy disjoint matchings on each line still give $m^{4+o(1)}$ pairs. Fix one set of coefficients for each. We treat abscissae on lines and use the exchange in [2073](2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#english) for the dual case.

Fix
$$
                       0<3\lambda<\theta-\rho-\delta .
$$
Take the bottom block of Lemma 1 of 2073 with $T=m^\lambda$. Use the $c_{ej}$ as the matrix $C_i$ in [2072](2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#english). In the second regime the rational bit lengths are $m^{o(1)}=T^{o(1)}$. In the first regime each nonzero entry in a column multiplies the same real number. The original gaps are between $1/m$ and a constant and errors are $o(1/m)$. Thus the ratio of moduli of nonzero entries in a column is $O(m)$ and its log is $T^{o(1)}$. These are the two sufficient conditions in 2072. Its theorem retains $T^{4+o(1)}$ pairs with gradient space of dimension at most $T^{o(1)}$.

Use the rescaled bottom chart for the six-step estimate, but compute differences in the original $x,y$. The point function $u=x$ directly satisfies (1). The function $u=y$ uses the same matrix with $s_i\beta_i$ on line $i$, since
$$
             |(y_q-y_p)-s_i(x_q-x_p)|\le2\tau .
$$
Use the same $T^{o(1)}$ designated pairs for both columns from the first extension in Section 2, taking $\eta=O(\tau+h e^{-m^\theta})$. Give the two true differences on each designated pair as shared reals. For each surviving pair both differences can be read as linear forms over $K$ with errors at most
$$
     \exp(m^{3\lambda+\rho+\delta+o(1)})(\tau+h e^{-m^\theta})
                         \le h\exp(-m^\xi),
        \qquad 3\lambda+\rho+\delta<\xi<\theta .                    \tag{2}
$$
Individual coefficient heights are at most $m^{3\lambda+\rho+o(1)}$. Take any surviving pair on each line and divide the two readings to obtain its slope. The horizontal gap is at least $1/m$, so the denominator is nonzero, and this costs at most another factor $m^{O(1)}$ plus $O(m\tau)$. Decrease $\xi$ slightly to absorb these costs.

Use all endpoint flags of surviving pairs as $G$, with $T^{4+o(1)}$ flags. With only $m^{o(1)}$ shared real inputs we have read every slope using degree one and $\rho'=3\lambda+\rho$, contradicting the second extension in Section 2. $\square$

**Remaining step.** The contradiction here assumes the short representations of gaps. The depth conditions have not been shown to force such representations at enough positions. Ordinary rational rounding does not yield both the bit lengths and the errors in (1).
