# 934　把全部整数位置的跨度压到记录数的常数倍

2026-12-23 · [平面下界](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [整数坐标](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision) · [有限复算](../experiments/handbook_20261223/prefix_span.py) · [English proof](#english)

<a id="main"></a>

## 1　同一下界所需的坐标位数

取二进对数，$X=\log\log R$，$T=\log X$，
$$
 G(R)=\frac{(\log R)^4\log\log T}{X^2 T\log T}.
$$
用 $F_2(R,b)$ 表示 $[-2^b,2^b]^2$ 内非空整点集对平面凸集的最坏弱 $1/R$ 网大小，刺点仍可任意取实坐标。

**定理。** 存在绝对常数 $C_0$，使对充分大的 $R$ 和 $b\ge C_0\log R$，
$$
          F_2(R,b)=\Omega\big(R\min\{b,G(R)\}\big).                 \tag{1}
$$
可取一般位置，点数 $\Theta(R\min\{b,G(R)\})$。这里证明的是构造的位数保证，未声称一般输入必须花同阶位数。

931 用三进制的一枚二精确辨认每一层记录。其进制跨度每层比记录数多一个可能很大的因子。下面按**最后发生差异的层**估计两种编号各自发生重合的次数。在短前缀上预留较多空间，在最长前缀上只预留常数倍，最后一次删除所有有重合的记录。要同时保留的是实际整数的差、平移的嵌套尺度，以及八类物理指数的共同位置数。

## 2　用一组整数同时代表平移前后的低部

沿用 [931 §2–3](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) 的 $k,M,\lambda,N_i,b_i,l_i,m_i,a_i,K_i$。第 $i$ 层省下标，写
$$
 s=2^N N-1,\qquad v=N^2,\qquad D_i=N2^{N-1}s^3,\qquad
 S_i=D_i v,\qquad P_i=\prod_{h\le i}S_h,\quad P_0=1.
$$
给一个固定的正偶数常数 $C$，例如 $C=256$。定义
$$
 L_i'=C(k-i+1)^2P_{i-1}D_i,\qquad Q_i'=v_iL_i'=C(k-i+1)^2P_i.       \tag{2}
$$
$L_i'$ 是本层的模数，$Q_i'$ 是从第一层到这里的尺度。它们已经含有低层的大小，以下直接把各层的整数相加。$i>1$ 时 $L_i'/Q_{i-1}'\ge D_i/4\ge343$，故低层之和远小于本层的模数。$D_i\ge4\cdot7^3$ 只用了 $N_i\ge2$。

记 $L=L_i'$。每层独立选取下列互相独立的整数。每个下标只选一次，相同下标在全部记录中共用。

* $w_j$ 在 $[L/2,L)$ 均匀选取，$0\le j<N$。
* $A_\alpha,B_\beta,C_\gamma$ 在 $[0,L)$ 均匀选取，三组各有 $s$ 项。

本层记录为 $(r,E,\alpha,\beta,\gamma,\zeta)$，其中 $r\in E\subseteq\{0,\ldots,N-1\}$，三个私有下标均在 $[0,s)$，$0\le\zeta<v$。用 $[x]_L$ 表示最小非负剩余，写
$$
 x=w_r,\quad d_E=\left[\sum_{j\in E} w_j\right]_L,\qquad
 a=x-A_\alpha,\quad b'=x+B_\beta,\quad c=x+C_\gamma,\quad
 z=d_E+L\zeta,\quad t=x .                                            \tag{3}
$$
可平移的量是 $x+Lu$，$0\le u<l_i\le N$。六个槽 $a,b',c,2a-t,2b'-t,2c-t$ 的原值数各至多 $Ns$，只用 $u<m$ 平移后各至多 $ms$。$t$ 的对应两数为 $N$ 和 $m$。对 $z$ 有
$$
 z-x-Lu=d_{E\setminus\{r\}}+L(\zeta-u-\eta),\quad \eta\in\{0,1\}.
$$
因此平移前、后合起来至多 $2^N(v+N)=K_i(1+1/N)$ 个整数。这里允许一次真实借位。若分别为借位与不借位配置两份位置，随层数相乘的估计会变差。

## 3　两个整数编号的同时去重

只计这 $k$ 层，暂不加最低位和三个静止的最高位。令 $F=b'+c+z-a$，$I=F-a+t$，各物理指数均按层相加。对 $h=1,2$，本层对相应编号的贡献为
$$
 f_{i,h}=w_r+d_E +hA_\alpha+B_\beta+C_\gamma+L\zeta.               \tag{4}
$$
它在 $[0,3Q_i')$ 内。两条不同记录的最后差异层为 $i$。先固定两条记录以及除第 $i$ 层以外的全部随机选择，只要求两个完整整数编号中指定的一个相等。

若该层只差 $\zeta$，差至少 $L_i'$，低层差的绝对值至多 $3\sum_{j<i}Q_j'<L_i'$，不可能相等。否则固定对方第 $i$ 层中除 $\zeta$ 外的选择及其全部低层下标。完整相等必先模 $L_i'$ 相等。式 (4) 模该数是线性的，其中标记部分的系数向量是 $\mathbf1_E+\mathbf e_r$。唯一的二确定 $r$，其余系数确定 $E$。私有下标各用独立的一组变量。所以差式总有一个系数为 $\pm1$ 或 $\pm2$。只保留该变量未揭示，同余概率至多 $4/L_i'$。一旦揭示，完整整数相等至多容许一个对方的 $\zeta$。**这里没有再乘 $v_i$。**

对一条固定记录，有至多 $P_{i-1}D_i$ 种上述选择。按两个编号、最后差异层和这些选择取并，发生任何重合的概率至多
$$
     8\sum_i\frac{P_{i-1}D_i}{L_i'}
       \le\frac{8}{C}\sum_{j\ge1}j^{-2}<\frac12.                    \tag{5}
$$
故有一组整数选择，使删除所有重合记录后仍有 $P'\in[P_k/2,P_k]$ 条。两种编号各自单射，且 $J=a-t\le0$。没有对同一层内的重合事件假设独立。

恢复最低位 $z_*\in[0,M)$，其上各整数乘 $M$。再取 $V=16Q_k'$，在 $a,b',c$ 分别加上 $-M V\alpha_*, M V\lambda\beta_*, M V\lambda^2\gamma_*$，三下标各自遍历 $[0,\lambda)$。先模 $M$ 读出 $z_*$，减去并整除后模 $V$ 读出全部保留层的编号，因其非负且小于 $V$。余下按奇进制 $\lambda$ 从低到高解出三下标，$I$ 中的 $2\alpha_*$ 也可解出。因而有
$$
 S=M\lambda^3P',\qquad B=M V\lambda^3=\Theta(S).                    \tag{6}
$$
全部指数、整数编号和位移绝对值为 $O(B)$。

## 4　跨度改变后的时刻与覆盖

层号 $j$ 的段仍用 931 中的 $a_j$ 个选择，现在的位移为
$$
 U=M\sum_{i\le j}(w_{i,r_i}+L_i'u_i).
$$
首段 $U=0$，其他段的位移均为 $M$ 的正倍数。不同层比较时最高非空层贡献至少 $ML_i'/2$，同一层的两个选择在最高差异位相差至少 $ML_i'$。低层总和小于 $ML_i'/4$。因此一条记录中的段均分开。预留窗长 $2b_i\le M/2$，最低小数位在 $-B$ 以上。对任意 $X\le p\le12X$，仍按层留足 $p$ 位，末段可以截断。

取 $Y_0=M$，$Y_j=2MQ_j'$。对 $Y_{j-1}\le u<Y_j$，固定第 $j$ 层及更低有效位的数码。前面已有的
$p_j=\min\{p,b_0+\sum_{i<j}b_i a_i\}$
位都在步长 $2^{-Y_{j-1}}$ 的格上。因此半径 $2^{-u}$ 内比例至多 $3\cdot2^{-p_j}$。$p_j<p$ 时，由 931 式 (4)，
$$
 \log Y_j\le1+\ell+\log C+2\log k+8\sum_{i\le j}N_i
                  \le p_j/16
$$
对充分大的参数成立，这里 $k=O(\log T)$，$b_0=4096\ell$。于是各尺度的最大比例之和仍为 $O(1)$。$u<M$ 用首段，用完 $p$ 位后至任意固定倍 $B$ 的贡献至多 $O(B2^{-p})=o(1)$。

931 式 (6) 的整列覆盖估计只用段宽和分离。§2 的计数又保留了 931 §5 各槽的全部上界。尽管各层没有作独立进制展开，和集的大小仍至多是各层选择数的乘积。可按原法取 $W=\lceil c M\prod_i K_i\rceil$ 个位置。删掉记录后对每一条留下的记录开自己的时钟，$S$ 与原值只差常数因子。故 931 §6 和 [929 §5](929_multiscale_binary_clocks_for_planar_weak_nets.md#main) 的平面转移给出 $q\asymp G(R)$，$\Omega(Rq)$ 的刺穿数。这里等阶用 $A\asymp X/b_0$ 以及 $2^k\asymp T/\log b_0$，后者的下界来自 $\log A_k\le(2^k-1)\log b_0$。

## 5　从跨度到整点

取 $h=2^n$，粗尺度 $H=2^{c'B}$。修正项只需 $O(S^{1/16})$ 位。普通坐标、时刻及速度指数只占 $O(B)$ 位，投影系数涉及的 $H$ 幂次数为 $O(h^4)$，故初始公共二进分母和绝对值均至多 $2^{O(h^4B)}=2^{O(q)}$。列数至多是标号数乘方向数，两者对数均为 $O(\log R)=O(q)$。按 [684 §5](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision)，清正分母，保持斜率和高度比较余量，先在线性系数上避开退化，再作小弯曲，最后在二次项上同时避开所有三点共线式。统一缩放和副本分离后所需位数 $O(q)$。该步骤只使用留下的有限记录，不需把随机选择作为实数传入投影。

设上述结论在门槛 $R'$ 使用至多 $c_1 G(R')$ 位。如果 $c_1G(R)\le b/2$，直接取 $R'=R$。否则在最终严格递增的区间内取 $G(R')=b/(2c_1)$。因 $b\ge C_0\log R$，$R'$ 仍趋于无穷。把该构造在互不相交的盒内复制 $\lfloor R/R'\rfloor$ 次，每个查询仍重，刺穿费用相加。依 [684 §5](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision) 逐次选整平移以免跨副本共线，额外位数 $O(\log(RG(R)))\le b/2$，取 $C_0$ 足够大即可。这证明 (1)。$\square$

<a id="english"></a>

## English proof

Take the parameters of Note 931. We prove that the same planar lower bound needs only $O(G(R))$ bits per integer coordinate. With a budget of $b\ge C_0\log R$ bits this gives (1), including general position and arbitrary real piercing points.

Use the $k$ scales in (2). A record at one scale consists of a subset $E$ with a marked member $r$, three private indices and a free digit $\zeta$. Use the random integers in (3), shared by all records. Subtracting the shift $w_r+Lu$ cancels the marked value in the six ordinary slots and in $t$. In the $z$ slot the low residue becomes the subset sum of $E\setminus\{r\}$. One borrow expands the range of the free digit to at most $v+N$ values. Thus all the position bounds of Note 931 survive, including the bound on the union of the shifted and unshifted $z$ positions.

For either code in (4), fix one record and consider a competing record whose last difference is at layer $i$. If only the free digit differs there, the smaller layers cannot compensate for its change. Otherwise, after fixing the competitor's lower indices and its other indices at $i$, equality modulo $L_i'$ involves a nonzero coefficient of magnitude at most two. Indeed the marked subset has coefficient two exactly at its mark. Expose all but one random variable. The congruence has probability at most $4/L_i'$, and integer equality then determines at most one free digit. Summing over the choices gives (5). Discard every record involved in either kind of collision for a choice retaining at least half the records. The low digit and three high private digits are recovered as in §3. The total span is now proportional to the number of records.

The separation of the scales in (2) gives distinct shifts within each record. At radii indexed by $Y_{j-1}\le u<Y_j$ the preceding bits lie on the grid of mesh $2^{-Y_{j-1}}$. The extra term $2\log k+O(1)$ in the logarithm of the scale fits within the first block. The interval sum and full-column coverage of Note 931 therefore still hold. The planar transfer uses $q\asymp h^4 S\asymp G(R)$ points per column. All input dyadics now have a common denominator and magnitude bounded by $2^{O(q)}$. The separation and perturbation argument of Note 684, §5 applies. For a smaller bit budget choose a smaller threshold $R'$ with $G(R')$ proportional to $b$ and use disjoint integer translates, reserving $O(\log R)$ further bits for separation and general position. $\square$
