# 1888　两份画法的平滑线积分，逐个频带控制二阶矩

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [带对计数](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#strips) · [碰撞概率](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) · [有限核验](../experiments/handbook_20261223/paired_strips_and_frequency_bands.py) · [English proof](#english)

<a id="main"></a>

## 1　两个独立方向上的尺度

取 $\mathbb F=\mathbb R$ 或 $\mathbb C$，$e=\dim_{\mathbb R}\mathbb F$。令 $\rho$ 为 $(\mathbb F^2)^2$ 上支撑有界、总质量至多一的正测度。允许原子。两个分量以 $(x_h,y_h)$ 表示，线以 $y_h=s_hx_h+b_h$ 表示。在一个固定有界区域上对 $(s_1,b_1,s_2,b_2)$ 取 Lebesgue 积分。用归一化高斯
$$
          G_t(z)=\pi^{-e/2}t^{-e}\exp(-|z|^2/t^2),
          \qquad K_t(s,b;x,y)=G_t(y-sx-b).
$$
$R_t$ 表示将 $K_t$ 对点积分，$D_t=R_t-R_{2t}$。例如 $R_t\otimes R_v$ 用的是两个核的乘积，作用在同一份 $\rho$ 上。记
$$
 \mathcal B_\rho(r)=r^{-4e}\iint
          \mathbf1_{\{|z-z'|\le r\}}\,d\rho(z)\,d\rho(z')
$$
为尺度 $r$ 的归一化碰撞量。单份边缘的定义将 $4e$ 改成 $2e$。这等价于在边长 $r$ 的格上将质量平方求和再乘相同因子。小格中的两点互距至多 $Cr$，而 $Cr$ 球只交有界多个格，用 $2xy\le x^2+y^2$ 及固定倍的细分即可来回比较。

**引理。** 对 $0<t\le v\le1$，
$$
   \|(D_t\otimes D_v)\rho\|_2^2\le C (tv)^e\mathcal B_\rho(t),
   \qquad
   \|(D_t\otimes R_1)\rho\|_2^2\le C t^e\mathcal B_{\rho_1}(t),    \tag{1}
$$
其中 $\rho_1$ 是第一边缘。两份可以互换，$R_1\otimes R_1$ 有常数上界。

**证明。** 在截距上作 Fourier 变换，实内积取 $\operatorname{Re}(\bar u v)$。一个差核给出的乘子是
$$
               H(t\zeta)=\exp(-t^2|\zeta|^2/4)-\exp(-t^2|\zeta|^2).
$$
在另一个变量 $x$ 上的频率为 $-\bar s\zeta$。固定 $\zeta\ne0$，从 $s$ 换到这个频率的实 Jacobian 为 $|\zeta|^e$。因 $e\le2$，
$$
                    |H(t\zeta)|^2|\zeta|^{-e}
                                 \le C t^e\exp(-c t^2|\zeta|^2).
$$
又因 $|s|\le C_0$，指数内可加 $|\bar s\zeta|^2$，减小 $c$ 即可。对两个截距用 Plancherel，再作上述两次换元，左端第一个平方范数至多
$$
            C(tv)^e\int|\widehat\rho(\xi)|^2
                                      \exp(-c' t^2|\xi|^2)\,d\xi .
$$
这里把较粗的 $v$ 一并降至 $t$。按高斯的 Fourier 反演，积分为常数乘 $t^{-4e}$ 倍对两份 $\rho$ 的高斯距离核积分。按格求和，距为 $j$ 个格宽的格对付 $C\exp(-c''j^2)$，用 $2xy\le x^2+y^2$ 即得 (1)。这些操作对有限测度成立，在固定斜率下对截距已作高斯平滑。

若第二份为 $R_1$，先固定它的斜率和截距，用其有界正核给 $\rho$ 加权再取第一边缘，所得测度至多 $C\rho_1$。对它作一次同样的 Fourier 估计，再积回第二份参数。$\square$

<a id="level"></a>

## 2　四阶矩何时可能达到上界

现在 $\rho$ 取自 [1887](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#main) 中两份画法共同的合格点，限制在固定有界仿射坐标片内，质量不增。两个坐标片可以单独选。固定射影变换在有界片内只引入常数。设
$$
             t=m^{-u/e+o(1)},\qquad v=m^{-w/e+o(1)},\qquad
                            0\le w\le u<1/2.
$$
所有坐标片和取值范围都可从固定有限表中选取。设有一个非负数 $B(u)$，使 $\mathcal B_\rho(t)\le m^{B(u)+o(1)}$。则
$$
       \|(D_t\otimes D_v)\rho\|_4^4
                         \le m^{B(u)-u+w+o(1)} .                   \tag{2}
$$
若两份在第一层也都合格，$u=w>0$ 且 $B(u)\ge u$，则 (2) 的右端指数可**严格降低**，即不能沿子列有左侧 $\ge m^{B(u)-o(1)}$。含 $R_1$ 的首项、边项四阶矩均至多 $m^{o(1)}$。

**证明。** 一个宽 $t$ 的带可用 $O(t^{-e})$ 个球覆盖，故由单份的球界，带的质量至多 $t^e m^{o(1)}$。把宽度放大 $\log m$ 倍，估计只差次幂因子，带外的高斯核小于任意固定负幂。使用较细的第一带，两个核的乘积积分至多 $v^{-e}m^{o(1)}=m^{w+o(1)}$。这也控制差核乘积的绝对值。与 (1) 相乘得到 (2)。单份边缘归一化碰撞量至多 $m^{o(1)}$，故含 $R_1$ 的项也满足所述结论。

设 $u=w>0$。写 $Z=(D_t\otimes D_v)\rho$。若四阶积分至少 $m^{B(u)-o(1)}$，因二阶积分至多 $m^{B(u)-2u+o(1)}$，取充分慢趋零的 $\eta>0$，仍有
$$
            \int_{\{|Z|\ge m^{u-\eta}\}}|Z|^4
                                      \ge m^{B(u)-o(1)} .          \tag{3}
$$
把差展开成四项。每个入选位置的宽度 $m^{-u/e+o(1)}$ 的两条带必有至少 $m^{-u-o(1)}$ 的公共质量。由 $|Z|\le m^{u+o(1)}$，(3) 中集合的体积至少 $m^{B(u)-4u-o(1)}$。按半径 $m^{-u/e}$ 装球，可取至少 $m^{B(u)-o(1)}$ 个分离位置。线的仿射参数距离与射影距离在有界片内可比，这与 [1887 第 3 节](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#strips) 直接矛盾。$\square$

频率估计使用了**两个**独立的斜率变量。若把两条带换成同一条带的两次计数，换元只有一份 Jacobian，(1) 的增益随之减小。

---

<a id="english"></a>
# Second moments of smoothed line integrals in two drawings

## 1. Two scales in independent directions

Let $\mathbb F$ be real or complex, with $e=\dim_{\mathbb R}\mathbb F$. Take a positive measure $\rho$ of mass at most one and bounded support on $(\mathbb F^2)^2$, possibly atomic. Write the two components as $(x_h,y_h)$ and lines as $y_h=s_hx_h+b_h$. Integrate over a fixed bounded region in $(s_1,b_1,s_2,b_2)$ with Lebesgue measure. Use
$$
          G_t(z)=\pi^{-e/2}t^{-e}\exp(-|z|^2/t^2),
          \qquad K_t(s,b;x,y)=G_t(y-sx-b).
$$
Let $R_t$ integrate $K_t$ against the point measure, and set $D_t=R_t-R_{2t}$. For instance $R_t\otimes R_v$ integrates the product of the two kernels against the same $\rho$. Write
$$
 \mathcal B_\rho(r)=r^{-4e}\iint
          \mathbf1_{\{|z-z'|\le r\}}\,d\rho(z)\,d\rho(z')
$$
for normalized collisions at scale $r$. For the individual marginals replace $4e$ by $2e$. Equivalently up to constants, sum squared masses of grid cells of side $r$ with the same prefactor. This follows by bounded overlap at a fixed multiple of the scale, subdivision and $2xy\le x^2+y^2$.

**Lemma.** For $0<t\le v\le1$,
$$
   \|(D_t\otimes D_v)\rho\|_2^2\le C (tv)^e\mathcal B_\rho(t),
   \qquad
   \|(D_t\otimes R_1)\rho\|_2^2\le C t^e\mathcal B_{\rho_1}(t),    \tag{1}
$$
where $\rho_1$ is the first marginal. The two copies can be exchanged, and $R_1\otimes R_1$ is bounded.

**Proof.** Fourier transform in the intercepts, using the real inner product $\operatorname{Re}(\bar u v)$. One difference kernel supplies the multiplier
$$
               H(t\zeta)=\exp(-t^2|\zeta|^2/4)-\exp(-t^2|\zeta|^2).
$$
The frequency in $x$ is $-\bar s\zeta$. For fixed $\zeta\ne0$ the change of variables from $s$ to this frequency has real Jacobian $|\zeta|^e$. Since $e\le2$,
$$
                    |H(t\zeta)|^2|\zeta|^{-e}
                                 \le C t^e\exp(-c t^2|\zeta|^2).
$$
As $|s|\le C_0$, one can include $|\bar s\zeta|^2$ in the exponent by decreasing $c$. Apply Plancherel in both intercepts and make the two changes of variables. The first squared norm in (1) is at most
$$
            C(tv)^e\int|\widehat\rho(\xi)|^2
                                      \exp(-c' t^2|\xi|^2)\,d\xi ,
$$
where the coarser $v$ has been reduced to $t$ in the exponential. Gaussian Fourier inversion gives the integral as a constant times $t^{-4e}$ times the integral of a Gaussian distance kernel over two copies of $\rho$. Cells at distance $j$ grid units have weight at most $C\exp(-c''j^2)$. Sum using $2xy\le x^2+y^2$. This calculation holds for finite measures since the intercept variables at fixed slopes are already smoothed.

For $R_1$ in the second copy, fix its slope and intercept and weight $\rho$ with the resulting bounded positive kernel. The first marginal is dominated by $C\rho_1$. Apply the one-copy Fourier estimate and integrate back over the second parameters. $\square$

## 2. When can the fourth moment reach its bound?

Now take $\rho$ from points good in both drawings of [Note 1887](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english), restricted to fixed bounded affine charts, with weights possibly decreased. The charts can be chosen separately. Fixed projectivities in these charts only cost constants. Let
$$
             t=m^{-u/e+o(1)},\qquad v=m^{-w/e+o(1)},\qquad
                            0\le w\le u<1/2.
$$
Charts and parameter regions may come from fixed finite lists. Suppose $B(u)\ge0$ and $\mathcal B_\rho(t)\le m^{B(u)+o(1)}$. Then
$$
       \|(D_t\otimes D_v)\rho\|_4^4
                         \le m^{B(u)-u+w+o(1)} .                   \tag{2}
$$
If the points are good at level one in both, $u=w>0$ and $B(u)\ge u$, then the exponent admits a **strict saving**. The left side cannot be at least $m^{B(u)-o(1)}$ along a subsequence. Terms involving $R_1$ have fourth moments at most $m^{o(1)}$.

**Proof.** Cover a strip of width $t$ by $O(t^{-e})$ balls. Its mass is at most $t^e m^{o(1)}$ by the individual cap. Widen it by a factor $\log m$ at subpower cost, leaving a Gaussian tail smaller than every fixed inverse power. Using the narrower first strip, the integral of the two kernels is at most $v^{-e}m^{o(1)}=m^{w+o(1)}$. The same bound applies to the absolute value for the difference operators. Combine this with (1) for (2). The normalized collisions of a single marginal are at most $m^{o(1)}$, giving the assertion for terms involving $R_1$.

Suppose $u=w>0$ and put $Z=(D_t\otimes D_v)\rho$. If the fourth moment is at least $m^{B(u)-o(1)}$, the second moment bound $m^{B(u)-2u+o(1)}$ gives, for $\eta>0$ tending to zero slowly,
$$
            \int_{\{|Z|\ge m^{u-\eta}\}}|Z|^4
                                      \ge m^{B(u)-o(1)} .          \tag{3}
$$
Expand the differences into four terms. At each selected location the two strips of width $m^{-u/e+o(1)}$ must carry joint mass at least $m^{-u-o(1)}$. Since $|Z|\le m^{u+o(1)}$, the region in (3) has volume at least $m^{B(u)-4u-o(1)}$. Packing at radius $m^{-u/e}$ gives at least $m^{B(u)-o(1)}$ separated locations. Affine parameter distance and projective distance on lines are comparable in the bounded charts. This contradicts [Note 1887, Section 3](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english). $\square$

The frequency estimate uses two independent slope variables. Counting a single strip twice would give only one Jacobian and reduce the gain in (1).
