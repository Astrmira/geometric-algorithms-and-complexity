# 2085　四份投影容许任意实数间距，深度装填至多损失四次对数和四次双对数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [切口](2084_two_choices_of_denominator_in_four_signed_rank_lists.md#main) · [弦高模型](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) · [分解的二次投影](496_arbitrary_supports_for_factored_direction_determinants.md#main) · [任意间距的旧界](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main) · [有限核验](../experiments/handbook_20261223/ordered_rank_cuts_and_signed_brackets.py) · [English proof](#english)

<a id="main"></a>

有 $N$ 个平面标号 $z_p$ 及四份全表实数坐标 $Z_j(p)$。每个 $p$ 预定 $B_p>0$ 和非零平面向量 $e_p$。固定 $C\ge1$。每行 $S$ 含 $q$ 个不同标号，参数 $t_p$ 互异。假定四份坐标沿该行分别严格单调，允许各自反向，且有正数 $\lambda_j$ 满足
$$
  \lambda_j|\Delta t|\le|\Delta Z_j|\le C\lambda_j|\Delta t|
                         \qquad(1\le j\le4).
$$
对 $t_i<t_p<t_l$，线段 $[z_i,z_l]$ 含 $z_p+E_{ipl}e_p$，其中同一行同一 $p$ 的各 $E_{ipl}$ 同号，且
$$
 C^{-1}G_p(t_p-t_i)(t_l-t_p)\le |E_{ipl}|\le C G_p(t_p-t_i)(t_l-t_p),
 \qquad G_p=B_p\frac{\lambda_1\lambda_2\lambda_3}{\lambda_4}.        \tag{1}
$$
速度、取点时刻及坐标的次序方向可逐行选。间距比没有上限。允许固定常数套全表资料，每行满足其中一套即可。

