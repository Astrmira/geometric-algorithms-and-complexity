# 1805　两个概率三角形上的有理证书控制标量和主元

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [精确消元](1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md#main) · [结论](1806_no_covariance_restriction_for_scalar_gaussian_arrays_with_overlapping_messages.md#main) · [有理验证器](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py) · [English proof](#english)

<a id="main"></a>

沿用 [1804](1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md#main) 的 $J(m),h,h_T,e_T$ 和权。令 $m^0$ 的三个 $a_i$ 都为 $0.18$、三个 $b_i$ 都为 $0.24$、$d=0.28$。以下界对整个区间 $1.94007\le\beta\le1.94008$ 成立。

**引理。** 任意七个正的对偶变量和任一允许的 $T$ 都满足
$$
  J(m)+\delta\ln(r/e_T)-J(m^0)
              < \begin{cases}
                   -0.011,&\delta=0.19,\\
                    0.180,&\delta=r.
                 \end{cases}                                      \tag{1}
$$
下面把无界的七变量问题化成两个概率三角形。离散核验始终包含插值误差。

## 1　行列式只留下两个三项和

用共同缩放设 $K_3=d+\sum b_i=1$。令
$$
 H_i=a_i+b_i,\qquad q_i=b_i/H_i,\qquad
 V_0=d+\sum_i b_i(1-q_i),\qquad
 D(H)=\sum_{i=1}^3\prod_{j\ne i} H_j .
$$
直接消元给出 $\det K=(\prod H_i)V_0$，$\det K_1\le D(H)$。后者是先消去 $u$，舍去从二维矩阵减掉的半正定项。对删项后二次型同样有
$$
 \det K^{(T)}=(\prod H_i') V_1,\qquad
 \det K_1^{(T)}\le K_3^{(T)}D(H')\le D(H').
$$
令 $H_i'=t_i H_i$。置换下标后只需三行。

| 型 | 删项 | $(t_1,t_2,t_3)$ | $V_1$ 保留 $V_0$ 中哪些项 |
|---|---|---|---|
| A | $a_1,a_2$ | $(q_1,q_2,1)$ | $d,\ b_3(1-q_3)$ |
| B | $b_3$ | $(1,1,1-q_3)$ | $d,\ b_1(1-q_1),b_2(1-q_2)$ |
| C | $d$ | $(1,1,1)$ | 三个 $b_i(1-q_i)$ |

写 $p=k-\delta,\ u=1-\delta$，均为正。将 $\delta\ln(h/h_T)$ 并入 $J$，两项正的对数行列式系数是 $p,\delta$。所求左端至多为
$$
 \begin{aligned}
 &\sum_i[r\ln(1-q_i)+l\ln q_i]+2r\ln d
   -u\ln V_0-\delta\ln V_1-\delta\sum_i\ln t_i\\
 &\quad+p\ln D(H)+\delta\ln D(H')+\delta\ln r-J(m^0).              \tag{2}
 \end{aligned}
$$

## 2　分配两项分母的权

记 $\zeta(x)=x\ln x,\ \zeta(0)=0$。取分别标明两个三项和中省略哪一下标的概率向量 $x,y$。用
$$
            \ln\sum v_i=\max_x\sum_i(x_i\ln v_i-\zeta(x_i))
$$
展开 (2)。置 $s_i=p(1-x_i)+\delta(1-y_i)$，则 $\ln H_i$ 的系数为 $s_i$，$\ln t_i$ 的剩余系数为 $-\delta y_i$。

下面将 $u,\delta$ 分别分配给 $V_0,V_1$ 的各项。记给 $b_i(1-q_i)$ 的权为 $z_{0i},z_{1i}$，给 $d$ 的余权为 $z_{00},z_{10}$，被删除项的权为零。对每一指标取
$$
 z_{0i}=A_i(1-x_i)+B_i(1-y_i),\qquad
 z_{1i}=C_i(1-x_i)+D_i(1-y_i).
$$
表中整数均除以 $1000$，星号直接取 $r/2$。

| 型 | $\delta$ | $(A_i,B_i,C_i,D_i)$，$i=1,2$ | $(A_3,B_3,C_3,D_3)$ |
|---|---|---|---|
| A | $0.19$ | $(246,14,0,0)$ | $(143,58,71,10)$ |
| A | $r$ | $(201,38,0,0)$ | $(115,35,52,92)$ |
| B | $0.19$ | $(103,120,0,55)$ | $(91,155,0,0)$ |
| B | $r$ | $(69,113,102,0)$ | $(0,232,0,0)$ |
| C | $0.19$ | $(174,25,91,4)$ | $(174,25,91,4)$ |
| C | $r$ | $(101,36,0,*)$ | $(101,36,0,*)$ |

令
$$
 \begin{aligned}
  e_i&=s_i-z_{0i}-z_{1i},& e_0&=2r-z_{00}-z_{10},\\
  Q_i&=l-s_i-\delta y_i\,{\bf1}_{\{\mathrm{A},\,i=1,2\}},&
  R_i&=r-z_{0i}-z_{1i}-\delta y_i\,{\bf1}_{\{\mathrm{B},\,i=3\}}.
 \end{aligned}
$$
所有 $z,e,Q,R$ 非负。这些量各自在 $(x_i,y_i)$ 上仿射，固定概率后在 $\beta$ 上仿射。余权只用 $(x_3,y_3)$，例如
$$
          z_{00}=u-A_1(1+x_3)-B_1(1+y_3)-z_{03}.
$$
因此只需看参数两端和单位方形四角，均包含在第 3 节的验证中。又有 $\sum_{i=0}^3 e_i=2k+2r-1=\beta-1$。

对两项负对数用上述权作加权算术几何平均。例如 $-u\ln V_0$ 至多为
$$
   \sum_{i=0}^3\zeta(z_{0i})-\zeta(u)
               -z_{00}\ln d-\sum_i z_{0i}\ln[b_i(1-q_i)] .
$$
代入 $H_i=b_i/q_i$。此时 $d,b_i$ 的对数系数为 $e_0,e_i$，用 $d+\sum b_i=1$ 取最大值。$q_i,1-q_i$ 的对数系数为 $Q_i,R_i$，分别取最大值。故 (2) 不超过以下函数在两个概率三角形上的最大值，
$$
 \begin{aligned}
 \mathcal B={}&\sum_{i=1}^3\big[-p\zeta(x_i)-\delta\zeta(y_i)
           +\zeta(Q_i)+\zeta(R_i)-\zeta(Q_i+R_i)\big]\\
     &+\sum_{i=0}^3\big[\zeta(z_{0i})+\zeta(z_{1i})+\zeta(e_i)\big]
                   +C(\beta)-J(m^0),\\
 C(\beta)={}&-\zeta(u)-\zeta(\delta)-\zeta(\beta-1)+\delta\ln r .   \tag{3}
 \end{aligned}
$$
零权按极限处理。取 $m^0$ 时，$H_i=0.42,\ \det K_1=3(0.42)^2$，$\det K=(0.42)^3(1-3(0.24)^2/0.42)$，所以 $J(m^0)$ 是已知的仿射函数。

## 3　网格如何覆盖整个区域

首先，$C(\beta)$ 递减。$\delta=0.19$ 时直接可见，$\delta=r$ 时两项相消且 $u=\beta/3$。故统一用左端点的 $C$。其余部分对固定 $x,y$ 是 $\beta$ 的凸函数，因为
$$
                  (a,b)\longmapsto\zeta(a)+\zeta(b)-\zeta(a+b)
$$
是凸函数，由 Hessian 或负二元熵的透视变换得到。因此只查 $\beta$ 两端。

令 $N=16$，取各坐标为 $1/N$ 整数倍的概率向量。任意概率向量都是周围各坐标向上或向下取整、同时保持和为一的格点的凸组合。将各坐标乘 $N$ 再减去整数部分后，这就是单位立方体与整数和超平面的交，极点不会有两个非整数坐标，也不会恰有一个。分别对 $x,y$ 作此分解，组合权取乘积即可。

在 (3) 中，除负的 $\zeta(x_i),\zeta(y_i)$ 以外全部关于概率凸或仿射。对 $\zeta$ 在第一个小区间的弦误差至多 $1/(e_{\rm nat}N)<0.37/N$。在 $[j/N,(j+1)/N],j\ge1$ 上二阶导数至多 $N/j$，弦误差至多 $1/(8Nj)$。故只需在格点上向 (3) 加
$$
 \sum_i[p\,a(x_i)+\delta\,a(y_i)],\qquad
 a(j/N)=\begin{cases}0.37/N&j=0,1,\\ 1/(8N(j-1))&j\ge2.\end{cases}
$$
每个相邻格点都给足该段的误差。这给出了整个连续区域的上界。

[验证器](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py)对每行每端点取遍 $\binom{18}{2}^2=23409$ 对格点。将对数参数化成 $2^a t,\ 1\le t\le2$，用 $v=(t-1)/(t+1)$ 的前十五个奇次项计算 $2\sum_{j\ge0} v^{2j+1}/(2j+1)$。乘 $10^{12}$ 后每项取下整，尾和小于一，且 $|a|\le50$，故每个对数的绝对误差小于 $10^{-9}$。每个指标的和至多二十个对数，各系数绝对值不超过四，额外加 $10^{-7}$ 后再向上取整。计入全部误差后的上界如下。

| 型 | $\delta=0.19$ | $\delta=r$ |
|---|---:|---:|
| A | $-0.0111$ | $0.0224$ |
| B | $-0.0503$ | $0.1788$ |
| C | $-0.0664$ | $-0.1058$ |

从而得到 (1)。$\square$

---

<a id="english"></a>

# Two probability triangles certify the scalar pivot bound

Use the notation of [1804](1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md#main) for $1.94007\le\beta\le1.94008$. Set $m^0$ to have $a_i=0.18,b_i=0.24,d=0.28$.

**Lemma.** For all positive precisions and every allowed deletion $T$,
$$
 J(m)+\delta\ln(r/e_T)-J(m^0)<
       \begin{cases}-0.011&\delta=0.19,\\0.180&\delta=r.\end{cases}
$$

**Reduction.** Normalize $K_3=d+\sum b_i=1$. Put $H_i=a_i+b_i,\ q_i=b_i/H_i,\ V_0=d+\sum b_i(1-q_i)$ and $D(H)=\sum_i\prod_{j\ne i}H_j$. Elimination gives $\det K=(\prod H_i)V_0$ and $\det K_1\le D(H)$ by dropping a positive semidefinite subtraction after eliminating $u$. For the deleted form likewise $\det K^{(T)}=(\prod t_iH_i)V_1$ and $\det K_1^{(T)}\le K_3^{(T)}D(tH)\le D(tH)$, where $tH$ denotes entrywise multiplication. There are three cases.

* A deletes $a_1,a_2$, uses $t=(q_1,q_2,1)$ and $V_1=d+b_3(1-q_3)$.
* B deletes $b_3$, uses $t=(1,1,1-q_3)$ and drops $b_3(1-q_3)$ from $V_0$.
* C deletes $d$, uses $t=(1,1,1)$ and drops $d$ from $V_0$.

Put $p=k-\delta,\ u=1-\delta$. Both are positive. Substituting into the claimed left side gives the upper bound
$$
 \begin{aligned}
 &\sum_i[r\ln(1-q_i)+l\ln q_i]+2r\ln d
     -u\ln V_0-\delta\ln V_1-\delta\sum_i\ln t_i\\
 &\qquad +p\ln D(H)+\delta\ln D(tH)+\delta\ln r-J(m^0).
 \end{aligned}
$$

**Allocation.** Write $\zeta(x)=x\ln x$ with $\zeta(0)=0$. Expand both positive log sums by $\ln\sum v_i=\max_x\sum_i(x_i\ln v_i-\zeta(x_i))$. The probabilities $x,y$ index the omitted factor in the two sums. The coefficients of $\ln H_i,\ln t_i$ are then $s_i=p(1-x_i)+\delta(1-y_i)$ and $-\delta y_i$. Allocate masses $u,\delta$ to the terms in $V_0,V_1$ by
$$
 z_{0i}=A_i(1-x_i)+B_i(1-y_i),\qquad
 z_{1i}=C_i(1-x_i)+D_i(1-y_i)
$$
for the $b_i(1-q_i)$ terms, leaving $z_{00},z_{10}$ for $d$. The following coefficients are in thousandths except that a star means $r/2$.

| Case | $\delta$ | $(A_i,B_i,C_i,D_i)$ for $i=1,2$ | $(A_3,B_3,C_3,D_3)$ |
|---|---|---|---|
| A | $0.19$ | $(246,14,0,0)$ | $(143,58,71,10)$ |
| A | $r$ | $(201,38,0,0)$ | $(115,35,52,92)$ |
| B | $0.19$ | $(103,120,0,55)$ | $(91,155,0,0)$ |
| B | $r$ | $(69,113,102,0)$ | $(0,232,0,0)$ |
| C | $0.19$ | $(174,25,91,4)$ | $(174,25,91,4)$ |
| C | $r$ | $(101,36,0,*)$ | $(101,36,0,*)$ |

Define
$$
 \begin{aligned}
  e_i&=s_i-z_{0i}-z_{1i},& e_0&=2r-z_{00}-z_{10},\\
  Q_i&=l-s_i-\delta y_i\,{\bf1}_{\{\mathrm{A},\,i=1,2\}},&
  R_i&=r-z_{0i}-z_{1i}-\delta y_i\,{\bf1}_{\{\mathrm{B},\,i=3\}}.
 \end{aligned}
$$
These quantities and all masses are nonnegative. This only needs the two parameter endpoints and the corners of the unit square in each pair of probabilities since the expressions are separately affine in the parameter and the pair. For the remainders use $z_{00}=u-A_1(1+x_3)-B_1(1+y_3)-z_{03}$ and similarly for $z_{10}$. Deleted terms have zero mass. Applying weighted arithmetic-geometric mean to the negative log sums and substituting $H_i=b_i/q_i$ gives log coefficients $e_0,e_i$ for $d,b_i$, summing to $\beta-1$, and $Q_i,R_i$ for $q_i,1-q_i$. Maximizing under $d+\sum b_i=1$ and then over each $q_i$ yields the following upper bound maximized over the two probability triangles,
$$
 \begin{aligned}
 &\sum_{i=1}^3[-p\zeta(x_i)-\delta\zeta(y_i)
                 +\zeta(Q_i)+\zeta(R_i)-\zeta(Q_i+R_i)]\\
 &\quad+\sum_{i=0}^3[\zeta(z_{0i})+\zeta(z_{1i})+\zeta(e_i)]
             -\zeta(u)-\zeta(\delta)-\zeta(\beta-1)+\delta\ln r-J(m^0).
 \end{aligned}
$$

**Continuous coverage.** The four parameter-only terms before $-J(m^0)$ decrease in sum, so use their value at the left endpoint. For $\delta=r$ two terms cancel. The rest is convex in $\beta$ by affinity of $J(m^0)$ and convexity of $\zeta(a)+\zeta(b)-\zeta(a+b)$, the perspective of negative binary entropy. Thus both endpoints suffice.

For $N=16$ express each probability vector as a convex combination of vectors on the mesh $1/N$, rounding each coordinate up or down and preserving the sum. This follows from integrality of the vertices of a unit cube cut by a hyperplane of integer coordinate sum. Take the product of the two combinations. All terms are convex or affine in the probabilities except the two negative $\zeta$ terms. For $\zeta$ the first-interval chord error is at most $1/(e_{\rm nat} N)<0.37/N$, and on interval $j\ge1$ it is at most $1/(8Nj)$ by the second derivative. Add at each grid point
$$
 \sum_i[p\,a(x_i)+\delta\,a(y_i)],\qquad
 a(j/N)=\begin{cases}0.37/N&j=0,1,\\1/(8N(j-1))&j\ge2.\end{cases}
$$
Each neighboring grid value now covers the full error on its interval.

The [verifier](../experiments/handbook_20261223/scalar_pivot_and_two_probability_triangles.py) checks $23409$ grid pairs per row and endpoint. It reduces logarithm arguments to $2^a t$ with $1\le t\le2$, then sums fifteen odd terms of the series for twice the inverse hyperbolic tangent at $(t-1)/(t+1)$. At scale $10^{12}$ it rounds each term down with tail below one. The bound $|a|\le50$ leaves absolute error below $10^{-9}$ per logarithm. Each of the three coordinate contributions uses at most twenty logarithms with coefficients of modulus at most four. Add $10^{-7}$ to each before rounding up. The resulting upper bounds for $\delta=0.19,r$ respectively are $(-0.0111,0.0224)$ for A, $(-0.0503,0.1788)$ for B and $(-0.0664,-0.1058)$ for C. This proves the lemma. $\square$
