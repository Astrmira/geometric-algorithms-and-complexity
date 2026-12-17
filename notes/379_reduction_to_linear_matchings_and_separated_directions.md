# 379　只需研究不同元组至多共用一个标号且方向强分离的匹配

2026-12-17 · [English proof](#english) · [原匹配问题](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) · [分离行](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) · [三点例子](376_a_quadratic_example_for_matchings_of_affine_errors.md#main)

<a id="main"></a>

## 1　加强极值问题的条件

对一份元组 $P$，取全部点对斜率的最小闭包含区间 $I(P)$，记其长度为 $\Delta(P)$。误差为正，故 $\Delta(P)>0$。固定整数 $A\ge1$，设
$$
                         G(n)=\exp((\log(2n))^A).
$$
在 [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) 的 $Q_{\ell,\delta}(n)$ 中增加两项要求，记新的最大总数为 $Q^{\rm sep}_{\ell,\delta,A}(n)$。

* 跨越全部区间，任何两个不同元组至多共用一个标号。
* 若 $P,P'$ 共用标号，则
  $$
                  \operatorname{dist}(I(P),I(P'))\ge
                        G(n)\max(\Delta(P),\Delta(P')).             \tag{1}
  $$

**定理 1。** 固定 $\ell\ge3,\ 0<\delta<1/10$ 和 $A$。对 $0\le b<1/2$ 仍有
$$
       \boxed{ Q^{\rm sep}_{\ell,\delta,A}(n)\le n^{1+b+o(1)}
                    \quad\Longrightarrow\quad
                 f_2(R)\le R^{1+b+o(1)} .}                         \tag{2}
$$
尤其是 [376](376_a_quadratic_example_for_matchings_of_affine_errors.md#main) 的平方级构造不能否定本篇前提。它反复使用同一条边。

<a id="proof"></a>

## 2　证明

固定 $b<a<1/2$ 和 $0<\eta<1/10$。若无限多输入需要超过 $R^{1+a+2\eta}$ 的弱网，取 [378 定理 1](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)，其中的参数 $A$ 换成 $A+2$，指定全体行和全部项。得到 $F=\exp(L^{A+2})$，$L=\log(2R)$，行数 $J_*$、行长 $m_*$，$T_*=m/m_*$，$r_*=N/m_*$。由该篇式 (1)–(2)，
$$
                   J_*/T_*\ge R^{\eta/2-o(1)}r^{1+a},\qquad
              J_*/(r_*T_*)\ge R^{\eta/2-o(1)}r^a .
$$
故可对该表用 [374 定理 1](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main)，取 $\tau=0$，$U$ 为全表，并指定 378 最后的坏点对为禁用。未使用的标号可在抽样时保留。得到
$$
             n'=\lceil16\ell r_* L^2\rceil=r^{1+o(1)}
$$
个标号上的至少 $R^{\eta/2-o(1)}r^{1+a}$ 个元组。

在 378 取共同区间时其宽度 $W$ 至多为原行跨度 $w_i$ 的两倍。若元组新跨度为 $w'$，则 $W w'\le w_i$，所用原始斜率误差至多 $5H_i/w_i$。故新误差还满足 $5H_i W/w_i\le 5H_i/w'\le 200 B_b/w'$。这里 $w_i$ 取最初 370 的行跨度，任意删项后仍可使用它作分母。

在 374 的构造中，同一行只进入一个时间块，行内分组互不共用标号。因此共用标号的元组必来自不同行。378 已保证不同行共用标号至多一个。若这两个行号为 $i,j$，则
$$
 \begin{aligned}
         \operatorname{dist}(I(P),I(P'))&\ge(F-20)\max(H_i,H_j),\\
                    \max(\Delta(P),\Delta(P'))&\le20\max(H_i,H_j).
 \end{aligned}
$$
因 $\log(2n')=O(L)$，足够大的 $R$ 下 $F-20\ge20G(n')$，得到 (1)。

最后同 375，从至多 $E^{O(\ell)}$ 种窗口中选择一种。余下仍有至少 $R^{\eta/2-o(1)}r^{1+a}$ 个元组。这与 $Q^{\rm sep}_{\ell,\delta,A}(n')\le(n')^{1+b+o(1)}$ 矛盾。先令 $\eta$ 趋零，再令 $a$ 下降到 $b$，得 (2)。$\square$

<a id="length"></a>

## 3　元组长度也可以增长

**推论 2。** 在 (2) 的前提中允许用 $\ell(n)=\max(3,\lfloor(\log(2n))^{1/4}\rfloor)$ 代替固定 $\ell$，斜率条件不变。

**证明。** 先以 $\ell_0=\lceil L^{1/3}\rceil$ 用 374 的证明。在一个 $V_i$ 内随机取 $\ell_0$ 项，含有三点落入相应窄带的失败概率至多 $O(\ell_0^3/L^2)=o(1)$，含禁用点对的失败概率至多 $O(\ell_0^2/L^2)=o(1)$。共同样本大小为 $n'=\lceil16\ell_0 r_* L^2\rceil$，每行分组和每块匹配的计数合计至多另损失 $\ell_0$ 的固定次幂，仍有 $R^{\eta/2-o(1)}r^{1+a}$ 个元组。因为 $\log(2n')=O(L)$，可将元组截为前 $\ell(n')$ 项。保留的误差条件不变，斜率区间只缩小，共用标号不会增加，跨度减小只会放宽 $200B_b/w'$ 的限制。公共窗口的选择数至多 $\exp(O(\ell_0\sqrt L))=R^{o(1)}$。余同定理 1。$\square$

<a id="english"></a>

## English proof

Let $I(P)$ be the smallest closed interval containing all pair slopes of a tuple $P$ and $\Delta(P)$ its length, positive since every triple error is positive. Fix an integer $A\ge1$ and set $G(n)=\exp((\log(2n))^A)$. In [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) add two requirements to the definition of $Q_{\ell,\delta}(n)$, giving $Q^{\rm sep}_{\ell,\delta,A}(n)$. Across all intervals, any two distinct tuples share at most one label. When they share a label, the distance between their slope intervals is at least $G(n)$ times the larger length.

**Theorem 1.** For fixed $\ell\ge3$, $0<\delta<1/10$, $A$ and $0\le b<1/2$,
$$
        Q^{\rm sep}_{\ell,\delta,A}(n)\le n^{1+b+o(1)}
                    \quad\Longrightarrow\quad
                 f_2(R)\le R^{1+b+o(1)} .
$$
The example of [376](376_a_quadratic_example_for_matchings_of_affine_errors.md#main) repeatedly uses the same pair and does not refute this premise.

**Proof.** Fix $b<a<1/2$ and $0<\eta<1/10$. If infinitely many inputs require more than $R^{1+a+2\eta}$ points, apply [Theorem 1 of 378](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main) with $A+2$ in place of $A$, designating all rows and all entries. Thus $F=\exp(L^{A+2})$, $L=\log(2R)$, and
$$
          J_*/T_*\ge R^{\eta/2-o(1)}r^{1+a},\qquad
          J_*/(r_*T_*)\ge R^{\eta/2-o(1)}r^a
$$
where $T_*=m/m_*$ and $r_*=N/m_*$. Apply [374](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main) with $\tau=0$, all labels, and the exceptional pairs of 378 forbidden. Unused labels can count toward sampling. This yields at least $R^{\eta/2-o(1)}r^{1+a}$ tuples on $n'=\lceil16\ell r_* L^2\rceil=r^{1+o(1)}$ labels.

Let $W$ be the width of the common interval rescaled in 378 and $w_i$ the original row span in 370. For new tuple span $w'$ we have $Ww'\le w_i$. Thus the rescaled slope error is at most $5H_i W/w_i\le5H_i/w'\le200B_b/w'$, using the original slope bound throughout deletions.

In 374 each row goes into a single time block and the groups in that row are disjoint. Tuples sharing a label therefore come from different rows. They share at most one by 378. If the row indices are $i,j$, then
$$
 \operatorname{dist}(I(P),I(P'))\ge(F-20)\max(H_i,H_j),
 \qquad\max(\Delta(P),\Delta(P'))\le20\max(H_i,H_j).
$$
Since $\log(2n')=O(L)$ we have $F-20\ge20G(n')$ for large $R$. Fix common windows among $E^{O(\ell)}$ choices as in 375, with $E=\exp(\sqrt L)$. At least $R^{\eta/2-o(1)}r^{1+a}$ tuples remain, contradicting the stated hypothesis at $n'$. Let $\eta$ decrease to zero and $a$ decrease to $b$. $\square$

**Corollary 2.** In the hypothesis one may replace fixed $\ell$ by $\ell(n)=\max(3,\lfloor(\log(2n))^{1/4}\rfloor)$.

**Proof.** First take $\ell_0=\lceil L^{1/3}\rceil$ in the proof of 374. The probability in a nonempty $V_i$ of a third entry in one of the pair bands is $O(\ell_0^3/L^2)=o(1)$. The forbidden-pair failure probability is $O(\ell_0^2/L^2)=o(1)$. With $n'=\lceil16\ell_0r_*L^2\rceil$ the grouping and matching steps lose at most additional polynomial factors in $\ell_0$. Thus there are still at least $R^{\eta/2-o(1)}r^{1+a}$ tuples. As $\log(2n')=O(L)$, truncate each tuple to its first $\ell(n')$ entries. Triple conditions persist, slope intervals shrink, no new overlap is created and the smaller span only relaxes the slope bound. There are at most $\exp(O(\ell_0\sqrt L))=R^{o(1)}$ common window choices. Finish as in Theorem 1. $\square$
