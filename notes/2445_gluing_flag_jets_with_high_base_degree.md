# 2445　底坐标的检验次数提高到精度指数以下，仍可把一个旗读数拼成全局多项式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2420](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md) · [2422](2422_single_algebraic_flag_reads_are_global_biforms.md) · [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md) · [2444](2444_long_flag_tubes_with_separate_base_and_root_degrees.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

用 [2444](2444_long_flag_tubes_with_separate_base_and_root_degrees.md#s1) 的图、误差及记号，包括 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的矩形比例条件。取 $d,e=m^{o(1)}$，允许零。给实数 $|w_{pi}|\le1$，点、行各有一份实多项式 $A_p(S),D_i(X)$，次数分别至多 $e,d$，且
$$
          |w_{pi}-A_p(s_i)|,\ |w_{pi}-D_i(x_p)|\le e^{-m^\rho}.
$$
两组系数模至多 $\exp(m^{o(1)})$，由星上插值得到。令 $\mathcal U$ 是 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1) 的全局空间在旗上的取值。固定
$$
       0<\theta<\rho<1,\qquad 0\le\alpha<\rho,\qquad
                       \max(\theta,\alpha)<\beta<\rho .
$$
给复多项式 $H(X,Y,S,Z)$，系数最大模为一，关于前三项的总次数至多 $m^{\alpha+o(1)}$，关于 $Z$ 的次数至多 $m^{o(1)}$。

**定理。** 若 $\operatorname{dist}_\infty(w,\mathcal U)\ge e^{-m^\theta}$，则
$$
     \boxed{\quad \#\{pi:|H(x_p,y_p,s_i,w_{pi})|\le e^{-m^\beta}\}
                              \le m^{3+\alpha+o(1)} .\quad}          \tag{1}
$$
取 $\alpha=0$ 包含 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1)。现在可以让前三项的次数与 $m$ 相差任意给定的正幂，只要精度允许。关于 $Z$ 的小次数仍重要。

<a id="s2"></a>

## 2　先传播，再在一面旗附近取一个根

反设有 $m^{3+\alpha+\epsilon}$ 面小值旗，$\epsilon>0$ 固定。取固定指数
$$
          \max(\alpha,\theta)<\lambda<\chi<\beta .
$$
下文说一项误差**小于 $\chi$ 所需**，意指它至多为 $e^{-m^{\chi+c}}$，$c>0$ 固定，可在有限次使用中减小。乘 $\exp(m^{\chi+o(1)})$、开 $m^{o(1)}$ 次方或加多项式个这样的误差后仍够。该说法不包括下文另行保留的 $e^{-m^\chi}$ 级别余项。

