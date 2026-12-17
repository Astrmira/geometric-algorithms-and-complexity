# 291　按各层实际规模估计单面叠加

2026-12-17 · [English proof](#english) · [逐层剥离](290_degree_profiles_and_peeling_for_spatial_cuttings.md#chain) · [分组传递](167_colored_slice_criterion_and_local_sums.md#plane) · [单面合并定理](https://arxiv.org/pdf/2512.11445#page=4)

取 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$，$x\ge0$，$\alpha$ 为反 Ackermann 函数。使用其单调性及 $\mathcal A(cx)=O_c(\mathcal A(x))$。对固定 $\delta>0$ 写
$$
             \Psi(x)=\mathcal A(x)
                      \mathcal A(\mathcal A(x))^{1+\delta}.
$$

**后续。** [346](346_sharp_weighted_combination_for_a_single_segment_face.md#main) 和 [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) 去掉下文的迭代损失，并给出加法叠加。[352](352_fractional_slice_bounds_and_recurrent_topological_obstructions.md#peel) 将其用于同一份剥离。下文保留原估计与证明。

<a id="overlay"></a>

## 1　一组线段可以单独指定自己的权

平面直线段分成有限多组。在每组单独的排列内取同一参考点所在的面，复杂度为 $c_j$。取每组的任意正权 $w_j$，满足 $\sum_j w_j\le1$。全部线段叠加后参考面的复杂度记为 $c$。使用一般位置，允许同一支撑上的分段有正间隔，见 [290 §1](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one)。

**引理 1。**
$$
 \boxed{\displaystyle
 c\le C_\delta\sum_j c_j\Psi(1/w_j).}
 \tag{1}
$$
组可为空。若分组随机，权重只需在所看的每份分组上满足条件。尤其可以在抽样前固定权重，直接代入各组参考面复杂度的期望。

**证明。** 先证明对任意编号的非空组有
$$
              c\le C_\delta\sum_j c_j\mathcal A(j)^{1+\delta}.
 \tag{2}
$$
[Har-Peled 定理 2.1](https://arxiv.org/pdf/2512.11445#page=4) 给 $h$ 组合并时的因子 $O(\mathcal A(h))$。特别地，两组合并时记绝对常数为 $K\ge1$。选常数 $B>1$ 使 $K\le B^\delta$。把满足 $B^u\le\mathcal A(j)<B^{u+1}$ 的组先一起合并，$u=0,1,\ldots$。这一批的组数不超过该批最大编号，故代价因子 $O(B^{u+1})$。再由大 $u$ 到小 $u$，把已合并的部分和下一批作两组合并。第 $u$ 批最多再付 $K^{u+1}$。总因子 $O_\delta(\mathcal A(j)^{1+\delta})$。每次合并都取实际子排列的参考面，内层上界直接用于外层。允许编号有空缺。

再做一次分组，这次把 $2^v\le\mathcal A(j)<2^{v+1}$ 的全部编号先合并，消耗 $O(\mathcal A(j))$ 的因子。对这些批按编号 $v+1$ 用 (2)。$v+1\le\mathcal A(j)$，故得到 $O_\delta(\Psi(j))$ 的总因子。最后把原组按 $w_j$ 递减排列，有 $j\le 1/w_j$，得到 (1)。证毕。

<a id="cost"></a>

## 2　剥离时每一层实际承担多少

使用 [290 式 (3)](290_degree_profiles_and_peeling_for_spatial_cuttings.md#chain) 的规则。可以单独处理开缝后每个交图连通分支 $C$。设 $N_C=|C|$，第 $j$ 层实际取走 $v_j=|V_j|$ 个段，包含最后有界密度的余项。定义
$$
 E(C)=\sum_j v_j\,\Psi(N_C/v_j).
$$

**定理 2。** 在 290 式 (4) 中，可将各分支的 $N_C\mathcal A(g_{e,C})$ 独立换成
$$
                   \min\{N_C\mathcal A(g_{e,C}),\,E(C)\}.
 \tag{3}
$$
因此，若某个一般方向下 $\sum_{e,C} E(C)=O(n^2)$，便有目标切割。特别地，若每个分支内按大小重排后的层规模满足 $v_{(j)}\le c N_C j^{-1-\gamma}$，其中 $c,\gamma>0$ 固定，则层数不必有界。这里控制的是**实际取走的段数**，无需限制某层中借用的邻居数。

**证明。** 采用 290 §2 的颜色分配。对每层先把自己的两族用两组合并，再看不同层。以 $t=p/2$ 抽样，对 $B_j>b_i$ 的步骤，单层参考面期望费用
$$
         O_i\!\left(t\left(v_j+
                       \frac{N_C}{B_j}\right)\right)
$$
由 290 式 (2) 的逐项证明得到。具体地，第一族的段数期望至多 $t(v_j+q_jN_C)$，支配项是 $O_i(tN_C/B_j)$，交点项至多 $2tN_C/D_j$，漏掉的相交对费用 $O(tv_j)$。最后有界密度组只需 $O_i(tv_j)$。将层内的段分配与支配标记均视为随机，不对任一层存活作条件化。

给各层确定性权重
$$
 w_j=c_0\left(\frac{v_j}{N_C}
             +\mathbf 1_{\{B_j>b_i\}}\,B_j^{-1}\right).
$$
$B_j$ 在非末步至少逐次折半，故可取固定 $c_0>0$ 使总权至多一。将以上期望代入 (1)。含 $v_j$ 的费用合计 $O_{i,\delta}(t E(C))$。借用部分只需
$$
          O_{i,\delta}\left(tN_C
                  \sum_{j:B_j>b_i}\frac{\Psi(B_j)}{B_j}\right)
          =O_{i,\delta}(tN_C).
$$
因为 $\Psi(x)=O_\delta(\sqrt{x})$ 对 $x\ge1$ 成立，最后用逆向几何级数。对每个分支也保留 290 的原估计，代回 290 的空间传递得到 (3)。

在幂律条件下，可用任意 $\epsilon>0$ 的 $\Psi(x)=O_{\delta,\epsilon}(x^\epsilon)$。取 $(1+\gamma)(1-\epsilon)>1$ 后逐项求和，得 $E(C)=O(N_C)$。$\square$

<a id="inverse"></a>

## 3　一个只用尾部质量的必要条件

在每个非空切片分支内均匀选一条段。记 $Y$ 为该段所在层的相对规模 $v_j/N_C$ 的倒数。则 $E(C)/N_C=\mathbb E\Psi(Y)$。若三维稀疏目标失败，在 [290 推论 3](290_degree_profiles_and_peeling_for_spatial_cuttings.md#chain) 的任何反例序列上，按每条实际截段给 $1/n^2$ 质量，必须对每个固定 $i,\delta>0$（$i$ 为正整数）有
$$
 \frac{1}{n^2}\sum_{e,C}\sum_{s\in C}
                  \Psi(Y(s))\longrightarrow\infty .
$$
等价地，对每个固定 $u$，只数 $Y>u$ 的段，左端仍须趋向无穷。因为总质量至多六，被删掉的部分至多 $6\Psi(u)$。这条必要条件区分了长但质量集中和长且分散的下降链。它没有给出后者的切割下界。

<a id="english"></a>

## 4　A weighted bound for overlays and for degree layers

**Overlay.** For a finite family of groups of segments, let $c_j$ be the complexity of the face containing a common reference point in the arrangement of group $j$. For $\delta>0$ put $\Psi(x)=\mathcal A(x)\mathcal A(\mathcal A(x))^{1+\delta}$, with $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$. Give the groups any positive weights of total at most one. The complexity $c$ at that point in the full arrangement satisfies (1).

For any positive integer indices, first prove (2). By [Har-Peled, Theorem 2.1](https://arxiv.org/pdf/2512.11445#page=4), the factor in combining $h$ arrangements is $O(\mathcal A(h))$. Let $K\ge1$ be a fixed valid factor for two. Choose $B>1$ with $K\le B^\delta$. Combine the groups with $B^u\le\mathcal A(j)<B^{u+1}$ at a cost factor $O(B^{u+1})$ since their number is at most their largest index. Fold the resulting batches into one another, from large $u$ down, paying at most $K^{u+1}$ on batch $u$. This proves (2), allowing gaps in the indexing. Each intermediate result is the reference face of the corresponding subarrangement.

Now batch the original groups by $2^v\le\mathcal A(j)<2^{v+1}$, paying $O(\mathcal A(j))$. Use (2) for the batches with indices $v+1\le\mathcal A(j)$. The total factor is $O_\delta(\Psi(j))$. Ordering by decreasing weight gives $j\le1/w_j$, proving (1). Empty groups may be discarded. Fixed weights also work in expectation.

**Application.** In each connected component $C$ of the slit-segment crossing graph on slice $e$, use [the removal rule of Note 290](290_degree_profiles_and_peeling_for_spatial_cuttings.md#chain), including any bounded-density remainder. Let $N_C=|C|$, $v_j=|V_j|$, and $E(C)=\sum_j v_j\Psi(N_C/v_j)$. One can replace the component cost in Note 290 by the minimum in (3).

Indeed the color assignment of Note 290 with $t=p/2$ gives expected cost $O_i(t(v_j+N_C/B_j))$ for the two families within a layer after combining them. On a removal step the expected first-family size is at most $t(v_j+q_jN_C)$, the domination term is $O_i(tN_C/B_j)$, the crossing term at most $2tN_C/D_j$, and missed pairs cost $O(tv_j)$. A final bounded-density layer costs $O_i(tv_j)$. Use weights $c_0(v_j/N_C+\mathbf 1_{\{B_j>b_i\}}/B_j)$ with a small fixed $c_0$. They have sum at most one by geometric decay of the $B_j$ above the threshold. Equation (1) charges the $v_j$ terms to $O_{i,\delta}(tE(C))$. The extra terms cost $O_{i,\delta}(tN_C)$ since $\sum_{B_j>b_i}\Psi(B_j)/B_j=O_\delta(1)$ by $\Psi(x)=O_\delta(\sqrt x)$ for $x\ge1$. Taking the better estimate separately in each component and applying the same spatial transfer proves (3).

Thus $\sum_{e,C} E(C)=O(n^2)$ suffices for the target in three dimensions. It suffices in particular that the layer sizes in decreasing order satisfy $v_{(j)}\le cN_C j^{-1-\gamma}$ uniformly, for fixed $c,\gamma>0$. Use $\Psi(x)=O_{\delta,\epsilon}(x^\epsilon)$ with $(1+\gamma)(1-\epsilon)>1$. On any sparse counterexample sequence, $\sum_{e,C} E(C)/n^2$ must diverge for every fixed positive integer $i$, every fixed $\delta>0$, and every choice of general directions. Even restricting the sum to $N_C/v_j>u$ for any fixed $u$ leaves divergence, since the omitted part is at most $6\Psi(u)$. $\square$
