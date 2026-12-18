# 597　同时在长行和行束上作一次插值

2026-12-18 · [English proof](#english) · [一个横距分位数管两个方向](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main) · [只动高度的原判据](573_only_constantly_many_small_singular_directions_under_row_spread.md#main)

<a id="main"></a>

## 1　让两个坐标同时动

把标号和行作为二部图的两侧，分别记为 $U,V$，边集为 $E$，大小分别为 $N,J,I$，$I>0$。设有固定 $0<\alpha,\beta<1$，$\alpha+\beta>1$。将顶点数和边数都按相应总量归一化。对任意 $A\subseteq U,B\subseteq V$ 要求
$$
      \frac{|E\cap(A\times B)|}I
                    \le (|A|/N)^\alpha (|B|/J)^\beta .             \tag{1}
$$
在两侧给 $x_u,s_i\in[0,1]$，不要求这些数各自互异。给 $0<\omega\le1$ 和固定的充分小 $\delta>0$。要求

* 每条行中，任意至少 $\delta$ 比例的标号的 $x$ 跨度至少为 $\omega$；
* 每个标号的行束中，任意至少 $\delta$ 比例的行的 $s$ 跨度至少为 $\omega$。

设未知量为 $v=((X_u,Y_u)_u,(A_i,B_i)_i)$。定义矩阵
$$
                (Mv)_{ui}=Y_u-s_i X_u-A_i x_u-B_i
                          \qquad((u,i)\in E).                     \tag{2}
$$
这是同时改变点坐标和直线参数时，关联方程 $y_u-s_i x_u-b_i=0$ 的微分。令 $f_{ui}=Y_u-s_i X_u$。在同点行束中它对 $s_i$ 仿射，在每条行内则以残差 $Mv$ 逼近 $x_u$ 的仿射函数。

**定理 1。** 对每个固定 $0<\eta<1$，可取 $\delta_0>0,C$ 只依赖 $\alpha,\beta,\eta$。当 $0<\delta\le\delta_0$ 时，记
$$
          \epsilon=(16/\omega)^{-C(1+\log\log(4(N+J)))} .
$$
若 $v\ne0$ 且 $\|Mv\|_\infty\le\epsilon\|v\|_\infty$，则
$$
            \#\{(u,i)\in E:|f_{ui}|\le\epsilon\|v\|_\infty\}
                                    <\eta I .                     \tag{3}
$$
只用关联位置处的投影值判断小量。$x$ 和 $s$ 仅在各自的另一侧出现。

<a id="choose"></a>

## 2　怎样保留几乎整张表

先记录取得 (1) 的办法。在 [596 式 (1)](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main) 的等长表上，先任意删去不超过 $\xi Jm$ 条关联。允许删整条行或整束，原始 $N,J,m$ 暂作分母。

**引理 2。** 给定固定 $\zeta>0$，可取固定的 $\alpha,\beta$ 如上及 $\xi>0$，仅依赖 $p,G,\zeta$。在余图中限制两侧顶点后，按新总数满足 (1)，且两侧顶点和关联各保留原来的至少 $1-\zeta$。新图中各标号度数至少为 $\alpha I_{\rm new}/N_{\rm new}$，各行长度至少为 $\beta I_{\rm new}/J_{\rm new}$。

**证明。** 取 $1<c<p$，$\gamma>G$ 充分大，令 $\alpha=c/\gamma,\ \beta=1-1/\gamma$。给两侧占比 $a,b>0$，把余图在这两侧之间的原始关联占比记为 $z$。在所有这样的选择中最大化 $z/(a^\alpha b^\beta)$。由再次取子集可知入选图有 (1)。删去单个顶点并用 $1-(1-t)^\alpha\ge\alpha t$，得标号最小度数，行侧相同。

全图给比值至少 $1-\xi$。在删前的原行上，记标号子集占本行的比例为 $t_i$，用 596 式 (1) 积分得
$$
             \frac1J\sum_i t_i^\gamma
                   \le \frac{\gamma}{\gamma-G} a^p .
$$
由 Hölder，$z\le b^{1-1/\gamma}(\gamma a^p/(\gamma-G))^{1/\gamma}$。故入选时
$$
           a^{p-c}\ge (1-\xi)^\gamma(1-G/\gamma),\qquad
           b\ge(1-\xi)^\gamma a^c ,
$$
第二式使用 $z\le b$。先增大 $\gamma$ 再减小 $\xi$，得到 $a,b,z\ge1-\zeta$。$\square$

因此可先确定 $\alpha,\beta$ 和所需的极小 $\delta$，再在原表上用 596 删除坏行束。取该篇定理 1 的 $\eta$ 小于 $\delta\alpha(1-\zeta)$，则任何保留下来的新行束都有要求的跨度。行内同理由 $\rho\le\delta\beta(1-\zeta)$ 保证。这一步选择参数没有循环依赖。

<a id="propagate"></a>

## 3　两侧交替增长

回到定理 1。把一批行整条标出。把至少有 $\delta$ 比例邻行已标的标号整束标出，再把至少有 $\delta$ 比例标号已标的行整条标出，始终保留先前标记。设前后行占比为 $b,b'$，中间标号占比为 $a$。两步中分别有至多 $\delta I$ 条边从旧行到未标标号、从已标标号到新行之外。由 (1) 和上述最小度数，
$$
   (\alpha-\delta)(1-a)\le (1-a)^\alpha(1-b)^\beta,\qquad
   (\beta-\delta)(1-b')\le(1-a)^\alpha(1-b')^\beta.                 \tag{4}
$$
第一式例如用未标标号至少 $1-\delta$ 比例的邻行在旧行之外，且 $\alpha(1-\delta)\ge\alpha-\delta$。记 $q=\beta/(1-\alpha)>1,\ t=\alpha/(1-\beta)>1$，于是
$$
             1-a\le C_1(1-b)^q,\qquad
             1-b'\le C_1(1-a)^t .                                 \tag{5}
$$
故从 $b$ 足够接近一开始，再用 $O_{\alpha,\beta}(1+\log\log(4J))$ 轮即有 $b=1$。

从固定 $b_0>0$ 到这最后一段只用常数轮。事实上
$$
  1\le a^\alpha b^\beta+(1-a)^\alpha(1-b)^\beta+2\delta+(b'-b)^\beta .
                                                                    \tag{6}
$$
前两项计两块对角部分，交叉边除上述两项损失外只需支付新添行。前两项之和至多
$$
             (b^q+(1-b)^q)^{1-\alpha}
$$
，这是 Hölder。它在任何 $[b_0,1-b_1]$ 上严格小于一，故 $\delta$ 够小时每轮的增量有正常数下界。

<a id="values"></a>

## 4　传递数值

设 $\|v\|_\infty=1$。若有 $\eta I$ 条边的 $|f_{ui}|$ 不超过 $\epsilon$，则达到本行 $\delta$ 比例的行至少承载 $(\eta-\delta)I$ 条边，由 (1) 其行占比至少 $(\eta/2)^{1/\beta}$。用此数作 $b_0$。

在一条达到门槛的行上，若已知的 $|f|$ 至多 $T\ge\epsilon$，取两个相距至少 $\omega$ 的横坐标。仿射函数 $A_i x+B_i$ 在两处的绝对值至多 $2T$，故 $|A_i|\le4T/\omega,\ |B_i|\le6T/\omega$，本行所有 $|f|$ 至多 $8T/\omega$。在达到门槛的行束上，$Y_u-sX_u$ 是精确仿射函数，交换 $s,x$ 可用同一估计。每个半步将门槛乘 $16/\omega$ 即够。按第 3 节的轮数并在最后再传一次到标号侧，取 $C$ 足够大就使所有未知量绝对值都小于一，矛盾。$\square$

<a id="english"></a>

## English proof

**Theorem.** Consider a bipartite incidence graph with $N$ labels, $J$ rows and $I>0$ edges. Assume (1) for all two-sided restrictions with $0<\alpha,\beta<1$ and $\alpha+\beta>1$. On the two sides assign abscissae $x_u$ and slopes $s_i$ in $[0,1]$. Each $\delta$ fraction of a row spans at least $\omega$ in $x$, and each $\delta$ fraction of the rows incident to one label spans at least $\omega$ in $s$. For any fixed $\eta>0$ sufficiently small $\delta$ and sufficiently large $C$ depending only on $\alpha,\beta,\eta$ give (3) under the residual hypothesis of Theorem 1. Matrix (2) is the differential of the incidence equations with both sides moving.

**Selection lemma.** Start from (1) in [596](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#english), with equal row length $m$. For fixed $\zeta>0$ choose $\alpha,\beta$ as above and $\xi>0$, depending only on $p,G,\zeta$. After deleting any $\xi Jm$ or fewer edges, restrict both vertex sets to meet the present (1) while keeping a $1-\zeta$ fraction of each original side and of the edges.

Indeed take $1<c<p$, $\gamma>G$ large, $\alpha=c/\gamma,\ \beta=1-1/\gamma$. Maximize $z/(a^\alpha b^\beta)$ for retained label, row and edge fractions $a,b,z$ measured against the original graph. Further restriction proves (1). In the new graph all label degrees are at least $\alpha$ times their new average and row lengths at least $\beta$ times theirs, by removing one vertex. These minimum bounds also hold whenever (1) holds.

The maximum is at least $1-\xi$. For the selected labels let $t_i$ be their fraction in each original row. Integrating the original density bound gives $\sum_i t_i^\gamma/J\le\gamma a^p/(\gamma-G)$. Hölder gives $z\le b^{1-1/\gamma}(\gamma a^p/(\gamma-G))^{1/\gamma}$, and $z\le b$. Thus $a^{p-c}\ge(1-\xi)^\gamma(1-G/\gamma)$ and $b\ge(1-\xi)^\gamma a^c$. Taking $\gamma$ large, then $\xi$ small gives $a,b,z\ge1-\zeta$. One can therefore choose the exponents and the small spread fraction first, then remove exceptional pencils using 596 at a threshold below $\delta\alpha(1-\zeta)$ times the original mean degree.

**Propagation.** Start with a positive fraction $b_0$ of marked rows. Mark each label with a marked $\delta$ fraction among its incident rows, then each row with a marked $\delta$ fraction of its labels. Keep previous marks. For consecutive marked row fractions $b,b'$ and intermediate marked label fraction $a$, the minimum degrees and (1) give (4) on the unmarked sets, hence (5) with both exponents bigger than one. Once $b$ is sufficiently close to one this gives all rows after $O(1+\log\log(4J))$ rounds. On the intervening compact interval use (6). Its first two terms sum to at most $(b^q+(1-b)^q)^{1-\alpha}<1$ by Hölder, where $q=\beta/(1-\alpha)$. Each cross term costs at most $\delta$ apart from edges of added rows costing $(b'-b)^\beta$. Hence there is constant progress for small enough $\delta$.

Normalize the unknowns to sup norm one. If the projection values $f_{ui}=Y_u-s_iX_u$ have magnitude at most $\epsilon$ on $\eta I$ edges, rows reaching a $\delta$ fraction carry at least $(\eta-\delta)I$ edges. By (1) take $b_0=(\eta/2)^{1/\beta}$. In any qualifying row with known bounds $|f|\le T$ and $T\ge\epsilon$, the affine function $A_i x+B_i$ has magnitude at most $2T$ at two abscissae at least $\omega$ apart. Both coefficients and every $|f|$ in this row are at most $8T/\omega$. At a label the same argument applies to $Y_u-sX_u$ without any residual. Multiply the threshold by $16/\omega$ per half round and finish at the labels. Taking $C$ large enough in $\epsilon=(16/\omega)^{-C(1+\log\log(4(N+J)))}$ forces every unknown below one, a contradiction. $\square$
