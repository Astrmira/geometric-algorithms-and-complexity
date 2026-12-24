# 1333　扰动早期点后重选任意实直线，精确关联仍有双对数幂亏损

2026-12-24 UTC · 手册第 2 问 · [两次增长](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth) · [短区间](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [各段出现次数](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#critical) · [历史带界](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [域次数与高度](1332_simultaneous_degree_and_height_bounds_with_a_vanishing_density.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只限制点，不限制直线

沿用 1311 的反设。若一般平面凸集弱网对每个固定 $\xi>0$ 都没有 $O(R^{3/2-\xi})$ 上界，就取该篇的早期点列与中段 $W$。点的原位置写成 $p_v=(x_v,Y_v)$，原行长参数为 $m$，早期点线总数 $n=m^{3+o(1)}$。$\omega$ 是同时用于横向与方向的短区间长度，必要时缩小固定倍数。置
$$
        B=2n/\omega,\qquad \rho=H_- B^{-10},\qquad
        H_-=\min_{i\in W}H_i,\quad H_+=\max_{i\in W}H_i .
$$
由 1311 式 (3)，$\rho$ 仍远大于早期误差 $\tau$ 乘 $B$ 的任何固定次幂。

**定理 1。** 有绝对 $\gamma>0$。对每个固定 $\delta>0$，下列结论对充分大的 $m$ 一致成立。任取 $N\ge m^{2+\delta}$ 个早期标号，分别在最大范数下移动至多 $\rho$，得到互异实点。任取 $J$ 条互异实直线，记
$$
          I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\quad M=\max(I/N,I/J).
$$
若 $a\ge(\log(2M))^{2500}$，则点线间的**全部精确关联**数满足
$$
             \#\{(v,i):p'_v\in L_i\}<
                          I\,\lceil\log\log(2M)\rceil^{-\gamma}.    \tag{1}
$$
特别地，$N,J=m^{3+o(1)}$ 时条件自动满足。这里允许换掉原先所有直线、改变斜率与关联关系。这个结论不适用于用 $\tau$ 容差计算的关联。

<a id="small"></a>

## 2　任意大子集同时含有两种行列式

更一般地，任取至少 $m^{2+\delta}$ 个标号和上述扰动，甚至允许复扰动。以下所有仿射点均补一个末分量一。记 $[u v w]$ 为三列齐次向量的行列式。我们要在这些标号中选出四点标架与另一组三点，使
$$
 \begin{aligned}
    &\text{标架每个三阶子式的模}\ \ge\omega^3/2 ,\\
    &\omega H_-/64\le |[u v w]|\le H_+ .                           \tag{2}
 \end{aligned}
$$
两组可以共享标号。

**中段三点。** 每个标号在 $W$ 有至少 $m^{1-o(1)}$ 次指定出现。令 $t$ 为这些次数最小值的一半向下取整。对每个标号丢去本段前 $t$ 次出现，历史保留。总共至少余 $m^{3+\delta-o(1)}$ 次出现，而 $W$ 只有至多 $m^{3+o(1)}$ 行。因此有一行留下至少 $m^{\delta-o(1)}$ 项。各项均有 $t=m^{1-o(1)}$ 次高度至少 $H_-$ 的历史。任取竖直半宽 $H_-/16$ 的仿射带，由 951 第 1 节的历史带界，带内至多有 $m^{o(1)}$ 个这些标号。正纵向缩放、剪切和平移不改变此断言。

该行横向两端相距至少 $\omega$。因为 953 定理 2 的指定项在中段也有短区间计数，按 954 取对角序列时上限为 $m^{o(1)}$。取横向两端的连线及其半宽 $H_-/16$ 的带，选一项在带外，得未扰动三点行列式的模至少 $\omega H_-/16$。另由本行自身的半宽 $H_i/100$ 仿射带及横坐标在 $[0,1]$，此模至多 $H_+/50$。

**早期四点。** 在早期表上只留上述标号及其指定关联，总数也至少为 $m^{3+\delta-o(1)}$。舍去不足 $m^{\delta/2}$ 项的行，损失至多 $m^{3+\delta/2+o(1)}$。有一个保留标号 $v_0$ 仍接至少 $m^{1-o(1)}$ 条长行，这里用总数至少是所选标号数乘 $m^{1-o(1)}$。在此线束选两行使斜率相差至少 $\omega$，因为短方向区间中至多有 $m^{o(1)}$ 行。在每一行再选两个标号，使两个横坐标彼此及到 $x_{v_0}$ 的距离都至少为 $\omega$，也只用短区间界。两行的选择互异，因为共同标号若还有一个横距至少 $\omega$，两行的斜率差至多 $4\tau/\omega$，不可能。

将后选四点的纵坐标分别替换成过 $p_{v_0}$ 的相应斜率直线上的纵坐标，每次改变至多 $2\tau$。四点任取三点，其中有两个来自同一行。行列式的模等于这两个点的横距、另一点到中心的横距及斜率差之积，至少为 $\omega^3$。

回到实际扰动。所有原点横坐标在 $[0,1]$，纵坐标为 $O(n)$。每个上述仿射行列式的变化至多 $O(n(\rho+\tau))$。由 1311 式 (3) 和 $\min_F H_i\le m^{O(1)}$，有 $H_+ B^C\le 2^{-m^{1-o(1)}}$ 对每个固定 $C$ 成立。故变化既为 $o(\omega^3)$，也是 $o(\omega H_-)$。这给出 (2)。

<a id="height"></a>

## 3　只需七个点的代数信息

**引理 2。** 若有任意射影变换把第 2 节所选的全部点送到次数为 $D$ 的数域中的点，且变换后它们的射影高度都至多 $h$，则
$$
                             D(1+h)\ge m^{1-o(1)}.                 \tag{3}
$$
甚至只要求其中按 (2) 选出的至多七个点满足条件。若只有每个点的两个归一坐标各自次数不超过 $d$，也有 $d^{14}(1+h)\ge m^{1-o(1)}$。

**证明。** 用 (2) 的四点按次序归一到三个坐标点及 $(1,1,1)$。具体地，设前三列是矩阵 $V$，第四列为 $p$，则变换可取
$$
                     C=\operatorname{diag}(V^{-1}p)^{-1}V^{-1}.
$$
由 (2)，$\|C\|,\|C^{-1}\|\le B^{O(1)}$。三点变换后各除以自身最大模的一个分量，所得行列式 $z$ 满足
$$
                         0<|z|\le B^{O(1)} H_+
                                        \le 2^{-m^{1-o(1)}}.       \tag{4}
$$
因为齐次向量原范数至少一，所除分量的倒数也有 $B$ 的幂界。

若先施任意共同射影变换，再用同四点及同三个归一分量，得到的 $z$ 不变。故它是所称数域中的数，标量高度 $h_0(z)\le C_1(1+h)$。这只用常数次的有理运算，每个输入点可以先除以非零分量。由 1324 的乘积公式，指定嵌入处 $-\log|z|\le D h_0(z)$。结合 (4) 得 (3)。若各归一坐标只有单独次数界，至多十四个数的合成域次数至多为 $d^{14}$。$\square$

<a id="apply"></a>

## 4　任意重新选取的精确点线关联

假定 (1) 失败。$a\ge1$ 给 $M\le N\le M^3$，故 $M$ 与 $m$ 的对数互为固定倍数以内。用 1332，取 $\gamma$ 为该篇的指数，得至少 $I/T$ 次指定关联，其中 $T=\lceil\log\log(2M)\rceil$。在共同标架中删去高度超过 $4(\log(2M))^{59000}$ 的顶点，还保留至少 $3I/(4T)$ 次。设所留点数为 $xN$。由 1303，
$$
                  3/(4T)\le C(x^{2/3}+2/a),
$$
故 $x\ge cT^{-3/2}$。于是仍有至少 $m^{2+\delta/2}$ 个标号。用引理 2，改用 $\delta/2$，共用的域次数和高度均只有 $m^{o(1)}$，与 (3) 矛盾。定理得证。$\square$

这是对弱网反设所产生点集的必要条件。若原指定关联只有 $I m^{-o(1)}$ 的下界，它可以比 (1) 的右边还小。还有一个独立差距：把原点放在真实细带里并没有给出经过微移点的精确直线。

<a id="english"></a>

## English proof

Assume no fixed power saving over $3/2$ for general planar weak nets and use the points of 1311. Put $B=2n/\omega$ and $\rho=H_- B^{-10}$. For each fixed $\delta>0$, take any $N\ge m^{2+\delta}$ labels and move each point by at most $\rho$ in the maximum norm. For distinct resulting real points and any $J$ distinct real lines, set $I=(NJ)^{2/3}$, with $a,M$ the smaller and larger of $I/N,I/J$. If $a\ge(\log(2M))^{2500}$, the exact incidence count satisfies (1) for an absolute $\gamma>0$. No relation to the original lines is required.

Each selected label occurs $m^{1-o(1)}$ times in $W$. Discard the first $t$ uses per label there, with $t$ half the minimum count rounded down. A row has at least $m^{\delta-o(1)}$ remaining uses since there are at most $m^{3+o(1)}$ rows. The history bound in 951 with half-width $H_-/16$ allows at most $m^{o(1)}$ such uses in any affine band of this width. The short-interval bound in 953 and 954 makes the horizontal span at least $\omega$. Use the two extremes and one point outside the band about their chord. The affine determinant has magnitude at least $\omega H_-/16$ and at most $H_+/50$ by the row band.

Keep the same labels in the early table. Removing rows shorter than $m^{\delta/2}$ costs at most $m^{3+\delta/2+o(1)}$ flags out of at least $N m^{1-o(1)}$. Some center still meets $m^{1-o(1)}$ rows. Choose two with slopes separated by $\omega$, then on each two points with abscissae separated from one another and the center by $\omega$. This uses the two short-interval bounds. Placing the four points on the corresponding lines through the center changes ordinates by at most $2\tau$. Each minor is then at least $\omega^3$ in magnitude by the product formula for a triangle on two lines. All determinant errors are $O(n(\tau+\rho))=o(\min(\omega^3,\omega H_-))$ by (3) of 1311. This gives (2), also for complex perturbations.

Normalize the four points by the matrix in Section 3. It and its inverse have norms at most $B^{O(1)}$. For the other triple divide each transformed vector by a largest component. The resulting nonzero determinant satisfies (4). It is unchanged by any prior common projectivity and uses only the seven points. In any common chart over a degree-$D$ field with heights at most $h$, it has scalar height $O(1+h)$, so the product formula gives (3). Separate degrees at most $d$ for each of the two normalized coordinates per point suffice with $D=d^{14}$.

If (1) failed, apply 1332 and discard vertices above four times its height bound. At least $3I/(4T)$ incidences remain for $T=\lceil\log\log(2M)\rceil$. By 1303 this uses at least $cNT^{-3/2}$ points, hence at least $m^{2+\delta/2}$ since $M\le N\le M^3$. Their degree and height bounds are both $m^{o(1)}$, contradicting (3). This does not bound the count of approximate incidences. $\square$
