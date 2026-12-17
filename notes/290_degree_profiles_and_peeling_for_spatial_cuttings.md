# 290　三维切割中的局部度数和逐层剥离

2026-12-17 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [局部支配费用](289_localizing_the_cost_of_a_dominating_family.md#main) · [原来的中等次数](185_sharp_average_cuttings_and_intermediate_degrees.md#window)

<a id="one"></a>

## 1　一次只看一组截线

三维输入为一般位置的 $n$ 张闭三角形，$m$ 个相交三元组。给 $1\le r\le n$，写 $p=r/n$。$\tau(S,r)$ 是内部两两不交、覆盖全空间、每个开内部至多遇到 $1/p$ 个输入的单形切割的最小大小。可在 $p=1$ 时要求零冲突。固定一般竖直方向。对每条原边 $e$，在竖直切片 $P_e$ 中取其他标签的真实截段，按 [184 §3](184_harmonic_single_faces_and_all_visible_edges.md#slit) 在与 $e$ 相交处开极短的缝，得到 $S_e$。每标签至多两段，互不相交。计数不含外框。

在非空子族 $H\subseteq S_e$ 内，令 $J(H)$ 数段的相交对，$d_H(s)$ 数与 $s$ 相交的不同标签。记
$$
 D(H)=2+pJ(H)/|H|,\qquad B(H)=L_i(D(H)),\qquad
 x_H(s)=p\,d_H(s).
$$
这里及下文 $i\ge1$ 为固定整数。定义
$$
 P(H)=|H|+\sum_{s\in H}x_H(s)
                \exp\!\left(-\frac{x_H(s)}{2B(H)}\right).
$$
把每份 $S_e$ 独立分为 $g_e$ 个非空组 $H$，记 $\mathcal A(g)=1+\alpha(\lceil g\rceil+2)$。空表费用置零。

**定理 1。** 对任意这些分组均有
$$
 \boxed{\displaystyle
 \tau(S,r)\le C_i\left(r^2+mp^3+
          p^2\sum_e\mathcal A(g_e)\sum_H P(H)\right).}
 \tag{1}
$$
各组之间的相交任意。同组内也可以有很多相交。例如每张表可分成固定多组，在每组内有以下任一种情形，就达到 $O(r^2+mp^3)$。

1. $pJ(H)=O(|H|)$。
2. 各段相交标签数在 $[b,Cb]$ 内，其中 $C$ 固定，$b$ 可逐组任取。
3. 每段或者 $x_H(s)=O(1)$，或者 $x_H(s)\ge 8B(H)\log(2+B(H))$。

第一种直接求和即可。第三种逐项估计。第二种令 $u=pb$，则 $D(H)\le 2+Cu$，$B(H)=O_i(\log(2+Cu))$，所以每项至多为常数。这个例子即使 $p$ 随 $r$ 变也统一成立，只要原来的分组不变即可。特别允许许多同阶、彼此没有公共点的稠密分支，也不要求组内完全相交。

**证明。** 固定参考点在 $e$ 上。以 $t=p/2$ 按标签独立抽样。取到的同一标签的两段仍在一起。在一组 $H$ 内对入样标签再以概率 $q=1/B(H)$ 标记。把标记段和所有入样且碰到标记段的段合为第一族，对其应用 [289 式 (1)](289_localizing_the_cost_of_a_dominating_family.md#main)，参数 $T=D(H)$。标记段数期望 $tq|H|$，第一族的交点数期望至多 $t^2J(H)$。故该族参考面费用期望 $O_i(t|H|)$。

其余入样段是第二族。对相交的 $s,u$，两者均在第二族的概率至多
$$
 t^2(1-tq)^{d_H(s)-1}\le \mathrm e\,t^2\exp(-tq\,d_H(s)).
$$
这里去掉 $u$ 的整个标签，其余相邻标签仍各自独立。一个邻标签至多贡献两段。枚举第二族全部相交对，加上线段数，得到两族参考面费用期望合计 $O_i(tP(H))$。再用 [Har-Peled 定理 2.1](https://arxiv.org/pdf/2512.11445#page=4) 合并至多 $2g_e$ 份排列。开缝后同支撑上的两段有正间隔，可作小扰动保住全部交点次序和参考点所在面。因此 $e$ 原相邻面的总复杂度期望至多
$$
 O_i\!\left(1+np+\mathcal A(g_e)t\sum_H P(H)\right).
$$
[162 的平面减半](162_sampled_slice_zones_and_false_supports.md#planar)把这个量传到概率 $p$ 的梯形冲突二次矩。[166 式 (10)](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer)再乘 $O(p)$ 对各 $e$ 相加，外加 $O(r^2+mp^3)$，得到 (1)。三维立墙不依赖这些辅助标记。证毕。

<a id="peel"></a>

## 2　允许一层借用还没有取走的邻居

把 $S_e$ 按任意有序分组写成 $V_1,\ldots,V_g$，令
$H_j=\bigcup_{\ell\ge j}V_\ell$。选参数 $T_j\ge2,\ q_j\ge0$ 且 $\sum_jq_j\le1$。定义
$$
\begin{aligned}
 P_e^*={}&|S_e|+\sum_{j=1}^g\left[
 q_j|H_j|L_i(T_j)
 +\frac{p(J(V_j)+q_j J(H_j))}{T_j}\right.\\
 &\hspace{38mm}\left.
 +\sum_{s\in V_j}p\,d_{V_j}(s)
       \exp(-p q_j d_{H_j}(s)/2)\right].
\end{aligned}
\tag{2}
$$

**定理 2。** (1) 中每个 $e$ 的 $\sum_H P(H)$ 可换为 (2)，$g_e=g$。这时判断一个标签有没有足够多的邻居，用的是尚未剥离的 $H_j$，最后枚举残存交点只付 $V_j$ 内的费用。

**证明。** 仍用 $t=p/2$。每个入样标签独立选一个颜色 $j$，概率为 $q_j$，余下概率无色。第 $j$ 色的段若属于 $H_j$，提前交给第 $j$ 层当支配段。没有提前或当层交作支配段的入样段，放回其本来的 $V_j$ 层。每段只分配一次。属于 $H_j$ 且抽中第 $j$ 色的段一定在第 $j$ 层，故不会因为别层借用而丢失一个同色见证。

各层第一族由支配段及本层碰到它们的入样段组成。各层段数之和期望至多 $t|S_e|$，第 $j$ 层支配段数期望 $tq_j|H_j|$。第一族的交点或在 $V_j$ 内，或至少一端的标签是第 $j$ 色，故交点数期望至多 $t^2(J(V_j)+2q_jJ(H_j))$。应用 289 式 (1)。

各层第二族是其余段，全部属于 $V_j$。相交对仍需排除 $H_j$ 中除对方标签外的第 $j$ 色入样邻居。在上节的概率式中把 $q,d_H$ 改为 $q_j,d_{H_j}$，每段的候选对数至多 $2d_{V_j}(s)$。由此得 (2)，其余合并与传递同上。$\square$

<a id="chain"></a>

## 3　一条可以直接计算的剥离规则

起初 $H_1=S_e$。令 $D_j=D(H_j), B_j=L_i(D_j)$。取充分大的固定常数 $b_i$。若 $B_j\le b_i$ 则把剩下的段放在最后一组，停止。否则同时取走
$$
 V_j=\{s\in H_j:\ p\,d_{H_j}(s)\ge B_j^4\}.
 \tag{3}
$$
没有剩余也停止。记非空组数为 $g_e$。

**推论 3。** 对此规则，
$$
 \boxed{\displaystyle
  \tau(S,r)=O_i\!\left(r^2+mp^3+
                 p^2\sum_e |S_e|\mathcal A(g_e)\right).}
 \tag{4}
$$

**证明。** 每个段接触同一标签的段至多两次，故 $J(H_j)\le\sum_s d_{H_j}(s)$。在非末步，$D_j-2>B_j^4$，取走的组非空。剩余若非空，有 $D_{j+1}\le2+B_j^4$。因 $L_i(u)=O_i(\log(2+u))$，增大 $b_i$ 可使 $B_{j+1}\le B_j/2$。对 (3) 的各步取 $q_j=B_j^{-2}$，$T_j=D_j^2$。则 $\sum q_j\le1$，且
$$
 \sum_{j:\, B_j>b_i}
       \big(q_j L_i(T_j)+2/D_j\big)=O_i(1)
$$
由 $L_i(D_j^2)=O_i(B_j)$ 和逆向几何求和得到。这样 (2) 的前两类费用合计 $O_i(|S_e|)$。对 $x\ge B_j^4$ 有 $x\exp(-x/(2B_j^2))=O(1)$，故最后一类也线性。若最后剩下一组 $B_j\le b_i$，则 $D_j$ 有只依赖 $i$ 和 $b_i$ 的上界，在该组取 $q_j=0,\ T_j=2$ 即可。代入定理 2 得 (4)。

特别地，若手册三维目标失败，取 $mp^3\le r^2$ 且 $\tau/r^2\to\infty$ 的一般位置序列。对每个固定 $i$ 和任意逐份选取的一般方向，必有
$$
        n^{-2}\sum_e |S_e|\mathcal A(g_e)\longrightarrow\infty .
$$
这要求对**剩余诱导图**反复重算度数后仍有很长的下降链。仅把互相独立、规模不同的完全图摆在一起就可能使本规则运行多轮，故长链本身不能作下界。也可以先按交图的连通分支分别运行，再把各分支的费用相加，因为一个面的边只会来自各分支单独保留时相应的参考面。所得加强版将 $|S_e|\mathcal A(g_e)$ 换成 $\sum_C |C|\mathcal A(g_{e,C})$。

<a id="english"></a>

## 4　Local degrees and successive removal in spatial cuttings

For $n$ triangles in general position in three dimensions, let $m$ count intersecting triples, $1\le r\le n$, $p=r/n$. Write $\tau$ for the minimum size of a $1/r$-cutting into simplices with disjoint interiors. Zero conflicts may be required at $p=1$. For each input edge $e$, use the actual segments from other labels on its vertical plane. As in [Note 184, §3](184_harmonic_single_faces_and_all_visible_edges.md#slit), slit the segments at their intersections with $e$ to get $S_e$. Each label yields at most two disjoint pieces. Use $J(H)$ for the crossing pairs of segments within $H$ and $d_H(s)$ for the number of distinct labels meeting $s$ there. Set $D(H)=2+pJ(H)/|H|$, $B(H)=L_i(D(H))$ for fixed $i$ and $\mathcal A(g)=1+\alpha(\lceil g\rceil+2)$.

**One partition.** Partition each $S_e$ arbitrarily into $g_e$ groups. With $x_H(s)=p d_H(s)$ put
$$
 P(H)=|H|+\sum_{s\in H}x_H(s)e^{-x_H(s)/(2B(H))}.
$$
Then $\tau=O_i(r^2+mp^3+p^2\sum_e\mathcal A(g_e)\sum_H P(H))$. This gives the sharp target for a bounded number of groups per slice when within each group the degrees lie between $b$ and $Cb$ for fixed $C$, even if $b$ varies between groups. Indeed $D(H)\le2+Cpb$ and $B(H)=O_i(\log(2+Cpb))$. Crossings between groups are unrestricted.

Take a sample at rate $t=p/2$ by labels. Within a group mark the sampled labels independently at rate $q=1/B(H)$. Keep the marked pieces and the sampled pieces meeting them as one family. [Note 289, (1)](289_localizing_the_cost_of_a_dominating_family.md#main) with $T=D(H)$ bounds its expected single-face cost by $O_i(t|H|)$ since the expected dominating size is $tq|H|$ and the expected crossing count is at most $t^2J(H)$. A crossing $s,u$ in the remaining sampled family has probability at most $t^2(1-tq)^{d_H(s)-1}$ by excluding the label of $u$ from the required absences. Each neighboring label contributes at most two candidates. Counting all such crossings and segments gives expected cost $O(tP(H))$. Combine at most $2g_e$ arrangements by [Har-Peled, Theorem 2.1](https://arxiv.org/pdf/2512.11445#page=4), paying $O(\mathcal A(g_e))$. Separated pieces on the same support can be perturbed while preserving the marked face. The original faces adjacent to $e$ are accessible from the common reference point after slitting. Adding $O(1+np)$ for ordinary ends, the frame and $e$, then using [planar halving](162_sampled_slice_zones_and_false_supports.md#planar) and [the spatial transfer](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer) proves the claim.

**Using later neighbors.** For an ordered partition $V_1,\ldots,V_g$ put $H_j=\bigcup_{\ell\ge j}V_\ell$. For $T_j\ge2$, $q_j\ge0$, $\sum q_j\le1$, one may replace $\sum_H P(H)$ by (2). Give each sampled label a color $j$ with probability $q_j$, leaving it uncolored with the remaining probability. A piece of color $j$ in $H_j$ is assigned as a dominator to group $j$. All other pieces stay in their original groups. This is a disjoint assignment. In layer $j$ the expected number of dominators is $tq_j|H_j|$. The family consisting of them and the assigned pieces they meet has expected crossing count at most $t^2(J(V_j)+2q_jJ(H_j))$, since every crossing outside $V_j$ in that family uses a color-$j$ label. Apply Note 289 with $T_j$. Remaining crossings are internal to $V_j$ but require the absence of color-$j$ sampled neighbors in $H_j$, giving the last term of (2). The same overlay and transfer finish the proof.

**Rule and obstruction.** Starting with $H_1=S_e$, put $D_j=D(H_j)$, $B_j=L_i(D_j)$. While $B_j$ exceeds a sufficiently large constant $b_i$, remove all pieces of normalized degree $p d_{H_j}(s)\ge B_j^4$. Make any nonempty remainder a final group. Each removal is nonempty since $D_j-2>B_j^4$ and $J(H_j)\le\sum_s d_{H_j}(s)$. If pieces remain, $D_{j+1}\le2+B_j^4$, hence $B_{j+1}\le B_j/2$. Take $q_j=B_j^{-2}$ and $T_j=D_j^2$ on the removal steps. The sum of the probabilities is at most one and $\sum_j(q_jL_i(T_j)+2/D_j)=O_i(1)$ by reverse geometric summation. For $x\ge B_j^4$, $x e^{-x/(2B_j^2)}=O(1)$. Use $q_j=0,T_j=2$ on the bounded-density remainder. Thus (2) is $O_i(|S_e|)$, proving (4).

The procedure may be run separately on each connected component $C$ of the crossing graph, with group count $g_{e,C}$. The sum in (4) then becomes $\sum_{e,C}|C|\mathcal A(g_{e,C})$. This follows by considering the reference face of each component alone. For any sparse counterexample sequence with $mp^3\le r^2$ and $\tau/r^2\to\infty$, this sum divided by $n^2$ must diverge for every fixed $i$ and every choice of general directions. A long sequence of removals alone gives no lower bound. $\square$
