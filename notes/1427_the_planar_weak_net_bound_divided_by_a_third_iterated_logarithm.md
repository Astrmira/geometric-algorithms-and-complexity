# 1427　任意平面点集的凸集弱网上界再除以三重对数

2026-12-24 UTC · 手册第 2 问 · [原递推及横距集中](1408_joining_records_on_a_vertical_line_improves_the_planar_weak_net_bound.md#english) · [参数格与刺点](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [嵌套分割](1426_a_common_cut_inside_nested_cells_saves_a_logarithm.md#descent) · [English proof](#english)

<a id="main"></a>

## 1　一般位置、有限支撑与几何上界

令 $f_2(R)$ 为平面有限支撑概率分布上，刺穿所有质量至少 $1/R$ 的凸集所需点数的最坏值。用二进对数，记
$$
 T=\lceil\log(2R)\rceil,\qquad H=\lceil\log(2T)\rceil,\qquad
                          E=H/\log(2H).
$$

**定理。** 对 $R\ge2$ 有
$$
                 f_2(R)=O(R^{3/2}T E)
             =O\left(R^{3/2}{\log R\log\log R\over\log\log\log R}\right)
                                                                        \tag{1}
$$
其中最右式只在 $R$ 充分大时使用。此前 1408 的 $H$ 换成了 $E$。下界见 [逐线选位](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main)，幂次差距仍在。

## 2　把分割费用代入几何估计

沿用 1408 第 6 节。每一粗带 $N$ 个标号、$s$ 条细条，候选基边共用一份分组分布。组大小至多 $\lceil N/r^2\rceil$，组内点对的同组概率总和为 $U$。凸包未被分割守卫及三角形网命中时，预期相遇的组数至多 $C_0r$，其中三角形含标号数均小于 $\eta k/r$，$k=\lceil n/R\rceil$。考虑有横跨基边且带内至少 $\delta k$ 个选择标号在其上方的凸包。反向族另做一次。

横距集中守卫花费 $O_\delta(R^{5/4})$。保留后，逐项不超过同组概率的通过权在某个短区间内达到
$$
                  W={\delta kD\over16 A_0 T},\qquad
                  D={\delta k\over8C_0 r},
$$
$A_0 T$ 为横距区间数的上限。单个起点至多供应 $D$。记 1420 的绝对常数为 $D_0$，把细条人数门槛的分母常数增大到 $C\ge64D_0 A_0/\delta$，则每条贡献至多 $kD/(CT)\le W/(4D_0)$。

对每个短区间，按 1420 用一棵参数格森林，$q=W/D_0$。由 1426 分割，各区间按原始权相加只付一次 $U$。于是总刺点费用为
$$
          O_{\delta,C_0}\left(R^{5/4}+{U r T\over k^2}
                 \left({\log(2s)\over\log\log(4s)}\right)^2\right).
                                                                        \tag{2}
$$
此处无需 1423 的附加支撑测试，也无需 1408 的固定截线引理。

## 3　参数选择

先选充分大的固定粗带数 $B$，再定 $\delta=1/(6B)$、细条常数 $C$ 和小常数 $\eta$。取
$$
           s=2^{\lceil\log(MT^3)\rceil},\qquad
                   r=\lceil\sqrt R\,E\rceil
$$
其中 $M$ 在 $C$ 以后充分大。固定常数下 $s\le r$ 对充分大的 $R$ 成立。于是 $\log(2s)/\log\log(4s)=O_M(E)$。等权复制到每带 $N\ge r^2$，得 $U\le n^2/r^2$。用 1408 第 7 节的中间半数选带法和其余守卫，非递归项是
$$
        O\left(RrT+r^2+R^{5/4}+{R^2 T E^2\over r}\right)
                                     =O(R^{3/2}TE).
$$

两类递归分别为 $B$ 次参数 $200R/B$，$Bs$ 次参数 $2CTR/(Bs)$。$H/\log(2H)$ 在这里 $H\ge2$ 的整数上不下降。归纳系数分别至多 $200^{3/2}/\sqrt B$ 和 $(2C)^{3/2}/\sqrt{BM}$，依次压到 $1/4$ 以下。小参数用二次界。复制、扰动、还原空交以及实权有理逼近同 1408，得到 (1)。

<a id="english"></a>

## English proof

Put $T=\lceil\log_2(2R)\rceil$, $H=\lceil\log_2(2T)\rceil$ and $E=H/\log_2(2H)$. We claim $f_2(R)=O(R^{3/2}TE)$ for arbitrary finitely supported probability measures.

Use the setup of Section 6 of Note 1408. After the horizontal concentration guards, the passing pairs starting in some short interval have selected weight at least $W=\delta kD/(16 A_0 T)$ where $D=\delta k/(8C_0r)$ is the cap per start. Taking the fixed strip threshold denominator $C\ge64D_0A_0/\delta$ bounds each strip's contribution by $W/(4D_0)$, with $D_0$ the absolute constant of Note 1420. Apply its forest reduction with $q=W/D_0$ separately in each short interval. The original total weight $U$ of co-grouped pairs is used only once. Note 1426 gives the cost
$$
        O_{\delta,C_0}\left(R^{5/4}+{U r T\over k^2}
              \left({\log_2(2s)\over\log_2\log_2(4s)}\right)^2\right).
$$

Take $B$ sufficiently large, then the strip threshold constant $C$, then $M$ sufficiently large. Set $s=2^{\lceil\log_2(MT^3)\rceil}$ and $r=\lceil\sqrt R\,E\rceil$. For large $R$, $s\le r$. With $U\le n^2/r^2$ after replication, the nonrecursive cost in Section 7 of Note 1408 is
$$
          O(RrT+r^2+R^{5/4}+R^2TE^2/r)=O(R^{3/2}TE).
$$
The two recursive coefficients are bounded by $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$ because $E$ is nondecreasing. Both can be made less than one quarter. The quadratic bound for bounded parameters and the same replication, perturbation and approximation steps give the claim.
