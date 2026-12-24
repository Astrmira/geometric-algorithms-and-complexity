# 1346　整块投影的加法能量，允许任意重数

2026-12-24 UTC · 手册第 2 问 · [换图后的单块限制](1345_uniform_projective_projections_of_unbalanced_blocks_and_arbitrary_row_origins_and_units.md#main) · [小差集的生成](1341_low_doubling_sets_and_their_projective_quotients_cannot_cover_the_early_stars.md#span) · [逐行能量](1342_a_power_saving_in_additive_energy_after_independent_projective_changes_on_all_stars.md#main) · [Reiher–Schoen](https://arxiv.org/abs/2308.10245) · [English proof](#english)

<a id="main"></a>

## 1　两次独立抽样相加后，碰撞概率必须下降

取 1345 的任一方向和任意固定 $0<\beta\le1$，$b=m^\beta$。在至多 $mb^2$ 个标号、$m^2 b$ 条行内取任一批 $L$ 个指定关联，取同一射影投影与任意逐行仿射变换，略去无定义项后计 $L$。令各项值为 $U_e$。任选公共精度 $0\le\delta\le\min_i |A_i|\eta$，只在有选中项的行上取最小值。令
$$
 Q_\delta=\#\{(e,f):|U_e-U_f|\le\delta\},\quad
 E_\delta=\#\{(e,f,g,h):|U_e+U_f-U_g-U_h|\le\delta\}.
$$
所有元组均有序，标号可以重复。

**定理。** 存在 $\sigma>0$，对所有 $L\ge m^{2-\sigma} b^2$，
$$
                          E_\delta\le m^{-\sigma}L^2 Q_\delta .    \tag{1}
$$
因此独立均匀选出的两项之和，其碰撞概率至多为单项碰撞概率的 $m^{-\sigma}$ 倍。精确相等时即二阶 Rényi 熵增加至少 $\sigma\log m$。这里允许任意大重数，且比较的是不同长行之间的项。这个比较比单独限制每一行的加法能量多了一项要求。

<a id="weighted"></a>

## 2　对重数分层

若失败，沿 $\sigma\downarrow0$ 取 $L\ge m^{2-o(1)}b^2$ 且 $E_\delta\ge m^{-o(1)}L^2 Q_\delta$。正精度时把 $U_e/\delta$ 取到最近的整数，零精度时用原值。记取整后的重数函数为 $f$，以有限实数支撑作离散卷积，$Q=\|f\|_2^2\le Q_\delta$。如 1342，以至多七个整数偏移比较，得
$$
           7\|f*f\|_2^2\ge E_\delta\ge m^{-o(1)}L^2 Q .
$$
分为 $O(\log m)$ 层 $f_j=f\,\mathbf1_{2^j\le f<2^{j+1}}$。对任意两个实值有限支撑函数，
$$
  \|f_i*f_j\|_2^2
  = \left\langle f_i*\widetilde f_i, f_j*\widetilde f_j\right\rangle
  \le \|f_i*f_i\|_2\|f_j*f_j\|_2 ,
$$
其中 $\widetilde f_i(x)=f_i(-x)$，最后用到和与差的精确能量相等。展开 $f*f$ 后作三角不等式，必有一层满足
$$
             \|f_j*f_j\|_2^2\ge m^{-o(1)}L^2 Q .
$$
而左端至多 $\|f_j\|_1^2\|f_j\|_2^2$，所以 $\|f_j\|_1\ge m^{-o(1)}L$。记该层支撑为 $Z$，重数在 $[r,2r)$。于是
$$
            (2r)^4 E(Z)\ge m^{-o(1)} L^2 Q
                       \ge m^{-o(1)}r^4 |Z|^3 .
$$

由 [Reiher 与 Schoen](https://arxiv.org/abs/2308.10245) 的定理，取 $Z'\subseteq Z$，大小至少 $m^{-o(1)}|Z|$，差集倍数 $m^{o(1)}$。用 1341 式 (1)，$Z'$ 每项由同一份 $m^{o(1)}$ 个实数的表作有符号和给出。正精度时乘上 $\delta$，追加这一个公共参数即可。

这为至少 $r |Z'|\ge m^{-o(1)}L$ 个关联给出次数至多二、系数为整数的近似表示，误差至多 $\delta/2$。与 1345 用 $p=2,\gamma=1/2$ 矛盾。$\square$

<a id="sites"></a>

## 3　每个标号只计一次

若块内有 $m^{1+o(1)}b^2$ 个标号，每个标号度为 $m^{1+o(1)}$，取 $A_i=1,C_i=0$。未定义的标号由 1345 第 2 节至多有 $O(g(mb^2+m^2 b)/m^{1-o(1)})$ 个。其余标号各计一次，令数目为 $N$。此时投影值不再依赖行。对标号定义同样的 $E_\delta^{\rm site},Q_\delta^{\rm site}$。将重复计数消去，得
$$
       E_\delta^{\rm site}\le
                    m^{-\sigma+o(1)} N^2 Q_\delta^{\rm site}.       \tag{2}
$$
因为每个四元组有 $m^{4+o(1)}$ 份，每对有 $m^{2+o(1)}$ 份，且 $L=Nm^{1+o(1)}$。对任意仍有 $Nm^{-o(1)}$ 项的子集同样成立。

式 (2) 强制的是真实投影上的能量损失。还缺从关联数本身或从后来的行列式序列推出与之冲突的下界。不能由 (1) 直接报告一般凸集弱网有新的上界。

<a id="english"></a>

## English proof

Use the projections and independent row shifts and scales of 1345, in either orientation. Choose $L$ flags of defined value in a block of at most $mb^2$ sites and $m^2 b$ rows with $b=m^\beta$ for fixed $0<\beta\le1$. Take any $0\le\delta\le\min_i|A_i|\eta$ on the chosen rows. Write $Q_\delta$ for the number of ordered pairs equal within $\delta$ and $E_\delta$ for the number of ordered quadruples with pair sums equal within $\delta$. For some $\sigma>0$ and every $L\ge m^{2-\sigma} b^2$ we have $E_\delta\le m^{-\sigma}L^2Q_\delta$.

Otherwise take failures along $\sigma\to0$. For positive tolerance round $U_e/\delta$ to the nearest integer. For zero tolerance use the values themselves. With multiplicity function $f$ we have $Q=\|f\|_2^2\le Q_\delta$ and $7\|f*f\|_2^2\ge E_\delta\ge m^{-o(1)} L^2 Q$ by Cauchy–Schwarz at each shift. Split $f$ into $O(\log m)$ dyadic levels. By the difference convolution identity and Cauchy–Schwarz, $\|f_i*f_j\|_2^2\le\|f_i*f_i\|_2\|f_j*f_j\|_2$. The triangle inequality gives a level with $\|f_j*f_j\|_2^2\ge m^{-o(1)} L^2 Q$. As the left side is at most $\|f_j\|_1^2\|f_j\|_2^2$, this level carries mass at least $m^{-o(1)}L$. On its support $Z$ of multiplicities in $[r,2r)$ we have $(2r)^4 E(Z)\ge m^{-o(1)}r^4 |Z|^3$.

By [Reiher and Schoen](https://arxiv.org/abs/2308.10245) take a subset of $Z$ of size at least $m^{-o(1)}|Z|$ and difference ratio at most $m^{o(1)}$. By 1341 its elements are signed sums of a common list of $m^{o(1)}$ generators. Include $\delta$ for rescaling in the positive tolerance case. We have degree at most two and error at most $\delta/2$ on $m^{-o(1)}L$ flags, contradicting 1345. With no row transformation and uniform degrees $m^{1+o(1)}$, replacing flags by sites divides the respective counts by $m^{4+o(1)}$ and $m^{2+o(1)}$, giving (2). $\square$
