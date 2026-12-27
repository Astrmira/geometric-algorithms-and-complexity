# 1856　同一面隐藏旗可以反复改用任意实复画法，直至任意小的固定幂次

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [观测](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) · [实标架](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) · [复坐标](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) · [有限核验](../experiments/handbook_20261223/flag_information_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　共同支持上的观测

取 [1855 式 (1)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 的图。给任意非空有限族实或复画法，允许重复。坐标和精度只需满足以下条件。用 $B\ge2(|P|+|Q|)/\omega,\ 0<\omega\le1$，每份画法的仿射数据 $(x_p,y_p),(s_i,b_i)$ 模至多 $B$，每面旗有
$$
                    |y_p-s_ix_p-b_i|\le\tau=B^{-\omega(1)} .
$$
右端可以为零。同行横坐标及同束斜率中任一半径 $\omega$ 的闭盘至多含 $g=m^{o(1)}$ 项。各份精确单射复画法经一般换图后总能取这样的共同参数。

用单位列代表点和线法向，后者为 $\overline{(-s_i,1,-b_i)}$ 归一化。给定当前后验，每步可按历史选任一份画法，作射影变换 $A,A^{-*}$ 后再取单位代表。用 $X_p,Y_i$ 表示两种代表的正交投影矩阵。要求
$$
       \mathbb E X=\mathbb E Y,\qquad
                        \|A\|,\|A^{-1}\|\le B^{C}.                 \tag{1}
$$
其中 $C$ 是下文固定的绝对常数。把
$$
              U_p=\sqrt{3/2}(X_p-I/3),\qquad
              V_i=\sqrt{3/2}(Y_i-I/3)                               \tag{2}
$$
放在实八维无迹 Hermite 矩阵空间。实画法也放在这里。用任一正交标准基实行 [1855 式 (3)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 的观测，$d=8$。若有任何一份画法无法作 (1)，停止。允许预先规定每次如何在可用变换中选择。

**定理 1。** 固定 $0<\epsilon<1$。取 $L,F,q,t_j,J,s_j,w,M$ 同 [1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main)，且 $w\to\infty$。以 $1-O(e^{-w})$ 的概率能完成全部 $J$ 步。并且在同一事件中，对每一份途经的后验，以它自己的概率计，至少 $1-e^{-w}$ 的旗满足
$$
 \begin{split}
       \lambda_j(p,i)&=s_j^{-4}\exp(O(M)),\\
       \mu_j(p),\nu_j(i)&=s_j^{-3}\exp(O(M)).
 \end{split}                                                        \tag{3}
$$
可以在每个时刻单独抽出至少 $1-2e^{-w}$ 的后验质量，使所余的每个非孤立顶点的度数都是 $s_j\exp(O(M))$。这里 $s_j\ge m^\epsilon$，全部对数误差都是 $o(\log s_j)$。此抽取用于分析，观测始终在原支持上继续。

定义当前选项的偏差
$$
 \mathcal D=\mathbb E_p\|\mathbb E[Y\mid p]-(I-X_p)/2\|_{\rm F}^2
         +\mathbb E_i\|\mathbb E[X\mid i]-(I-Y_i)/2\|_{\rm F}^2.
$$
则有
$$
                      \mathbb E\sum_{\text{已执行步骤}} q\mathcal D
                                  \le C_1 F.                        \tag{4}
$$
特别可以每一步取**当时全部画法、全部准许标架中的最大偏差**来观测。对这条策略，均匀随机的已安排时刻在开始前仍未停止且所有画法都能取 (1)、所有这些选择同时满足 $\mathcal D\le\eta$ 的概率至少为
$$
                  1-O(e^{-w})-O_\epsilon(F/(\eta L)).
$$
允许 $\eta\to0$ 且 $F/L=o(\eta)$。这是对平均平方偏差的同时控制，单个邻域仍可例外。

<a id="balance"></a>

## 2　后验下同时平衡两侧

设某一时刻满足 (3) 的旗质量至少 $1-e^{-w}$，记这些旗为 $E_0$。有 $E_0$ 邻居的每侧顶点至多 $s_j^3\exp(O(M))$。任取一份原画法，在点侧看离某个固定复射影直线的正弦距离至多 $B^{-20}$ 的点。设该直线的单位法向为 $h$。若一条行有多于 $g$ 个这样的 $E_0$ 邻居，则可取其中两个横距大于 $\omega$ 的点。两单位点的夹角正弦至少 $\omega/(9B^2)$。每个点与 $h$ 及与行法向的内积模都至多 $B^{-20}+\tau$。投影到这两个点张成的平面，行法向和 $h$ 的射影距离至多 $O(B^2(B^{-20}+\tau)/\omega)$。在法向第二分量归一为一的图中，读回斜率损失至多 $O(B^2)$。故所有这样的行斜率直径小于 $\omega$。在每个点至多有 $g$ 条这样的指定行。其余行逐行计至多 $g$ 个带内 $E_0$ 邻居。对偶地，固定线侧的射影直线也有同一结论。用 $E_0$ 的旗质量上界，两侧任一这样的带的边缘质量都至多
$$
           e^{-w}+g\,s_j^{-1}\exp(O(M))=o(1).                     \tag{5}
$$
这一步对所有画法、所有带是确定的。

对原始单位代表 $z_p,l_i$，在行列式一的矩阵上极小化
$$
             \mathbb E_\mu\log|Az_p|+
                         \mathbb E_\nu\log|A^{-*}l_i| .           \tag{6}
$$
实数据可只取实矩阵。令 $R=\|A\|,\ T=\|A^{-1}\|$，两者至少为一。第一项在最大右奇异方向对应的带外，所取模至少 $R B^{-20}$，处处至少 $R^{-2}$。第二项对 $T$ 同理。故 (6) 至少为 $(1-o(1))\log(RT)-40\log B$。单位阵处为零，极小点存在且满足 $R,T\le B^{100}$。左乘无迹自伴矩阵的实指数作一阶变分，得 (1)。可取 $C=100$。此后即使换另一满足同样界的平衡标架，指定旗仍有 $\operatorname{tr}(XY)\le B^{4C}\tau^2$。因此 (2) 满足 1855 的两个条件，包括精度条件。

## 3　没有先假定策略能走完

使用带停时的 [1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main)。实际旗在任何一个已到达时刻违反 (3) 的总概率至多 $O(e^{-3w})$，直接用该篇的 $3w$。在每份记录上算截至终点至少失败一次的条件概率。它是非负鞅，且支配当时的坏旗后验质量。停止后保持不动。停在其首次超过 $e^{-w}$ 的时刻，总期望上界给出越界概率 $O(e^{-2w})$。所以除去此概率，每个时刻的当前坏旗质量至多 $e^{-w}$。第 2 节表明这时不能因 (1) 失败而停。

在 $E_0$ 中，最高度至多 $s_j\exp(O(M))$，由边缘上界和单旗质量下界得到。反复去掉度小于 $s_j e^{-K M}$ 的顶点，损失至多 $s_j^3\exp(O(M))\cdot s_j e^{-K M}\cdot s_j^{-4}\exp(O(M))$，取 $K$ 充分大即可。最后，给定历史，1855 的 $a_r+c_r$ 的条件期望是 $3\mathcal D/2$。故该篇的期望界给出 (4)。可选标架集合可限于行列式一的闭有界集，最大值取得。按历史逐步最大化后用 Markov 不等式即得最后的概率估计。$\square$

**信息量。** 若要走到 $t=4a\log m$，$0<a<1$ 固定，把停止概率估计中的 $w$ 取为 $3\log(2+L)$。提前停止造成的期望时间损失为 $o(1)$。故在这一时刻，旗、点、行所泄露的信息分别为 $4aL,3aL,3aL$，误差均为 $O(F)$。给出一个端点后关于另一个端点增加的信息为 $aL+O(F)$。所有读数都可以在精确与近似画法间随时切换。

---

<a id="english"></a>

# Repeatedly changing real or complex drawings while observing the same hidden flag

## 1. A common support

Assume (1) of [Note 1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english). Give any nonempty finite list of real or complex drawings, with repetitions allowed. Use common bounds $B\ge2(|P|+|Q|)/\omega$, $0<\omega\le1$. Affine data $(x_p,y_p),(s_i,b_i)$ have modulus at most $B$, with
$$
                   |y_p-s_ix_p-b_i|\le\tau=B^{-\omega(1)}
$$
on every flag. Zero error is allowed. In each row, every closed disk of radius $\omega$ contains at most $g=m^{o(1)}$ neighbor abscissae, and likewise for slopes in each pencil. A finite list of exact injective complex drawings admits these parameters in generic affine charts.

Use unit representatives for points and for the line normals proportional to $\overline{(-s_i,1,-b_i)}$. At each step choose any drawing based on the record, apply $A,A^{-*}$ and normalize again. Write $X_p,Y_i$ for the two orthogonal projectors. Require, with the current posterior,
$$
         \mathbb E X=\mathbb E Y,\qquad
                    \|A\|,\|A^{-1}\|\le B^C                         \tag{1}
$$
for the absolute constant below. Use
$$
           U_p=\sqrt{3/2}(X_p-I/3),\qquad
           V_i=\sqrt{3/2}(Y_i-I/3)                                 \tag{2}
$$
in the eight-dimensional real space of traceless Hermitian matrices, including for real drawings. Take any orthonormal basis and perform (3) of [Note 1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english) with $d=8$. Stop if any drawing lacks a transformation as in (1). Choices among available transformations can also depend on the record.

**Theorem 1.** Fix $0<\epsilon<1$. Use $L,F,q,t_j,J,s_j,w,M$ of Note 1855, with $w\to\infty$. With probability $1-O(e^{-w})$ all $J$ steps can be completed. On the same event each posterior along the path puts mass at least $1-e^{-w}$ on flags satisfying
$$
 \lambda_j(p,i)=s_j^{-4}\exp(O(M)),\qquad
           \mu_j(p),\nu_j(i)=s_j^{-3}\exp(O(M)).                    \tag{3}
$$
At every such time one can retain at least $1-2e^{-w}$ of the posterior mass with all active degrees $s_j\exp(O(M))$. Here $s_j\ge m^\epsilon$ and all logarithmic errors are $o(\log s_j)$. This extraction is for analysis. Observations continue on the original support.

For the current choice put
$$
 \mathcal D=\mathbb E_p\|\mathbb E[Y\mid p]-(I-X_p)/2\|_{\rm F}^2
         +\mathbb E_i\|\mathbb E[X\mid i]-(I-Y_i)/2\|_{\rm F}^2 .
$$
Then
$$
                     \mathbb E\sum_{\text{executed steps}}q\mathcal D
                                       \le C_1 F.                  \tag{4}
$$
In particular the policy can maximize this deviation over **all drawings and all allowed frames** at each step. For this policy a uniformly sampled scheduled step is reached with (1) available for every drawing and $\mathcal D\le\eta$ for every such choice, with probability at least
$$
                    1-O(e^{-w})-O_\epsilon(F/(\eta L)).
$$
One may take $\eta\to0$ with $F/L=o(\eta)$. The simultaneous bounds concern mean squares and allow exceptions on individual neighborhoods.

## 2. Balancing both sides under the posterior

Suppose the flags $E_0$ satisfying (3) have mass at least $1-e^{-w}$. Each side uses at most $s_j^3\exp(O(M))$ labels on $E_0$. In any original drawing consider points within sine distance $B^{-20}$ of a fixed complex projective line with unit normal $h$. If a row has more than $g$ such $E_0$ neighbors, two have abscissae more than $\omega$ apart. The sine between their unit representatives is at least $\omega/(9B^2)$. Their inner products with $h$ and with the row normal have modulus at most $B^{-20}+\tau$. Projecting onto their span gives projective distance $O(B^2(B^{-20}+\tau)/\omega)$ between the two normals. Recovering slopes in the chart of second component one costs $O(B^2)$. All such rows therefore have slopes of diameter less than $\omega$, and each point uses at most $g$ of them. Each remaining row contributes at most $g$ flags of $E_0$ in the strip. The dual argument works for row normals. By the flag mass bound, any such strip on either side has marginal mass at most
$$
                  e^{-w}+g\,s_j^{-1}\exp(O(M))=o(1).                \tag{5}
$$
This is deterministic for all drawings and strips.

For the original unit representatives $z_p,l_i$, minimize over determinant-one matrices
$$
                 \mathbb E_\mu\log|Az_p|+
                    \mathbb E_\nu\log|A^{-*}l_i| .                 \tag{6}
$$
Real matrices suffice for real data. Write $R=\|A\|$, $T=\|A^{-1}\|$, both at least one. In the first term the norm is at least $R B^{-20}$ off the strip perpendicular to a top right singular vector and at least $R^{-2}$ everywhere. Similarly use $T$ in the second term. Thus (6) is at least $(1-o(1))\log(RT)-40\log B$. Its value at the identity is zero. A minimizer exists with $R,T\le B^{100}$. Vary on the left by exponentials of traceless self-adjoint matrices to get (1). Take $C=100$. Even for any other balancing matrix with these bounds we have $\operatorname{tr}(XY)\le B^{4C}\tau^2$ on flags. Hence (2) satisfies both conditions of Note 1855.

## 3. Justifying the stopping rule

Apply [Note 1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english) with stopping and parameter $3w$. The sampled flag ever violates (3) with probability at most $O(e^{-3w})$. Given each record, take the conditional probability of a violation at some time through the end. This nonnegative martingale dominates the present bad flag mass. Keep it constant after stopping. Stopping the martingale when it first exceeds $e^{-w}$ bounds the probability of such a crossing by $O(e^{-2w})$. Outside this event every posterior has the required good mass. Section 2 then prevents stopping for lack of a transformation.

On $E_0$, the upper degree bound follows from the upper marginal and lower flag bounds. Iteratively removing vertices of degree less than $s_j e^{-KM}$ costs at most $s_j^3\exp(O(M))\cdot s_j e^{-KM}\cdot s_j^{-4}\exp(O(M))$. Take a sufficiently large $K$. Finally the conditional expectation of $a_r+c_r$ in Note 1855 given the record and choice is $3\mathcal D/2$. This proves (4). The frame search can use a closed bounded set of determinant-one matrices, so a maximum exists. Maximize at each step and apply Markov's inequality. $\square$

**Information.** To reach $t=4a\log m$, $0<a<1$ fixed, take $w=3\log(2+L)$. Early stopping costs $o(1)$ in expected time. The flag, point and row informations are $4aL,3aL,3aL$ up to $O(F)$ each. Given one endpoint, the additional information on the other is $aL+O(F)$. All choices may switch freely between approximate and exact drawings.
