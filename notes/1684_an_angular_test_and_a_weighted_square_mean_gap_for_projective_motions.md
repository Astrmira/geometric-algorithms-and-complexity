# 1684　双球面检验与射影运动的加权均方下界

2026-12-26 UTC · 手册第 2 问 · [原运动估计](1679_a_weighted_core_and_a_numerical_cubic_test_for_projective_motions.md#main) · [有理核验](../experiments/handbook_20261223/angular_motion_gap.py) · [English proof](#english)

<a id="main"></a>

取
$$
 \eta=2\cdot10^{-9},\quad p=3/2+\eta,\quad d=p-1,\quad
                      \kappa=1.5\cdot10^{-10}.
$$
简单二分图两侧各至多 $t^3$ 个顶点，有至少 $t^{4-\kappa}$ 条边，最大度至多 $t^{1.02}$。两侧任意 $x,y$ 个顶点之间的边数至多 $C((xy)^{2/3}+x+y)$，$C$ 固定，$t\to\infty$。

**定理。** 可以只按图取边概率 $\lambda$，边质量至多 $t^{-3.74}$，两侧边缘 $\mu,\nu$ 的单点质量至多 $t^{-2.72}$。给各点和各行实单位三列 $u,v$，记 $X=uu^\top,\ Y=vv^\top$。假定 $\mathbb E_\mu X=I/3$，边上 $v^\top u=o(1)$ 一致成立。可删去两侧边缘质量之和至多 $1/400000$ 的顶点，余下每个顶点边缘质量至少 $t^{-6}$。记两端均保留的边集为 $E'$。若保留顶点上的 $a\perp u,b\perp v$ 在原边缘的均方内积下正交于全部
$$
               ((I-X)Du,-(I-Y)D^\top v),\qquad D\in\mathbb R^{3\times3},
$$
则对绝对常数 $c_0>0$，充分大时有
$$
      \int_{E'}|v^\top a+b^\top u|^2\,d\lambda
            \ \ge\ c_0\left(\int |a|^2\,d\mu+\int |b|^2\,d\nu\right). \tag{1}
$$
删去处的向量补零。这里明确给出了允许的密度损失，未给出 $c_0$ 的数值。右端的度量以两端的全部原边缘为准。

## 1　边权与删点

沿用 1679 引理 1，最大化 $t^{-4}\sum a_i b_j$ 时两侧权上限改成 $t^{1/8}$，保留 $\sum a_i^p,\sum b_j^p\le t^3$。以 $a_i b_j$ 归一得到边概率。常数权给出目标值至少 $t^{-\kappa}$，直接得两个原子界。有一端权超过 $t^{3/25}$ 的一对二进档给目标的贡献至多
$$
          O(t^{-2\eta/25}+t^{-3/4}).
$$
因 $2\eta/25>\kappa$，全部这些档的概率为 $o(1)$。其余权还能放大 $t^{1/200}$。以此数代替 1679 证明中检验时允许的放大倍数，得对取值在 $[0,1]$ 的任意测试一致有
$$
              \mathbb E_\lambda fg\le\|f\|_{p,\mu}\|g\|_{p,\nu}+o(1).
                                                                    \tag{2}
$$
具体地，权乘测试再除以参考 $p$ 范数与 $t^{-1/200}$ 的较大者。参考质量为原权的 $p$ 次幂除以 $t^3$。常数测试给参考总质量趋一，用 $1+s\mathbf1_A$ 在零处作一阶比较给出边缘与参考质量之差在所有集合上一致趋零。

任一弱极限可在两侧分别附加分布紧的有限维记录，(2) 对极限上的非负可测函数精确成立。作用于 $|1+sf|,|1+sg|$ 在零处作二阶比较，中心化条件期望算子范数至多 $d$。记
$$
 P=X-I/3,\quad Q=I/3-Y,\quad
 U=\mathbb E[Q\mid i]-P/2,\quad V=\mathbb E[P\mid j]-Q/2 .
$$
条件给定相应侧的标号，两个条件均值可附在记录中。在极限上，$\mathbb E P=0$，两投影偏差的平方范数都是 $2/3$，$\mathbb E\langle P,Q\rangle=1/3$。于是
$$
 \begin{split}
    \|\bar Q\|^2 &\le 2/3-1/(6d^2)<3\eta,\qquad \bar Q=\mathbb E Q,\\
 \mathbb E\|U\|^2+\mathbb E\|V\|^2
   &\le (4d^2-1)/3+(1-d^2)\|\bar Q\|^2<4\eta .
 \end{split}                                                        \tag{3}
$$
第一式由中心化相关界得到。第二式展开平方，条件均值的两个平方矩分别至多 $2d^2/3+(1-d^2)\|\bar Q\|^2$ 和 $2d^2/3$。

先删边缘质量低于 $t^{-6}$ 或本侧 $U,V$ 范数超过 $1/12$ 的顶点。质量和至多 $600\eta$。再反复删除已失去条件质量至少 $1/40$ 的顶点，或违反下式的一对保留子集，
$$
 \lambda(S,T)\le\theta(\mu(S)+\nu(T)),\qquad
 \mu(S)+\nu(T)\le\rho,\qquad \theta=1/50,\quad \rho=4\cdot10^{-6}. \tag{4}
$$
若已删质量和为 $z\le2\rho$，各步计入的内部边互不重复，得
$$
       \theta(z-600\eta)\le (z/2)^{2/p}+o(1)\le\theta z/2+o(1).
$$
每步至多增加 $\rho$，故越不过 $\rho$，最终 $z\le1250\eta$。各保留顶点在保留邻居上的条件积分满足
$$
 \mathbb E[\mathbf1_{E'}|v^\top a|^2\mid i]\ge c|a|^2,\qquad
 \mathbb E[\mathbf1_{E'}|b^\top u|^2\mid j]\ge c|b|^2,\qquad c=0.39, \tag{5}
$$
因为 $1/2-1/12-1/40>c$。

## 2　从均方残差得到四次矩

若 (1) 不成立，沿反例令 $A=|a|^2,\ B=|b|^2,\ \mathbb E A+\mathbb E B=1$，左端为 $\epsilon^2\to0$。先证能量不会集中在越来越小的顶点集。若非负 $r,s$ 支于两侧保留集、支撑质量和至多 $\rho$，则
$$
                \int rs\,d\lambda\le\sqrt\theta(\mathbb E r^2+\mathbb E s^2).
$$
对 $\min(r^2,s^2)$ 的超水平集用 (4)，以 $r^2+s^2$ 控制最大值，再用柯西不等式。

记 $D_R=\mathbb E[A\mathbf1_{|a|\ge R}]+\mathbb E[B\mathbf1_{|b|\ge R}]$。设 $R\ge20/\sqrt\rho$。在 (5) 中分别只看本侧长度至少 $R$ 的顶点。置 $l_1=v^\top a,\ l_2=b^\top u$。每侧用 $l_i^2\le |l_1 l_2|+|l_i|\,|l_1+l_2|$，第二项总共至多 $\sqrt2\epsilon$。对侧长度小于 $R/20$ 的乘积项总共至多 $D_R/20$，余下两侧长度都至少 $R/20$，可用刚证的估计。故
$$
     (c-1/20)D_R\le 2\sqrt\theta D_{R/20}+\sqrt2\epsilon,\qquad
             \frac{2\sqrt\theta}{c-1/20}<5/6 .
$$
在等比数列上先对每个固定档取上极限，再令档数趋于无穷。二次矩因而在弱极限中保留，极限还有 $2+1/20$ 次矩，因为 $20^{1/20}(5/6)<1$。

极限中，两端均保留时 $l_1+l_2=0$。由 (5) 得
$$
                  cA\le\mathbb E[B\mid\text{点侧记录}],\qquad
                  cB\le\mathbb E[A\mid\text{行侧记录}].              \tag{6}
$$
确实可先对本侧有界非负连续测试积分再过极限，二次项一致可积。对 $1<q\le p$，(2) 给条件期望从 $L^q$ 到 $L^r$ 为压缩，其中 $1-1/r=(1-1/q)/d$。令 $1/q=1-\sigma+\sigma/p$，对 $fg=(f^q)^{1-\sigma}(f^{q/p}g^{1/\sigma})^\sigma$ 先用 Hölder 再用 (2) 即得。从 $q=1+1/40$ 起交替用 (6)，有限步可取到 $p$，继而到 $p/(p-1)>2$。

故 $W=\mathbb E A^2+\mathbb E B^2$ 有限。现在用 (6)、(2)、插值及算术几何平均，
$$
        c W\le2\mathbb E AB\le2\|A\|_p\|B\|_p
              \le 2(W/2)^{2(p-1)/p}(1/2)^{2(2-p)/p},
             \qquad W\le\tfrac12 c^{-p/(2-p)}<9 .                 \tag{7}
$$

## 3　两个独立球面方向

令 $F=a u^\top,\ G=-v b^\top$，正交条件给 $\mathbb E F+\mathbb E G=0$。由 (3)、(7)，$\mathbb E(l_1^2+l_2^2)$ 与 $1/2$ 之差的绝对值至多 $\sqrt{4\eta W}<27\cdot10^{-5}$。在删边处只有一侧可能非零。由 (2) 作用于 $A$ 和对侧删除指示量，再作反向估计，得到
$$
 \mathbb E(l_1+l_2)^2
   \le(\mathbb E A^p+\mathbb E B^p)^{1/p} z^{1/p}
   \le W^{1-1/p} z^{1/p}<39\cdot10^{-5}.
$$
首个不等式对两项的和用 Hölder，删除质量的 $1/(p-1)$ 次幂之和至多 $z^{1/(p-1)}$。于是
$$
       L_0=\mathbb E\langle F,G\rangle=-\mathbb E l_1l_2
                                  \ge 1/4-33\cdot10^{-5}.          \tag{8}
$$

独立取三维单位球面上的均匀方向 $e,w$，用尖括号表示对这二者平均。写
$$
   D(M)=w^\top M w-e^\top M e,\qquad
   f=D(P)+e^\top Fw,\quad g=D(Q)+e^\top Gw,\quad
   H_k=\mathbb E f^k+\mathbb E g^k .
$$
直接有 $H_1=D(\bar Q)$，$\langle H_1^2\rangle=(4/15)\|\bar Q\|^2<\eta$。并且
$$
 \begin{split}
   \left\langle d H_2/2-\mathbb E fg\right\rangle
       &=8\eta/45+(d/2-L_0)/9<37\cdot10^{-6},\\
   \langle H_3\rangle&=2/15,\qquad
   \langle H_4\rangle<71/100 .                                    \tag{9}
 \end{split}
$$
为核对，旋转到 $u$ 为第一轴，$a$ 沿第二轴。令 $D_*=w_1^2-e_1^2,\ Z=e_2w_1$。行侧互换两个球面，运动项反号不影响偶次。含 $Z$ 的奇数次均消去。用 $\mathbb E e_1^{2k}=1/(2k+1)$ 和 $\mathbb E e_1^{2k}e_2^2=1/((2k+1)(2k+3))$ 得
$$
  3\langle D_* Z^2\rangle=2/15,\quad
  \langle D_*^4\rangle=2/9-8/21+6/25,\quad
  \langle D_*^2 Z^2\rangle=1/21-2/75+1/105 .
$$
后两项分别乘二和六再加 $W/25$ 给四次矩。二次项用无迹对称矩阵的 $\langle D(M)D(N)\rangle=(4/15)\operatorname{tr}(MN)$ 及 $\langle(e^\top Fw)(e^\top Gw)\rangle=\langle F,G\rangle_{\rm Frob}/9$。

## 4　同时检验两侧的范数

对全部实数 $x$ 成立
$$
 |1+x|^p\le 1+p x+\tfrac{pd}2 x^2-\tfrac{pd(2-p)}6 x^3+x^4/6 .    \tag{10}
$$
$x\ge0$ 用四阶导数。$-1\le x\le0$ 时，二项级数从二次起按 $|x|$ 展开系数非负，在 $|x|=1$ 四次及以上系数和小于 $1/6$。若 $x=-1-y,\ y\ge0$，右端按 $y$ 展开前三项系数分别大于 $1/10,1/10,3/2$，以后各项为正。它控制 $y\le1$ 时的 $y^{3/2}\le y/4+y^2$，也控制 $y\ge1$ 时的 $y^2$。

取 $s=1/64,\ q=2/p$，置
$$
       J=\tfrac12(\mathbb E|1+sf|^p+\mathbb E|1+sg|^p)-1 .
$$
用 (2)、算术几何平均以及 $z^{q-1}\le1+(q-1)(z-1)$，得到
$$
     1+sH_1+s^2\mathbb E fg\le(1+J)^q\le1+qJ+(q-1)J^2 .
$$
在一次项 $qJ$ 用 (10)。在平方项用凸性下界和 $|1+x|^p\le1+p x+p x^2/2$，后者由对 $(1+x)^2$ 取凹幂给出。于是
$$
 0\le J-psH_1/2\le ps^2H_2/4,\qquad
 J^2\le5p^2s^2H_1^2/4+5p^2s^4H_2^2/64 .
$$
用 $H_2^2\le2H_4$，平均后除以 $s^2$。因 $(q-1)5p^2/4<1$ 且 $1/(6p)+(q-1)5p^2/32<6/25$，由 (9) 得
$$
     0\le 37\cdot10^{-6}+\eta-\frac{d(2-p)s}{45}
                    +\frac6{25}\frac{71}{100}s^2<-8\cdot10^{-6}.
$$
矛盾，(1) 得证。$\square$

<a id="english"></a>

# An angular test and a weighted square mean gap for projective motions

Let $\eta=2\cdot10^{-9}$, $p=3/2+\eta$, $d=p-1$ and $\kappa=1.5\cdot10^{-10}$. Suppose both vertex classes have size at most $t^3$, the maximum degree is at most $t^{1.02}$, and the edge count is at least $t^{4-\kappa}$ with the rectangle bound $C((xy)^{2/3}+x+y)$, for fixed $C$ and $t\to\infty$. There is an edge law with edge masses at most $t^{-3.74}$ and marginal atoms at most $t^{-2.72}$. For any unit real columns $u,v$ in dimension three with $\mathbb E uu^\top=I/3$ and $v^\top u=o(1)$ uniformly on edges, delete vertices of total marginal mass at most $1/400000$ leaving masses at least $t^{-6}$. On the remaining vertices the tangential incidence differential satisfies (1) with an absolute positive constant on the orthogonal complement of projective motions. All weights are the original ones. The displayed equations above apply throughout the proof below.

**Weights.** Maximize $t^{-4}\sum_{ij\in E}a_i b_j$ on nonnegative weights capped at $t^{1/8}$ with each sum of $p$-th powers at most $t^3$. The constant weights give at least $t^{-\kappa}$, proving the atom bounds for the normalized products. In a pair of dyadic classes of upper endpoints $U,V$ the sizes are at most $2^p t^3/U^p,2^p t^3/V^p$, grouping weights at most one together. Whenever one weight exceeds $t^{3/25}$, the rectangle bound gives a contribution $O(t^{-2\eta/25}+t^{-3/4})$ to the objective per pair. The total is negligible since $2\eta/25>\kappa$. For the remaining weights multiply by tests in $[0,1]$ and divide by their respective $L^p$ norms with reference masses $a_i^p/t^3,b_j^p/t^3$, flooring the divisors at $t^{-1/200}$. Optimality gives (2) with the reference masses. Constant tests force both reference masses to tend to one. Testing one side at $1+s\mathbf1_A$ after scaling and comparing first derivatives at zero shows that the discrepancies on all sets tend uniformly to zero, proving (2).

**The core.** Attach tight finite-dimensional records to either endpoint. In every weak limit (2) holds without error for nonnegative measurable tests, by continuous approximation and truncation. Expanding at $|1+sf|,|1+sg|$ for bounded centered tests gives a centered conditional expectation norm at most $d$ by rescaling and density. With $P,Q,U,V$ as in Section 1, include both conditional averages in the records. They remain the conditional averages given the corresponding full side data. In the limit $\mathbb E P=0$, both squared norms are $2/3$ and the mean inner product is $1/3$. Centered correlation gives the first bound in (3). The conditional averages have second moments at most $2d^2/3+(1-d^2)\|\bar Q\|^2$ and $2d^2/3$, giving the second bound there.

Delete atoms below $t^{-6}$ and vertices with conditional error norm above $1/12$, at total cost at most $600\eta$. Repeatedly delete a vertex having lost at least $1/40$ of its conditional mass or a pair violating (4). Each newly charged internal edge is counted at most once. Up to deleted mass $2\rho$ the inequality following (4) holds, using $2/p-1>13/40$ and $\rho^{13/40}<\theta$. Single steps have size at most $\rho$, so the mass cannot cross $\rho$ and ends at most $1250\eta$. This gives (5) since $1/2-1/12-1/40>0.39$.

**Tails.** If (1) fails take tangent fields of total second moment one with integral of squared residual $\epsilon^2\to0$, setting deleted fields to zero. Write $A=|a|^2,B=|b|^2$. For nonnegative $r,s$ supported on remaining vertex sets of combined mass at most $\rho$, (4) bounds the integral of $\min(r^2,s^2)$ by $\theta$ times the sum of the second moments. Bound the maximum by the sum and use Cauchy–Schwarz. In (5) integrate over lengths at least $R\ge20/\sqrt\rho$ on the relevant side, writing $l_1=v^\top a,l_2=b^\top u$. Use $l_i^2\le|l_1l_2|+|l_i||l_1+l_2|$. The residual terms cost at most $\sqrt2\epsilon$. The products with opposite length below $R/20$ cost at most $D_R/20$, in the notation of Section 2. For both lengths at least $R/20$ the small-support inequality applies. This proves the recursion there. Taking an upper limit at each fixed geometric step gives uniform integrability of the squares along the sequence and a finite limiting moment of order $2+1/20$ since $20^{1/20}(5/6)<1$.

In the limit the residual vanishes on retained edges. Testing (5) against bounded continuous functions of each endpoint and passing to the limit proves (6). For $1<q\le p$ the conditional expectation contracts $L^q$ into $L^r$ with $1-1/r=(1-1/q)/d$. Indeed choose $1/q=1-\sigma+\sigma/p$ and use Hölder on $(f^q)^{1-\sigma}(f^{q/p}g^{1/\sigma})^\sigma$ followed by (2). Starting at $q=1+1/40$ and using (6) in turn gives $p$ in finitely many steps, then $p/(p-1)>2$. Now (7) follows from (6), (2), interpolation and the arithmetic-geometric mean inequality. In particular $W<9$.

**Angular average.** With $F,G$ from Section 3, orthogonality on the finite graphs gives $\mathbb E F+\mathbb E G=0$. By (3) and (7) the sum of the second moments of $l_1,l_2$ is within $\sqrt{4\eta W}$ of $1/2$. On deleted edges at most one term is nonzero. Apply (2) to each squared length and the opposite deletion indicator, then Hölder to the two terms, bounding the sum of deletion masses raised to $1/(p-1)$ by $z^{1/(p-1)}$. This gives (8).

Take independent uniform unit vectors $e,w$ and the tests of Section 3. For traceless symmetric $M,N$ the mean of $D(M)D(N)$ is $(4/15)\operatorname{tr}(MN)$. The two motion terms have angular inner product equal to the Frobenius inner product divided by nine. This gives the first line of (9) and $\langle H_1^2\rangle<\eta$. Rotate $u$ to the first axis and $a$ to the second. The projection difference is $D_*=w_1^2-e_1^2$ and the motion term is $|a|Z$ with $Z=e_2 w_1$. For the other side exchange the spheres and reverse the motion sign. Odd powers of $Z$ integrate to zero. Integrating $e_1$ uniformly on $[-1,1]$ and using the conditional mean $(1-e_1^2)/2$ of $e_2^2$ gives the three moments displayed after (9). The fourth moment sum is twice the pure fourth moment plus six times the mixed moment plus $W/25$. The cubic sum is $2/15$ since the sum of squared lengths has mean one.

**Contradiction.** Inequality (10) follows for $x\ge0$ from the fourth derivative. On $[-1,0]$ use the positive binomial tail in $|x|$, bounded at one by $1/6$. At $x=-1-y$ with $y\ge0$ the first three coefficients on the right in ascending order exceed $1/10,1/10,3/2$, and the others are positive. This dominates $y/4+y^2$ on $[0,1]$ and $y^2$ on $[1,\infty)$. With $s=1/64,q=2/p$ and $J$ as above, apply (2) to the absolute values, bound the norm product by $(1+J)^q$ and apply the tangent inequality to the power $q-1$. In the linear term use (10). In the square term use convexity from below and the tangent inequality for the power $p/2$ of $(1+x)^2$ from above, giving the displayed bounds on $J,J^2$. Average and use $H_2^2\le2H_4$ and (9). Dividing by $s^2$ yields the final strictly negative upper bound in Section 4, a contradiction.
