# 1051　同一接头的两张平面都能继续追踪

2026-12-23 UTC · [中点时刻](1048_fractional_exponential_tails_at_adaptive_extension_junctions.md#recover) · [同时出发](1049_simultaneous_edge_only_shots_after_all_real_firings.md) · [留片](1050_monotone_selection_of_real_gap_pieces_with_linear_projected_size.md) · [完整跨越](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md) · [整面追踪](614_exponential_prices_across_an_entire_vertical_facet.md#extend) · [English proof](#english)

<a id="main"></a>

## 1　从登记开列继续

取 1050 的一个登记子间隙。在它的任一关联原边平面中，从该开列内一点向任意一侧读真实截段表，两种读法分别保留或略去本边自身的截痕。只有自身为真且眼前一侧确有其面时才须保留。用实际 $R$ 的自由端点竖切，在第一个封口或端点竖切处停。允许从登记列的一侧取极限。若加入本边会截分开列，则各个开子段分别起步。

记 $B$ 为继续过程中在开方向内由下界通到上界的未选真截段，要求两端是截段内点且严格在出发列之后。记 $E$ 为该开通道内非真标签的两个原端点，按横标向前读到第一个纯标记端点为止，不含它。记
$$
                    H=p|B|+|B\cap G|+p|E|.
$$
允许在登记列上另计原标签和纯标记的费用。

**定理 1。** 所有这些读数合计满足
$$
                 \boxed{\displaystyle
                    \mathbb E\sum \exp(cH^{1/3})=O(r^2).}        \tag{1}
$$
在每个接头，后放片、被截到的早片都能读，允许沿早片走过任意多个其他登记位置。若按真实平面转折，读法只计到第一个封口或原端点竖切。

<a id="fix"></a>

## 2　固定柱段的花费

先考虑这样一份资料。若干真面已固定，常数个特殊标签的身份另给。其余各标签独立成为真面，概率相同且至少 $p/4$，至多 $4p$。给一确定开柱段 $I^*$，其内无已固定真截高，例外标签可先分开。设剩余原标签中在该段上有截高的数目为 $w^*$。先查看这些标签的最终真身份。每个所得子间隙提供常数个单向读数。取开段内一点、必要时稍向所查方向移动即可。总读数的条件期望为 $O(1+p w^*)$。

在任一读数中，先剔除这 $w^*$ 个标签的贡献，按 $p w^*$ 另付。对还没有查看的原标签，用 603 定理 1，已知真段视为固定真段。故 $p|B\setminus B^*|$ 有统一指数尾，$B^*$ 表示已剔除的标签。可用两支撑恢复法直接验证。加回一批在起列之后连接两界的截段，起列间隙不变，第一个新封口不迟于任意一条所加弦到达另一界的时刻，封口必有一个新增支撑。按次删除，给定加回后的表至多 $2^k$ 种原样本。有限个特殊标签的贡献有常数界。

给定全体真面后，只使用检查这个位置必需的至多常数个纯标记身份。其余纯标记仍独立以概率 $p$ 出现。因此 $|B\cap G|$ 的指数矩由 $p|B|$ 支付。$E$ 的任意前 $k$ 个端点中至少有 $k/2$ 个不同标签，故 $p|E|$ 也有统一指数矩。这里读的是整张真段表，不使用任何其他纯标记的墙来指定停止处。若固定特殊标签中有剔除或指定的纯标记，至多跳过常数个端点。

在给定这份资料以后，按读数使用并界，先给已剔除标签中后来成为纯标记者计数，可得
$$
       \Pr\{\max H>C_1(1+p w^*)+x\mid\text{资料}\}
                         \le C_2(1+p w^*)e^{-c x}.               \tag{2}
$$
同一估计适用于将读数个数加入左端的最大值。确实实际个数由柱段上抽到的真标签数控制。已剔除标签中的纯标记总量也只需按整根柱段付一次。固定常数个分开的柱段时可相加。

<a id="reserve"></a>

## 3　候选只用一半新到场者作试验

直接带、固定站和确定原端点各用 1050 的初始 $A$ 高度段作 $I^*$，几何尾已足。若两侧是不同的初始间隙，分别取对应段。初始切缝或原边自身所在的截高按常数个固定标签处理。

对 1048 的延长接头，条件于 $s=t/2$ 时的历史和该候选的必要例外钟。对 1049 的末批接触用 $t=1$。在未知标签中，**仅报出**在 $(s,t]$ 到场且另一个独立公平硬币为正面的标签。不查看其余到场结果。报告概率至少 $pt/4$。在 1046 的预定带中仅用报告者作试验。若实际到达，试验必成功，其末列开间隙 $I^*$ 包含实际开列。若该段内另有已知的特殊标签，先剔除它们。由 1046，
$$
                              \Pr(p w^*>x)\le C e^{-c t x}.      \tag{3}
$$
未报告的非例外标签仍独立，成为最终真面的概率为
$$
        \frac{p(1-s-(t-s)/2)}{1-ps-p(t-s)/2}\in[p/4,\,4p].
$$
$p=1$ 时本来没有未知项，略去空条件。因此可以在 $I^*$ 上用第 2 节。这里的柱段在空间竖线上固定，**两张墙沿它读到的是同一批高度**，故 (2) 对两个方向、两张墙同时适用。

由 (2)–(3)，每候选的读数数目加最大费用超过 $x$ 的条件概率至多 $C(1+t^{-1})e^{-c' t x}$，未用候选取零。对 1048 的真出发，这个附加的 $1+t^{-1}$ 可在 1045 式 (4) 中吸收进 $\exp(C/\sqrt t)$。仍有式 (5) 的伸缩指数矩，调小指数常数即可同时付读数重数。1049 的末批用 $t=1$，直接按候选求和，定位一对时只固定必要的纯标记身份。对固定站用原初几何尾。合计得到 (1)。$\square$

<a id="english"></a>

## English proof

From a registered open gap of Note 1050 continue in either incident edge plane in either direction in the real segment table until the first closing or endpoint slit. Use either reading of the owner edge when applicable. Count complete opposite-boundary chords strictly after the start and original endpoints up to the first pure mark. The sum in (1) bounds the scaled chord and endpoint counts and the unscaled pure chord count. It applies on both sheets, even when the cost is registered by the later one.

Suppose a fixed open vertical interval has no fixed real height apart from bounded exceptions. Suppose the remaining real probabilities are common and in $[p/4,4p]$. Expose the status of the $w^*$ possible hits there. The number of starting germs has conditional expectation $O(1+p w^*)$. Exclude those labels from the new chord count. From each germ apply the two-support recovery of Note 603 to the remaining labels with the already known real traces fixed. This gives a uniform exponential tail on the scaled extra chords. Given all real labels only boundedly many pure identities are specified. The pure chord count uses binomial sampling and the run of unmarked original endpoints uses at least one distinct label per two places. The number of germs and the pure count among the excluded labels have binomial bounds as well. This proves (2).

For a candidate at the midpoint history of Notes 1048 and 1049 reveal only arrivals during $(s,t]$ independently reported with probability one half. Apply Note 1046 using the reports alone. On actual passage the test succeeds and its exit covers the actual section. The scaled count of remaining possibilities there satisfies (3). Nonreported labels still have the independent final real probabilities displayed above. Thus (2) applies simultaneously on either incident plane. The extra factor $1+t^{-1}$ in the single-candidate tail is absorbed into the exponential in $1/\sqrt t$ of Note 1045. Average over firing time and absorb the number of germs into a slightly weaker stretched exponential. For pure owners sum directly at $t=1$. Initial direct stations use their initial geometric tail instead.
