# 1281　少一个平方坐标时，按斜率分层再获得一个对数

2026-12-24 UTC · 手册第 2 问 · [取整超平面](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) · [同一球面](1275_the_rounded_lower_bounds_on_a_single_sphere_and_for_hadwiger_debrunner_numbers.md#main) · [两条完整证明](1280_rounded_hyperplanes_and_the_dimension_of_weak_net_lower_bounds.md#english) · [English proof](#english)

<a id="main"></a>

## 1　七、十二、十八维

记 $R=1/\varepsilon$，$f_d(R)$ 为一般凸集对有限点集的最坏最小弱 $1/R$ 网大小。令 $D_s=\binom{s+3}2-2$。

**定理 1。** 每个固定整数 $s\ge1$，当 $d\ge D_{s+1}-1=D_s+s+2$ 时，
$$
                         f_d(R)=\Omega_s(R^{s+1}\log R).
$$
例如七、十二、十八维分别得到 $\Omega(R^2\log R),\Omega(R^3\log R),\Omega(R^4\log R)$。在这些维数，[1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) 仅给出对数前的幂次。全部样本可以在同一球面且处于一般位置。

取偶数 $M\ge2$，$[m]_0=\{0,\ldots,m-1\}$。用 $x\in[M]_0^s,z\in[M]_0,y\in[(s+2)M]_0$，提升为
$$
                 (x,z,y,(x_i x_j)_{i\le j},xz,xy,zy).                \tag{1}
$$
与 $s+1$ 个横变量的取整构造相比，恰好缺了 $z^2$。每张表遍历所有 $(x,z)$，按
$$
                       y=\lfloor(a\cdot x+cz)/M\rfloor+b             \tag{2}
$$
给出高度，其中 $a\in[M]_0^s,b\in[M]_0$，$c$ 取 $1,2,4,\ldots,2^{\lfloor\log_2 M\rfloor}$。所有读数合法，包括 $c=M$。每张表的每个半数子集凸包都含样本的至少 $1/(2(s+2)M)$。

<a id="res"></a>

## 2　剔除已知的线性部分

固定刺点 $p$。只取有查询被它刺中的表，若非空令 $c_0$ 为其中最小的 $c$。每个凸表示给出 $(X,Z,Y)$ 的概率分布。(1) 固定了所有均值和
$$
        V=\operatorname{Cov}(X,X),\quad W=\operatorname{Cov}(X,Z),
        \quad D=\operatorname{Cov}(X,Y),\quad H=\operatorname{Cov}(Z,Y).
$$
任意 $v\in\ker V$ 使 $v^\top X$ 方差为零，故 $v^\top W=0$。选定一个解 $u$ 使 $Vu=W$。所有表示共用
$$
           U=Z-\mu_Z-u^\top(X-\mu_X),\qquad
           \operatorname{Cov}(X,U)=0,\qquad
           \operatorname{Cov}(U,Y)=H-u^\top D=:J .
$$
这里共用的是变量的表达式，分布可不同。写 $\sigma^2=\mathbb E U^2$，则 $\sigma^2=\operatorname{Cov}(U,Z)\le \operatorname{Var}Z\le M^2$。这个数可以随表示变化。

取整误差 $e=Y-b-(a\cdot X+cZ)/M$ 在 $(-1,0]$ 中，标准差至多 $1/2$。由 (2) 有
$$
                     |J-c\sigma^2/M|\le\sigma/2.                    \tag{3}
$$
取 $c_0$ 的任一表示先得 $J\le(c_0+1/2)M$。于是每个 $c$ 的每个表示都有
$$
             \sigma\le B_c:=M\left(\sqrt{(c_0+1/2)/c}+1/(2c)\right).
$$
确实，由 $t^2\le A+Bt$ 可得 $t\le\sqrt A+B$，这里 $t=\sigma/M$。各 $c$ 倍增，故
$$
                           \sum_{c\ge c_0}(1+B_c)=O(M).             \tag{4}
$$
和式只取允许的斜率。

<a id="charge"></a>

## 3　各横方向上的互补宽度

设 $v_i$ 是 $V$ 的一组标准正交特征向量，对应特征值 $\sigma_i^2$。每个固定的 $c$ 下有
$$
           |v_i^\top(D-cW/M)-(\sigma_i^2/M)v_i^\top a|
                              \le \sigma_i/2 .
$$
同时均值约束使每个 $(a,c)$ 至多有一个整数 $b$。由 [1274 第 3 节的旋转盒计数](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#pair)，每个 $c$ 至多有 $C_s M^s/\prod_i(1+\sigma_i)$ 张相关表，包括 $V$ 奇异的情形。

在这些表上标出一切满足下式的项。
$$
 \begin{split}
     |v_i^\top(x-\mu_X)|&\le\sqrt{s+1}\,\sigma_i\qquad(1\le i\le s),\\
      |z-\mu_Z-u^\top(x-\mu_X)|&\le\sqrt{s+1}\,B_c .
 \end{split}
$$
对每个表示，零方差方向自动满足。在其余方向将左端除以各自的 $\sigma_i$，最后一项除以 $B_c$，平方和期望至多 $s+1$。所以每份被刺中的子集都有标记。每张表有至多 $C'_s\prod_i(1+\sigma_i)$ 种被标记的 $x$，每个 $x$ 至多 $1+2\sqrt{s+1}B_c$ 种 $z$。即使 $u$ 很大也不改变后一计数。

相乘再按 (4) 求和，每个刺点的标记总数至多为 $O_s(M^{s+1})$。每张表最终需要超过 $M^{s+1}/2$ 项标记，共有 $M^{s+1}(1+\lfloor\log_2 M\rfloor)$ 张表。取最大偶数 $M\le R/(2(s+2))$ 即得定理。提升保留了 $\|x\|^2$ 的线性读数，故 [球面转移](1275_the_rounded_lower_bounds_on_a_single_sphere_and_for_hadwiger_debrunner_numbers.md#main) 仍适用。$\square$

这里使用的斜率表只包含对数多种 $c$。它没有在 [1279](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md#main) 要求的完整交叉表上近似读取平方损失。

<a id="english"></a>

## English proof

For fixed $s\ge1$ write $D_s=\binom{s+3}2-2$. In every fixed $d\ge D_{s+1}-1$, weak $1/R$-nets for convex sets can require $\Omega_s(R^{s+1}\log R)$ points, even with the samples on a common sphere in general position.

Use (1) and (2) with $x\in[M]_0^s,z\in[M]_0,y\in[(s+2)M]_0$, for even $M$, where $[m]_0$ consists of the first $m$ nonnegative integers. The parameters are $a\in[M]_0^s,b\in[M]_0$ and powers of two $1\le c\le M$. Each row has $M^{s+1}$ entries. Take hulls of all its half-subsets.

For a piercing point let $c_0$ be the least participating $c$. In any convex representation the means and the four covariances $V,W,D,H$ of Section 2 are fixed. A vector in the kernel of $V$ gives a constant linear form on $X$ and hence annihilates $W$. Choose $u$ with $Vu=W$. Set $U=Z-\mu_Z-u^\top(X-\mu_X)$. It is uncorrelated with $X$ and $J=\operatorname{Cov}(U,Y)=H-u^\top D$ is common. Although $\sigma^2=\mathbb E U^2$ is unknown, it equals $\operatorname{Cov}(U,Z)$ and is at most $M^2$. Rounding has standard deviation at most $1/2$, giving (3). From the least participating $c$ we get $J\le(c_0+1/2)M$. Thus every representation at slope $c$ has standard deviation at most $B_c=M(\sqrt{(c_0+1/2)/c}+1/(2c))$. By geometric summation (4) follows.

For fixed $c$ replace $D$ by $D-cW/M$ in the complementary width proof of 1274. If the eigenvalues of $V$ are $\sigma_i^2$, at most $C_s M^s/\prod_i(1+\sigma_i)$ rows participate for this $c$, since $a$ fixes the integer intercept via the means. Mark all entries satisfying the two inequalities of Section 3. Every representation uses a mark by taking the expectation of the sum of standardized squares in positive variance directions, with the last square scaled by $B_c^2$. The expectation is at most $s+1$. The box estimate gives $O_s(\prod_i(1+\sigma_i))$ marked abscissae $x$ and for each at most $1+2\sqrt{s+1}B_c$ choices of $z$. Summing costs $O_s(M^{s+1})$ marks per point across all rows.

Each of the $M^{s+1}(1+\lfloor\log_2 M\rfloor)$ rows eventually requires more than $M^{s+1}/2$ marks. Take the largest even $M\le R/(2(s+2))$. The trace of $xx^\top$ is available, so the spherical realization of 1275 applies. $\square$
