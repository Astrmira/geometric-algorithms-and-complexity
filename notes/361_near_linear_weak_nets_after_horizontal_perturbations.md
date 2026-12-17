# 361　仅扰动横坐标时的近线性平面弱网

2026-12-17 · [English proof](#english) · [确定性逆定理](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　允许在看完横坐标后再选全部纵坐标

设 $R=1/\varepsilon\ge2$，$n\ge1$ 任意，$X=(x_1,\ldots,x_n)\in[0,1]^n$ 随机。给定 $A>0$。

**定理 1。** 若每个 $x_u$ 在给定其余全部横坐标后，条件分布几乎处处有密度上界 $\Lambda\ge1$，则以至少 $1-R^{-A}$ 的概率，对所有 $Y\in\mathbb R^n$ 同时有
$$
 \boxed{
   f\big((x_u,y_u)_{u=1}^n,R\big)
       \le C_A R\log^2(2R)\log^2(2R\Lambda).
 }                                                                 \tag{1}
$$
这里 $f$ 是对所有平面凸集的最小弱 $1/R$ 网大小，重数按标号计。成功事件只取决于 $X$。网本身可依赖 $X,Y$，刺点可在平面任取。

特别地，在任意指定的 $[0,1]$ 内初始横坐标上独立加 $[-\sigma,\sigma]$ 上的均匀噪声，$0<\sigma\le1$，当 $\sigma\ge R^{-C}$ 时，上界为
$$
                           O_{A,C}(R\log^4(2R)).
$$
确实，平移并将横坐标除以 $1+2\sigma$ 后可取 $\Lambda=(1+2\sigma)/(2\sigma)$。纵坐标可原样不动，也允许在观测全部扰动后任意给定。一般地，若 $\log\Lambda=R^{o(1)}$，(1) 给出 $R^{1+o(1)}$，而取互不相交的重子集凸包可达到线性下界，例如 $n=\lfloor R\rfloor$ 个不同点的单点查询。

不要求不同标号独立。仅有各自的边缘密度上界不够用于本证明。若全部标号共用同一个平移噪声，条件分布就可能是单点。手册第 2 问的任意确定性点集仍未解决。

<a id="patterns"></a>

## 2　把任意直线族变成有限多个区间表

置 $T=2R\Lambda$，$\delta=T^{-100}$。固定 $2\le s\le R^5$。考虑 $s$ 个函数 $a_i x+b_i$ 中斜率不同者的两两交点。用步长 $\delta$ 的网格覆盖 $[-\delta,1+\delta]$。只需知道各交点是否在这个区间内及其所在网格位置，边界点也可单独记录。用稍大的网格，在两端均包含所需区间。网格有 $O(1/\delta)$ 个点。

给定参数 $(a_i,b_i)_{i=1}^s$，要确定每对非平行线的交点相对全部网格点 $z$ 的位置，只需记录下列线性式的符号
$$
        a_i-a_j,\qquad (a_i-a_j)z+b_i-b_j\quad(i<j).
$$
按网格外端点舍弃不相关的交点。对保留的每个交点，把所在网格小区间两边各扩 $\delta$，若在网格点上可用相邻任一小区间。总并 $E$ 与 $[0,1]$ 相交后长度至多 $3s^2\delta$，覆盖所有距某交点横坐标至多 $\delta$ 的输入。

这些区间表共有至多
$$
                         (C s^2/\delta)^{2s}                       \tag{2}
$$
种。为包含零符号，可对 $h$ 个超平面在维数 $b$ 的全部面计数。插入一个超平面时，每个相对内部被真正切开的面最多多出两份，它在新平面上的截面为限制排列中的面。由递推上界 $\sum_{j=0}^b 2^j\binom hj$ 得 (2)，取 $b=2s$、$h=O(s^2/\delta)$。平行、重线、共点和网格边界都允许。

<a id="probability"></a>

## 3　同时控制所有表，样本量没有上限

固定一个上述 $E$。对任意 $q$ 个不同标号，同时落在其中的概率至多 $(3s^2\Lambda\delta)^q$。确实，每次给定其余变量后对一个标号积分，余下事件可测，再迭代。取
$$
                q=\lceil K_A s+n/R^6\rceil ,
$$
其中 $K_A$ 为足够大的常数。$q>n$ 时事件为空。否则由 (2) 和二项系数上界，
$$
 \begin{aligned}
 \Pr\big(\Xi_X(s,\delta)\ge q\big)
   &\le (C s^2/\delta)^{2s}
         \left(\frac{3e n s^2\Lambda\delta}{q}\right)^q\\
   &\le T^{230s}\,T^{-80q}                                        \tag{3}
 \end{aligned}
$$
对充分大的 $R$ 成立。第一因子用 $s^2\le R^{10}$，第二因子用 $n/q\le R^6$ 和 $\Lambda\le T$。把有限区间表上任一计数达标视为失败，即可用一个可测事件控制全部实参数。对 $s=2,\ldots,\lfloor R^5\rfloor$ 求和，取 $K_A$ 充分大，失败概率至多 $R^{-A}$。在成功事件上，[360 式 (2)](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) 对 $K_A$ 成立。

若 $B=1+\lceil\log_2(1/\delta)\rceil\le R$，用该篇推论 2 即得 (1)，因为 $B=O(\log T)$。若 $B>R$，则对充分大的 $R$ 有 $\log T=\Omega(R)$，直接用[一般上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)即可。有界 $R$ 同样由一般上界调整常数。$\square$

只要对每个确定性区间并 $E$ 满足上述联合小概率估计，也可直接从 (3) 开始。整个证明不对纵坐标或凸集取概率并界。

<a id="english"></a>

## English proof

Let $R\ge2$, $n\ge1$ and let $X=(x_1,\ldots,x_n)$ be random in $[0,1]^n$. Suppose each coordinate conditional on all others has density at most $\Lambda\ge1$ almost surely. For each fixed $A>0$, with probability at least $1-R^{-A}$ over $X$, (1) holds simultaneously for all choices of $n$ ordinates. The weak net may depend on both coordinates and must meet all convex sets containing at least $n/R$ labels.

For example, perturb arbitrary initial abscissae in $[0,1]$ independently by uniform noise in $[-\sigma,\sigma]$, where $R^{-C}\le\sigma\le1$. Rescale the resulting interval to $[0,1]$ to take $\Lambda=(1+2\sigma)/(2\sigma)$. The bound is $O_{A,C}(R\log^4(2R))$ even if all ordinates are chosen after observing the perturbations. More generally $\log\Lambda=R^{o(1)}$ gives exponent one up to $o(1)$, and $\lfloor R\rfloor$ distinct singleton queries already give a linear example. Independence is unnecessary. Marginal density bounds alone do not give the conditional estimate used below. For instance a common random translation can leave point masses after conditioning. The unrestricted deterministic problem remains open.

Write $T=2R\Lambda$ and $\delta=T^{-100}$. Fix $2\le s\le R^5$. Place a grid of step $\delta$ covering $[-\delta,1+\delta]$, extending it slightly at both ends. For $s$ graphs $a_i x+b_i$, record the signs of $a_i-a_j$ and $(a_i-a_j)z+b_i-b_j$ at every grid point $z$ for $i<j$. These signs locate the crossings of unequal slopes relative to the grid. Ignore crossings beyond its outer endpoints. Enlarge each occupied interval by $\delta$ on each side, using either adjacent interval consistently for an exact grid point. Intersect the union $E$ with $[0,1]$. Its length is at most $3s^2\delta$, and it contains every covered abscissa in the definition of $\Xi_X(s,\delta)$.

The number of resulting sets is bounded by (2). Indeed all sign patterns, including zeros, come from $O(s^2/\delta)$ hyperplanes in dimension $2s$. For $h$ hyperplanes in dimension $b$ the total face count is at most $\sum_{j=0}^b 2^j\binom hj$. On insertion, a face properly cut through its relative interior contributes at most two additional faces, and its section is a face in the restricted arrangement. This gives the bound by induction and allows all degeneracies.

For a fixed $E$ and any $q$ different labels the probability that all lie in $E$ is at most $(3s^2\Lambda\delta)^q$, by conditioning on all other coordinates one at a time. Put $q=\lceil K_A s+n/R^6\rceil$ for a sufficiently large constant $K_A$. There is no failure if $q>n$. Otherwise the union bound over (2) and over the choices of labels gives (3), using $s^2\le R^{10}$, $n/q\le R^6$ and $\Lambda\le T$ for all large $R$. Taking any count of at least $q$ in the finite collection as a failure gives a measurable bound for all real families of graphs. Summing over $s$ gives failure probability at most $R^{-A}$ with suitable $K_A$, uniformly in $n$.

If $B=1+\lceil\log_2(1/\delta)\rceil\le R$, apply [360, Corollary 2](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) on the successful event with constant $K_A$ and $B=O(\log T)$. Otherwise $\log T=\Omega(R)$ for large $R$, and the [general upper bound](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main) suffices. The bounded range of $R$ is covered by adjusting the same constant. This proves (1) without taking any union bound over ordinates or convex queries. $\square$
