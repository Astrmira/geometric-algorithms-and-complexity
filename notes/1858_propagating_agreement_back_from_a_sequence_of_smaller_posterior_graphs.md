# 1858　后验规模不断缩小时，局部画法的相容性仍可传回全图

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [后验](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) · [复稳定性](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [传播](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) · [独立性](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [实小球](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) · [有限核验](../experiments/handbook_20261223/flag_information_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　同时控制所有检查点

采用 [1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) 的过程和 [1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 的画法。另假定原图满足 [1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 的 $11/20$ 矩形条件，即顶点比例 $u,v$ 之间的旗比例至多 $(uv)^{11/20}$。写 $\ell=1+\log\log(4m)$，要求 $\tau=B^{-\ell h_m},\ h_m\to\infty$ 或 $\tau=0$。两份原画法若能用同一个复射影变换按如下界对应，就称为相容：
$$
       \|A\|,\|A^{-1}\|\le B^{C_*},\qquad
       \text{全体标号的射影误差}\le B^{C_*\ell}\tau .               \tag{1}
$$
按点乘 $A$、法向乘 $A^{-*}$ 并取单位代表，距离是夹角正弦。可以任一方向检验。$C_*$ 取只依赖 $\epsilon$ 的充分大常数。

**定理。** 有概率 $1-o(1)$ 的记录集合，在其上的全部检查点同时有如下性质。极限的含义是可任取这些记录、检查点及画法的序列。全部 $o(1)$ 一致。

1. 每份画法可以用有固定幂界的矩阵使点投影的后验均值为 $I/3$，称为点平衡。这样得到的每种弱极限都是实均匀旗标的酉像或复均匀旗标。该结论也适用于 [1856 式 (1)](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 的两侧共同平衡。同一画法两种平衡标架的相对条件数为 $1+o(1)$。
2. 两份点平衡画法经酉变换后若后验两端的均方距离之和开根小于某一固定 $\delta>0$，则在**原图**上相容。对任意固定多份实画法，若两两不相容，则在实平衡标架下，联合律趋于实均匀旗标的乘积。允许在各检查点重选这些画法。
3. 实画法用实平衡标架时，有固定 $b>0$ 使得两侧任意射影直线的正弦半宽 $r$ 的带所占后验边缘质量均至多
$$
                            C r^{1/2},\qquad m^{-b}\le r\le1.       \tag{2}
$$
这里 $b$ 只需很小。带界用于控制总代价很小但单次可能很大的变换。

<a id="path"></a>

## 2　把一侧的已知集合带回前一个尺度

先固定 [1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) 的高概率事件。用该篇的 $c,\kappa$ 取
$$
               0<\gamma<\min(c,\kappa,\epsilon)/10 .
$$
在一个检查点，若已知一侧质量至少 $w\ge m^{-\gamma}$，则对面有多于 $g$ 个已知邻居的顶点与已知侧之间的旗质量至少
$$
                  w-m^{-c}-g\,s^{-1}m^{2\epsilon/5}.
$$
确实，先去掉 1857 式 (2) 的例外旗。对面所用标号数至多 $s^3 m^{\epsilon/5}$，余下每旗至多 $s^{-4}m^{\epsilon/5}$。记下一步对面已知质量为 $w'$。用 1857 式 (1) 的矩形界有 $w'\ge c_1w^{3/4}$，因为 $1/(2/3-\sigma)-1\to1/2$。已知集合只增不减，$O(\ell)$ 轮就能使两侧质量都至少为固定正数。以后用同一式的有界测试于指标函数，得 $w'\ge\sqrt w-o(1)$，故再作有界轮即可使两侧都超过 $0.99$。更新时在任一指定的参考画法中都可选出间距大于 $\omega$ 的两个邻居。

在 $[0,J]$ 预选含首尾的有界多个检查点，令相邻的 $\log s$ 之差至多 $\gamma L/10$。对任一到达的检查点，把该时刻的点、行典型集合记为边缘质量在 $s^{-3}m^{\pm o(1)}$ 之间的标号集，用 1857 的统一误差。以概率 $1-o(1)$，**每一个较晚检查点**都给每一较早预选时刻的这两个集合至少 $0.99$ 的对应质量。证明是把抽到的端点不属于预选集合的事件（若未到达则记为空）对随后公开的记录取条件概率。初始期望是 $o(1)$，非负鞅极大不等式及有限次并集即可。将这一要求并入好记录集合。

从任一检查点倒推。若在其典型标号中知道某侧 $s^{3-o(1)}$ 个，先用以上更新到 $0.99$。与前一预选时刻的典型集合相交，仍有当前质量至少 $0.98$。再与当前典型集合相交，仍有固定正质量，故有至少 $s^{3-o(1)}$ 个标号在前一时刻也典型。以 $s'$ 记前一尺度，在那里已知质量至少 $(s/s')^3m^{-o(1)}\ge m^{-\gamma}$。重复即可回到第零检查点。此时使用原图上的 [1416 第 2 节](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main)，由 $m^{3-o(1)}$ 个标号恢复全部。总轮数 $O_\epsilon(\ell)$。这整段只用原图的指定邻居，后验中没有质量的边也可以用于生成。

## 3　比较与极限

在任一检查点取 1857 所得质量 $1-o(1)$ 的典型子图，归一化。其两侧大小、旗数、最大度数为 $s^{3+o(1)},s^{4+o(1)},s^{1+o(1)}$。1855 式 (1) 的关联界在这里仍然适用，因为 $s\ge m^\epsilon$。每旗质量 $s^{-4+o(1)}$，每个活跃标号质量 $s^{-3+o(1)}$，有界测试的极限尖锐不等式由总变差得到。

使用 [1550 英文证明第 2 至 5 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english)，只用到最后从已知标号传播之前。说明这里需要的条件。该证明第 2 节的带计数只需上述单旗上界和两侧规模，给出点平衡、固定幂条件数及小球质量界。第 3 节按条件均值误差、小集内部边和已删邻居质量修剪，由有界测试的尖锐极限控制，再作切向比较。第 4 节排除原子、给出射影运动下界。第 5 节的逐半校正到两侧各留 $1-o(1)$ 质量为止，只用这些性质和单点质量下界。故此时有两项结论。点平衡的极限无原子。又若两份点平衡画法的均方距离足够小，则取点与线两侧同一次校正，矩阵与逆有 $B^{O(1)}$ 的界，在各侧 $s^{3-o(1)}$ 个典型标号上逐个误差至多 $B^{O(1)}\tau$。该证明使用临界图传播的最后一步在此由第 2 节代替。每轮两列外积的正弦下界先为 $\omega/(9B^2)$，经有界变换只损失 $B$ 的固定幂。求交或连线时误差加原残差后至多乘 $B^{O(1)}$，故给出 (1)。

由 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main)，典型子图在点平衡后的极限是所列两型。全后验在这些标架下有同一极限。全后验点平衡的存在按 [1856 第 2 节](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#balance) 只用第一个对数项。下面说明另取平衡不改变结论。把典型子图的点平衡作为参考。若转到另一平衡的矩阵条件数无界，按最大奇异值归一并取奇异向量的收敛子列，点像极限支撑在一个真子空间中。确实，两型都不给任何真复线性子空间正质量。若为两侧共同平衡，逆伴随同样归一后，其极限像与前一个子空间正交，因而两均值不可能相等。若为点平衡，真子空间支撑直接矛盾。因此相对条件数有界。取极限后只可能差酉变换和标量。为核实这一点，取极分解，沿正部分 $e^{tH}$ 看第一个对数目标或两个对数目标之和，其中 $H$ 无迹自伴。每一项的二阶导数是两倍的谱方差，除非 $H=0$，其均值严格为正，因为两型不集中在特征子空间并集上。两端同为驻点便要求 $H=0$。这也将比较半径（必要时减半）传给全后验平衡。实坐标在实平衡下只有实均匀极限。两份若在同一极限中酉或反酉对应，在实输入上两者都给出酉对应，违反已证比较。故用 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) 得联合独立。

## 4　实坐标的小带

在**全后验**上用 [1857 式 (1)](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main)，无须对小矩形承担删旗误差。令 $M(r)$ 为两侧射影 $r$ 球的最大边缘质量。取 $b=\kappa/20$。声称在 $m^{-b}\le r\le r_0$ 内 $M(r)\le r^{3/2}$，其中 $r_0$ 足够小。否则取最大违反尺度附近的一次违反，使所有两倍以上尺度已满足。固定紧尺度上的一致收敛来自实均匀极限，其球质量 $1-\sqrt{1-r^2}$ 有严格余量，故 $r\to0$，且在 $r\le t\le1$ 有 $M(t)\le C t^{3/2}$。令 $x=r^{3/2}$。当矩形边缘乘积至少为 $x^4$ 时，$-\sigma$ 的指数误差给出 $r^{-o(1)}$ 因子。否则混合项至多 $O(x^{4(2/3-\sigma)})$。加法项 $m^{-\kappa}\le r^{20}$。故满足 [1725 定理 1](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) 的假设，取 $d=3/2,\eta=1/8$，支撑误差由原来的精度和幂界换图保证。该定理给出严格增益，矛盾。最后用 $O(1/r)$ 个半径 $O(r)$ 的球盖一个带，得 (2)。以上每个极限论证均可沿任一违反结论的好记录子列进行。$\square$

---

<a id="english"></a>

# Transporting agreement from shrinking posteriors back to the whole graph

## 1. Simultaneous control at all checkpoints

Use the process of [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english) and the drawings of [Note 1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#english). Assume the original graph also satisfies the $11/20$ rectangle condition of [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english). Vertex fractions $u,v$ span edge fraction at most $(uv)^{11/20}$. Write $\ell=1+\log\log(4m)$ and require $\tau=B^{-\ell h_m}$ with $h_m\to\infty$ or $\tau=0$. Say two original drawings agree if one complex projectivity in either direction satisfies
$$
   \|A\|,\|A^{-1}\|\le B^{C_*},\qquad
           \text{projective errors at all labels}\le B^{C_*\ell}\tau . \tag{1}
$$
Act by $A,A^{-*}$ and normalize, using sine distance. Take $C_*$ sufficiently large depending only on $\epsilon$.

**Theorem.** On a set of records of probability $1-o(1)$ the following assertions hold at every checkpoint. Limits allow any sequences of these records, checkpoints and choices of drawings. All convergence statements are uniform in this sense.

1. For each drawing a polynomially bounded change of frame makes the posterior mean point projector $I/3$. Call this point balance. All weak limits in these frames are unitary images of uniform real flags or are uniform complex flags. This also holds for the simultaneous balance of (1) in Note 1856. The relative condition number between the two balances of one drawing is $1+o(1)$.
2. If two point-balanced drawings have posterior root sum of mean squared distances on the two sides below a fixed $\delta>0$ after a unitary change, they agree on the **original graph**. For any fixed number of pairwise nonagreeing real drawings in real balanced frames the joint law tends to the product of uniform real flag laws. The drawings may be reselected at each checkpoint.
3. In real balanced frames for real drawings, the posterior marginal mass on either side in any strip of sine half-width $r$ about a projective line is at most
$$
                       C r^{1/2},\qquad m^{-b}\le r\le1              \tag{2}
$$
for some fixed $b>0$. A small $b$ suffices. This estimate will control changes of frame whose total information cost is small even when individual changes are large.

## 2. Carrying a known set to the preceding scale

Start on the high probability event in Note 1857. With $c,\kappa$ from there take $0<\gamma<\min(c,\kappa,\epsilon)/10$. Suppose a known set on one side has posterior mass $w\ge m^{-\gamma}$. The flags between this set and opposite vertices with more than $g$ known neighbors have mass at least
$$
                   w-m^{-c}-g\,s^{-1}m^{2\epsilon/5}.
$$
Indeed discard exceptions to (2) of Note 1857. The opposite side then uses at most $s^3m^{\epsilon/5}$ labels and each flag has mass at most $s^{-4}m^{\epsilon/5}$. For the next known mass $w'$ on the opposite side, the rectangle bound gives $w'\ge c_1w^{3/4}$ since $1/(2/3-\sigma)-1\to1/2$. The known sets only increase, so $O(\ell)$ rounds give fixed positive mass on both sides. The bounded test inequality on indicators now gives $w'\ge\sqrt w-o(1)$, so boundedly many more rounds give both masses above $0.99$. Each update can choose two neighbors with gap greater than $\omega$ in any specified reference drawing.

Predetermine boundedly many checkpoints including both ends of $[0,J]$ so consecutive $\log s$ differ by at most $\gamma L/10$. At a reached checkpoint take the typical point and row sets of marginal masses $s^{-3}m^{\pm o(1)}$ with the uniform errors of Note 1857. With probability $1-o(1)$, **every later checkpoint** places mass at least $0.99$ on each side's typical set of each earlier selected checkpoint. Indeed take the conditional probability, given the subsequent public records, that the sampled endpoint failed to be typical at the selected time, using the empty failure event if unreached. Its initial expectation is $o(1)$. Use the maximal inequality for a nonnegative martingale and a bounded union. Include this requirement in the good records.

Now go backwards from any checkpoint. From $s^{3-o(1)}$ typical known labels on one side, first update to mass $0.99$. Intersect with the typical set of the preceding selected checkpoint and retain current mass at least $0.98$. Intersect also with the current typical set to keep fixed positive mass. Thus $s^{3-o(1)}$ labels are typical at the earlier time as well. At that scale $s'$ the known mass is at least $(s/s')^3m^{-o(1)}\ge m^{-\gamma}$. Repeat to checkpoint zero. There the original graph propagation of Section 2 of Note 1416 gives every label from $m^{3-o(1)}$ known ones. The total is $O_\epsilon(\ell)$ rounds. Updates always use prescribed neighbors in the original graph, including edges of zero posterior mass if needed.

## 3. Comparison and limits

At any checkpoint normalize the typical subgraph of mass $1-o(1)$ from Note 1857. Its two class sizes, flag count and maximum degree are $s^{3+o(1)},s^{4+o(1)},s^{1+o(1)}$. The incidence estimate (1) of Note 1855 applies since $s\ge m^\epsilon$. Every flag has mass $s^{-4+o(1)}$ and each active vertex has mass $s^{-3+o(1)}$. The sharp limiting inequality for bounded tests follows by total variation.

Use Sections 2–5 of [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) up to the final propagation from known labels. To check the inputs, the strip count of Section 2 needs just the flag upper bound and class sizes, giving point balance, polynomial bounds and the small ball estimate. Section 3 trims by conditional mean errors, internal edges of small sets and lost neighborhood mass, using the sharp bounded test limit, and then compares tangent vectors. Section 4 excludes atoms and bounds matrix motions from below. The halving argument of Section 5 up to retaining mass $1-o(1)$ on each side uses these properties and the lower vertex mass bound. Consequently point-balanced limits are diffuse. For sufficiently close point-balanced drawings a common correction with matrix and inverse bounded by $B^{O(1)}$ gives individual errors at most $B^{O(1)}\tau$ on $s^{3-o(1)}$ typical labels on either side. Replace just the final critical graph propagation there by Section 2 above. Each update starts with a two-column sine bound $\omega/(9B^2)$ and a bounded projectivity costs only a fixed power of $B$. A join or meet thus multiplies the current error plus the original residual by at most $B^{O(1)}$, giving (1).

By [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english), the point-balanced typical subgraph has one of the two listed limit types. The full posterior has the same limit in those frames. For existence of point balance on the full posterior, use just the first logarithm in Section 2 of Note 1856. Now compare any other balance to the typical subgraph's point balance. If the relative condition numbers diverge, normalize matrices by top singular value and take a subsequence with converging singular vectors. The limiting point images are supported in a proper subspace, since both types give zero mass to every proper complex linear subspace. For simultaneous balance the similarly normalized inverse adjoints have limiting range orthogonal to that subspace, contradicting equality of means. For point balance proper subspace support is already impossible. Relative condition numbers are thus bounded. In the limit the frames differ by a scalar times a unitary. Indeed take polar decomposition and consider the first logarithmic objective or the sum of the two along the positive part $e^{tH}$ with $H$ traceless self-adjoint. Each second derivative is twice a spectral variance with positive mean unless $H=0$, as neither type concentrates on a union of eigenspaces for a nonscalar matrix. Stationarity at both ends forces $H=0$. This transfers the comparison radius to full posterior balances, decreasing it if necessary. In real frames real drawings have the real uniform limit. If a pair were related by a unitary or antiunitary in the limit, either acts as a unitary on real inputs, contrary to comparison. Joint independence now follows from [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english).

## 4. Real strips

Use (1) of [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english) on the **full posterior**, avoiding a deletion error for small rectangles. Let $M(r)$ be the maximum mass of a projective $r$-ball on either side and put $b=\kappa/20$. We claim $M(r)\le r^{3/2}$ for $m^{-b}\le r\le r_0$ with sufficiently small fixed $r_0$. Otherwise take a violating scale close enough to the supremum that all scales at least twice as large in the interval pass. The uniform real limit gives convergence on fixed compact ranges of radii, with ball mass $1-\sqrt{1-r^2}$ strictly below the threshold. Thus $r\to0$ and $M(t)\le Ct^{3/2}$ for $r\le t\le1$. Put $x=r^{3/2}$. For products of marginal masses at least $x^4$, the exponent loss $\sigma$ costs $r^{-o(1)}$. Below this threshold the mixed term is at most $O(x^{4(2/3-\sigma)})$. The additive term $m^{-\kappa}$ is at most $r^{20}$. The hypotheses of Theorem 1 of [Note 1725](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#english) hold with $d=3/2,\eta=1/8$, the support error following from the original accuracy and polynomial change of frame. That theorem gives a strict gain, a contradiction. Covering a strip by $O(1/r)$ balls of radius $O(r)$ gives (2). All limiting arguments apply along any violating sequence of good records. $\square$
