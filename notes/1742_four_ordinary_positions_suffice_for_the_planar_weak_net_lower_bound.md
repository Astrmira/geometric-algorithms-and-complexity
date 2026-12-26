# 1742　平面弱网下界只用四个普通位置

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [预留进位](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) · [单和式](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) · [两次平移](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 在有限秩自由阿贝尔群里取 $S_0$ 条记录 $(a,b,c,z)$，使
$$
                              F=b+c+z-a
$$
区分全部记录。每条有 $M_0\ge2$ 个不同的允许平移 $v$。在全部记录及其允许平移上，下列八个量**各自**至多有 $K_0$ 个值，
$$
                   a,\ b,\ c,\ z,\ a-v,\ b-v,\ c-v,\ z-v .
$$
若固定的表满足 $S_0M_0^\beta>K_0^4$，$0<\beta<2$，令 $G(R)=(\log_2 R)^4/(\log_2\log_2 R)^\beta$。则一般平面凸集弱 $1/R$-网有下界 $\Omega(RG(R))$。对 $[-2^{b_*},2^{b_*}]^2$ 内整数样本有下界 $\Omega(R\min(b_*,G(R)))$，其中 $b_*\ge C\log R$。允许任意实刺点，可使样本无三点共线。

这里去掉了两个平方项的**位置限制**。写入几何投影的平方仍然存在。关键是把平方差放到横坐标，使两个待平方的量都用 $4^c$，再用记录时钟提供 $4^{2c-a}$。

## 1　速度

按 [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) 制作整数记录和直积，只对 $e\in\{a,b,c,z\}$ 预留普通位置。其证明逐字适用，随机压缩只检查 $F$ 和同记录内的平移差，位置计数只用各 $e,e-v$ 的值数。取 [1741](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) 的参数 $X,S,W,B,h,p,q,H$、记录序号 $r$ 和指标 $\ell,i,j,k$。写
$$
 \begin{aligned}
 L&=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
 A_v&=4^c L,\qquad C_v=4^cH^{-16h(i+1)},\qquad T_v=4^{2c-a},\\
 B_v&=4^bH^{-16h^2(j+2)},\qquad Z_v=4^zH^{-16h^3(k+1)},\\
 S_v&=(A_v^2-C_v^2)/T_v
       =4^a\big(L^2-H^{-32h(i+1)}\big).
 \end{aligned}                                                       \tag{1}
$$
下标 $v$ 在几何式中表示整条给定速度。用公用线性形式 $A,\mathsf B,\mathsf C,T,Z,S_0$ 实现这些值。$T$ 只用时钟系数。横坐标 $S_0$ 的十六个有序乘积和最后一个负项各占一组普通轴，速度均为 $4^a$，正负号放在系数上。$L^2$ 的幂次在长 $O(h)$ 的区间里，末项按 $i$ 选轴。另用线性形式 $\widetilde S,U$，在给定速度上读 $rS_v,r(A_v-B_v-C_v)$。同一组中的轴总数均可取 $O(h)$，活动普通轴至多 $17+7+17+6=47$，速度乘数均在 $[1,S]$。时钟及 $A$ 的四项仍区分给定方向。

取线性部分 $(S_0,W_0)$ 和二次部分 $(Q_1,Q_2)$，
$$
     W_0=\widetilde S+A+\mathsf B+\mathsf C,\qquad
     Q_1=(A-\mathsf B-\mathsf C)Z,\qquad Q_2=(U+T)Z .
$$
直接得到
$$
             S_0(v)Q_2(v)-W_0(v)Q_1(v)=(2B_vC_v+B_v^2)Z_v .         \tag{2}
$$

## 2　斜率随层号反向变化

置
$$
         e=i+hj+h^2 k,\qquad \omega=16h(1+2h+h^2+e)+8h+2\ell .
$$
沿 1741 小幅一般化线性部分，再加充分小的正数 $\rho$ 乘二次部分。源直积凸包上横向导数为正，沿速度的导数斜率 $\lambda$ 及 $E_v=Q_2(v)-\lambda Q_1(v)$ 满足
$$
  \left|\lambda-r-\frac{4^{c-a}}{L}\right|< H^{-16h},\qquad
             \tfrac12 H^{-\omega}4^F<E_v<4 H^{-\omega}4^F .         \tag{3}
$$
事实上原斜率减去 $r$ 为
$$
       \frac{T_v}{A_v-C_v}+\frac{T_v B_v}{A_v^2-C_v^2}.
$$
其与 $T_v/A_v$ 之差是 $o(H^{-16h})$，因为 $L\ge H^{4h}$ 且所有细幂在 $[H^{-1/10},H^{1/10}]$ 内。由 (2) 除以 $S_v$ 给第二式的初始余量。取扰动时同时保持它们。

按 1741 第 2 节，对命中至少三条整行凸包的刺点使用同一源点，记行内平方距离均值为 $R_v$。用该篇式 (3) 控制它，仍要在每个刺点总共只标记 $O(q)$ 项。下列两处需修改。

* 不同记录斜率相差至少 $1/2$。同一记录的不同粗指标给不同正整数 $L\le 2H^{5h-1}$。故取倒数并乘 $4^{c-a}$ 后相差至少 $H^{-10h}$，保留误差后相差至少 $H^{-10h}/2$。用最大两个不同 $e$ 各一行作参照，较小 $e$ 的高度比至多 $H^{-14h}$，斜率商至多 $2(S+1)H^{10h}$，因此 $R_v<4^{-2B}/4$。
* 固定 $e$，如有不同记录，仍由最高层及与首条记录不同的最高层两行舍去严格更低的层，此时高度比至多 $H^{-1}$，斜率商至多 $2(S+1)$。对剩下需处理的单记录列表，取最高两层 $\ell_1>\ell_2$。对 $\ell<\ell_2$，现在 $\lambda-r$ 随 $\ell$ 增大而**减小**。由 (3) 它在 $(1+o(1))4^{c-a}H^{-4h-\ell}$，故外推的斜率商至多 $4H^{\ell_2-\ell}$。高度比至多 $8H^{-2(\ell_2-\ell)}$，仍有 $R_v<4^{-2B}/4$。

每个舍去的行至多标记一次。固定 $e,\ell$ 后斜率仍在 $r$ 的 $o(1)$ 邻域，故 1741 的秩差估计 $R_v\le64(1+d)4^{-d}$ 保持，其中 $d$ 是与第二小记录的 $F$ 差。按 1740 式 (2) 求和即得所需标记数。测试的行数、直积大小和拼接均同 1741。新形式位数仍为 $O(q)$，(3) 的余量及各斜率间隔至少 $2^{-O(q)}$，故同样得到整点结论。$\square$

**推论。** 对有限支撑整数律 $(X,V)$，$X=(a,b,c,z)$，若
$$
 H(F)+\beta H(V\mid X)>
                   \sum_{x\in\{a,b,c,z\}_{\rm slots}}\max\{H(x),H(x-V)\},
$$
就得到定理的下界。求和按四个位置计，列相同时仍分别计入。证明是 1741 末段的频数类构造，只保留原位和移位。这个判据不再要求任何辅助列。已知可行的数值仍包括 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main) 的 $1.9400752628$，而 [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main) 的 $13/8$ 限制直接适用于这八个量。

