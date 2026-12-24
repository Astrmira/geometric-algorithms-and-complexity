# 1306　正则方程根的次数、高度与取值间隔

2026-12-24 UTC · 手册第 2 问 · [标架方程](967_a_regular_incidence_basis_with_subpower_many_free_seed_coordinates.md#jac) · [消元规模](981_no_ninth_negligible_motion_and_an_integer_system_without_parameters.md#remaining) · [English proof](#english)

<a id="main"></a>

## 1　一个可直接使用的代数估计

设 $r\ge1$，$F=(F_1,\ldots,F_r)$ 为 $r$ 个整系数多项式，各次数及系数绝对值之和分别至多固定常数 $D\ge2$。允许它们的公共零点中有正维分支。只考虑 $F(z)=0$ 且 $\det DF(z)\ne0$ 的复根。

**引理。** 这样的根至多 $(D+1)^r$ 个。任一这样的 $z$ 生成的数域次数至多 $(D+1)^r$。若 $P,Q$ 为同样受限的整系数多项式，$Q(z)\ne0$，则 $\alpha=P(z)/Q(z)$ 满足一个非零整系数方程，其次数和最大系数绝对值的**对数**分别至多
$$
                 \exp(C_D r),\qquad \exp(C_D r).                   \tag{1}
$$
特别地，若 $\alpha\ne0$，则
$$
                       |\log|\alpha||\le \exp(C'_D r).             \tag{2}
$$
(1) 第一项指次数本身。更大的固定取值复杂度可并入 $D$。

<a id="proof"></a>

## 2　保留方程的正则分支

先取整系数多项式 $P$，次数至多 $D$，在形变
$$
                         t Z_i^{D+1}=F_i(Z)
$$
上工作。取 $B=(D+1)^r$ 个各指数在 $0,\ldots,D$ 的单项式。每个这样的单项式乘 $P$ 后，反复把因子 $Z_i^{D+1}$ 换成 $F_i(Z)/t$，有选择时按最小下标。每次替换使总次数至少降一，沿任一路径至多 $L=rD+D$ 次。按这些单项式列成 $B$ 维列向量 $v$，得到一个整系数矩阵多项式 $M(t)$，在任一 $t\ne0$ 的形变解上满足
$$
                          M(t)v=t^L P(Z)v .
$$
各项的 $t$ 次数至多 $L$，每行所有系数绝对值之和至多 $\|P\|_1D^L$。只要求在解上的等式，不要求这批单项式线性无关。

令 $H(t,X)=\det(t^L X\,\mathrm{Id}-M(t))$。其 $X^B$ 系数为 $t^{LB}$，故不是零多项式。把最低非零的 $t$ 次项系数记为 $H_0(X)$。由于 $v$ 含常数一，$H(t,P(Z))=0$。每个原正则根在 $t=0$ 附近都有一支由隐函数定理给出的解。除去最低次幂并取极限，得
$$
                       H_0(P(z))=0
$$
对**全部**原正则根同时成立。次数至多 $B$，而系数绝对值之和至多 $B!(1+\|P\|_1D^L)^B$。当 $\|P\|_1\le D$ 时，对数至多 $\exp(O_D(r))$。

先用坐标投影，知正则根是代数点。若有 $B+1$ 个不同正则根，选一个整数线性式分开它们，所得同一个次数至多 $B$ 的非零多项式不可能有这些不同的根。此处允许线性式系数很大，次数界不变。任一根生成的数域的不同复嵌入给出不同正则根，特征零下嵌入数等于扩张次数，故次数界成立。

最后增加一个变量 $w$ 和方程 $wQ(Z)-1=0$，在相应根处正则，因为新增对角元是 $Q(z)\ne0$。对 $wP(Z)$ 用前一计算，常数随 $D$ 改变而已。去掉方程的零根因子，对原多项式和倒数多项式各用一次首项控制的根界，即得 (2)。$\square$

<a id="scale"></a>

## 3　尺度

当 $r\le T^\epsilon$ 对每个预定 $\epsilon>0$ 都能做到，且复杂度界只依赖所选 $\epsilon$ 时，次数和对数高度都可以写成 $\exp(T^{o(1)})$。若 $T\le(\log M)^C$，则它们都是 $M^{o(1)}$。只知 $T=M^{o(1)}$ 时，没有后一推论。这一点在将小表接回大表时很重要。

<a id="english"></a>

## English proof

Let $F$ consist of $r$ integer polynomials in $r$ variables with degrees and coefficient one-norms bounded by a fixed $D\ge2$. There are at most $(D+1)^r$ regular complex roots, even in the presence of positive-dimensional components. Each root generates a number field of degree at most $(D+1)^r$. For integer polynomials $P,Q$ subject to the same bounds and $Q(z)\ne0$, the value $P(z)/Q(z)$ satisfies a nonzero integer polynomial of degree and logarithmic coefficient height at most $\exp(C_D r)$. Every nonzero such value satisfies (2).

Consider $tZ_i^{D+1}=F_i(Z)$. Multiply each of the $B=(D+1)^r$ monomials with exponents at most $D$ individually by $P$, then repeatedly replace $Z_i^{D+1}$ by $F_i(Z)/t$, breaking ties by index. Total degree drops along each branch, taking at most $L=rD+D$ steps. Clearing $t^L$ gives a polynomial matrix with $M(t)v=t^L P(Z)v$ on every deformed solution for $t\ne0$, where $v$ lists the monomials. Its row coefficient sums in absolute value are at most $\|P\|_1D^L$. There is no need for a basis assertion.

The determinant $\det(t^L X\,\mathrm{Id}-M(t))$ is nonzero since its leading coefficient in $X$ is $t^{LB}$. Its lowest nonvanishing coefficient in $t$ is an integer polynomial in $X$ of degree at most $B$ and coefficient one-norm at most $B!(1+\|P\|_1D^L)^B$. This polynomial vanishes at $P(z)$ for every original regular root. Indeed each has a local branch at zero by the implicit function theorem. The determinant vanishes on this branch for nonzero $t$ since $v$ contains one. Divide by the lowest power of $t$ and pass to the limit.

Coordinate projections give algebraicity. An integer linear form separating any proposed $B+1$ regular roots contradicts the degree bound, which is independent of its coefficients. Distinct embeddings of the field of one root give distinct regular roots, proving the field bound. For the quotient adjoin $wQ(Z)-1=0$, preserving regularity, and evaluate $wP(Z)$. Remove any zero root factor and apply the elementary root bound to the polynomial and its reversal. $\square$

For $r\le T^\epsilon$ with fixed complexity for each arbitrarily small fixed $\epsilon$, both degree and logarithmic height are $\exp(T^{o(1)})$. This is $M^{o(1)}$ for $T\le(\log M)^C$, but the latter conclusion does not follow from $T=M^{o(1)}$ alone.
