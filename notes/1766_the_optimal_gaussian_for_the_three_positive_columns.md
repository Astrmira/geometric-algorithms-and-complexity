# 1766　三列共用映射的高斯全局极值

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [原高斯例](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main) · [有理区间核验](../experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py) · [English proof](#english)

<a id="main"></a>

用自然对数和微分熵。$X=(X_1,X_2,X_3)$，$F=\sum X_i$。给定 $\beta$，置
$$
 l=\beta/3,\quad r=1-l,\quad c=2-5\beta/6,\quad k=1-c,\quad e=l-k.
$$
考察 1699 的连续目标
$$
 \mathcal J_\beta=h(F)+c\,h(X_1,X_2\mid F)+\beta h(U\mid X)
 -2r h(U)-\sum_{i=1}^3[r h(X_i)+l h(X_i-U)] .                       \tag{1}
$$
$(F,X_1,X_2)$ 与 $X$ 间的换元行列式绝对值为一。

**定理。** 有一常数
$$
 1.94007526274942999305<\beta_G<1.94007526274942999306
$$
使 (1) 在全部非退化四维高斯律上的最大值为零。达到时三正号列方差相同且等相关，$U$ 为 $F$ 的倍数加独立噪声。除去平移及共同伸缩，取等协方差唯一。若把 (1) 看成 $\beta$ 的仿射函数且斜率为正，其零点至少是 $\beta_G$。这里没有对任意离散律断言同一最优性。

## 1　化成一个三元对称问题

以下 $\beta\in[1.94007,1.94008]$。定义 $\tau\in[0.5414,0.5415]$ 为下式的根，
$$
 \tau(2r-1+\tau)(5r-\tau)=(1-\tau)(2k-\tau)(3r-\tau).
$$
左减右是二次式，在给定区间严格递增且两端异号。令
$$
 d_*=\frac{2r-1+\tau}{\beta-1},\qquad q_*=\frac{2r}{5r-\tau},
 \qquad T_*=1-(1-d_*)q_* .
$$

取 $(F,X_1,X_2,U)$ 的协方差为 $LL^\top$，$L$ 下三角且对角为正。两倍的 (1) 中，正项的权为 $p=(1,c,c,\beta)$，负项依次按 $X_i,X_i-U,U$ 取 $w=(r,r,r,l,l,l,2r)$。总权相等，常数消去。对每个负项的方差 $v$ 使用
$$
 -w_j\ln v=\max_{m_j>0}\{w_j\ln(m_j/w_j)-m_jv+w_j\}.
$$
将七个参数写为 $a_i,b_i,d$。相应二次型是
$$
                 \sum_i(a_i X_i^2+b_i(X_i-U)^2)+dU^2 .
$$
在上述 $L$ 的坐标序下由后往前消元，主元记为 $d'_j$。逐列最大化 $2p_j\ln L_{jj}$ 减该列的二次型，固定对角时先配方，最优 $L_{jj}^2=p_j/d_j'$。因此只需最大化
$$
 C_*+\sum w_j\ln m_j-\sum p_j\ln d'_j,\qquad
 C_*=2c\ln c+\beta\ln\beta-3r\ln r-3l\ln l-2r\ln(2r).
$$

同乘一常数无影响，取 $d+\sum b_i=1$。置 $q_i=b_i/(a_i+b_i),\ T=1-\sum b_iq_i$。最后一列主元为一。全行列式为 $T\prod(b_i/q_i)$，第一列主元的倒数为 $\sum q_i/b_i+(\sum q_i)^2/T$，由先给定 $U$ 配方可见。因此两倍目标的上确界是下式的上确界，
$$
 C_*+2r\ln d+r\sum\ln(1-q_i)+e\sum\ln q_i+k\ln N-\ln T,               \tag{2}
$$
其中
$$
 N=\Big(\prod b_i\Big)\left(T\sum q_i/b_i+(\sum q_i)^2\right)
  =\sum_i q_i b_j b_h-\sum_{i<j} b_h(b_i-b_j)^2q_iq_j ,
$$
每项中 $i,j,h$ 两两不同。舍去最后的非正项，令 $s_i=b_i/(1-d)$，$u_i=1-q_i$。用
$$
 T=d+(1-d)\sum s_i u_i
 \ \ge\ \left(\frac d{1-\tau}\right)^{1-\tau}
       \left(\frac{(1-d)\sum s_i u_i}{\tau}\right)^\tau .
$$
$d$ 的部分为 $(2r-1+\tau)\ln d+(2k-\tau)\ln(1-d)$，在 $d_*$ 最大。余下需最大化的部分为
$$
 k\ln\Big(\sum_i q_i s_js_h\Big)+r\sum\ln u_i+e\sum\ln q_i
                          -\tau\ln\Big(\sum_i s_i u_i\Big).            \tag{3}
$$

## 2　为何任意非对称选择都不能增加目标

取 $\gamma_i$ 正比于 $q_i s_js_h$，置 $t_i=(1-\gamma_i)/2$。第一项用熵恒等式，最后一项用 $\ln\sum s_i u_i\ge H(t)+\sum t_i\ln(s_i u_i)$。于是 $\ln s_i$ 的系数是 $(2k-\tau)t_i$，最大化时可取 $s_i=t_i$。写
$$
 a=r-\tau/2,\quad b=\tau/2,\quad B(x)=a+bx,\quad C(x)=e+kx .
$$
$\ln u_i,\ln q_i$ 的系数分别为 $B(\gamma_i),C(\gamma_i)$。逐项最大化后 (3) 至多是 $\sum_i f(\gamma_i)$，其中 $J(x)=x\ln x,\ J(0)=0$，
$$
 f(x)=k[-J(x)+J(1-x)-(1-x)\ln2]+J(B)+J(C)-J(B+C).
$$

有
$$
 f''(x)=k[-1/x+1/(1-x)]+R(x),\qquad R(x)=\frac{(ak-be)^2}{BC(B+C)} .
$$
在整个参数区间有 $4xR(x)<k$。确实 $kBC(B+C)-4x(ak-be)^2$ 的三次项和二次项系数均正，其二次及以下部分的判别式小于 $-10^{-5}$。由 $0<-R'(x)<3R(x)/x$ 得 $f^{(3)}>0$。故 $f'$ 先严格减后严格增。在概率单纯形的内点极大处，各 $f'$ 相同且至多一个变量在严格凸段。若非均匀，必为 $(x,(1-x)/2,(1-x)/2)$ 的排列，$x>1/3$。边上非顶点由 $f'(0+)=+\infty$ 排除。

令 $g(x)=f(x)+2f((1-x)/2)$。在 $1/3\le x<1$，
$$
 g^{(3)}(x)=k[1/x^2-1/(1+x)^2]+R'(x)-R'((1-x)/2)/4>0.
$$
这里 $x^2/(1+x)^2\le1/4$。又 $g'(1/3)=0$，
$$
 g'(1-)=-k\ln2+b\ln\frac{r(a+e)}a+k\ln\frac{l(a+e)}e<-0.07 .
$$
故 $g'$ 严格凸且在 $(1/3,1)$ 上为负，顶点也不可能取等。所有符号及数值区间由[分数计算](../experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py)复核。

均匀时 $s_i=1/3,\ q_i=q_*$，逐项取等。$\tau$ 的方程正好使 $d_*/(1-\tau)=(1-d_*)(1-q_*)/\tau$。代回 (2) 得
$$
  2\max \mathcal J_\beta
  =C_*+2r\ln d_*+k\ln((1-d_*)^2q_*/3)
      +3r\ln(1-q_*)+3e\ln q_*-\ln T_* .                              \tag{4}
$$

## 3　临界参数及后面要用的速率

在配方的最优解中令 $s_*=(1-d_*)/(3q_*)$。先消 $U$，其回归系数为 $(1-d_*)/3$，独立噪声方差为 $\beta$。余下二次型在全一方向的特征值为 $s_*T_*$，在垂直面上为 $s_*$。由第一节的列最优化，全一方向和垂直面上 $X$ 的协方差特征值分别为 $1/(s_*T_*)$ 和 $c/s_*$。将各 $X_i$ 方差归一，得到相关系数、回归系数、噪声方差
$$
 \rho=\frac{1-cT_*}{1+2cT_*},\quad
 \alpha=(1-d_*)/3,\quad z=\frac{\beta(1-d_*)T_*}{(1+2cT_*)q_*}.
$$
这也证明取等的唯一性。由分数区间核验，(4) 在定理两个小数端点分别为负、正，连续性给出 $\beta_G$。

对这组归一化参数写
$$
 \begin{gathered}
 f_0=3(1+2\rho),\quad w_0=(1-\rho)^2/3,\quad
 u=z+f_0\alpha^2,\quad y=1+u-2f_0\alpha/3,\\
 H_0=\ln(\sqrt z/w_0^{1/4}),\qquad P_0=\ln(\sqrt u/w_0^{1/4}),\qquad
 V_0=2P_0/3-\tfrac12\ln y,\qquad D_0=H_0+V_0 .
 \end{gathered}                                                      \tag{5}
$$
保持分布不变，将 (1) 的权改为 $\beta'$ 对应的权，便有
$$
 \mathcal J_{\beta'}=\beta'D_0-\left(2P_0-\tfrac12\ln(f_0w_0)\right).
$$
整个参数区间内 $H_0>0.65,\ P_0>0.81,\ V_0>0.39,\ 1.05<D_0<1.06$。故一个零点的极大律在更大的参数处会给出严格正值，(4) 在区间内只有一个零点。在该点有
$$
               \boxed{\beta_G D_0=2P_0-\tfrac12\ln(f_0w_0)}.          \tag{6}
$$
最后的仿射函数断言由 $\mathcal J_{\beta_G}\le0$ 即得。$\square$

<a id="english"></a>

## The optimal Gaussian for three positive columns

[中文证明](#main) · [Common projection](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#english)

Use natural logarithms. With $X=(X_1,X_2,X_3)$, $F=\sum X_i$, set $l=\beta/3,r=1-l,c=2-5\beta/6,k=1-c,e=l-k$. The maximum of (1) over all nonsingular four-dimensional Gaussian laws is zero at
$$
               1.94007526274942999305<\beta_G<1.94007526274942999306.
$$
The maximizing covariance is unique up to common scale. Among Gaussian laws for which (1) has positive slope as a function of $\beta$, this gives the smallest zero. No such optimality for arbitrary discrete laws is assumed.

**Proof.** Factor the covariance in the order $(F,X_1,X_2,U)$ as $LL^\top$ with $L$ lower triangular and positive diagonal. The positive terms of twice (1) contribute $2\sum p_i\ln L_{ii}$ with $p=(1,c,c,\beta)$. The negative terms have weights $w=(r,r,r,l,l,l,2r)$ in the order $X_i,X_i-U,U$. The constants cancel because the total weights agree. For each variance $v$ use
$$
        -w_j\ln v=\max_{m_j>0}\{w_j\ln(m_j/w_j)-m_j v+w_j\}.
$$
Write the seven parameters as $a_i,b_i,d$. Eliminate the quadratic form $\sum(a_i X_i^2+b_i(X_i-U)^2)+dU^2$ backwards in the order above, obtaining pivots $d'_j$. At fixed diagonal entry $L_{jj}$ the least energy of column $j$ is $d'_j L_{jj}^2$, so the optimum has $L_{jj}^2=p_j/d'_j$. This leaves $C_*+\sum w_j\ln m_j-\sum p_j\ln d'_j$ with $C_*=\sum p_j\ln p_j-\sum w_j\ln w_j$.

Normalize $d+\sum b_i=1$ and put $q_i=b_i/(a_i+b_i),T=1-\sum b_iq_i$. The last pivot is one, the determinant is $T\prod(b_i/q_i)$ and the reciprocal first pivot is $\sum q_i/b_i+(\sum q_i)^2/T$. This gives (2). In its expression for $N$ drop the nonpositive sum of squares. Write $s_i=b_i/(1-d),u_i=1-q_i$. Take $\tau,d_*,q_*,T_*$ as in Section 1. Bound $T=d+(1-d)\sum s_i u_i$ below by weighted AM–GM with weights $1-\tau,\tau$. The $d$ terms are maximized at $d_*$, leaving (3).

Take $\gamma_i$ proportional to $q_i s_j s_h$ with $i,j,h$ distinct and $t_i=(1-\gamma_i)/2$. Expand the first log in (3) using the entropy of $\gamma$ and use $\ln\sum s_i u_i\ge H(t)+\sum t_i\ln(s_i u_i)$ in the last. The coefficient of $\ln s_i$ is $(2k-\tau)t_i$, so we can bound by setting $s_i=t_i$. The coefficients of $\ln u_i,\ln q_i$ are $B(\gamma_i),C(\gamma_i)$ for $B(x)=a+bx,C(x)=e+kx$, $a=r-\tau/2,b=\tau/2$. Maximizing each pair gives the bound $\sum f(\gamma_i)$ of Section 2.

Indeed $f''=k(-1/x+1/(1-x))+R(x)$ with $R=(ak-be)^2/(BC(B+C))$. The cubic $kBC(B+C)-4x(ak-be)^2$ has positive leading and quadratic coefficients and its terms of degree at most two have negative discriminant. Thus $4xR<k$, and $0<-R'<3R/x$ implies $f^{(3)}>0$. At an interior maximum the three derivatives agree and at most one argument lies in the strictly convex portion. Apart from the uniform vector this leaves only permutations of $(x,(1-x)/2,(1-x)/2)$ with $x>1/3$. A nonvertex boundary point cannot maximize since $f'(0+)=+\infty$. Along the remaining curve $g(x)=f(x)+2f((1-x)/2)$ has
$$
 g^{(3)}=k(1/x^2-1/(1+x)^2)+R'(x)-R'((1-x)/2)/4>0 .
$$
Thus $g'$ is convex, with $g'(1/3)=0$ and $g'(1-)<-0.07$ by the expression in Section 2. This rules out the entire curve, including the vertex. Equality throughout occurs at $s_i=1/3,q_i=q_*,d=d_*$, since the equation for $\tau$ also gives equality in AM–GM. This proves (4).

For these parameters the conditional mean of $U$ is $(1-d_*)F/3$ and its innovation variance is $\beta$. With $s_*=(1-d_*)/(3q_*)$, the remaining quadratic form has eigenvalues $s_*T_*,s_*,s_*$ along the all-ones direction and its orthogonal plane. The covariance eigenvalues are $1/(s_*T_*),c/s_*,c/s_*$. Normalizing to unit marginal variances gives exactly the $\rho,\alpha,z$ in Section 3. For this fixed law, (1) at any new parameter $\beta'$ equals $\beta'D_0-2P_0+\frac12\ln(f_0w_0)$ with the notation (5). [Rational interval arithmetic](../experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py) checks all signs on $[1.94007,1.94008]$, opposite signs of (4) at the two stated endpoints and $1.05<D_0<1.06$. Existence follows by continuity. The maximizing law at any zero has positive slope, proving uniqueness there and (6). $\square$