若 $H$ 不含 $Z$，直接与 [2444 式 (3)](2444_long_flag_tubes_with_separate_base_and_root_degrees.md#s1) 矛盾。否则保持关于 $Z$ 的次数 $k$，扰动常数项至多 $e^{-2m^\beta}$ 使在 $\mathbb C(X,Y,S)$ 上无重根，再归一。按 [2423 第 2 节](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s2) 传播，门槛取代入一端读数后的次数上界加一，为 $m^{\alpha+o(1)}$ 以内。起初至少有 $m^{2+\alpha+\epsilon-o(1)}$ 个顶点可激活。在已知两侧比例和 $t\le1$ 时，跨割旗至少为 $c t|E|$，未达门槛的未知端只占 $m^{3+\alpha+o(1)}$ 面。$t\ge1$ 时两项分别用 $c(2-t)|E|$ 和 $(2-t)m^{3+\alpha+o(1)}$。故 $m^{o(1)}$ 轮内完成。每轮插值及从实际旗到相应纤维的变动只付 $\exp(m^{\alpha+o(1)})$ 倍。于是
$$
                  H(X,s_iX+b_i,s_i,D_i(X)),\quad
                  H(x_p,y_p,S,A_p(S))
$$
的全部系数模都小于 $\chi$ 所需。

取 [2444 第 2 节](2444_long_flag_tubes_with_separate_base_and_root_degrees.md#s2) 的两管，$\eta$ 取 $e^{-m^{(\chi+\beta)/2}}$。留下的旗称为好旗。固定一面 $f=pi$。在两管的中心轴上，分别代入 $D_i(x_p+t)$ 或 $A_p(s_i+t)$。沿第一轴把行移到通过 $p$，费用至多 $\tau\exp(m^{\alpha+o(1)})$。因有一个 $Z$ 系数不太小，用 [2371 式 (2)、(3)](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3)，有同一个根 $h$ 在两轴上都跟随相应读数，误差小于 $\chi$ 所需。确实两份读数在中心几乎相等，根可按中心值选择，再各自沿轴比较。

用 Cauchy 估计取 $d+1,e+1$ 阶，故 $P^{d+1}h,Q^{e+1}h$ 在中心均小于 $\chi$ 所需。由 [2444 式 (4)](2444_long_flag_tubes_with_separate_base_and_root_degrees.md#s2)，这两项在两管中都小于 $\chi$ 所需，且 $|h|\le8$。

<a id="s3"></a>

## 3　只传送一束有限厚度的系数

令
$$
                 L=\lceil 200(k+1)(d+e+2)\rceil,\qquad
                          N=8(L+d+e+1) .
$$
两管的交含中心坐标
$$
          \xi=X-x_p,\qquad \zeta=S-s_i,\qquad
                           \nu=Y-y_p-s_i\xi
$$
中半径 $e^{-2m^\lambda}$ 的多重圆盘。用 [2420 式 (1)](2420_finite_contact_jets_by_divisibility_at_zero_and_one.md#s1) 及 Cauchy 估计至权次 $N$，得 $F_f\in\mathcal H_{d,e}$，代入 $B=Y-SX$ 后与 $h$ 的这些系数之差均小于 $\chi$ 所需，且
$$
                         \|F_f\|_{\rm rep}\le\exp(m^{\lambda+o(1)}) .
$$
这里及以下 $\mathcal H_{d,e}$ 用 [2418 第 3 节](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的代表。作上述中心平移或换回代表均只用 $\exp(m^{o(1)})$ 倍。特别地 $F_f$ 在 $p,i$ 两条纤维上的限制与 $A_p,D_i$ 的系数误差小于 $\chi$ 所需。

现在切换到 [2444 式 (1)](2444_long_flag_tubes_with_separate_base_and_root_degrees.md#s1) 的任一种管坐标 $t,u,v$。在第一种中 $\nu=v+ut$，在第二种中 $\nu=v-s_i u$。**断言** 对所有 $a+b\le L$，
$$
              [u^av^b]\,(h-F_f)(t,u,v)
                  \quad\text{在 } |t|\le m^{-B}/2
                  \text{ 上的模均小于 }\chi\text{ 所需}.             \tag{2}
$$
把第一管的 $j$ 取为 $d$，第二管取 $e$。在固定 $u,v$ 后 $F_f$ 对 $t$ 的次数至多 $j$。上式函数在零点的前 $j+1$ 个系数已由权次 $N$ 覆盖，因为换元无常数项，权至多是原总次数的两倍，且 $2(L+j)\le N$。对其 $j+1$ 阶导数，先用第 2 节的纯方向估计，再取横向系数，损失至多 $\exp(O(L m^\lambda))$。沿复线段用 Taylor 余项即可得 (2)。

置 $G_f(z)=H(z,F_f(z))$。在两种坐标下分别有
$$
      \big\|[u^av^b]G_f(t,u,v)\big\|_{\rm coeff}
               \text{ 小于 }\chi\text{ 所需}\qquad(a+b\le L).       \tag{3}
$$
确实，与 $H(z,h(z))=0$ 比较，横向只用到 (2) 中的项。每个根函数系数由 Cauchy 估计控制，代入读数的次数只有 $k$，原坐标幂次的损失为 $\exp(m^{\alpha+o(1)})$，所以这些横向系数在半长轴上均满足所需误差。它们是次数至多 $m^{\alpha+o(1)}$ 的 $t$ 多项式，读出全部系数只付 $\exp(m^{\alpha+o(1)})$ 倍。这一步用到了长轴。$G_f$ 的其余系数统一至多为 $\exp(m^{\lambda+o(1)})$，因为 $F_f$ 只被乘至多 $k$ 次。

<a id="s4"></a>

## 4　到下一面旗时只看极小邻域

设好旗 $g$ 与 $f$ 共享点或行。取相应的第二管或第一管坐标。$z_g$ 的长坐标模至多 $2m^C$，横向坐标模至多 $2\tau$。记 $T=m^\chi$。在以 $z_g$ 为心、原坐标半径 $e^{-T}$ 的复多重圆盘内，$|t|\le3m^C$，$|u|,|v|\le e^{-0.9T}$。**不要求两个中心之间有一段无分歧区域。**

用 (3) 直接对 $t$ 多项式求值。横向总次大于 $L$ 的项用模长的高次幂压住。二者合计给出
$$
                 |H(z,F_f(z))|\le e^{-0.8LT}.
$$
同样的估计对 $F_g$ 也成立。两份 $F$ 在此盘上至多为 $\exp(m^{\lambda+o(1)})$，且在 $z_g$ 值之差小于 $\chi$ 所需，因为共享的限制多项式都已恢复。该盘位于 $g$ 的两管之内。由 [2371 第 3、4 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3) 的根比较，
$$
                   \sup|F_f-F_g|\le e^{-LT/(2k)} .
$$
再用 Cauchy 估计读出总次数至多 $2(d+e)$ 的差多项式，平移并恢复代表，总损失至多 $\exp(2(d+e)T+m^{o(1)})$。故
$$
                      \|F_f-F_g\|_{\rm rep}\le e^{-5T}.              \tag{4}
$$

好旗占 $1-o(1)$。由 [2373 第 1 节](2373_merging_neighboring_centers_and_extending_to_all_labels.md#s1) 的矩形比例估计，有一个分量在两侧各占 $1-o(1)$。在其内沿简单路径相加 (4) 只多一个多项式倍数。选任一面好旗的 $F_f$，取实部。由第 3 节的限制估计，在这个分量内两端的系数误差至多为 $e^{-3T}$。再按 [2373 第 2 节](2373_merging_neighboring_centers_and_extending_to_all_labels.md#s2) 用 $1+d+e$ 门槛填完余图，$m^{o(1)}$ 轮的乘数合计至多 $\exp(m^{o(1)})$，移行只损失 $\tau\exp(m^{\lambda+o(1)})$。全旗读数误差小于 $e^{-T}$，与 $\chi>\theta$ 矛盾。$\square$

(3) 只给沿长方向的全部系数和有限个横向系数。若在第 3 节直接要求 $G_f$ 的**所有**系数小，只靠这两个长管的估计并不充分。
