# 1679　加权保留子图上的射影运动与显式三次检验

2026-12-26 UTC · 手册第 2 问 · [临界权重](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) · [运动矩阵](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [方基](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) · [English proof](#english)

<a id="main"></a>

这里直接把有限表上的一阶运动正交投影到矩阵运动的补空间。只需固定的一张实画法。要得到明确的密度指数，允许双线性估计的指数略高于 $3/2$，在三次检验里保留这项误差。权重、平衡及变分的出发点见 [Tidor 公布的结构证明稿](https://hexagonmath.org/2612.06239v1) 第 1、2 节，本文独立推导所需的定量形式。

## 1　一个可带固定幂亏损的权重

沿 $t\to\infty$，置
$$
       \eta=2^{-300},\qquad p=3/2+\eta,\qquad
       \kappa=2^{-308},\qquad d=p-1 .
$$
简单二分图两侧各至多 $t^3$ 个顶点，最大度至多 $t^{1.04}$，有至少 $t^{4-\kappa}$ 条边。任意大小 $a,b$ 的两侧子集间至多有 $C((ab)^{2/3}+a+b)$ 条边，$C$ 固定。

**引理 1。** 有一个边概率 $\lambda$，每边质量至多 $t^{-3.94}$，两侧边缘 $\mu,\nu$ 的单点质量至多 $t^{-2.90}$，并对 $0\le f,g\le1$ 一致满足
$$
           \mathbb E_\lambda fg\le
                  \|f\|_{p,\mu}\|g\|_{p,\nu}+o(1).                  \tag{1}
$$

在非负权 $a_i,b_j\le t^{1/40}$、$\sum a_i^p,\sum b_j^p\le t^3$ 下最大化 $Z=t^{-4}\sum_{ij\in E}a_i b_j$。常数权给出 $Z\ge t^{-\kappa}$。以 $a_i b_j/(t^4 Z)$ 为边质量即得两个原子界。

将两侧权分为 $[0,1]$ 及其上二进档。上端为 $u,v$ 的两档人数分别至多 $2^p t^3/u^p,2^p t^3/v^p$。若有一端超过 $t^{1/80}$，该对档给 $Z$ 的贡献至多
$$
        O((uv)^{1-2p/3}+t^{-1+1/20})
                =O(t^{-\eta/120}+t^{-19/20}).
$$
乘 $O(\log^2 t)$ 仍是 $o(Z)$，因为 $\kappa<\eta/120$。对两侧只用不超过 $t^{1/80}$ 的权。乘上测试 $f,g$，各除以自身在参考测度 $a_i^p/t^3,b_j^p/t^3$ 下的 $p$ 范数与 $t^{-1/80}$ 的较大者，仍可行。由极大性得用参考测度的 (1)。常数测试迫使两参考测度质量趋一。取一侧测试 $1+s\mathbf1_A$，另一侧恒一，允许先除以 $1+s$。用 $(1+s)^p=1+ps+O(s^2)$，先令 $t\to\infty$ 再令 $s\downarrow0$，得到实际边缘和参考测度在任意集合上的差上界趋零。取补集和交换两侧即证引理。$\square$

## 2　定量运动引理

每个点和行各给实单位三列 $u,v$，写 $X=uu^\top,Y=vv^\top$。假定 $\mathbb E_\mu X=I/3$，边上 $|v^\top u|=o(1)$ 一致成立。范数用欧氏或 Frobenius 范数。对实矩阵 $D$，射影运动指
$$
             ((I-X)Du,\ -(I-Y)D^\top v).
$$
此式在任何画法上都有定义。

**定理 2。** 可以保留两侧顶点，删去的边缘质量之和至多 $2^{20}\eta$，每个保留顶点的边缘质量至少 $t^{-6}$。在保留顶点上，若切向量 $a\perp u,b\perp v$ 在原边缘的平方和内积下正交于所有射影运动，则
$$
        (\mathbb E |a|^2+\mathbb E |b|^2)^{1/2}
           \le C_1\max_{\text{两端保留的边}}|v^\top a+b^\top u|.     \tag{2}
$$
$C_1$ 为绝对常数，$t$ 充分大。在均值计算中将向量在删去处补零。

先记录 (1) 的两个后果。在任意弱极限中，可在每一端附加有限维紧的或分布紧的记录。对两端有界连续函数的 (1) 没有误差，继而由截断及逼近对可测非负函数成立。取均值为零的实函数 $f,g$，对 $|1+sf|,|1+sg|$ 用此式，左边至少为 $1+s^2\mathbb E fg$。在零处作二阶比较，得
$$
      \mathcal Q(f,g)=\tfrac d2(\mathbb E f^2+\mathbb E g^2)
                              -\mathbb E fg\ge0.                  \tag{3}
$$
先作有界情形再截断。分别缩放两端给均值零空间的条件期望算子范数至多 $d$。

若 $M\ge1+\mathbb E f^4+\mathbb E g^4$，$0\le\mathcal Q\le1$，则
$$
          |\mathbb E f^3+\mathbb E g^3|\le2^{15}\sqrt{M\mathcal Q}. \tag{4}
$$
事实上 $|1+x|^p$ 在零的三次多项式加 $128x^4$ 是全局上界。$|x|\le1/2$ 用四阶导数，其余逐项取模。积分再用 $z^{1/p}\le1+(z-1)/p$。当 $0<s\le M^{-1/4}$，两范数上界相乘的四次及以上余项至多 $2^{16}Ms^4$，因为每个上界离一至多 $130\sqrt M s^2$。三次项系数的绝对值 $d(2-p)/6>1/32$。用正负两个符号得三次和至多 $32(\mathcal Q/s+2^{16}Ms)$。取 $s=2^{-8}\sqrt{\mathcal Q/M}$，为零时取极限，即得 (4)。

## 3　选择顶点

置 $P=X-I/3,\ Q=I/3-Y$。任一极限上有 $\mathbb E\langle P,Q\rangle=1/3$，且两平方范数均为 $2/3$。由 (3) 作用于中心化分量，$\|\mathbb E Q\|^2\le 4\eta$。取条件期望时以**标号**为条件。于是
$$
  \mathbb E\|\mathbb E[Q\mid i]-P/2\|^2+
  \mathbb E\|\mathbb E[P\mid j]-Q/2\|^2 \le 8\eta+o(1).            \tag{5}
$$
确实第一项上极限至多 $4\eta+(2/3)d^2-1/6$，第二项至多 $(2/3)d^2-1/6$。有限表的条件均值可作为附加记录，它在极限中仍为给定本侧全部记录的条件均值，故上述推算适用。

先删质量低于 $t^{-6}$ 或 (5) 对应误差范数超过 $1/100$ 的顶点，质量合计至多 $2^{17}\eta$。再反复删去已失去至少 $1/100$ 条件质量的单个顶点，或违反
$$
       \lambda(A,B)\le\theta(\mu(A)+\nu(B)),\qquad
       \mu(A)+\nu(B)\le\rho,\qquad
                   \theta=2^{-11},\quad \rho=2^{-40}               \tag{6}
$$
的一对保留子集。删去质量之和为 $z\le2\rho$ 时，先后计入的删区内部边互不重复，故
$$
        \theta(z-2^{17}\eta)\le (z/2)^{2/p}+o(1)
                                      \le\theta z/2+o(1).
$$
每次增加至多 $\rho$，所以越不过 $\rho$，最终 $z\le2^{20}\eta$。在每一保留点，切向量 $a$ 对保留邻居的 $|v^\top a|^2$ 按原条件律积分至少 $0.48|a|^2$，因为 $(I-X)/2$ 在该方向给 $1/2$。行侧相同。

## 4　有限表上的正交性与三次矛盾

若 (2) 不成立，可取总平方范数为一且保留边上最大残差趋零的序列。写 $Q_*(R)=\mu(|a|\ge R)+\nu(|b|\ge R)$。对于非零 $a$，保留邻居中检出 $|v^\top a|\ge0.55|a|$ 的条件质量至少 $1/5$，因为 $(0.48-0.55^2)/(1-0.55^2)>1/5$。取 $R\ge R_0=2^{21}$，检出者有 $|b|\ge R/2$，反向同理。由 $Q_*(R/2)\le4/R^2\le\rho$ 和 (6)，
$$
                  Q_*(R)\le10\theta Q_*(R/2).
$$
积分 $4R^3\,dR$，在 $R_0$ 以下用 $Q_*(R)\le1/R^2$，得两侧四次矩之和至多 $2R_0^2/(1-160\theta)<2^{45}$。故二次矩在取弱极限时保留，极限四次矩也有此界。

在极限中令 $F=a u^\top,\ G=-v b^\top$。有限表上的正交性给出 $\mathbb E F=-\mathbb E G=M_0$。令 $l_1=v^\top a,\ l_2=b^\top u$。由 (5) 和柯西不等式，
$$
 \left|\mathbb E(l_1^2+l_2^2)-\tfrac12\right|\le2^{25}\sqrt\eta .
$$
两端皆保留时 $l_1+l_2=0$，其余边的质量至多 $2^{20}\eta$，用四次矩得 $\mathbb E(l_1+l_2)^2\le2^{35}\sqrt\eta$。因此
$$
       L_0=\mathbb E\langle F,G\rangle=-\mathbb E l_1l_2
                                           \ge 1/4-2^{36}\sqrt\eta .
$$
令 $F_0,G_0,Q_0$ 表示减各自均值。对各分量的 (3) 求和，
$$
  0\le\tfrac d2(1-2\|M_0\|^2)-L_0-\|M_0\|^2
                         \le2^{37}\sqrt\eta-(d+1)\|M_0\|^2.
$$
故 $\|M_0\|\le2^{19}\eta^{1/4}$。各对 $(F_0,G_0)$ 分量的亏损之和至多 $2^{37}\sqrt\eta$，$(P,Q_0)$ 至多 $\eta$。

任取一对投影分量及两对运动分量，后两对可相同。对三对加任意符号后求和。由 $\mathcal Q$ 半正定，和的亏损至多 $2^{41}\sqrt\eta$，四次矩参数可取 $2^{56}$，用 $|x+y+z|^4\le27\sum|x|^4$。由 (4)，两侧三次矩之和的模至多 $2^{64}\eta^{1/4}$。乘三个符号之积，在八种选择上平均再除以六，得到混合三次矩同一上界。撤销中心化用二次矩及上述均值界，仍至多 $2^{65}\eta^{1/4}$。

取三对分量的指标依次为 $(i,j),(i,k),(j,k)$，对 $i,j,k=1,2,3$ 求和。所得量为
$$
      \mathbb E\operatorname{tr}(F^\top P F)
        +\mathbb E\operatorname{tr}(G^\top Q G)
        =-\tfrac13\mathbb E\|F\|^2-\tfrac23\mathbb E\|G\|^2 .
$$
这里 $XF=0,\ YG=G$。右边的模至少 $1/3$，而左边的模至多 $27\cdot2^{65-75}<1/3$，矛盾。$\square$

这个收缩只用两端运动矩阵的总平方范数。无需先证明两端分别有一半，也无需对所有有限表给出射影运动算子的常数最小奇异值。

<a id="english"></a>
# A weighted core and a numerical cubic test for projective motions

We use the weights and variations of [the structural manuscript posted by Tidor](https://hexagonmath.org/2612.06239v1), §§1–2, and the velocity matrices of [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). We project off matrix motions on the finite retained sets. This permits a fixed explicit loss in the exponent of the incidence count.

## 1. The edge law

Let $t\to\infty$, $\eta=2^{-300}$, $p=3/2+\eta$, $d=p-1$ and $\kappa=2^{-308}$. A simple bipartite graph has at most $t^3$ vertices per side, maximum degree at most $t^{1.04}$ and at least $t^{4-\kappa}$ edges. Rectangles of sizes $a,b$ contain at most $C((ab)^{2/3}+a+b)$ edges for fixed $C$.

**Lemma 1.** There is an edge law $\lambda$ of maximum mass $t^{-3.94}$ with marginals $\mu,\nu$ of maximum mass $t^{-2.90}$ such that uniformly for $0\le f,g\le1$,
$$
                   \mathbb E_\lambda fg\le\|f\|_{p,\mu}\|g\|_{p,\nu}+o(1).       \tag{1}
$$

Maximize $Z=t^{-4}\sum_{ij\in E}a_i b_j$ for nonnegative weights at most $t^{1/40}$ and with sums of $p$-th powers at most $t^3$ on each side. Constant weights give $Z\ge t^{-\kappa}$. Take edge masses $a_i b_j/(t^4 Z)$, giving both atom bounds. Partition the weights into $[0,1]$ and higher dyadic levels. For upper endpoints $u,v$ the level sizes are at most $2^p t^3/u^p,2^p t^3/v^p$. When one endpoint exceeds $t^{1/80}$ the contribution to $Z$ is
$$
         O((uv)^{1-2p/3}+t^{-1+1/20})=O(t^{-\eta/120}+t^{-19/20}).
$$
Even summed over $O(\log^2 t)$ pairs this is $o(Z)$ because $\kappa<\eta/120$. Discard weights above $t^{1/80}$ before multiplying by $f,g$ and dividing each by the larger of $t^{-1/80}$ and its test's $p$-norm under the reference measures $a_i^p/t^3,b_j^p/t^3$. The new weights are feasible. Maximality gives (1) with these reference measures. Constant tests force both masses to tend to one. Taking one test constant and the other $1+s\mathbf1_A$ after division by $1+s$, expansion to first order gives an upper bound $O(s)+o(1)/s$ for the excess of the actual marginal on $A$ over the reference measure. Use complements, interchange sides and then let $s\downarrow0$. $\square$

## 2. The motion estimate

Give each point and line a real unit column $u,v$, respectively. Write $X=uu^\top,Y=vv^\top$. Assume $\mathbb E_\mu X=I/3$ and $|v^\top u|=o(1)$ uniformly on edges. Use Euclidean and Frobenius norms. The matrix motions are
$$
                      ((I-X)Du,-(I-Y)D^\top v)
$$
for arbitrary real matrices $D$.

**Theorem 2.** Retain vertices of marginal masses at least $t^{-6}$, deleting combined marginal mass at most $2^{20}\eta$. One can do this so that tangent vectors $a\perp u,b\perp v$ on the retained vertices orthogonal to all matrix motions in the original marginal inner products satisfy
$$
        (\mathbb E |a|^2+\mathbb E |b|^2)^{1/2}
           \le C_1\max_{\text{retained edges}}|v^\top a+b^\top u|.      \tag{2}
$$
Here $C_1$ is absolute for large $t$. Extend the vectors by zero on deleted vertices.

In any weak limit with tight finite-dimensional data attached to each endpoint, (1) holds without error, first for bounded continuous tests and then by approximation for nonnegative measurable tests. For centered real $f,g$ apply it to $|1+sf|,|1+sg|$. The left side is at least $1+s^2\mathbb E fg$. Second-order comparison, first for bounded functions and then by truncation, gives
$$
       \mathcal Q(f,g)=\tfrac d2(\mathbb E f^2+\mathbb E g^2)-\mathbb E fg\ge0 .   \tag{3}
$$
Scaling the two sides separately gives conditional expectation norm at most $d$ on centered functions.

For $M\ge1+\mathbb E f^4+\mathbb E g^4$ and $\mathcal Q\le1$ we have
$$
             |\mathbb E f^3+\mathbb E g^3|\le2^{15}\sqrt{M\mathcal Q}.           \tag{4}
$$
Indeed the cubic Taylor polynomial of $|1+x|^p$ at zero plus $128x^4$ is a global majorant, by the fourth derivative on $|x|\le1/2$ and termwise bounds elsewhere. Integrate and use $z^{1/p}\le1+(z-1)/p$. For $0<s\le M^{-1/4}$ each norm majorant differs from one by at most $130\sqrt M s^2$. The order four and higher terms in their product are at most $2^{16}Ms^4$ in modulus. The cubic coefficient has magnitude $d(2-p)/6>1/32$. Both choices of sign give a bound $32(\mathcal Q/s+2^{16}Ms)$ for the absolute sum of third moments. Take $s=2^{-8}\sqrt{\mathcal Q/M}$, using a limit at zero.

## 3. Pruning

Put $P=X-I/3,\ Q=I/3-Y$. In every limit $\mathbb E\langle P,Q\rangle=1/3$ and both squared norms are $2/3$. Apply (3) to centered entries to get $\|\mathbb E Q\|^2\le4\eta$. Hence
$$
  \mathbb E\|\mathbb E[Q\mid i]-P/2\|^2+
  \mathbb E\|\mathbb E[P\mid j]-Q/2\|^2\le8\eta+o(1).                \tag{5}
$$
The first upper limit is at most $4\eta+(2/3)d^2-1/6$, the second at most $(2/3)d^2-1/6$. Condition on the labels in the finite graphs. Their conditional means can be included as side records and remain conditional means given those records in the limit.

First delete masses below $t^{-6}$ and vertices with conditional error norm above $1/100$, at total mass at most $2^{17}\eta$. Repeatedly delete single vertices losing at least $1/100$ conditional mass and pairs of remaining sets violating
$$
       \lambda(A,B)\le\theta(\mu(A)+\nu(B)),\qquad
       \mu(A)+\nu(B)\le\rho,\qquad \theta=2^{-11},\quad\rho=2^{-40}.      \tag{6}
$$
For deleted mass $z\le2\rho$ each charged internal edge is distinct, so
$$
     \theta(z-2^{17}\eta)\le(z/2)^{2/p}+o(1)\le\theta z/2+o(1).
$$
Each step adds at most $\rho$, so the process cannot pass $\rho$, and finally $z\le2^{20}\eta$. At each retained point the integral of $|v^\top a|^2$ over retained neighbors under the original conditional law is at least $0.48|a|^2$, since $(I-X)/2$ gives $1/2$ in that direction. The reverse estimate also holds.

## 4. Orthogonality before taking a limit

If (2) fails take vectors with total squared norm one and maximum residual on retained edges tending to zero. Write $Q_*(R)=\mu(|a|\ge R)+\nu(|b|\ge R)$. For $a\ne0$ the retained neighbors with $|v^\top a|\ge0.55|a|$ have conditional mass at least $1/5$ by $(0.48-0.55^2)/(1-0.55^2)>1/5$. For $|a|\ge R\ge R_0=2^{21}$ these have $|b|\ge R/2$, and conversely with the sides exchanged. By $Q_*(R/2)\le4/R^2\le\rho$ and (6),
$$
                  Q_*(R)\le10\theta Q_*(R/2).
$$
Integrate against $4R^3\,dR$, using $Q_*(R)\le1/R^2$ below $R_0$. The sum of fourth moments is at most $2R_0^2/(1-160\theta)<2^{45}$. Second moments thus persist in the limit and the fourth moment bound passes to it.

In the limit put $F=a u^\top,\ G=-v b^\top$. Finite orthogonality gives $\mathbb E F=-\mathbb E G=M_0$. Set $l_1=v^\top a,\ l_2=b^\top u$. By (5) and Cauchy–Schwarz, $|\mathbb E(l_1^2+l_2^2)-1/2|\le2^{25}\sqrt\eta$. On retained edges $l_1+l_2=0$ in the limit. All other edges have combined mass at most $2^{20}\eta$, so $\mathbb E(l_1+l_2)^2\le2^{35}\sqrt\eta$ by the fourth moments. Therefore
$$
      L_0=\mathbb E\langle F,G\rangle=-\mathbb E l_1l_2\ge1/4-2^{36}\sqrt\eta .
$$
Use a subscript zero for centering. Summing (3) over entries gives
$$
  0\le\tfrac d2(1-2\|M_0\|^2)-L_0-\|M_0\|^2
                           \le2^{37}\sqrt\eta-(d+1)\|M_0\|^2.
$$
Thus $\|M_0\|\le2^{19}\eta^{1/4}$. The sums of deficits on paired entries of $(F_0,G_0)$ and $(P,Q_0)$ are at most $2^{37}\sqrt\eta$ and $\eta$, respectively.

Take one paired projector entry and two paired velocity entries, possibly equal, and sum with any signs. Positivity of $\mathcal Q$ bounds the deficit by $2^{41}\sqrt\eta$. In (4) take $M=2^{56}$ by $|x+y+z|^4\le27\sum|x|^4$. The sum of third moments has modulus at most $2^{64}\eta^{1/4}$. Multiply by the product of the three signs, average over the eight choices and divide by six to get the same bound for the mixed moments. Undo centering using the second moments and the mean bounds to obtain $2^{65}\eta^{1/4}$.

Use indices $(i,j),(i,k),(j,k)$ for the three pairs and sum over $i,j,k=1,2,3$. The result is
$$
      \mathbb E\operatorname{tr}(F^\top P F)
        +\mathbb E\operatorname{tr}(G^\top Q G)
        =-\tfrac13\mathbb E\|F\|^2-\tfrac23\mathbb E\|G\|^2 ,
$$
since $XF=0$ and $YG=G$. Its modulus is at least $1/3$ and at most $27\cdot2^{65-75}<1/3$. This contradiction proves (2). $\square$
