# 1270　秩至多 $r$ 的矩阵用若干行列覆盖支撑，最优乘积指数为 $r/(r+1)$

2026-12-24 UTC · 手册第 2 问 · [五维的两种整数斜率](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) · [English proof](#english)

<a id="main"></a>

## 1　按行的非零项数选择一组基

对一个有限矩阵 $D$，令 $\nu$ 为非零项数。设
$$
 C(D)=\min\{(1+|I|)(1+|J|):
              D_{ij}=0\ \text{若 } i\notin I,\ j\notin J\}.
$$
允许行集合或列集合为空。常数一用于把所选行和列看成两轴上的切口。

**定理 1。** 每个固定正整数 $r$，在任意域上的秩至多 $r$ 的矩阵中，
$$
             C(D)\le 2(r+1)(1+\nu)^{r/(r+1)}.                      \tag{1}
$$
指数不能降低，甚至对非负整数矩阵也如此。秩一情形即为矩形支撑的短边界。

**证明。** 设实际秩 $k\ge1$，记 $T=1+\nu$。按非零项数非递减的次序逐行扫描，遇到不在此前行张成空间中的行就收入基。所得基行的非零项数依次为 $w_1,\ldots,w_k$，再令 $w_0=1,w_{k+1}=T$。相邻比值的积为 $T$，故某个 $0\le i\le k$ 满足
$$
                       w_{i+1}/w_i\ge T^{1/(k+1)} .
$$
选中所有非零项数至少 $w_{i+1}$ 的行，至多 $\nu/w_{i+1}$ 行。其余行均被前 $i$ 个基行张成，故只用这些基行支撑的并即可覆盖余下全部非零项，至多 $kw_i$ 列。于是
$$
       C(D)\le (1+\nu/w_{i+1})(1+kw_i)
                  \le 2(k+1)T\, w_i/w_{i+1}.
$$
这给出 (1)，秩零时直接取空集。$\square$

<a id="sharp"></a>

## 2　同一个例子还控制所有连续空矩形

固定整数 $q\ge2$，$M=q^r$。取行列下标 $1,\ldots,M-1$。在整数上定义
$$
          D_{ij}=\sum_{l=0}^{r-1}
                  {\bf1}_{q^l\mid i}\,{\bf1}_{q^{r-1-l}\mid j}.      \tag{2}
$$
显然秩至多 $r$，且 $\nu\le\sum_{ij}D_{ij}\le r q^{r+1}$。任意两段连续下标，若其长分别为 $a,b$ 且 $ab\ge M$，就必含一个非零项。确实，取唯一 $0\le l<r$ 使 $q^l\le a<q^{l+1}$，则 $b>q^{r-1-l}$，每段内都有相应倍数。

对任何行列覆盖，将各所选下标视为相邻位置之间的切口，在两轴 $0,\ldots,M-1$ 上分别形成 $1+|I|,1+|J|$ 段。任一对段长 $A,B$ 若都大于一，则内部切口的直积全零，故
$$
                   (A-1)(B-1)<M,\qquad AB\le4M .
$$
某段长为一时也有 $AB\le M$。所有矩形共覆盖 $M^2$ 对位置，故 $C(D)\ge M/4$。此例的 $\nu$ 也至少为 $(M-1)(q-1)$，取 $l=0$ 即可，因而 $C(D)=\Omega_r(\nu^{r/(r+1)})$。任意域若需避免求和抵消，可在 (2) 的矩形内只用不被更高次幂整除的行，保留每个行的最大 $l$ 项。非零支撑不变，仍是 $r$ 个秩一矩阵的和。$\square$

在几何应用中，$D$ 是两个有序参数的相邻混合差分。其支撑全被切口覆盖时，每块的原函数都能写成只依赖行和只依赖列的两项之和。

<a id="english"></a>

## English proof

For a matrix $D$ over any field let $\nu$ be its number of nonzero entries. Minimize $(1+|I|)(1+|J|)$ over sets of rows and columns covering the support, and denote the minimum by $C(D)$. For rank at most $r\ge1$ the bound (1) holds and the exponent is sharp.

Let $k$ be the actual positive rank and $T=1+\nu$. Scan rows in order of increasing support size and greedily take an independent basis. Write $w_1,\ldots,w_k$ for its support sizes and set $w_0=1,w_{k+1}=T$. Some $w_{i+1}/w_i\ge T^{1/(k+1)}$. Cover all rows of size at least $w_{i+1}$, at most $\nu/w_{i+1}$ rows. Every other row lies in the span of the first $i$ basis rows. Their support union uses at most $kw_i$ columns. This gives $C(D)\le 2(k+1)T w_i/w_{i+1}$, proving (1). Rank zero is immediate.

For $M=q^r$, $q\ge2$, use (2) over the integers with indices $1,\ldots,M-1$. This sum of $r$ rank-one matrices has at most $r q^{r+1}$ nonzeros. Any consecutive rectangle of side lengths $a,b$ with $ab\ge M$ contains a nonzero. Choose $q^l\le a<q^{l+1}$. Then $b>q^{r-1-l}$, so both intervals contain the required multiples. Treat each selected row or column as a cut between consecutive positions of $0,\ldots,M-1$. A pair of resulting intervals of lengths $A,B$ has a zero internal rectangle of size $(A-1)(B-1)<M$, hence $AB\le4M$, including singleton cases. Covering all $M^2$ pairs requires $C(D)\ge M/4$. This proves sharpness. Over fields of positive characteristic one can use only the term of largest eligible $l$ in each row. The column supports are nested in that row and the modified matrix remains a sum of $r$ rank-one matrices with the same support. $\square$
