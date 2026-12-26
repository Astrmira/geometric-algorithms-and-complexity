# 1728　全部近关联的尖锐计数、平滑计数的精度转移与两侧全局分离

2026-12-26 UTC · 手册第 2 问 · [近点对](1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md#main) · [两段共图](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [有限核对](../experiments/handbook_20261223/thickened_flags_and_coarse_incidence.py) · [English proof](#english)

<a id="main"></a>

## 1　从近点对到全部近关联

采用 [1727](1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md#main) 的假设和 $\lessapprox$ 记号。取任意两侧子集 $A,B$，记
$$
 I_{A,B}(t)=\#\{(p,l)\in A\times B:|y-sx-b|\le t\}.
$$
这里数所有标号对，不要求事先指定这条旗。

**定理 1。** 对 $m^{-2}\le t\le1$，
$$
                      I_{A,B}(t)\lessapprox m^6t.                  \tag{1}
$$
若 $A\times B$ 内有 $m^{4-o(1)}$ 条指定旗，反向界也成立，且对全部这样的尺度一致。不等式 (1) 只用两边各自的 1727 式 (2)，故两边也可来自不同的表。

更精确地，在两侧任取模不超过一的权重，以 $m^{-3}$ 乘各权重作原子质量得 $\mu,\nu$。固定 $\psi\in C_c^\infty(\mathbb R)$，写
$$
     Z(t)=\int t^{-1}\psi((y-sx-b)/t)\,d\mu(p)d\nu(l).
$$
一致地有
$$
          |Z(t)-Z(u)|\lessapprox \sqrt u+\frac1{m\sqrt t},
               \qquad m^{-2}\le t\le u\le1.                        \tag{2}
$$
例如由 $u=m^{-1}$ 到 $t=m^{-2+\delta}$，$0<\delta<1$ 固定，归一计数只改变 $O(m^{-\delta/2+o(1)})$。

**证明。** 对任一边和 $1\le L\le m^2$，有
$$
           \int_{\|\zeta\|\le C L}|\widehat\mu(\zeta)|^2\,d\zeta
                             \lessapprox 1+L/m .                   \tag{3}
$$
用常数倍高斯函数盖住频率方块。积分上界为常数倍 $L^2$ 乘以 $m^{-6}$ 加权的原标号对数，另乘距离权 $\exp(-cL^2\|p-p'\|^2)$。在 $1/L$ 内及外部二进壳上用 1727 式 (2)，即得 (3)。$L>m^2$ 时同证，右边另加 $L^2/m^3$。

令 $e(z)=\exp(2\pi i z)$，
$$
          F(\xi)=\int e(\xi(y-b-sx))\,d\mu(p)d\nu(l).
$$
在 $L\le|\xi|\le2L$ 有
$$
   \int |F(\xi)|\,d\xi
       \lessapprox L^{-1/2}\big(1+L/m+L^2/m^3\big).                \tag{4}
$$
为处理离散坐标，取 Schwartz 函数 $k$，傅里叶变换有紧支撑，在充分大的固定原点邻域为一。令 $k_L(x)=Lk(Lx)$，先将相位加权的 $x$ 边缘 $\int e(\xi y)d\mu(x,y)$ 与 $k_L$ 卷积成 $f_\xi$。对支撑上每个 $s$，这不改积分，因 $|\xi s|/L$ 有界。把新 $x$ 积分截在比原支撑向两端各多一的区间，代价 $\lessapprox L^{-10}$。同理将 $\int e(-\xi b)d\nu(s,b)$ 卷积成 $g_\xi$，在已截断的 $x$ 上无误差。核 $e(-\xi sx)$ 的 $L^2$ 算子范数为 $|\xi|^{-1/2}$，由 Plancherel 及伸缩即得。因此
$$
    |F(\xi)|\le |\xi|^{-1/2}\|f_\xi\|_2\|g_\xi\|_2
                          +O(m^{o(1)}L^{-10}).
$$
再对 $\xi$ 用柯西和 (3)，因为 $\widehat f_\xi(\alpha)=\widehat k(\alpha/L)\widehat\mu(\alpha,-\xi)$，另一侧同理。这证明 (4)。

由傅里叶反演，$Z(t)=\int\widehat\psi(t\xi)F(\xi)d\xi$。低于一的频率直接用总变差。二进求和 (4)，直至 $1/t$ 的三部分分别至多次幂乘 $1,1/(m\sqrt t),1/(m^3t^{3/2})$，后面用快速衰减，故 $|Z(t)|\lessapprox1$。取 $\psi$ 非负且在 $[-1,1]$ 上至少一得 (1)。对差值，频率因子可界为 $C_\psi\min(1,uL)(1+tL)^{-4}$。第一部分改得 $\lessapprox\sqrt u$，第三部分不超过第二部分的量级。由此得 (2)。

证明下界。记所含指定旗数为 $E$。在 $t\ge1/m$ 时把点按边长 $ct$ 分格，$c>0$ 足够小。每格 $n_j$ 个点出 $e_j$ 条指定旗。把每条旗的点换成格内任意点，残差仍至多 $t$，每对重复至多 $O(mt)$ 次，因原行横距至少 $1/m$。由 $e_j\lessapprox m n_j$ 和格数 $O(t^{-2})$，
$$
            I_{A,B}(t)\gtrapprox (mt)^{-1}\sum_j e_j n_j
                                \gtrapprox E^2t/m^2.
$$
再取非负、支撑于 $[-1,1]$、在 $[-1/2,1/2]$ 上为一的 $\psi$ 和子集指示权。$Z(2/m)\gtrapprox1$。由 (2)，对每个固定 $\delta>0$，$m^{-2+\delta}\le t\le1/m$ 均有 $Z(t)\gtrapprox1$。余下范围直接用 $I_{A,B}(t)\ge E$，令 $\delta$ 任意小。$\square$

## 2　两阶段的全部点和全部行

**定理 2。** 在 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的全部结论之外，还能同时做到以下三点。

* 不论是否共行，任意两点间距大于 $m^{-2}$。每行任选一条余点割线，不论是否共点，两个不同的行参数间距大于 $m^{-2}$，两段可混用。保留同行和同点的 $1/m$ 界。
* 每个长 $a$ 的横窗、长 $c$ 的斜率窗和长 $ac$ 的 $y-s_0x$ 窗内，共有至多 $m^{4+o(1)} a^2c^2$ 条余旗，$s_0$ 为斜率窗中心，$1/m\le a,c\le1$。
* 每段任取所有余点和余行，或只用含 $m^{4-o(1)}$ 条旗的任意子矩形，在 $m^{-2}\le t\le1$ 内的全部近关联数为 $m^{6+o(1)}t$。特别地，所有坐标取到 $1/m^2$ 的最近整数倍，所有指定旗都在残差 $10/m^2$ 内，而此阈值通过的标号对总数仍至多 $m^{4+o(1)}$。

**证明。** 进入 1726 第二节抽样删冲突之后、选前驱之前的表，先用行带中心作直线。此处两段共用 $N=m^{3+o(1)}$ 点，各点每段至少 $d=m^{1-o(1)}$ 条，最大度 $m^{1+o(1)}$。有 $J\le m^{3+o(1)}$ 行。反复删长度低于 $l=m^{1-o(1)}$ 的行及任一段不足 $d/2$ 的点，取 $Jl=o(Nd)$。每个被删点在删除时至少有 $d/2$ 个已删旗来自短行，故只删 $o(N)$ 点。两段合计的图满足 1727 的全部假设。特别是行参数的 $1/m$ 球至多有 $m^{1+o(1)}$ 条行，因为其全部邻点在一个宽 $O(1/m)$ 的带，沿用 1726 对 $J$ 的估计。残差小于任意固定负幂。

由 1727，在两侧各自将距离至多 $4/m^2$ 的标号对列作冲突，每侧都至多 $m^{3+o(1)}$ 对。再标记不满足该文推论 2 的旗，取次幂门槛足够大使标记数为 $o(Nd)$。删去这些旗，忽略损失超过 $d/4$ 的 $o(N)$ 个点。按 $1/L$ 独立抽行，$L=m^{o(1)}$ 足够大。余点每段同时抽到至少 $d/(8L)$ 条旗的概率趋一。所抽冲突行的总度期望至多 $m^{4+o(1)}/L^2=o(Nd/L)$。可取一次抽样，删去冲突行后仍有 $N-o(N)$ 个点两段均至少 $d/(16L)$ 条旗。在这些点的冲突图中用独立集下界保留 $m^{3-o(1)}$ 个点，不再影响它们各自的度。

从此处继续 1726 的前驱和面积选取。割线斜率和截距变化均为 $m^{-\omega(1)}$，故全局间距和 1727 式 (5) 所得的盒计数保持。全部近关联的上界用定理 1，因点对和线对数不增加，割线移动用放宽常数处理。下界直接用最终指定旗重做定理 1 最后一段，仍有同行横距、最大度和超多项式小残差。坐标取整对残差的影响小于 $5/m^2$。$\square$

以上只约束实坐标及粗化后的候选对。取整并不保留后段面积的微小尺度，不能据此套用整数点集的弱网界。

---

<a id="english"></a>

# All near incidences, stability of smoothed counts and global separation

Use the hypotheses and notation $\lessapprox$ of [1727](1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md#english). For arbitrary subsets $A,B$ count all pairs, including those outside the prescribed graph,
$$
              I_{A,B}(t)=\#\{(p,l)\in A\times B:|y-sx-b|\le t\}.
$$

**Theorem 1.** For $m^{-2}\le t\le1$,
$$
                         I_{A,B}(t)\lessapprox m^6 t .              \tag{1}
$$
If $A\times B$ contains $m^{4-o(1)}$ prescribed flags, the reverse inequality also holds uniformly on this range. The upper bound needs only (2) of 1727 separately on each side, so the two sides can come from different tables.

More precisely take arbitrary weights of modulus at most one, scaled by $m^{-3}$ as atomic masses of $\mu,\nu$. Fix $\psi\in C_c^\infty(\mathbb R)$ and write
$$
        Z(t)=\int t^{-1}\psi((y-sx-b)/t)\,d\mu(p)d\nu(l).
$$
Uniformly,
$$
              |Z(t)-Z(u)|\lessapprox \sqrt u+\frac1{m\sqrt t},
                     \qquad m^{-2}\le t\le u\le1.                  \tag{2}
$$
Thus from $u=m^{-1}$ to $t=m^{-2+\delta}$ with $0<\delta<1$ fixed, the normalized smoothed count changes by $O(m^{-\delta/2+o(1)})$.

**Proof.** For either side and $1\le L\le m^2$,
$$
            \int_{\|\zeta\|\le CL}|\widehat\mu(\zeta)|^2\,d\zeta
                                \lessapprox1+L/m .                  \tag{3}
$$
Majorize the frequency square by a constant times a Gaussian. Its integral against the squared transform is bounded by a constant times $L^2m^{-6}$ times the sum of $\exp(-cL^2\|p-p'\|^2)$ over original label pairs. Use (2) of 1727 on the $1/L$-ball and outer dyadic shells. For $L>m^2$ add $L^2/m^3$ to the right side by the same proof.

Write $e(z)=\exp(2\pi i z)$ and
$$
             F(\xi)=\int e(\xi(y-b-sx))\,d\mu(p)d\nu(l).
$$
On $L\le|\xi|\le2L$ we claim
$$
         \int |F(\xi)|\,d\xi
            \lessapprox L^{-1/2}\big(1+L/m+L^2/m^3\big).           \tag{4}
$$
Take a Schwartz function $k$ with compactly supported transform equal to one on a sufficiently large fixed neighborhood of zero. Convolve the phased marginal $\int e(\xi y)d\mu(x,y)$ in $x$ with $k_L(x)=Lk(Lx)$ to get $f_\xi$. This does not change the integral for each $s$ on the support since $|\xi s|/L$ is bounded. Truncate the $x$ integral to an interval extending the original bounds by one at either end, at cost $\lessapprox L^{-10}$. Likewise convolve $\int e(-\xi b)d\nu(s,b)$ to get $g_\xi$ without error on this truncated interval. The kernel $e(-\xi sx)$ has $L^2$ operator norm $|\xi|^{-1/2}$ by Plancherel and dilation. Hence
$$
          |F(\xi)|\le |\xi|^{-1/2}\|f_\xi\|_2\|g_\xi\|_2
                          +O(m^{o(1)}L^{-10}).
$$
Use Cauchy in $\xi$ and (3), since $\widehat f_\xi(\alpha)=\widehat k(\alpha/L)\widehat\mu(\alpha,-\xi)$, and likewise for the other side. This gives (4).

By Fourier inversion $Z(t)=\int\widehat\psi(t\xi)F(\xi)d\xi$. Below unit frequency use total variation. Dyadically summing (4) to $1/t$ costs at most subpower factors times $1,1/(m\sqrt t),1/(m^3t^{3/2})$ respectively. Use rapid decay beyond this. Thus $|Z(t)|\lessapprox1$. Use a nonnegative majorant of the indicator of $[-1,1]$ for (1). For differences the frequency factor is bounded by $C_\psi\min(1,uL)(1+tL)^{-4}$. The first cost becomes $\lessapprox\sqrt u$, and the third is bounded by the second, proving (2).

For the lower bound let $E$ be the count of prescribed flags in the rectangle. For $t\ge1/m$ partition the points in squares of side $ct$ with $c>0$ sufficiently small. For a square with $n_j$ points and $e_j$ flags replace the point of each flag by any point of that square. The residual is at most $t$ and each pair is counted $O(mt)$ times at most by the row gap. Since $e_j\lessapprox m n_j$ and there are $O(t^{-2})$ squares,
$$
                I_{A,B}(t)\gtrapprox (mt)^{-1}\sum_j e_j n_j
                              \gtrapprox E^2t/m^2 .
$$
Choose a nonnegative $\psi$ supported in $[-1,1]$ and equal to one on $[-1/2,1/2]$, and subset indicator weights. Then $Z(2/m)\gtrapprox1$. By (2), for each fixed $\delta>0$ we have $Z(t)\gtrapprox1$ on $m^{-2+\delta}\le t\le1/m$. For the rest use $I_{A,B}(t)\ge E$ and let $\delta$ be arbitrarily small. $\square$

**Theorem 2.** All conclusions of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) can be supplemented simultaneously as follows.

* Every point pair has gap greater than $m^{-2}$ whether or not on a common row. Choose any secant per surviving row. Every pair of different rows has parameter gap greater than $m^{-2}$ whether or not they meet at a label, even across stages. Retain both incident gaps $1/m$.
* For intervals in $x,s,y-s_0x$ of lengths $a,c,ac$ with $s_0$ the slope interval midpoint and $1/m\le a,c\le1$, the box contains at most $m^{4+o(1)}a^2c^2$ flags.
* In each stage, on the whole table or every rectangle retaining $m^{4-o(1)}$ flags, the full near-incidence count is $m^{6+o(1)}t$ on $m^{-2}\le t\le1$. Rounding coordinates to the nearest multiple of $1/m^2$ places all prescribed flags within residual $10/m^2$, with at most $m^{4+o(1)}$ pairs passing that threshold.

**Proof.** Start after sampling and conflict deletion but before predecessor selection in 1726, using row band centers as lines. The stages share $N=m^{3+o(1)}$ points with at least $d=m^{1-o(1)}$ flags each per stage, maximum degree $m^{1+o(1)}$ and $J\le m^{3+o(1)}$ rows. Repeatedly delete rows shorter than $l=m^{1-o(1)}$ and points below $d/2$ in either stage, choosing $Jl=o(Nd)$. Each deleted point lost at least $d/2$ flags to short rows before removal, so $o(N)$ points are lost. The combined graph meets the hypotheses of 1727. In particular a $1/m$-ball of row parameters has at most $m^{1+o(1)}$ rows by the estimate for $J$ in 1726 as their neighbors fit in a strip of width $O(1/m)$. Residuals are superpolynomially small.

Mark same-side pairs within $4/m^2$ as conflicts. By 1727 there are at most $m^{3+o(1)}$ per side. Mark also exceptional flags of Corollary 2 there, taking a sufficiently large subpower threshold to mark $o(Nd)$ flags. Delete these flags, ignoring the $o(N)$ points losing over $d/4$. Independently sample rows with probability $1/L$ where $L=m^{o(1)}$ is sufficiently large. With probability tending to one the remaining points simultaneously receive at least $d/(8L)$ flags each per stage. The expected total degree of sampled rows in sampled conflicts is at most $m^{4+o(1)}/L^2=o(Nd/L)$. Some sample after deleting conflicting rows has $N-o(N)$ points with at least $d/(16L)$ flags each per stage. On those points the independent set bound in the point conflict graph retains $m^{3-o(1)}$ points without affecting their own degrees.

Resume the predecessor and area argument of 1726. Switching to secants changes slopes and intercepts by $m^{-\omega(1)}$, preserving global separation and the box count from (5) of 1727. For the upper bound on all near incidences use Theorem 1 since pair counts only decrease under restriction and secant changes cost a bounded enlargement. For the lower bound repeat the last proof paragraph of Theorem 1 with the final prescribed flags, still having the row gap, maximum degree bound and superpolynomially small residual. Rounding changes the residual by less than $5/m^2$. $\square$

These statements concern real coordinates and candidate pairs after rounding. The small area scales of the later stage need not survive rounding. This gives no reduction to the integer case of the weak-net problem.
