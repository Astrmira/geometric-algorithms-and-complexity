# 2015　由相对邻域的宽度预选同一个仿射坐标系

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [对数导数](1984_a_finite_list_from_a_small_logarithmic_differential.md#log) · [向量估值](2014_a_common_vector_estimate_in_a_preselected_basis_by_ordered_derivatives.md#main) · [共同约束](2010_reading_cones_control_the_differentials_of_all_tests.md#main) · [有限核验](../experiments/handbook_20261223/relative_frames_and_long_translations.py) · [English proof](#english)

<a id="main"></a>

## 1　两个同心的相对邻域

给有界复杂度的半代数集合 $S$ 及其上的半代数映射
$$
                \Phi:S\longrightarrow\mathbb R^s,\qquad
                f:S\longrightarrow\mathbb R^n .
$$
它们的描述可依赖已知参数 $u$。固定 $0<\eta<1/2$。对未知的 $w\in S$，令 $K_\tau$ 是
$$
     \{z\in S:|\Phi_i(z)-\Phi_i(w)|\le\tau|\Phi_i(w)|\ (1\le i\le s)\}
$$
中包含 $w$ 的连通分支。零坐标始终要求精确等式。假设 $f(K_\eta)$ 有界。对线性形式 $\ell$ 记
$$
                  W(\ell)=\sup_{z\in K_\eta}|\ell(f(z)-f(w))|.
$$

**定理。** 可预选有限多套中心 $c$ 和基 $b_1,\ldots,b_n$，只用 $u,\eta$，使每个 $w$ 都有一套满足下述结论。写
$$
                   f(z)=c+\sum_i d_i(z)b_i,\qquad
                D_i=\sup_{z\in K_{\eta/16}}|d_i(z)|.
$$
则对一切 $\ell$ 同时有
$$
                      \boxed{\qquad
                 \sum_i D_i|\ell(b_i)|\le C W(\ell) .\qquad}       \tag{1}
$$
常数、表长和描述复杂度有只依赖原复杂度及 $\eta$ 的界。$D_i$ 不要求预选。特别地，内层像集落在已知中心、已知方向的一个平行多面体中，允许退化。外层宽度为零时，中心必须满足相应的精确等式。也可在两层都不用连通分支，直接用整个检验集。

<a id="generic"></a>

## 2　相对开盒中的一般点

先看一份定长的半代数向量函数表 $h(y;u)$，每份输出 $n$ 维，允许只在自己的定义域上给出。给一个盒子
$$
                  I=\{y: |y_i-a_i|<\theta |a_i|\},
              \qquad a_i\ne0,\quad 0<\theta<1/2 .
$$
给至多 $n$ 个仿射标量函数 $L_j(v)=\ell_j(v)-t_j$。可以在 $I$ 中取**同一个** $y$，使在此有定义的每个 $h$ 都有一套只用 $u$ 的预选中心和基，写 $h=c_h+\sum_i e_i b_i^h$，满足
$$
              \sum_i |e_i\ell_j(b_i^h)|\le C_\theta |L_j(h(y))|
                                      \qquad\text{对每个 }j.         \tag{2}
$$
中心和基的候选表不使用 $a_i,L_j$。当变量数为零时直接取函数值为中心。

下面证明这个断言。除去零测集，可以只在各个函数的开解析格内工作，见 [1944 第 1 节](1944_controlled_charts_and_values_at_small_gradients.md#main)。记 $E_i=y_i\partial_{y_i}$。对任意预定的有界复杂度、定长的半代数标量函数表 $g$，可同时要求
$$
                             |E_i g(y)|\le C_\theta |g(y)|          \tag{3}
$$
对所有坐标及有定义的函数成立。确实，在每条坐标直线的各定义区间内用 [1984 第 2 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#log)。离开有界多个点各 $\delta\theta |a_i|$ 的范围即有 (3)，恒零段也包括在内。逐方向积分，取 $\delta$ 充分小，所有删去部分的体积和不足整个盒的一半。零测的格边界可再去掉。对所有低于给定阶数的迭代导数一同用 (3)，便可将任一不超过该阶的导数控制在原函数模的固定倍数内。

对标量解析半代数函数 $H$，有有限多个只用 $u$ 的候选值，其中一个满足
$$
                   |H-a|\le C\max_i |E_i H| .                     \tag{4}
$$
可直接在 [1984 第 3 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#values) 中取 $Z=H,F_i=y_i,\lambda_i=\partial_i H$。该证明只用半代数选择、开段上的链式法则和一元对数导数，故在开解析域上完全相同。

为说明需要在 (3) 中列哪些函数，按 [2014 第 4 节](2014_a_common_vector_estimate_in_a_preselected_basis_by_ordered_derivatives.md#induction) 作如下归纳。对每个 $h$ 的第一分量用 (4)，选 $p$ 使 $|q|=|E_p h_1|$ 最大，$q=E_p h_1$。当 $q\ne0$ 时，归纳处理 $B=E_p h/q$ 的后 $n-1$ 个分量，给其中心补首坐标一得 $b$。若 $q=0$，取 $b$ 为第一坐标向量。再归纳处理 $h-h_1 b$ 的后 $n-1$ 个分量。把每个节点所有可能的 $q$ 及低于 $n$ 阶的 $E$ 导数放入 (3)，还放入最初的 $L_j(h)$ 和它们低于 $n$ 阶的导数。所有 $p$、零与非零分支、中心的下标均可预先枚举。此表在取 $y$ 以前就有固定界。

具体地，每个节点输出维数为 $r$ 时，所得表示对每个线性形式 $\ell$ 的绝对误差项之和至多为
$$
              C_\theta\max_{1\le |W|\le r}|\ell(W h)|,             \tag{5}
$$
$W$ 是任意 $E$ 的复合。标量情形是 (4)。归纳时，$q\ne0$ 给出 $|qW(1/q)|\le C_\theta$，$|W|\le r-1$，由 (3) 和乘积法则可知。因此对 $B$ 使用 (5) 后，$|q\ell(b)|$ 至多为 (5) 的右端，空字对 $B$ 的贡献由 $E_p h$ 给出。$q=0$ 时这个界自动成立。首个误差 $(h_1-a)b$ 由 (4) 控制。对任何非空字 $W$，$|W|\le r-1$ 时 $|W h_1|\le C_\theta |q|$，因为各 $E_i h_1$ 都列入了 (3)。故余量的导数也满足所需界，中心与基按首坐标拼合即可。最后对 $L_j(h)$ 用 (3)，其正阶导数正是 $\ell_j(W h)$，由 (5) 得到 (2)。

<a id="box"></a>

## 3　同时控制内层的所有点

预先猜出 $\Phi(w)$ 的零坐标并在 $S$ 上要求这些等式。只对其余坐标令 $a_i=\Phi_i(w)$，取 $\theta=\eta/16$。任意 $y\in I$ 对应集合
$$
                 S_y=\{z:|\Phi_i(z)-y_i|\le(\eta/3)|y_i|\},
$$
仍在所限的 $S$ 内。由三角不等式，$S_y$ 中包含 $w$ 的分支 $T_y$ 满足
$$
                        K_{\eta/16}\subset T_y\subset K_\eta .       \tag{6}
$$
$T_y$ 的编号未知。对 $S_y$ 的每个分支，若其像有界，就选出仿射张成像集的一组像点，使其在该维数的单形体积至少为上确界的一半。维数为零时只取一点。所有这些点均可作为 $y,u$ 的半代数函数列出，不使用 $w$。确实，可在 $y$ 之后作柱状分解，把各纤维内的连通格按一格与另一格的闭包相交连边。每个图分支的并连通且在纤维中相对闭，因而恰给出连通分支。体积平方用 Gram 行列式，其余要求由固定维量词和选择表达。函数的份数和复杂度均有固定界。由替换顶点，像集中每点对所选单形的仿射坐标绝对值不超过二。

在 $f(K_\eta)-f(w)$ 中同样选一组向量，张成该差集的线性空间，使平行体体积至少为上确界的一半。补成基，取其对偶 $\ell_j$。在原空间外补的方向所对应的形式在整个差集上为零，其余形式绝对值至多二。令 $L_j(v)=\ell_j(v-f(w))$。用第 2 节选定 $y$，令 $h_l$ 是此时 $T_y$ 所选各顶点。由 (2) 和 (6)，每个顶点有预选表示，满足
$$
       h_l=c_l+\sum_i e_{li} b_{li},\qquad
               \sum_i |e_{li}\ell(b_{li})|\le C W(\ell)            \tag{7}
$$
对所有 $\ell$ 同时成立。这里将 $\ell$ 按对偶基展开，原空间对应的系数模至多 $W(\ell)$，补入的方向对应的各误差项均为零。于是 $|\ell(c_l-c_0)|\le C'W(\ell)$。

最后取中心 $c_0$，把所有 $c_l-c_0$ 和 $e_{li}b_{li}$ 作为向量表。每个内层像点减去 $c_0$ 都是这些向量的系数模至多二的组合。对其中的非零向量取张成空间内体积最大的基。每个向量对该基的系数模至多一。去掉每个基向量上的未知倍率，以预选方向补足一组基，便得 (1)，因为刚才的系数界对整个内层通用。所有选择只需有限套预选下标。去掉两层连通分支的版本直接对整个 $S_y$ 选单形。$\square$

---

<a id="english"></a>

# One preselected affine frame from the widths of a relative neighborhood

## 1. Statement

Let $S$ be semialgebraic and let $\Phi:S\to\mathbb R^s$, $f:S\to\mathbb R^n$ be semialgebraic maps, all of bounded description complexity with known parameters $u$. Fix $0<\eta<1/2$. For an unknown $w\in S$, write $K_\tau$ for the component containing $w$ of the set given by $|\Phi_i(z)-\Phi_i(w)|\le\tau|\Phi_i(w)|$ for all $i$. Zeros impose equalities. Assume $f(K_\eta)$ is bounded and put $W(\ell)=\sup_{K_\eta}|\ell(f(z)-f(w))|$.

There is a finite list of centers and bases depending only on $u,\eta$. For every $w$ one can choose a single frame from this list such that, writing $f(z)=c+\sum d_i(z)b_i$ and $D_i=\sup_{K_{\eta/16}}|d_i(z)|$, one has
$$
                         \sum_i D_i|\ell(b_i)|\le C W(\ell)
$$
for every linear functional at once. The constant, list size and complexity are bounded in terms of the original complexity and $\eta$. The widths $D_i$ need not be preselected. One can also take the full test sets at both radii.

## 2. A generic point of a relative box

Consider a bounded list of semialgebraic vector functions $h(y;u)$ with possibly partial domains, a box $|y_i-a_i|<\theta|a_i|$ with $a_i\ne0$ and $0<\theta<1/2$, and at most $n$ affine functions $L_j(v)=\ell_j(v)-t_j$. There is one $y$ in the box such that each $h$ defined there admits a preselected representation $h=c_h+\sum e_i b_i^h$ satisfying (2) for all $j$. The candidates use neither the box center nor the affine functions. With no variables, use the values themselves as centers.

Work on open analytic cells, discarding null sets. For any bounded list of bounded-complexity scalar functions $g$, impose (3) simultaneously for the Euler operators $E_i=y_i\partial_i$. By [1984, Section 2](1984_a_finite_list_from_a_small_logarithmic_differential.md#log), on each coordinate line it suffices to exclude intervals of radius $\delta\theta |a_i|$ around boundedly many points. Zero intervals cause no loss. Integrate over the other coordinates and take $\delta$ sufficiently small to retain positive volume. Including derivatives of order below a fixed integer gives bounds for all iterated derivatives through that order by a constant times the original magnitude.

For an analytic semialgebraic scalar function $H$, there is a finite list of possible $a$ with $|H-a|\le C\max_i|E_i H|$ for some entry. Indeed [1984, Section 3](1984_a_finite_list_from_a_small_logarithmic_differential.md#values) applies on the open analytic domain with $Z=H,F_i=y_i,\lambda_i=\partial_i H$. The proof uses only selection, the chain rule on open intervals and the one-variable logarithmic bound.

Use the induction of [2014, Section 4](2014_a_common_vector_estimate_in_a_preselected_basis_by_ordered_derivatives.md#induction). Apply this scalar estimate to $h_1$, taking $q=E_p h_1$ of largest modulus. For $q\ne0$, estimate the last coordinates of $E_p h/q$ inductively and prepend one to their center to obtain $b$. For $q=0$ take the first coordinate vector. Recurse on the last coordinates of $h-h_1 b$. Include in (3) every possible $q$ at every node and its Euler derivatives of order below $n$, as well as the original $L_j(h)$ and their derivatives of those orders. These lists are bounded before choosing $y$ since all branches and center indices can be enumerated.

At a node with $r$ outputs the sum of absolute projected errors for any $\ell$ is bounded by (5), using all nonempty words in the Euler operators through order $r$. The scalar case follows from (4). For $q\ne0$, the product rule gives $|qW(1/q)|\le C_\theta$ for $|W|\le r-1$. Induction on the normalized derivative thus bounds $|q\ell(b)|$ by (5), with the empty word supplied by $E_p h$. The same bound is automatic at $q=0$. This controls $(h_1-a)b$. For every nonempty $W$ of length at most $r-1$, $|W h_1|\le C_\theta |q|$ by imposing (3) on all $E_i h_1$ and their derivatives. The residual induction therefore gives (5) after adjoining the first direction and adding $a b$ to the residual center. Applying (3) to the $L_j(h)$ gives (2).

## 3. A frame for the entire inner image

Guess the zero coordinates of $\Phi(w)$ and impose the corresponding equalities. For the others use the box with $a_i=\Phi_i(w)$ and $\theta=\eta/16$. For each $y$ in the box, the component $T_y$ containing $w$ of the set $S_y$ given by $|\Phi_i(z)-y_i|\le(\eta/3)|y_i|$ satisfies (6) by the triangle inequality.

In every component with bounded image choose image vertices spanning its affine hull with simplex volume at least half the supremum in that dimension. Use one point in dimension zero. These are boundedly many semialgebraic functions of $y,u$. In a cylindrical decomposition over the parameters, join two fiber cells if one meets the closure of the other. Each graph component has connected and relatively closed union, so these are exactly the components. Squared volume uses a Gram determinant, and selection has bounded complexity. Replacing a vertex shows that every point of the image has affine coefficients of modulus at most two.

In $f(K_\eta)-f(w)$ similarly select a linear basis of its span with volume at least half the supremum. Complete to a basis and use its dual $\ell_j$ with $L_j(v)=\ell_j(v-f(w))$. The original dual coordinates on the difference set are bounded by two and the added ones vanish. Apply Section 2, then keep the vertices $h_l$ of the correct component at the resulting $y$. Expanding any $\ell$ in the dual basis yields (7) since each coefficient corresponding to an original vector is bounded by $W(\ell)$ and the other coordinates of each error vanish. It follows that $|\ell(c_l-c_0)|\le C'W(\ell)$.

Every point of the inner image minus $c_0$ is a combination of the vectors $c_l-c_0$ and $e_{li}b_{li}$ with coefficients bounded by two. Choose a basis of their span of maximum volume among these vectors. Each vector has coefficients bounded by one. Remove the unknown scalar factors and complete with preselected directions. The coefficient bounds hold uniformly throughout the inner image, proving (1). For the full-set version choose the simplex in the whole image of $S_y$. $\square$
