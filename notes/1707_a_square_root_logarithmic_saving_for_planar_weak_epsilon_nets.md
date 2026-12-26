# 1707　平面一般凸集弱网的上界省去完整的平方根对数

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [配权归约](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) · [不同次数的方程](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#main) · [中间尺度](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) · [第一块](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 设 $\mu$ 是平面上任意有限支撑概率，$R\ge2$。存在至多
$$
                    \boxed{C\,R^{3/2}/\sqrt{\log(2R)}}              \tag{1}
$$
个平面点，使得质量至少 $1/R$ 的每个凸集都含其中一点。$C$ 绝对。此前 [1705](1705_a_triple_logarithm_in_the_planar_weak_net_bound_at_the_square_root_scale.md#main) 的三重对数因子可整个去掉。主幂仍为 $3/2$。

## 1　选择中间图

取 $T=\lceil\log_2(2R)\rceil,\ m=\sqrt R,\ b=\log(2T),\ c=1+\log(2+b)$。在 1694 式 (3) 用
$$
                 z=\eta\sqrt T,\qquad \Delta=c_2 z^{-2/3}
$$
代替原参数，其中 $0<\eta<1$ 为充分小的固定常数。只需处理充分大的 $R$。因 $1\le z\le\sqrt T$，该篇第 1 至 4 节至式 (7) 全部适用。假若预刺点之后的配权超过规定门槛，就得到相对密度至少 $\Delta$ 的早段双向割线图。点代表保留中段出现。

完全按 [1703 第 1、2 节](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) 取中间尺度 $s=\lceil T^c\rceil$ 及最大化 $e/v^{11/10}$ 的图 $H$。写 $n=|V(H)|,\ d=|E(H)|/n$。该篇的论证只要求 $s=(1/\Delta)^{\omega(1)}=m^{o(1)}$，这里仍成立。于是
$$
       n=s^{3+o(1)},\qquad d=s^{1+o(1)},\qquad
       M=1+n/d^3\le C z^2,\qquad Z=\log_2(2n)=O(bc).
$$
在 $H$ 上适用 1706。取其第一块 $P$、种子数 $S$、第一块和整图轮数 $h_0,h$。于是 $S(1+h_0)\le CM$，$h\le CZ^4$。之后从 $H$ 再用 $O(b)$ 轮即可读出整个早段图。

## 2　只对余下的方向使用长方程

仍用 1703 的真实四点标架。记 $\mathcal B=16m^6/\xi$，合并后残差 $\tau'\le 4\min(1,H_-)e^{-G/2}$。此处有比对数幂更大的余量。由 1693 命题 3 的间距及 $G\ge m^{1-o(1)}$，对每个固定 $A$，
$$
                  n^A\log\mathcal B=o(G).                            \tag{2}
$$
特别地可以使用 1706 中的绝对 $K$。

标架点在生成时直接使用常数。令 $\Psi$ 是从 $r\le2S$ 个自由种子坐标按归一叉积读出 $H$ 的映射。令 $f$ 为 $H$ 上全部旗方程，$g=f\circ\Psi$，只取 $P$ 内旗的部分为 $g_0$。所有种子都在 $P$ 中，$g_0$ 只需前 $h_0$ 轮。按 1703 第 2 节的左逆和 [1687 第 3 节](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) 的导数估计，$Dg$ 在真种子坐标的最小奇异值至少为 $\mathcal B^{-n^{O(1)}}$，初始残差至多 $\mathcal B^{n^{O(1)}}\tau'$，邻域内前两阶导数有同样形式的幂上界。

若 $P=H$，全部使用短方程，记 $r_1=0$。否则对 $Dg_0$ 取阈值 $\mathcal B^{-n^{K'}}$，$K'$ 足够大。小于此值的右奇异值数 $r_1$（含核）满足
$$
                                r_1\le C M^{19/20}.                  \tag{3}
$$
事实上，把相应子空间用 $D\Psi$ 送到 $P$ 上，因保留自由种子分量，维数不变且范数不减。旗微分的两个端点系数满足 1706 的要求，取 $B=\mathcal B^{C_0}$ 即可。仿射间距给出邻居楔积下界，近关联和固定最大模分量将其转成行列式下界，换到读出位置只改变 $\mathcal B^{n^{O(1)}}\tau'$，如 1696 第 2 节。标架点补恒零分量。由 (2) 可应用 1706 式 (2)，并用 $r_1\le 2S$，得到 (3)。

先在 $Dg_0$ 中选 $r-r_1$ 行，再用 $Dg$ 补齐。每一步在先前行的正交补中取属于相应大奇异值空间的单位方向，所得某行的距离至少为相应阈值除以总行数平方根。故方阵逆范数至多 $\mathcal B^{n^{O(1)}}$。由压缩映射得附近的正则根，全部读数连同额外 $O(b)$ 轮的移动量至多 $\mathcal B^{n^{O(1)}}\tau'\le H_- e^{-G/3}$。无自由变量时直接读取。

## 3　次数乘积和最后一次读数

按 [1696 第 3 节](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#main) 对短、长方程分别取严格高于清分母后总次数的幂，分别至多 $2^{O(1+h_0)},2^{O(1+h)}$。待测行列式的分子分母次数和对数系数和至多 $2^{O(1+h+b)}$。同该节的乘法矩阵估计（额外轮数只进待测量，见 1703 式 (5)），非零归一读数的模至少 $\exp(-W)$，其中
$$
 \begin{aligned}
 \log W
 &\le C\big(1+S(1+h_0)+(r_1+1)(1+h)+b\big)\\
 &\le C'\big(M+(M^{19/20}+1)Z^4+b\big)\\
 &\le C''\eta^2 T+o(T).
 \end{aligned}
$$
这里 $T^{19/20}(bc)^4=o(T)$，首项常数与 $\eta$ 无关。取 $\eta$ 足够小，使 $\log W\le (\log m)/2$。按 1694 第 4 节，所选中段三点的行列式经移动和归一后仍非零而模至多 $e^{-G/2}$。与 $W\le\sqrt m$ 及 $G\ge m^{1-o(1)}$ 矛盾。

于是该篇的配权断言成立。第 5 节按占用数求和、递归并去微扰的费用是 $O(m^3/z)$，代入得 (1)。$\square$

<a id="english"></a>

## A square root logarithmic saving for planar weak epsilon nets

**Theorem.** Let $\mu$ be any finitely supported planar probability measure and $R\ge2$. There is a set of at most
$$
                         C R^{3/2}/\sqrt{\log(2R)}
$$
points in the plane meeting every convex set of mass at least $1/R$. The constant is absolute. This removes the triple logarithmic factor in [1705](1705_a_triple_logarithm_in_the_planar_weak_net_bound_at_the_square_root_scale.md#english). The leading power remains $3/2$.

### 1. An intermediate graph

Put $T=\lceil\log_2(2R)\rceil,\ m=\sqrt R,\ b=\log(2T),\ c=1+\log(2+b)$. In equation (3) of [1694](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#english) take
$$
                   z=\eta\sqrt T,\qquad \Delta=c_2 z^{-2/3}
$$
for a sufficiently small absolute $\eta>0$. For large $R$ we have $1\le z\le\sqrt T$, as needed in Sections 1–4 through (7) there. A violation of the weight bound after the preliminary piercing would supply an early two-sided secant graph of relative density at least $\Delta$. The point representatives retain their middle appearances.

Choose $s=\lceil T^c\rceil$ and take the intermediate graph $H$ maximizing $e/v^{11/10}$ inside the bottom block exactly as in [1703, Sections 1–2](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#english). The scale still satisfies $s=(1/\Delta)^{\omega(1)}=m^{o(1)}$. With $n=|V(H)|$ and $d=|E(H)|/n$ this gives
$$
           n=s^{3+o(1)},\quad d=s^{1+o(1)},\quad
           M=1+n/d^3\le C z^2,\quad Z=\log_2(2n)=O(bc).
$$
Apply [1706](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#english) to $H$. Its first block $P$, seed count $S$ and two depths satisfy $S(1+h_0)\le CM$ and $h\le CZ^4$. From $H$ a further $O(b)$ rounds read the whole early graph.

### 2. Reserve long equations for the remaining directions

Use the actual four-point frame of 1703. Write $\mathcal B=16m^6/\xi$ and recall that the merged error satisfies $\tau'\le4\min(1,H_-) e^{-G/2}$. The separation in [1693, Proposition 3](1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#english), together with $G\ge m^{1-o(1)}$, gives, for every fixed $A$,
$$
                           n^A\log\mathcal B=o(G).
$$

Read the frame points as constants and write $\Psi$ for the normalized cross product map from the $r\le2S$ free seed coordinates to $H$. For all flag equations $f$ on $H$ let $g=f\circ\Psi$ and restrict to flags of $P$ for $g_0$. Every seed belongs to $P$ and $g_0$ needs only $h_0$ rounds. The left inverse in 1703, Section 2, and the derivative estimates of [1687, Section 3](1687_anchoring_the_large_table_after_a_short_seed_construction.md#english) give a least singular value of $Dg$ at the actual seed tuple of at least $\mathcal B^{-n^{O(1)}}$, initial errors at most $\mathcal B^{n^{O(1)}}\tau'$ and first two derivatives bounded by $\mathcal B^{n^{O(1)}}$ in a neighborhood of inverse power radius of this form.

For $P=H$ use only short equations and take $r_1=0$. Otherwise the number $r_1$ of right singular directions of $Dg_0$ below $\mathcal B^{-n^{K'}}$, including the kernel, is at most $CM^{19/20}$ for a sufficiently large absolute $K'$. Indeed, $D\Psi$ restricted to $P$ preserves the free seed components, hence cannot decrease norm. On the image of these directions apply 1706 with $B=\mathcal B^{C_0}$. As in [1696, Section 2](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#english), affine separation bounds the wedge of two neighbors below, near incidence and the fixed largest coordinate give the endpoint determinant bound, and passing to the read tuple changes coefficients by at most $\mathcal B^{n^{O(1)}}\tau'$. Frame variables can be padded with zeros. The singular count bound now follows from (2) in 1706 and $r_1\le2S$.

Select $r-r_1$ rows first from $Dg_0$ and complete the square matrix from $Dg$. At each step take a unit vector orthogonal to the previous rows in the corresponding large singular subspace. Some row has distance at least the relevant threshold divided by the square root of the row count. The inverse norm is thus at most $\mathcal B^{n^{O(1)}}$. Contraction gives a nearby regular root. All reads including the extra $O(b)$ rounds move by at most $\mathcal B^{n^{O(1)}}\tau'\le H_-e^{-G/3}$. If there are no free seeds use direct reads.

### 3. Degree product and final read

Use the power deformation in 1696, Section 3. The powers strictly exceeding cleared degrees for short and long equations are respectively at most $2^{O(1+h_0)}$ and $2^{O(1+h)}$. Degrees and logarithmic coefficient norms of the final numerator and denominator are at most $2^{O(1+h+b)}$. The multiplication matrix bound there, with the additional depth charged only to the tested polynomials as in (5) of 1703, gives a lower bound $\exp(-W)$ for the modulus of a nonzero normalized read, where
$$
 \begin{aligned}
 \log W
 &\le C(1+S(1+h_0)+(r_1+1)(1+h)+b)\\
 &\le C'(M+(M^{19/20}+1)Z^4+b)\\
 &\le C''\eta^2 T+o(T).
 \end{aligned}
$$
Indeed $T^{19/20}(bc)^4=o(T)$ and the leading constant is independent of $\eta$. Choose $\eta$ small enough that $\log W\le(\log m)/2$. The middle triple of 1694, Section 4, still has a nonzero normalized determinant of modulus at most $e^{-G/2}$, contradicting $W\le\sqrt m$ and $G\ge m^{1-o(1)}$.

This proves the required weight bound. Summing the occupancy groups, recursing and removing the perturbation as in Section 5 there costs $O(m^3/z)$, as claimed. $\square$
