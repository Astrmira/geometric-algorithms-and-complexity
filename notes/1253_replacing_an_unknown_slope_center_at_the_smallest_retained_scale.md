# 1253　在保留的最小尺度上替换未知中心

2026-12-24 UTC · 手册第 2 问 · [两次选取](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#menu) · [斜率检验](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) · [斜截面](1252_an_oblique_cut_for_one_sided_altitude_dispersion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　真实中心不必在候选表中

在 [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) 的一对带内，按 [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) 选到实际的 $A,B$，均来自 $S$，凸集取保留的 $S$ 的像的凸包。固定任意小常数 $\delta>0$。在 1250 中预取 $\lambda$ 小于 $c_0,\delta c_1/100,q c_1/100$，第二步取 $J=42$。$c_0,c_1$ 的选取先于 $\delta,\lambda$。

事后固定 $a_0\in A,b\in B$。记
$$
 \theta_0=\theta(a_0,b),\qquad W=L_B(a_0,b),\qquad U=H_B(a_0,b).
$$
只要求这对通过 1251 的第一项检验，即离 $\theta_0$ 至多 $W/\Gamma$ 的 $\theta(a_0,B)$ 项至少有 $|B|E^{-40}$ 个。考察 $a\in A$ 中满足
$$
 d_a=|\theta(a,b)-\theta_0|,\qquad
      0<d_a\le 2W/D,\qquad |x_a-x_{a_0}|\le3d_a/U                  \tag{1}
$$
的全部项。

**定理 1。** 经过 1250 的递归和另付 $R^2 E^{O(1)}$ 个预选点，若还未命中，则**对所有上述真实中心及列**，除去少于 $\delta |A|$ 个考察项，$d_a$ 只占 $O(E^{100})$ 个二进档。没有对原表的最小距离作假设。

<a id="menu"></a>

## 2　预先列举什么

在每个坐标系和方向，遍历左带中 $c\in Z$。以该点为中心，对整个右带输入按 $\theta(c,\cdot)$ 排序，取 1250 第二步的代表表。遍历其中一个代表 $b_0$ 和右带中一个 $b_1\in Z$。置
$$
              s_0=\theta(c,b_0),\qquad h=|\theta(c,b_1)-s_0|.
$$
若 $h>0$，以两种符号都作 [1252 的网](1252_an_oblique_cut_for_one_sided_altitude_dispersion.md#main)，取 $J=42,\ \tau=\delta c_1/10$。所有选择合计仍为 $E^{O(1)}$ 次，且只用输入。

<a id="proof"></a>

## 3　证明其中一次选择适用

若 (1) 的项不足 $\delta |A|/2$，结论直接成立。否则按 $d_a$ 递增取前 $\lceil\delta |A|/4\rceil$ 项，以最大值为 $d_*$。它们全在左带与两条带状限制的交中，
$$
  |x-x_{a_0}|\le3d_*/U,\qquad
  |y-y_{a_0}-\theta_0(x-x_{a_0})|\le1.002d_* .                     \tag{2}
$$
第二条用到 $|y_a-y_{a_0}-\theta_0(x_a-x_{a_0})|=(x_b-x_a)d_a$。故 $Z$ 中有左带 $c$ 满足 (2)。丢掉 $d_a<d_*$，再单列 $d_*\le d_a<10^4 d_*$ 的常数个档。以下只看 $d_a\ge10^4 d_*$。

对右带中任意 $w$，若 $|\theta(a_0,w)-\theta_0|\le U$，由 (2) 得
$$
         |\theta(c,w)-\theta(a_0,w)|\le(1.002+3)d_*\le5d_*.
$$
由于 $5d_*\le10W/D$，通过第一项检验的那批至少 $|B|E^{-40}\ge k/E^{42}$ 个右侧项，全在以 $c$ 为中心的区间 $|\theta(c,w)-\theta_0|\le10^{-6}W$。故有第二步代表 $b_0$ 在该区间。另一方面
$$
                W\le|\theta(a_0,w)-\theta_0|\le U
$$
含至少 $q|B|$ 项，定义的是右带内两个角区间的并。因此有 $Z$ 代表 $b_1$ 满足它。注意这一次是用**真实中心**定义命中范围，而预选时只列举代表。所得参数满足
$$
                   .99W\le h\le1.01U .
$$
上述右侧密集区间中的实际项都满足 1252 的 (1)。

对每个留下的 $a$，按 $y_a-y_{a_0}-\theta_0(x_a-x_{a_0})$ 的符号取 $\gamma$。用第 2 节同一组 $c,s_0,h$ 构造 $\ell$。从原绝对值 $(x_b-x_a)d_a$ 到 $\alpha=\ell(a)$ 的误差至多
$$
     1.002d_*+(10^{-6}W+h/100)\frac{3(d_a+d_*)}{U}
                    <.04d_a.
$$
故 $.95d_a\le\alpha\le1.05d_a$，特别地 $\alpha\le10^{-5}h$，又有
$$
                   |x_a-x_c|\le3(d_a+d_*)/U\le 10\alpha/h.
$$
这就是 1252 的 (2)。对两种符号用其引理，各只需去掉少于 $\tau k$ 项，每个高度档对应常数个 $d_a$ 档。加回单列档并合计例外，少于 $\delta |A|$。$\square$

这里利用两个不同的分位数。可能 $U/W$ 极大。斜截尺度只保证在 $[.99W,1.01U]$ 中，纵向误差用下端，横向误差用上端；没有把两个分位数当成同阶。

<a id="english"></a>

## English proof

Use actual lists $A,B$ from [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) in a chart of [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart), both drawn from $S$. Fix $\delta>0$ small and then $\lambda<\min(c_0,\delta c_1/100,q c_1/100)$, and use $J=42$. For an actual $a_0,b$ satisfying the first test of 1251 write $\theta_0,W,U$ as above. We claim that, after the stated recursions and $R^2E^{O(1)}$ additional points, a missed hull has the following property simultaneously for all these choices. The distances in (1) use $O(E^{100})$ dyadic bins after fewer than $\delta|A|$ exceptions.

For every selected left $c\in Z$, use the second selection of 1250 in slope order from $c$ on the right input. Enumerate a representative $b_0$ there and a right $b_1\in Z$. For the resulting $s_0$ and every $h>0$ so obtained, apply [1252](1252_an_oblique_cut_for_one_sided_altitude_dispersion.md#main) with both signs, $J=42$ and $\tau=\delta c_1/10$. There are $E^{O(1)}$ choices.

If fewer than $\delta|A|/2$ rows satisfy (1), we are done. Otherwise let $d_*$ be the largest of the smallest $\lceil\delta|A|/4\rceil$ distances. These rows satisfy (2), since the absolute transverse offset from $a_0$ is $(x_b-x_a)d_a$. Hence there is a left $c\in Z$ satisfying (2). Discard distances below $d_*$ and record the constant number of bins up to $10^4d_*$. For any right $w$ with $|\theta(a_0,w)-\theta_0|\le U$, shifting to $c$ changes its slope by at most $5d_*\le10W/D$. The at least $|B|E^{-40}\ge k/E^{42}$ real labels within $W/\Gamma$ of $\theta_0$ from $a_0$ now lie within $10^{-6}W$ of $\theta_0$ from $c$. Select $b_0$ in that interval. The angular annulus from $a_0$ between radii $W,U$ contains at least $q|B|$ labels, so it contains a right $b_1\in Z$. Consequently $.99W\le h\le1.01U$, and the real cluster satisfies (1) of 1252.

For $d_a\ge 10^4d_*$ choose $\gamma$ to agree with the original transverse offset. The error in replacing its absolute value by $\alpha=\ell(a)$ is bounded by the displayed estimate in §3. Thus $.95d_a\le\alpha\le1.05d_a$, $\alpha\le10^{-5}h$ and $|x_a-x_c|\le10\alpha/h$. The two applications of 1252 discard fewer than $2\tau k$ labels and each height bin gives constantly many distance bins. Including the initial exceptions proves the claim. No bounded ratio $U/W$ is needed. $\square$
