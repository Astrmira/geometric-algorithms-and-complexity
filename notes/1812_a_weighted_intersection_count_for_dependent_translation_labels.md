# 1812　用两端标签交叠控制多层标记，允许任意权重和尾部依赖

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [截断盒](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) · [三槽应用](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md#main) · [核验](../experiments/handbook_20261223/weighted_intersections_for_rotating_markers.py) · [English proof](#english)

<a id="main"></a>

所有群均可交换，各随机量有限支撑，用自然对数。设 $0<r<1$，$\lambda=1-r$，$\mathcal E=-r\ln r-\lambda\ln\lambda$。给原词 $w$ 和标签 $j$，移后词为 $b=w-x_j$，外推码为 $f=w+x_j$。

## 1　单层的有限计数

有 $m$ 个标签，$e>0$ 条边 $(w,j)$，左右端点数为 $A,B$。若外推码单射，令 $p=e/(mA)$，$q=e/(mB)$，则
$$
                 p+q\le1+\frac{1}{mp},\qquad
 \frac{e}{m A^r B^\lambda}\le e^{-\mathcal E}(1+O_r(1/m)).        \tag{1}
$$

**证明。** 写 $L_w,L_b$ 为端点各自可用的标签集。给边 $(w,j)$ 和 $i\in L_w\cap L_b$，置 $u=b+x_i$。只用 $(u,j)$ 就能恢复这次选择。确实，$u+x_j=w+x_i$ 是另一条允许边的外推码，故恢复 $w,i$。因 $u$ 是左端点，交叠总数至多 $mA$。对每条边把两端度数相加至多得 $m+|L_w\cap L_b|$，故
$$
         e^2/A+e^2/B\le\sum_w |L_w|^2+\sum_b |L_b|^2\le me+mA.
$$
这给出第一式。若 $p^r\le e^{-\mathcal E}$，第二式显然。否则 $p$ 有正下界，用 $p^r q^\lambda\le e^{-\mathcal E}(p+q)$。1779 的盒达到极限常数。$\square$

## 2　带尾部的加权形式

在固定旁信息 $P$ 下考虑标签二元组 $(J,Y)$，$Y$ 的可能数至多 $K$，位移为 $x_J+y_Y$，可再加一个由 $P$ 确定的量。将这个量从 $F$ 中减去、在 $B$ 中加回，故可写
$$
       B=W-x_J-y_Y,\qquad F=W+x_J+y_Y .
$$
给定 $P$ 的每条边由 $(W,J,Y)$ 唯一描述。允许 $F$ 有歧义。记
$$
 \begin{aligned}
 D&=r I(J,Y;W\mid P)+\lambda I(J,Y;B\mid P),\quad
 d=H(W,J,Y\mid F,P),\\
 \Delta&=r I(J;W\mid P)+\lambda I(J;B\mid P),\\
 z&=\Pr\{\Pr(J\mid P)>e^{-5L}/K^2\},\qquad L\ge1 .
 \end{aligned}
$$
内层概率在实际取到的标签上求值。则对 $0<t\le1$，
$$
 \boxed{\displaystyle
 \Delta\ge\mathcal E-2t-e^{-L}-
 (1+\ln(1/t))\left[z+2e^{-L}+
 \frac{D/\min(r,\lambda)+2+d}{L}\right].}                           \tag{2}
$$

**证明。** 先固定 $P$，概率写作 $\nu$，$q(j,h)=\nu(J=j,Y=h)$。一条好边须满足以下三件事。

* 当前标签的边际概率不超过 $e^{-5L}/K^2$。
* 同时对 $V=W,B$，在当前端点处 $\nu(J,Y\mid V)/q(J,Y)$ 落在 $[e^{-L},e^L]$。
* $\nu(W,J,Y\mid F)\ge e^{-L}$。

平均坏边概率 $\epsilon$ 不超过 (2) 中的方括号。确实，对数似然比 $Z$ 满足 $\mathbb E e^{-Z}\le1$，所以负尾概率至多 $e^{-L}$，负部均值至多一，正尾概率至多 $(I+1)/L$。第三项用模糊度 $d$ 和 Markov 不等式。

在左右端点分别收集有好边见证的第一标签，记为 $L_w,L_b$，令 $p_w,p_b$ 为这两集合在第一标签边际律下的质量。给好边 $(w,j,h)$ 和 $i\in L_w\cap L_b$，按固定次序在两端各选一条好边见证，尾标签为 $s,t'$。则
$$
 b=w-x_j-y_h,\qquad u=b+x_i+y_{t'},\qquad
          w+x_i+y_s=u+x_j+y_h+y_s-y_{t'} .
$$
给定 $(u,j,h,s,t')$ 就知道左侧的外推码。该码至多有 $e^L$ 个好边原像，每个原像恢复 $w,i$，从而恢复中心边。又由中心边及从 $b$ 到 $u$ 的见证在两端的似然比，
$$
       \nu(w,j,h)\le e^L\nu_B(b)q(j,h)
                     \le e^{3L}\nu_W(u)q(j,h).
$$
每个交叠标签的概率至多 $e^{-5L}/K^2$，尾对至多 $K^2$ 个。对 $u,j,h$ 求和即得好边上交叠质量的无条件贡献至多 $e^{-L}$。坏边上至多一，故平均于 $P$ 后
$$
                        \mathbb E(p_W+p_B)\le 1+e^{-L}+\epsilon .
$$

最后，对给定 $P,W$，将第一标签边际律乘 $\mathbf1_{L_W}+t$ 后归一。条件标签律相对这个概率律的相对熵非负，平均并用 Jensen 不等式得
$$
 I(J;W\mid P)\ge-\ln(\mathbb E p_W+t)-\epsilon\ln(1/t).
$$
右端点同理。用 (1) 末尾的加权乘积界及 $\ln(1+x)\le x$ 即得 (2)。$\square$

## 3　沿同一槽相加

从大层往小层读标签。第 $i$ 层读 $J$，更小层合为 $Y$，已读标签及预先给定的旁信息合为 $P$。设 $i$ 是全表层号，允许跳过其它槽。若对这些层有
$$
       L_i\ge a c^i\ge1\ \text{（可略去有限个首层）},\quad c>1,\quad
       z_i\le (D_*+1)/L_i,\qquad d_i\le d_* ,                       \tag{3}
$$
其中 $a,c$ 固定，$D_*,d_*\ge0$，则任意固定 $\eta>0$ 下
$$
 r I(\text{全部标签};W\mid\text{旁信息})+
 \lambda I(\text{全部标签};B\mid\text{旁信息})
 \ \ge\ g'\mathcal E-O_{a,c,r,\eta}(1)-\eta(D_*+d_*).               \tag{4}
$$
这里 $g'$ 只数要收费的层，允许还有更高的层不收费。

由链式法则，(2) 的 $D$ 正好是当前及更小层的 $\Delta$ 之和。对这个部分和从小层向大层归纳。若已达 $i\mathcal E$，此步无需扣误差。否则在 (2) 中代入 $D<i\mathcal E$，取 $t=1/L_i$。总误差中独立于 $D_*,d_*$ 的部分有界，因为 $\sum (1+i)(1+\ln L_i)/L_i<\infty$。依赖它们的系数可通过略去固定多个首层降到 $\eta$ 以下，略去层只损失常数。更高的免费层贡献非负。因而得到 (4)。

---

<a id="english"></a>

# 1812. A weighted intersection count for dependent translation labels

All groups are abelian and all laws have finite support. Write $\lambda=1-r$ with $0<r<1$ and $\mathcal E=-r\ln r-\lambda\ln\lambda$.

**Single level.** An edge $(w,j)$ joins $w$ to $b=w-x_j$ and has code $w+x_j$. Suppose the code is injective. For $e>0$ edges, $m$ labels and $A,B$ left and right vertices put $p=e/(mA)$ and $q=e/(mB)$. Then
$$
 p+q\le1+1/(mp),\qquad e/(mA^r B^\lambda)\le e^{-\mathcal E}(1+O_r(1/m)).
$$
Indeed for a label $i$ incident at both ends of $(w,j)$, the pair $(b+x_i,j)$ determines $w+x_i$, hence $w,i$. The total intersection count is at most $mA$. Summing both endpoint degrees over edges gives between $e^2/A+e^2/B$ and $me+mA$. Now either $p^r\le e^{-\mathcal E}$ or $p$ is bounded below and one uses $p^r q^\lambda\le e^{-\mathcal E}(p+q)$.

**Weighted form.** Given side information $P$, use $B=W-x_J-y_Y$ and $F=W+x_J+y_Y$, up to offsets determined by $P$. The tail $Y$ has at most $K$ values. Use the definitions of $D,\Delta,d,z$ in [Section 2](#main). For $L\ge1$ and $0<t\le1$ we claim
$$
 \Delta\ge\mathcal E-2t-e^{-L}-(1+\ln(1/t))
 \big[z+2e^{-L}+(D/\min(r,\lambda)+2+d)/L\big].
$$
Fix $P$, write $\nu$ for the law and $q$ for its $(J,Y)$ marginal. Call an edge good if its first label has probability at most $e^{-5L}/K^2$, both conditional label-pair probabilities at the two endpoints are within factors $e^{\pm L}$ of $q$, and its conditional probability given $F$ is at least $e^{-L}$. The mean bad probability $\epsilon$ is at most the bracket. For each log likelihood ratio $Z$, $\mathbb E e^{-Z}\le1$, so the negative part has mean at most one and the positive part has mean at most $I+1$. Use Markov's inequality also for the code ambiguity.

Let $p_w,p_b$ denote the first-label marginal masses of the labels admitting a good witness at the respective endpoints. For a good center edge $(w,j,h)$ and a common label $i$, choose a good witness at each end with tails $s,t'$. Set $u=b+x_i+y_{t'}$. Given $(u,j,h,s,t')$, the code $w+x_i+y_s=u+x_j+y_h+y_s-y_{t'}$ has at most $e^L$ good preimages, each determining $w,i$. The two likelihood comparisons on the witness from $b$ to $u$ give
$$
 \nu(w,j,h)\le e^L\nu_B(b)q(j,h)\le e^{3L}\nu_W(u)q(j,h).
$$
There are at most $K^2$ tail pairs. Multiplying by the mass bound for $i$ and summing shows that good edges contribute at most $e^{-L}$ to the expected intersection mass. Hence $\mathbb E(p_W+p_B)\le1+e^{-L}+\epsilon$ after averaging over $P$. Tilting the first-label marginal by the indicator of the good label set plus $t$ and using nonnegativity of relative entropy yields $I(J;W\mid P)\ge-\ln(\mathbb E p_W+t)-\epsilon\ln(1/t)$ by Jensen's inequality. The analogous bound for $B$, the weighted product inequality and $\ln(1+x)\le x$ give the claim.

**Summation.** Read labels in decreasing order of scale. Include the already read labels and the original side information in $P$. The smaller labels form $Y$. Suppose $L_i\ge a c^i$ with fixed $a>0,c>1$ beyond a fixed initial segment, $z_i\le(D_*+1)/L_i$ and $d_i\le d_*$. Then the total weighted mutual information conditioned on the original side information is at least $g'\mathcal E-O(1)-\eta(D_*+d_*)$ for any fixed $\eta>0$, where $g'$ counts the charged levels. By the chain rule $D$ is exactly the partial sum of $\Delta$ over the current and smaller levels. Induct upwards on scale. If already at least $i\mathcal E$, the partial sum suffices. Otherwise use $D<i\mathcal E$ and $t=1/L_i$ in the displayed inequality. The series $\sum (1+i)(1+\ln L_i)/L_i$ converges. Skipping a fixed initial segment reduces the coefficients of $D_*,d_*$ below $\eta$. Extra higher levels have nonnegative contributions. $\square$
