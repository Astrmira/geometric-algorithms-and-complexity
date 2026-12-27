# 1811　只在实际平方列上施加限制，逐层选取三种增长倍率

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [原下界](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [分段计数](1792_gram_shells_with_a_fixed_first_cut_and_coordinate_dependent_integer_scales.md#main) · [投影](1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md#main) · [有理核验](../experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py) · [English proof](#english)

<a id="main"></a>

用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的 $\beta_G$，置 $r=1-\beta_G/3$，$\mathcal E=-r\ln r-(1-r)\ln(1-r)$。用下表精确小数，令
$$
 C=\tau_0\tau_1\tau_2,\qquad \bar\tau=C^{1/3},\qquad
 \xi_3=1+\frac{13\beta_G}{12}+\frac{3\mathcal E}{\ln C}.
$$

| $l$ | $\tau_l$ | $\kappa_l$ | $t_l$ | $a_{l0}$ | $a_{l1}$ | $a_{l2}$ | $v_l$ |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 2.28212358 | 4.7469827123 | 1.4695843033 | 0.35383591438 | 0.12275775195 | 0.00109661741 | 0.37327901426 |
| 1 | 2.28220560 | 4.7586879278 | 1.4820884139 | 0.35324453965 | 0.12383609096 | 0.00310447932 | 0.37102271657 |
| 2 | 2.28217529 | 4.7586384744 | 1.4820762911 | 0.35324867443 | 0.12383177899 | 0.00310530668 | 0.37102117694 |

**定理。** 设 $R=1/\varepsilon$，$X=\log_2\log_2 R$，$G_3=(\log_2 R)^4 X^{-\beta_G}(\ln X)^{-\xi_3}$。对一般平面凸集及充分大的 $R$ 有
$$
 f_2(R)=\Omega(RG_3),\qquad
 F_2(R,b_*)=\Omega(R\min\{b_*,G_3\})\quad(b_*\ge C_*\log_2 R),
 \qquad 3.8888650821<\xi_3<3.8888650822 .
$$
样本可取无三点共线，第二式用 $[-2^{b_*},2^{b_*}]^2$ 内整点。刺点不受此限制。

## 1　平方只在一个正号列上出现

在 1794 的高斯部分用 $b=2B,\ z=2C',\ c=2Z+D$，$D\in\{0,1\}^n$，$a=t=0$，平移为 $2U_h$。列序每次按各槽最近作特殊槽的时间，从新到旧编号 $0,1,2$。特殊槽按 $c,b,z$ 轮换，相位为 $l=0,1,2$。表的第 $l$ 行只用于该相位的前缀平移，末点仍用 1792 的末点参数。于是每次 $c$ 在当前次序中的编号恰为 $l$。

以 1766 的 $\Sigma,w_0$ 置
$$
 \mu=\Sigma a_l,\quad u=v_l+a_l^\top\mu,\quad y_j=1+u-2\mu_j,\quad
 P_l=\tfrac12\ln u-\tfrac14\ln w_0,\qquad H_l=\tfrac12\ln v_l-\tfrac14\ln w_0.
$$
每行单独解释 $\mu,u,y_j$。1793 第 3 节除普通位置外须控制 $2Z+D-U_h$。其前缀模方系数与相应上界的差为
$$
 4y_l-(4+u-4\mu_l)=3u-4\mu_l .
$$
其它两正号列只用普通位置。相位一、二都有 $3u-4\mu_0<-0.007$，不宜额外要求这两层的最新列满足平方限制。

在 1793 取 $\gamma=10^{-12}$，下文取 $\delta=10^{-10}$。只要 $3u-4\mu_l>\delta,\ H_l>0.16$，该篇的表和各位置估计仍成立。具体地，先把所有固定倍数的容差损失限到 $\gamma/10$ 内，再增大 $A$。1792 的记录条件独立于回归参数，短前缀余量用表中三个正方差，逐切点独立构造，球界及格点舍入的常数可取三者的最大值。1793 的同和降秩估计与回归参数无关，$k=h<n$ 的记录删除率含 $e^{-(2\gamma-\epsilon)h}$，仍可吸收多项式。其第 2 节相对方差和式中每个 $k<h$ 的项至多
$$
 h^{O(1)}\exp\big(-H_h(h-k)+(\gamma+2\epsilon)h\big)
$$
再乘常数，$H_h$ 取相应 $H_l$ 或原末点值。由 $h-k\ge2h/7$，用 $0.16$ 作下界足够。整段模降秩对仍有 $2^{-h/2}$。其余球界只用正方差、上述平方间隔及固定正的 $\gamma$。故 1793 式 (1)、(2) 对这三行同时成立。

## 2　每三层结算一次历史和

令相位 $l=(i-g)\bmod3$。取 $x_g=0.16(1-C^{-1})n$，由后向前用 $x_{i+1}=\tau_l x_i$，取所有 $x_i\ge A$ 的项，最早一项编号一。这样 $A\le x_1<2.29A$ 且 $g=\ln n/\ln\bar\tau+O(1)$。在 1794 取 $h_i=\lfloor\kappa_l x_i\rfloor$，$T^{(i)}=\lfloor e^{t_l x_i}\rfloor$，其余层内尺寸不变。用循环下标记
$$
 d_{lj}=\frac{1}{1-C^{-1}}\prod_{k=1}^j\tau_{l-k}^{-1},
 \qquad D_l=\sum_{j=0}^2 d_{lj}.
$$
到此层为止，当前列 $j$ 作特殊槽的各层的 $x$ 之和为 $d_{lj}x_i+O_A(1)$，因为补到无限过去的三步等比尾项之和有界。故各盒在负号、正号组的对数节省下界分别为 $D_l x_i-O_A(1)$ 和 $(D_l-d_{lj})x_i-O_A(1)$。

逐行的[向外取整计算](../experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py)给出上节两项条件及
$$
 \begin{aligned}
 D_l-\kappa_l(P_l+3\gamma)&>\delta,\\
 D_l-d_{lj}-t_l-\kappa_l(\tfrac12\ln y_j+3\gamma)&>\delta\quad(0\le j\le2),\\
 L_l:=t_l+\kappa_l(H_l-3\gamma)&>\tau_l+\delta .
 \end{aligned}
$$
各行有 $0<t_l<2$，$1<\kappa_l<12/2.29$，$1.4<\tau_l\kappa_{l+1}/\kappa_l<3$。且 $0.69<\kappa_0 x_g/n<0.70$。增大 $A$ 后各切点满足 1792 的要求。取整对每个前缀的这些对数费用只加 $O_A(1)$，因该前缀只使用自己的切点及区间，盒的取整损失按 $\sum_i e^{-x_i}$ 求和。于是移后位置仍可按 $O_A(e^{-\delta x_i})$ 倍原预算相加，截齐后 $\ln M_i=L_l x_i+O(1)$，$M_i\gtrsim m_{i+1}e^{\delta x_i}$ 对 $i<g$ 成立。

## 3　接回末层

末层以前最后一个相位为零。1794 第 2 节的 $U_j=d_{0j}x_g+O_A(1)$。同一核验给出
$$
 0.33<L_0 x_g/n<0.34,\qquad
 P_0^{\rm end}/3-d_{00}x_g/n>0.10,\quad
 0.24<P_0^{\rm end}/3-d_{02}x_g/n<0.25 ,
$$
其中 $P_0^{\rm end}$ 是 1794 的末点 $P_0$。各槽作特殊槽的次数仍为 $g/3+O(1)$，所以该篇式 (4)、(5) 完全不变。第 3 节分离整数平移时用 $m_{i-1}=O(m_i^{1/2.28})$，且 $x_g<0.15n$。第 4 节时刻集中估计中用上节的逐层余量，最后一段仍用 $M_g>e^{0.33n}$。

因 $2.2821681564<\bar\tau<2.2821681565$，按 1794 第 4 节把选 $n$ 的式中 $\ln\tau$ 换成 $\ln\bar\tau$。由 $g=\ln n/\ln\bar\tau+O(1)$，仍有 $M\asymp X$，$n\asymp\ln X$。把该篇式 (4) 代入式 (5)，截断盒的每层净损失为 $\mathcal E$，得 $J^4/S'\lesssim X^{\beta_G}(\ln X)^{\xi_3}$。用该篇第 5 节的平面计数和整点化即得定理。$\square$

---

<a id="english"></a>

# 1811. Three growth factors for the planar weak net lower bound

Use the exact decimal table [above](#main). Write $C=\tau_0\tau_1\tau_2$, $\bar\tau=C^{1/3}$, $r=1-\beta_G/3$, $\mathcal E=-r\ln r-(1-r)\ln(1-r)$ and
$$
 \xi_3=1+13\beta_G/12+3\mathcal E/\ln C,\qquad
 3.8888650821<\xi_3<3.8888650822 .
$$
**Theorem.** For all sufficiently large $R=1/\varepsilon$, both conclusions in [1794](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#english), including the integer sample bound and general position, hold with $\xi_3$ replacing $\xi$.

**Proof.** Cycle the special slot through $c,b,z$. At phase $l=0,1,2$, order the columns by recency of their special slots, starting with zero. Use row $l$ of the table in this order for the current prefix shift. The terminal law stays fixed. Put
$$
 \mu=\Sigma a_l,\quad u=v_l+a_l^\top\mu,\quad y_j=1+u-2\mu_j,\quad
 P_l=\tfrac12\ln u-\tfrac14\ln w_0,\quad H_l=\tfrac12\ln v_l-\tfrac14\ln w_0.
$$
Only $c=2Z+D$ needs the extra estimate for $2Z+D-U_h$ in [1793](1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md#english). Its current index is $l$. The squared radius allowance exceeds its cost per coordinate by $4y_l-(4+u-4\mu_l)=3u-4\mu_l$. This distinction matters since $3u-4\mu_0<-0.007$ at phases one and two.

Set $\gamma=10^{-12},\ \delta=10^{-10}$. The [rational check](../experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py) gives $3u-4\mu_l>\delta$ and $H_l>0.16$. Choose the tolerances of [1792](1792_gram_shells_with_a_fixed_first_cut_and_coordinate_dependent_integer_scales.md#english) small enough that all the constant multiples used in the estimates are below $\gamma/10$, then enlarge $A$. The record shell is unchanged. The short prefix counts and rounding estimates hold uniformly for the three fixed positive variances, with independent shift constructions at each cut. In 1793 the rank estimates for equal sums are independent of the regression parameters. For $k=h<n$ the factor $e^{-(2\gamma-\epsilon)h}$ absorbs the polynomial loss. In the relative variance bound, each $k<h$ costs at most
$$
 h^{O(1)}\exp(-H_h(h-k)+(\gamma+2\epsilon)h).
$$
Here $H_h$ is the corresponding prefix or terminal rate. The lower bound $0.16$ suffices since $h-k\ge2h/7$. Pairs with a modular rank drop at full length still have the factor $2^{-h/2}$. The remaining ball estimates use only the above slack, fixed positive variances and positive $\gamma$. This proves the analogues of (1) and (2) in 1793.

End at phase zero with $x_g=0.16(1-C^{-1})n$, and go backwards by $x_{i+1}=\tau_l x_i$ with $l=(i-g)\bmod3$, keeping terms at least $A$. Thus $A\le x_1<2.29A$ and $g=\ln n/\ln\bar\tau+O(1)$. Set $h_i=\lfloor\kappa_l x_i\rfloor$, $T^{(i)}=\lfloor e^{t_l x_i}\rfloor$. Summing the geometric series in steps of three gives $d_{lj}x_i+O_A(1)$ for the sum of past and present $x$ with column $j$ special, where
$$
 d_{lj}=(1-C^{-1})^{-1}\prod_{k=1}^j\tau_{l-k}^{-1},\qquad D_l=\sum_j d_{lj}.
$$
The same check gives, with cyclic indices,
$$
 \begin{aligned}
 D_l-\kappa_l(P_l+3\gamma)&>\delta,\\
 D_l-d_{lj}-t_l-\kappa_l(\tfrac12\ln y_j+3\gamma)&>\delta,\\
 L_l:=t_l+\kappa_l(H_l-3\gamma)&>\tau_l+\delta .
 \end{aligned}
$$
Also $0<t_l<2$, $1<\kappa_l<12/2.29$, $1.4<\tau_l\kappa_{l+1}/\kappa_l<3$ and $0.69<\kappa_0 x_g/n<0.70$. The cuts are admissible after rounding for large $A$. A prefix uses only its own cut and interval. Rounding the box dimensions has bounded total cost since $\sum_i e^{-x_i}=O(1)$. The shifted budgets are therefore summable with factors $O_A(e^{-\delta x_i})$, and $\ln M_i=L_l x_i+O(1)$ implies $M_i\gtrsim m_{i+1}e^{\delta x_i}$ for $i<g$.

At the end $U_j=d_{0j}x_g+O_A(1)$ in the notation of 1794. The check gives $0.33<L_0 x_g/n<0.34$ and
$$
 P_0^{\rm end}/3-d_{00}x_g/n>0.10,\qquad
 0.24<P_0^{\rm end}/3-d_{02}x_g/n<0.25
$$
with the terminal $P_0$ of 1794. Every slot is special $g/3+O(1)$ times, preserving (4) and (5) there. Integer separation uses $m_{i-1}=O(m_i^{1/2.28})$ and $x_g<0.15n$. The concentration sum uses the displayed growth slack and $M_g>e^{0.33n}$. In choosing $n$ replace $\ln\tau$ by $\ln\bar\tau$. As before $M\asymp X=\log_2\log_2R$ and $n\asymp\ln X$. The net cost per layer is $\mathcal E$, so $J^4/S'\lesssim X^{\beta_G}(\ln X)^{\xi_3}$. Section 5 of 1794 now proves both conclusions. $\square$
