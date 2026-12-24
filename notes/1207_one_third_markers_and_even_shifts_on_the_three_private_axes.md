# 1207　三分之一重量标记和三条私有轴上的偶数平移

2026-12-24 UTC · [原始标记](929_multiscale_binary_clocks_for_planar_weak_nets.md#main) · [变宽时刻表](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [English proof](#english)

<a id="main"></a>

## 1　原位库存与移后库存分开算

用 [929](929_multiscale_binary_clocks_for_planar_weak_nets.md) 的符号。给定 $N\ge2$，取
$$
 w=\lfloor (N-2)/3\rfloor,\quad D=\binom Nw,\quad Z=\binom N{w+1},
 \quad s=\text{不超过 }NZ\text{ 的最大奇数},\quad v=N^2 .
$$
令 $P=3^N,\ P_0=P s^3,\ Q=P_0 v,\ K=Zv$。取 $x=3^r$，$0\le r<N$。$d$ 为恰有 $w$ 个一、其余全零的 $N$ 位三进制词，且第 $r$ 位为零。取独立整数 $\alpha,\beta,\gamma\in[0,s)$ 和 $\zeta\in[0,v)$，置
$$
 a=x-P\alpha,\quad b=x+Ps\beta,\quad c=x+Ps^2\gamma,\quad
 z=x+d+P_0\zeta,\quad t=x .
$$
$b$ 是物理指数。以下说一个槽的库存，是遍历所有记录、规定范围内所有平移时该槽出现的不同值数。

**引理 1。** 两码 $F=b+c+z-a$ 和 $I=F-a+t$ 各自模 $Q$ 单射，$a-t\le0$。本层记录数满足
$$
 S=(w+1) Z s^3v
   =\frac{K^4}{N^2}\,\frac{w+1}{N}
      \left(\frac{s}{NZ}\right)^3 .                              \tag{1}
$$
原位 $a,b,c,2a-t,2b-t,2c-t,z$ 的每一库存至多 $K$，$t$ 至多 $N$，且 $\log_2 Q\le 8N$。

**证明。** 两码模 $P$ 都是 $2x+d$，数字二的位置给出 $r$，其余位读出 $d$。逐步减去已读贡献，下一位可读 $\alpha$ 或 $2\alpha\bmod s$，因 $s$ 奇两者均够用。再依次取 $\beta,\gamma,\zeta$。$x+d$ 是任意重量 $w+1$ 的零一词，其中任选一个一作标记，得 (1)。前六槽分别至多 $Ns$，$z$ 至多 $Zv$。对数界用 $Z\le2^N$ 和 $5\log_2 N\le 3N$。$\square$

<a id="shifts"></a>

## 2　一次平移同时使用四个私有位

对 $1\le m\le N$ 和 $1\le L\le s$，从每一槽减去同一整数
$$
 U=x+2P(h_a+s h_b+s^2 h_c)+P_0 u,\quad
       0\le h_a,h_b,h_c<L,\quad 0\le u<m.                        \tag{2}
$$
假设 $2(L-1)<s$。每记录的 $mL^3$ 个正平移互异且小于 $Q$。互异性直接按混合进制读出，含首位 $x$。

**引理 2。** 对应的移后库存有界于
$$
\begin{array}{c|c}
 a,b,c,2a-t,2b-t,2c-t & (s+2L)mL^2\quad\text{每槽}\\
 t & mL^3\\
 z & D(v+m-1)L^3\le K\,2^{-1}(1+1/N)L^3 .
\end{array}                                                       \tag{3}
$$
当 $L=1$ 时前六槽上界可直接取 $sm$。

**证明。** 标记 $x$ 消去。在当前槽对应的私有位上，原符号可能为负，系数可能为一或二。形如 $\pm\alpha-2h_a$ 的值至多 $s+2L$ 个，形如 $\pm2\alpha-2h_a$ 的值至多 $s+L$ 个。后者用的是同奇偶性。余下两项给 $L^2$，$u$ 给 $m$。$t$ 直接计数。对 $z$，留下的低位是 $d$，最高位是 $\zeta-u$，中间三项只由 $h$ 决定。最后用
$$
               \frac D Z=\frac{w+1}{N-w}\le\frac12.               \tag{4}
$$
整数和中出现借位只会减少这些表示的值数。$\square$

## 3　为什么这样配比

先在 $k$ 层全用 $L=1$，沿前缀平移。前 $j$ 层的 $z$ 库存相对于原上界有约 $2^{-j}$ 的余量。只在全部 $k$ 层活动的最后一组时刻段，把最后一层 $L$ 放大至 $\lfloor 2^{k/3}\rfloor$，将该层 $u$ 的选择数缩短约 $L^2$ 倍。由 (3)，前六槽的费用只增常数倍，$z$ 重新用到原上界的常数倍，而真实平移数增加约 $L$ 倍。不能在每一层都重用同一份余量。

对比例 $\theta\in(0,1/2)$ 的固定重量，(1) 每层保留因子约 $\theta$，(4) 的余量倒数是 $(1-\theta)/\theta$。若末层按上法分摊，二次分母中的每层净因子为
$$
        \theta\left((1-\theta)/\theta\right)^{2/3}
                     =(\theta(1-\theta)^2)^{1/3} .
$$
此式在 $\theta=1/3$ 取最大值 $2^{2/3}/3>1/2$。这是这一种分配的最优选点。沿用二分之一重量、直接少取一些词，得不到增益。下一篇给出各个量的联合取整和真实时刻表。

<a id="english"></a>

## English proof

Mark one of the ones in a ternary zero-one word of weight $w+1$, where $w=\lfloor(N-2)/3\rfloor$. Write the marked power as $x$, the rest as $d$. With the private digits in §1 both codes read $2x+d$ first. The odd radix then decodes either $\alpha$ or $2\alpha$, followed by the other private digits. There are exactly $(w+1)Zs^3v$ records. The word $x+d$ has $Z$ possibilities, while $d$ alone has at most $Z/2$.

Subtract (2) from all eight slots. The three even private shifts cancel the marker and leave at most $s+2L$ possibilities along a slot's own private axis, including the doubled slots because their new coefficients are even. Each of the other two axes costs $L$, and the last shift costs $m$. For $z$ the remaining word has only $D$ possibilities, and the last digit has $v+m-1$ possibilities. This proves (3). On the final prefix alone we may trade a factor $L^2$ in $m$ for three independent choices of size $L$ with $L^3\le2^k$. The saved factor in the number of required markers is $L$. Its square enters the final bound.
