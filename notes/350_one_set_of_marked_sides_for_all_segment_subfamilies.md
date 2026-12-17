# 350　只看一次全排列，给所有删段结果共同选出边侧

2026-12-17 · [English proof](#english) · [三阶间隔](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local) · [有向边与限制](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order) · [删段损失](349_sharp_loss_of_single_face_complexity_under_thinning.md#main)

<a id="main"></a>

## 1　保留的是原几何位置

取 $n$ 条一般位置直线段 $S$ 与一个固定参考点，沿用 [345](345_counting_old_sides_after_new_segments_are_added.md#main) 的有向边计数。删到 $H\subseteq S$ 后，一条来源段仍在 $H$ 的旧有向边侧，在同一方向上被唯一一条 $H$ 的有向边侧包含。它也属于 $H$ 的参考面，因为原来能够接近它的路径全都还在。称后者为它的像。多个旧边侧可能有相同的像。

**定理 1。** 对每个正整数 $b$，在 $S$ 的参考面上有一批边侧 $M_b$，满足
$$
                   |M_b|\ge c(S)-C n\mathcal A(b),               \tag{1}
$$
且**同时**对任意 $H\subseteq S$、任意一批来源都在 $H$ 的 $Q\subseteq M_b$，若 $Q$ 用到 $a$ 条不同来源段，则像的数目满足
$$
                  |\mathrm{Im}_H Q|
                      \ge |Q|-5a-\frac{8n}{b}.                  \tag{2}
$$
可令 $M_b$ 随 $b$ 增大只缩不增。这个选择不使用任何子族的排列。

特别地，可以在全排列选出一组非负整数 $z_s$，满足
$$
 \boxed{\displaystyle
 \sum_{s\in S}z_s\ge c(S)-C' n\mathcal A(b),\qquad
 \sum_{s\in H}z_s\le c(H)+8n/b\quad(H\subseteq S).}              \tag{3}
$$
各 $z_s$ 至多为原面上来自 $s$ 的有向边侧数。这里对每个子族只有一份加法余量，与 $H$ 含多少条段无关。

<a id="long"></a>

## 2　只标出跨越许多端位的再出现

按 [348 §3](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order) 写全排列各圈的三阶字 $Z_\zeta$，方向分开，切点固定。总字母数至多 $4n$。每个标号的第一次和最后一次为端位。把同一字母相邻两次出现之间**严格含有至少 $b$ 个端位**的间隔称为长间隔。只保留每个长间隔的右端位置对应的原有向边侧。

略去每个字母的首次出现只损失 $4n$。其余未标位置的间隔长度按端位数计小于 $b$。对每圈取这些短间隔作 [347 式 (1)](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main) 的所选族，用参数 $2b$。若该圈有 $a'$ 个字母、$s$ 个短间隔，它们的总端位负载小于 $bs$（无短间隔时直接略去）。故
$$
                      s\le C a'\mathcal A(2b)+s/2.
$$
求和即得 (1)。

<a id="image"></a>

## 3　任意再选一批仍可比较

令 $A$ 为 $Q$ 的来源段集合，$|A|=a$。只读各圈来自 $A$ 的标号。若一个所选长间隔内没有任何 $A$ 标号，就把它的右端从 $Q$ 暂时划去。每圈中这些开间隔两两不交。事实上两头都是 $A$ 标号，所以开部不含别的这样间隔的端点。它们合计至多 $8n/b$ 个。余下每个所选位置都是其标号在限制序列中一次新连续段的首位，因为同一标号的上次出现也保留，且中间有别的在场标号。因而它们分别属于不同的连续段。

检查相同像造成的重复。对每圈将所读位置按所属的 $H$ 连通分支再分开。在任何一个分支内，仅按方向、尚未拆标号时，属于同一旧像的部分循环相邻，见 [348 式 (5) 的证明](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order)。这里按方向区分同一桥边的两次走过。线性切开每个参与的分支至多增加一段。各分支合读时，若有 $u$ 个实际参与分支，分支名至多有 $2u-1$ 个连续段，重新切开至多再增加 $2u$ 段。最后在每个有向标号上至多再切一次。

因此所有读到的位置可以按像划分成连续且同标号的小段。比每个像一段多出的段数，跨圈至多为 $a+2a+2a=5a$。只数含有所选位置的那些像，额外段数只会减小。每个连续同标号小段中最多一处未划去的所选位置。这给出 (2)。这里无需假定旧边侧的两个端点仍是新排列的顶点。$\square$

<a id="charge"></a>

## 4　同时支配全部子族的数值

令 $m_s$ 是 $M_b$ 在段 $s$ 上的数目。取
$$
                            z_s=(m_s-5)_+ .
$$
对每份 $H$，用 $Q$ 取其 $m_s>5$ 的全部段上的标记，代入 (2) 得 (3)。按任意总权为 $W$ 的分数覆盖对 (3) 加权，取 $b=\lceil W\rceil$，也直接得到 [348 式 (2)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main)。此处同一份 $z$ 可供该总权以下所有覆盖共用。

**抽样形式。** 允许每个标签给固定常数条互不相交的段，按标签以概率 $t>0$ 入样。写
$$
             f_t(H)=t^{-1}\mathbb E\,c(H_t),\qquad N=|S|.
$$
对每份样本只在入样段上作上述选择，未入样段取零。给每条原段赋值 $y_s=t^{-1}\mathbb E z_s$。用同一个样本同时截到各 $H$，得
$$
 \sum_{s\in S} y_s\ge f_t(S)-C' N\mathcal A(b),\qquad
 \sum_{s\in H} y_s\le f_t(H)+8N/b\quad(H\subseteq S).             \tag{4}
$$
期望中的余量用的是入样**段**数，均值恰为 $tN$。这个推论无须估计任何两个标签共同保留的概率。

<a id="english"></a>

## English proof

For a reference face on $n$ segments $S$, a directed side whose supporting segment survives in $H\subseteq S$ has a unique image, the containing directed side of the reference face of $H$. For each integer $b\ge1$, we can mark at least $c(S)-O(n\mathcal A(b))$ sides in the original arrangement. Simultaneously for every $H$ and every subset $Q$ of the marks supported by $a$ distinct segments in $H$, at least $|Q|-5a-8n/b$ distinct images occur. The marks can be nested decreasingly in $b$.

Use the order-three words from [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order), with at most $4n$ letters in total. Mark a position if the gap since the preceding occurrence of that letter strictly contains at least $b$ global first or last positions in this word. First occurrences cost at most $4n$. For $s$ shorter gaps in a word on $a'$ letters, the total load is at most $bs$. Apply [347, equation (1)](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main) with parameter $2b$ to those gaps. This gives $s\le C a'\mathcal A(2b)+s/2$, proving the size estimate.

Read only the symbols supported on the set $A$ of the $a$ segments used by $Q$. Discard a selected position when its preceding gap contains no letter supported on $A$. Such open gaps are disjoint per walk since their endpoints survive. This costs at most $8n/b$ across all walks. Every remaining selected position starts a new run of its letter in the restricted word.

Group the read positions by their connected components in $H$ before interleaving them. As in [348, equation (5)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order), within one component and before symbol splitting, occurrences of one image occur together cyclically. Linearization costs at most one extra piece per participating component. If $u$ components participate on a walk, interleaving them creates at most $2u$ further cuts since their names have at most $2u-1$ runs. Splitting symbols adds at most one cut for each directed label. Across all walks this costs at most $a+2a+2a$. Each resulting constant-symbol, constant-image piece contains at most one remaining selected position. Restricting to images actually hit by these positions cannot enlarge the excess over one piece per image. This proves the simultaneous image bound.

Let $m_s$ count marks supported on $s$ and put $z_s=(m_s-5)_+$. Applying the bound only to marks on segments of $H$ with positive $z_s$ gives
$$
           z(S)\ge c(S)-O(n\mathcal A(b)),\qquad
           z(H)\le c(H)+8n/b\quad(H\subseteq S).
$$
The same vector works for all subfamilies. Summation against any fractional cover of weight at most $b$ recovers the additive fractional bound. If segments are sampled with common marginal $t$, set the scores outside the sample to zero and take expectations divided by $t$. The identical inequalities hold for the resulting vector and $f_t(H)=t^{-1}\mathbb E c(H_t)$, using the joint sample restricted to each subfamily. No pair independence is needed.
