# 674　从一个位置向两侧查找，只给超过实测量的部分取指数矩

2026-12-19 · [English proof](#english) · [多步查表](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [带质量的有序表](665_weighted_decoding_of_random_intervals_with_one_short_lookup.md#main)

<a id="main"></a>

## 1　把实测接触数留在右边

沿用 665 的独立标记和减半。大样本后的辅助随机性记为 $\xi$，独立于减半。对象 $u$ 的名单 $J_u$ 只含可选标签。令
$$
        w_u=|J_u|,\qquad g_u=|J_u\cap G|,\qquad
        Z_u=(p w_u-8g_u)_+ .
$$
考虑一组对象，可以是全体也可以是一个档。小样本给出有序轴上的记录，带非负质量，表中各次出现全计入总质量 $M$。设 $T$ 是对象数量。

**定理 1。** 每份对象能以统一正概率读出，每次成功只用一种读法。具体地，给定大样本和 $\xi$ 后，对减半的成功率至少为 $\delta>0$。在同一有序轴上，给出一条起始记录和至多 $d$ 条其他记录即可枚举常数份候选名单，其中 $d$ 固定。允许有限种类型。假设给定两份样本后对 $\xi$ 成立

* 从起始记录到各所用记录的闭区间在每个位置的重数期望至多 $D$，各轴分别计。
* 每份确切读法的使用次数期望至多 $D$ 乘其中全部记录质量的积。

则存在只依赖这些常数的 $c,C>0$ 使
$$
                     \mathbb E\sum_u e^{c Z_u}
                         \le C\,\mathbb E(M+T).                 \tag{1}
$$
没有其他记录的情形也包括在内。若对象分成 $j\ge0$ 各档，常数不变，每档 $\mathbb E M_j=O(N)$ 而 $\mathbb E T_j=O(2^{-j}N)$，则
$$
                       \mathbb E\sum_{\text{全部 }u} e^{c Z_u/2}
                                     =O(N).                     \tag{2}
$$

<a id="proof"></a>

## 2　证明

取 $t\ge1$。成功且 $Z_u\ge t$ 蕴含 $pw_u\ge t$ 和 $g_u<pw_u/8$。令 $k=\lceil\exp(t/(64(d+1)))\rceil$。若某次查找所走闭区间的总质量大于 $k$，对两样本固定后按区间内每项质量相加，得这批成功数的期望至多 $DM/k$。

对其余读法，从给定起始项可在每个方向走到的记录总质量至多 $k$，因为走到最远者的闭区间中已经包括该向所有可达记录。同位也都算。故这些读法的乘积质量总和至多 $C_1 M(2k)^d$，先按起始项内部求和，再对起始项求和。

给定小样本，枚举出的每份名单早已确定，即使真正成功要再依赖大样本。其可选标签的大样本标记数随机支配 $\operatorname{Bin}(w,p/4)$。上面两个必要条件的同时发生概率至多 $e^{-t/32}$。先在给定两样本时用确切读法重数界，再对大样本取条件期望，得到
$$
           \mathbb E\#\{u:Z_u\ge t\}\le
           (C_2/\delta)\mathbb E M\,(k^{-1}+(2k)^d e^{-t/32}).
$$
这里最后用给定大样本和辅助随机性后的成功率转回原数。积分给 (1)。每档由柯西不等式得到 $\mathbb E\sum e^{c Z_u/2}=O(2^{-j/2}N)$，求和即 (2)。$\square$

<a id="cost"></a>

## 3　对三维切割只须再控制三次方

若每份 $u$ 只含常数只常复杂度凸体，名单是与这份闭集接触的全部非真面，用 635 的局部切割，(2) 给出总费用期望
$$
                         O\left(N+\mathbb E\sum_u g_u^3\right).
$$
因为 $p w_u+g_u\le Z_u+9g_u$。若纯标记数另有可求和的指数矩，可将 $p w_u+g_u$ 也升为指数矩。以上两个推论都不用假定 $Z_u,g_u$ 独立。

这个分离使我们可以先验证查表与几何次序，再单独研究纯标记。尤其允许 $g_u$ 本身只有低阶矩，或进一步用实际交点数改善局部费用。

<a id="english"></a>

## English proof

Use the two samples and the auxiliary choices $\xi$ of Note 665. For an object with list of eligible labels $J_u$, set $w_u=|J_u|$, $g_u=|J_u\cap G|$ and $Z_u=(pw_u-8g_u)_+$. A small-sample table places nonnegative masses on ordered axes, with total mass $M$. Let $T$ count the objects.

**Claim.** Given the large sample and auxiliary choices, every object is decoded with probability at least $\delta>0$ over thinning. Choose only one reading on success. One starting record and at most $d$ other records on its axis give boundedly many candidate lists, with $d$ fixed. Given both samples, suppose the following hold in expectation over $\xi$. The closed intervals from the starting records to the other records have depth at most $D$ at every position. Each exact reading has multiplicity at most $D$ times the product of all its record masses. Then for constants $c,C>0$,
$$
                    \mathbb E\sum_u e^{cZ_u}\le C\mathbb E(M+T).
$$

For $Z_u\ge t\ge1$ one needs $pw_u\ge t$ and $g_u<pw_u/8$. Put $k=\lceil\exp(t/(64(d+1)))\rceil$. On fixing both samples, readings traversing an interval of mass above $k$ have expected count at most $DM/k$ by the depth bound. Otherwise the reachable mass per direction is at most $k$, including ties, by taking the farthest reachable position. Summing products first for each start gives total product mass $O(M(2k)^d)$.

Given the small sample each enumerated list is fixed. The large marked count dominates $\operatorname{Bin}(w,p/4)$ and the two necessary conditions have joint probability at most $e^{-t/32}$. Use the exact multiplicity estimate conditional on both samples before averaging over restoration. Thus
$$
  \mathbb E\#\{u:Z_u\ge t\}\le
       (C'/\delta)\mathbb E M\,(k^{-1}+(2k)^d e^{-t/32}).
$$
Here the success probability converts the count back to the original objects. Integrate the tail to prove the claim.

For classes $j\ge0$ with uniform constants, $\mathbb E M_j=O(N)$ and $\mathbb E T_j=O(2^{-j}N)$, Cauchy–Schwarz bounds the expected sum with exponent $c/2$ by $O(2^{-j/2}N)$ per class. Hence the total is $O(N)$. For the bounded-complexity pieces of Note 635 with all actual nonreal contacts on the list, $pw_u+g_u\le Z_u+9g_u$ bounds the expected cutting cost by $O(N+\mathbb E\sum_u g_u^3)$. A summable exponential moment of $g_u$ gives one for the full weight as well. Neither conclusion needs independence of the two charges.
