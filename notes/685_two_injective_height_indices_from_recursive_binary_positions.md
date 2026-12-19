# 685　奇数进制同时保住两个高度编号

2026-12-19 · [English proof](#english) · [两段构造](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#digits) · [全层覆盖](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main) · [斜率修正](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) · [平面下界](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)

<a id="main"></a>

## 1　一份小表放进每个高位区

[684](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main) 把每个速度在高处平移出一段宽度为对数级的保留区。现在让这块区域容纳同类小表的全部记录。问题是刺点的横移可能使斜率项大过截距项。两种情形分别要求一个不重复的整数编号。

令 $n$ 为正整数，$n_0$ 为充分大的绝对常数。构造 $g(n)$ 条记录，每条有五个整数 $a,b,c,z,t$，分别是五个速度的二进指数。记
$$
                   F=b+c+z-a,\qquad J=a-t .
$$
$n<n_0$ 时 $g(n)=1$，记录全零。对 $n\ge n_0$ 置
$$
\begin{aligned}
 d&=\lceil\log_2 n\rceil,\qquad G=g(d),\\
 m&=\min\{j\ge1:j\text{ 为奇数},\ j^4G\ge128n\},\qquad W=m^4G,\\
 k&=\left\lfloor\frac{n}{64md}\right\rfloor,\qquad g(n)=kW.
\end{aligned}                                                     \tag{1}
$$
记 $[s]_0=\{0,\ldots,s-1\}$。选一条子记录 $(a',b',c',z',t')$、$1\le r\le k$、$u,x,y,v\in[m]_0$，取 $P=rW$。新记录为
$$
 (a,b,c,z,t)=(a',b',c',z',t')+(P,P,P,P,P)
                           +2G(-um^3,xm^2,ym,v,0).               \tag{2}
$$
括号内的 $v$ 只是一个数位。各层的 $m,k$ 可不同。

**引理 1。** 在任一层，$F/2$ 及 $(F-J)/2$ 各自在模 $g(n)$ 下取遍所有剩余类一次。所有记录有 $J\le0$，五个指数的绝对值至多 $4g(n)$。对非底层，$128n\le W\le256n$、$128n\le g(n)\le n^2$。

**证明。** 由归纳 $G\le d^2$，故 $(128n/G)^{1/4}$ 一致趋于无穷。向上取奇数只增加不到二，得 $W$ 的两界。同时 $m=O(n^{1/4})$，$n/(64md)$ 一致趋于无穷，$k\ge1$，且 $kW\le4n^2/(md)\le n^2$。式 (2) 的本层偏移量至多 $2W$，子记录至多 $4G=o(n)$，故绝对值至多 $P+2W+4G\le4g(n)$。$J=J'-2Gum^3\le0$。

两个编号都为偶数除以二。取 $\lambda=1,2$，则
$$
       \frac{F-(\lambda-1)J}{2}
       =\frac{F'-(\lambda-1)J'}{2}
                   +G\big(rm^4+\lambda um^3+xm^2+ym+v\big).       \tag{3}
$$
若两记录的此编号模 $k m^4G$ 相同，先模 $G$ 还原同一条子记录，减去它的**实际**编号后再除以 $G$。逐次模 $m$ 还原 $v,y,x$ 和 $\lambda u$。因 $m$ 奇，$\lambda=2$ 也可还原 $u$。最后还原 $r\bmod k$，它在 $1,\ldots,k$ 中唯一。记录总数正是 $k m^4G$。证明无须每个子编号都在一个固定的标准代表区间中。$\square$

<a id="size"></a>

## 2　递归深度可随 $n$ 增加

由 (1)，有上下常数绝对的估计
$$
             g(n)\asymp \frac{n^{7/4}}{d}\,g(d)^{1/4}.            \tag{4}
$$
令 $n_1=n$，未到 $n_j<n_0$ 时令 $n_{j+1}=\lceil\log_2 n_j\rceil$，记末项下标为 $s$。则
$$
 \boxed{\displaystyle
      g(n)\asymp \frac{n^{7/4}}
                {\prod_{j=2}^s n_j^{\,9/4^j}} .}                 \tag{5}
$$
代入 (4)，每个内层的指数是 $7/16-1=-9/16$ 再乘前面各次的 $1/4$。常数的对数相加时乘数之和至多 $4/3$，底层 $n_s$ 的有界差异也只改绝对常数。特别地
$$
 g(n)=\frac{n^{7/4}}{(\log n)^{9/16+o(1)}}.
$$
对 $n'\asymp n$ 还有 $g(n')\asymp g(n)$。确实，下一层的两个参数相差有界，再往后同时未停时相差仍有界，某一边先到达底层时另一边也有界。式 (5) 的幂次和有界。

在 (1) 中每个外层数位只预留 $O(d)$ 个高位，下一层给它们 $g(d)$ 种组合。式 (3) 确保每次都可用满 $k m^4G$ 条记录。若每层因编号碰撞都需要按固定比例删去记录，累乘的损失便不能直接并入 (5) 的绝对常数。

<a id="english"></a>

## English proof

Replace each reserved high interval in [682](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#english) by an entire smaller instance. We need two injective indices because either the intercept or the slope term may dominate the residual at a piercing point.

For each integer $n\ge1$ form $g(n)$ records of five integer speed exponents $(a,b,c,z,t)$. Put $F=b+c+z-a$, $J=a-t$. Below a sufficiently large fixed cutoff $n_0$ take just the zero record and $g(n)=1$. Otherwise set $d=\lceil\log_2 n\rceil$, $G=g(d)$, take the least positive odd $m$ with $W=m^4G\ge128n$, and put $k=\lfloor n/(64md)\rfloor$, $g(n)=kW$. For every child record, every $1\le r\le k$ and $u,x,y,v\in\{0,\ldots,m-1\}$ set $P=rW$ and take
$$
 (a,b,c,z,t)=(a',b',c',z',t')+(P,P,P,P,P)
                                  +2G(-um^3,xm^2,ym,v,0).
$$
Inductively $G\le d^2$ so the unrounded fourth root tends uniformly to infinity and $128n\le W\le256n$. Also $m=O(n^{1/4})$, so $k\ge1$ and $128n\le g(n)\le4n^2/(md)\le n^2$. Child exponents have absolute value at most $4G=o(n)$, so all new exponents have absolute value at most $P+2W+4G\le4g(n)$. We have $J=J'-2Gum^3\le0$.

Each of $F/2,(F-J)/2$ is a complete residue system modulo $g(n)$. Indeed, for $\lambda=1,2$,
$$
       \frac{F-(\lambda-1)J}{2}
       =\frac{F'-(\lambda-1)J'}{2}
                  +G(rm^4+\lambda um^3+xm^2+ym+v).
$$
Reduction modulo $G$ determines the child. Subtract its actual index and divide by $G$. Successive digits modulo $m$ recover $v,y,x,\lambda u$. Oddness recovers $u$ even at $\lambda=2$. Finally $r$ is determined modulo $k$, hence in $1,\ldots,k$. There are exactly $km^4G$ records. No restriction on representatives of the child indices is necessary.

The sizes satisfy $g(n)\asymp n^{7/4}g(d)^{1/4}/d$ with absolute constants. Set $n_1=n$, $n_{j+1}=\lceil\log_2 n_j\rceil$ until the first $n_s<n_0$. Then
$$
            g(n)\asymp n^{7/4}\Big/\prod_{j=2}^s n_j^{9/4^j}
                     = n^{7/4}/(\log n)^{9/16+o(1)}
$$
where the last asymptotic exponent absorbs bounded factors. Each inner exponent starts at $7/16-1=-9/16$ and is multiplied by $1/4$ per preceding level. The weights of logarithmic errors sum to at most $4/3$. The bounded final parameter only changes an absolute factor. If $n'\asymp n$, then $g(n')\asymp g(n)$ since iterates after the first differ by bounded amounts until one reaches the cutoff, when both are bounded, and the exponents are summable.
