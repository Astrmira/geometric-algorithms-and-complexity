# 1389　每个重子表只需一个行列式分位区间

2026-12-24 UTC · 手册第 2 问 · [原体积比条件](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#main) · [抽样与抽取](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="main"></a>

## 1　异常元组可以共享任意多个标号

记 $R\ge2,\ k=\lceil n/R\rceil,\ b=\lceil(d+1)/2\rceil$。设 $\eta>0$ 固定。仍用 $v=(1,x)$，不在投影后逐列归一化。

**定理。** 存在仅依赖于 $d$ 的常数 $\rho>0$。对每个 $k$ 项子表 $S$，假设其中至少 $\eta k$ 项组成子表 $T$，使以下条件成立。写 $D$ 为 $T$ 的列秩。若 $D>1$，有像秩 $p\in\{D-1,D\}$ 的齐次线性映射 $P$ 以及一个 $V>0$，在 $T$ 中独立均匀有放回取 $p$ 项时
$$
      \Pr\{V/\Delta\le|\det(Pv_1,\ldots,Pv_p)|\le V\}\ge1-\rho .    \tag{1}
$$
像中任选同一组基，$T,P,V$ 均可依赖 $S$。允许一部分 $S$ 直接满足 1388 的非零体积比条件。对整个点表仍存在大小至多
$$
            C_{d,\eta}R^b\log(2R)(1+\log\Delta)^{b-1}                \tag{2}
$$
的凸集弱 $1/R$ 网。异常元组的行列式可为零、任意小或任意大。秩一的 $T$ 无须条件。

<a id="proof"></a>

## 2　在原秩下降时保住同一像空间

沿用 1388 第 2 节。先固定全部抽取长度、放大所需的迹指数、样本大小上界 $N$ 及第二份样本大小。再取常数 $0<\alpha<1$，使任一原秩至多 $d+1$ 的子表若在每个真超平面中的质量都不足 $\alpha$，则首份样本中存在至多原秩项相关的概率小于 $1/4$。最后取
$$
                   4N^{d+1}\rho<\alpha^{d+1}.                      \tag{3}
$$

若原空间中某真超平面含至少 $\alpha$ 比例，取其中全部标号为 $T'$。它的像仍张成 $p$ 维，否则所有来自 $T'$ 的 $p$ 元组均失败，原失败概率至少 $\alpha^p>\rho$。因此只能有 $D=p+1$，且 $T'$ 的原秩恰为 $p$。在 $T'$ 上 (1) 的失败率至多 $\rho/\alpha^p$。若 $p=1$，所有原点已重合。否则在 $T'$ 上原始与像的独立性等价。若没有这样的真超平面，就令 $T'=T$，原始样本的独立性用 $\alpha$ 保证。

在 $T'$ 取首份样本，指定 $p$ 个样本位置不满足行列式区间的概率至多 $\rho/\alpha^p$。由 (3) 和并集界，所有指定位置均成功的概率大于 $3/4$。这同时保证所有至多 $p$ 项的像列线性独立。再除去原始独立性和样本放大各自小于 $1/4$ 的失败概率，三项要求同时成立。由 1388 的证明，像坐标都用首份样本内的行列式。给每组附带相应的坐标区间，再放大到 $T'$ 的正比例即可。所得正比例相对于 $S$ 只再损失 $\alpha\eta$。按 1388 第 3 节得到 (2)。两类条件使用同一份候选表，常数用较小的保留比例。$k$ 有界时取全表。$\square$

<a id="test"></a>

## 3　一份全表核验

例如，投影固定、齐次像秩为 $d$，若全表中不满足某个区间的**有序有放回** $d$ 元组少于 $\rho(n/R)^d$，则每个 $k$ 项子表都满足 (1)，因为其元组数至少为 $(n/R)^d$。此时每个这样的子表像秩必为 $d$。不需要对所有重子表分别作并集界。对比 1388，这一检验允许极小的非零行列式出现，也会把重合标号造成的零计入异常。

<a id="english"></a>

## English proof

Use homogeneous columns with first entry one. Put $k=\lceil n/R\rceil$, $b=\lceil(d+1)/2\rceil$ and fix $\eta>0$. There is a sufficiently small $\rho>0$ depending only on $d$ for which the following condition suffices for (2). In each $k$-list there is a sublist $T$ of at least $\eta k$ labels. If its column rank $D$ exceeds one, there is a linear map of image rank $p\in\{D-1,D\}$ and a scale $V>0$ such that at least a $1-\rho$ fraction of ordered $p$-tuples with replacement have absolute image determinant in $[V/\Delta,V]$. The data may vary with the list. We may also use the nonzero determinant spread hypothesis of 1388 on some lists.

Fix the extraction and enlargement constants from 1388, with first sample size bounded by $N$. Take $0<\alpha<1$ so small that, in the absence of a fraction $\alpha$ on a proper linear hyperplane in the original span, the probability of a dependent subset of at most $D$ sample positions is less than $1/4$. Choose $\rho$ with $4N^{d+1}\rho<\alpha^{d+1}$.

If such a hyperplane exists, restrict to all its labels $T'$. These still have image rank $p$, since otherwise the failure probability on $T$ would be at least $\alpha^p$. Thus $D=p+1$ and the new original rank equals $p$. In rank one all points coincide. In higher rank independence on this restriction is equivalent to independence in the image. If no such hyperplane exists use $T'=T$. In either case any fixed $p$ positions in the first sample from $T'$ violate the determinant interval with probability at most $\rho/\alpha^p$. The union bound gives failure probability below $1/4$ for testing all such choices. Success implies image independence on every subset of at most $p$ positions. Allowing also the original independence failure and the enlargement failure, each of probability below $1/4$, there is a successful sample.

Every image reading in the ordered extraction is a determinant on this sample. Impose the coordinate intervals in the enlargement as in 1388. The resulting groups have size at least a fixed positive fraction of $k$. The same lists of dyadic averages and the same simplex nets work for both hypotheses, giving (2). $\square$

In particular, for a fixed map of image rank $d$, fewer than $\rho(n/R)^d$ bad ordered tuples with replacement on the whole input suffice to guarantee the hypothesis on every $k$-list. Each of these lists necessarily has image rank $d$.
