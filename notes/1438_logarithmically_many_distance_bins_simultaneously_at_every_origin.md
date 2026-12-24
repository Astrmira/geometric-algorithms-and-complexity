# 1438　同一批刺点在所有原点上都只留对数多个距离档

2026-12-24 UTC · 手册第 2 问 · [二分方法](369_uniform_control_of_distance_bins_about_every_origin.md) · [固定原点，引理 4–5](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　改变秩划分的分支数

设 $0<e\le1/2$，给定平面上有限支撑的概率分布和一个固定非恒定仿射坐标 $x$。任取固定 $\xi>0$，可放置 $O_\xi(e^{-1-\xi})$ 个刺点，使对每个漏掉的凸集、每个实原点 $c$ 和每个符号 $\sigma=\pm1$，除去质量不超过 $e$ 的部分后，其余正的 $\sigma(x-c)$ 只占 $O_\xi(\log(2/e))$ 个二进档。

在按秩划分的树上使用 $\lceil e^{-\xi/4}\rceil$ 个孩子。一个后缀在每层只用一组连续的末尾孩子。预先枚举这些后缀，虽增加了成本，却把树深压到了常数。这是在允许任意小固定幂开销时改善档数的做法。此前 369 仍给出对幂次损失有显式控制的另一种选择。

<a id="english"></a>

## English proof

Fix a nonconstant affine coordinate $x$, a finitely supported probability on the plane, $0<e\le1/2$ and $\xi>0$. With $O_\xi(e^{-1-\xi})$ guards we have the following property. For every missed convex set $K$, every real $c$ and either sign, all but mass at most $e$ of the positive values of $\pm(x-c)$ in $K$ lie in $O_\xi(\log(2/e))$ dyadic bins $[2^j,2^{j+1})$.

First take equal weights and distinct abscissae in general position. For a fixed origin, on $N$ positive labels, the assertion with fewer than $k$ exceptions and $O_\xi(\log(2N/k))$ bins costs $O_\xi((N/k)^{1+\xi/4})$ guards for $1\le k\le N$. Indeed in Note 1434, Lemma 5, choose the parameter in its Lemma 4 to be $\min(1/64,\xi/32)$. The number of candidate lines is $O((N/k)^2\log^2(2N/k))$, and the final bound is linear in $N/k$ times this number to that parameter and a fixed logarithmic power. This gives the stated estimate, with the small cases included.

It suffices to take $0<\xi\le1$. With $n$ original labels, take all of them if $en<16$. Otherwise sort in $x$ and split by rank into $b=\lceil e^{-\xi/4}\rceil$ consecutive children, as equally as possible. Continue to depth $h=\lceil\log_b(8/e)\rceil=O_\xi(1)$, stopping at singletons. Every leaf has at most $en/4$ labels. At each internal node take all nonempty suffixes of whole children. Use the first abscissa $s$ of each list as fixed origin. Account for its first label separately. On the remaining positive labels use the fixed-origin result with
$$
                         k=\lceil en/(8(h+1))\rceil ,
$$
skipping lists of size below $k$. Each label is counted at most $b$ times per level. With $N$ denoting the list sizes at that level, the sum of the nonzero costs is
$$
       O_\xi\left((n/k)^{\xi/4}\sum_{N\ge k}N/k\right)
                  =O_\xi(e^{-1-\xi/2}).
$$

For a moving origin $c$, the labels strictly to the right form a suffix. Follow the child containing the last excluded label and take the children strictly to its right together at each step. If no label is excluded take the entire list. This gives at most $h+1$ stored lists and a possible leaf fragment. In every such list $s>c$ and a bin for $x-s$ meets at most two bins for $x-c$ after adding $s-c$. The first label contributes at most one further bin. The omitted mass from the lists and the leaf fragment is at most $e/8+e/4$. Reflect for the other sign.

Finally transfer to arbitrary weights and coincidences. Use the distinct-label result with tolerance $e/4$ and let $J$ be its bin bound. In the original finite support, for every subset admitting a choice of origin and sign for which deleting mass at most $e$ cannot reduce the occupied positive bins to $3J$, choose one such witness. It suffices to hit the hulls of these finitely many subsets. Approximate the probabilities by positive rational weights, replicate and perturb the labels into general position with distinct abscissae. The total variation error can be taken below $e/4$. For each witness every originally positive distance stays positive and moves by at most one bin for sufficiently small perturbations. If a perturbed witness hull were missed, the $J$ surviving bins together with their neighbors would cover all original positive labels except mass at most $e/2$, a contradiction. Take perturbations tending to zero. Keep all guards in a fixed compact box containing the hulls, replacing irrelevant guards arbitrarily there. A convergent subsequence of the padded guard lists hits the original witness hulls by closedness. This proves the assertion.
