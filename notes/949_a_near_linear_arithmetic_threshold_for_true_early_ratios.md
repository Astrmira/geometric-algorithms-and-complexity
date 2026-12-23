# 949　真实早期行的局部比例需要近线性的有理高度指数

2026-12-23 · [多层恢复](948_recovering_all_early_heights_from_subpower_many_real_sites.md#main) · [谱隙](748_three_small_singular_values_for_row_interpolation.md#main) · [两个真实增长间隙](751_a_single_positive_singular_direction_carries_all_late_errors.md#late) · [共同表](758_retaining_two_spread_parameters_and_the_five_time_intervals.md#main) · [Q4542](../experiments/handbook_20261223/sources/Q4542.md) · [Q4544](../experiments/handbook_20261223/sources/Q4544.md) · [核验](../experiments/handbook_20261223/anchored_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　适用范围

假定 750、751、758 的近临界早期表和两段真实晚期见证存在。例如，若平面一般凸集弱网没有任何固定幂次的 $O(R^{3/2-\delta})$ 改进，则这些笔记给出这样一列必要实例。沿用 $m,Q=8/w,B_0=m^{1-o(1)},\tau,\tau_1,n$。$n$ 为早期两侧顶点总数。对固定 $0<\gamma<1$、$0<\lambda<10$，记
$$
                  b=m^{1-\gamma},\qquad
                  \eta=Q^{(10-\lambda)B_0}\tau.                   \tag{1}
$$
称一个数有短有理近似，如果它与某个分子绝对值、正分母均不超过 $Q^b$ 的有理数之差至多 $\eta$。这里比较的是指数 $b$，并未把 $Q$ 或横坐标的实际位数当成有理分母。

**定理 1。** 在上述真早期表中，可以选出 $m^{4-o(1)}$ 个互不共用关联的三点读法 $(i,z,a,c)$，满足 $|x_a-x_c|\ge w$，且
$$
                        \frac{x_z-x_a}{x_c-x_a}                  \tag{2}
$$
没有短有理近似。还可取 $m^{3-o(1)}$ 个读法，两两无公共行、无公共标号。对三点只要求在同一行，允许 $z$ 在两端以外。

**定理 2。** 预先给每一行 $i$ 指定一个非恒定实分式线性坐标 $t_i(x)$，其分母 $D_i(x)$ 在实际区间上为正，在各实际位置上的最大最小比至多 $\kappa$。要求 $\log_Q\kappa=o(B_0/(1+\log\log(4n)))$。仍有上述两种规模的互不重用结论，此时每个见证可以是下列任一类。

* 在该行自己的 $t_i$ 坐标中计算的 (2) 没有短有理近似。横距仍按原始 $x$ 检查。
* 真早期关联图有一条长度至多 $C(1+\log\log(4n))$ 的简单圈 $u_0,i_1,u_1,\ldots,i_k,u_k=u_0$，且
  $$
       \left|\sum_{j=1}^k \log\frac{D_{i_j}(x_{u_j})}
                                      {D_{i_j}(x_{u_{j-1}})}\right|>\eta . \tag{3}
  $$

取 $t_i(x)=x$ 时第二类不可能出现。两定理把 Q4542、Q4544 在这些假设下的 $3/8-\gamma$ 提到 $1-\gamma$。这是对逼近 $3/2$ 的**必要条件**，并未证明这种实数表不存在。

<a id="delete"></a>

## 2　先删任意少一固定幂的关联

固定 $\xi>0$。任删至多 $m^{4-\xi}$ 条早期关联。设从原表删去的比例为 $\delta=m^{-\xi+o(1)}$ 以内。反复去掉其余关联比原度少了至少 $1/100$ 的行或标号。最后两侧各损失 $O(\delta)$ 比例的顶点，关联也只损失 $O(\delta)$。

事实上，设当前删除顶点集在两侧的比例为 $a,b'$，原度数之和为 $D$，原关联总量为 $I$。按每个顶点删除时的缺额记账，两端都删的原边至多由后删端因先删端而记一次。758 的无余项界给
$$
       0.54(a+b')\le D/I,\qquad D/(100I)\le2\delta+(ab')^{0.54}.
$$
在 $a+b'$ 小时可吸收最后一项。每步比例变化至多为两侧规模倒数的较大者，趋于零，故不可能首次越过一个充分小的正常数。第一式的最小度界来自删去单点。若 $\delta=0$ 则不删任何点。

幸存表按新比例 $u,v$ 计，仍有
$$
        \mu'(u,v)\le(uv)^{0.52},\qquad
        \mu'(u,v)\le(uv)^{0.63}+o(1).                             \tag{4}
$$
第二式由原表直接换分母。对于第一式，若 $uv$ 离一有固定差距，则 $(1+O(\delta))(uv)^{0.54}$ 足够。在一附近，令 $e=1-u,f=1-v$。幸存图两侧的最小度至少为新平均度的 $0.53$ 倍。故
$$
          \mu'\le1-0.53(e+f)+(1+O(\delta))(ef)^{0.54}
                    \le(uv)^{0.52}
$$
对充分小的 $e+f$ 统一成立。每条幸存行保留原度的 $0.99$ 以上，948 的三条件都保持，仍用同一个 $w$。

从 $W,F$ 分别选一个三点组，令 $S_W,S_F$ 表示其真实内插弓高。可要求各组首末横距至少 $8/Q$，且
$$
          Q^{10B_0}\tau/32\le S_W\le O(\tau_1),\qquad
                       S_F\ge Q^{10B_0}\tau_1/32.                \tag{5}
$$
因为 751 §2 在每段均有 $m^{4+o(1)}$ 次长行出现，每行三个分开的组均有 $m^{1-o(1)}$ 项，且删去 $O(\delta)$ 比例早期标号只使各段损失 $m^{4-\xi+o(1)}$ 次出现。这里用 749 修整后的整表最大度 $m^{1+o(1)}$，不需动晚期实坐标。

由 (4) 及 $5\cdot0.63>3$，748 用幸存行**自己的左右端点**给出的真实早期矩阵 $M$ 满足
$$
           \sigma_4(M)\ge Q^{-o(B_0)},\qquad
           M1=Mx=0,\quad \|MY\|_\infty\le O(\tau).                \tag{6}
$$
横坐标和真实高度仍有 $x\in[0,1],\, |Y|\le O(n)$。由 (5)，$\eta\le Q^{-\lambda B_0+o(B_0)}$。

## 3　将所有行放到同一组齐次坐标

假设幸存表内两类事件都没有。由 (4) 和最小度，一个占比为 $a$ 的非空顶点集在另一侧的邻居占比至少 $c a^{0.48/0.52}$。从单点出发 $O(1+\log\log n)$ 步内能到达两侧各固定比例。该表连通。否则把分量占比写为 $a_j,b_j$，有
$$
      1\le\sum_j(a_jb_j)^{0.52}
       \le(\max_j b_j)^{0.04}\sum_j a_j^{0.52}b_j^{0.48}<1.
$$
沿最短路取两两不交的上述半径球，球数有常数上界，故直径是 $O(1+\log\log n)$。

按广度优先树，从一个源标号值一开始，沿树赋正数 $d_u,\alpha_i$，使 $d_u=\alpha_i D_i(x_u)$ 在树边上成立。其余每条边的对数误差由基本圈读出，因没有第二类事件而至多 $\eta$。有
$$
                  \max_u(d_u,d_u^{-1})\le
                         \kappa^{O(1+\log\log n)}=Q^{o(B_0)}.
$$
记 $D=\operatorname{diag}(d_u)$。真系数 $\theta=(x_z-x_a)/(x_c-x_a)$ 与变换系数满足
$$
        \theta'=\theta D_i(x_c)/D_i(x_z),\qquad
        1-\theta'=(1-\theta)D_i(x_a)/D_i(x_z).
$$
以假设中的有理数替代 $\theta'$，另一系数用它的精确补数。所得两系数和真正共轭后的 $\theta d_c/d_z,(1-\theta)d_a/d_z$ 各差至多 $Q^{o(B_0)}\eta$。所有用到的 $\theta$ 满足 $|\theta|\le1/w$。

<a id="compression"></a>

## 4　固定深度压缩及两个真实面积

在幸存早期表上用 948 的固定深度版，取种子数 $s\le m^{\gamma/3}$，深度只依赖 $\gamma$。记读取矩阵为 $H$，种子处取单位块。用 $D_T$ 表示种子位置上的对角矩阵，$D_Z$ 表示各行端点测试的目标位置对角矩阵。将刚才的短有理系数分别用于 $M,H$ 得 $\overline M,\overline H$。固定深度和 (6) 给出
$$
 \|\overline M-D_Z^{-1}MD\|_2+
 \|\overline H-D^{-1}HD_T\|_2\le Q^{o(B_0)}\eta,\qquad
                 \sigma_4(\overline M)\ge Q^{-o(B_0)}.            \tag{7}
$$
因为一个二输入式只展开为 $O_\gamma(1)$ 项，对其固定次乘加逐项估计，维数因子 $n^{O(1)}$ 可吸收。恒等种子块在替换后保持不变。

令 $K=\overline M\overline H$。它的核维数不超过三。每个矩阵行中只有 $O_\gamma(1)$ 个有理数，逐行清分母后整数和清分母因子均至多 $Q^{O_\gamma(b+1)}$。取满秩阶非零子式，绝对值至少为所有相应行分母乘积的倒数。用最大奇异值的上界除去其余正奇异值，即得每个正奇异值至少为
$$
                 Q^{-O_\gamma(s(b+\log_Q(2n)))}=Q^{-o(B_0)}.        \tag{8}
$$
零秩时无需此估计。这里 $s b\le m^{1-2\gamma/3}$ 是关键余量。

令 $G=D^{-1}(1,x,Y)$ 为三列真实齐次坐标，$G_T$ 为种子行。由 (6)、(7)、948 有
$$
        \|\overline H G_T-G\|_\infty+
        \|K G_T\|_\infty\le Q^{o(B_0)}(\eta+\tau).
$$
将 $G_T$ 各列正交投影到 $\ker K$ 后再以 $\overline H$ 提起，所得 $\widetilde G$ 与 $G$ 的逐项误差至多 $Q^{o(B_0)}(\eta+\tau)$。于是 (5) 两组三阶子式均保留到 $1+o(1)$ 相对误差。确实本来未经对角缩放的行列式绝对值等于首末横距乘弓高，较小者至少 $Q^{10B_0-1}\tau/4$。缩放只损失 $Q^{o(B_0)}$，行列式绝对扰动至多 $Q^{o(B_0)}(\eta+\tau)$。两组三阶子式绝对值之比，取 $F$ 除以 $W$，至少为 $Q^{10B_0-o(B_0)}$。

故核维数恰为三。取它的一个有理基矩阵 $B$，从同一非奇异主元子阵用 Cramer 法则求得。基矩阵的所有分子和一个共同分母均至多 $Q^{O_\gamma(s(b+\log_Q(2n)))}$。每行只有有界项参与 $\overline H B$ 的计算，故该矩阵所有三阶子式的分子和分母都至多 $Q^{o(B_0)}$。但 $\widetilde G=(\overline H B)C$，其中 $C$ 是同一张实三阶矩阵。两组三阶子式相除，$\det C$ 抵消，所得比值至多 $Q^{o(B_0)}$，矛盾。

最后，对任意固定 $\xi>0$ 所允许的删除后仍有事件。取一个按关联不交的极大族，删去其中所有关联，每项至多用 $O(1+\log\log n)$ 条，故族大小为 $m^{4-o(1)}$。再按全部顶点贪心去重，每步损失至多 $m^{1+o(1)}$ 项，得 $m^{3-o(1)}$。$\square$

本证明只在早期行中使用近似分数。两枚晚期见证自始至终取真实位置。它不排除高度指数达到 $m^{1-o(1)}$ 的近似，也不限制任意实横坐标的精确算术复杂度。

<a id="english"></a>

## English proof

For any fixed $\gamma>0$ below one, the short rational threshold in Q4542 and Q4544 can be taken to be $Q^{m^{1-\gamma}}$ at the same accuracy (1). For independently chosen projective row parameters with the stated denominator control, failure of local arithmetic can be replaced by a short cycle with log discrepancy (3).

Delete up to $m^{4-\xi}$ incidences and iteratively discard vertices losing one percent of their original degree. Internal edges of the deleted sets cost at most $(ab')^{0.54}$ in original mass. The minimum degrees therefore keep both deleted fractions of order the original loss. The surviving normalized bounds (4) follow by comparing powers away from one and using minimum degrees on complementary sets near one. Both late triangle witnesses survive. Note 748 gives (6).

In the absence of a short anomalous cycle, a breadth-first tree rescales the local denominators with log error at most $\eta$. Use the fixed-depth form of Note 948 with at most $m^{\gamma/3}$ seeds. Substituting rational approximations into each readout gives (7). Row clearing and a nonzero maximal minor give (8), since $s b=o(B_0)$. Project the three true homogeneous columns restricted to the seeds onto the kernel, then lift them back. The two late determinants retain their relative sizes. The kernel must have dimension three, and a single rational basis with a common denominator forces the ratio of these determinants to be at most $Q^{o(B_0)}$, contradicting (5). Greedy packing after arbitrary deletions proves both multiplicities.
