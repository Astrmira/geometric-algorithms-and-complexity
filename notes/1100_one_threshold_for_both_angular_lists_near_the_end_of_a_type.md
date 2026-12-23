# 1100　靠近类型端点时，用一个门槛同时限制两张角序表

2026-12-23 UTC · 手册第 2 问 · [两张表及竖直截段](1094_overlapping_rank_lists_synchronize_the_slope_gaps_in_an_interior_interval.md#setup) · [中段刺穿](1095_linear_piercing_across_all_widths_for_pairs_away_from_both_ends.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只需一侧有长延伸

沿用 1094 的合格对 $i=(u,v)$、起点 $(x_i,y_i)=u$、斜率 $\gamma_i$、直线 $L_i$ 和两张表的分位数 $m_i^\pm,h_i^\pm$。**本篇不按较大的中位数选方向。** 记
$$
        M_i=\max(m_i^+,m_i^-),\qquad F_i=\max(h_i^+,h_i^-).
$$
对同一有序点对，每一侧只允许预定的若干档号，两侧合计至多 $B$ 个。每对的非负权为 $\rho_i$，和为 $U$。粗带、细条以及样本均预先固定。每个凸包 $K$ 可选择自己的基边 $pq$、一种共同类型、首末点 $A,Z$ 和该类型严格居中细条内的若干合格对。写 $a=x_A,z=x_Z$，$\lambda=1/1000$。

**定理 1。** 若每个 $K$ 均可选 $w>0$，使
$$
       a-x_p\ge w,\qquad z-a\ge2w,\qquad
       \sum_{i:\,a<x_i\le a+\lambda w}\rho_i\ge Q>0,                \tag{1}
$$
其中只加所选合格对的权，则这批凸包可由 $O(BU/Q)$ 个点刺穿。右端的对称版本也成立。设凸包族有限。

(1) 允许所选起点跨越任意多个距 $A$ 的尺度。中位数之间无须有常数倍关系。首条不等式只对基边左端提出要求，无须向左的公共见证一直延伸到 $a-w$。

<a id="cut"></a>

## 2　只记一条数轴上的位置

对固定的 $i$，按所有允许的单侧档号，预先列出每一个可能的 $m_i^+$ 以及每一个可能的 $h_i^+,h_i^-$。空表不列。每个单侧分位数只由该侧档号与 $i$ 决定。因此这些数至多 $2B$ 个。将正半轴按这些断点分成单点和开区间，得到至多 $4B+1$ 份。

对一次使用 $i$ 的凸包，允许它选取
$$
                        m_i^+\le d_i\le F_i.                         \tag{2}
$$
只登记 $(i,\ d_i\text{ 所在的份})$。若另一凸包 $K'$ 有同一登记，则**前一凸包选的那个实数** $d_i$ 也满足 $m_i^{+\prime}\le d_i\le F_i'$。因为两端点也都是固定断点。这里无需登记两侧档号的有序对。

设 $K'$ 满足 (1) 且 $w'\ge w$。对任意 $x_i\le t\le x_i+\lambda w$，其截段包含
$$
        [\,L_i(t)-d_i w/4,\ L_i(t)-d_i(t-x_i)\,].                  \tag{3}
$$
事实上 $t\le z'$。由右侧公共见证和中位数，$K'$ 在 $t$ 处至少达到右端值。写 $b'$ 为 $K'$ 的基线，$g'=y_i-b'(x_i)$。起点到 $p',q'$ 的横距均至少 $w'$，两侧见证覆盖各表超过四分之三，故如 [1094 式 (1)](1094_overlapping_rank_lists_synchronize_the_slope_gaps_in_an_interior_interval.md#bounds) 的证明，
$$
            d_i\le F_i'\le2g'/w',\qquad
            |\gamma_i-\operatorname{slope}(b')|\le g'/w'.
$$
所以 $L_i(t)-b'(t)\ge(1-\lambda)g'\ge d_iw/4$，基边和上方见证之间的区间都在 $K'$。这一步用到的是到 $p',q'$ 的距离，可能有 $x_i-a'\ll w'$。

<a id="guard"></a>

## 3　为所有起点选择相容门槛

固定一个 $K$，只取 (1) 中的起点。写 $c$ 为弦 $AZ$ 的直线，$s$ 为其斜率，$P_i=y_i-c(x_i)>0$。由 1094 式 (3)，
$$
            |\gamma_i-s|\le 2F_i,\qquad
                  P_i\le2F_i(x_i-a).                               \tag{4}
$$
取 $F_*=\min_i F_i$，以 $j$ 记达到者。置
$$
                 t=a+\lambda w,\qquad Y=c(t)-8\lambda F_* w .
$$

**断言。** 所有这些 $i$ 同时满足
$$
       m_i^+(t-x_i)\le L_i(t)-Y\le 12\lambda F_i w .                \tag{5}
$$
上界由 (4) 直接得到。下界需要消掉 $\gamma_i$ 的影响。固定 $i$，在公共右窗 $W_Z^+$ 中取同一个 $v_0$ 使
$$
             d_i^+(v_0)\ge m_i^+,\qquad d_j^+(v_0)\le h_j^+.
$$
如 1094，两种失败合计至多 $51J/64<J$ 项。写 $X=x_{v_0}$，$D=c(X)-y_{v_0}\ge0$。由 $X>z$ 以及 (4)，
$$
 \frac{D}{X-x_i}\le 2\frac{D}{X-x_j}
        \le 2\left(d_j^+(v_0)-\gamma_j+s\right)\le 6 F_* .
$$
第一步只用 $(X-x_j)/(X-x_i)\le2$。从 $u$ 向 $v_0$ 的直线在 $t$ 的高度因此至少为
$$
 c(t)+P_i\frac{X-t}{X-x_i}-D\frac{t-x_i}{X-x_i}
                    \ \ge\ c(t)-6\lambda F_* w\ \ge\ Y.
$$
该线相对于 $L_i$ 的斜率下降量至少为 $m_i^+$，这就给出 (5) 的下界。特别地，不需要所有 $i$ 用同一个 $v_0$。

现在令
$$
                    d_i=\max\{m_i^+,\,4(L_i(t)-Y)/w\}.
$$
由 $48\lambda<1$ 和 (5)，(2) 成立。又因 $0\le t-x_i\le\lambda w$，有
$$
              d_i(t-x_i)\le L_i(t)-Y\le d_iw/4 .
$$
故 $Y$ 在 (3) 内。至此一个点同时适合全部所选登记。

<a id="charge"></a>

## 4　计费

给每个凸包预先固定上述选择，只取最小宽度 $w$ 的剩余凸包，放置 $(t,Y)$。第 2、3 节表明所有至少共享一份登记的剩余凸包均被命中。删去所有命中者后重复。历次选作最小宽度的凸包使用互不相交的登记集，每次至少有 $Q$ 的权，全部登记权至多 $(4B+1)U$。

对右端情形把横坐标取负，交换两侧见证表和两端点。起点仍为原来的 $u$，两侧斜率变号，两个下降量互换。以上论证只用跨条见证、(4)、基边与两表的秩计数，未要求反射后 $u$ 是同条点对中横坐标较小者。故右端也有同一界。$\square$

<a id="english"></a>

## English proof

A hull has a base $pq$, a type with extreme points $A,Z$ and good pairs of total weight at least $Q$ starting in $(a,a+\lambda w]$, where $a-x_p\ge w$, $z-a\ge2w$. We prove a piercing bound $O(BU/Q)$ for any finite such family. The pair weights sum to $U$ and there are at most $B$ allowed one-sided classes altogether.

For each pair partition the positive real line at all possible values of the right median and both upper quartiles, keeping breakpoints as singletons. There are $O(B)$ parts. Register a part containing a chosen threshold between the right median and the larger upper quartile $F_i$. Every hull sharing the registration admits that entire part. In a hull of width at least $w$, both base endpoints are at distance at least its width from the start. The full slope span is therefore at most twice the start height over the base divided by that width. A right median witness and the base guarantee (3) for every admissible threshold.

At $t=a+\lambda w$ put the guard at $Y=c(t)-8\lambda F_* w$ using the chord $AZ$ and the least $F_i$. The upper estimate in (5) follows from (4). For the lower estimate pair each start with a minimizer $j$. A common right witness has gap at least the first median and at most the second upper quartile. Its deficit below the extended chord, divided by its horizontal distance from $i$, is at most $6F_*$. Interpolation to that witness puts the right median line above $Y$. This cancels the possibly much larger slope at $i$. The maximum of the right median and $4(L_i(t)-Y)/w$ is admissible and makes (3) contain $Y$.

Choose a remaining hull of least width. The guard hits every remaining hull sharing any selected registration. The chosen hulls consume disjoint registrations. Reflection exchanges the two witness lists while keeping the starting point. This proves both versions.
