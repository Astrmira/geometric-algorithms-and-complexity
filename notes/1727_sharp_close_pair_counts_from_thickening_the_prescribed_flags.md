# 1727　将指定旗加厚，得到到 $m^{-2}$ 为止的尖锐近点对界

2026-12-26 UTC · 手册第 2 问 · [次数倒数间距](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [全部近关联](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) · [有限核对](../experiments/handbook_20261223/thickened_flags_and_coarse_incidence.py) · [English proof](#english)

<a id="main"></a>

## 1　近点对不必共行

令 $m\to\infty$。在有界坐标图中取两侧标号 $p=(x,y),\ l=(s,b)$，指定简单二分图的旗上 $|y-sx-b|\le m^{-2}$。两侧各 $m^{3+o(1)}$ 个标号，每个度数 $m^{1+o(1)}$，同行横距及同点斜率间距至少 $1/m$。允许坐标重合。在任一侧，每个半径 $1/m$ 的球内至多 $m^{1+o(1)}$ 个标号。用最大范数。下文 $\lessapprox$ 允许一致的 $m^{o(1)}$ 因子。

**定理 1。** 记 $N_z(t)$ 为 $z$ 同侧闭 $t$ 球的人数，包括自身。两侧一起有
$$
 \sum_z \max_{m^{-2}\le t\le m^{-1}}
             \frac{N_z(t)}{m^2t}\ \lessapprox\ m^3 .                \tag{1}
$$
所以任一侧距离至多 $t$ 的有序标号对数至多
$$
              m^{3+o(1)}\max(1,m^2t,m^3t^2),\quad 0<t\le1.         \tag{2}
$$
对 $m^{-2}\le t\le m^{-1}$ 即 $m^{5+o(1)}t$。只在大端 $t=1/m$ 假设了球内人数界。

**平均局部冲突。** 写 $\Phi_z$ 为 (1) 的最大值，$\Phi_z\ge1$，$H=m^{-3}\sum_z\Phi_z$。固定 $m^{-2}\le t\le m^{-1}$，置 $D=m^2t,\ R=K\sqrt t$，其中 $K$ 是足够大的常数。每条原旗 $(p,l)$ 记
$$
 A_{pl}=\#\{p':\|p'-p\|\le C R,\quad |y'-sx'-b|\le C t\},
$$
并对偶地记 $B_{pl}$ 为 $l$ 附近对 $p$ 满足同样条件的线数。常数 $C$ 可依赖坐标界。则
$$
      \sum_{(p,l)}(A_{pl}+B_{pl})\lessapprox
                             m^4(D^{3/2}+D H).                     \tag{3}
$$
对固定 $p$ 按 $p'$ 的距离分壳。距离 $O(t)$ 内至多 $O(D)\Phi_p$ 个点，若半径超过 $1/m$ 则用覆盖并容许次幂。距离约 $u\gg t$ 时，若有贡献，则 $|x'-x|\gtrsim u$，允许斜率在长 $O(t/u)$ 的区间。故至多 $O(1+mt/u)=O(mt/u)$ 个邻行合用，因 $u\lesssim R,\ m\sqrt t\ge1$。当 $u\le1/m$，用 $N_p(u)\le m^2u\Phi_p$，当 $u>1/m$，用覆盖得 $N_p(u)\lessapprox m^3u^2$。求和给出
$$
                \sum_{l\sim p} A_{pl}\lessapprox
                        m(D\Phi_p+m^3tR)\lessapprox m(D\Phi_p+D^{3/2}).
$$
对偶用 $b=-xs+y$，从而有 (3)。

## 2　大球内的标号也属于大球

对 (1) 的和先选一侧，再按取到最大值的半径和 $\Phi_z$ 分二进档。半径上取到二进网格或截到 $1/m$，损失至多二倍。因 $\Phi_z\lessapprox m$，可得半径 $t$、数值档 $[V,2V)$ 和该侧一组 $fm^3$ 个标号，使
$$
                    fV\gtrapprox H,\qquad
          N_p(t)\ge DV/2,\qquad V\lessapprox m/D .                 \tag{4}
$$
以该侧为点。由最小度有至少 $m^{4-o(1)} f$ 条出旗。由 (3) 可保留其中一半，使每旗 $A_{pl}+B_{pl}\le T$，其中
$$
               T\lessapprox (D^{3/2}+D H)/f,\qquad T\ge1.
$$
把每条保留旗扩成 $p'$ 取遍 $p$ 的 $t$ 球的所有对 $(p',l)$。每个新对来自至多三个原对，因同一行横距至少 $1/m$。故不同新对至少有 $m^{4-o(1)} fDV$ 个，残差至多 $C_0 t$。

**点侧只需 $m^{3+o(1)} f$ 个标号。** 对出现的 $p'$，其 $2t$ 球含原 $t$ 球，故 $2t\le1/m$ 时 $\Phi_{p'}\ge V/4$。于是标号数至多 $4m^3H/V$。若 $2t>1/m$，由 (4) 有 $V\lessapprox1$ 及 $f\gtrapprox1$，直接用全数。这一步使抽样代价闭合。

