# 1496　从邻近直线读取平面曲线，即使在奇点也只需一阶导数

2026-12-25 UTC · 手册第 2 问 · [临界行与线束](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只丢掉有限个方向区间

**定理 1。** 设 $P(X,Y)$ 为非零实多项式，次数至多 $d$，$(x,y)$ 为它的任一实零点。只按 $P,(x,y)$ 选至多 $d(d+1)/2$ 个实数。给定 $0<w\le1$，若实斜率 $s$ 到这些数的距离都至少为 $w$，则对任意 $b$，限制多项式 $Q(X)=P(X,sX+b)$ 非常数，且在
$$
                 |X-x|\le 64d^3 |sx+b-y|/w
$$
内，$Q$ 或 $Q'$ 有实根。没有梯度下界，也没有系数限制。

直线可能完全不与曲线相交。例如 $X^2+Y^2$ 在原点的水平切片稍作平移就没有实根，一阶导数仍给出精确的横坐标。损失 $1/w$ 在一次情形已需要，取 $P=Y$ 和 $s=w$ 即可见。

## 2　证明

在零点把 $P$ 展成各次齐次项 $P_k$。对每个非零项，将 $P_k(1,S)$ 的所有复根的实部列为例外。令 $h=sx+b-y$，$a=|h|/w$。当 $h=0$，最高次项保证限制后非常数。否则可写成
$$
             Q(x+t)=\sum_{k\ge1} A_k\prod_{\nu=1}^k(t+c_{k\nu}),
             \qquad A_k=P_k(1,s)\ne0,\quad |c_{k\nu}|\le a ,
$$
其中只对非零项求和。令 $r=64da$，用多项式各系数的绝对值乘对应次幂 $r^j$ 后求和，记为 $\|\cdot\|_r$。把所有位移 $c_{k\nu}$ 改为零，在此范数下的误差至多是 $\sum |A_k|r^k$ 的 $1/32$。常数项则至多是该和的 $1/64$。

若 $Q,Q'$ 在指定区间都无根，则在左半或右半区间上 $|Q|$ 不超过 $|Q(x)|$。在该半边用 $x\pm j^2 r,\ 0\le j\le d$ 插值。各基多项式的上述范数之和至多 $5e^2<62$，与前一段得出的至少 $62$ 倍矛盾。平方间距使基多项式的范数从第一个非零节点起按 $O(1/j^2)$ 求和，得到对次数的三次损失。

<a id="english"></a>

# Reading a plane curve from a nearby line using only the first derivative

**Abstract.** Let a line pass near a real zero of a polynomial of degree at most $d$. Outside a bounded list of slope intervals, the restriction or its first derivative has a real zero within $64d^3$ times the vertical error divided by the slope clearance. The estimate holds at every singularity. Interpolation at squared integers keeps the dependence on degree polynomial.

## 1. Statement

**Theorem 1.** Let $P\in\mathbb R[X,Y]$ be nonzero of degree at most $d$ and let $P(x,y)=0$. There is a set $E$ of at most $d(d+1)/2$ real numbers depending only on $P,x,y$ such that the following holds. If $0<w\le1$ and $|s-e|\ge w$ for every $e\in E$, then for every real $b$ the polynomial $Q(X)=P(X,sX+b)$ is nonconstant and either $Q$ or $Q'$ has a real root $u$ satisfying
$$
                        |u-x|\le 64d^3 |sx+b-y|/w.                  \tag{1}
$$
There is no bound on the coefficients or lower bound on the gradient.

For example $X^2+Y^2$ has no real zero on a horizontal line at nonzero height, while its restriction has a stationary point at the desired abscissa. For a straight line $P=Y$ the error for slope $s=w$ at the origin is exactly $|b|/w$.

## 2. A one-sided interpolation estimate

For a polynomial $f(t)=\sum c_j t^j$ put $\|f\|_r=\sum |c_j|r^j$ for $r>0$. This norm is submultiplicative. If $f$ has degree at most $d$ and magnitude bounded by $H$ on either $[0,d^2r]$ or $[-d^2r,0]$, then
$$
                            \|f\|_r\le 5e^2 H.                      \tag{2}
$$
Indeed by reflecting and rescaling, use the nodes $0,1^2,\ldots,d^2$ with the norm at radius one. The zeroth Lagrange basis polynomial has norm at most
$\prod_{k=1}^d(1+1/k^2)\le e^2$. For node $j^2$ with $1\le j\le d$ the factor from node zero costs $1/j^2$, so its norm is at most
$$
  \frac{e^2}{j^2}\prod_{1\le k\le d,\ k\ne j}\frac{k^2}{|k^2-j^2|}
       =\frac{e^2}{j^2}\frac{2(d!)^2}{(d-j)!(d+j)!}
       \le\frac{2e^2}{j^2}.
$$
Factoring $k^2-j^2$ gives the identity. Summing proves (2).

## 3. Proof of Theorem 1

Expand $P(x+T,y+Z)=\sum_{k=1}^d P_k(T,Z)$ in homogeneous components. Omit the zero components. For each remaining $k$ put the real parts of the complex roots of $P_k(1,S)$ in $E$. The size bound follows. Put $A_k=P_k(1,s)\ne0$ and $h=sx+b-y$. Factorization gives
$$
       f(t)=Q(x+t)=\sum_k A_k\prod_{\nu=1}^k(t+c_{k\nu}),
            \qquad |c_{k\nu}|\le a=|h|/w .                         \tag{3}
$$
In fact a root $\alpha$ gives $c=h/(s-\alpha)$, and the remaining factors from powers of $T$ give $c=0$. The highest nonzero component ensures that $Q$ is nonconstant. When $h=0$ use $u=x$.

Otherwise put $r=64da$ and $U=\sum_k |A_k| r^k>0$. From (3) we have
$$
  \left\|f-\sum_k A_k t^k\right\|_r
       \le \sum_k |A_k|((r+a)^k-r^k)
       \le (e^{1/64}-1)U < U/32 ,
       \qquad |f(0)|\le U/64 .
$$
Thus $\|f\|_r>31U/32\ge62|f(0)|$. If neither $f$ nor $f'$ has a zero on $[-d^2r,d^2r]$, $|f|$ is monotone there. On one half its maximum is $|f(0)|$. Now (2) gives a contradiction since $5e^2<62$. This proves (1). $\square$

## 4. Application to a pencil

Suppose a point $(x_0,y_0)$ is within maximum distance $\Delta$ of a real zero as above. Take lines of slopes $|s|\le1$ with $|s x_0+b-y_0|\le\tau$. If each closed interval of slopes of length $\omega\le1$ contains at most $g$ of the lines, at most $g d(d+1)/2$ lines need be dropped. Apply Theorem 1 with $w=\omega/2$ to all the others. For each survivor the restriction or its first derivative has a real root within
$$
                         \Delta+128d^3(\tau+2\Delta)/\omega
$$
of $x_0$. Both polynomials are nonzero. Their coefficients use just those of $P$ and the two line parameters. The center of the Taylor expansion and the exceptional slopes are used only to establish existence.
