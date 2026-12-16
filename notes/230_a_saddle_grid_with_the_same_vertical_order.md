# 230　同一批投影和相同上下次序，最小切割仍可相差一整次幂

2026-12-16 · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [满秩归约](212_full_visible_rank_preserves_the_cutting_problem.md) · [真实输入与覆盖](222_turning_two_terrains_into_disjoint_triangle_cuttings.md) · [凹屋面的界](228_sharp_first_term_for_two_projected_layers.md) · [只变一次可见换面](231_one_visible_switch_controls_the_full_quadratic_gap.md)

<a id="result"></a>

## 1　先把换面全都去掉

用 $\tau(S,K)$ 表示每个开单元至多遇到 $K$ 张输入时，内点不交、覆盖全空间所需的最少单形数。$\tau_{\rm cov}$ 允许输出重叠。取 $h\ge 1$，$D=h+1$。

**定理 1。** 存在两份各含 $n=2h$ 张两两不交的闭三角形的输入 $S_0,S_1$，可取一般位置。两份输入中所有对应的投影三角形完全相同。在每个投影点，所有在场标签的上下次序完全相同。两组之间只须把指定的 $h$ 张三角形一起竖直平移。同时对每个整数 $K\ge0$ 有
$$
\begin{aligned}
 \tau(S_0,K)&\asymp\tau_{\rm cov}(S_0,K)\asymp (1+h/(K+1))^2,\\
 \tau(S_1,K)&\asymp\tau_{\rm cov}(S_1,K)\asymp 1+h/(K+1).
\end{aligned}                                                       \tag{1}
$$
在手册的 $K=\lfloor n/r\rfloor$ 下分别为 $\Theta(r^2)$ 和 $\Theta(r)$。两份输入的真实相交对数、相交三元组数以及全部可见换面数同时为零。对应支撑平面连斜率都不用改。