每个新对在本行横距至多 $R$ 的新邻居数和在本点斜率差至多 $R$ 的新邻居数之和至多 $T$。确实对任一来源 $(p,l)$，前者在 $p$ 的 $O(R)$ 球中并近 $l$，后者在 $l$ 的 $O(R)$ 球中并近 $p$，都用坐标有界、$t\le R$ 和残差界。预取 $C$ 足够大即可。

独立以 $1/(4T)$ 抽两侧标号。一个新对两端入样后，若有上述同行或同点的新邻居入样则删除，条件保留概率至少 $3/4$。取 $K^2>4C_0$。余图有 $4C_0t<R^2$，适用 [1305 的割线判据](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) 及 [1303 的关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main)。用两侧样本数独立、凹性和期望，乘回 $T^2/m^4$ 得
$$
                    fDV\lessapprox f^{2/3} T^{2/3}+T/m.
$$
用 (4) 得 $mf\gtrapprox D H$。令 $U=D^{3/2}+D H$，就有
$$
                   D H\lessapprox U^{2/3}+U/(D H).
$$
因为 $H\gtrapprox1,\ D\ge1$，最后一项 $\lessapprox D$。除以 $D$ 得 $H\lessapprox1+H^{2/3}$，即 $H\lessapprox1$。这证明 (1)，(2) 的大半径直接覆盖。$\square$

## 3　沿入选旗的长方形

**推论 2。** 只需删去 $o(|E|)$ 条原旗，就能让每条余旗 $(p,l)$ 及所有 $1/m\le a,c\le1$ 同时满足
$$
 \begin{aligned}
 \#\{p': |x'-x|\le a,\ |y'-sx'-b|\le ac\}
                                  &\lessapprox m^3 a^2 c,\\
 \#\{l': |s'-s|\le c,\ |y-s'x-b'|\le ac\}
                                  &\lessapprox m^3 a c^2 .          \tag{5}
 \end{aligned}
$$
这里数原标号，可将窗口放大任意固定倍数。因同点斜率有间距，任何给定 $x$ 窗、$s$ 窗、$y-s_0x$ 窗（$s_0$ 为斜率窗中心）长度分别为 $a,c,ac$ 的盒内，余旗数至多 $m^{4+o(1)}a^2c^2$。

沿用 (3) 的平均，改成 $t=ac,\ R=a$。有 $mt/R=mc\ge1$。内球 $t$ 若超过 $1/m$，用 $m^{3+o(1)}t^2\le m^{3+o(1)}ta$。其余各壳按 (1) 求和，平均计数 $\lessapprox m^2 t+m^3ta\le2m^3a^2c$。对偶交换 $a,c$。对二进网格取足够大的次幂门槛，再用 Markov 即成。若盒非空，以任一余旗为中心扩大常数倍即可用 (5)，每点最多 $O(mc)$ 条线。$\square$

