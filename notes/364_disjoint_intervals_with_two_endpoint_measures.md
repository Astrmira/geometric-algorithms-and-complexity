# 364　用两种端点计数限制一维不交区间

2026-12-17 · [English proof](#english) · [直线斜率与截距](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) · [弱网应用](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main)

<a id="main"></a>

## 1　一个点有哪些活跃尺度

令 $\mu$ 为直线上的计数测度，总质量至多 $M$，允许重数。给定 $0<\theta<1/4$。在支撑点 $x$ 处，若
$$
    \mu[x-2^j/64,x+2^j/64]<
                 (1-\theta)\mu[x-64\cdot2^j,x+64\cdot2^j],        \tag{1}
$$
就称档号 $j\in\mathbb Z$ 对 $(\mu,x)$ 活跃。每点至多有
$$
                     12\log(2M)/\theta                             \tag{2}
$$
个活跃档号。确实，按 $j$ 模十二分组，前一外区间包含在后一内区间中。质量从至少一出发，每次活跃增长因子大于 $1/(1-\theta)$。

## 2　两端点的条件

给定两种这样的计数测度 $\mu_0,\mu_1$，每种质量至多 $M$。有两两不交的有限闭区间族 $I=[l_I,r_I]$，允许单点，要求 $l_I$ 在 $\mu_0$ 支撑上，$r_I$ 在 $\mu_1$ 支撑上。对每份至少含两个区间的子族，取其全跨度 $D=\max r_I-\min l_I$，取 $j=\lceil\log_2 D\rceil$。在这个子族内假定

* 对每个 $I$，$j$ 不同时在 $(\mu_0,l_I)$ 及 $(\mu_1,r_I)$ 活跃；
* 若 $|I|\ge D/4$，则 $j$ 在上述两处均不活跃。

**引理 1。** 存在绝对常数 $C$，使区间数至多
$$
             \exp\left(C\left(1+\frac{\log M}{\log(1/\theta)}
                             \right)\right).                       \tag{3}
$$
条件只用各子族自己的跨度。特别地，若任意两区间的间隙都大于二者长度最大值的四倍，则无需第二条条件。

<a id="proof"></a>

## 3　证明

在一个递归节点中，当前区间族的最左、最右端点为 $p,q$，$D=q-p>0$。对 $b=0,1$ 记
$$
                     m_b=\mu_b[p-128D,q+128D].
$$
这里还计入当前区间族之外的环境点， $\mu_b$ 始终是初始测度。空族和单区间直接停止。

在非活跃处，半径 $2^j/64$ 的内区间至少持有半径 $64\cdot2^j$ 的外区间中 $1-\theta$ 比例的质量。外区间包含 $[p,q]$ 及其两边各 $63D$ 的扩张，至多越出 $[p,q]$ 各 $128D$。内区间半径至多 $D/32$。

**远处的非活跃端点。** 对每个长度小于 $D/8192$ 的区间 $I$，有一种端点 $b$ 和一个同种的非活跃端点 $z$，使 $z$ 到 $I$ 的相应端点距离至少 $D/5$。

* 若存在长度至少 $D/4$ 的区间，其两端均不活跃。由不交性，$I$ 在它左侧或右侧。分别比较两个右端或两个左端，距离至少 $D/4$。
* 否则最左、最右两个区间的两个同类端点距离各大于 $D/2$，每个区间至少提供一个非活跃端点。若 $l_I\ge(p+q)/2$ 就用最左区间，否则用最右区间。计入 $|I|<D/8192$，仍有要求的距离。

删去长度至少 $D/8192$ 的区间共至多 $8192$ 个。将其余区间按左端所在的 $8192$ 个等长小格分组，端点并列用固定规则。每个非空孩子的全跨度 $D'$ 至多 $D/4096$，其两端各扩 $128D'$ 的区间仍在父节点的扩张内。任选孩子中一个区间，用上段找到的 $b,z$。孩子的扩张区间中每点离所选区间的相应端点至多 $129D'\le129D/4096$。所以它完全位于 $z$ 的外区间内，又与内区间不交。故
$$
                       m'_b\le\theta m_b,\qquad
                       m'_{1-b}\le m_{1-b}.                        \tag{4}
$$
每个非空节点的 $m_0m_1$ 至少为一，最初至多为 $M^2$。沿路径每步至少按 (4) 降低，深度至多 $2\log M/\log(1/\theta)$。分支数和每节点直接处理的区间数都是绝对常数，得到 (3)。$\square$

<a id="english"></a>

## English proof

For a counting measure $\mu$ of total mass at most $M$, a support point $x$ and $0<\theta<1/4$, call a bin $j$ active if (1) holds. There are at most $12\log(2M)/\theta$ active bins at each point. Within each residue class modulo twelve the previous outer interval lies in the next inner interval, so starting at mass at least one each active step increases mass by a factor greater than $1/(1-\theta)$.

Take two such measures $\mu_0,\mu_1$ and a finite pairwise disjoint family of closed intervals, possibly singletons, with each left endpoint in the first support and each right endpoint in the second. For every subfamily of at least two intervals let $D$ be its span and $j=\lceil\log_2 D\rceil$. Assume that for each of its intervals $j$ is inactive at one or both endpoints in their respective measures, and inactive at both if the length is at least $D/4$. We prove (3). The latter requirement is vacuous if each gap exceeds four times the larger of the two lengths.

At a recursive node write $p,q$ for the extreme endpoints and $D=q-p$. Stop on an empty or singleton family. Use the original measures on $[p-128D,q+128D]$ to define the two masses $m_b$. At an inactive endpoint the inner interval has radius at most $D/32$ and contains at least a fraction $1-\theta$ of the mass of the outer interval, which has radius between $64D$ and $128D$.

For any interval $I$ shorter than $D/8192$, some endpoint of $I$ has distance at least $D/5$ from an inactive endpoint of the same type. Indeed, if an interval of length at least $D/4$ is present, both its endpoints are inactive. For $I$ on its left compare right endpoints, and for $I$ on its right compare left endpoints. Otherwise the extreme intervals lie in the outer quarters and each has an inactive endpoint. Choose the leftmost interval when $l_I\ge(p+q)/2$ and the rightmost otherwise. Allowing for the length of $I$ still gives the stated distance.

Discard the at most $8192$ intervals of length at least $D/8192$. Split the rest according to the left endpoint among $8192$ equal bins, breaking ties consistently. A child has span $D'\le D/4096$. The interval expanded at each end by $128D'$ lies in the parent's expanded interval. Take any child interval and choose the distant inactive endpoint $z$ of type $b$ just established. Each point in the child's expansion is within $129D'$ of the corresponding endpoint of the chosen interval. The expansion is therefore inside the outer interval at $z$ and disjoint from its inner interval. This proves (4). The product of masses starts at most $M^2$, remains at least one at every nonempty node, and decreases by at least the factor $\theta$ in the sense of (4). The depth is at most $2\log M/\log(1/\theta)$. Bounded branching and bounded local discards give (3). $\square$
