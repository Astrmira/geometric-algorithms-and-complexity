# 1809　负号列自由变化时，四列高斯检验只需一个三元主项和三个有界区域

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [离散与连续判据](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#main) · [三正号消元](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [临界值与证明](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md#main) · [整数证书](../experiments/handbook_20261223/five_variable_gaussian_threshold.py) · [English proof](#english)

<a id="main"></a>

取 $3/2<\beta<2$，$l=\beta/3,\ r=1-l$，在 1808 式 (1) 用对应的权 $w_0=2r,\ w_i=l$（$i>0$）。四列和一个平移都是标量，联合高斯非退化。用微分熵及自然对数，置
$$
 X=(A,B,C,Z),\quad F=B+C+Z-A,\qquad
 J_\beta=h(F)+r h(X\mid F)+\beta h(U\mid X)
       -\sum_i[(1-w_i)h(X_i)+w_i h(X_i-U)] .
$$

## 1　归一化精度

记
$$
 d=r/l,\quad a=1-d,\quad e=2d-1,\quad
 K=\left(\frac{1+d}{a}\right)^a\left(\frac{1+d}{2d}\right)^{2d},
 \qquad g_j(p)=Kp^{e+j}(1-p)^a .
$$
其中 $1/2<d<1$，$g_1\le1$。取正精度 $a_i,b_i$ 分别配给原位、移后位，归一化 $\sum b_i=1$。令
$$
 p_i=\frac{b_i}{a_i+b_i},\quad q_i=1-p_i,\quad
 T=\sum b_i q_i,\quad P=p_1+p_2+p_3-p_0,\quad
 D=T\sum_i p_i/b_i+P^2 .
$$
则
$$
 \boxed{\displaystyle
 \sup \exp(2J_\beta/l)=
       \sup \frac{27g_0(p_0)(q_1q_2q_3)^d D\prod_i b_i}{T^{1+d}} .}  \tag{1}
$$

**证明。** 对每个带权负对数用 $-w\ln v=\sup_{t>0}(w\ln t-tv+w-w\ln w)$。在 $(F,A,B,C,U)$ 坐标中，令 $M$ 表示能量 $\sum_i(a_i X_i^2+b_i(X_i-U)^2)$，$M_1,M_4$ 分别限制首一、首四坐标为零。从原位和平移到此坐标的换元绝对行列式为一。沿下三角协方差因子逐列消元，固定对角元时能量最小值由相应的尾主元给出。每列对角的平方取其正项权除以此主元，顺次的正项权是 $1,r,r,r,\beta$。故两倍目标消元后为
$$
 C+\sum_i[(1-w_i)\ln a_i+w_i\ln b_i]
       -\ln\det M+l\ln\det M_1-(\beta-r)\ln\det M_4 ,
$$
其中 $C=3r\ln r+\beta\ln\beta-\sum_i[(1-w_i)\ln(1-w_i)+w_i\ln w_i]=l\ln(27K)$。同时缩放所有精度不改变此式。配方得 $\det M=T\prod_i(a_i+b_i)$，$M_4=(1)$，$M^{-1}$ 首对角元为 $\sum_i p_i/b_i+P^2/T$。所以 $\det M_1=D\prod_i(a_i+b_i)$，代入即得 (1)。每个固定精度下的最优协方差正定且唯一。$\square$

## 2　三正号的几何平均

写 $u=b_0,\ w=1-u,\ p=p_0$。以下正号指标在 $1,2,3$ 中取值。设
$$
 \alpha_i=b_i/w,\quad c=3(\alpha_1\alpha_2\alpha_3)^{1/3},\quad
 z=(q_1q_2q_3)^{1/3},\quad Q=\sum_{i>0}\alpha_i q_i,\quad
 B_1=z^{3d}\sum_{i>0}p_i\!\prod_{j>0,\ j\ne i}\alpha_j .
$$
于是 $0<c\le1,\ cz\le Q\le1,\ T=u(1-p)+wQ$。式 (1) 右边被取上确界的量恰为
$$
 g_0(p)\left[
     w^3 c^3 z^{3d}\frac{pT+uP^2}{T^{1+d}}
                  +27u w^2\frac{B_1}{T^d}\right].                  \tag{2}
$$
有 $|P|\le S=\max(p,3-3z-p)$。以下两条界同时成立，$f_*=l r^d$。
$$
 \begin{aligned}
 B_1&\le L z^{3d},\quad
 L=\min\left(\frac{3+c^3-4c^2z}{12},\frac{3(1-z)}4\right),\\
 B_1&\le Q^{2d}f_*\left[\frac14+\frac1{12}c^3(z/Q)^{3d}\right].
 \end{aligned}                                                       \tag{3}
$$

第一行对 $\sum_{j<k}\alpha_j\alpha_k$ 用三元 Schur 不等式 $4\sum_{j<k}\alpha_j\alpha_k\le1+9\prod\alpha_j$。减去的三项之和至少 $c^2z/3$，由几何平均。另用 $\alpha_j\alpha_k\le1/4$ 和 $\sum p_i\le3(1-z)$。第二行设 $v_i=\alpha_i(q_i/Q)^d$，凹性给 $\sum v_i\le1$。则
$$
 B_1=Q^{2d}\sum_i p_i q_i^d v_jv_k,\qquad \{i,j,k\}=\{1,2,3\}.
$$
用 $p_i q_i^d\le f_*$ 及 $4\sum v_jv_k\le1+9\prod v_i$。末式也可直接补大一个 $v_i$ 至总和一，因为 $4(v_j+v_k)\ge9v_jv_k$。这给 (3)。

## 3　大几何平均只比较两端

置 $W=u(1-p)+wcz$。将 (2) 中 $T$ 降至 $W$，$P^2$ 升至 $S^2$，$B_1$ 升至 $(3+c^3-4c^2z)z^{3d}/12$。对固定的 $u,p,z$，此上界在 $17/20\le c\le1$ 上最大值必在端点，且内部严格小于端点最大值。

事实上去掉正公因子后，它是
$$
 (A_1 c^3+A_2(3+c^3-4c^2 z))W^{-d}+A_3 c^3 W^{-1-d}
$$
其中 $A_1,A_2>0,\ A_3\ge0$ 均与 $c$ 无关。令 $R=wcz/W$，对 $c$ 求导并乘正数 $W^d/[c(2-dR)]$ 得
$$
 (A_1+A_2)c\frac{3-dR}{2-dR}-4A_2 z
 -\frac{3d A_2 R}{c^2(2-dR)}
 +\frac{A_3}{wz}\frac{R(3-(1+d)R)}{2-dR}.
$$
这严格递增。第三项用 $R/[c^2(2-dR)]=wz/[c(2u(1-p)+(2-d)wcz)]$。末项的分式等于 $R+R(1-R)/(2-dR)$，导数至少 $1-1/(2-d)>0$。故得所称结论。

在 $c=1$ 的端点，若用 $P^2=(3-3z-p)^2$，整理得三元函数
$$
 \boxed{\displaystyle
 G(u,p,z)=g_0(p)(1-u)^2 z^{3d}\frac{N}{W^{1+d}},\quad
 N=p(1-u)z+u(1-z)(9-5p-4up),\quad W=u(1-p)+(1-u)z .}             \tag{4}
$$
取三个正号的 $b_i=w/3,\ q_i=z$，在 (1) 中**恰为** $G$。上界的另一分支用 $P^2=p^2$。于是只要验证 $c\le17/20$、未截断的 $c=17/20$ 端点、$c=1$ 的另一分支这三个区域都严格小于一，就只剩 (4) 的符号。下一篇在临界参数附近完成这三件事并求出临界值。

---

<a id="english"></a>

# A geometric-mean reduction for the full four-position Gaussian

Let $3/2<\beta<2$, $l=\beta/3$, $r=1-l$, $w_0=2r$, $w_i=l$ for $i>0$. For a nondegenerate scalar Gaussian on $X=(A,B,C,Z)$ and $U$ put $F=B+C+Z-A$. Use differential entropy in nats and the functional
$$
 J_\beta=h(F)+r h(X\mid F)+\beta h(U\mid X)
       -\sum_i[(1-w_i)h(X_i)+w_i h(X_i-U)] .
$$
Define $d=r/l$, $a=1-d$, $e=2d-1$, $K=((1+d)/a)^a((1+d)/(2d))^{2d}$ and $g_j(p)=Kp^{e+j}(1-p)^a$. Then $1/2<d<1$ and $g_1\le1$.

**Dual variables.** Assign positive precisions $a_i,b_i$ to original and shifted readings, with $\sum b_i=1$. Set $p_i=b_i/(a_i+b_i)$, $q_i=1-p_i$, $T=\sum b_iq_i$, $P=p_1+p_2+p_3-p_0$, $D=T\sum p_i/b_i+P^2$. The supremum of $\exp(2J_\beta/l)$ is given by (1).

Indeed apply $-w\ln v=\sup_{t>0}(w\ln t-tv+w-w\ln w)$ to each negative logarithm. In coordinates $(F,A,B,C,U)$ let $M$ represent $\sum_i(a_i X_i^2+b_i(X_i-U)^2)$ and $M_j$ restrict the first $j$ coordinates to zero. The change of coordinates has absolute determinant one. In a lower triangular covariance factor each column minimizes energy at fixed diagonal by a trailing Schur complement. Choose its squared diagonal equal to the weight divided by the pivot, using weights $1,r,r,r,\beta$. The resulting doubled objective is
$$
 l\ln(27K)+\sum_i[(1-w_i)\ln a_i+w_i\ln b_i]
       -\ln\det M+l\ln\det M_1-(\beta-r)\ln\det M_4 .
$$
Common scaling cancels. Completing squares gives $\det M=T\prod_i(a_i+b_i)$, $M_4=(1)$ and $(M^{-1})_{11}=\sum_i p_i/b_i+P^2/T$. This gives (1) since $\det M_1=D\prod_i(a_i+b_i)$. Each fixed precision vector gives a unique positive definite optimizing covariance in this calculation.

**Geometric means.** Write $u=b_0$, $w=1-u$, $p=p_0$. For the three positive indices set $\alpha_i=b_i/w$, $c=3(\prod\alpha_i)^{1/3}$, $z=(\prod q_i)^{1/3}$, $Q=\sum\alpha_iq_i$ and $B_1=z^{3d}\sum p_i\alpha_j\alpha_k$ with $j,k$ complementary to $i$. Then $0<c\le1$, $cz\le Q\le1$, $T=u(1-p)+wQ$, and the dual expression is (2). We have $|P|\le S=\max(p,3-3z-p)$.

For the first bound in (3) apply Schur's inequality $4\sum_{j<k}\alpha_j\alpha_k\le1+9\prod\alpha_j$ and subtract $\sum q_i\alpha_j\alpha_k\ge c^2z/3$. Also $\alpha_j\alpha_k\le1/4$ and $\sum p_i\le3(1-z)$. For the second put $v_i=\alpha_i(q_i/Q)^d$ so $\sum v_i\le1$ by concavity. Then $B_1=Q^{2d}\sum_i p_i q_i^d v_jv_k$ with $p_iq_i^d\le l r^d$. Schur's bound still holds with sum at most one, by increasing one variable to make the sum one and using $4(v_j+v_k)\ge9v_jv_k$.

**Endpoint comparison.** In (2) decrease $T$ to $W=u(1-p)+wcz$, increase $P^2$ to $S^2$ and increase $B_1$ to $(3+c^3-4c^2z)z^{3d}/12$. At fixed $u,p,z$ the resulting function has the form
$$
 (A_1 c^3+A_2(3+c^3-4c^2 z))W^{-d}+A_3 c^3 W^{-1-d}
$$
with $A_1,A_2>0$, $A_3\ge0$. Write $R=wcz/W$. Its derivative multiplied by $W^d/[c(2-dR)]$ is
$$
 (A_1+A_2)c\frac{3-dR}{2-dR}-4A_2 z
 -\frac{3d A_2 R}{c^2(2-dR)}
 +\frac{A_3}{wz}\frac{R(3-(1+d)R)}{2-dR}.
$$
This is strictly increasing. For the third term use $R/[c^2(2-dR)]=wz/[c(2u(1-p)+(2-d)wcz)]$. In the last term the fraction is $R+R(1-R)/(2-dR)$ with derivative at least $1-1/(2-d)>0$. On $17/20\le c\le1$ any interior value is thus strictly below the larger endpoint.

At $c=1$ the choice $P^2=(3-3z-p)^2$ gives (4). The dual expression actually realizes this value for equal positive precisions $b_i=w/3$ and $q_i=z$. The other branch uses $P^2=p^2$. It remains to check the small-$c$ region, the untruncated endpoint $c=17/20$, this second branch at one, and the symmetric function (4). [1810](1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md#english) performs these checks near the threshold.
