# 1360　按父子熵差分别支付小损失和小保留率

2026-12-24 UTC · 手册第 2 问 · [条件区间和共同权重](1349_a_single_reweighting_controls_conditional_scale_losses_in_both_coordinates.md#main) · [分支](1351_deterministic_branch_depth_and_the_two_integer_packing_bounds.md#tree) · [待去掉的对数](1352_internal_prefix_lines_and_the_exact_packing_staircases_away_from_their_jumps.md#threshold) · [English proof](#english)

<a id="main"></a>

## 1　三种门槛共用一组权重

给 $M\ge2$ 个标号对 $(a_i,b_i)$，$u\ge4,\ \theta=e^{-u},\ V=\log(2M)$。用 1349 式 (1) 的损失 $A_i^{(t)}(j)$、$B_i^{(t)}(j)$，其值在 $[0,1)$ 内。可取同一组概率权重 $p_i\ge1/(2M)$，使下列各行同时成立。其中 $D$ 可取 $A$ 或 $B$，对所有 $i$ 及整数 $t\ge1$ 都有
$$
 \begin{aligned}
  \#\{j:D_i^{(t)}(j)\ge\theta\}
                  &\le C(t+1)^3 V/(u\theta),\\
  \#\{j:D_i^{(t)}(j)\ge\sqrt\theta\}
                  &\le C(t+1)^3 V/(u\sqrt\theta),\\
  \#\{j:1-D_i^{(t)}(j)\le\sqrt\theta\}
                  &\le C(t+1)^3 V/u .
 \end{aligned}                                                       \tag{1}
$$
每次用 (1) 时只固定一个 $u$。权重可依赖 $u$。

<a id="entropy"></a>

## 2　在同一父格按熵支付

给固定权重和第一坐标的父格 $P$，分成若干子格 $Q$，忽略零质量格。概率在本节按 $P$ 归一化，记 $q=p(Q)/p(P)$。对 $i\in Q$，$T_i$ 为第二坐标上所有含 $b_i$ 的区间内，条件在 $P$ 时来自 $P\setminus Q$ 的最大比例。由 1349 第 2 节的二重覆盖，对于 $0<\lambda<1$，
$$
 \frac{p\{i\in Q:T_i\ge\lambda\}}{p(P)}
       \le\min\left(q,\ \frac{2(1-\lambda)}{\lambda}(1-q)\right).
                                                                     \tag{2}
$$
事实上每个见证区间中，$Q$ 的质量至多为余部质量乘 $(1-\lambda)/\lambda$，只需覆盖这些 $Q$ 中的标号。没有把区间内的全部质量计入左边。

记 $H(q)=q\log(1/q)+(1-q)\log(1/(1-q))$，端点按连续性定义。给 $0<\delta\le e^{-2}$，取连续函数 $\psi_\delta$，在 $[0,\delta/2]$ 上为零、在 $[\delta,1]$ 上为一，中间线性。以下两种代价有界：
$$
 \begin{split}
 \delta\log(1/\delta)
   \sum_{i\in Q}\frac{p_i}{p(P)}\,\psi_\delta(T_i)
       &\le C H(q),\\
   \sum_{i\in Q}\frac{p_i}{p(P)}\log\frac{1}{1-T_i}
       &\le C H(q).
 \end{split}                                                         \tag{3}
$$
当 $q=1$ 时两项全零。第一式在 $q\le1/2$ 时用总质量 $q$。若 $q>1/2$，写 $r=1-q$。由 (2)，左式至多 $\log(1/\delta)\min(\delta,4r)$。在 $r<\delta$ 时用 $4r\log(1/r)$，在 $\delta\le r\le1/2$ 时用 $\delta\log(1/\delta)\le C r\log(1/r)$。第二式取 $r=1-q$，借 (2) 按对数损失积分，得
$$
  \int_0^\infty\min\{q,2r/(e^s-1)\}\,ds
      =q\log(1+2r/q)+2r\log(1+q/(2r))\le 2H(q).
$$
最后用 $(1+r/q)^2\ge1+2r/q$ 以及 $1+q/(2r)\le1/r$。

按同一父格的全部孩子求和，
$$
                   \sum_Q H(q)\le C\sum_Q q\log(1/q).               \tag{4}
$$
对 $q\le1/2$，余项 $(1-q)\log(1/(1-q))\le q$。唯一可能的重孩子的余项 $r\log(1/r)$ 至多为所有轻孩子的 $q\log(1/q)$ 之和。这样避免了在每一次分支都支付 $\log M$。

<a id="weights"></a>

## 3　沿格子树求和并同时化

对损失 $D$ 定义
$$
   G(D)=\theta u\,\psi_\theta(D)
        +\tfrac12\sqrt\theta\,u\,\psi_{\sqrt\theta}(D)
        +\log(1/(1-D)).
$$
该函数非降且连续。按 1349 的三套格，用第 $j+6$ 层父格与第 $j-t-3$ 层子格同时夹住外区间和内区间。因 $D_i^{(t)}(j)\le T_i$，(3)–(4) 给出父格费用上界
$$
                 C\sum_{Q\subset P} p(Q)\log(p(P)/p(Q)).
$$
每套格、每个模 $t+9$ 的层号类内，沿每个标号的路径，父子质量比的对数之和至多 $\log(2M)$。故
$$
   \sum_i p_i \sum_j
       (G(A_i^{(t)}(j))+G(B_i^{(t)}(j)))\le C(t+9)V .
$$
再对 $t$ 以 $(t+1)^{-3}$ 求和，记第 $i$ 个标号的总损失为 $F_i$。固定 $t$ 时只有有限多个可能非零的档号，权重下界及加权和界给出一致收敛。故 $F_i$ 连续。以 $\overline F=\sum p_i F_i\le CV$ 作 1349 的自映射
$$
                p_i\longmapsto
                    \frac1{2M}+\frac{p_i(1+F_i)}{2(1+\overline F)}.
$$
在 Brouwer 不动点 $F_i\le1+2\overline F$。用三个加项在所列门槛上的下界即得 (1)。$\square$

同一论证若只用 $G(D)=\log(1/(1-D))\ge D$，还可把 1349 式 (2) 右侧的 $\log^2(2M)$ 改成 $\log(2M)$。第 1 节单列三种门槛，是因为第二行与第三行在同一分支上承担的作用不同。

<a id="english"></a>

## English proof

Use the conditional losses of 1349. For each fixed $u\ge4$ there are common weights at least $1/(2M)$ giving (1) at every label and every scale width $t$. In a parent cell $P$ of the first coordinate and child $Q$, put $q=p(Q)/p(P)$, $r=1-q$. For labels in $Q$ let $T_i$ be the largest fraction from outside $Q$ in an interval of the second coordinate containing the label, conditioned on $P$. A minimal cover by witness intervals has multiplicity at most two. Within each witness the mass in the child is at most $(1-\lambda)/\lambda$ times the complementary mass. Thus the fraction of the parent in $Q$ with $T_i\ge\lambda$ is at most $\min(q,2r(1-\lambda)/\lambda)$.

For $0<\delta\le e^{-2}$ use the continuous ramp from zero at $\delta/2$ to one at $\delta$, constant outside. The child contribution to its parent average times $\delta\log(1/\delta)$ is $O(H(q))$, where $H$ is binary entropy. For $q\le1/2$ use the mass $q$, otherwise use $\min(\delta,4r)\log(1/\delta)$ and split at $r=\delta$. Integrating the tail of $-\log(1-T_i)$ gives $q\log(1+2r/q)+2r\log(1+q/(2r))\le2H(q)$. The sum of the binary entropies of all children is at most a constant times their partition entropy: bound the complementary terms by $q$ for light children and pay the heavy child's complementary term by all light children together.

Use $G$ of Section 3 at $\theta=e^{-u}$ and $\sqrt\theta$. In the three grids of 1349 the conditional loss is bounded by the appropriate $T_i$. Within each residue class of levels modulo $t+9$ the parent-to-child log mass ratios telescope to at most $\log(2M)$ on each path. This proves the weighted average bound $C(t+9)\log(2M)$. Summing with factors $(t+1)^{-3}$ gives continuous losses $F_i$ by uniform convergence on the truncated simplex. At the fixed point of the displayed self-map every $F_i$ is at most $1+2\overline F$. The three terms of $G$ give (1). $\square$