下界出发点是 Chazelle 的鞍面多面体及错开测试点的方法，见 [Bern–Eppstein 第 52 页](https://ics.uci.edu/~eppstein/pubs/BerEpp-CEG-95.pdf#page=52)。下面直接用分离的单片作障碍，定量数出每一根弦穿过多少张，因而一份输入同时适用于所有预算。没有把多面体内部的分割下界直接用于允许穿过输入的整空间切割。

<a id="grid"></a>

## 2　两排单片和一组测试点

在坐标 $(u,v,w)$ 中，令 $s_i=i/D$，$1\le i\le h$，$\eta=1/(1000D^4)$。下排 $X_i$ 和上排 $Y_j$ 如下。
$$
\begin{aligned}
 X_i:\quad &u=s_i,\quad -2\le v\le6,\quad
             w=s_i v-\eta-l,\quad 0\le l\le 2(6-v),\\
 Y_j:\quad &v=s_j,\quad -2\le u\le6,\quad
             w=s_j u+\eta+l,\quad 0\le l\le 8(6-u).
\end{aligned}                                                       \tag{2}
$$
两排各由平行片构成，跨排两片在可能相遇的竖线上仍隔着 $2\eta$。

令 $\rho=1/(8D)$。对 $0\le i,j\le h$ 取点
$$
      p_{ij}=(u,v,uv),\qquad
      u=(i+1/2+\rho j)/D,\qquad v=(j+1/2-\rho i)/D .
$$
它们严格在相应格内。对不同两点 $p_{ij},p_{kl}$，写两水平坐标差为 $\Delta u,\Delta v$。在按比例 $t$ 内插的弦上，
$$
                      w(t)-u(t)v(t)=t(1-t)\Delta u\Delta v.           \tag{3}
$$

**若右端为负，弦横穿至少 $|i-k|$ 张不同的下排片。** 此时必有 $i\ne k$，因为同一 $i$ 下两坐标同时增减。逐一取横坐标在两端之间的 $s_a$，交点满足 (2) 的严格内点条件。确实，至少一项坐标差的绝对值不小于 $7/(8D)$，另一项不小于 $1/(8D^2)$。穿过分隔线时 $t,1-t$ 都不小于 $3/(8D)$，其中一项至少为 $1/2$。故 (3) 的绝对值介于 $\eta$ 与 $1$ 之间，另一水平坐标在 $(0,1)$ 内。

**若右端为正，弦横穿至少 $|j-l|$ 张不同的上排片。** 此时必有 $j\ne l$，因为同一 $j$ 下两坐标反向增减。逐一取纵坐标在两端之间的 $s_a$，同一估计适用。不存在右端为零的不同点对。

<a id="budget"></a>

## 3　对所有冲突预算的下界

把两个下标分别按 $K+1$ 取余。同一余数对下的不同点，无论 (3) 取哪种符号，必横穿至少 $K+1$ 张不同输入。闭的满维凸单元如包含这两点，将两点向任一内点略微移动，所得线段在开内部。所有横穿发生在真实三角形的相对内部，且严格横截，故仍穿过同一批输入。这样一个单元违反冲突预算。

所以每只合格单元至多包含 $(K+1)^2$ 个测试点，即使允许覆盖也有
$$
                     \tau_{\rm cov}(S_0,K)\ge D^2/(K+1)^2.            \tag{4}
$$
连同至少一个单元的下界即够用。全部见证只涉及有限个点对和严格横穿，任意足够小的一般扰动都保留下界。

<a id="projection"></a>

## 4　投影、支撑和上界

取
$$
 x=\epsilon a(u+\delta w-8),\quad y=a(v+\delta w),\quad z=\epsilon c w,
 \qquad a=10^{-5},\quad \delta=1/(1000D^2),\quad c=a\delta/100,         \tag{5}
$$
其中 $\epsilon$ 可为任意正数。这是可逆仿射变换。$S_0$ 用变换后的原片。$S_1$ 再把全部 $Y_j$ 同时向上平移 $20\epsilon c$。在两排片的共同投影上，由 (2) 和 (5) 有
$$
          (1+\delta(s_i+s_j))(w_Y-w_X)\ge 2\eta .
$$
因而平移以前已经是 $Y$ 在上，平移以后次序不变。各排内部的投影分别落在两两分离的 $x$ 带和两两分离的 $y$ 带里，因为 $|w|\le 64$。两份输入可在平移前用同一批顶点微扰到一般位置。投影带分离和重叠部分的高度正差在小扰动下仍成立，后者也可由紧性及闭三角形不交得到。平移是参数空间上的可逆映射，可同时避开两份输入中全部退化条件。

按坐标顺序每 $\max(1,K)$ 条带分一组，组间各切一刀。对 $S_0$ 同时使用两向，得到 $O((1+h/(K+1))^2)$ 个直角盒。每盒至多遇到 $2\max(1,K)$ 个标签。也可每 $\max(1,\lfloor K/2\rfloor)$ 条带分一组，$K\ge2$ 时不再需要细分。对 $S_1$，先用 $z=10\epsilon c$ 分开上下两排，每侧只用一个方向切，共 $O(1+h/(K+1))$ 盒。预算小于二时在各自盒内沿常数张相关支撑面精确分开。最后按 151 §3 用外框和常数复杂度凸体的三角化处理整空间。不必使相邻单元面面对齐。

支撑平面两两不同时，222 式 (2) 给 $2h/(K+4)$ 的一般下界。连同 (4) 证明 (1)。

**后续需要的余量。** $S_1$ 的上界只用到上排严格在 $10\epsilon c$ 之上和投影不变。因此将上排的变换改为
$$
                     H\longmapsto 10+(1-2\epsilon c)(H-10)             \tag{6}
$$
也成立，这里取 $0<\epsilon<1$。原上排的 $w\ge-2$，变换后 $z>17\epsilon c$。[下一篇](231_one_visible_switch_controls_the_full_quadratic_gap.md)利用 (6) 在可见换面表满秩时保持相同量级的分离。

[有限核验](../experiments/verify_quantized_switch_grids.py)直接检查真实横穿。两种量级都符合手册要求，(4) 说明两两不交和同一垂直次序仍允许首项用足。