<a id="english"></a>

# Four ordinary positions suffice for the planar weak net lower bound

**Theorem.** In a free abelian group of finite rank take $S_0$ records $(a,b,c,z)$ distinguished by
$$
                              F=b+c+z-a .
$$
Each record has $M_0\ge2$ distinct allowed translations $v$. Over all records and their allowed translations let each of
$$
                   a,\ b,\ c,\ z,\ a-v,\ b-v,\ c-v,\ z-v
$$
have at most $K_0$ values. Suppose the fixed table satisfies $S_0M_0^\beta>K_0^4$, $0<\beta<2$, and put $G(R)=(\log_2 R)^4/(\log_2\log_2 R)^\beta$. The worst planar weak $1/R$-net size for all convex sets is $\Omega(RG(R))$. For integer samples in $[-2^{b_*},2^{b_*}]^2$ the bound is $\Omega(R\min(b_*,G(R)))$ when $b_*\ge C\log R$. Stabbing points may be arbitrary reals and the samples can have no three collinear points.

The two square terms no longer impose any position constraints. The geometry still uses squares. Put their difference in the horizontal coordinate, use $4^c$ for both terms before squaring and let the record clock supply $4^{2c-a}$.

## 1. Velocities

Make the integer records and product of [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#english), reserving ordinary positions just for $e\in\{a,b,c,z\}$. Its proof applies directly since the random compression only tests $F$ and within-record translation differences, and the position count only uses the cardinalities for $e,e-v$. Use $X,S,W,B,h,p,q,H$, rank $r$ and indices $\ell,i,j,k$ of [1741](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#english). Put
$$
 \begin{aligned}
 L&=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
 A_v&=4^c L,\qquad C_v=4^cH^{-16h(i+1)},\qquad T_v=4^{2c-a},\\
 B_v&=4^bH^{-16h^2(j+2)},\qquad Z_v=4^zH^{-16h^3(k+1)},\\
 S_v&=(A_v^2-C_v^2)/T_v
       =4^a\big(L^2-H^{-32h(i+1)}\big).
 \end{aligned}                                                       \tag{1}
$$
Here subscript $v$ in the geometry refers to the whole prescribed velocity. Use common linear forms $A,\mathsf B,\mathsf C,T,Z,S_0$ for these values. Only clock coefficients are needed for $T$. Give each of the sixteen ordered products and the final negative term of $S_0$ one group of ordinary axes, all at speed $4^a$, keeping signs in the coefficients. The exponents of $L^2$ lie in an interval of length $O(h)$ and the final term uses index $i$. Add linear forms $\widetilde S,U$ taking the values $rS_v,r(A_v-B_v-C_v)$. Each group uses $O(h)$ axes, at most $17+7+17+6=47$ ordinary axes move in all, and the speed multipliers lie in $[1,S]$. The clock and the four terms of $A$ still distinguish prescribed directions.

Use linear and quadratic parts $(S_0,W_0)$ and $(Q_1,Q_2)$ with
$$
     W_0=\widetilde S+A+\mathsf B+\mathsf C,\qquad
     Q_1=(A-\mathsf B-\mathsf C)Z,\qquad Q_2=(U+T)Z .
$$
Directly,
$$
             S_0(v)Q_2(v)-W_0(v)Q_1(v)=(2B_vC_v+B_v^2)Z_v .         \tag{2}
$$

## 2. The slopes now decrease with level

Put
$$
          e=i+hj+h^2 k,\qquad \omega=16h(1+2h+h^2+e)+8h+2\ell .
$$
Perturb the linear part generically and add a sufficiently small positive multiple $\rho$ of the quadratic part as in 1741. Throughout the source hull the horizontal derivative is positive. The derivative slope $\lambda$ along $v$ and $E_v=Q_2(v)-\lambda Q_1(v)$ satisfy
$$
 \left|\lambda-r-\frac{4^{c-a}}{L}\right|< H^{-16h},\qquad
           \tfrac12 H^{-\omega}4^F<E_v<4 H^{-\omega}4^F .          \tag{3}
$$
Indeed the initial slope minus $r$ is
$$
       \frac{T_v}{A_v-C_v}+\frac{T_v B_v}{A_v^2-C_v^2}.
$$
Its difference from $T_v/A_v$ is $o(H^{-16h})$, since $L\ge H^{4h}$ and all fine powers lie in $[H^{-1/10},H^{1/10}]$. Divide (2) by $S_v$ to get the second initial margin and preserve both by the perturbation.

For a stabber in at least three full row hulls use the common source point of 1741, Section 2. We again need $O(q)$ marks per stabber, using equation (3) there to bound the mean squared distance $R_v$ of times. Two changes are needed.

* Different records have slope gap at least $1/2$. For one record distinct coarse indices give distinct positive integers $L\le 2H^{5h-1}$. Thus their reciprocals multiplied by $4^{c-a}$ have gap at least $H^{-10h}$, leaving gap at least $H^{-10h}/2$ with the errors. Use one reference per each of the two largest distinct $e$ values. For smaller $e$ the height ratio is at most $H^{-14h}$ and the slope quotient at most $2(S+1)H^{10h}$, giving $R_v<4^{-2B}/4$.
* For fixed $e$ with different records present, still discard levels strictly below the highest level exhibiting a record different from the first reference on the top level. The height ratio is at most $H^{-1}$ and the slope quotient at most $2(S+1)$. On the remaining single-record list take the two highest levels $\ell_1>\ell_2$. For $\ell<\ell_2$ we now have $\lambda-r$ decreasing as $\ell$ increases. By (3) it is $(1+o(1))4^{c-a}H^{-4h-\ell}$, so the extrapolation slope quotient is at most $4H^{\ell_2-\ell}$. The height ratio is at most $8H^{-2(\ell_2-\ell)}$, again giving $R_v<4^{-2B}/4$.

Each discarded row costs at most one mark. For fixed $e,\ell$ the slopes remain within $o(1)$ of the corresponding ranks $r$. Thus the rank difference estimate $R_v\le64(1+d)4^{-d}$ of 1741 holds with $d$ the difference from the second smallest $F$. Sum by 1740 (2) to get the mark bound. The number of test rows, product size and assembly of copies are as in 1741. The forms still take $O(q)$ bits and the margins in (3) and all slope gaps are at least $2^{-O(q)}$, giving the integer conclusion as well. $\square$

**Corollary.** For a finite integer law of $(X,V)$, $X=(a,b,c,z)$, it suffices to have
$$
 H(F)+\beta H(V\mid X)>
                 \sum_{x\in\{a,b,c,z\}_{\rm slots}}\max\{H(x),H(x-V)\}.
$$
Count all four slots even if some agree. This follows by the type class construction at the end of 1741 with only original and translated positions. No auxiliary column is required. The known feasible values still include $1.9400752628$ of [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#english). The $13/8$ restriction of [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english) applies directly to these eight quantities.