**尺度检验。** 整数 $m$ 时取 $p=(i/m,j/m^2)$，$0\le i<m,\ 0\le j<3m^2$，取线 $(k/m,h/m^2)$，$0\le k<m,\ 0\le h<2m^2$，整数指标。把点限于 $m^2\le j<2m^2$，每点仍有 $m$ 条线。要同时保证线的最小度，可只取 $0\le k<m/4$，$m^2\le h<3m^2/2$，再只保留度至少 $m/100$ 的两侧核。剥除至多 $O(m^4/100)$ 条旗，余图仍有 $\Omega(m^4)$ 条旗。每个 $i$ 上沿纵轴以长度 $t$ 分箱，用柯西不等式得到 $\Omega(m^5t)$ 对，$m^{-2}\le t\le1/m$，线侧同理。这说明 (2) 在此范围幂次最优。

---

<a id="english"></a>

# Sharp close-pair counts by thickening the prescribed flags

Take bounded point and line parameters $p=(x,y),\ l=(s,b)$ and a simple bipartite flag graph with residual $|y-sx-b|\le m^{-2}$. Each side has $m^{3+o(1)}$ labels, all degrees are $m^{1+o(1)}$, and row abscissae and pencil slopes have gaps at least $1/m$. Coincident locations are allowed. Suppose every ball of radius $1/m$ on either side has at most $m^{1+o(1)}$ labels. Use sup norm and write $\lessapprox$ for uniform losses $m^{o(1)}$ as $m\to\infty$.

**Theorem 1.** Let $N_z(t)$ count labels in the closed same-side ball of radius $t$ about $z$, including itself. Summing over both sides,
$$
 \sum_z \max_{m^{-2}\le t\le m^{-1}}
              \frac{N_z(t)}{m^2t}\ \lessapprox\ m^3 .               \tag{1}
$$
Hence on either side the number of ordered label pairs at distance at most $t$ is at most
$$
                   m^{3+o(1)}\max(1,m^2t,m^3t^2),\quad 0<t\le1.    \tag{2}
$$
In the intermediate range $m^{-2}\le t\le m^{-1}$ this is $m^{5+o(1)}t$.

**Local conflicts on average.** Denote the maximum in (1) by $\Phi_z\ge1$ and put $H=m^{-3}\sum_z\Phi_z$. Fix $t$ in the intermediate range and put $D=m^2t,\ R=K\sqrt t$ for a sufficiently large constant $K$. On an original flag let
$$
 A_{pl}=\#\{p':\|p'-p\|\le C R,\quad |y'-sx'-b|\le C t\},
$$
and dually write $B_{pl}$ for the count near $l$ with the analogous residual against $p$. The constant $C$ may depend on the parameter bounds. Then
$$
       \sum_{(p,l)}(A_{pl}+B_{pl})\lessapprox
                                m^4(D^{3/2}+D H).                  \tag{3}
$$
For fixed $p$ use distance shells for $p'$. At distances $O(t)$ there are $\lessapprox D\Phi_p$ points, using coverings if the radius exceeds $1/m$. At distance comparable to $u\gg t$, a contribution requires $|x'-x|\gtrsim u$ and slopes in an interval of length $O(t/u)$. At most $O(1+mt/u)=O(mt/u)$ incident rows qualify since $u\lesssim R$ and $m\sqrt t\ge1$. Use $N_p(u)\le m^2u\Phi_p$ up to $1/m$ and $N_p(u)\lessapprox m^3u^2$ by covering above it. Summing gives
$$
              \sum_{l\sim p} A_{pl}\lessapprox
                   m(D\Phi_p+m^3tR)\lessapprox m(D\Phi_p+D^{3/2}).
$$
Apply the dual argument with $b=-xs+y$ as well to get (3).

**The endpoints introduced by thickening.** Select a side and dyadic classes of the maximizing radii and values $\Phi_z$ accounting for most of the sum in (1). Round radii upwards, capping at $1/m$, losing at most a factor two. Since $\Phi_z\lessapprox m$ we obtain a radius $t$, value class $[V,2V)$ and $fm^3$ labels on this side with
$$
                      fV\gtrapprox H,\qquad
          N_p(t)\ge DV/2,\qquad V\lessapprox m/D.                  \tag{4}
