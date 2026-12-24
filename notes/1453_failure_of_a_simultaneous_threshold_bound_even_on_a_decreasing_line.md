# 1453　一条下降直线已能排除同时适用所有门槛的加强版

2026-12-24 UTC · 手册第 2 问 · [逐门槛的估计](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个更强的二次矩估计

沿用 1452 的两份概率表。只取 $p\le z$ 的矩形。记
$$
 s_p=\frac{\sum_z w_{pz}}{\mu_p},\qquad
 h_p=1+\log_2\frac1{\mu_x\{p_x\}},\qquad
                  B=\sum_p\mu_p s_p^2/h_p
$$
并略去零质量点。由 Cauchy 不等式，$B\ge\alpha^2/(1+H(\mu_x))$。若有 $D\gtrsim B$，即得单端熵界。这里给出这个加强版的反例。

**定理。** 每个 $L\ge2$ 都有有限表使得 $H(\mu_x)=O(1)$，第二张表在直线 $x+y=1$ 上，且
$$
                         B/D=\Omega(\log L).
$$
第二张表恰有 $2^L$ 项。在该例中单端熵界仍由 [有序情形](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) 成立。

## 2　构造与深度

记 $N=2^L$，第二表在 $z=(t,1-t)$ 上等权，其中 $t=(j+1/2)/N$，$0\le j<N$。对 $1\le l\le L$，将 $[0,1]$ 等分为 $2^l$ 个闭区间 $I=[a,b]$，取第一表的点 $p_I=(a,1-b)$，质量为 $c2^l$，其中
$$
                      c=\frac{1}{(L+1)\sum_{l=1}^L4^l}.
$$
在此点与所有 $t\in I$ 的第二表点之间取满乘积权，故 $s_{p_I}=2^{-l}$。

另在每个区间的左端横坐标 $a$ 放一项不选任何边的质量 $2^{-l}/(4l^3)$，纵坐标任意。余下质量补到横坐标零，也不选边。第一部分总质量 $1/(L+1)$，第二部分小于 $1/2$。按三部分和层数先编码，再在层内用 $l$ 位编码位置，得 $H(\mu_x)=O(1)$。具体地，第一部分的条件熵至多 $\log_2 L+L$，而第二部分的熵费用由 $\sum_{l\ge1}(l+\log(2l))/l^3$ 的常数倍控制。又有
$$
              h_{p_I}\le 3+l+3\log_2 l\le 7l .
$$
所以 $B\ge(c/7)\sum_{l=1}^L 1/l$。

固定测试点 $(u,v)$。若某个矩形含它，则
$$
                        a\le u\le t\le 1-v\le b.
$$
令 $g=1-v-u$。只有 $0\le g\le2^{-l}$ 的层能出现，每层至多两个区间有贡献，可能的 $t$ 在第二表中的总质量至多 $g+1/N$。因此
$$
       D\le \sup_{g\ge0} 2c(g+1/N)
                  \sum_{\substack{1\le l\le L\\2^{-l}\ge g}}2^l
          \le 8c .
$$
这也涵盖在直线上取测试点、上下两端都计入的情形。定理得证。$\square$

## 3　为何要保留门槛的选择权

若同一份质量至多一的测度 $\lambda$ 对所有第一表点及所有 $0<\delta\le1$ 都满足
$$
             \nu\{z\ge p:\lambda([p,z]_\Box)<\delta\}
                                \le C\delta h_p                    \tag{1}
$$
且 $C\ge1$，则对每个有边的 $p$ 取 $\delta_p=s_p/(2Ch_p)$。至少一半的该行边权所对应的矩形有 $\lambda$ 质量不低于 $\delta_p$。对 $\lambda$ 积分得 $D\ge B/(4C)$。故本例必须有 $C=\Omega(\log L)$。

当先给定 $\delta$ 时，1452 的分段取最小值直接给出误差 $2\delta$，对所有 $p$ 同时成立。这里的障碍在于 (1) 要求同一测度适用全部门槛。原来的批次分割只需要针对指定门槛安排记号，故不能据此否定所需的单端估计。

<a id="english"></a>

# Failure of a simultaneous threshold bound on a decreasing line

**Abstract.** We separate two possible estimates for weighted rectangle selection. The average squared degree divided by the information in the first coordinate can exceed the maximum depth by an unbounded factor, even with bounded horizontal entropy on the first list and a monotone second list. This also precludes a single distribution of marks working at every threshold with the corresponding pointwise error.

## 1. A possible second moment bound

Use the notation of the [one-sided selection problem](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) and take only pairs $p\le z$. Write
$$
 s_p=\frac{\sum_z w_{pz}}{\mu_p},\qquad
 h_p=1+\log_2\frac1{\mu_x\{p_x\}},\qquad
                   B=\sum_p\mu_p s_p^2/h_p,
$$
omitting zero masses. Cauchy–Schwarz gives $B\ge\alpha^2/(1+H(\mu_x))$. Thus a lower bound on maximum depth $D$ proportional to $B$ would imply the proposed one-sided inequality.

**Theorem 1.** For each $L\ge2$ there are finite tables with $H(\mu_x)=O(1)$ and $2^L$ second sites on $x+y=1$ such that
$$
                          B/D=\Omega(\log L).
$$
The one-sided inequality itself holds on these examples by the [ordered case](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main).

## 2. The construction

Let $N=2^L$ and take the second sites $z=(t,1-t)$ with $t=(j+1/2)/N$ for $0\le j<N$, of equal mass. For each $1\le l\le L$ divide $[0,1]$ into $2^l$ equal closed intervals $I=[a,b]$. Put a first site $p_I=(a,1-b)$ of mass $c2^l$ for each such interval, where
$$
                        c=\frac1{(L+1)\sum_{l=1}^L4^l}.
$$
Take the full product weight at this site for all $t\in I$, and zero otherwise. Thus $s_{p_I}=2^{-l}$.

For each interval add an isolated first entry of mass $2^{-l}/(4l^3)$ at horizontal coordinate $a$. Put all remaining mass at horizontal coordinate zero with no edges. The active entries have mass $1/(L+1)$ and the added interval entries have total mass below $1/2$. The horizontal entropy is bounded by encoding the part, then the level and the position. The conditional entropy of the active part is at most $\log_2 L+L$. The cost of the isolated interval entries is bounded by a constant times $\sum_{l\ge1}(l+\log(2l))/l^3$. Also
$$
                  h_{p_I}\le 3+l+3\log_2 l\le7l.
$$
Consequently $B\ge(c/7)\sum_{l=1}^L 1/l$.

For a test point $(u,v)$ membership in one of the rectangles requires
$$
                         a\le u\le t\le 1-v\le b.
$$
Put $g=1-v-u$. Only layers with $0\le g\le2^{-l}$ contribute. At most two intervals per layer are possible, and the eligible $t$ have total second mass at most $g+1/N$. Thus
$$
       D\le \sup_{g\ge0}2c(g+1/N)
                  \sum_{\substack{1\le l\le L\\2^{-l}\ge g}}2^l
         \le 8c .
$$
This includes the case $g=0$ with closed boxes. $\square$

## 3. Dependence on the threshold

Suppose a single measure $\lambda$ of mass at most one satisfies, for every first site and every $0<\delta\le1$,
$$
             \nu\{z\ge p:\lambda([p,z]_\Box)<\delta\}
                                   \le C\delta h_p                 \tag{1}
$$
with $C\ge1$. At each active site take $\delta_p=s_p/(2Ch_p)$. At least half of that row's edge weight then lies on rectangles of $\lambda$-mass at least $\delta_p$. Integrating the depth against $\lambda$ gives $D\ge B/(4C)$. Hence $C=\Omega(\log L)$ in this example.

For each fixed $\delta$, taking the coordinate minima in consecutive pieces as in the ordered case gives error at most $2\delta$ for every first site. The example separates this conclusion from (1). In the prefix marking problem one may choose the marks for the requested threshold.
