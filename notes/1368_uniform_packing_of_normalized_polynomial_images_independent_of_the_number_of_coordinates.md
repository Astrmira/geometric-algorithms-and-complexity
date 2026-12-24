# 1368　任意多个多项式坐标归一化后的最大范数装填

2026-12-24 UTC · 手册第 2 问 · [投影图的预选](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english) · [English proof](#english)

<a id="main"></a>

## 1　装填界只依赖参数空间和次数

设 $X$ 为一个实参数集，$V_d$ 为其上实函数空间，包含常数，随 $d$ 增加且 $V_d V_e\subset V_{d+e}$（指任两项的乘积）。设
$$
                    \dim V_d\le C(1+d)^q
$$
其中 $q$ 固定非负，$C\ge1$。取任意有限个函数 $F_i\in V_D$，$F=(F_i)_i$。令 $Z$ 为任意一批 $z=F(x)/a(x)$，$x\in X$，$a(x)>0$，$\|z\|_\infty\le1$。允许同一 $x$ 取不同正分母。

**定理。** 固定 $0<\delta\le1$。$Z$ 中两两最大范数距离至少 $\delta$ 的点数至多
$$
         C' (1+D)^q(\log(2+D))^{6q+7} .                            \tag{1}
$$
常数只依赖 $q,C,\delta$。特别地，可以取 $a(x)=\|F(x)\|_\infty>0$。**坐标数不出现在估计里。** 若坐标是随辅助参数 $\eta>0$ 变化的一族，且每一点在 $\eta\downarrow0$ 时分别取得极限，结论仍成立。对任意有限装填可取一个共同的充分小 $\eta$ 并将分离度减半。

例子包括 $q$ 个实变量的总次数空间，以及 $q$ 条固定次数平面代数曲线的乘积上的限制。每条曲线上有一份非零定次二元多项式消失。按分次字典序以其首项约简，次数不增。次数至多 $e$ 的二元单项式中，不可被该首项整除者只有 $O(1+e)$ 个。分别约简即可。曲线可依赖数据，估计对系数一致。

<a id="tree"></a>

## 2　只在走向较小分支时乘一个多项式

取一个 $N\ge2$ 点装填，令
$$
     \eta=\frac1{4\log(2N)},\qquad p=1-\eta,\qquad
     h=\left\lceil 8\log(2N)/\eta\right\rceil .
$$
在任一 $M\ge2$ 点子集中选一坐标，其跨度至少为 $\delta$。从最小值到最大值等长切成 $h$ 个区间。某区间的开内部所含点数 $c$，及左右两闭侧点数 $a,b$，满足
$$
                     c\le\eta\min(a,b).
$$
否则从两端分别走 $\lfloor h/2\rfloor$ 步，只要一侧为较小侧，其累计数就每步增加至少 $1+\eta$ 倍。严格地说，$a$ 沿区间序不减，$b$ 不增，故有至少一半的区间满足 $a\le b$，或有至少一半满足 $b\le a$。由 $(1+\eta)^{\lfloor h/2\rfloor}>N$ 得矛盾。两侧都含极值端的一点。

只留两闭侧作孩子，先遍历较大侧。若 $a\le b$，由 $(1+x)^p\le 1+px$ 及 $p(1+\eta)\le1$，
$$
          M^p\le b^p+p(1+\eta)a b^{p-1}\le b^p+a^p .
$$
因此到单点时至少有 $N^p\ge e^{-1/4}N$ 片叶。一条路径至多 $\log_2 N$ 次进入后遍历的较小侧，等大时指定一侧为后。

在每个切口取一元多项式，在 $[-1,1]$ 上取值于 $[0,1]$，在先遍历一侧至多为 $(4N)^{-2}$，在另一侧至少为 $1-(4N)^{-2}$。将坐标变为 $[0,1]$ 中的伯努利参数，用独立试验平均值越过两门槛中点的概率即可。按 Hoeffding 界，次数 $O(\delta^{-2} h^2\log(2N))$ 足够。对每个叶子只乘其路径上走到后侧的这些因子，空积为一。所得多项式 $P_i$ 有次数
$$
                         L=O_\delta(\log^6(2N)).
$$
按遍历序，$P_i$ 在本叶至少 $1/2$，在**所有更早的叶**至多 $(4N)^{-2}$，在所有叶均不超过一且非负。前一性质用任一早叶与本叶第一次分岔的因子。无需整棵树的深度界。

<a id="rank"></a>

## 3　有界近三角矩阵的秩

在所有叶上取 $P_i$ 的值向量，张成的空间维数记 $r$。用正交单位基表示该空间，记各叶的评价行向量为 $u_i$，则 $\sum u_i u_i^T=I_r$（将 $u_i$ 写作列）。每个 $P_i$ 的系数向量 $v_i$ 满足 $\|v_i\|_2^2\le N$。令
$$
              M_i=N^{-1}I_r+\sum_{j<i}u_j u_j^T .
$$
由上节 $v_i^T M_i v_i\le2$，$|u_i^T v_i|\ge1/2$。柯西不等式给出 $u_i^TM_i^{-1}u_i\ge1/8$，故每次行列式至少乘 $9/8$。首末行列式之比是 $(1+N)^r$，从而 $r\ge c_*N/\log(2N)$。

把 $P_i$ 按齐次次数 $l\le L$ 分开。在叶 $z=F(x)/a(x)$ 上，$l$ 次项只是 $V_{Dl}$ 的评价向量按 $a(x)^{-l}$ 逐列缩放。于是
$$
      c_* N/\log(2N)\le r\le C(L+1)(1+DL)^q .
$$
先吸收对数得到 $\log(2N)=O_{q,C,\delta}(\log(2+D))$，再代回得 (1)。$\square$

<a id="english"></a>

## English proof

Let $V_e$ be nested real function spaces on a set $X$, containing constants, with products of degrees $e,f$ belonging to $V_{e+f}$ and $\dim V_e\le C(1+e)^q$ for fixed $C,q$. Let $F$ have any finite number of coordinates in $V_D$. Consider all vectors $F(x)/a$ with $a>0$ lying in the unit cube of the maximum norm. For fixed $0<\delta\le1$ a $\delta$-separated set has size
$$
                      O_{C,q,\delta}((1+D)^q\log^{6q+7}(2+D)).
$$
The result applies to normalized vectors and to pointwise limits of families with these bounds. For the latter apply the result at half the separation to a simultaneous approximation of any finite packing. Products of $q$ bounded-degree plane algebraic curves have the required dimension bound. In each coordinate pair reduce by the leading monomial of a nonzero defining polynomial in graded order. Only $O(1+e)$ monomials of degree at most $e$ remain per pair.

Take a packing of $N\ge2$ points. Put $\eta=1/(4\log(2N))$, $p=1-\eta$, $h=\lceil8\log(2N)/\eta\rceil$. For any current set of $M\ge2$ points choose a coordinate with span at least $\delta$ and divide its span into $h$ equal intervals. For some interval the count $c$ in its open interior is at most $\eta\min(a,b)$, with $a,b$ the counts on the two closed sides, including the two respective endpoints. Otherwise the smaller side, starting from the appropriate end, grows by a factor greater than $1+\eta$ for at least $\lfloor h/2\rfloor$ consecutive steps, by monotonicity of the two counts. This exceeds $N$.

Keep the closed sides as children. For $a\le b$ we have $M^p\le b^p+p(1+\eta)ab^{p-1}\le b^p+a^p$. Thus at least $N^p\ge e^{-1/4}N$ leaves survive down to singletons. Visit the larger child first, breaking ties. Along each path the second child is taken at most $\log_2 N$ times. At each split a polynomial of degree $O(\delta^{-2}h^2\log(2N))$ valued in $[0,1]$ on $[-1,1]$ is at most $(4N)^{-2}$ on the first side and at least $1-(4N)^{-2}$ on the second. Use the probability that a binomial proportion with success parameter given by the rescaled coordinate passes the midpoint in the chosen direction, and apply Hoeffding's inequality. For leaf $i$ multiply the polynomials only for steps to a second child. This gives a polynomial $P_i$ of degree at most $L=O_\delta(\log^6(2N))$ valued in $[0,1]$, at least $1/2$ on leaf $i$ and at most $(4N)^{-2}$ on every earlier leaf by the first divergence.

Let $r$ be the rank of their value vectors on the leaves. In an orthonormal basis of their span write $u_j$ for evaluation at leaf $j$ and $v_i$ for the coefficient vector of $P_i$. Thus $\sum u_j u_j^T=I_r$ and $\|v_i\|^2\le N$. With $M_i=N^{-1}I_r+\sum_{j<i}u_j u_j^T$ we have $v_i^T M_i v_i\le2$ and $|u_i^T v_i|\ge1/2$. Therefore $u_i^TM_i^{-1}u_i\ge1/8$. By the matrix determinant lemma each step increases the determinant by a factor at least $9/8$. The total factor is $(1+N)^r$, so $r\ge cN/\log(2N)$.

For each homogeneous degree $l\le L$, substitution of $F(x)/a$ gives evaluations from $V_{Dl}$ with a common entrywise scaling by $a^{-l}$. Thus $r\le C(L+1)(1+DL)^q$. Absorb logarithms first to get $\log(2N)=O_{C,q,\delta}(\log(2+D))$, then substitute to obtain the claim. $\square$
