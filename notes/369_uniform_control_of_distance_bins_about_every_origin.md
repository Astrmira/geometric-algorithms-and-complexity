# 369　同一组网点同时控制每个原点的距离档

2026-12-17 · [English proof](#english) · [分散子集](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main) · [可变参数](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#scale)

<a id="main"></a>

## 1　原点可在看到凸集之后再选

$P$ 是任意平面 $n$ 个标号，允许重合。固定一个非恒定仿射坐标 $x$。对实数 $c$，将 $x=c$ 单列，另按 $x-c$ 的符号和 $|x-c|$ 的二进档 $[2^j,2^{j+1})$ 分组，记各组为 $G$。令 $R\to\infty$，$E=\exp(\sqrt{\log(2R)})$，给定整数 $1\le K\le n$，$n/K\le R^2$。

**定理 1。** 可以取大小至多 $(n/K) E^C$ 的点集，使每个未被击中的凸集 $Q$ 都有以下性质，对**任意** $c\in\mathbb R$ 均成立。

* 除去小于 $2K$ 个标号，$P\cap Q$ 的其余项落在至多 $5E^{30}$ 个组中。
* 更精确地，若 $K\ge E^{30}$，置 $q=\lfloor K/E^{30}\rfloor$，则在正侧和负侧分别有
  $$
                  \sum_{G\text{ 在该侧}}\min(|Q\cap G|,q)<K .        \tag{1}
  $$

常数绝对。每个 $Q$ 和每个 $c$ 可有不同的例外项和组。这里 $|Q\cap G|$ 按标号计。若 $K<E^{30}$，直接取全表。

<a id="rank"></a>

## 2　只在秩分块上使用固定原点

只证正侧，负侧反射。按 $x$ 非递减排序，并列任意排序。将整表按项数中分建二叉树，至深度 $h=\lceil\log_2(8n/K)\rceil$ 为止，单项提前停止。任意 $x>c$ 给出一个后缀，由至多 $h+1$ 个完整节点和一个不足一整叶的片段组成。片段至多含 $\lceil n/2^h\rceil\le K/4$ 项。

对每个节点，设 $s$ 为其最小横坐标。在该节点 $x>s$ 的部分上，用原点 $s$、门槛
$$
                       K'=\left\lceil K/(2(h+1))\right\rceil
$$
作 [368 第 2 节](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#scale) 的网。项数 $N<K'$ 时略过。该节以 $U=R^3$、$t=\sqrt{\log(2R)}$ 使用，即把该节的外部参数换为 $R^{3/2}$。此时 $N/K'\le 2(h+1)R^2\le U$，$T=E\log(2U)$。每层各节点成本和至多 $(n/K')E^{O(1)}$，全树为 $(n/K)E^{O(1)}$。

若 (1) 失败，可选 $K$ 个正侧标号在 $Q$ 内，每个原组至多 $q$ 项。某完整节点包含至少 $3K/(4(h+1))$ 项。因 $s>c$，丢掉 $x=s$ 最多损失 $q$ 项，仍有至少 $K'$ 项。对于 $x-s\in[2^j,2^{j+1})$，有
$$
                 x-c\in[(s-c)+2^j,(s-c)+2^{j+1}).
$$
此区间只遇至多两个旧档，故每个新档至多 $2q\le K'/T^{20}$ 项，最后一步用 $h=O(\log R)$ 和 $T=E\log(2U)$。于是节点的网已击中 $Q$，矛盾。

由 (1)，每侧含至少 $q$ 项的大组少于 $K/q\le 2E^{30}$ 个，其余项合计小于 $K$。加上零组即得第一条。$\square$

<a id="radial"></a>

## 3　距离和乘积的结果

**推论 2。** 两个独立坐标分别取网，其并仍满足同一费用界。对每个未命中凸集、平面上任一点 $z$，除去小于 $4K$ 项，到 $z$ 的非零欧氏距离落在 $O(E^{30})$ 个档中。若考察距过 $z$ 的水平线与竖线的距离之积或二者之比，所有正且有定义的值落在 $O(E^{60})$ 个档中。

**证明。** 用正交单位坐标。到 $z$ 的距离介于两个绝对坐标差的最大值和它的 $\sqrt2$ 倍之间。每对正档取积或取商至多遇两个档。对两坐标各用定理 1 即可。$\square$

可以预先指定 $E^{O(1)}$ 种投影方向并合并这些网。上述证明对每个方向内的全部平移同时成立。它没有保证可在取网后自由选取投影方向。全体标号的距离档数也没有受到限制。

[有理数复算](../experiments/verify_endpoint_measures_and_dispersed_baselines.py)核查 1,251 个不交子族、1,992 次质量收缩、685 次活跃档还原、946 组参数基线与倒数变换和 4,210 次移动原点。有限核验不代替证明。

<a id="english"></a>

## English proof

Fix a nonconstant affine coordinate $x$ on an arbitrary table $P$ of $n$ planar labels, allowing repetitions. Put $R\to\infty$, $E=\exp(\sqrt{\log(2R)})$, and let $1\le K\le n$ be an integer with $n/K\le R^2$. For each real origin $c$, separate $x=c$ and group the other labels by the sign of $x-c$ and the dyadic bin of $|x-c|$.

**Theorem 1.** A single set of at most $(n/K)E^C$ points ensures that for any convex set $Q$ it misses, and **every** $c$, all but fewer than $2K$ labels of $Q$ occupy at most $5E^{30}$ groups. More precisely, if $K\ge E^{30}$ and $q=\lfloor K/E^{30}\rfloor$, the sum of $\min(|Q\cap G|,q)$ over bins $G$ on either one side is strictly less than $K$. For smaller $K$ take the entire table.

**Proof.** Treat $x>c$ and reflect for the other side. Sort by $x$, breaking ties arbitrarily. Halve by rank to depth $h=\lceil\log_2(8n/K)\rceil$, stopping at singletons. The suffix $x>c$ is a union of at most $h+1$ complete nodes and a fragment of at most $\lceil n/2^h\rceil\le K/4$ labels.

At each node let $s$ be its least abscissa. On the part with $x>s$ use the [dispersed set estimate of 368](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#scale) with origin $s$ and threshold $K'=\lceil K/(2(h+1))\rceil$, omitting parts with fewer than $K'$ labels. Use external parameter $R^{3/2}$ there, so $U=R^3$, and take $t=\sqrt{\log(2R)}$, $T=E\log(2U)$. The local ratio is at most $2(h+1)R^2\le U$. Each depth costs at most $(n/K')E^{O(1)}$ in total, hence the entire tree costs $(n/K)E^{O(1)}$.

If the capped sum reaches $K$, choose $K$ labels of $Q$ on this side with at most $q$ per original bin. A full node contains at least $3K/(4(h+1))$ of them. Here $s>c$, so removing $x=s$ costs at most $q$, leaving at least $K'$. A bin of $x-s$ gives an interval $[(s-c)+2^j,(s-c)+2^{j+1})$ of $x-c$, meeting at most two old bins. Thus each new bin contains at most $2q\le K'/T^{20}$ for sufficiently large $R$. The node net meets $Q$, a contradiction. Each side has fewer than $K/q\le 2E^{30}$ bins with at least $q$ labels. All smaller bins on that side contain fewer than $K$ labels in total. Add the zero group. $\square$

**Corollary 2.** Combine the nets for two orthonormal coordinates. For every unhit convex set and every center $z$ in the plane, after dropping fewer than $4K$ labels, the nonzero Euclidean distances to $z$ occupy $O(E^{30})$ bins. The positive products or ratios of the absolute coordinate differences, when defined, occupy $O(E^{60})$ bins. Indeed the Euclidean distance is between the larger difference and $\sqrt2$ times that difference. Each pair of bins gives at most two product bins or two quotient bins.

One can combine $E^{O(1)}$ predetermined projection directions at the same type of cost. The simultaneous choice after constructing the net applies to origins in each fixed direction. No free subsequent choice of direction is claimed.
