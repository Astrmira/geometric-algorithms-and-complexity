# 579　只用横距分位数控制谱重数，并在同一尺度迫使高度增长

2026-12-18 · [English proof](#english) · [行扩张与谱](573_only_constantly_many_small_singular_directions_under_row_spread.md#growth) · [真实行的割线斜率](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) · [重复使用条件](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)

<a id="main"></a>

## 1　传播只需一批点中有两个相隔够远

给 $N$ 个标号上的行表，每行横坐标互异、跨度至多一。采用 [573 式 (1)](573_only_constantly_many_small_singular_directions_under_row_spread.md#main) 的密度要求，指数 $p>1,G>0$ 固定。$M$ 包含各行内全部三点内插泛函。假定 $0<\rho<1$，$0<w\le1$，且每行中所有大小至少为本行 $\rho$ 比例的子集，横向跨度都至少为 $w$。令
$$
           Q=8/w,\qquad \epsilon=Q^{-C(1+\log\log(4N))}.
$$

**引理 1。** 存在只依赖 $p,G$ 的 $C,K$，当 $\rho$ 充分小时，下列结论成立。

1. 对任意 $v\ne0$，若 $\|Mv\|_\infty\le\epsilon\|v\|_\infty$，则绝对值不超过 $\epsilon\|v\|_\infty$ 的项少于 $C\rho N$。
2. 至多 $K$ 个奇异值不超过 $\epsilon/\sqrt N$，含零，重数按列数计。添加任意行后上述结论仍成立。

**证明。** 归一化 $\|v\|_\infty=1$。若行中有至少 $\rho$ 比例的项绝对值至多 $t\ge\epsilon$，可取相距至少 $w$ 的两个这样的位置。穿过本行首末项的直线在两处的绝对值至多 $2t$，故在全行上的变化至多 $4t/w$。整行的绝对值都至多 $Qt$。记门槛 $t,Qt$ 下的全表小值比例为 $u,u'$。按未达到和达到行内比例这两类行，用两次密度要求得
$$
                        1\le (1-u)^p(1-\rho)^{-G}+(u')^p .
$$
与 573 第 2 节相同，$(1-\rho)^{-G}\le1+C_1\rho$，故从 $u\ge2C_1\rho$ 起有 $(u')^p\ge u/2$。到固定正常数后用 $1-(1-u)^p-u^p$ 在中间紧区间上严格为正，最后用 $1-u'\le 2(1-u)^p$。由于假设排除了单点达到门槛，$\rho>1/N$，至多 $O_{p,G}(1+\log\log(4N))$ 步就覆盖全表，给出第 1 项。

取 573 第 3 节的固定二分次数 $h$，满足 $2^{-h(p-1)}(2(h+1))^G<1/2$。若小奇异空间维数大于 $2^{h-1}$，用其中的常数一及另外 $2^{h-1}$ 个独立向量，按该节作同时二分。每个开符号类至多 $N/2^h$ 项。全部近零标号比例至多 $hC\rho$。损失至少半行者占比至多 $2^G(hC\rho)^p<1/2$。其余每行至多经过 $h+1$ 个开符号类，必有一类保留至少 $1/(2(h+1))$ 的原行，按密度求和占比也小于一半，矛盾。附加行用奇异值极小极大原理，或先用原行的小值结论再比较两个矩阵的二范数。$\square$

<a id="quantile"></a>

## 2　从同一批真实行选出一个双向可用的宽度

取相同密度假设，原行数 $J$，原行长全为 $m$。设 $\lambda\to0$，$\lambda m\to\infty$。以下取 $\lambda$ 足够小。记 $s=\lceil\lambda m\rceil$。

**引理 2。** 有常数 $C_0=C_0(p,G)$，可取至少 $\lambda^{C_0}J$ 行和一个公共的 $w\in(0,1]$。在这些行的**每一条原行**中，

* 有 $s$ 项落在长度为 $w$ 的区间中；
* 任意 $2s$ 项的跨度都至少为 $w$。

**证明。** 取固定整数 $b>(G+1)/(p-1)$，按全表横序切成 $B=\lceil\lambda^{-b}\rceil$ 块，块长至多 $\lceil N/B\rceil$，空块略去。若 $B>N$ 则直接用单项块。否则由密度要求，遇某块至少 $s/8$ 项的行比例至多
$$
                   B(2/B)^p(\lambda/8)^{-G}=o(1).
$$
其余每行取含 $2s$ 项的最短横区间，在选出的连续 $2s$ 项中舍掉首末所属的块。两块间还剩至少 $s$ 项。取两块之间全部完整块的首末标号横距为本行的 $w$。它不超过所取最短区间的长度，又覆盖所剩项，故为正。按块端点只有至多 $B^2$ 种选择。保留最多的一类，取 $C_0=2b+2$ 即可。全表并列横坐标按固定顺序处理，行内无并列。$\square$

<a id="growth"></a>

## 3　宽度越小，同一高度档允许的行越少

再假定有 378 式 (3) 中的斜率与带宽约束，及 373 式 (1) 的重复使用条件。原参数 $N=rm$，$J=rD$，$L=\log(2R)$，$T\ge1$，$\lambda m\gg L$。对引理 2 选出的行令
$$
                 P=\max\{2,1/(160w)\},\qquad Q=8/w.
$$

**引理 3。** 任意 $[h,Ph)$，$h>0$，所含入选行数至多
$$
                          O\left(\frac{r T L^2}{\lambda^2}\right).
$$
并且 $P\ge Q^{1/12}$。本结论在入选行后来被删短时仍可对**行号**使用，允许整批 $s$ 项都被删光。

**证明。** 取入选行 $i$。对集中的 $s$ 项，用斜率 $s_i$ 过其中一点的直线作带中心。由割线条件，半宽 $10wH_i$ 足够。另有原整行的半宽 $H_i/100$，两者用较小者，带中心随之选择。记实际半宽为 $v_i$。若 $H_i$ 在所取档内，则 $16v_i\le h$，因为
$$
                     P\min(160w,16/100)\le1.
$$
取 $t=\lceil C_2 TL^2/\lambda\rceil$，常数足够大。373 式 (1) 至多允许 $s/2$ 项在此档已有至少 $t$ 次先前使用。故每行至少贡献 $s/2$ 次各标号在本档最早的 $t$ 次使用，合计至多 $Nt$。即得上界。由 $Q\le1280P$ 和 $P\ge2$ 得 $Q\le P^{12}$。全部计算均对原表进行。$\square$

三个引理对 $w$ 没有数值下限。第 1 节用较大的一组点确定传播距离，第 3 节只用较小的一组点限制档内的行数。若直接用最小两点距离代入第 3 节，那里没有足够多的出现可以收费。

<a id="english"></a>

## English proof

Assume the row spread condition of Note 573, equation (1), with fixed $p>1,G>0$ on $N$ labels. Each row has distinct abscissae and span at most one. Let $M$ contain all interpolation triples.

**Quantile propagation.** Suppose every subset containing at least a $\rho$ fraction of any row spans at least $w$, where $0<w\le1$. Set $Q=8/w$ and $\epsilon=Q^{-C(1+\log\log(4N))}$. There are constants $C,K$ depending only on $p,G$ such that, for sufficiently small $\rho$, every nonzero $v$ with $\|Mv\|_\infty\le\epsilon\|v\|_\infty$ has fewer than $C\rho N$ entries of absolute value at most $\epsilon\|v\|_\infty$. At most $K$ singular values, including zeros and counted on the column side, are at most $\epsilon/\sqrt N$. The conclusions persist upon appending equations.

Normalize the maximum norm to one. If a $\rho$ fraction of a row has absolute value at most $t\ge\epsilon$, two such positions are separated by at least $w$. The line through the row extremes has absolute value at most $2t$ there and varies by at most $4t/w$ on the row. Thus the entire row is bounded by $Qt$. If $u,u'$ are global small fractions at these thresholds, spread gives
$$
                     1\le(1-u)^p(1-\rho)^{-G}+(u')^p .
$$
As in Note 573, write $(1-\rho)^{-G}\le1+C_1\rho$. Starting at $u\ge2C_1\rho$ gives $(u')^p\ge u/2$, followed by constant progress on a compact middle interval and $1-u'\le2(1-u)^p$ at the end. Since $\rho>1/N$ by the singleton condition, coverage would take $O_{p,G}(1+\log\log(4N))$ steps, contradicting normalization for large $C$.

Take the fixed $h$ of Note 573 with $2^{-h(p-1)}(2(h+1))^G<1/2$. If the small right singular space has dimension greater than $2^{h-1}$, use the constant and $2^{h-1}$ further independent vectors for the simultaneous bisections there. Open sign classes have size at most $N/2^h$. A fraction at most $hC\rho$ is near a bisector, so fewer than half the rows lose half their entries, by $2^G(hC\rho)^p<1/2$. Each other row visits at most $h+1$ classes after deletion because every sign follows its affine interpolant. Summing spread over classes at fraction $1/(2(h+1))$ bounds these rows by less than half as well. For added equations use monotonicity of the singular values and the original residual bound.

**Common width.** For $J$ rows of equal length $m$, take $\lambda\to0$ with $\lambda m\to\infty$ and $s=\lceil\lambda m\rceil$. At least $\lambda^{C_0}J$ rows share one $w>0$ such that some $s$ entries fit in width $w$, but every $2s$ entries span at least $w$. Here $C_0$ depends only on $p,G$.

Cut the global horizontal order into at most $B=\lceil\lambda^{-b}\rceil$ equal-size blocks up to rounding, with integer $b>(G+1)/(p-1)$. If $B>N$ use singletons. Otherwise the fraction of rows meeting a block in at least $s/8$ positions is at most $B(2/B)^p(\lambda/8)^{-G}=o(1)$ by a union bound. In each remaining row choose a shortest interval containing $2s$ entries. Drop the global blocks of its first and last selected entries. The width between the outermost labels of all intervening full blocks covers at least $s$ entries and does not exceed the shortest span. It is positive by row distinctness. Global ties are broken consistently. There are at most $B^2$ choices, so $C_0=2b+2$ suffices.

**Matching growth.** Assume also Note 378, equation (3), and Note 373, equation (1), with $N=rm$, $J=rD$, $L=\log(2R)$, $T\ge1$ and $\lambda m\gg L$. Put $P=\max(2,1/(160w))$. Any bin $[h,Ph)$ contains $O(rTL^2/\lambda^2)$ selected rows, even if we later trim away the entire cluster of $s$ entries. Moreover $P\ge Q^{1/12}$.

For those $s$ entries, a line of the prescribed row slope through one of them allows half-width $10wH_i$. Alternatively take the original band of half-width $H_i/100$. The smaller half-width $v_i$ satisfies $16v_i\le h$ since $P\min(160w,16/100)\le1$. With $t=\lceil C_2TL^2/\lambda\rceil$ for large $C_2$, at most half of these entries have $t$ prior occurrences within this bin by Note 373. Charging the first $t$ occurrences per label in the original table gives the claim. Finally $Q\le1280P\le P^{12}$. $\square$
