# 682　同一套二进数位上容纳四个细指标

2026-12-19 · [English proof](#english) · [非等距标记](681_marking_unequally_spaced_rows_by_two_slope_references.md#main) · [斜率与二次式](683_separating_slopes_without_an_integer_direction_tag.md#main) · [平面下界](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main)

<a id="main"></a>

## 1　方向和需要的位移

取充分大的整数 $s$，令 $M=\lfloor s^{1/4}\rfloor$，取
$$
 L=M^4,\quad h=2^s,\quad d=\lceil4\log_2 L\rceil,\quad
 K=\lfloor M^3/d\rfloor,\quad P_r=128rL\quad(1\le r\le K).
$$
以下 $[s]_0=\{0,\ldots,s-1\}$。一个方向有四个粗指标 $\ell,i,j,k\in[h]_0$，一个块号 $r$ 和四个细指标 $u,x,y,z\in[M]_0$。记
$$
 \nu=(r,u,x,y,z),\quad f=uM^3+xM^2+yM+z,\quad
 D=h^4KL,\quad q=2^{\lceil\log_2 D\rceil},\quad p=\log_2 q-d .
$$
因 $s/L\to1$，有 $D\le q<2D$，$1\le p\le5L$。固定 $\nu$ 后，定义
$$
 \alpha_0=-uM^3,\quad \alpha_1=-2L-xM^3,\quad
 \alpha_2=-4L-yM^3,\quad \alpha_3=-6L-zM^3,\qquad
 \gamma_\nu=\sum_{b=0}^3 2^{\alpha_b}.
$$
下一篇用到的普通坐标速度为 $0$ 或 $2^{P_r+\theta}$，其中
$$
 \theta\in\Theta_\nu=
 \{r,xM^2,yM,z,2xM^2-r,2yM-r\}
 \cup\{\alpha_b\}_{b=0}^3
 \cup\{\alpha_b+\alpha_c-r\}_{0\le b,c\le3}.                    \tag{1}
$$

**引理 1。** 设有 $O(h)$ 个普通坐标，每个方向预先在其中指定至多固定常数 $J_0$ 个非零速度，取值如 (1)。给每个 $\nu$ 另加一个时钟坐标，本方向只在本时钟上速度为一，其余时钟不动。若不同方向得到的速度向量互异，则存在含 $N=2^{\Theta(hL)}$ 个标号点的有限直积，各方向均有互异平行线上的完整 $q$ 项列，合计覆盖至少 $\delta N$ 个标号。$\delta>0$ 只依赖 $J_0$。满足 [681 式 (1)](681_marking_unequally_spaced_rows_by_two_slope_references.md#main)，可取
$$
                         g\ge 2^{-128KL},\qquad \eta=2^{-d}.       \tag{2}
$$
各速度向量因时钟而两两不平行。

<a id="digits"></a>

## 2　为什么平方项没有用掉另一份指标

固定 $r$，将所有细指标的 (1) 取并，记为 $\Theta_r^*$。有
$$
               \Theta_r^*\subset[-15L,2L],\qquad
               |\Theta_r^*|\le 1+5M+4M+16(2M-1)\le42M .
$$
关键是斜率的四项沿同一个步幅 $M^3$ 编码，虽有 $M^2$ 对，两项相加只用 $2M-1$ 个位置。决定编号 $f$ 的其余三项却各用不同步幅。两种编码的任务在 [683](683_separating_slopes_without_an_integer_direction_tag.md#fine) 中分开。

仿照 [Keller，§3](https://hexagonmath.org/pdf/2612.03333v1#page=4) 的移位，取只有两段自由位的时刻表
$$
       T_\nu=\{2^{-d}a+2^{-P_r+16L}b:
                   0\le a<2^d,\ 0\le b<2^p,\ a,b\in\mathbb Z\}.
$$
两段分离，故 $T_\nu\subset[0,1]$ 有 $q$ 项，间距满足 (2)。固定 $b$ 后，任一区间 $I$ 至多容纳 $2^d|I|+1$ 项，求和得 (2) 的区间界。每个时钟坐标取自己的 $T_\nu$。

普通坐标的允许数位都是下列整数位置，位置 $j$ 的权重为 $2^j$，半开区间只取整数。
$$
 \mathcal I=[0,32L)\ \cup\
   \bigcup_{r=1}^K\ \bigcup_{\theta\in\Theta_r^*}
         [P_r+\theta-d,P_r+\theta+d).
$$
各坐标独立取在 $\mathcal I$ 外全为零的非负整数。因 $KMd\le L$，有 $32L\le|\mathcal I|\le116L$。必要时添 $h$ 个静止普通坐标，使普通坐标数为 $\Theta(h)$。额外 $KL$ 个时钟只用 $KL\log_2 q=O(KL^2)=o(hL)$ 位，故 $\log_2 N=\Theta(hL)$。每个坐标作为二进有理数的分子、分母各用 $O(KL)$ 位。

<a id="cover"></a>

## 3　同一方向的覆盖率

速度为 $2^{P_r+\theta}$ 的坐标乘上 $t\in T_\nu$，两段开始于
$$
                 P_r+\theta-d,\qquad 16L+\theta.
$$
为两者分别保留 $2d,2p$ 位。前者在 $\mathcal I$ 的高段，后者落在 $[0,32L)$，二者分离。只需对本方向保留，别的方向重复使用这些位无妨。在长 $2a_0$ 的保留段里，给对应的 $a_0$ 位时刻数加固定偏移 $c\in[0,2^{2a_0}-2^{a_0}]$ 中任一整数。这避免段外进位。其他位、静止坐标和其他时钟均任意固定。随 $t$ 变化，所得正是一条列。

本时钟的值恢复 $t$，相减恢复每个偏移。因此同方向的这些列不交。两条原线若相同，它们在本时钟为零时的点必相同，也就给同一列。对每个固定 $t$，每段可用比例至少 $1-2^{-a_0}\ge1/2$。乘至多 $2J_0$ 个比例即可取 $\delta=2^{-2J_0}$。这证明引理。

<a id="english"></a>

## English proof

For a sufficiently large integer $s$ put $M=\lfloor s^{1/4}\rfloor$, $L=M^4$, $h=2^s$, $d=\lceil4\log_2 L\rceil$, $K=\lfloor M^3/d\rfloor$, $P_r=128rL$ for $1\le r\le K$. Use four coarse indices $\ell,i,j,k\in[h]_0=\{0,\ldots,h-1\}$ and $\nu=(r,u,x,y,z)$ with four fine indices in $[M]_0$. Set $f=uM^3+xM^2+yM+z$, $D=h^4KL$, $q=2^{\lceil\log_2 D\rceil}$ and $p=\log_2 q-d$. Then $D\le q<2D$ and $1\le p\le5L$. Write
$$
  (\alpha_0,\alpha_1,\alpha_2,\alpha_3)
       =(-uM^3,-2L-xM^3,-4L-yM^3,-6L-zM^3),
             \qquad \gamma_\nu=\sum_{b=0}^3 2^{\alpha_b}.
$$
In $O(h)$ ordinary coordinates allow at most a fixed number $J_0$ of nonzero entries per direction, each equal to $2^{P_r+\theta}$ with
$$
 \theta\in\Theta_\nu=\{r,xM^2,yM,z,2xM^2-r,2yM-r\}
 \cup\{\alpha_b\}_{b=0}^3\cup\{\alpha_b+\alpha_c-r\}_{0\le b,c\le3}.
$$
Add one clock coordinate per $\nu$, of speed one for this $\nu$ and zero otherwise. Assume the velocity vectors are distinct. The clocks make them pairwise nonparallel.

At fixed $r$ the union $\Theta_r^*$ of allowed offsets over all fine indices is contained in $[-15L,2L]$ and has size at most $1+5M+4M+16(2M-1)\le42M$. In the sums of two $\alpha$ terms the common stride $M^3$ permits at most $2M-1$ values per pair of positions, even though $f$ uses four different strides.

Following the binary translations of [Keller, §3](https://hexagonmath.org/pdf/2612.03333v1#page=4), give each clock its own time set
$$
 T_\nu=\{2^{-d}a+2^{-P_r+16L}b: a\in[2^d]_0,\ b\in[2^p]_0\}.
$$
These disjoint bit blocks give $q$ times in $[0,1]$ spaced by at least $2^{-128KL}$. For fixed $b$, an interval $I$ contains at most $2^d|I|+1$ times. Summation gives (1) of [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english) with $\eta=2^{-d}$.

Each ordinary coordinate ranges over nonnegative integers supported on the integer positions
$$
 \mathcal I=[0,32L)\ \cup\
 \bigcup_{r=1}^K\ \bigcup_{\theta\in\Theta_r^*}
                     [P_r+\theta-d,P_r+\theta+d).
$$
Since $KMd\le L$, its size is between $32L$ and $116L$. Add $h$ stationary coordinates if necessary. In the full product the $KL$ clocks contribute $O(KL^2)=o(hL)$ bits of entropy, so the label count $N$ has $\log_2 N=\Theta(hL)$. Numerators and denominators of individual coordinates have $O(KL)$ bits.

For speed $2^{P_r+\theta}$ reserve $2d$ bits starting at $P_r+\theta-d$ and $2p$ bits starting at $16L+\theta$. The latter block lies in $[0,32L)$ and is disjoint from the former. In each reserved block of length $2a_0$, add any fixed integer from $0$ through $2^{2a_0}-2^{a_0}$ to the corresponding $a_0$-bit time digit. This gives no carry beyond the block. Fix all unused bits and other clocks freely. Varying time traces exactly the prescribed row. Its clock recovers the time, so subtraction determines all offsets and rows of the same direction are disjoint. Distinct rows use distinct lines since each line has only one point at clock zero. At fixed time at least half of each block's possible values occur. Thus the coverage in each direction is at least $2^{-2J_0}N$.
