# 1764　混合对角线给出全部多项式乘积时钟的 $7/5$ 次矩界

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [乘积时钟](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md#main) · [十九个读数](1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md#main) · [有理数核验](../experiments/handbook_20261223/mixed_diagonals_and_two_draws.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

固定 1755 的任意可行多项式和位置表，给每个前段位置和每个后段位置分别指定至多 $K$ 个允许值。对每个主码 $f$，在前段合格的单条记录中取能用的不同平移数的最大值 $u(f)$，空时为零。则
$$
                       \sum_f u(f)^{7/5}\le K^4.                       \tag{1}
$$
特别地，无论乘积有多少项、抵消多少层，单变量的 **整类** 构造都不能用 1755 的严格判据越过 $7/5$。这只限制该判据。对特定表可以更强，如[四列表](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main)。

以下还允许 $r\ge1$ 个形式变量。用字典序取 Laurent 多项式的最小指数向量，$D_0,D_1$ 是常数项为一的普通多项式，每条记录的 $j\delta$ 改成一个加法映射 $\delta:\mathbb Z^r\to\Lambda$ 的值 $\delta(j)$，其中 $\Lambda$ 为有限秩自由阿贝尔群。其它条件同 1755 第 1 节。此时 (1) 的指数可取
$$
 \beta_r=\max\left\{1+\frac4{3r+7},\ \frac98+\frac1{2r+2}\right\}.                       \tag{2}
$$
这里仅推广位置表的必要条件。主码和可用平移的范围有限，前者由 $D_0^2G_0$ 的首项和外面两槽的零次位置给出，后者由 $a,a-v$ 给出。

## 2　两条混合对角线的仿射包相交

写 $M(X,Y)=\sum_\lambda B_\lambda(X)Z_\lambda(Y)$，$G_0(t)=M(t,t)$，首指数为 $m$，首系数为 $g_0\ne0$。取
$$
   h_i^{\alpha\beta}=[X^iY^{m-i}]D_\alpha(X)D_\beta(Y)M(X,Y).
$$
两组 $01,10$ 都有总和 $g_0$，并且
$$
                    \sum_i i h_i^{01}=\sum_i i h_i^{10}.             \tag{3}
$$
逐坐标施加 $X_j\partial_{X_j}$，再令 $X=Y=t$。作用到 $M$ 的两项同乘 $D_0D_1$。作用到外因子的项含 $G_0$ 与一个零常数项的普通多项式之积，在 $m$ 处为零。这里用的是两种混合次序。

置 $I=E_b\cap(m-L_z)$，$J=L_b\cap(m-E_z)$。由 (3) 有有理系数满足
$$
 \sum_{i\in I}\lambda_i=\sum_{j\in J}\mu_j=1,\qquad
 \sum_{i\in I}\lambda_i i=\sum_{j\in J}\mu_j j.
$$
不要求非负。此线性系统只有 $r+2$ 行，故合计至多需要 $r+2$ 个非零项，取一组线性无关的列即可。记 $s=r+2$，不足时重复位置。令
$$
 A=a,\quad C=c,\quad G=b+z+\delta(m),\quad F=C+G-A,\qquad Q=G-V .
$$
对选中的 $i,j$ 依次取 $T=b+\delta(i)$ 和 $T=z+\delta(m-j)$，共得 $T_1,\ldots,T_s$。每个 $T$ 是前段读数，$Q-T$ 是后段读数，且全体 $T$ 确定 $G$，用上面的有理系数相加即可。分母可在 $\Lambda\otimes\mathbb Q$ 中处理。

每个可行主码固定一条极大记录。给主码任意分布，给定主码独立等分布地抽两次允许的平移 $V,W$，令 $h=H(V\mid F)$，$k_0=\log K$。给定 $Q$ 用次可加性，得
$$
 H(G,V)+(s-1)H(Q)
 \le H(Q,T_1,\ldots,T_s)+(s-1)H(Q)
 \le\sum_{\nu=1}^s H(T_\nu,Q-T_\nu)\le 2sk_0 .                      \tag{4}
$$
令 $D=A-V,\ P=C-V,\ U=G-V-W$。有 $H(A),H(C),H(D),H(P)\le k_0$。由 $D_1^2G_0$ 在 $m$ 处系数非零，存在 $i\in L_b,\ m-i\in L_z$。两个后段读数分别用 $V,W$ 即得 $H(U)\le2k_0$。又 $Q,C,D$ 给出 $F$，再从 $A,D$ 得 $V$，所以
$$
                           H(Q)\ge H(F)+h-2k_0 .                     \tag{5}
$$

## 3　两个抽样的消元

下面的熵不等式只需要 $A,C,G$ 由 $F=C+G-A$ 确定，以及两个条件独立同分布的抽样。
$$
 \begin{split}
 10H(F)+14h\ \le\ &2H(A)+6H(C)+8H(D)+4H(P)+H(U)\\
                  &+3H(G,V)+6H(Q).                                  \tag{6}
 \end{split}
$$

为便于直接核算，记
$$
 b'=A-G,\quad g=A-C,\quad l=A-C-V,\quad
 f'=A+V-G,\quad k'=A+W-G,\quad m'=C+G-V .
$$
下表中 $b,f,k,m$ 表示相应带撇的量。三元组 $n,S,XY$ 表示 $nI(X;Y\mid S)$，只列 $X$ 时表示 $nH(X\mid S)$，横杠为空条件。

```
1 - AC    1 - AQ   1 - CD   2 - CQ   2 - Cb
3 - GP    1 - Vg   1 - Vf   1 - DP   2 - DQ
1 - DU    3 - Dm   1 - Ql
1 G AC    1 l CV   1 g AD   1 k AD   1 W AG
1 W Cb    2 m CG   1 m GW   1 CW AG  1 mW Gg
1 AW CQ   1 gmW A
```

展开表中各项，再加
$$
 2H(V\mid G)+2H(D\mid b')+H(V\mid A,G)+H(V\mid C,G)-6h .
$$
后式非负，四项都可以增加条件 $F$。总和恰为 (6) 右边减左边。核算时先按 $(A,C,G,V,W)$ 的有理行空间合并，并允许交换 $V,W$。含 $F$ 的空间按剩余抽样取 $H(F),H(F)+h,H(F)+2h$，表中一维残量只涉及单个抽样。合并后这些主码项系数依次为 $-3,-6,-1$，另余右边的七项和 $-6h$。

由 (4)–(6)，
$$
 10H(F)+14h\le(22+6s)k_0-3(s-3)H(Q)
       \le (12s+4)k_0-3(s-3)(H(F)+h).
$$
故 $H(F)+(1+4/(3s+1))h\le4k_0$。

## 4　变量多时的统一界

记 $L=2H(A)+4H(C)+6H(D)+4H(P)+H(U)$，故 $L\le18k_0$。再用一张更短的表。

```
1 - AC    1 - AQ   1 - CD   2 - CQ   3 - GP
1 - Vg    1 - Vf   1 - DP   1 - DU   3 - Dm
1 - Ql    1 l CV   1 g AD   1 k AD   1 W CQ
1 W Cb    2 m CG   1 m GW   2 CW AG  1 mW CG
1 QW AC   1 CQW AG
```

直接展开得到 $L+3H(G)+4H(Q)-8H(F)-9h\ge0$。主码三项的系数为 $0,-7,-1$。这里仅用 $H(G),H(Q),H(U)\le2k_0$ 即给出统一的 $9/8$，前两个分别来自 $D_0^2G_0,D_0D_1G_0$。

从 (6) 的非负差中删去 $2I(C;b'),2I(D;Q),2(H(D\mid b')-h)$ 和 $2(H(V\mid G)-h)$。利用 $(D,Q)$ 和 $(b',D)$ 互相确定，剩下
$$
                    8H(F)+10h\le L+2H(G)+H(G,V)+4H(Q).
$$
当 $s\ge5$ 时，给此式权 $\theta=4/(s-1)$，给短表权 $1-\theta$。用 (4) 得
$$
 8H(F)+(9+\theta)h
 \le L+(3-\theta)H(G)+\theta[H(G,V)+(s-1)H(Q)]\le32k_0 .
$$
这给出 (2) 的第二项。$s=3,4$ 时第一项较大。取主码概率正比于 $u(f)^{\beta_r}$，再在该记录允许的平移中均匀抽样，得到 (1)、(2)。$\square$

<a id="english"></a>

## Mixed diagonals and a universal moment for polynomial product clocks

[中文证明](#main) · [Product construction](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md#english)

Give each position in 1755 its own set of at most $K$ admissible values. For a code $f$ let $u(f)$ be the largest number of distinct admissible translations of a single admissible record with that code, or zero if none. Then
$$
                           \sum_f u(f)^{7/5}\le K^4 .
$$
This restricts the strict test of 1755 for every choice of the two polynomial spaces. For the table alone we may even use $r\ge1$ indeterminates with lexicographic leading exponents, ordinary polynomials $D_0,D_1$ with constant terms one, and a homomorphism $\delta:\mathbb Z^r\to\Lambda$ per record in place of $j\mapsto j\delta$. The exponent then becomes $\beta_r=\max\{1+4/(3r+7),9/8+1/(2r+2)\}$. The leading coefficient of $D_0^2G_0$ and the two outer leading positions bound the set of codes by a finite sumset. The positions $a,a-v$ bound the set of translations.

**Proof.** Write $M(X,Y)=\sum B_\lambda(X)Z_\lambda(Y)$, $M(t,t)=G_0(t)$ with lowest exponent $m$. For $(\alpha,\beta)=(0,1),(1,0)$ take the coefficients at $(i,m-i)$ of $D_\alpha(X)D_\beta(Y)M(X,Y)$. Both sums are the same nonzero leading coefficient. Their vector first moments agree as well. Apply $X_j\partial_{X_j}$ before substituting $X=Y=t$. The terms differentiating $M$ agree, and the other terms contain $G_0$ times an ordinary polynomial with zero constant term, so contribute nothing at $m$.

Thus $I=E_b\cap(m-L_z)$ and $J=L_b\cap(m-E_z)$ have intersecting rational affine hulls. The two sums of coefficients must each be one and the two affine combinations must coincide. The system has $s=r+2$ rows, so a solution supported on at most $s$ columns exists. Set $A=a,C=c,G=b+z+\delta(m)$, $F=C+G-A$. Take $T=b+\delta(i)$ for the selected $i\in I$ and $T=z+\delta(m-j)$ for the selected $j\in J$, repeating positions if necessary to get $s$ readings. These determine $G$ by adding with the selected coefficients in $\Lambda\otimes\mathbb Q$. Each $T$ and its complement $G-V-T$ are admissible first and second readings.

Choose one maximizing record per code. Draw a random code, then two conditionally independent, identically distributed translations $V,W$ given the code. Write $h=H(V\mid F), k_0=\log K$, $D=A-V,P=C-V,Q=G-V,U=G-V-W$. Conditional subadditivity given $Q$ gives
$$
 H(G,V)+(s-1)H(Q)\le\sum_T H(T,Q-T)\le 2sk_0 .
$$
Also $H(U)\le2k_0$ by using the two separate draws at a pair of positions contributing to the leading coefficient of $D_1^2G_0$. The triple $(Q,C,D)$ determines $(F,V)$, so $H(Q)\ge H(F)+h-2k_0$.

For clarity, the exact certificate in Section 3 above uses auxiliary symbols
$b=A-G,g=A-C,l=A-C-V,f=A+V-G,k=A+W-G,m=C+G-V$ locally. Each triple $n,S,XY$ denotes $nI(X;Y\mid S)$, a singleton $X$ denotes $nH(X\mid S)$, and the dash is the empty condition. Sum the table and add
$$
 2H(V\mid G)+2H(D\mid b)+H(V\mid A,G)+H(V\mid C,G)-6h\ge0 .
$$
Conditioning additionally on $F$ proves the displayed sign. Expanding joint entropies, identifying rational row spaces and interchanging the two draws leaves
$$
 2H(A)+6H(C)+8H(D)+4H(P)+H(U)+3H(G,V)+6H(Q)-10H(F)-14h .
$$
In this expansion the terms containing the code have coefficients $-3,-6,-1$ at $H(F),H(F)+h,H(F)+2h$. A single remaining translation direction in such a term only involves one draw. The [exact calculation](../experiments/handbook_20261223/mixed_diagonals_and_two_draws.py) checks the expansion.

It follows that $10H(F)+14h\le (22+6s)k_0-3(s-3)H(Q)$, whence $H(F)+(1+4/(3s+1))h\le4k_0$.

For the second bound write $L=2H(A)+4H(C)+6H(D)+4H(P)+H(U)\le18k_0$. The shorter table in Section 4 expands to
$$
                L+3H(G)+4H(Q)-8H(F)-9h\ge0 .
$$
The three coefficients for code terms are now $0,-7,-1$. Both $G,Q$ have entropy at most $2k_0$ by the leading coefficients of $D_0^2G_0,D_0D_1G_0$. Thus even without the derivative step we have a uniform $9/8$ bound.

Drop $2I(C;b),2I(D;Q),2(H(D\mid b)-h),2(H(V\mid G)-h)$ from the first certificate. Since $(D,Q)$ and $(b,D)$ determine each other, this gives
$$
              8H(F)+10h\le L+2H(G)+H(G,V)+4H(Q).
$$
For $s\ge5$ take weight $\theta=4/(s-1)$ on this bound and $1-\theta$ on the shorter certificate. Then
$$
 8H(F)+(9+\theta)h
 \le L+(3-\theta)H(G)+\theta[H(G,V)+(s-1)H(Q)]\le32k_0 .
$$
For $s=3,4$ the first exponent is larger. Use code probabilities proportional to $u(f)^{\beta_r}$ and uniform conditional translations. $\square$
