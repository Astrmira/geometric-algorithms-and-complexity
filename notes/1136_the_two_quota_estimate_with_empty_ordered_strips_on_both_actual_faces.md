# 1136　在两种配额的估计里，只留下两张真实载片上同时存在空条带的反复退出

2026-12-24 UTC · [整对](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#main) · [两种配额](1123_a_two_quota_bound_with_only_the_high_multiplicity_red_pair_term_at_the_old_scale.md#schedule) · [短行段](1127_a_bounded_height_window_for_every_unpaid_actual_pair_in_the_sweep.md#main) · [实际空四边形](1134_removing_passive_traces_from_the_ordered_quadrilaterals_at_the_cost_of_actual_triples.md#main) · [成对记录](1135_reducing_red_exits_to_many_repetitions_of_the_same_two_ordered_observed_paths.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不再需要为被动片另设假设

三维一般位置。沿用 1123 的记号，
$$
 p=r/n,\qquad M=mp^3,\qquad
 \mathcal A(v)=1+\alpha(\lceil v\rceil+2),\qquad
 L(v)=1+\log(2+\mathcal A(v)).
$$
固定 $b\ge1$ 及 $0<\nu<1$。对充分大的 $r$ 取
$$
 s=2^{C_2(2+\mathcal A(r))^b},\quad u=r/s,\quad q=u/n,\quad
                   D_s=(r^2+M/s)L(s),
$$
$C_2$ 是只依赖 $b$ 的充分大常数。$\log(2+\mathcal A(r))$ 在下文不作常数处理。因 $\mathcal A(r)=O(1+\log\log(3+r))$，充分大的 $r$ 有 $s\le r$。

在粗样本的中段操作上定义无权余项，步骤如下。

1. 保留 1123 的时刻。只在 $\mathcal A(u)^{-1}$ 之后且不晚于 $\mathcal A(s)^{-4}$ 的操作中取 1126 的整根或红拆孩子 $B$。中段空时余项为零。对每个实际交对在 $D_B^\circ$ 中取一个见证，按 1127 对这批点选分段，只看严格在拼接图之上的见证。
2. 沿实交段在对应的完整短层 $Y_J$ 内向高度减 $V_J$ 不降的一端走。只留严格在两图之间从外红侧退出的记录。可先舍去 $d_{ij}\le(2W)^4$ 的对，$d_{ij}$ 一直按 1075 的粗资料在**整对**上算。
3. 独立观察，保留定义对都在 $H$ 中的记录。应用 1135 的有被动片版本，只数通过全部检验且在各自成对表两端删去以后的出现次数。附加标号可事先规定，也可看完资料再取，使用同一取值数限制。

以 $R'_{ij}$ 记上述无权次数，设
$$
       \mathcal R_{b,\nu}(u,s)
        =\mathbb E\sum_{\{i,j\}\subset H\setminus R}
               \big(R'_{ij}-(1+d_{ij})^\nu\big)_+ .
$$
这里 $R$ 仍指粗资料真集。每个位置、有序路径和出发点被保留的条件可随树和观察表而变。余项的定义包括所有这些选择。

**定理 1。** 对 1074 中的 $0<\eta'<\eta$，
$$
 \boxed{\displaystyle
        \tau(r)\le C_{\eta',b,\nu}\left[
           r^2+M+L(s)D_s^{\eta'}(D_s+M)^{1-\eta'}
                           +s^2\mathcal R_{b,\nu}(u,s)\right].}   \tag{1}
$$
若 $M\le r^2$，特别有
$$
  \boxed{\displaystyle
     \tau(r)\le C_{b,\nu} r^2
        \left[(1+\log L(r))^2+\mathcal R_{b,\nu}(u,s)/u^2\right].} \tag{2}
$$
上式仍是条件估计。只有右侧余项得到适当控制时，才会改善 1074 的一般稀疏上界。即使余项为零，式 (2) 也没有证明 $O(r^2)$。

<a id="proof"></a>

## 2　只替换中段的交对费用

按 1123 第 2、3 节，除了中段的实际交对以外都有 (1) 中的前三项。这里 $s\ge L(r)$，因而可直接付去 $(r^2+M)L(r)/s$。现令 $N_u=u^2+mq^3$，给中段每只 $B$ 的实际交对按 $\mu_i\mu_j$ 计一次，$\mu_i=q+{\bf1}_{i\in L}$。这是对 1118 所需交对的上界，红拆的两个孩子分别计。

由 1127，舍去低于或等于拼接图的见证，权费至多 $O(N_u)$，包括接缝上的点。沿高处实交段走到原端，按 1119 仍费 $O(N_u)$，因为 $Y_J\subseteq Y_B$。到真上沿时按 1120 第 2 节，费 $O(mq^3 L(u))$，只需真三重交处所在的原单位，候选子区间无需另乘。舍去小 $d_{ij}$ 的费用仍为 $O(u^2)$，因为新外红侧点也在 $Y_B$ 对应的红侧上，满足 1120 式 (4)。

余下见证全在独立观察以前选定。逐标号入观察表的概率在 $\mu_i/2$ 与 $\mu_i$ 之间，且条件独立，所以总权费至多为观察后无权次数期望的四倍。按 1135 式 (1)，舍去的次数的期望为
$$
                    O_b\left(N_u+m q^3
                            2^{C_b(2+\mathcal A(u))^b}\right).
$$
而保留的每对先减去的 $(1+d_{ij})^\nu$，只须给整对加回一次。给定粗样本及红次序时，先用观察概率的上界把整对之和换回 $\mu_i\mu_j$，再用 1075 式 (2)，只费 $O_\nu(u^2)$。不需要在每个有序路径表上重新给同一对发一份额度。

以上费用乘 $s^2$。因 $s^2m q^3=M/s$，只要 $C_2>C_b$，重新按树付的被动三重交费用也只有 $O_b(M)$。这就证明 (1)。在 (2) 中，$D_s=O(r^2 L(s))$。用 $\mathcal A(s)=O(1+\log\log(3+s))=O_b(L(r))$ 得 $L(s)=O_b(1+\log L(r))$，代入即可。$\square$

<a id="boundary"></a>

## 3　剩余条件具体限制到哪里

每次保留的记录来自一只不超过 $4\mathcal A(u)(1+\log_2 W)^2$ 个原单位的连续矩形，有实际交段进入所给操作的正体积。它在一张观察墙上退出，沿两张非真片都能回到真上沿。两个有序列表要同时在同一实际交段上双向反复出现，且相应连线之间的每一只四边形的开部避开所有别的观察片。这里说的空四边形属于**各自的载片**，没有保证它们的空间凸包为空。

式 (2) 清楚地区分了两个计数。路径种类可以很少，反复出现的总次数仍可能很大。下一步若要直接使用 (2)，须证明重复次数小，或者对同一组在空间中合并施工并重新计费。

<a id="english"></a>

## English proof

Keep the two-quota construction of Note 1123, changing only the middle pair estimate. Choose the ratio large enough to absorb the passive triple term of Note 1135. A fixed witness discarded by the spliced graph costs Note 1127. Physical ends and real roof stops retain their previous bounds because the new layer lies in its original block. The remaining red exits use the same physical exterior positions.

Only now take independent observations. The expected observed count dominates one quarter of the original weighted count. Remove the exceptional records of Note 1135. The fractional power subtracted once per whole pair costs $O(u^2)$ by Note 1075. The passive term becomes $O(M)$ after multiplying by $s^2$, since $s^2m q^3=M/s$. This proves (1). The elementary bound on the inverse Ackermann function gives (2). Repetition counts and the slowly growing first term remain uncontrolled at the target scale.
