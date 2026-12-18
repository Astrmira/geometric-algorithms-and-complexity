# 503　从最早扇心看底链，隔点弦也能传递支撑

2026-12-18 · [English proof](#english) · [原来的连续底链](470_many_changes_of_apex_over_the_same_polygonal_chain.md#main) · [带耳的末态](504_global_support_for_a_fan_and_all_its_removed_ears.md#main)

<a id="main"></a>

## 1　底链的中心投影

以 $\bar X$ 记空间点 $X$ 的水平投影，$z(X)$ 为其高度。以下用 $X\le f$ 表示 $z(X)\le f(\bar X)$，其中 $f$ 是平面上的仿射高度。设初始扇心为 $O$，有序底点为 $B_0,\ldots,B_b$，$b\ge1$。从 $\bar O$ 指向各 $\bar B_i$ 的射线按逆时针严格排列，总角度小于 $\pi$。对 $i<j$，记 $\pi_{ij}$ 为过 $O,B_i,B_j$ 的仿射高度。要求初始扇形支撑底链：
$$
                B_l\le\pi_{i,i+1}\qquad(0\le i<b,\ 0\le l\le b).
$$

**引理 1。** 有
$$
              B_l\ge \pi_{ij}\ (i\le l\le j),\qquad
              B_l\le \pi_{ij}\ (l\le i\text{ 或 }l\ge j).         \tag{1}
$$
取一个含首尾下标的子列 $S$。若一个任意空间点 $X$ 满足
$$
     X\le\pi_{01},\quad X\le\pi_{b-1,b},\quad
                 X\le\pi_{cd}\quad(c,d\text{ 在 } S\text{ 中相邻}), \tag{2}
$$
那么对任何在同一个 $[c,d]$ 内的 $i<j$，都有 $X\le\pi_{ij}$。特别是它满足全部初始扇面的支撑不等式。$X$ 的投影不必在扇形内。

<a id="normalize"></a>

## 2　即使点在扇形背面

平移使 $O=0$。取水平线性坐标 $(u,v)$ 保持定向，使每个 $u_i=u(\bar B_i)>0$，则
$$
                 t_i=v(\bar B_i)/u_i,\qquad h_i=z(B_i)/u_i
$$
中 $t_i$ 严格增加。写 $\pi_{ij}=a_{ij}u+b_{ij}v$，则 $a_{ij}+b_{ij}t$ 是通过 $(t_i,h_i),(t_j,h_j)$ 的直线。初始支撑等价于这些点按序连成凹折线。于是 (1) 成立。

若 $\bar X$ 在整个闭扇角内，它是某一对相邻保留向量 $\bar B_{c'},\bar B_{d'}$ 的非负组合。因 $i,j$ 位于同一保留间隙，没有保留下标严格在二者之间。故 $\pi_{ij}$ 在这两个向量上都至少有 $\pi_{c'd'}$ 的值，代入 (2) 即可。

若 $\bar X$ 在扇角外，设 $\bar X=\lambda\bar B_0+\mu\bar B_b$。当 $\lambda\ge0,\mu<0$ 时，
$$
       \pi_{ij}(\bar B_0)\ge\pi_{01}(\bar B_0),\qquad
       \pi_{ij}(\bar B_b)\le\pi_{01}(\bar B_b).
$$
后一式因为初始第一条直线在 $t_j$ 不低于 $h_j$，斜率也不小于 $b_{ij}$。因此 $\pi_{ij}(\bar X)\ge\pi_{01}(\bar X)$。另一混合符号情形用末线。

若 $\lambda,\mu$ 都为负，在 $-\bar X$ 的归一化横坐标 $t\in[t_0,t_b]$ 处，任一弦线的值都至多为首末两条相邻弦线的较大者。事实上 $t\ge t_j$ 时首线足够，$t\le t_i$ 时末线足够，中间时弦低于凹折线。取负还原，得 $\pi_{ij}(\bar X)\ge\min\{\pi_{01}(\bar X),\pi_{b-1,b}(\bar X)\}$。这就证明了 (2) 的推论。$\square$

<a id="ear"></a>

## 3　正向三角形的一项后果

若 $i<l<j$ 且 $\bar B_i,\bar B_l,\bar B_j$ 依次成正向三角形，记通过三点的仿射高度为 $g$。则 $O\ge g$。确实 $\bar O$ 和 $\bar B_l$ 在直线 $\bar B_i\bar B_j$ 两侧，且由 (1) 有 $B_l\ge\pi_{ij}$。比较沿该直线相同的 $g$ 和 $\pi_{ij}$，在 $\bar O$ 处即得结论。三点与扇心共面时取等号。

<a id="english"></a>

## English proof

Write $\bar X$ for horizontal projection and $X\le f$ for $z(X)\le f(\bar X)$ for an affine height $f$. The rays from $\bar O$ to $\bar B_0,\ldots,\bar B_b$ occur in strictly increasing counterclockwise order with total angle less than $\pi$. Write $\pi_{ij}$ for the plane through $O,B_i,B_j$ for $i<j$. Suppose every $\pi_{i,i+1}$ supports all $B_l$ from above. Then $B_l\ge\pi_{ij}$ for $i\le l\le j$ and $B_l\le\pi_{ij}$ outside the open index interval.

For a subsequence $S$ retaining the endpoints, suppose $X$ lies below or on both original end planes and every $\pi_{cd}$ with $c,d$ consecutive in $S$. Then $X\le\pi_{ij}$ whenever $i<j$ lie in a common interval $[c,d]$ of this kind. In particular $X$ respects every original support. Its projection can be outside the sector.

Translate $O$ to zero. Choose oriented horizontal coordinates $u,v$ with $u_i=u(\bar B_i)>0$. Then $t_i=v(\bar B_i)/u_i$ increases strictly. In coordinates $t_i,h_i=z(B_i)/u_i$ the planes through $O$ become straight lines and the support assumption gives a concave polygonal chain. This proves the first claim.

Inside the sector $\bar X$ is a nonnegative combination of consecutive retained vectors. Neither index lies strictly between $i$ and $j$, so $\pi_{ij}$ dominates their chord there. Outside the sector put $\bar X=\lambda\bar B_0+\mu\bar B_b$. For $\lambda\ge0,\mu<0$ the chord line $ij$ dominates the first line at $t_0$ and is below it at $t_b$, since the first line dominates at $t_j$ and has at least its slope. Thus $\pi_{ij}(\bar X)\ge\pi_{01}(\bar X)$. Use the last line for the reversed signs. For both coefficients negative, at the normalized coordinate of $-\bar X$ the chord line is bounded above by the maximum of the first and last lines. To the right of $t_j$ use the first, to the left of $t_i$ use the last, and in between use concavity. Negating completes the proof. $\square$

If $i<l<j$ and $\bar B_i,\bar B_l,\bar B_j$ form a positively oriented triangle, its plane $g$ satisfies $O\ge g$. Indeed $B_l\ge\pi_{ij}$ and $\bar O$ is across $\bar B_i\bar B_j$ from $\bar B_l$. The planes agree on that line. Equality covers coplanarity.
