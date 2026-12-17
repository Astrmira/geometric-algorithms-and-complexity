# 327　任挑多层抽样率的最坏单面费用，及始终有二次分割的昂贵切片

2026-12-17 · [English proof](#english) · [任意删段](326_balanced_groups_and_unavoidable_envelope_switches.md#lower) · [原多尺度估计](184_harmonic_single_faces_and_all_visible_edges.md#harmonic) · [真实横截段](322_rays_and_slice_channels_with_an_actual_transversal.md#space)

<a id="main"></a>

## 1　尺度数也是一个独立参数

沿用 [326 式 (1)](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 的 $h(n,g)$。对整数 $1\le\ell\le1+\lfloor\log_2 R\rfloor$，令
$$
              H(R,\ell)=h(R,2^{\ell-1}).                           \tag{1}
$$
给 $n$ 条一般位置平面线段，按概率 $t$ 各自独立入样。样本最复杂的单面复杂度记为 $C_t$，真下包络换线数记为 $X_t$，空表两者均为零。记 $\mathcal L_\ell$ 为任意 $\ell$ 个 $[1/n,1]$ 内从小到大至少倍增的入样率。

**定理 1。** 对下列两种取值，分别在全部输入和合法的 $\mathcal L_\ell$ 上取上确界，均有紧阶 $\Theta(H(n,\ell))$。
$$
   1+\frac1\ell\sum_{t\in\mathcal L_\ell}\frac{\mathbb E C_t}{nt},
     \qquad
   1+\min_{t\in\mathcal L_\ell}\frac{\mathbb E C_t}{nt}.             \tag{2}
$$
将 $C_t$ 改为 $X_t$ 也成立。下界只用 $t=1,1/2,\ldots,2^{1-\ell}$，且同一份输入在这段连续范围内逐个 $t$ 都有该下界。不同 $t$ 的样本之间无需独立。上界允许事先看完全部期望数后挑最贵的 $\ell$ 个二进尺度。

**含义。** 只要求单面代价有固定的线性系数时，不能把所有超额限制在常数多个尺度，甚至不能一般地限制到关于 $\alpha(n)$ 的任一固定次幂。这个下界针对单面和切片计费。§4 的同一三维例子在全部尺度都有 $O(r^2)$ 的真实分割。

<a id="sum"></a>

## 2　跟踪支配段费用，直至层数也可以变化

证明稍强的上界。至多 $n$ 个标签，每个给常数条互不相交的段，按标签独立入样。每个标签的段数上限固定为 $c$。设 $t\le p\le1$，$R=\lceil np\rceil$。若 $R\le A_i(j)$，写 $B=4^i j$，则
$$
  \sum_{t\in\mathcal L_\ell}\frac{\mathbb E C_t}{nt}
                              \le C_c(i\ell+B).                   \tag{3}
$$
只在此式中，允许 $\mathcal L_\ell$ 的最小值低于 $1/n$，仍须至少倍增且最大值不超过 $p$。

**证明。** 设 $Y$ 为取到的标签数。$Y>4R$ 的项直接按整个排列 $O_c(Y^2)$ 付，期望 $O_c(nt)$。事实上写 $\mu=nt\le R$，用二项分布的阶乘矩，
$$
    \mathbb E[Y^2\,2^Y]\le(2\mu+4\mu^2)e^\mu,
$$
再乘 $2^{-4R}$。同样可用支配二项分布处理标签不足 $n$ 个的情形。

在样本中再按标签以概率 $1/B$ 标记，所有被标记的段构成 $D$。令 $W$ 为未入 $D$ 且不碰 $D$ 的样本段。对 $Y\le4R$，用 [326 式 (7)](326_balanced_groups_and_unavoidable_envelope_switches.md#blocks) 估计其余段，再按 [183 §6](183_dominating_segments_and_single_face_complexity.md#proof) 叠加 $W$ 的完整排列，得
$$
                C_t\le C_c(iY+B|D|+I(W)),
$$
其中 $I(W)$ 为相交对数。段数最多 $4cR$ 而非 $R$ 时，把 326 中有向序列按每 $R$ 块分开即可，份数仍只依赖 $c$。$D$ 的期望大小至多 $cnt/B$。

令 $d_s$ 为与原段 $s$ 相交的其他标签数。对 $s$ 和一条相交段同时出现在 $W$ 中的事件，两个标签都必须被选中，另有至少 $d_s-1$ 个相邻标签不能入选且带标记。故该事件概率至多 $e t^2\exp(-t d_s/B)$。每条 $s$ 至多 $c d_s$ 个对手。得到
$$
        \frac{\mathbb E C_t}{nt}
             \le C_c\left(i+\frac1n\sum_s t d_s e^{-t d_s/B}\right).
$$
对每条 $s$ 在互不重叠的区间 $(t/2,t)$ 积分，$\sum_t t d_s e^{-t d_s/B}\le2B$。这给 (3)。$\square$

**选层。** 令 $h=H(R,\ell)$。先假设 $\ell\ge 2^{8(h+2)}$，取
$$
                 i=h+2,\qquad j=\lceil\log_2(\ell+1)\rceil+3 .
$$
此时 $A_{h+2}(j)\ge A_{h+1}(2^{j-1})\ge A_h(2^{\ell-1}+2)\ge R$，且 $4^i j=O(\ell)$。代入 (3) 即得平均上界 $O_c(h)$。

当 $\ell<2^{8(h+2)}$ 时，$\alpha(R)=O(h)$。例如取 $l=8(h+2)+4$，由 $A_l(4)\ge 2^{2^l}$ 对 $l\ge4$ 成立，以及 $A_{l+2}(3)=A_l(A_l(4))$，有 $R\le A_{l+2}(3)$。单面经典界 $O(N\alpha(N))$ 用于 $Y\le4R$，其余仍用上面的二阶尾部，得每层 $O_c(h)$。这里用到 $\alpha(4cR)=O_c(\alpha(R))$，由 $A_{k+1}(3)=A_k(4)\ge2A_k(3)$ 在 $k\ge2$ 时成立。至此证明
$$
     \boxed{\displaystyle
       \frac1\ell\sum_{t\in\mathcal L_\ell}\frac{\mathbb E C_t}{nt}
                         =O_c(H(R,\ell)).}                         \tag{4}
$$
只有在 (1) 的范围内才用 (4)。若 $np$ 为半整数等小量，可直接在 (3) 和本段用任一整数上界 $R\ge\max(np,2^{\ell-1})$。

<a id="lower"></a>

## 3　每个入样率都贵，并非只有少数尖峰

取 $g=2^{\ell-1}$，$h=H(n,\ell)$。若 $h\ge15$，用 [326 式 (5)](326_balanced_groups_and_unavoidable_envelope_switches.md#lower) 的一份固定输入。只要每条段的入样边缘概率为 $t$，甚至不需要独立性，就有
$$
       \frac{\mathbb E X_t}{nt}\ge h-6-\frac1{2gt}\ge h-13/2
                                  \qquad(1/g\le t\le1).            \tag{5}
$$
每个真换线接触无界面，所以上界 (4) 和 (5) 给出 (2) 的两种紧阶。$h<15$ 时加上的一足够。等概率固定大小的子样本也有 (5) 的下界。

给任意固定系数 $C$ 和固定次数 $k$，可取 $j$ 趋于无穷，$g$ 为不超过 $A_j(3)$ 的最大二次幂，$n=A_{j+2}(3)$。此时 $h(n,g)$ 趋于无穷。事实上，对固定 $i<j$，
$$
              A_i(g+2)\le A_j(A_j(4)-1)< A_{j+2}(3)
$$
对充分大 $j$ 成立。故 (5) 可超过 $C$，而 $\ell=1+\log_2g$ 超过 $\alpha(n)^k$ 的任意固定倍数。这里 $\alpha(n)\le j+2$ 且 $\log_2 A_j(3)\ge 2^{j-1}$ 对充分大 $j$ 成立。于是 (2) 的平均上界也不能被解读成只剩少量可忽略的尺度。

<a id="space"></a>

## 4　三维的切片计费与实际切割

给 $N$ 张三角形，取一般方向。对每条原边 $e$，用其他标签以 $p=r/N$ 入样，按 [267](267_inserting_crossings_in_convex_slice_channels.md#setup) 数切片中与 $e$ 相遇的通道的换线 $X_e$。只数从 $e$ 沿同一列直接可达的换线，记 $D_e$。定义
$$
    P_X(r)=1+\frac{p}{r^2}\sum_e\mathbb E X_e,\qquad
    P_D(r)=1+\frac{p}{r^2}\sum_e\mathbb E D_e .
$$

**推论 2。** 任取 $\ell$ 个至少倍增的 $1\le r\le R\le N$，$R$ 为整数，则
$$
       \frac1\ell\sum_r P_D(r)\le \frac1\ell\sum_r P_X(r)
                                   = O(H(R,\ell)).                \tag{6}
$$
上界用 [184 §3](184_harmonic_single_faces_and_all_visible_edges.md#slit) 的开缝。每条横穿参考边的段在穿越点附近开极小缝。同一标签至多变成两段。来自相遇通道的换线仍在开缝后包含参考边的面的闭包内，因为可沿通道内部走到参考边，交点处仍保留原来的两个局部段。每交点重数有常数界。用 (4) 逐边估计并按 $3N$ 条边相加即得 (6)。

当 $N=2n$ 时，取 [322 §3](322_rays_and_slice_channels_with_an_actual_transversal.md#space) 的空间构造，平面模板用 §3 的 $n$ 条段。使用 $n$ 条参考边和 $n$ 张板片。$m=0$。对 $1/g\le p\le1$，每条参考边中的已采板片模板保留 (5) 的全部直接换线。因此
$$
            P_X(Np)\ge P_D(Np)\ge 1+\tfrac14(h(n,g)-13/2)
$$
在 $h(n,g)\ge15$ 时成立。先在 322 指定的 $z$ 方向上看各条参考边。全表只有有限个子族。对每个子族，换线横穿、位置避开各端点、从参考边看到换线的严格比较均为开条件，横轴以下的延长不妨碍正高开段。可以保留所有板片平行于 $y$ 的条件，独立微扰它们的支撑和各自面内顶点。参考片另作任意充分小的一般扰动，使它们仍两两不交且各自横截 $y$ 方向。切片方向取充分接近 $z$ 的一般方向。此时板片支撑在任一不平行于 $y$ 的切片上给出一般直线，各端点和其余参考片可独立扰动。故可避开额外重合并保留上述有限个严格条件。由 $h(2n,g)\le h(n,g)+2$，这给 (6) 在 $R=N$ 时的匹配例。

在同一输入上，沿板片的公共方向用 [320](320_truncated_vertical_triangles_and_tilted_windows.md#main)，有 $\tau(S,r)=O(r^2)$ 对**每个** $r$ 成立。另一方面，对任意三维输入，代入 [268 的切割界](268_cuttings_from_the_channels_met_by_input_edges.md#result)，得
$$
  \frac1\ell\sum_r
    \frac{\tau(S,r)}{r^2+m(r/N)^3}=O(H(R,\ell)).
$$
一般切割只有这条上界。匹配下界只属于切片计费。

<a id="english"></a>

## English proof

**Theorem.** Write $H(R,\ell)=h(R,2^{\ell-1})$ using Note 326, with $2^{\ell-1}\le R$. Independently sample $n$ planar segments at rate $t$, and let $C_t$ denote maximum single-face complexity and $X_t$ the proper lower-envelope switch count. The supremum of each expression in (2), over the inputs and over $\ell$ rates in $[1/n,1]$ separated by successive factors at least two, is $\Theta(H(n,\ell))$. The same holds replacing $C_t$ by $X_t$. One input gives the lower bound throughout $[2^{1-\ell},1]$. There is no independence requirement between different rates.

**Upper bound.** Allow up to $n$ labels giving at most $c$ disjoint segments each, sampled together by label. Let $p$ bound all rates and let $R$ be an integer at least $np$. For $R\le A_i(j)$ put $B=4^i j$. We prove (3), even for rates below $1/n$. The number $Y$ of sampled labels is dominated by a binomial of mean $\mu=nt$. For $Y>4R$ pay the whole arrangement cost $O_c(Y^2)$. Since $\mathbb E[Y^2 2^Y]\le(2\mu+4\mu^2)e^\mu$, this costs $O_c(nt)$ in expectation.

Mark each sampled label independently with probability $1/B$. Let $D$ be the marked segments and $W$ the unmarked sampled segments missing all of $D$. When $Y\le4R$ apply (7) of Note 326 to the complement of $W$ and use the two-family overlay bound of Note 183 with the whole arrangement of $W$. This gives $C_t\le C_c(iY+B|D|+I(W))$, with $I(W)$ counting intersections. Up to $4cR$ segments cause no difficulty since the directed words in that proof can be split into constantly many subwords of at most $R$ blocks each. The expected marked count is at most $cnt/B$.

For a segment $s$ let $d_s$ count other labels meeting it. An intersecting pair involving $s$ lies in $W$ with probability at most $e t^2\exp(-t d_s/B)$ since both labels must be sampled and at least $d_s-1$ others must avoid being simultaneously sampled and marked. There are at most $c d_s$ possible partners. Dividing by $nt$ yields the bound in §2. For each $s$ integrating over the disjoint intervals $(t/2,t)$ gives $\sum_t t d_s e^{-t d_s/B}\le2B$. This proves (3).

Let $h=H(R,\ell)$. When $\ell\ge2^{8(h+2)}$ take $i=h+2$ and $j=\lceil\log_2(\ell+1)\rceil+3$. Then $A_i(j)\ge A_{h+1}(2^{j-1})\ge A_h(2^{\ell-1}+2)\ge R$ and $4^i j=O(\ell)$. This proves (4). Otherwise $\alpha(R)=O(h)$. In fact for $l=8(h+2)+4$ we have $A_l(4)\ge2^{2^l}$ and $R\le A_l(A_l(4))=A_{l+2}(3)$. Use the classical single-face bound for $Y\le4R$, with $\alpha(4cR)=O_c(\alpha(R))$, and the same tail bound as before. This completes (4).

**Lower bound.** Set $g=2^{\ell-1}$ and $h=H(n,\ell)$. For $h\ge15$ the single input in Note 326, (5) gives by expectation exactly (5) above. This needs only equal marginal inclusion probabilities, so it also holds for uniform samples of fixed cardinality. Every proper switch touches the unbounded face. The additive one covers bounded $h$.

For any fixed coefficient and any fixed power of $\alpha(n)$, more than that many scales may exceed the coefficient. Take $g$ the largest power of two at most $A_j(3)$ and $n=A_{j+2}(3)$. For each fixed $i<j$ and sufficiently large $j$, $A_i(g+2)\le A_j(A_j(4)-1)<n$. Thus $h(n,g)$ tends to infinity. Also $\alpha(n)\le j+2$ and $\ell=1+\log_2g$ grows at least exponentially in $j$.

**Spatial consequence.** With $N$ triangles, $p=r/N$, let $X_e$ count switches of the channels met by an original edge $e$ in its slice, using Note 267 and sampling the other labels. Let $D_e$ count only directly reachable switches along the same column. Define $P_X,P_D$ as in §4. For any $\ell$ values of $r$ in $[1,R]$ separated by factors at least two, (6) follows by slitting segments across the reference edge as in Note 184 §3. A counted crossing is still incident to the face containing that edge, by walking within the channel to the edge. Each label gives at most two pieces, so apply (4) to each edge and sum.

For $N=2n$ take the $n$ reference triangles and $n$ plates of Note 322 §3 with the planar input of (5). There are no triple intersections. Every reference edge retains all direct switches of the sampled plate template. Thus $P_X(Np)\ge P_D(Np)\ge1+(h(n,g)-13/2)/4$ for $h(n,g)\ge15$ and $1/g\le p\le1$. The transverse crossings, avoidance of endpoints and strict visibility comparisons in all the finitely many subfamilies persist under sufficiently small perturbations. Keep plate supports parallel to the $y$ direction while perturbing them independently and perturb their vertices within the supports. The reference triangles may be tilted independently while staying disjoint and transverse to $y$. Take a generic slicing direction sufficiently close to $z$. On slices transverse to $y$ the plate supports induce general lines and extra endpoint coincidences can be avoided. Since $h(2n,g)\le h(n,g)+2$, this matches (6) at $R=N$.

For the very same input Note 320 along the $y$ direction gives actual cuttings of size $O(r^2)$ at every scale. For arbitrary input, Note 268 and (6) give the final average upper bound in §4. Only the slice charges have a matching lower bound here. $\square$
