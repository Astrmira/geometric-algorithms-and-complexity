# 用平方对数位的三维整点实现整张二进矩形表

研究笔记 48，2026-12-12。使用 [Pach–Tardos 的二进矩形表](https://math.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf#page=5)。[笔记 36x](36x_multiscale_triangle_packing.md)先实现椭圆，再提升到三维球，其显式构造在边长 $N$ 的表上使用 $O(N^3)$ 位坐标。这里直接做球，给出 $O(\log^2 N)$ 位的另一实现。奇偶筛选之前的所有块都可同时实现。

## 1. 命题

设 $k\ge1$，$N=2^k$，格号为 $0,\ldots,N-1$。每层 $i=0,\ldots,k$ 取宽 $2^i$、高 $2^{k-i}$ 的全部对齐块，左下格号记为 $(u,w)$，块记为 $R$。存在 $(k+1)N$ 个各异的三维整数点 $P_R$ 和 $N^2$ 个有界开球 $B_{s,t}$ 满足
$$
                    P_R\in B_{s,t}\quad\Longleftrightarrow\quad(s,t)\in R .
$$
所有内外判别都严格。点、球心和平方半径均为整数，每个数用 $O(k^2)$ 位就够。给定块或格号时，可直接用 $\mathrm{poly}(k)$ 位运算生成相应数据，无需展开母表。

关键是把纵向判别的常数项放入横坐标的微小偏移。计算平方距离时，这个偏移的平方恰好提供需要的项。横格内部的变化远小于偏移，横格间的跳跃远大于偏移，所以不会破坏横向判别。

## 2. 坐标

设 $[s]_b$ 表示把 $s$ 的二进数字当作 $b$ 进制数字读出。定义
$$
 \begin{gathered}
 D=4^k,\qquad B=4096D^2,\qquad A_s=[s]_B,\qquad T_t=D+[t]_4,
 \qquad \lambda=B^{-k},\\
 U=B^i,\qquad V=4^{k-i},\qquad \theta=U/(16D),\qquad
 m=\frac{\lfloor 256D\sqrt{T_w^2-V^2/4}\rfloor}{256D}.
 \end{gathered}
$$
这里 $D\le T_t<4D/3$，根号内为正。向下取整的分子等于 $(4T_w^2-V^2)(128D)^2$ 的整数平方根向下取整。于是
$$
             \frac{V^2}4\le T_w^2-m^2<\frac{17V^2}{64},             \tag{1}
$$
因为舍入使平方差增加至多 $2(4D/3)/(256D)<1/64$，且 $V\ge1$。

先用二进有理数给出点、球心和平方半径
$$
 \begin{aligned}
 p_R&=(A_u+\theta m,\ \lambda\theta^2 T_w,\ \lambda\theta^2),\\
 c_{s,t}&=(A_s,\ T_t/\lambda,\ -T_t^2/(2\lambda)),\\
 \rho_{s,t}^2&=(c_{s,t})_2^2+(c_{s,t})_3^2>0.
 \end{aligned}
$$
令 $x=(A_s-A_u)/\theta$。代入实际平方距离即得
$$
 \begin{aligned}
 F&=\frac{\rho_{s,t}^2-\|p_R-c_{s,t}\|^2}{\theta^2}\\
   &=2T_tT_w-T_t^2-(m-x)^2-\lambda^2\theta^2(T_w^2+1)\\
   &=T_w^2-m^2-(T_t-T_w)^2+2mx-x^2-\lambda^2\theta^2(T_w^2+1).
                                                               \tag{2}
 \end{aligned}
$$

## 3. 三类比较

若横格号 $s$ 在块外，则 $|A_s-A_u|\ge U(1-1/(B-1))$，因此 $|x|>15D$。又 $m<4D/3$，故用 (2) 的第二行有
$$
                F\le T_w^2-(m-x)^2<-1/16 .
$$

若横格号在块内，则 $0\le A_s-A_u<U/(B-1)$，从而 $0\le x<1/(128D)$。因此
$$
     |2mx-x^2|<1/32,\qquad
     0\le\lambda^2\theta^2(T_w^2+1)
       \le\frac{(4D/3)^2+1}{256D^2}<1/64 .
$$
纵格号在块内时，$|T_t-T_w|<V/3$。在块外则 $|T_t-T_w|>2V/3$。两种基数的位间距估计都来自一个事实：块的起点是基数相应幂次的倍数，块内的低位和严格小于这一幂次除以基数减一。由 (1)、(2) 得
$$
 \begin{array}{ll}
   (s,t)\in R:
   &F>(1/4-1/9)V^2-1/32-1/64>1/16,\\
   s\text{ 在内},\ t\text{ 在外}:
   &F<(17/64-4/9)V^2+1/32<-1/16 .
 \end{array}
$$
不同的块对应不同的格集合，因此所有点互异。统一乘 $L=4096 D^2 B^k$，用 $P_R=Lp_R$、球心 $Lc_{s,t}$ 和平方半径 $L^2\rho_{s,t}^2$。这些量均为整数。因 $\log_2 B=4k+12$，全部只有 $O(k^2)$ 位。每个比较的平方距离余量严格大于 $(L\theta)^2/16$。

## 4. 对强网构造的推论

保留横、纵块号均为偶数的标签即可应用[笔记 45 的路径分割](45_joint_sample_threshold_bounds.md#2-路径分割与任意删点)。特别地，对实际样本量 $n$，以下两类构造都可以要求每个坐标只用 $O(\log^2(2n))$ 位。

* 固定一组 $n$ 点，在所有 $r=o(\log n)$ 的门槛上同时满足 $\tau_r=(1-o(1))n$。
* 给定任意 $1\le r\le n$，存在 $n$ 点使 $\tau_r=\Omega(\min\{n,(n/r)(1+\ln(n/r))\})$。同样的位数界也适用于[笔记 44 §6](44_halfspace_leading_constants.md)的三维球下界，那里用 $O(\log^2(2/\varepsilon))$ 位。

前两类构造只用 $N=O(n)$ 的母表。在需要把一个标签分成多个点时，由上面的严格余量以及球心、半径和点的位数，球面与点之间的距离至少为 $2^{-O(k^2)}$。可在互不相交的这类邻域内用步长 $2^{-O(k^2+\log(2n))}$ 的二进等距点列替换原点，最终统一清分母。小参数时也可直接取直线上的整数点。第二项允许点集依赖于门槛。全门槛共用一个点集的五维结果见[笔记 41](41_simultaneous_strong_nets.md)。

## 5. 复核

~~~sh
python -B experiments/verify_short_ball_grid.py
~~~

[脚本](../experiments/verify_short_ball_grid.py)不用浮点数，直接生成整点、整球心和整数平方半径，以原始三维平方距离逐项核验与 (2) 等价的严格余量。深度 1 至 6 共计 2,054,352 个块与格的组合。深度 6 有 448 个点、4,096 个测试球，最大点坐标用 465 位。
