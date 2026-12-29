# 1943　用面积给关联矩阵加相位，第八次矩在长频段上有幂次节省

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [六阶矩](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) · [多项式权](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) · [逐起点闭路](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/contact_derivatives_and_closed_walk_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　可在任意位置开始取频率

假设一般平面弱网主幂为 $3/2$，取 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) 的图及权 $f$。每面旗给任意复数 $c_{pi}$，模至多一。对实频率 $\omega$ 作以点为行标、直线为列标的矩阵
$$
     T_\omega(p,i)=m^{-1}c_{pi}\exp(2\pi\mathrm i\omega f(x_p,s_i,b_i))
$$
非旗处为零，$c_{pi}$ 对频率固定。特别可取 $f=xb$，此时闭路相位由有向面积控制。记
$$
                         M(\omega)=\operatorname{tr}[(T_\omega T_\omega^*)^4]
                                   =\sum_j \sigma_j(T_\omega)^8 .
$$

**定理。** 存在 $C,c>0$ 只依赖固定次数界及早段，使得对任意起点 $\xi\in\mathbb R$，
$$
   {1\over W}\int_\xi^{\xi+W} M(\omega)\,d\omega\le m^{-c}
                                \qquad(W\ge m^C).                  \tag{1}
$$
任给固定 $A>0$，将 $C$ 适当增大后，还可取任意实步长 $m^{-A}\le |t|\le m^A$，有
$$
        {1\over n}\sum_{j=0}^{n-1}M(\xi+jt)\le m^{-c}
                                \qquad(n\ge m^C).                  \tag{2}
$$
因此在各自的均匀测度下，除至多 $m^{-c/2}$ 比例外，算子范数至多 $m^{-c/16}$。每一个频段都可另选边权 $c_{pi}$。若允许随频率逐次重选，取相反相位就会消去振荡。

**证明。** 迹展开为所有从点侧出发的八步闭游走，每项为模至多 $m^{-8}$ 的固定系数乘 $\exp(2\pi\mathrm i\omega S_f)$。闭游走总数 $m^{8+o(1)}$。由 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main)，对充分大的固定 $C_0$，至多 $m^{8-c_0}$ 项有 $|S_f|\le m^{-C_0}$，$c_0>0$。其他各项的平均相位模至多 $1/(\pi W|S_f|)$。取 $C>C_0+2$ 得 (1)。

在离散情形，记 $\|u\|_{\mathbb R/\mathbb Z}$ 为距最近整数的距离。若 $\|tS_f\|_{\mathbb R/\mathbb Z}\le m^{-C_1}$，则 $S_f$ 离某个 $h/t$ 至多 $m^{A-C_1}$，其中 $h$ 为模至多 $O_d(1+m^A)$ 的整数。把 $t$ 作为唯一公共参数，逐路选整数 $h$。按 1942，取 $C_1$ 固定且充分大，所有这些情形总计仍至多 $m^{8-c_1}$ 项，$c_1>0$，不必再乘整数的个数。余项的平均相位模由几何级数至多为 $m^{C_1}/(2n)$。这给出 (2)。用 $M\ge\|T_\omega\|_{\rm op}^8$ 和 Markov 不等式即得算子结论。$\square$

<a id="six"></a>

## 2　为何不直接平均六阶矩

取各 $c_{pi}=1$，任意 $\omega$ 都有
$$
      \operatorname{tr}[(T_\omega T_\omega^*)^3]
        \ge \sum_p \big(\deg(p)/m^2\big)^3=m^{o(1)} .
$$
这是对正半定矩阵的各对角元按谱分解用凸性，右侧特别至少为 $m^{-o(1)}$。因而在全图有界复权的统一估计中，八是第一个可能节省固定幂的正偶数矩阶。这里没有声称 (1) 在每个单独频率都成立，例如零频率全一权的算子范数至少 $m^{-o(1)}$。

---

<a id="english"></a>

# A power saving in the eighth moment of the incidence matrix with area phases

Assume exponent $3/2$ for general planar weak nets and use the graph and weight $f$ of [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english). Fix arbitrary complex $c_{pi}$ on flags, of modulus at most one. With point rows and line columns define
$$
     T_\omega(p,i)=m^{-1}c_{pi}\exp(2\pi\mathrm i\omega f(x_p,s_i,b_i))
$$
on flags and zero elsewhere, with $c_{pi}$ fixed across frequencies. In particular $f=xb$ gives closed phases governed by oriented area. Write
$$
               M(\omega)=\operatorname{tr}[(T_\omega T_\omega^*)^4]
                                   =\sum_j\sigma_j(T_\omega)^8 .
$$

**Theorem.** There are $C,c>0$ depending only on the fixed degree bound and early graph sequence such that for every $\xi\in\mathbb R$,
$$
             {1\over W}\int_\xi^{\xi+W}M(\omega)\,d\omega\le m^{-c}
                                      \qquad(W\ge m^C).
$$
For fixed $A>0$, increasing $C$ as necessary, every real step $m^{-A}\le |t|\le m^A$ also gives
$$
             {1\over n}\sum_{j=0}^{n-1}M(\xi+jt)\le m^{-c}
                                      \qquad(n\ge m^C).
$$
In either uniform measure, except on a fraction at most $m^{-c/2}$, the operator norm is at most $m^{-c/16}$. The $c_{pi}$ can be changed between intervals. Choosing them separately at each frequency could cancel all phases.

**Proof.** Expand the trace over the $m^{8+o(1)}$ eight-step closed walks starting on the point side. Each term is a fixed coefficient of modulus at most $m^{-8}$ times $\exp(2\pi\mathrm i\omega S_f)$. By [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english), for sufficiently large fixed $C_0$, at most $m^{8-c_0}$ terms have $|S_f|\le m^{-C_0}$ for some $c_0>0$. Otherwise the average phase has modulus at most $1/(\pi W|S_f|)$. Take $C>C_0+2$.

For the discrete estimate, if $tS_f$ has distance at most $m^{-C_1}$ from an integer, $S_f$ lies within $m^{A-C_1}$ of $h/t$ for an integer $h$ of magnitude $O_d(1+m^A)$. Supply $t$ as one common parameter and choose $h$ separately at each walk. By 1942, for large fixed $C_1$ all these cases together account for at most $m^{8-c_1}$ terms with $c_1>0$, without multiplying by the number of integers. For the rest the geometric sum bounds the average phase modulus by $m^{C_1}/(2n)$. This proves the estimates. For the operator norm use $M\ge\|T_\omega\|_{\rm op}^8$ and Markov's inequality. $\square$

**The sixth moment.** Taking $c_{pi}=1$, at every $\omega$,
$$
      \operatorname{tr}[(T_\omega T_\omega^*)^3]
        \ge \sum_p \big(\deg(p)/m^2\big)^3=m^{o(1)} .
$$
Use convexity on the spectral decomposition at each diagonal entry. In particular this is at least $m^{-o(1)}$, and lower positive even moments also admit no uniform power saving. The eighth is the first possible even moment for this estimate. Individual frequencies need not give decay. At zero with all weights one the operator norm is at least $m^{-o(1)}$.
