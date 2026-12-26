# 1741　平面弱网下界的平移表只需一个和式单射

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [给定时刻](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) · [两码构造](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [熵公式](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [English proof](#english)

<a id="main"></a>

取 [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) 的有限表，六项仍为 $a,2a-t,b,c,2c-t,z$。**只要求 $F=b+c+z-a$ 区分记录，$F-a+t$ 可以任意重复。**

**定理。** 若固定表满足 $S_0M_0^\beta>K_0^4$，$0<\beta<2$，令
$$
                    G(R)=(\log_2 R)^4/(\log_2\log_2 R)^\beta .
$$
则一般平面凸集弱 $1/R$-网有最坏下界 $\Omega(RG(R))$。若限在 $[-2^{b_*},2^{b_*}]^2$ 的整数样本，$b_*\ge C\log R$，则下界为 $\Omega(R\min(b_*,G(R)))$。可取无三点共线的样本，允许任意实刺点。

## 1　先把记录序号写进斜率

取 $X=\log_2\log_2 R$，用 1740 的整数表及直积。设 $q=2^p$，$q/2<h^4S\le q$，$X\le p\le12X$。将整数记录按 $F$ 递增从一开始编号，序号记作 $r$。每条记录配四个独立指标 $\ell,i,j,k\in\{0,\ldots,h-1\}$。取 $H=2^{C_1 B}$，$C_1$ 为充分大的固定整数，$\eta=H^{-10h}$。用 1508 的粗幂，去掉其斜率尾项，置
$$
 \begin{aligned}
 L&=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
 A_v&=L4^a,\quad T_v=4^t,\quad
 B_v=4^bH^{-16h^2(j+2)},\\
 C_v&=4^cH^{-16h(i+1)},\qquad Z_v=4^zH^{-16h^3(k+1)},\\
 A'_v&=A_v^2/T_v,\qquad C'_v=C_v^2/T_v .
 \end{aligned}
$$
这些是公用线性形式 $A,T,\mathsf B,\mathsf C,Z,A',C'$ 在方向上的值。另取 $\widetilde S,\widetilde T$，其值为 $r(A_v+B_v+C_v),rT_v$。$T,\widetilde T$ 直接读活动时钟。$A$ 的四项、$A'$ 的十六项按 $H$ 的指数或指数和各用一组普通轴，速度分别为 $4^a,4^{2a-t}$。$\mathsf B,\mathsf C,Z,C'$ 按相应单指标选轴。$\widetilde S$ 另用六组，速度乘 $r$。每组只需 $O(h)$ 条轴，活动轴不超过 $30$ 条。可固定普通轴总数 $D=C_0h$。时钟及 $A$ 的四项保证所给方向两两不平行。

取线性部分和二次部分
$$
 \begin{aligned}
 S_0&=A+\mathsf B+\mathsf C,& W_0&=\widetilde S+\eta(A'-C'),\\
 Q_1&=-TZ,& Q_2&=-\widetilde T Z-\eta(A-\mathsf B-\mathsf C)Z .
 \end{aligned}
$$
在每个方向上，新增的两项相消，故
$$
             S_0(v)Q_2(v)-W_0(v)Q_1(v)=\eta(2B_vC_v+B_v^2)Z_v .     \tag{1}
$$
记
$$
       e=i+hj+h^2 k,\quad
       \omega=16h(1+2h+h^2+e)+4h+\ell,\quad
       \mu=L4^{a-t}.
$$
如 [1508 第 3、4 节](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main)，将线性部分小幅一般化为 $(S_1,W_1)$，再取 $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$，$\rho>0$ 充分小。在源直积凸包的每点令 $\lambda$ 是沿 $v$ 的导数斜率，$E_v=Q_2(v)-\lambda Q_1(v)$。横向导数为正，并有
$$
  |\lambda-r-\eta\mu|<\eta H^{-2},\qquad
         \tfrac12\eta H^{-\omega}4^F<E_v<4\eta H^{-\omega}4^F .      \tag{2}
$$
事实上初始斜率与 $r+\eta\mu$ 的差至多 $\eta(B_v+C_v)/T_v$，且 $B_v/C_v=o(1)$，以 (1) 除以 $S_0(v)$ 即可。先确保高度余量再选扰动即可同时保持两式。

## 2　按记录是否相同选择参照行

每行取全部 $q$ 个像点中任意一半的凸包作测试。用 1508 第 4 节的共点及空交论证。一个刺点若只中一两条整行凸包，全部标记即可。否则这些行的源直线交于各线段共有的一点 $P$。同给定方向上的实直线互异且平行，所以所涉行数不超过 $q$。

将刺点写成 $\Phi(P)+\rho(U,V)$。在每条所涉行上，$R_v=(V-\lambda U)/E_v$ 是刺点任一行内凸表示下时刻到 $P$ 对应时刻的平方距离均值，故 $0\le R_v\le1$。标记距离至多 $\sqrt{R_v}$ 的时刻即可截住所有这样的表示。由两个参照行的仿射外推，
$$
        R_v\le 2\,\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                               {|\lambda_1-\lambda_2|}
                           \frac{\max(E_1,E_2)}{E_v}.               \tag{3}
$$

* 先保留最大的两个不同 $e$ 值，各取一行参照。不同记录斜率相差至少 $1/2$，同记录而不同粗指标的斜率相差至少 $\eta/H$，因为 $L$ 的四个幂分段，$4^{a-t}=H^{\pm O(1/C_1)}$。全部斜率小于 $H$。被舍弃行在 (3) 中的高度比至多 $H^{-15h}$。故其 $R_v<4^{-2B}/4$，各只需一个标记。
* 固定保留的 $e$，从大到小看 $\ell$。若有不同记录，取最高层的一条记录，再取与它不同的记录所处的最高层 $\ell_*$，允许两者同层。用这两行在 (3) 中舍去严格低于 $\ell_*$ 的行，斜率商至多 $2(S+1)$，高度比至多 $H^{-1/2}$。保留 $\ell_*$ 整层。严格高于它的行只有同一记录。若本来就只有一个记录，则直接处理全部层。对这种同记录列表只留最高两层，用它们舍去其余各层。由 (2)，减去共同的 $r$ 后斜率按 $H^\ell$ 增长，斜率商至多二，高度比仍至多 $H^{-1/2}$。所有舍弃行仍各只需一个标记。每个 $e$ 至多剩三层。
* 固定 $e,\ell$，若至少有两行，取记录序号最小的两条 $r_1<r_2$，先全部标记。对任何余行，令 $d=F-F_2>0$。排序给出 $r-r_2\le d$，故 (2) 中的斜率在 (3) 中给出商至多 $4(1+d)$。于是
$$
                       R_v\le64(1+d)4^{-d}.
$$
  所有 $d$ 不同且为 $O(B)$。由 $\sqrt{R_v}\le C_2 2^{-d/2}$ 和 1740 式 (2)，总共只需 $O(q)$ 个标记。各步若不足两个参照对象则全留，最后不足两行则全部标记。

这给出每个刺点 $O(q)$ 个标记，完全没有比较第二个和式。

## 3　参数与单和式熵公式

共有至少 $h^4 S N/(2q)\gtrsim N$ 条行，每行必须标记超过一半的点，所以横截数至少 $\Omega(N)$。每点放质量 $2/q$ 给出分数费用至多 $2N/q$。按 1508 第 6 节取 $h=2^n,\ p=4n+\lceil\log_2 S\rceil$，$X/2\le n\le2X$。由 1740 式 (1)，$\log_2(2N/q)\sim 2C_0hW$，相邻两项的对数比趋于二。取适当的 $n$ 后用分离平移副本补足，得 $q\asymp G(R)$。各系数仍有 $O(q)$ 位，因为 $h^4B=O(q)$ 且新增整数至多 $S$。斜率最小间隔、(2) 余量均至少 $2^{-O(q)}$，可沿用该节一般投影、空交、去共线及缩小位预算的全部步骤。$\square$

**推论。** 在 [1510](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) 的四列最大熵和 $C$、条件平移熵 $h_0>0$ 下，任何有限整数律满足
$$
                          C-H(F)<\beta h_0
$$
即足够。沿该篇频数类构造，每个 $F$ 词只需取一条原词，保留其全部平移。每个输出词都有原像，数目为 $2^{nH(F)+O(\log n)}$。其余私有位补齐不变，故单和式表的指数下确界正是 $\inf(C-H(F))/h_0$。由 [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#scope) 和 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main)，该下确界在 $[13/8,1.9400752628)$ 内。本篇放宽可用表的条件，尚未缩小这个数值区间。

<a id="english"></a>

# One injective sum suffices for the planar weak net lower bound

Use the finite table of [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#english) with the six expressions $a,2a-t,b,c,2c-t,z$. Only $F=b+c+z-a$ must distinguish the records. Arbitrary repetitions of $F-a+t$ are allowed.

**Theorem.** Suppose a fixed table satisfies $S_0M_0^\beta>K_0^4$ with $0<\beta<2$. Put
$$
                G(R)=(\log_2 R)^4/(\log_2\log_2 R)^\beta .
$$
The worst size of a weak $1/R$-net for all planar convex sets is $\Omega(RG(R))$. For integer samples in $[-2^{b_*},2^{b_*}]^2$ with $b_*\ge C\log R$ the bound is $\Omega(R\min(b_*,G(R)))$. The samples can have no three points collinear. Arbitrary real stabbing points are allowed.

## 1. Putting the rank into the slope

Take $X=\log_2\log_2 R$ and the integer records and product of 1740. Set $q=2^p$, $q/2<h^4S\le q$, $X\le p\le12X$. Number the integer records from one in increasing order of $F$, using $r$ for this rank. Pair each record with independent indices $\ell,i,j,k\in\{0,\ldots,h-1\}$. Take $H=2^{C_1 B}$ for a sufficiently large fixed integer $C_1$, and $\eta=H^{-10h}$. Use the coarse powers of 1508 without its slope correction,
$$
 \begin{aligned}
 L&=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
 A_v&=L4^a,\quad T_v=4^t,\quad
 B_v=4^bH^{-16h^2(j+2)},\\
 C_v&=4^cH^{-16h(i+1)},\qquad Z_v=4^zH^{-16h^3(k+1)},\\
 A'_v&=A_v^2/T_v,\qquad C'_v=C_v^2/T_v .
 \end{aligned}
$$
These are values of common linear forms $A,T,\mathsf B,\mathsf C,Z,A',C'$. Add $\widetilde S,\widetilde T$ taking the values $r(A_v+B_v+C_v),rT_v$. Both $T,\widetilde T$ use the clock. Each of the four terms of $A$ and sixteen of $A'$ uses one group of ordinary axes chosen by the exponent or sum of exponents of $H$, moving at speed $4^a$ or $4^{2a-t}$ respectively. Use one index per group for $\mathsf B,\mathsf C,Z,C'$. Use six further groups for $\widetilde S$ with speeds multiplied by $r$. Each group needs only $O(h)$ axes with at most $30$ axes moving in all. Fix $D=C_0 h$. The clock and the four terms of $A$ make all prescribed directions pairwise nonparallel.

Take linear and quadratic parts
$$
 \begin{aligned}
 S_0&=A+\mathsf B+\mathsf C,& W_0&=\widetilde S+\eta(A'-C'),\\
 Q_1&=-TZ,& Q_2&=-\widetilde T Z-\eta(A-\mathsf B-\mathsf C)Z .
 \end{aligned}
$$
The added terms cancel on each direction, so
$$
             S_0(v)Q_2(v)-W_0(v)Q_1(v)=\eta(2B_vC_v+B_v^2)Z_v .     \tag{1}
$$
Write
$$
       e=i+hj+h^2 k,\quad
       \omega=16h(1+2h+h^2+e)+4h+\ell,\quad
       \mu=L4^{a-t}.
$$
As in [1508, Sections 3–4](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english) perturb the linear part generically by a small amount to $(S_1,W_1)$ and take $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$ for sufficiently small positive $\rho$. Throughout the source hull use derivative slope $\lambda$ along $v$ and set $E_v=Q_2(v)-\lambda Q_1(v)$. The horizontal derivative is positive and
$$
  |\lambda-r-\eta\mu|<\eta H^{-2},\qquad
         \tfrac12\eta H^{-\omega}4^F<E_v<4\eta H^{-\omega}4^F .      \tag{2}
$$
Indeed the initial slope differs from $r+\eta\mu$ by at most $\eta(B_v+C_v)/T_v$, and $B_v/C_v=o(1)$. Divide (1) by $S_0(v)$. Preserve both strict bounds by small enough perturbations.

## 2. Selecting references according to the records

Take the image hulls of any half of each row of $q$ points. Apply the concurrence and empty-intersection argument of 1508, Section 4. If a stabber lies in at most two full row hulls, mark both rows in full. Otherwise the source lines involved pass through a common point $P$ of their segments. At most $q$ rows are involved since the real lines per direction are distinct and parallel.

Write the stabber as $\Phi(P)+\rho(U,V)$. For each involved row $R_v=(V-\lambda U)/E_v$ is the mean squared distance of times to the time at $P$ in any convex representation on this row. Thus $0\le R_v\le1$. Marking times within $\sqrt{R_v}$ meets every such representation. Two reference rows give by affine extrapolation
$$
        R_v\le 2\,\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                               {|\lambda_1-\lambda_2|}
                           \frac{\max(E_1,E_2)}{E_v}.               \tag{3}
$$

* Retain the largest two distinct $e$ values, taking one reference per value. Different records have slope gap at least $1/2$. For one record with distinct coarse indices it is at least $\eta/H$, since the four powers of $L$ occupy separate ranges and $4^{a-t}=H^{\pm O(1/C_1)}$. All slopes are below $H$. For discarded rows the height ratio in (3) is at most $H^{-15h}$. Thus $R_v<4^{-2B}/4$ and each costs at most one mark.
* For each retained $e$ scan $\ell$ downwards. If different records occur, take one on the highest level and then a different record on the highest level $\ell_*$ allowing this, possibly the same level. Discard rows strictly below $\ell_*$ by (3), since the slope quotient is at most $2(S+1)$ and the height ratio at most $H^{-1/2}$. Keep the whole level $\ell_*$. Strictly above it only one record occurs. If there was just one record initially, treat the whole list this way. On a single-record list retain only the highest two levels as references. By (2), after subtracting the common $r$ the slopes grow as $H^\ell$, so for lower levels the slope quotient is at most two and the height ratio still at most $H^{-1/2}$. All discarded rows again cost at most one mark each. At most three levels remain per $e$.
* With $e,\ell$ fixed and at least two rows, take the smallest two ranks $r_1<r_2$, marking both rows fully. For any remaining row put $d=F-F_2>0$. The ranking gives $r-r_2\le d$. Thus (2) gives slope quotient at most $4(1+d)$ in (3), so
$$
                       R_v\le64(1+d)4^{-d}.
$$
  All $d$ are distinct and $O(B)$. Apply $\sqrt{R_v}\le C_2 2^{-d/2}$ and 1740 (2) for a total of $O(q)$ marks. At any step with fewer than two reference choices retain all, marking a final singleton in full.

This proves the bound of $O(q)$ marks per stabber using only the order of $F$ within each fixed group.

## 3. Parameters and the single-sum entropy formula

There are at least $h^4 S N/(2q)\gtrsim N$ rows, each requiring more than half of its entries marked. Thus the transversal number is $\Omega(N)$. Mass $2/q$ per point gives fractional cost at most $2N/q$. As in 1508, Section 6 take $h=2^n,\ p=4n+\lceil\log_2 S\rceil$, $X/2\le n\le2X$. By 1740 (1), $\log_2(2N/q)\sim 2C_0 h W$ with consecutive logarithms in ratio tending to two. Select $n$ and use separated translated copies as there, obtaining $q\asymp G(R)$. All coefficients still have $O(q)$ bits since $h^4 B=O(q)$ and the new integers are at most $S$. The slope gaps and margins in (2) are at least $2^{-O(q)}$, so the steps there for generic projection, preserving empty intersections, removing collinearities and reducing the bit budget apply unchanged. $\square$

**Corollary.** With $C$ the sum of four maximum entropies and $h_0>0$ the conditional translation entropy of [1510](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#english), it suffices to have a finite integer law with
$$
                             C-H(F)<\beta h_0 .
$$
In its type class proof keep one original word per $F$ word and all its translations. Every output word has a preimage, so the count is $2^{nH(F)+O(\log n)}$. Private padding is unchanged. The infimum for single-sum tables is therefore $\inf(C-H(F))/h_0$. By [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english) and [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#english) it lies in $[13/8,1.9400752628)$. This relaxes the table criterion and leaves the numerical interval unchanged.
