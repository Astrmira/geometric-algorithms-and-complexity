# 1123　粗细两种配额之间，旧尺度的附加项可以只留反复从红侧退出的实际交对

2026-12-23 UTC · [一般上界](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#main) · [一次项与原边项](1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md#main) · [整对多次退出](1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md#main) · [时间截断](1121_stopping_the_priority_sweep_at_an_arbitrary_rate_bounds_both_ends.md#main) · [改配额](1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md#dense) · [English proof](#english)

<a id="main"></a>

## 1　明确保留未估计的项

三维，$1\le r\le n$，$p=r/n$，$M=mp^3$。记
$$
    \mathcal A(v)=1+\alpha(\lceil v\rceil+2),\qquad
    L(v)=1+\log(2+\mathcal A(v)).
$$
取 $1\le s\le r$，用 $u=r/s$ 作 1066 的抽样参数，$q=u/n$，$N_u=u^2+mq^3$。只在这个**粗**样本上定义 1120 的 $\mathcal E_\nu(u)$，用 $\mu_i=q+{\bf1}_{i\in L}$，$0<\nu<1$ 固定。此处 $L$ 不带自变量时仍指标记集。记
$$
             D_s=(r^2+M/s)L(s).
$$
一般位置下，$\tau(r)$ 表示目标开冲突数至多 $1/p$ 的四面体切割最小规模。

**定理 1。** 对 1074 中的绝对数 $\eta$，任取 $0<\eta'<\eta$，有
$$
 \boxed{\begin{aligned}
  \tau(r)\le C_{\eta',\nu}\big\{&
        (r^2+M)[1+L(r)/s]\\
       &+L(s)D_s^{\eta'}(D_s+M)^{1-\eta'}
             +s^2\mathcal E_\nu(u)\big\}.                      \tag{1}
 \end{aligned}}
$$
可以把 $\mathcal E_\nu$ 的定义再限于下文的中段操作。一般位置极限须对逼近中的该项有统一上界。

特别地，若 $M\le r^2$，取 $s=\min(r,L(r))$，则
$$
   \boxed{\displaystyle \tau(r)\le C_\nu r^2
             \left[L(L(r))^2+\frac{\mathcal E_\nu(u)}{u^2}\right].} \tag{2}
$$
即使能把 $\mathcal E_\nu(u)$ 压到 $O(u^2)$，(2) 仍有一个缓慢增长的因子。这里是一个新的**充分估计式**。尚未从中推出比 1074 更强的无条件最坏情形上界。

<a id="schedule"></a>

## 2　三段体积使用不同办法

取两个时刻
$$
             \lambda=1/\mathcal A(u),\qquad
             t=\max\{\lambda,\ \mathcal A(s)^{-4}\}.
$$
用完整的粗抽样和连续随机次序。下列几份体积按同一次序、同一套四角图切分，彼此不另作对齐。

1. 从真上沿到时刻 $\lambda$ 的状态，用 1087 在粗配额下直接切完。中间体和最终原列复原用 1058、1068。三者期望合计 $O(N_u)$ 只粗四面体。
2. 严格晚于 $t$ 的操作按 1121 式 (2) 在粗配额下切完，期望 $O(N_u L(s))$。对前两项全部粗四面体一起用 1122 式 (4)。粗四面体数的期望乘 $s^2$ 为 $O(D_s)$，得到
$$
               O_{\eta'}(M+L(s)D_s^{\eta'}(D_s+M)^{1-\eta'}).
$$
3. 中段 $\lambda< t_C\le t$ 的操作一开始就用精配额。在这里用 1118 给出的原始凸父体，**不先把它们切成满足粗配额的四面体**。

第 2 项从 $t$ 时刻已有的上图出发，第一项到 $\lambda$ 即停止。所有操作按实际时间选择整批。若 $t=\lambda$，中段没有体积。对同一新缝先拆后并的约定始终保持。可以将三个部分各自存在的切割接起来，因为这里只要求开内部不交和覆盖。

<a id="middle"></a>

## 3　只在中段付精配额下的原边项

中段若非空，则 $t=\mathcal A(s)^{-4}$。在 1122 式 (1) 的各项中，$f_C,s v_C,s x_C f_C$ 合计期望至多 $C s N_u L(u)$，$s^2 x_C a_C$ 合计至多 $C s^2 N_u$。均由 1118。

短段项用
$$
          \mathcal A(2+s x)\le C\big(\mathcal A(s)+x\big),
                          \qquad x\ge0,\ s\ge1.
$$
在 $x\le 2+s$ 用固定次幂比较；其余用 $2+s x\le (2+x)^2$。由 1121 式 (1) 得
$$
 \begin{aligned}
    s^2\mathbb E\sum_{\rm 中段}x_C^2\mathcal A(2+s x_C)
       &\le C s^2\big(\mathcal A(s)+1\big)N_u t^{1/4}\\
       &\le C' s^2 N_u .
 \end{aligned}                                                    \tag{3}
$$
这一步使用整段的入边平方和与三次方和，不估最大负担。

最后，1118 式 (1) 保持实际交对只按每操作常数次收费，故由 1120，
$$
       s^2\mathbb E\sum_{\rm 中段} I_C
            \le C_\nu s^2\big[N_u+m q^3 L(u)+\mathcal E_\nu(u)\big].
$$
1120 第 2–3 节的普通项仍可用整份后段作上界；在留下的超额中则可只看中段。因为
$$
        s^2N_u=r^2+M/s,\qquad s^2m q^3=M/s,\qquad L(u)\le L(r),
$$
全局二次项和真实三重交项各付一次即可。联立即得 (1)。取 $M\le r^2$ 时 $D_s=O(r^2 L(s))$，且 $L(r)/s$ 有界，得到 (2)。$\square$

<a id="scope"></a>

## 4　真正需要的改进

在 (2) 使用的尺度上，任何 $\mathcal E_\nu(u)=o(u^2 L(u))$ 的一致估计就能改进稀疏最坏界，因为 $L(L(r))^2=o(L(r))$。例如不必一开始就把所有 $R_{ij}$ 都压成同一个分数幂。可以先删去贡献有界的部分，再估计代价仍然很高的实际交段。与 1078 中逐蓝接触必付调和数的计数不同，这里只在两张原片都真正进入扫出开体积时收费。另一方面，这一新判据没有断言这种情况出现得少。

<a id="english"></a>

## English proof

Construct the sweep at parameter $u=r/s$ and refine to the desired quota at $r$. Jump to time $1/\mathcal A(u)$ by Note 1087. After the larger of this time and $\mathcal A(s)^{-4}$ use the late estimate of Note 1121. Together with the middle bodies and terminal restoration these parts use $O(N_u L(s))$ coarse tetrahedra in expectation. Apply the aggregated dense refinement bound of Note 1122.

For the intervening operations use the convex parents directly at the finer quota. The unmultiplied terms cost $O(s N_u L(u))$. The mixed rim terms cost $O(s^2N_u)$. In the short segment term, fixed-power comparison bounds the inverse Ackermann factor by a constant times $\mathcal A(s)+x_C$. The early second and third rim moments absorb this loss. The only remaining term is the actual pair count, which is bounded by Note 1120. Substituting $s^2N_u=r^2+M/s$ proves (1) and then (2). These estimates retain an unknown nonnegative term. They do not establish the sharp bound.
