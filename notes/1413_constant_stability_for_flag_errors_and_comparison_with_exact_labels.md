# 1413　近似关联的常数稳定性及有限形态的比较

2026-12-24 UTC · 手册第 2 问 · [临界权重与换图](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先给出所需的带误差形式

本篇在 [Tidor 链接的证明稿](https://hexagonmath.org/2612.06239v1) 第 2 节的二、三阶变分及删点论证上加入误差。需要同时处理两件事。误差可集中在趋零质量的一批边上；用来比较的第二份近似坐标即使在删点后也未必平衡。以下给出常数稳定版本的证明，不使用该稿数域结论。

对有限二部图上一列边概率律 $\lambda$，设在 $[0,1]$ 值函数上一致有
$$
                \mathbb E fg\le\|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1),   \tag{1}
$$
其中 $\mu,\nu$ 是真实边缘。取两侧实单位代表 $x,y$，$X=xx^\top,Y=yy^\top$。假定 $\mathbb E X=I/3+o(1)$ 和 $\|y^\top x\|_{2,\lambda}=o(1)$。下文各范数直接按原质量求和，限到子集时不重新归一。两侧向量的平方范数相加后开方。投影距离记为 $d(x,\hat x)=\sqrt{1-(x^\top\hat x)^2}$，两张表的距离 $D$ 取两侧的 $d$ 的上述范数。

**定理。** 存在只含正质量顶点、保留两端质量各 $1-o(1)$ 的顶点子集和常数 $C<\infty,\delta>0$，使充分迟时有以下结论。只用两端都保留的边。

* 取任意切向量 $u\perp x,v\perp y$。记 $\mathcal T$ 为全部 $((I-X)Ax,-(I-Y)A^\top y)$ 形成的子空间，$A$ 遍历实 $3$ 阶矩阵。则
$$
       {\rm dist}_{2}((u,v),\mathcal T)
            \le C\|y^\top u+v^\top x\|_2
$$
在 $(u,v)\perp\mathcal T$ 时成立。一般向量可先投影到这个正交补，再对投影后的向量使用不等式。基准坐标有误差时，射影向量本身不一定被微分消去。
* 若另一份单位代表 $\hat x,\hat y$ 在保留顶点上给出 $D<\delta$，并且**第二份精确**或**基准满足下述非退化界**，则
$$
        \inf_{A\in{\rm GL}_3(\mathbb R)}
        D\big((x,y),([A\hat x],[A^{-\top}\hat y])\big)
          \le C\big(\|y^\top x\|_2+\|\hat y^\top\hat x\|_2\big).    \tag{2}
$$
右边是两份坐标在**给定位置**的残差。允许第二份标签重合。这里的非退化界是在保留表上对某个固定 $c>0$ 有
$$
 \|((I-X)Ax,-(I-Y)A^\top y)\|_2\ge c\|A\|_{\rm F},\quad {\rm tr}\,A=0 .
$$
此时 (2) 左边可用一个矩阵及其逆都与单位阵相差 $O_c(D)$ 的实际变换实现该上界。两份原坐标都精确、且保留的正质量基准点中有标架时，即使只用下确界为零，也有实际射影对应。

## 2　极限与删点

对任意联合弱极限，(1) 在极限两侧资料上对有界非负测试成立，先用连续函数再逼近。可以预先把任意有界的本侧资料一并记录。下文记号在取极限后沿用。对于两侧任意中心化的实 $L^2$ 函数，取 $|1+t f|,|1+t g|$ 得
$$
               \mathbb E fg\le(\mathbb E f^2+\mathbb E g^2)/4 .     \tag{3}
$$
事实上每个范数的二阶系数是二阶矩的 $1/4$，若有三阶绝对矩，三阶系数为负的三阶矩的 $1/24$。可先对标量 $|1+s|^{3/2}$ 展开，用相应幂次支配余项后积分。左边至少为 $1+t^2\mathbb E fg$。等号对是半正定二次型的核，故线性组合仍取等，且
$$
       \mathbb E[g\mid\text{点侧}]=f/2,\quad
       \mathbb E[f\mid\text{线侧}]=g/2 .
$$
特别地同一侧的任两个等号函数与它们在另一侧的配对函数有相同二次混合矩。对有三阶绝对矩的等号对，从 $t$ 的两个符号得到 $\mathbb E f^3+\mathbb E g^3=0$。

将 (3) 用于 $X-I/3,-(Y-I/3)$ 的矩阵元，第二端先中心化。左边之和为 $1/3$，因为极限中 $x^\top y=0$；右边之和至多 $1/3$，且第二端中心化造成严格损失除非 $\mathbb E Y=I/3$。因此全部取等，特别有
$$
      \mathbb E[Y\mid\text{点侧}]=(I-X)/2,\qquad
      \mathbb E[X\mid\text{线侧}]=(I-Y)/2 .                          \tag{4}
$$
在有限表预先记录两个真实条件均值，取极限时对任意连续的本侧测试，记录量仍等于对应条件期望。由 (4) 可见有限表上的两套差在 $L^2$ 中趋于零。

取 $\theta=2^{-28}$，$\rho>0$ 充分小，使 $(a/2)^{4/3}\le\theta a/4$ 对 $0\le a\le2\rho$ 成立。先去除零质量顶点。删除条件均值误差算子范数超过 $1/100$ 的顶点，以及任意预给的质量 $o(1)$ 的两端集合。继续删除条件邻接质量至少 $1/100$ 已丢失的顶点，或删除违反下式的两侧集合
$$
       \lambda(A,B)\le\theta a,\qquad
        a=\mu(A)+\nu(B)\le\rho .                                    \tag{5}
$$
已删除的两侧总质量 $z$ 产生的内部边质量至少 $\theta(z-o(1))$，各次收费不重叠。由 (1)，在 $z\le2\rho$ 时上界为 $\theta z/4+o(1)$，故 $z=o(1)$。单次成批删除至多 $\rho$，单顶点删除至多为此前总质量的百倍，也无法首次越过 $\rho$。保留表满足 (5)，保留点对被删邻居的条件概率小于 $1/100$，原条件平均误差至多 $1/100$。以下也可在满足这三项和总损失 $o(1)$ 的任意保留表上使用证明。

<a id="tail"></a>

## 3　集中残差不会带走单位范数

假设第一项结论失败，取正交于 $\mathcal T$ 的单位向量列、残差 $L^2$ 范数趋零。若 (2) 失败，沿子列取 $t=D\downarrow0$ 且右边两残差的和为 $o(t)$。先只考虑这样一列近距离表。第 5 节区分两份坐标的规范，分别使用趋近下确界的比较及在有界条件数内的反复修正。

在后一情形选择符号后写
$$
             \hat x=\alpha x+t u,\qquad \hat y=\beta y+t v,
             \qquad \alpha,\beta\ge0,\quad u\perp x,\ v\perp y .
$$
向量对 $(u,v)$ 也有单位范数。两情形中，保留边上均满足
$$
        |y^\top u|\le |v|+e,\qquad |v^\top x|\le |u|+e,\qquad
                        \|e\|_2=o(1).
$$
切向情形取线性残差的绝对值。近距离情形取两份绝对关联残差之和除以 $t$，因为 $|y^\top\hat x|\le d(y,\hat y)+|\hat y^\top\hat x|$。

写 $q(R)=\mu(|u|>R)+\nu(|v|>R)$，删去处速度置零。对 $u\ne0$，保留点原条件下 $|y^\top u|^2$ 的均值至少 $0.49|u|^2$，故保留邻居中 $|y^\top u|\ge |u|/2$ 的条件质量至少 $1/5$。线侧同理。若 $|u|>R$，这批边要么 $|v|>R/4$，要么 $e>R/4$。于是充分大 $R$ 时由 (5) 和 $q(R/4)\le16/R^2$，
$$
              q(R)\le10\theta q(R/4)+10\lambda(e>R/4).              \tag{6}
$$
对 $2R\,dR$ 积分得
$$
 \int_L^\infty 2R q(R)dR
   \le 160\theta \int_{L/4}^\infty 2R q(R)dR +160\mathbb E e^2 .
$$
先取上极限再令 $L$ 趋于无穷，得到平方范数一致可积。因此取联合弱极限后单位范数保留。极限的尾界在连续点上由 (6) 给出 $q(R)\le10\theta q(R/4)$，再用右连续延拓；因 $4^6\,10\theta<1$，有有限六阶矩。极限中 $y^\top u+v^\top x=0$，后一情形只需展开 $\hat y^\top\hat x$，使用 $t v^\top u\to0$ 依概率成立。被删边概率趋零。

## 4　用三阶变分排除额外的运动

在极限中减去 $(u,v)$ 在矩阵运动子空间的正交投影。矩阵运动满足线性关联式，因为 $x^\top y=0$。若仍有非零余量，重新归一记为 $u,v$。两侧的切向性和六阶矩仍成立，且 (4) 可对包含速度的全部资料使用。令
$$
               F=ux^\top,\quad G=-yv^\top,\quad M=\mathbb EF .
$$
与矩阵运动正交给出 $\mathbb EG=-M$。由线性关联和 (4)，
$$
  \mathbb E\langle F,G\rangle=\mathbb E(y^\top u)^2
      =\tfrac12\mathbb E|u|^2=\tfrac12\mathbb E|v|^2=1/4.
$$
对中心化的对应矩阵元使用 (3) 后相加，得到 $1/4+\|M\|_{\rm F}^2\le(1-2\|M\|_{\rm F}^2)/4$。故 $M=0$，每个矩阵元都取等号。对一个 $(X-I/3,-(Y-I/3))$ 的分量及两个 $(F,G)$ 的分量极化三阶等式，二阶混合矩相等恰好约去 $I/3$ 项，得到
$$
                 \mathbb E X\otimes F\otimes F
                        =\mathbb E Y\otimes G\otimes G .
$$
用 $A\otimes B\otimes C\mapsto {\rm tr}(C^\top AB)$ 收缩。左边因 $XF=0$ 为零，右边因 $YG=G$ 为 $1/2$。矛盾。

故原极限由一个固定无迹矩阵 $A$ 给出。由平方一致可积，有限表的速度与此矩阵给出的运动相差 $o_{L^2}(1)$。这与切向情形的单位范数及正交性矛盾，证明第一条。

<a id="gauge"></a>

## 5　两种坐标比较

近距离情形中 $(1-\alpha)/t\le |u|$，并且它依概率趋零，因为 $1-\alpha\le t^2|u|^2$。故该比值的二次均方根趋零，$\beta$ 同理。将 $\exp(tA)$ 与其逆转置作用到基准上并归一，一阶项正是上面的有限表运动，余项一致为 $O_A(t^2)$。将逆变换作用于第二份坐标因此把 $t$ 降到 $o(t)$。

若第二份精确，任意换图仍精确。若 (2) 失败，可取一列初始距离趋零、下确界正且与基准残差之比趋于无穷的表对。先把第二份换图至 $t$ 不超过下确界两倍。以上 $o(t)$ 的结论与下确界矛盾。若两份精确且基准有正质量标架，趋近它的四个变换点最终也构成标架。因标架间唯一的射影变换连续依赖于两标架，固定表上趋近零的变换序列有可逆极限，对所有正质量标签给出实际对应。

若有非退化界，可取 $\|A\|_{\rm F}\le 1/c$。由上述子列反证法，有固定 $K$ 和充分小的 $\delta>0$，当 $0<t<\delta$ 且当前残差和小于 $t/K$ 时，必有无迹矩阵 $\|A\|_{\rm F}\le 2/c$，使 $\exp(-tA)$ 将距离至少减半。否则可令 $K\to\infty,\delta\to0$，逐次取充分迟的失败输入，违背上一段的运动结论。重复到条件失效。总步长至多 $2D$，故累计矩阵和逆矩阵范数至多 $\exp(4D/c)$，离单位阵至多 $\exp(4D/c)-1$。关联残差至多放大 $\exp(8D/c)$，因为归一前每条内积保持不变。若永不停止，矩阵积和逆均收敛且最终距离为零。若停止，则 $D_{\rm final}$ 至多是初始残差和的 $K\exp(8\delta/c)$ 倍。$\square$

<a id="english"></a>

## English proof

Here we adapt the second and third variation argument of Section 2 of the proof hosted by Tidor to errors in the weighted square norm. Assume (1) uniformly on tests in the unit interval, asymptotic point isotropy and incidence residual tending to zero in that norm. On retained vertices of marginal mass tending to one on each side we have the following conclusions, with the original masses. On the orthogonal complement of the matrix motions the linearized equations have a constant lower singular bound. A second set of unit labels sufficiently close in root mean square projective distance satisfies (2) if it is exact, or if the matrix motion map on traceless matrices has lower singular bound $c>0$. In the latter case one can take an actual projectivity within $O_c(D)$ of identity. The constants are uniform eventually along the sequence.

In any joint weak limit with additional side records, the sharp inequality holds by approximation. Apply it to absolute values of one plus $t$ times centered variables. The product before taking absolute values integrates to one plus $t^2$ times the covariance. Each norm has second and third coefficients given by the second moment divided by four and the negative third moment divided by twenty-four. The expansions to either order follow from a remainder dominated by a constant times the corresponding absolute power. We get (3), linear conditional identities at equality by varying this quadratic form, and a vanishing sum of third moments for equality pairs with finite third moments. The components of the centered point projector paired with the negative centered line projector sum to equality because their expected inner product is $1/3$ and their total second moment is at most $4/3$. Hence line isotropy and (4) hold. Recording finite conditional means before passage to the limit shows convergence of their errors in mean square.

Delete zero masses, any prescribed exceptions of vanishing mass and vertices with conditional errors exceeding one hundredth. Keep removing vertices losing at least one hundredth of their conditional mass or both sides of any violation of (5). The removed internal mass is at least $\theta$ times the removed vertex mass apart from the initial exceptions. Up to combined mass $2\rho$ this contradicts (1) unless the removed mass vanishes. A batch adds at most $\rho$ and any single deletion at most one hundred times the preceding mass, so this range cannot be crossed.

For a failing linear estimate use orthogonal unit tangents. For the distance estimate consider distances $t$ tending to zero with both residuals $o(t)$. After aligning signs use the decompositions in Section 3 to obtain unit tangents as a pair in the weighted norm. In either case the absolute value of each linear term is bounded by the opposite velocity norm plus an error $e$ going to zero in mean square on retained edges. This follows for the second case by projecting the comparison point onto the reference line normal. For any retained point, at least one fifth of its original conditional mass consists of retained neighbors detecting at least half of a given nonzero tangent length, by the conditional second moment and the deletion bound. The reverse holds too. The small rectangle bound now gives (6). Integrating its tail and using $160\theta<1$ proves uniform integrability of squares. Its limiting recursion gives finite sixth moments. The limit still has unit norm and satisfies the exact tangent equation, since the product of velocities times $t$ tends to zero in probability.

Subtract the orthogonal projection onto matrix motions and normalize any nonzero remainder. The matrices $F,G$ of Section 4 have opposite means and expected inner product one fourth by (4). Applying (3) to their centered entries forces zero means and equality throughout. Polarize the cubic identity with one projector entry and two tangent matrix entries. Their matched second moments cancel the centering terms. The tensor identity in Section 4 contracts to zero on one side and one half on the other, a contradiction. Thus the original limit is induced by a fixed traceless matrix $A$. Uniform integrability transfers this approximation in mean square to the finite tables. This excludes the orthogonal unit tangents.

For nearby labels the radial errors divided by $t$ tend to zero in mean square by the same uniform integrability. Applying $\exp(-tA)$ to the comparison therefore reduces distance to $o(t)$. For an exact comparison start within twice the positive infimum, which would contradict this improvement if (2) failed. When the infimum is zero a positive-mass frame on the reference side gives convergence of the correcting projectivities to an invertible one by continuity of frame normalization. Under the lower bound $c$ the limiting matrix has norm at most $1/c$. Sequential contradiction gives a uniform half-distance improvement with norm at most $2/c$ whenever the residual sum is below $t/K$ for a sufficiently large fixed $K$ and $t$ is small enough. Repeat. The sum of step lengths is at most $2D$, so both the product and its inverse are bounded by $\exp(4D/c)$ and differ from identity by at most this number minus one. The residual grows by at most the condition number. At termination this proves (2), and in the infinite case the invertible limit achieves distance zero.
