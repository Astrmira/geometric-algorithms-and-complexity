# 1324　一条射影线上的交比高度与齐次比例差

2026-12-24 UTC · 手册第 2 问 · [固定齐次比例的线性系统](1319_infinitesimal_projective_agreement_and_the_linear_space_of_lifts.md#lift) · [回路与比例](1320_bounded_lifts_and_short_cycle_products_for_early_interpolation.md#cycles) · [English proof](#english)

<a id="main"></a>

## 1　控制平均比例差的局部不等式

设 $n\ge4$，不同标号间有对称实数 $D_{ij}\ge0$，对互异的 $i,j,k$ 满足
$$
                  D_{ij}\ge\min(D_{ik},D_{jk})-c,\qquad c\ge0 .
$$
所有期望均为互异标号的有序均匀抽取。记
$$
    M=\mathbb E D_{ij},\qquad
    A=\mathbb E|D_{ij}+D_{kl}-D_{ik}-D_{jl}|.
$$

**引理 1。** 对每个 $1\le q\le n$，
$$
              \mathbb E |D_{ij}-D_{ik}|
                  \le C\big(M/q+q(A+c)\big) .                      \tag{1}
$$
$C$ 为绝对常数。$M/q$ 这一项容许有一个点在全部其余点之外。若除这一个点以外的所有点互距为 $e^{-D}$，该点到其余点距离为一，取距离的负对数，则 $A=c=0$，左边仍有 $2D/n$ 的量级。

<a id="proof"></a>

## 2　把四点差换成三个数的次序统计量

取
$$
     u_i=\frac{\sum_{j\ne i}D_{ij}-nM/2}{n-2},
             \qquad E_{ij}=D_{ij}-u_i-u_j .
$$
则 $\sum_i u_i=nM/2$，每行的 $E$ 和为零，$u_i\ge-M$。四点差不受减去 $u_i+u_j$ 的影响。固定 $i,j$，对余下两项取条件期望。$E_{kl}$ 的平均为 $2E_{ij}/((n-2)(n-3))$，$E_{ik},E_{jl}$ 的平均各为 $-E_{ij}/(n-2)$。故原四点差的有符号条件期望为 $(n-1)E_{ij}/(n-3)$，从而 $\mathbb E|E_{ij}|\le A$。

将 $u$ 排成非降次序。对三个抽取位置 $i<j<k$，由三点条件对 $D_{ij}$ 使用下界，
$$
           u_k-u_j\le c+|E_{ij}|+|E_{ik}|+|E_{jk}|.
$$
随机三项中最大项与第二大项之差的期望至多 $c+3A$。对二项差的和，先处理 $j<k,\ j\le\lceil n/q\rceil$。因为 $u_i+M\ge0$ 且总和为 $3nM/2$，这部分除以 $\binom n2$ 至多 $O(M/q)$。对其他 $j<k$，在三项的和中 $u_k-u_j$ 至少出现 $n/q$ 次。比较两个组合数，余下二项差的期望至多 $O(q(c+3A))$。再用三角不等式加入两个 $E$ 项即得 (1)。$\square$

<a id="places"></a>

## 3　数域上的距离

以下 $K$ 是任意数域。绝对值取通常实、复绝对值及 $|p|_\nu=p^{-1}$ 的延拓，以 $w_\nu=[K_\nu:\mathbb Q_\nu]/[K:\mathbb Q]$ 加权，分母中的局部域按 $\nu$ 下方的位置理解。乘积公式为 $\sum w_\nu\log|z|_\nu=0$，$z\in K^\times$。对射影向量用无穷处欧氏范数、有限处最大范数，令
$$
     h(P)=\sum_\nu w_\nu\log\|p\|_\nu,\qquad
     h_0(z)=\sum_\nu w_\nu\log\max(1,|z|_\nu).
$$
前者与全用最大范数的高度相差至多维数对数的一半。二者均非负。约定 $h_0(0)=0$。对非零数 $\sum_\nu w_\nu|\log|z|_\nu|=2h_0(z)$。基本规范见 [Notes on Heights 第 4 节](https://www.math.columbia.edu/~dejong/courses/heights.pdf#page=3)。

设 $P_i=[p_i]$ 为某一射影线上 $n$ 个互异的 $K$ 点，可在任意固定维数的射影空间内。令
$$
   D_{ij,\nu}=-\log\frac{\|p_i\wedge p_j\|_\nu}
                               {\|p_i\|_\nu\,\|p_j\|_\nu}.
$$
此数非负。无穷处所用距离是秩一正交投影之差的算子范数，在两向量张成的二维平面算特征值即可，所以满足三角不等式。有限处将中间点 $p_k$ 归一到最大范数一，选其单位分量作主元。另两点同样归一后减去 $p_k$ 的相应倍数，余量的最大范数分别不超过与 $p_k$ 的楔积范数。展开楔积并用超度量不等式即可。因此可取 $c_\nu=\log 2$ 于无穷处、零于有限处。

每一对的 $D$ 加权和为 $h(P_i)+h(P_j)-h([p_i\wedge p_j])$。四点差恰为某个有序交比的绝对值之对数，差一个整体符号，因为各楔积都是同一非零向量的倍数。令
$$
              H=\frac1n\sum_i h(P_i),\qquad
              Z=\mathbb E h_0([i,j;k,l]),
$$
其中交比为任一固定惯例的有序交比。则 $\sum w_\nu M_\nu\le2H$，$\sum w_\nu A_\nu=2Z$。

<a id="factors"></a>

## 4　逐行选择两项参数及齐次因子

**定理 2。** 能选本行三基点 $a,b,c$、一个列秩二的矩阵 $B$ 及标量表示
$$
             p_v=\lambda_v B t_v,\qquad
             t_a=(1,0)^\top,\quad t_v=(z_v,1)^\top\quad(v\ne a),
                  \qquad z_b=0,\quad z_c=1 ,
$$
使得
$$
 \begin{aligned}
 \frac1n\sum_{v\ne a} h_0(z_v)&+
 \frac1n\sum_v\sum_\nu w_\nu
  \left|\log|\lambda_v|_\nu-\log\|p_v\|_\nu+\log\|p_c\|_\nu\right|\\
             &\le C'\big(H/q+q(1+Z)\big).                          \tag{2}
 \end{aligned}
$$
选择允许依赖 $q$。常数与数域次数无关。

**证明。** 写 $p_v=A_v p_a+B_v p_b$，取 $B$ 的列为 $A_c p_a,B_c p_b$。若 $v\ne a$，令 $\lambda_v=B_v/B_c$，$z_v=(A_v/A_c)/\lambda_v$；若 $v=a$ 则令 $\lambda_a=1/A_c$。前三个位置之外，$z_v$ 恰为有序交比。$v\ne a$ 时
$$
 \log|\lambda_v|_\nu-\log\|p_v\|_\nu+\log\|p_c\|_\nu
                         = D_{ac,\nu}-D_{av,\nu}.
$$
$v=a$ 时右端改为 $D_{bc,\nu}-D_{ba,\nu}$。$v=c$ 时为零。均匀随机选三基点，对 $v$ 取均值后，非零差的期望按 (1) 控制，第一项期望不超过 $Z$。按位置求和得 (2) 的期望界，固定一次选择即可。$\square$

式 (2) 控制的是相对于点、行两侧实势函数的偏差。各处势函数未必来自共同的域中元素，所以下一步需沿图中的回路消去它们。

<a id="english"></a>

## English proof

For symmetric $D_{ij}\ge0$ satisfying $D_{ij}\ge\min(D_{ik},D_{jk})-c$, let $M$ be the mean pair value and $A$ the mean absolute four-term difference of Section 1. All samples have distinct labels. For $1\le q\le n$ inequality (1) holds with an absolute constant.

With $u_i,E_{ij}$ as in Section 2, the residual row sums are zero, $u_i\ge-M$ and $\sum u_i=nM/2$. Conditional on $i,j$, the mean signed four-term difference is $(n-1)E_{ij}/(n-3)$ by the zero row sums. Thus the mean absolute residual is at most $A$. In increasing order of the $u_i$, for $i<j<k$ the gap $u_k-u_j$ is at most $c$ plus the three absolute residuals. Its mean over triples is at most $c+3A$. For pairs $j<k$ with $j\le\lceil n/q\rceil$, bound their contribution to the mean gap by $O(M/q)$ using the nonnegative values $u_i+M$ of total $3nM/2$. Each other gap is counted at least $n/q$ times in the triple sum. This proves (1) on adding the residuals back.

Use the product formula with the normalized local weights of Section 3, Euclidean norms at infinity and maximum norms elsewhere. For collinear projective points over a number field take $D_{ij,\nu}$ to be minus the log of the normalized wedge norm. This distance before taking negative logs is the operator norm distance of rank-one projections at infinity. At a finite place normalize the vectors to maximum norm one and clear a unit coordinate of the intermediate vector in the other two. The remainders have norms bounded by the corresponding wedge norms, giving the ultrametric inequality. Thus $c_\nu=\log2$ at infinity and zero elsewhere. The weighted mean pair value is at most twice the mean projective height, since the height of the wedge is nonnegative. The weighted mean absolute four-term difference equals twice the mean scalar cross-ratio height by the product formula and collinearity.

Take a random ordered triple $a,b,c$ and write $p_v=A_v p_a+B_v p_b$. Use columns $A_c p_a,B_c p_b$ for the matrix in (2). Set $\lambda_a=1/A_c$ and $\lambda_v=B_v/B_c$, $z_v=A_v/(A_c\lambda_v)$ otherwise. Apart from the anchors the $z_v$ are ordered cross-ratios. In the absolute value in (2) one gets $D_{ac,\nu}-D_{av,\nu}$ for $v\ne a$ and $D_{bc,\nu}-D_{ba,\nu}$ for $v=a$. The triple estimate, averaged and summed over places, proves (2) for some choice of anchors. All constants are independent of the field degree. $\square$
