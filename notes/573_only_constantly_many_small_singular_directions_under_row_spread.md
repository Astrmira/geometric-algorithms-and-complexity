# 573　密度扩张下只有常数个极小奇异方向

2026-12-18 · [English proof](#english) · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [三点泛函](434_affine_dependencies_on_sparse_earlier_layers.md#main) · [离散火腿三明治定理](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Matousek/Matousek3.pdf#page=10)

<a id="main"></a>

## 1　允许行长不同

给 $N$ 个标号上的 $J$ 行，每行 $S$ 有至少 $d$ 项，横坐标行内互异。设固定 $p>1,G>0$，对任意标号集合 $W$ 和 $0<\lambda\le1$，
$$
         \frac{\#\{S:|S\cap W|\ge\lambda |S|\}}{J}
                     \le (|W|/N)^p\lambda^{-G}.                  \tag{1}
$$
取 $M$ 为各行内所有三点内插泛函的矩阵，即以横坐标中间项的高度减去两端高度的线性内插。记 $H\ge1$ 为各行横向跨度除以本行最小横距之比的最大值。奇异值指 $M^\top M$ 的 $N$ 个特征值的非负平方根，含零。

**定理 1。** 存在仅依赖 $p,G$ 的 $C,K$，对充分大的 $d$，置
$$
       \epsilon=(8H)^{-C(1+\log\log(4N))}.
$$
有以下结论。

1. 若 $\|Mv\|_\infty\le\epsilon\|v\|_\infty$ 且 $v\ne0$，则
$$
       \#\{u: |v_u|\le\epsilon\|v\|_\infty\}< CN/d.               \tag{2}
$$
2. 奇异值至多 $\epsilon/\sqrt N$ 的总重数不超过 $K$。在相应右奇异子空间的任一非零向量上，(2) 都成立。可以先减去任意全局仿射高度，只要对所得非零向量重新归一化。

若每个横坐标是 $O(\log N)$ 位的有理数，则 $H=N^{O(1)}$，这里的奇异值门槛至少为 $2^{-O(\log N\log\log N)}$。结论允许常数个非零奇异值低于门槛。它没有给最小正奇异值的多项式下界。

<a id="growth"></a>

## 2　从两点传播到一整行

先令 $\|v\|_\infty=1$。若某行有两点的绝对值都不超过 $t\ge\epsilon$，则整行的绝对值至多 $8Ht$。确实在本行两极点间作直线，行内各值与它相差至多 $\epsilon$。这条直线在上述两点处绝对值不超过 $2t$，沿全行变化至多 $4Ht$。加回 $\epsilon$ 即可。

设 $a$ 为绝对值至多 $t$ 的标号比例，$a'$ 为门槛升到 $8Ht$ 后的比例。没有两项达到小值条件的行，在旧补集中至少占本行的 $1-1/d$。其余行全部含在新小值集中。两次用 (1) 得
$$
                 1\le (1-a)^p(1-1/d)^{-G}+(a')^p.               \tag{3}
$$
以下说明若 $a\ge C_0/d$，则经过 $O_{p,G}(1+\log\log(4N))$ 步必有 $a=1$。

* 对充分大 $d$ 有 $(1-1/d)^{-G}\le1+C_1/d$。若 $a\ge 2C_1/d$，则 $(a')^p\ge a/2$。迭代
  $\ln(1/a')\le (\ln(1/a)+\ln 2)/p$，在上述步数内达到某个固定 $a_0>0$。
* 在 $[a_0,1-a_1]$ 上，$1-(1-a)^p-a^p$ 的最小值为正，其中 $a_1>0$ 为足够小的常数。由 (3)，充分大 $d$ 下只需常数步即可达到 $1-a_1$。
* 写 $w=1-a$。由 $(a')^p\le a'$，有 $w'\le2w^p$。取 $a_1$ 使 $2w^p\le w^{(p+1)/2}$ 对 $w\le a_1$ 成立。再经上述步数有 $w<1/N$，于是 $w=0$。

取 $C$ 大于初始常数并给步数留出一整步。从门槛 $\epsilon$ 开始，若 (2) 失败，则在门槛仍小于一时覆盖所有标号，矛盾。这里 (1) 在 $\lambda=1$ 时的首项系数一是重要条件。

<a id="dimension"></a>

## 3　用少量超平面同时切分

令 $V$ 为定理中的右奇异子空间。对 $v\in V$ 有
$$
      \|Mv\|_\infty\le\|Mv\|_2\le(\epsilon/\sqrt N)\|v\|_2
                          \le\epsilon\|v\|_\infty .
$$
它包含常数向量和横坐标向量。选固定整数 $h$ 足够大，使
$$
                     2^{-h(p-1)}(2(h+1))^G<1/2.                  \tag{4}
$$
若 $\dim V\ge1+2^{h-1}$，取常数一以外的 $2^{h-1}$ 个独立基坐标，将标号映到 $\mathbb R^{2^{h-1}}$，连常数一仍线性无关。

连续做 $h$ 次离散火腿三明治二分。每一次同时二分上一步的全部开符号类，数目至多 $2^{h-1}$。每个开半空间含每类至多一半的标号，重合点按重数计，可由微扰后取极限。每个超平面的方程拉回为 $V$ 中的非零向量，归一化到无穷范数一。最终每个全开符号类至多 $N/2^h$ 个标号。

对每个方程删去绝对值至多 $\epsilon$ 的标号，删去的并集比例小于 $hC/d$。按 (1)，至少半行被删的行比例至多 $(hC/d)^p2^G=o(1)$。在每条行上，每个方程在余项上的符号与两极点间仿射函数的符号相同，按横序至多变一次。故每一条剩下至少半行的行，都在某个全开符号类里有至少 $1/(2(h+1))$ 的原行项。用 (1) 在全部符号类求和，此类行比例至多
$$
              2^h(2^{-h})^p(2(h+1))^G<1/2,
$$
矛盾。可取 $K=2^{h-1}$。$\square$

这个证明不需要随机抽行，不要求行两两只交一点。若另添线性约束，极小奇异值个数仍不增加，(2) 仍适用于新小奇异子空间。仿射平移的结论要求附加约束也消去仿射高度。

<a id="english"></a>

## English proof

Let $J$ rows on $N$ labels each have at least $d$ entries and distinct abscissae within a row. Assume that for every label set $W$ and $0<\lambda\le1$ the proportion of rows with $|S\cap W|\ge\lambda |S|$ is at most $(|W|/N)^p\lambda^{-G}$, for fixed $p>1,G>0$. Let $M$ consist of all within-row three-point linear interpolation errors, and let $H$ be the maximum, over rows, of the ratio of span to minimum horizontal gap.

**Theorem.** For constants $C,K$ depending only on $p,G$ and all sufficiently large $d$, put $\epsilon=(8H)^{-C(1+\log\log(4N))}$. Any nonzero $v$ with $\|Mv\|_\infty\le\epsilon\|v\|_\infty$ has fewer than $CN/d$ entries of magnitude at most $\epsilon\|v\|_\infty$. At most $K$ singular values, including zeros and counted via $M^\top M$, are at most $\epsilon/\sqrt N$. The entry bound applies throughout their right singular subspace, including after subtracting any global affine function of the abscissae and renormalizing a nonzero result.

**Propagation.** Normalize $\|v\|_\infty=1$. If two entries on a row have magnitude at most $t\ge\epsilon$, the affine interpolant through the row extremes has magnitude at most $2t$ there. Its variation throughout the row is at most $4Ht$, so all entries have magnitude at most $8Ht$. Write $a,a'$ for the fractions of small entries at thresholds $t,8Ht$. Each row either has proportion at least $1-1/d$ in the initial complement or is contained in the enlarged small set. Thus
$$
                   1\le (1-a)^p(1-1/d)^{-G}+(a')^p.
$$
For large $d$ write $(1-1/d)^{-G}\le1+C_1/d$. From $a\ge2C_1/d$ we get $(a')^p\ge a/2$. Iterating $\ln(1/a')\le(\ln(1/a)+\ln 2)/p$ reaches a fixed positive fraction in $O_{p,G}(1+\log\log(4N))$ steps. On any intervening compact subinterval of $(0,1)$ use the positive minimum of $1-(1-a)^p-a^p$ for constant progress. Finally $w=1-a$ satisfies $w'\le2w^p\le w^{(p+1)/2}$ for small enough $w$. After the same order of steps $w<1/N$, so $w=0$. Starting at $\epsilon$ with $C$ sufficiently large would cover every entry before reaching magnitude one, a contradiction.

**Dimension.** In the indicated subspace $V$ the norm hypothesis holds by $\|Mv\|_2\le\epsilon\|v\|_2/\sqrt N$. Both the constants and the abscissa vector belong to $V$. Choose a fixed $h$ with $2^{-h(p-1)}(2(h+1))^G<1/2$. If $\dim V\ge1+2^{h-1}$, use $2^{h-1}$ basis vectors independent together with the constant vector as coordinates of the labels. Apply the [discrete ham sandwich theorem, Theorem 2.5](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Matousek/Matousek3.pdf#page=10) successively $h$ times. Each cut simultaneously bisects the at most $2^{h-1}$ current open sign classes. Ties and multiplicities are allowed by perturbation and passage to a limit. Each open sign cell contains at most $N/2^h$ labels. Each cutting equation pulls back to a nonzero vector of $V$, which we normalize in the maximum norm.

Delete the union of their entries of magnitude at most $\epsilon$. Its density is below $hC/d$. At most a fraction $(hC/d)^p2^G=o(1)$ of the rows lose at least half their labels. On the remaining entries of a row each sign agrees with an affine function of the abscissa, so changes at most once. All but a vanishing fraction of rows must therefore have at least $1/(2(h+1))$ of their original entries in one open sign cell. Summing the spread bound over the cells gives at most $2^{-h(p-1)}(2(h+1))^G<1/2$, a contradiction. $\square$

For logarithmic-bit rational abscissae the threshold is at least $2^{-O(\log N\log\log N)}$. The theorem permits a bounded number of much smaller positive singular values.
