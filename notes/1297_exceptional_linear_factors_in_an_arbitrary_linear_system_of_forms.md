# 1297　任意次数的齐次多项式空间，同一线性因子可出现在哪些方向

2026-12-24 UTC · 手册第 2 问 · [二次式原型](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两个射影集合

设 $U$ 是实线性形式组成的有限维向量空间，$\mathcal P_h(U)=\operatorname{Sym}^h U$ 为 $h$ 次齐次多项式。取任意线性子空间 $V\subseteq\mathcal P_h(U)$，$h\ge1$。对射影方向 $[\ell]\in\mathbb P(U)$ 写
$$
 V_\ell=\{F\in V:\ell\mid F\},\qquad
 b_V(\ell)=\dim V_\ell,\qquad
 G_V=\{[\ell]:\exists F\in V\setminus\{0\},\ \ell^2\mid F\}.
$$
设 $t\ge1$，定义
$$
       E_t(V)=G_V\cup\{[\ell]:b_V(\ell)\ge t+1\},\qquad
       d_i=i(i+3)/2-1.
$$
所有这些方向条件都是齐次代数条件。例如 $\ell^j$ 乘法从 $\mathcal P_{h-j}(U)$ 到 $\mathcal P_h(U)/V$ 的核维数正是可被 $\ell^j$ 整除的子空间维数，取矩阵子式即可。$j>h$ 时约定该子空间为零。

**定理 1。** 若 $\dim E_t(V)\ge t$，则 $\dim V\ge\binom{t+2}2$。若 $\dim E_t(V)\ge t+1$，则
$$
                       \dim V\ge d_{t+1}+1.                       \tag{1}
$$
特别地，在 $\dim V\le d_{t+1}$ 下有 $\dim E_t(V)\le t$。次数 $h$ 不出现在维数门槛内。

这里维数指实半代数维数。下文可在任意仿射图内取光滑小片，并将有限多项式矩阵的秩在片内固定。用到的基本分解事实见 [Starchenko 的讲义](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)。

<a id="square"></a>

## 2　高重数线性因子

设 $\dim G_V\ge m$。取 $m$ 维片，使最大整除次数固定为 $j\ge2$，即 $\ell^j$ 整除某非零成员，但 $\ell^{j+1}$ 不整除任何非零成员。在一张光滑小片上可取光滑的
$$
               F(x)=\ell(x)^j B(x)\in V\setminus\{0\},
                         \quad x\in\mathbb R^m.
$$
这里取足够的有限可微阶数即可。存在性来自在乘法矩阵中固定一个最大阶的非零子式后解线性方程。令 $\ell(0)=\ell$。在模 $\ell$ 的多项式环中，$\overline{B(0)}$ 非零，且 $\overline{\partial_i\ell(0)}$ 线性无关。

对 $0\le q\le j$ 的每个多重指标 $|\beta|=q$，有
$$
  \partial^\beta F(0)
    \equiv \frac{j!}{(j-q)!}\ell^{j-q} B(0)
             \prod_i(\partial_i\ell(0))^{\beta_i}
                            \pmod{\ell^{j-q+1}} .                 \tag{2}
$$
只有恰好微分 $q$ 个不同因子的项能达到最低整除次数。除去 $\ell^{j-q}$ 后取模 $\ell$，得到非零固定多项式乘以独立线性形式的全部 $q$ 次单项式。这些向量线性无关。按整除次数从低到高分组消去，所有各阶导数合并仍独立，故
$$
                        \dim V\ge\binom{m+j}{j}.                 \tag{3}
$$
这已覆盖 $m=t,t+1$ 时所需的两个下界。

<a id="simple"></a>

## 3　只有一次因子，但同方向出现很多次

设 $\dim(E_t(V)\setminus G_V)\ge m$，取 $b=t+1$。同上取 $m$ 维小片以及 $b$ 个光滑的固定参数下线性无关的多项式
$$
                   F_s(x)=\ell(x) B_s(x)\in V,\quad 1\le s\le b.
$$
在原点 $\overline{B_s(0)}$ 线性无关，因为线性相关就给出被 $\ell^2$ 整除的非零式。模 $\ell$ 后，$m b$ 个一阶导数变成线性形式与这些多项式的乘积。它们的张成维数至少为
$$
                            mb-\binom b2 .                        \tag{4}
$$
确实，把独立的 $m$ 个线性形式变成 $m$ 个变量 $X_i$。对 $b$ 个式用单项式序消元使其首项 $M_s$ 互异。取 $X_i M_s$。对一对不同的 $s,s'$，等式 $X_i M_s=X_{i'} M_{s'}$ 的指标对 $(i,i')$ 至多一组，因为比值是两个不同变量的商。每次重复的损失至多为重复项对数，故至少有 (4) 个互异首项。取每种首项的一份，所得多项式独立。

另有 $b$ 个原多项式在模 $\ell$ 下全为零，在原空间内却独立。于是
$$
                  \dim V\ge b+mb-\binom b2 .
$$
在 $m=t,t+1$ 时右端依次为 $\binom{t+2}2$ 和 $d_{t+1}+1$。两个半代数集合并的维数取最大，结合 (3) 得定理 1。$\square$

<a id="english"></a>

## English proof

Let $V$ be any space of homogeneous real polynomials of fixed degree $h\ge1$ in any finite number of variables. Write $V_\ell$ for the members divisible by a linear form $\ell$. In projective space let $E_t(V)$ consist of directions where either some nonzero member is divisible by $\ell^2$ or $\dim V_\ell\ge t+1$. These are algebraic conditions by taking minors of multiplication by $\ell^j$ followed by reduction modulo the subspace $V$. If $\dim E_t(V)\ge t$ then $\dim V\ge\binom{t+2}2$. If $\dim E_t(V)\ge t+1$ then $\dim V\ge d_{t+1}+1$ with $d_i=i(i+3)/2-1$.

On an $m$-dimensional piece with a multiple linear factor, fix the largest exponent $j\ge2$ possible in $V$ and choose a smooth local section $F(x)=\ell(x)^j B(x)$ in $V$ with $F(0)\ne0$. This is possible after stratifying by the ranks of the multiplication matrices and solving with a fixed nonvanishing minor. We need only finite differentiability through order $j$. Modulo $\ell=\ell(0)$ the factor $B(0)$ is nonzero and the $m$ first derivatives of $\ell(x)$ are independent linear forms. A derivative of order $q\le j$ has leading term in powers of $\ell$ as in (2), since it must differentiate $q$ distinct factors to reach divisibility exactly $j-q$. At fixed $q$ these leading terms are independent after division by $\ell^{j-q}$ and reduction modulo $\ell$, by independence of monomials and the integral domain property. Successive divisibility levels give $\binom{m+j}j$ independent members of $V$.

On a piece of dimension $m$ without multiple factors take $b=t+1$ smooth independent sections $F_s=\ell B_s$ as above. The $B_s(0)$ are independent modulo $\ell$ by the absence of a square. First derivatives of $F_s$ modulo $\ell$ are the products of these polynomials with $m$ independent linear forms. Make the latter coordinate variables $X_i$ and row reduce the other polynomials to distinct leading monomials $M_s$. Among $X_i M_s$ a pair $s\ne s'$ causes at most one coincidence because the quotient must be a ratio of two distinct variables. Thus there are at least $mb-\binom b2$ independent products. The $b$ original polynomials are independent and vanish modulo $\ell$. Adding these gives $b+mb-\binom b2$, which at $m=t,t+1$ gives the two required bounds. The multiple factor count suffices at both dimensions as well.