**定理。** 令 $R=2N/q,\ L_0=\log_2(2R),\ W_0=\log_2(2L_0)$。给任意总权 $J>0$ 的非负行权 $\omega_S$，用 [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 的闭半平面深度，置 $B=\sup_z\sum_S\omega_S d_S(z)$。则
$$
       \boxed{\displaystyle\frac{Jq}{2B}\ll_C R\min(q,L_0^4 W_0^4).} \tag{2}
$$
刺中所有行凸包的横截数至多
$$
                         O_C(R\min(q,L_0^5 W_0^5)).                 \tag{3}
$$
要求每行任取至少一半项的凸包全被刺中也有 (3)。

## 1　预列平面点

在输入点上求深度和有 $Jq\le NB$，横截也可用全部标号。因此可假定 $q\ge C_1 L_0^4$。取充分大的固定倍数 $L=\lceil C_2 L_0\rceil$，使下文的切口结论适用，$W=1+\lceil\log_2 L\rceil$。对每份坐标在全表上按项数作平衡二分，并列任意排序，至深度 $L$ 或单项停止。每个分割的左最大值与右最小值的中点是阈值。对 $p$ 在四棵树中分别取本项路径上一个阈值，记距本项键值的绝对差为 $w_j$。略去零差，列出
$$
          z_p\ \pm C^2 B_p \frac{w_1 w_2 w_3}{w_4}e_p.              \tag{4}
$$
共 $O(NL^4)$ 项，保留重数。

在一行的第 $\lceil q/4\rceil$ 和第 $\lfloor3q/4\rfloor$ 项处记时刻 $a,b$。将 $[a,b]$ 等分为 $K=\lceil 100 C^6\rceil$ 段，边界只分给一边。取含行内项数最多的一段，在其中的 $m\gg_C q$ 项上使用 2083、2084。可选定 $C_2$ 再增大 $C_1$，使 $m\ge L^3$ 且任一叶至多 $\lceil N2^{-L}\rceil\le m/L^3$ 项。这里 $C_2$ 可依赖 $C$。

每一分割在本段的两侧都留下项时，在对应的相邻两项之间给一个切口。对 $p$ 只用它的路径上的分割。相隔至少 $m/L^3$ 的两项有共同切口。读数 $w_j/\lambda_j$ 至少是 $p$ 至切口两邻项较近的时距，至多是较远时距的 $C$ 倍。故可写成 2084 所许读数 $s_j$ 的 $[1,C]$ 倍。这只需全表键的阈值在对应两项的键值之间。重复切口只留一个见证即可。

<a id="depth"></a>

## 2　同一条记录同时见证许多层深度

由 2084，$\gg m$ 个 $p$ 各有 $M_p$ 种选择和 $n_p\ge m/L^3$，且 $M_p n_p\gtrsim m/W^4$。按 (1) 的符号取 (4)。若本段在时刻 $u,v$ 开始和结束，(4) 的位移绝对值在
$$
   \left[
      C G_p(t_p-t_{p-n_p})(t_{p+n_p}-t_p),\
      C^5 G_p(t_p-u)(v-t_p)
   \right]                                                        \tag{5}
$$
中，这里的内侧下标按段内次序计。又
$$
         (t_p-u)(v-t_p)\le (2/K)(t_p-a)(b-t_p)
$$
因为后两个因子中较大者至少为 $(b-a)/2$。故用 $a$ 及其左边、$b$ 及其右边各一项作外弦，位移至少到达该记录。取左右各距本项至多 $n_p$ 的一项作内弦，位移至多到达该记录。两弦在 $z_p+\mathbb R e_p$ 上的指定点之间总含记录点。

删去少于 $n_p$ 项，仍能同时取到两弦。因此每个这样的记录在本行的深度至少 $n_p$，即使不同 $p$ 使用不同方向 $e_p$ 也成立。每行在整张记录表上的深度和至少 $c q^2/W^4$。按权求和，$Jq^2\lesssim_C NL^4 W^4 B$，得到 (2)。

<a id="hit"></a>

## 3　由分档转为实际横截

按 $s\le n_p<2s$ 分档，$s$ 取二的幂，共 $O(W)$ 档。有一档含 $\gtrsim_C q/W$ 个合用的 $p$。把本段按次序分为每组至多 $s$ 项的 $O(q/s)$ 组，有一组含 $\gtrsim_C s/W$ 个这一档的合用项。取该组首尾为内弦端点，$a,b$ 处两项为外弦端点。若本项是组端点，就用它自己作零位移内点。由 (5)，这一批的所有选中记录都在同一四点凸包里，其数量至少
$$
                    \gtrsim_C (s/W)\cdot q/(s W^4)=q/W^5 .
$$
对记录表作四点凸包的强网，采用与 [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#sampling) 相同的有界 VC 维估计。费用为 $O_C(R L^4 W^5\log(2R L^4 W^5))$，即 (3)。这些条件在取子行后仍成立，故直接把所有 $\lceil q/2\rceil$ 项的子行作为新行族即可。$\square$

---

<a id="english"></a>

# Four projections with arbitrary real gaps cost at most four logarithms and four double logarithms in depth packing

Take $N$ plane labels $z_p$ with four global real keys $Z_j(p)$ and fixed $B_p>0,\ e_p\ne0$ at each label. On each row of $q$ distinct labels choose distinct times and positive speeds. Each key is strictly monotone in time in either direction and $\lambda_j|\Delta t|\le|\Delta Z_j|\le C\lambda_j|\Delta t|$. For $t_i<t_p<t_l$ the chord contains $z_p+E_{ipl}e_p$ with a common sign at each row position and with magnitudes as in (1). Different rows may have different speeds and schedules, with arbitrary gap ratios. A bounded union of systems is allowed.

For nonnegative row weights of total $J>0$, set $B=\sup_z\sum_S\omega_S d_S(z)$ with closed halfplane depth, $R=2N/q$, $L_0=\log_2(2R)$ and $W_0=\log_2(2L_0)$. Then the depth packing and transversal bounds (2) and (3) hold, the latter also for all subrows of at least half size.

The labels themselves give $Jq\le NB$ and a transversal. Assume $q\ge C_1 L_0^4$. Take $L=\lceil C_2 L_0\rceil$ sufficiently large depending on $C$ and $W=1+\lceil\log_2 L\rceil$. On each key split the full list by balanced ranks to depth $L$ or singletons, breaking ties arbitrarily. Each split gives a threshold halfway between the last left key and the first right key. At each $p$ take one threshold per path and let $w_j$ be the absolute difference from the key at $p$. For positive differences list (4), retaining multiplicities. This costs $O(N L^4)$ entries.

On a row let $a,b$ be the times at ranks $\lceil q/4\rceil,\lfloor3q/4\rfloor$. Divide this interval into $K=\lceil100 C^6\rceil$ equal parts, assigning boundaries just once. Take the most populated part, with $m\gg_C q$ entries. Choose $C_2$ sufficiently large and then $C_1$ large so that $m\ge L^3$ and every leaf has at most $\lceil N2^{-L}\rceil\le m/L^3$ entries. Each split separating entries in the part gives a cut between consecutive row positions. Use the path splits at $p$ and keep one witness per cut. The lowest common ancestor gives the required common cut for positions at distance at least $m/L^3$. The threshold lies between the two adjacent key values. Thus $w_j/\lambda_j$ is an allowed reading in 2084 multiplied by a factor in $[1,C]$.

For $\gg m$ positions, 2084 gives $M_p$ choices and $n_p\ge m/L^3$ with $M_p n_p\gtrsim m/W^4$. Select the sign of (1). With $u,v$ the extreme times of the chosen part, the displacement in (4) satisfies (5). Since the larger of $t_p-a,b-t_p$ is at least $(b-a)/2$, the bound following (5) holds. Hence the record lies between the two specified points on the line through $z_p$ in direction $e_p$ for any inner chord with endpoints on either side at rank distances at most $n_p$ and any outer chord with endpoint times at most $a$ and at least $b$. Both chords survive a suitable choice after fewer than $n_p$ deletions. Each record therefore has depth at least $n_p$. Summing over records gives $\gtrsim_C q^2/W^4$ depth per row, so $J q^2\lesssim_C N L^4 W^4 B$.

Group the selected positions by dyadic $s\le n_p<2s$, using $O(W)$ classes. One has $\gtrsim_C q/W$ positions. Divide the part into $O(q/s)$ consecutive blocks of at most $s$ entries. Some block has $\gtrsim_C s/W$ positions in that class. Use its endpoints for the inner chord and the points at $a,b$ for the outer one, allowing zero inner displacement at a block endpoint. These four labels span a convex hull containing $\gtrsim_C q/W^5$ records. A bounded VC dimension strong net for such hulls costs $O_C(R L^4 W^5\log(2R L^4 W^5))$, as claimed. The hypotheses pass to every subrow of size $\lceil q/2\rceil$, proving the last assertion. $\square$
