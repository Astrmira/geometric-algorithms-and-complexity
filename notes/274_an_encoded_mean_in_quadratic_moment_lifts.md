# 274　在二次矩中编码一个均值

2026-12-17 · [English proof](#english) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [完整矩与查询投影](265_projecting_flat_queries_and_quadratic_moments.md)

<a id="main"></a>

## 1　高维弱网的一个对数因子

记 $f_d(R)$ 为 $\mathbb R^d$ 中一般凸集的弱 $1/R$ 网的最坏最小规模。对每个固定整数 $s\ge1$，有
$$
      \boxed{f_d(R)=\Omega_s(R^{1+s/2}\log R)
              \quad\text{当 }d\ge\binom{s+3}{2}-1.}                 \tag{1}
$$
例如五维得 $\Omega(R^{3/2}\log R)$，九维得 $\Omega(R^2\log R)$，十四维得 $\Omega(R^{5/2}\log R)$。同幂次去掉对数后，[笔记 265](265_projecting_flat_queries_and_quadratic_moments.md)所需的维数为 $\binom{s+2}{2}$。再上一档幂次 $1+(s+1)/2$ 在维数 $\binom{s+3}{2}$ 已经可得。这里在升至该维数的前一维给出插入的下界，未定一般紧阶。

沿用[富超平面上半数子集的思路](https://arxiv.org/pdf/2610.40982#page=10)。把额外的一个变量 $z$ 压进原有的平方坐标。先用协方差限制可行斜率，再由截距的整数性恢复一批真正共点的辅助直线。这样，尽管在一个查询上无法从刺点直接读出 $z$ 的均值，跨查询仍能控制其标准差之和。

## 2　整数样本

取充分大的偶数 $q$，$L=\lfloor(\log_2 q)/2\rfloor$，$\Lambda=q^6$，$[n]=\{1,\ldots,n\}$。用
$$
   G=[q]^s\times[(s+2)q^2]\times[L],\qquad
   H_{a,b,c}=\{(x,y,z):y=a^\top x+b z+c\},
$$
其中 $a\in[q]^s$，$b\in\{1,2,4,\ldots,2^{L-1}\}$，$c\in[q^2]$。有 $b L\le q$。每张超平面恰含 $k=q^s L$ 个格点，超平面共 $q^{s+2}L$ 张。

取单射
$$
 F(x,y,z)=\big(x,y,(x_i x_j)_{i\le j},(x_i y)_i,\, y^2+\Lambda z\big).
$$
它只有 $\binom{s+3}2-1$ 个坐标。每张 $H$ 取每个 $k/2$ 元格点子集的像凸包作查询。一点 $P$ 若命中某查询，则在该查询上有某个概率分布使 $\mathbb E F=P$。对所有这样的表示，下列量由 $P$ 固定：
$$
 m=\mathbb E x,\quad u=\mathbb E y,\quad \Sigma=\operatorname{Cov}(x),
 \quad \beta=\operatorname{Cov}(x,y),\quad V=\mathbb E(y^2+\Lambda z).
$$
将所命中查询的来源超平面称为相容超平面。

## 3　斜率与数据的相反宽度

设 $\Sigma$ 的一组标准正交特征向量为 $e_i$，特征值为 $\sigma_i^2$，$\sigma_i\ge0$。每个 $\sigma_i\le\sqrt s\,q$。令 $B=\prod_i(1+\sigma_i)$。

**引理 1。** 相容超平面的不同 $a$ 至多有 $O_s(q^s/B)$ 个。对任意固定常数 $T>0$，满足
$$
                  |e_i^\top(x-m)|\le T\sigma_i\quad\text{对所有 }i       \tag{2}
$$
的整数 $x$ 至多有 $O_{s,T}(B)$ 个。

**证明。** 在任一表示中有 $\beta=\Sigma a+b\operatorname{Cov}(x,z)$。所以对任意 $w$，
$$
        |w^\top(\beta-\Sigma a)|\le q\sqrt{w^\top\Sigma w}
$$
由 Cauchy–Schwarz 和 $bL\le q$ 得出。对两个相容的 $a,a'$ 相减，取 $w=a-a'$，得 $\sqrt{w^\top\Sigma w}\le2q$。又有 $\|w\|\le\sqrt{s}\,q$。因而对固定 $a'$，各 $a$ 在 $e_i$ 上的宽度为 $O_s(q/(1+\sigma_i))$，包括 $\sigma_i=0$。以每个整点为中心放互不交内部的单位立方体，它们在每个方向上只增加至多 $\sqrt s$ 的宽度。用 $\sigma_i\le\sqrt s\,q$ 并比较体积得到第一界。同一论证用于 (2) 得第二界。证毕。

## 4　固定斜率，恢复整数截距

**引理 2。** 对固定的 $a$，每个 $b$ 至多对应一个相容的 $c$。在每张相容超平面上，$z$ 的均值 $\mu_b$ 与标准差 $\tau_b$ 由 $P$ 和该超平面唯一确定。对该 $a$ 的所有相容 $b$，
$$
                         \sum_b(1+\tau_b)=O(L).                      \tag{3}
$$

**证明。** 由 $P,a$ 计算
$$
 W=u-a^\top m,\qquad
 U=\frac{V-2a^\top\mathbb E(xy)+a^\top\mathbb E(xx^\top)a-W^2}{\Lambda}.
$$
于是
$$
 W=b\mu_b+c,\qquad U=\mu_b+b^2\tau_b^2/\Lambda,\qquad
 |W-bU-c|=b^3\tau_b^2/\Lambda\le q^{-3}.                            \tag{4}
$$
前两式决定所称的均值与标准差，最后一式由 $bL\le q$ 和 $b\le q$ 得出。整数 $c$ 因而唯一。若至多一个 $b$，直接用 $\tau_b\le L$。

否则任选两条辅助直线 $W'=b_i U'+c_i$，$i=1,2$，交于 $(U_0,W_0)$。由 (4)，$|U-U_0|\le2q^{-3}$。对其余直线，
$$
              |W_0-bU_0-c|\le(2+2q)q^{-3}<1/q.
$$
左侧为分母至多 $|b_1-b_2|\le q$ 的非负有理数，故只能为零。这样得到的共点对同一 $a$ 的所有相容直线都精确成立。

将 $c=W_0-bU_0$ 代回 (4) 得
$$
              \tau_b^2=\frac{A b+C}{b^3},\qquad
     A=\Lambda(U-U_0),\quad C=-\Lambda(W-W_0).
$$
若 $A=C=0$ 则已得结论。对 $|C|/2\le |A| b\le2|C|$ 的至多三个值用 $\tau_b\le L$。在其余值中取最小的 $b_0$（若存在），则
$$
 |A| b_0+|C|\le3|A b_0+C|\le3 b_0^3 L^2 .
$$
由此 $\tau_b\le\sqrt3 L b_0/b$，二进求和即得 (3)。证毕。

## 5　一个外部点的全部替换

取 $T=2\sqrt{s+1}$。对每张相容超平面，标出满足 (2) 且 $|z-\mu_b|\le T\tau_b$ 的全部格点。在任一表示中，每个条件被违背的概率至多 $1/T^2$，方差为零时从不违背。由并集界，每个被 $P$ 命中的子集必含一个标记。固定 $x,z$ 后 $y$ 由超平面确定。故按超平面分别计费，总标记量为
$$
               O_s(q^s/B)\cdot O_s(B)\cdot O_s(L)=O_s(k).
$$
任一横截集须使每张超平面上标记的并集至少有 $k/2$ 个点。所以它有 $\Omega_s(q^{s+2} L)$ 个刺点。每个指定查询的样本比例至少 $1/(2(s+2)q^2)$。对充分大的实数 $R$ 取不超过 $\sqrt{R/(2(s+2))}$ 的最大偶数 $q$，即得 (1)。升至更高维可直接嵌入。若要求一般位置整数样本，对有限批指定查询保持所有空交的小有理扰动及缩放即可。

<a id="english"></a>

## Encoding a mean in a quadratic moment lift

**Theorem.** For each fixed integer $s\ge1$, the worst-case size of weak $1/R$-nets for convex sets is at least $\Omega_s(R^{1+s/2}\log R)$ in every dimension $d\ge\binom{s+3}2-1$. In particular this gives $\Omega(R^{3/2}\log R)$ in dimension five and $\Omega(R^2\log R)$ in dimension nine. The [full-moment projection](265_projecting_flat_queries_and_quadratic_moments.md#english) gives exponent $1+(s+1)/2$ one dimension higher.

**Construction.** Take a sufficiently large even $q$, $L=\lfloor(\log_2 q)/2\rfloor$, $\Lambda=q^6$, and $[n]=\{1,\ldots,n\}$. Use
$$
 G=[q]^s\times[(s+2)q^2]\times[L],\qquad H_{a,b,c}=\{y=a^\top x+b z+c\}
$$
with $a\in[q]^s$, $b$ a power of two from $1$ to $2^{L-1}$, and $c\in[q^2]$. There are $q^{s+2}L$ hyperplanes, each with $k=q^s L$ points as $bL\le q$. Map the grid injectively by
$$
 F(x,y,z)=\big(x,y,(x_i x_j)_{i\le j},(x_i y)_i,y^2+\Lambda z\big)
             \in\mathbb R^{\binom{s+3}2-1}.
$$
Use as queries the image hulls of all half-subsets on each hyperplane.

A piercing point $P$ gives a probability distribution with $\mathbb E F=P$ on each subset whose image hull it meets. Call the corresponding hyperplanes compatible. All such representations have the same $m=\mathbb E x$, $u=\mathbb E y$, $\Sigma=\operatorname{Cov}(x)$, $\beta=\operatorname{Cov}(x,y)$ and $V=\mathbb E(y^2+\Lambda z)$. Let $e_i$ be orthonormal eigenvectors of $\Sigma$ with eigenvalues $\sigma_i^2$, $\sigma_i\ge0$, and set $B=\prod_i(1+\sigma_i)$.

**Slope count.** On each compatible hyperplane, $\beta=\Sigma a+b\operatorname{Cov}(x,z)$, so
$$
          |w^\top(\beta-\Sigma a)|\le q\sqrt{w^\top\Sigma w}
$$
by Cauchy–Schwarz. Subtract for two compatible slopes $a,a'$ and use $w=a-a'$ to get $\sqrt{w^\top\Sigma w}\le2q$. Also $\|w\|\le\sqrt{s}\,q$. Thus all compatible $a$ lie in a rotated box of widths $O_s(q/(1+\sigma_i))$, even for zero eigenvalues. Since $\sigma_i\le\sqrt{s}\,q$, enlarging by a unit cube increases the bounding volume by at most a constant factor when using these widths. Disjoint unit cubes centered at the integer slopes give $O_s(q^s/B)$ slopes. Likewise for fixed $T>0$ at most $O_{s,T}(B)$ integer $x$ satisfy $|e_i^\top(x-m)|\le T\sigma_i$ for all $i$.

**Restoring exact concurrency.** Fix a compatible $a$ and compute
$$
 W=u-a^\top m,\qquad
 U=\frac{V-2a^\top\mathbb E(xy)+a^\top\mathbb E(xx^\top)a-W^2}{\Lambda}.
$$
On a compatible hyperplane write $\mu_b,\tau_b$ for the mean and standard deviation of $z$. Then
$$
 W=b\mu_b+c,\quad U=\mu_b+b^2\tau_b^2/\Lambda,\quad
             |W-bU-c|=b^3\tau_b^2/\Lambda\le q^{-3}.
$$
The integer $c$ is unique for each $b$, and then so are $\mu_b,\tau_b$. If at least two $b$ occur, take the intersection $(U_0,W_0)$ of the corresponding lines $W'=b_i U'+c_i$ for any two distinct $b_1,b_2$. Then $|U-U_0|\le2q^{-3}$. For every compatible line $|W_0-bU_0-c|\le(2+2q)q^{-3}<1/q$. This rational number has denominator at most $|b_1-b_2|\le q$, so all these lines concur exactly. Consequently
$$
        \tau_b^2=\frac{A b+C}{b^3},\quad
        A=\Lambda(U-U_0),\quad C=-\Lambda(W-W_0).
$$
If $A=C=0$ all these variances vanish. Otherwise at most three $b$ have $|C|/2\le |A|b\le 2|C|$, each costing $\tau_b\le L$. For the smallest remaining $b_0$, if any, $|A|b_0+|C|\le3|A b_0+C|\le3b_0^3 L^2$. Thus on the remaining values $\tau_b\le\sqrt3 L b_0/b$. Summing geometrically gives $\sum_b(1+\tau_b)=O(L)$ for fixed $a$, also immediate if only one $b$ occurs.

**Counting.** On each compatible hyperplane mark all grid points with $|e_i^\top(x-m)|\le T\sigma_i$ for all $i$ and $|z-\mu_b|\le T\tau_b$, taking $T=2\sqrt{s+1}$. Chebyshev's inequality and a union bound give positive mass to these marks in every representation. Zero variances impose exact equalities. As $x,z$ determine $y$ on each hyperplane, the total cost of a piercing point across all hyperplanes is
$$
             O_s(q^s/B)\cdot O_s(B)\cdot O_s(L)=O_s(k).
$$
At least $k/2$ labels must be marked on each hyperplane by any hitting set. Hence $\Omega_s(q^{s+2}L)$ piercing points are necessary. Each prescribed query has mass at least $1/(2(s+2)q^2)$. For large real $R$ use the largest even $q\le\sqrt{R/(2(s+2))}$. Embedding works in higher dimensions, and a sufficiently small generic rational perturbation preserving all empty intersections followed by scaling gives general-position integer points.
