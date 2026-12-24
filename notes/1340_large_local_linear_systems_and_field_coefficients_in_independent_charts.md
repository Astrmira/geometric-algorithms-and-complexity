# 1340　每个位置都可用完整的局部线性空间，系数也可逐行换域

2026-12-24 UTC · 手册第 2 问 · [有界个参数](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#proof) · [分档](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main) · [一次抽取](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#main) · [绝对高度](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) · [English proof](#english)

<a id="main"></a>

## 1　不限制每次用几个局部参数

用 1338 的早期表、两种方向及 $\eta=H_- B^{-\log^2(2m)}$。每次选其中一个方向。对行中心要解释的是邻居 $x_v$，对点中心要解释的是邻居 $s_i$。

**定理 1。** 给定 $0<\gamma<1$ 和正整数 $p$，存在 $\sigma>0$。每个中心可独立选一张至多 $m^\sigma$ 个任意实数的表，以及一个次数至多 $m^\sigma$ 的实数域。每次可使用本中心**全部**实参数，以两个总次数至多 $p$ 的多项式之商解释某个关联上的目标数，容许误差至多 $\eta$。两个多项式中每个系数均可在本中心所选数域中独立选取，绝对对数高度至多 $m^{1-\gamma}$。只要求实际分母不为零。则可解释的指定关联总数至多
$$
                                 m^{4-\sigma}.                    \tag{1}
$$

特别地，一条行上的可解释位置可以使用一整个有理线性空间的两个元素之商，分母逐位置选择。对共点线束同样成立。这里允许同时使用许多代数系数，要求本中心的这些系数在同一小次数域内。1338 的另一版本允许各项独立换域，但每项用的数有固定个数上界。

<a id="coordinates"></a>

## 2　用一批有高度界的数本身作有理基

取一个次数 $d$ 的数域，有限集 $Z$ 中每项在该域内、标量高度至多 $L\ge1$。选 $Z$ 中一组极大有理线性无关元 $e_1,\ldots,e_k$。则 $k\le d$，且每个 $z\in Z$ 写为 $z=\sum c_i e_i$ 时，所有 $c_i\in\mathbb Q$ 满足
$$
                     h_0(c_i)\le 2k^2 L+2\log(k!) .                \tag{2}
$$
空基时无系数可估。

确实，取全部复嵌入组成的列向量，基元的列秩为 $k$。把它们延拓到域的有理基，全部嵌入矩阵可逆，因为迹配对非退化（任一非零数与其逆的乘积之迹为 $d$），该配对的矩阵是嵌入矩阵转置乘自身。取给出非零子式的 $k$ 个嵌入，用 Cramer 法则。每个行列式的标量高度至多全部 $k^2$ 项高度之和加 $\log(k!)$，在包含这些共轭的域内按位置计算即可。绝对高度不因嵌入改变。分子分母之商给 (2)。

<a id="bands"></a>

## 3　增长维数的求值区间数

给任意实列 $Y\in\mathbb R^q$。考虑整数行 $v$，每个分量模至多 $H\ge2$。所有非零的 $|vY|$ 可由至多 $q$ 个正区间覆盖，区间的端点比至多
$$
                              2q\,q! H^q .                         \tag{3}
$$
对任意有限一族，按模从小到大扫，每次超出上一个所选值乘 (3) 才选下一项。若新行在先前行的张成中，取先前独立行的某个满秩子式，其绝对值至少一。由 Cramer，每个展开系数模至多 $q! H^q$，故不会选中这一项。所选行数至多 $q$。所有可取整数行本来有限，故 (3) 得证。

对两份这种值取商，最多 $q^2$ 个区间，各自的端点比至多 (3) 的平方。能容纳的每次至少翻倍的值数因此至多
$$
                         C q^3(\log(2q)+\log H) .                 \tag{4}
$$
此处没有维数固定的假设，列中实数也没有精度损失。

<a id="proof"></a>

## 4　先收缩局部系数域，再数整张表的单项式

若结论失败，按 1338 作序列，使局部表长与局部域次数为 $m^{o(1)}$，可解释的标记数至少 $m^{4-o(1)}$。在每个中心预先固定被解释的各位置使用的一种表达式。将所有实际使用的系数放进第 2 节。在局部参数表中加入整批基元，用 (2) 把系数都展开为有理系数乘基元。新局部表长度仍为 $m^{o(1)}$，多项式总次数至多 $p+1$。每个表达式用到的系数数目至多 $m^{o(1)}$，分子分母同时清有理分母后，整系数多项式的系数绝对值之和至多
$$
                              \exp(m^{1-\gamma+o(1)}).             \tag{5}
$$
每个关联各自清分母。所得比值保持不变。

取 $\lambda=\gamma/4$。按 1337 从 $m^{\alpha+o(1)}$ 个中心出发恢复至少 $m^{3-\lambda}$ 个点。标记值误差不超过 $\eta$，恢复后点误差不超过 1336 的 $\rho$。把被抽到的中心坐标和扩充后的局部表并入同一实参数表，长度至多 $m^{\alpha+o(1)}$。每个恢复点任一分量都是这些实参数的整系数有理式；代入弓高再清分母，分子和分母的次数至多某个只依赖 $\lambda,p$ 的常数 $h$，系数绝对值之和仍满足 (5)。因为每个输出展开后只调用固定次运算，多项式乘积的系数一范数至多为各自一范数的积。

把实参数的全部至多 $h$ 次单项式列入同一列。其维数至多 $q=m^{h\alpha+o(1)}$。用 (4)、(5) 及 1336 定理 1 得
$$
                        m^{1-\lambda-o(1)}
                             \le m^{3h\alpha+1-\gamma+o(1)}.
$$
取 $\alpha<(\gamma-\lambda)/(6h)$ 即矛盾。$\square$

特别地，每条行中可任意作分式线性换元，再用许多独立实基元作任意有界整系数组合。只要还原到原参数的误差至多 $\eta$，给每条行单独的逆变换再多付四个实参数和一次固定次数增加，仍适用定理。近似情形需检验逆变换的稳定性。

<a id="english"></a>

## English proof

In either orientation of 1338 let every center choose its own list of at most $m^\sigma$ arbitrary reals and its own real number field of degree at most $m^\sigma$. Each marked abscissa or slope may be approximated within $\eta$ by a quotient of polynomials of fixed total degree at most $p$ in **all** these local parameters. Each coefficient lies in the chosen local field and has absolute log height at most $m^{1-\gamma}$, with $0<\gamma<1$ fixed. For some $\sigma>0$ the number of explainable flags is at most $m^{4-\sigma}$.

For any finite list in a degree-$d$ field with scalar heights at most $L\ge1$, take a maximal rationally independent sublist of size $k$. The matrix of all embeddings on it has column rank $k$ by nondegeneracy of the trace pairing. Take $k$ suitable embeddings. Cramer's rule bounds rational coefficient heights in the chosen basis by $2k^2 L+2\log(k!)$ since each conjugate has the original height and each determinant costs the sum of the entry heights plus $\log(k!)$.

For any fixed real column of dimension $q$, integer rows of entry bound $H\ge2$ give nonzero evaluation magnitudes covered by at most $q$ intervals of endpoint ratio (3). Scan in increasing order and select only when exceeding the last selected value by more than this factor. In the span of earlier selected rows, Cramer's rule bounds all expansion coefficients by $q!H^q$ since the nonzero integer minor has magnitude at least one. Thus selections are independent. Quotients give the doubling bound (4) without a fixed dimension requirement.

Failure along $\sigma\to0$ would give $m^{4-o(1)}$ flags with local sizes and degrees at most $m^{o(1)}$. Expand all coefficients at a center using a basis as above. Add the basis to that center's list, increase the degree to $p+1$ and clear rational denominators separately per flag. Only $m^{o(1)}$ coefficients occur per expression. The coefficient one-norms are thus bounded by (5). Take $\lambda=\gamma/4$ and use 1337 from at most $m^{\alpha+o(1)}$ centers. The recovered points are within $\rho$ as in 1338. Each chord error is a quotient of polynomials of degree at most $h$ depending only on $p,\lambda$, still obeying (5) and using the combined list of at most $m^{\alpha+o(1)}$ reals. The vector of all required monomials has dimension at most $m^{h\alpha+o(1)}$. Now (4) and 1336 give $m^{1-\lambda-o(1)}\le m^{3h\alpha+1-\gamma+o(1)}$. Take $\alpha<(\gamma-\lambda)/(6h)$, a contradiction. $\square$
