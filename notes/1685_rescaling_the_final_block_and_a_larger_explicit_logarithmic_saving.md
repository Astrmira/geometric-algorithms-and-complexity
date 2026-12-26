# 1685　按末层实有规模归一，将平面上界的对数节省指数提高到 $10^{-11}$

2026-12-26 UTC · 手册第 2 问 · [均方估计](1684_an_angular_test_and_a_weighted_square_mean_gap_for_projective_motions.md#main) · [正则根与传播](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main) · [早段与费用](1681_an_explicit_negative_logarithmic_exponent_for_planar_weak_nets.md#main) · [有理核验](../experiments/handbook_20261223/angular_motion_gap.py) · [English proof](#english)

<a id="main"></a>

**定理。** 对平面任意有限支撑概率及 $R\ge2$，命中全部质量至少 $1/R$ 的凸集只需
$$
                 \boxed{O\!\left(R^{3/2}/(\log(2R))^{10^{-11}}\right)}
$$
个实点。这里给出的是一个允许的指数，常数及起效门槛未数值化。此前 [1681](1681_an_explicit_negative_logarithmic_exponent_for_planar_weak_nets.md#main) 的指数为 $2^{-319}$。主幂问题仍开放。

## 1　底层的实际规模

取
$$
  \kappa=1.5\cdot10^{-10},\quad\gamma=4\cdot10^{-11},\quad
       \alpha=1.25\cdot10^{-11},\quad \delta=10^{-11}.
$$
先在 [1680 定理 1](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main) 中改用 1684 的图假设。结论改为两侧各至少 $c t^{2.72}$ 个顶点，至少 $c t^{3.74}$ 条旗，其余相同。确实，一条极窄带内的边缘质量上界只须用 $O(t^3)t^{-3.74}=o(1)$。平衡后用 1684，保留质量及原子界给出数量。因 $3.74>3$，两条共点长行给标架的证明仍适用。在 1680 式 (1) 之后，保留边上的均方根至多为最大值，因而新估计给出原来所需的控制。逐点还原时仍有 $t^{-6}$ 的质量下界。最大行列式方阵和压缩映射两步不变。

现在考虑 1680 定理 2，将 $\Delta$ 的下限改为 $L_M^{-\gamma}$，$L_M=\log_2(4M)$。取 $T=L_M^{3/10}$。用 [1652 第 3 节](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main)，保留旗上的各级嵌套块。切分的指数尾能压在总旗数八分之一以下，其他损失为 $O(M^4 T^{-0.01})=o(\Delta M^4)$，底层再以 $c_1\Delta T$ 剥低度的成本至多为总旗数八分之一。各级最小度至少为该层尺度的 $0.99$ 次幂，每侧至多为该尺度的 $3.01$ 次幂。

固定一条存活旗，在它的底层块中以两侧实有顶点数的较大者定义 $t^3$。有
$$
           c_2\Delta T\le t\le C_2 T,\qquad
           |E_{\rm bot}|\ge c_1\Delta T t^3\ge c_3\Delta t^4.       \tag{1}
$$
上限由底层单块的 $O(T^3)$ 界。下限由在较大一侧计最小度、再用 $O(t^4+t^3)$ 的关联上界。这样归一仅损失一次密度。按原来的 $T$ 估计旗数会损失四次。

在此块暂删度超过 $t^{1.02}$ 的顶点。若一侧高次旗数为 $A$，高次顶点至多 $A/t^{1.02}$ 个。于是
$$
    A\lesssim (At^3/t^{1.02})^{2/3}+A/t^{1.02}+t^3,\qquad
                    A=O(t^{3.96}+t^3).
$$
由 (1) 和
$$
                    \gamma<(3/10-\gamma)\kappa
$$
有 $\Delta t^\kappa\to\infty$，故余旗至少 $t^{4-\kappa}$。应用修改后的正则根结论。输出点数至少
$$
             c t^{2.72}\ \ge\ c' L_M^{(3/10-\gamma)2.72}
                                      \ \ge\ T^{2.7}.
$$
最后一处严格的指数余量兼容常数。

仍用未删去高次顶点的父块，逐级各做两轮连线、求交。父尺度为 $s$ 时，已知至少 $s^{2.16}$ 个同侧顶点。逐轮由 $u$ 个已知顶点得到对侧至少 $c\sqrt u\,s^{1.485}$ 个，故两轮足够带回 $s^{2.7}$ 个。到根部已得 $M^{2.7}$ 个点。标架、传播误差 $B^{O(1+\log\log(4M))}\tau$ 及正则根消元同 1680。方基变量数为 $O(t^3)=O(L_M^{9/10})$，所以非零的归一三点行列式模至少
$$
                         \exp(-\exp(O(L_M^{9/10}))).                \tag{2}
$$

## 2　返回原平面

沿 [1681 第 1 节](1681_an_explicit_negative_logarithmic_exponent_for_planar_weak_nets.md#main)，在 [1678 命题 2](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) 取上面的 $\alpha$。若反设成立，写 $m=\sqrt D,\ L=\log(2D)$，入样清理并取最满档后有至少 $c m^4 L^{-2\alpha}/\log(2L)$ 条旗。两次最大化均有 $\Phi\ge L^{-3\alpha}$，因为第二次保留第一次的固定比例。$20(4+3\alpha)<81$ 且 $81\cdot11/20+3\alpha<46$，故两侧比例乘积与旗比例仍分别至少 $L^{-81},L^{-46}$。图表选择、五段分离和两轮聚类可照用，清理后以实有两侧大小 $N,J$ 归一，旗数除以 $(NJ)^{2/3}$ 至少 $c' L^{-3\alpha}$。取平衡块 $M=mL^{\pm O(1)}$，因 $3\alpha<\gamma$，其旗数至少 $L_M^{-\gamma}M^4$。

由第 1 节恢复 $M^{2.7}$ 个模型点。1681 第 2 节的中段历史计数在其中给出一个非零三点行列式，标架中归一后至多 $e^{-G/2}$，$G\ge m^{1-o(1)}$。这里误差仍是 $H_-e^{-G/2}$ 以内，因为传播轮数未变。与 (2) 矛盾，因 $\exp(O(L_M^{9/10}))=m^{o(1)}$。

最后 [1678 第 3 节](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) 小档组费用为 $O(R^{3/2}T_R^{-\alpha}(\log(2T_R))^{14})$，$T_R=\lceil\log_2(2R)\rceil$。只需 $\delta<\alpha$ 即可吸收末因子。大档组费用和初始费用保持原界，递归中负对数权之比仍为 $1+O_\delta(\log T_R/T_R)$，故归纳得证。$\square$

<a id="english"></a>

# Rescaling the bottom block gives a larger explicit logarithmic saving

Every finitely supported planar probability admits a weak $1/R$-net for all convex sets of size $O(R^{3/2}/(\log(2R))^{10^{-11}})$ for $R\ge2$. The constant and threshold are unspecified. The leading power remains $3/2$.

Use the parameters in Section 1. In [1680, Theorem 1](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main), replace the graph hypotheses by those of [1684](1684_an_angular_test_and_a_weighted_square_mean_gap_for_projective_motions.md#main). The output sizes are now at least $c t^{2.72}$ per side with at least $c t^{3.74}$ flags. The thin-strip estimate only requires $O(t^3)t^{-3.74}=o(1)$. Apply the new theorem after balancing. Its atom bounds give the claimed sizes and $3.74>3$ still supplies a frame from two long rows through one point. The weighted root mean square on retained edges is bounded by the maximum residual. The pointwise conversion still uses marginal masses at least $t^{-6}$. Thus the anchored differential estimate, maximum determinant basis and contraction argument all apply.

Take $L_M=\log_2(4M)$, $\Delta\ge L_M^{-\gamma}$ and $T=L_M^{3/10}$ in the nested construction of [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main). The exponential tail costs at most an eighth of the flags, the other cuts and peeling cost $O(M^4T^{-0.01})=o(\Delta M^4)$ and the additional bottom peeling to minimum degree $c_1\Delta T$ costs at most another eighth. At each scale $s$ the minimum degree is at least $s^{0.99}$ and both sizes are at most $s^{3.01}$.

In the bottom block containing any surviving flag use the larger actual side size as $t^3$. Minimum degree on that side and the bound $O(t^4+t^3)$ imply $t\gtrsim\Delta T$. The bottom size gives $t\lesssim T$. Thus (1) retains a single factor of $\Delta$. Temporarily removing vertices above degree $t^{1.02}$ costs $O(t^{3.96}+t^3)$ flags by applying the rectangle bound to at most $A/t^{1.02}$ vertices carrying $A$ flags on either side. Since $\gamma<(3/10-\gamma)\kappa$, we have $\Delta t^\kappa\to\infty$. There remain at least $t^{4-\kappa}$ flags. The modified regular root theorem gives at least $ct^{2.72}\ge T^{2.7}$ known points.

Use parent blocks before the temporary deletion. At parent scale $s$ one starts with at least $s^{2.16}$ known vertices on one side. Each round from $u$ such vertices gives at least $c\sqrt u\,s^{1.485}$ on the opposite side. Two rounds bring back at least $s^{2.7}$ vertices. Stop at $M^{2.7}$ points in the root. The frame and error estimate of [1680, Theorem 2](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main) are unchanged. Elimination now uses $O(t^3)=O(L_M^{9/10})$ variables, giving (2) for every nonzero normalized three-point determinant.

Apply [1681](1681_an_explicit_negative_logarithmic_exponent_for_planar_weak_nets.md#main) with the new $\alpha$. The initial count after bin selection is at least $cm^4L^{-2\alpha}/\log(2L)$, with $m=\sqrt D,L=\log(2D)$. Both maximizations have $\Phi\ge L^{-3\alpha}$. The inequalities $20(4+3\alpha)<81$ and $81(11/20)+3\alpha<46$ retain the original lower bounds on the side product and the edge fraction. The five intervals, charts and two clustering steps therefore give a balanced block of scale $M=mL^{\pm O(1)}$ with relative density at least $L_M^{-\gamma}$, since $3\alpha<\gamma$. On the recovered points the middle interval argument of 1681 gives a nonzero normalized determinant at most $e^{-G/2}$ with $G\ge m^{1-o(1)}$, contradicting (2). The number of propagation rounds is unchanged, so the allowed displacements remain valid.

The small groups in [1678, Section 3](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) cost $O(R^{3/2}T_R^{-\alpha}(\log(2T_R))^{14})$ with $T_R=\lceil\log_2(2R)\rceil$. Any $\delta<\alpha$ absorbs the last factor. The other costs are unchanged and the recursive logarithmic weight ratio remains $1+O_\delta(\log T_R/T_R)$. This proves the bound.
