# 634　端点在小表中仍能读到，中间多出多少项不必预先知道

2026-12-18 · [English proof](#english) · [单记录转移](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) · [整列保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep)

<a id="main"></a>

## 1　可以在删样以后把原有的成对关系完全打乱

在固定资料给定后，每个可选标签独立以概率 $\theta\ge p/2$ 进入 $G$，$0<p\le1$。把 $G$ 独立减半作 $G'$。有一族由固定资料给定的全序位置空间，称为各条轴。给定 $G'$ 可以列出一张表 $\mathcal B'$，每一项在一条轴上有位置，另有不限长度的资料。重合位置按重数计。允许固定资料本身随机。

大样本给一批对象 $\mathcal U$，每个对象 $u$ 有一条轴上的非空闭区间 $I_u$，以及可选标签中一份名单 $J_u$。区间允许是点。置 $w_u=|J_u|$，$g_u=|J_u\cap G|$。假定有常数 $a,d\ge1$ 和 $\delta>0$ 如下。

* 对大样本每条轴上的每一点，覆盖它的 $I_u$ 至多 $d$ 个。
* 给定大样本，对每个 $u$ 以至少 $\delta$ 的概率，可以用 $\mathcal B'$ 中落在 $I_u$ 上的至多 $a$ 项、至少一项，读出 $I_u$ 和 $J_u$。从一份有序项组至多试 $a$ 种读法。读法可以使用固定资料与整个小样本，不能使用未给出的恢复结果。

不要求在小表中这些项相邻，不要求由小样本重新执行原规则也得到这个对象。对任意 $c_0>0$ 有仅依赖所述常数和 $c_0$ 的 $c,C>0$ 使
$$
           \mathbb E\sum_{\mathcal U}e^{c(pw_u+g_u)}
                \le C\mathbb E\left[|\mathcal B'|
                               +\sum_{\mathcal U}e^{c_0g_u}\right].       \tag{1}
$$
对象的选择可以看全部输入和整个大样本。允许同一份名单被多次使用，只按区间算覆盖重数。

<a id="proof"></a>

## 2　证明

记 $Y$ 为在小表中读回的对象。指定 $t\ge1$，只数 $pw_u\ge t$ 且 $g_u<pw_u/8$ 的对象。条件于大样本，在 $Y$ 中的期望个数至少为原个数的 $\delta$ 倍。令 $k=\lceil\exp(\gamma t)\rceil$。

在每一对样本中，区间内有多于 $k$ 项小记录的对象至多 $d|\mathcal B'|/k$ 个，因为小记录位置的覆盖次数有界。其余读回对象使用同一条轴的连续 $k$ 个位置序号中的某几项。固定小表，对每条轴从所用第一项枚举其余各项及次序，合计至多 $C_a|\mathcal B'|k^a$ 种读法。每种固定的非空区间至多解释 $d$ 份实际大对象。只在候选读法中有 $pw\ge t$ 的名单上检验低抽中数。

给定小样本，每个不在 $G'$ 的标签独立以概率 $\theta/(2-\theta)\ge p/4$ 恢复。对一份固定名单，恢复后的标记数随机支配 $\operatorname{Bin}(w,p/4)$。所以即使不要求候选真的被大样本采用，其标记数小于 $pw/8$ 的概率至多 $e^{-pw/32}$。由两项合计，
$$
   \mathbb E\#\{u:pw_u\ge t,\ g_u<pw_u/8\}
       \le C_{a,d,\delta}\mathbb E|\mathcal B'|
                         \left(k^{-1}+k^a e^{-t/32}\right).
$$
取 $0<\gamma<1/(64a)$，得到指数尾。在 $g_u\ge pw_u/8$ 的部分直接用右侧的已知矩。对另一部分按整数层求和，适当缩小 $c$，即得 (1)。$\square$

<a id="levels"></a>

## 3　分许多档时不必在每档重复付整表

若对象分档 $\mathcal U_j$，$j\ge0$，每一档有同一常数的上述条件，并且
$$
  \mathbb E|\mathcal B'_j|+
           \mathbb E\sum_{\mathcal U_j} e^{c_0g_u}\le C_0 N,\qquad
                 \mathbb E|\mathcal U_j|\le C_0N\,2^{-j},
$$
则有
$$
                \mathbb E\sum_{j\ge0}\sum_{\mathcal U_j}
                             e^{c'(pw_u+g_u)}=O(N).              \tag{2}
$$
对每一档在对象与概率的联合计数测度上用柯西不等式，以 $c'=c/2$ 得到 $O(N2^{-j/2})$ 后求和。若右侧 $2^{-j}$ 换成任意 $\alpha_j\in(0,1]$，则对固定 $s\ge1$ 可改得
$$
      \mathbb E\sum_{\mathcal U_j}(1+pw_u+g_u)^s
                   =O_s\left(N\alpha_j(1+\log(1/\alpha_j))^s\right).     \tag{3}
$$
用 (1) 的指数尾与档大小取小，在常数倍 $1+\log(1/\alpha_j)$ 处分开即可。

这个估计按可读区间的实际位置付费。若只给出两份分别能读回的表项，允许事后任意配对而没有区间重数控制，枚举项对的乘积可能丢掉全局对数。

<a id="english"></a>

## English proof

Given fixed data, let the available labels be independently marked with probability $\theta\ge p/2$ and thin the marks $G$ by half to $G'$. There are fixed linearly ordered spaces called axes. A smaller-sample table $\mathcal B'$ has a position on one axis for each entry, with multiplicity. The large sample gives objects $u$ with a nonempty closed interval $I_u$ on one axis and a list of available labels $J_u$. Put $w_u=|J_u|$ and $g_u=|J_u\cap G|$.

**Theorem.** Assume interval depth at most $d$ on every axis. Conditional on the large sample each object can be recovered with probability at least $\delta$ from one to $a$ smaller entries in its interval, with at most $a$ readings per ordered tuple. A reading returns both interval and list, using the fixed data and smaller sample only. Then for any $c_0>0$ there are constants $c,C>0$ depending only on $a,d,\delta,c_0$ such that
$$
          \mathbb E\sum_u e^{c(pw_u+g_u)}
               \le C\mathbb E\left(|\mathcal B'|+\sum_u e^{c_0g_u}\right).
$$
Intermediate entries need not persist, and adjacency need not survive.

**Proof.** Count recovered objects with $pw_u\ge t\ge1$ and $g_u<pw_u/8$. Conditional on the large sample their expected count is at least $\delta$ times the original count under these restrictions. Put $k=\lceil e^{\gamma t}\rceil$. Intervals containing more than $k$ smaller entries account for at most $d|\mathcal B'|/k$ objects per pair of samples, by charging their covered entries. Otherwise all entries of a reading lie within $k$ consecutive ranks on one axis. Starting at the first used rank and allowing all orders gives at most $C_a|\mathcal B'|k^a$ readings. Each nonempty interval can explain at most $d$ actual uses. Conditional on the smaller sample, unmarked labels restore independently with probability $\theta/(2-\theta)\ge p/4$. For each fixed candidate with $pw\ge t$ the binomial lower tail is at most $e^{-t/32}$, even dropping the requirement that the large sample use it. Thus
$$
       \mathbb E\#\{u:pw_u\ge t,\ g_u<pw_u/8\}
          \le C_{a,d,\delta}\mathbb E|\mathcal B'|
                             (k^{-1}+k^a e^{-t/32}).
$$
Take $0<\gamma<1/(64a)$ and sum this exponential tail with a sufficiently small exponent. Use the given moment directly on $g_u\ge pw_u/8$. $\square$

**Levels.** If the assumptions hold separately with uniform constants at level $j$, the right-hand expectation is $O(N)$ per level, and the expected number of objects is $O(N2^{-j})$, then halving the exponent gives a summed bound of $O(N)$. Apply Cauchy–Schwarz to the joint counting and probability measure to obtain $O(N2^{-j/2})$. For level size $O(N\alpha_j)$, $0<\alpha_j\le1$, any fixed $s$th moment of $1+pw_u+g_u$ costs $O_s(N\alpha_j(1+\log(1/\alpha_j))^s)$ by integrating the smaller of the count and the exponential tail.