$$
Call this side points. At least $m^{4-o(1)} f$ flags leave them by minimum degree. Retain half or more with $A_{pl}+B_{pl}\le T$ where by (3)
$$
                    T\lessapprox(D^{3/2}+D H)/f,\qquad T\ge1 .
$$
Expand each retained flag to all pairs $(p',l)$ for $p'$ in the $t$-ball of $p$. Each pair comes from at most three flags by the row gap. This gives at least $m^{4-o(1)} fDV$ distinct pairs with residual at most $C_0 t$.

Crucially the new point set has size at most $m^{3+o(1)} f$. Each $p'$ has the original $t$-ball inside its $2t$-ball. When $2t\le1/m$ this implies $\Phi_{p'}\ge V/4$, so there are at most $4m^3H/V$ such points. Otherwise $V\lessapprox1$ by (4), giving $f\gtrapprox1$.

On every expanded pair the total number of other expanded pairs on its row within abscissa distance $R$ or in its pencil within slope distance $R$ is at most $T$. For any originating flag $(p,l)$ the former points are within $O(R)$ of $p$ and near $l$, the latter lines within $O(R)$ of $l$ and near $p$, by boundedness, $t\le R$ and the residual bound. Choose $C$ sufficiently large beforehand.

Independently sample both sides at rate $1/(4T)$. Keep an expanded pair with both ends sampled unless a conflicting neighbor as above was sampled. The conditional survival probability is at least $3/4$. With $K^2>4C_0$ we have $4C_0t<R^2$ and can apply the [secant criterion](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) and [incidence bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english). Take expectations using independence of sample sizes and concavity, and multiply by $T^2/m^4$ to obtain
$$
                     fDV\lessapprox f^{2/3} T^{2/3}+T/m.
$$
By (4), $mf\gtrapprox D H$. With $U=D^{3/2}+D H$ this gives
$$
                    D H\lessapprox U^{2/3}+U/(D H).
$$
The last term is $\lessapprox D$ since $H\gtrapprox1,\ D\ge1$. Division by $D$ gives $H\lessapprox1+H^{2/3}$ and hence $H\lessapprox1$. This proves (1). Coverings give the large radii of (2). $\square$

**Corollary 2.** Delete just $o(|E|)$ original flags so that at every surviving flag $(p,l)$ and simultaneously for all $1/m\le a,c\le1$,
$$
 \begin{aligned}
 \#\{p': |x'-x|\le a,\ |y'-sx'-b|\le ac\}
                                    &\lessapprox m^3 a^2 c,\\
 \#\{l': |s'-s|\le c,\ |y-s'x-b'|\le ac\}
                                    &\lessapprox m^3 a c^2 .        \tag{5}
 \end{aligned}
$$
Counts are of original labels and any fixed enlargement is allowed. For intervals in $x,s,y-s_0x$ of lengths $a,c,ac$ with $s_0$ the slope interval midpoint, the surviving flag count in the box is at most $m^{4+o(1)}a^2c^2$.

Use the averaging in (3) with $t=ac,\ R=a$. Then $mt/R=mc\ge1$. If $t>1/m$, count the inner ball by $m^{3+o(1)}t^2\le m^{3+o(1)}ta$. Use (1) for the remaining shell sums to bound the average by $\lessapprox m^2t+m^3ta\le2m^3a^2c$. Interchange $a,c$ in the dual. Apply Markov on a dyadic grid with a sufficiently large subpower threshold. For a nonempty box use any surviving flag and a bounded enlargement in (5), then at most $O(mc)$ rows per point. $\square$

**Sharpness.** Take integer $m$ and grid points $(i/m,j/m^2)$ with $0\le i<m,\ m^2\le j<2m^2$, and lines $(k/m,h/m^2)$ with $0\le k<m/4,\ m^2\le h<3m^2/2$, using integer indices. Every row has $m$ neighbors. Peeling below $m/100$ costs at most $(2m^3)m/100$ flags for large $m$, leaving $\Omega(m^4)$. For each abscissa use ordinate bins of length $t$. Cauchy over all these bins gives $\Omega(m^5 t)$ pairs on the active points in the intermediate range. Likewise on the line side.
