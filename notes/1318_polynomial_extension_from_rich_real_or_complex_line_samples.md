# 1318　只在指定长行上检验低次多项式即可

2026-12-24 UTC · 手册第 2 问 · [投影秩](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#scale) · [临界子图](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#select) · [English proof](#english)

<a id="main"></a>

## 1　次数可到平均行长的固定比例

用 1315 的 $N=a^2m,\ J=am^2,\ I=a^2m^2,\ a\le m$、矩形关联界及其选出的同一子图 $G$。在两侧单射的任一复射影实现上，任取含全部指定点的仿射图。记这些点为 $P_v$。不需要各行平行类，也不要求点集为直积。

**定理。** 固定正密度 $\Delta$ 时存在 $\delta>0$，只依赖 $\Delta$ 和矩形界常数。充分大的 $a$ 时，对 $0\le d\le\delta a$，任一复值函数 $h$ 若在 $G$ 的每行指定点上能用该行仿射参数的次数至多 $d$ 的多项式给出，则全部点上的值由唯一一个总次数至多 $d$ 的二元多项式给出。若密度为 $a^{-o(1)}$，对任意固定 $\epsilon>0$ 可取 $d\le a^{1-\epsilon}$。

**次数零**也可用次数一的证明，最后取常数泰勒项即可。反向限制显然成立。因此满足逐行限制的线性空间维数恰为 $\binom{d+2}2$。

<a id="weighted"></a>

## 2　标量变量用不同权重

下文令 $D=\max(1,d)$，$k,l$ 分别为最小点度和最短行长。取整数 $r\ge 4D$。对 $X,Y,Z$ 赋权 $1,1,D$。在 $(P_v,h_v)$ 上求值加权次数至多 $r$ 的全部多项式。每行的局部限制落入一元参数次数至多 $r$ 的空间，因横纵坐标均为仿射函数，$h$ 在本行有指定次数界。只要 $r+1<l$，用 1313 第 2–3 节可得
$$
      \operatorname{rank}\le\frac{J(r+1)}{k^2(1-(r+1)/l)^2}.          \tag{1}
$$
取 $Z$ 的幂不超过 $\lfloor r/(2D)\rfloor$，$X,Y$ 总次数不超过 $\lfloor r/2\rfloor$，得到至少 $r^3/(16D)$ 个不同单项式。选择参数使这比 (1) 大且 $r<k$、$r/l\le1/4$。

固定密度时 $k\ge c m,\ l\ge c a$，先固定 $r=\lfloor ca/8\rfloor$，可假定 $c\le1$。式 (1) 至多 $C_c ar$。将 $\delta$ 取得足够小即可。变动密度时不妨 $0<\epsilon<1$，取 $r=\lfloor a^{1-\epsilon/4}\rfloor$，此时 $r^2/(aD)\ge a^{\epsilon/2+o(1)}$，且 $k,l$ 均远大于 $r$。

<a id="glue"></a>

## 3　由一段泰勒展开恢复全部函数值

取一份非零且加权次数最小的消失多项式 $F(X,Y,Z)$。若不含 $Z$，则每行超过 $r$ 点迫使它在每条行线上恒为零，过任一点已有多于 $r$ 条不同的线，矛盾。由最小性及特征零，有一标号 $v_0$ 使 $F_Z(P_{v_0},h_{v_0})\ne0$。局部隐函数记为 $f$。

将各行的多项式 $h_i(t)$ 代入 $F$，得到次数至多 $r$ 的一元多项式，故各自为恒等式。于是经过 $P_{v_0}$ 的每一行在附近与 $f$ 相符。令 $H$ 是 $f$ 在此点截至 $d$ 次的泰勒多项式。沿每条入射行，它都给出整行多项式 $h_i$。代回 $F$ 时得到总次数至多 $r$ 的二元多项式，在过该点的至少 $k>r$ 条线上为零，故恒等为零。

令 $U$ 为满足 $h_v=H(P_v)$ 且 $F_Z(P_v,h_v)\ne0$ 的点，$V$ 为其邻行。局部唯一性使每条 $V$ 行的行多项式就是 $H$ 的限制。每行至多 $r$ 点不在 $U$，因为代入的 $F_Z$ 在至少一点不为零。按 1315 第 2 节，这个非空矩形的边占比至少为 $pu$ 和 $p(1-r/l)v$，故两端比例都有一致正下界。

这里要处理 $d$ 可能占 $l$ 的**固定小比例**。记所有相符点、相符行的占比为 $\alpha,\beta$。不符行至多有 $d$ 个相符点。若结论没有统一的 $\delta$，取 $\delta\downarrow0,\ a\to\infty$ 的失败列，则必有 $d/l\to0$。变密度情形也有此性质。此时跨组边占比至多 $d/l=o(1)$。照 1315 第 3 节，先得 $\alpha,\beta\to1$，再由不符点的所有邻行不符、不符行至少 $l-d$ 个点不符及矩形界排除剩余的不符块。矛盾。唯一性由每行超过 $d$ 点、不同支撑线数超过 $d$ 即得。$\square$

加权选择使每行局部空间只需 $r+1$ 项。若先将三变量等权截到 $r$，再容许行次数增至 $dr$，同一计数会损失可检验的次数范围。

<a id="english"></a>

## English proof

Consider the subgraph selected in 1315 with $N=a^2m$, $J=am^2$ and $a\le m$. In any sidewise injective complex projective realization take an affine chart containing all points. At fixed positive density and for all sufficiently large $a$, a complex function which agrees on the designated points of each row with a univariate polynomial of degree at most $d\le\delta a$ agrees everywhere with one unique bivariate polynomial of total degree at most $d$. Here $\delta>0$ depends only on the density and the rectangle constant. At density $a^{-o(1)}$ one can take $d\le a^{1-\epsilon}$ for any fixed $\epsilon>0$.

Set $D=\max(1,d)$. Evaluate all monomials of weighted degree at most $r$ on $(P_v,h_v)$, with weights $1,1,D$. Their restrictions lie in row polynomial spaces of dimension $r+1$, giving (1) by 1313 with minimum point degree $k$ and row size $l$. There are at least $r^3/(16D)$ monomials by restricting the last exponent to $\lfloor r/(2D)\rfloor$ and the first two to total degree at most $\lfloor r/2\rfloor$. At fixed density $k\ge cm$, $l\ge ca$, take $r=\lfloor ca/8\rfloor$ and $\delta$ sufficiently small. Then $r\ge4D$, $r<k$, $r/l\le1/4$ and the monomial count exceeds (1), which is $O_c(ar)$. At varying density with $0<\epsilon<1$ take $r=\lfloor a^{1-\epsilon/4}\rfloor$, using $r^2/(aD)\ge a^{\epsilon/2+o(1)}$.

Take a nonzero vanishing polynomial $F$ of least weighted degree. It involves the last variable since a polynomial in the first two variables vanishing on all the samples contains more than $r$ different lines. Its last derivative is nonzero somewhere by minimality and characteristic zero. Every row polynomial gives an identity in $F$ by the degree bound. At the chosen point the implicit analytic function therefore agrees locally with the row polynomial in every incident direction. Its Taylor polynomial $H$ through degree $d$ agrees on each such whole line. Substituting $H$ in $F$ gives a bivariate polynomial of degree at most $r$ vanishing on more than $r$ lines. Hence it vanishes identically.

At every match with nonzero last derivative all incident rows agree with $H$ by local uniqueness. Each such row has at most $r$ exceptional zeros of the derivative. Thus the rectangle of these matches and their neighboring rows has edge fraction at least $p$ times the point fraction and $p(1-r/l)$ times the row fraction, forcing both fractions to be bounded below by 1315. Every nonmatching row has at most $d$ matches. If no uniform $\delta$ worked take failures with $\delta\downarrow0$ and $a\to\infty$, so $d/l\to0$, also true at varying density. The two-block argument of 1315 now gives agreement everywhere, since a residual mismatch rectangle would have all the neighbors of its points and at least a $1-d/l$ fraction of each row. Uniqueness follows by counting distinct lines. The space of functions has dimension $\binom{d+2}2$. $\square$
