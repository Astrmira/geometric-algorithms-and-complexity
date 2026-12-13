# 38jt　用整数重加权替代分数抽样，直接证明三阶词长界

[38jq](38jq_mixed_cover_sampling_and_linear_repairs.md) 和 [38jr](38jr_marked_alternations_and_one_sided_repairs.md) 只在构造低交量列族时使用 LP 对偶。本篇给出不求解 LP、也不使用概率分布的选择方法。后续从已选列中抽出二重覆盖型的步骤仍可用 38jq §§3–4。以下的方法也能处理带重数的输入点。

## 1　统一的修补承诺

令 \(I\) 为有限标签集，\(P\) 为允许取网点的集合。每个标签的计数迹 \(B_i\) 与完整迹 \(C_i\) 满足 \(B_i\subseteq C_i\subseteq P\)。有限副本集 \(X\) 通过任意 \(p:X\to P\) 表示一张带重数的表。令 \(n=|X|\)，\(U_i=p^{-1}(B_i)\)。预先固定整数 \(A\ge1,L\ge0,r\ge1\)。假定对任何副本集、任何子族 \(J\subseteq I\) 和任何满足
\[
       128\mid k,\qquad 0<k\le n\le rk,\qquad
                 k\le |U_i|<2k\quad(i\in J)
\]
的整数 \(k\)，能为每个 \(i\in J\) 预定大小至多 \(L\) 的修补集 \(G_i\subseteq P\)，命中 \(C_i\)。称 \(S\subseteq J\) 分离，如果其中每一对 \(i,j\) 都有 \(G_i\) 未命中 \(C_j\) 或 \(G_j\) 未命中 \(C_i\)。记 \(d_x=|\{i\in S:x\in U_i\}|\)。假定没有分离子族能同时满足
\[
     An\le |S|k\le 2An,\qquad \sum_x d_x^2\le160 A^2n.             \tag{1}
\]
这是 [GuardPlan.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GuardPlan.lean) 的 `Strategy` 和 `Plan`。只需要对称冲突一定被双向修补，不要求非冲突一定不命中。

**结论。** 对任何 \(k>0\)、\(n\le rk\)，只需 \(|U_i|\ge k\ (i\in I)\)，就存在 \(N\subseteq P\) 命中每个 \(C_i\)，满足
\[
                          k|N|\le8ALn.                            \tag{2}
\]
即使最后计算网的点集与副本中出现过的点不同，这个结论也成立。

## 2　确定性选列

先在上面的均匀层 \(J\) 内求分离子族。在满足 \(|S|k\le2An\) 及
\[
                      \sum_xd_x^2\le66A|S|k
\]
的分离子族中，取基数最大者，空集可行。由 (1)，\(|S|k<An\)。置 \(T=\bigcup_{i\in S}G_i\)。每个 \(T\) 未命中的 \(C_j,\ j\in J\)，都必须满足
\[
                       \sum_{x\in U_j}d_x\ge32Ak .                \tag{3}
\]
否则可将 \(j\) 加入。它尚未入选，所有已有的 \(G_i\) 均未命中它，因此仍分离。规模增加至多 \(k\le n\)，二阶矩增加
\[
            |U_j|+2\sum_{x\in U_j}d_x\le2k+64Ak\le66Ak.
\]
这与最大性矛盾。全程只用到有限集合，也可以每次直接添加违反 (3) 的未命中列。由此有
\[
                 k|T|\le2AL n,\qquad \sum_xd_x\le4An.
\]

## 3　整数重加权

先对 \(128\mid k\) 的版本，按严格满足 \(n<dk\) 的正整数 \(d\) 归纳。若 \(n<k\)，没有任何要求。否则归纳步从 \(n<(d+1)k\)、\(k\le n\) 出发，故 \(d\ge1\)，且 \(n<2dk\)。

* \(|U_i|\ge2k\) 的子族按门槛 \(2k\) 归纳，花费至多 \(4ALn/k\)。
* 余下子族应用 §2，花费至多 \(2ALn/k\)。
* 以每行 \(x\) 的已选列度 \(d_x\) 为新重数，取 \(X'=\{(x,j):0\le j<d_x\}\)，仍投影至 \(p(x)\)。由 (3)，所有尚未命中的列在新表上达到门槛 \(k'=32Ak\)。新表规模 \(n'\le4An\)，故 \(n'/k'\le n/(8k)\le r\)，且 \(n'<dk'\)。归纳花费至多 \(ALn/k\)。

相加得到 (2)。一般正整数 \(k\) 在最初将每行复制 \(128\) 份，同时将门槛乘 \(128\)，商不变。见 [GuardInduction.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GuardInduction.lean) 的 `Strategy.cover`。

这一版可在内外两层分别应用。外层给真实几何点赋整数重数，原始有限判定先严格化，副本可取为微扰后的实际点。内层 \(B_i\) 是局部后缀，原有的序保持原样，同一行的副本相邻。判断外层高交量时始终用进入内层前的整张表。


## 4　自己证明所需的词长界

本节按 [Pettie 的分组递推](https://arxiv.org/pdf/1204.1086#page=22) 的思路，只推三阶所需的不等式，常数取宽。用 \(n\) 表示实际出现的字母个数，\(m\) 为块数。每一块是原词的连续段，允许空块，块内同一字母至多出现一次。不同块相邻处可以重复。阶 \(s\) 表示无两个不同字母之间长度 \(s+2\) 的交替子序列。

一阶词长度至多 \(n+m\)。删去每个字母的最后一次后，每块至多剩一项，否则该块剩下的两个字母及前一个字母在之后块中的一次出现就产生三项交替。二阶词长度至多 \(2n+m\)。删去各字母的首末次后，若同一块中依次剩下 \(a,b\)，则以前有 \(b\)，以后有 \(a\)，产生四项交替。这两条论证都使用了块内无重复。

写 \(Q_i(j)=A_{i+1}(j)\)，按 [38jn §1](38jn_formal_proof_and_second_moment_for_full_2b.md) 的约定，\(Q_0(j)=2j,\ Q_{i+1}(0)=1,\ Q_{i+1}(j+1)=Q_i(Q_{i+1}(j))\)。以下 \(m-1\) 在 \(m=0\) 时以零计。若 \(m\le Q_i(j)\)，三阶词满足
\[
               |S|\le4(i+1)n+8(i+1)j(m-1).                       \tag{4}
\]
对 \(i\) 外归纳、\(j\) 内归纳。\(m\le2\) 直接按每块至多 \(n\) 项估计，已覆盖 \(j\le1\)。设 \(m>2,\ j\ge2\)，按每 \(\ell=Q_i(j-1)\) 块一组顺序分为 \(q=\lceil m/\ell\rceil\) 组，末组可短。按字母只出现于一组还是至少两组，分为 \(n_l\) 个局部字母和 \(n_g\) 个全局字母。

1. 局部字母在各组使用 \((i,j-1)\) 的归纳界，局部字母集不交，长度总和至多
   \(4(i+1)n_l+8(i+1)(j-1)(m-1)\)。
2. 全局字母在各自首组中的出现组成二阶词。若有 \(abab\)，则这四次全在同一组，以后的组还有 \(a\)。末组情形逆读。由二阶界，两者共至多 \(4n_g+2m\) 项。
3. 余下中间组的项，用「组号、字母」作新字母，组成一阶词。任何三项交替都会在同组内产生 \(aba\)，而 \(b\) 在前后组各有一次。因此中间项总数至多 \(P+m\)，其中 \(P\) 为不同中间组号与字母组成的二元组数。
4. 从每个这样的二元组取一项，恢复原字母，以组为新块。所得词作为原词子序列仍是三阶词，每块内无重复。当 \(i=0\) 时，\(m\le2j\le2\ell\)，故 \(P=0\)。当 \(i>0\) 时，\(q\le m\le Q_{i-1}(\ell)\)，应用 \((i-1,\ell)\) 的归纳界，
   \[
               P\le4i n_g + 8i\ell(q-1)\le4i n_g+8i(m-1).
   \]

合计后由 \(3m\le8(m-1)\) 得 (4)。见 [DSWord](../lean/analysis/EpsNetsAnalysis/TwoB/DSWord.lean)、[DSParts](../lean/analysis/EpsNetsAnalysis/TwoB/DSParts.lean)、[DSGroups](../lean/analysis/EpsNetsAnalysis/TwoB/DSGroups.lean)。

### 不先压缩相邻重复的换名计数

考虑一个允许相邻重复的三阶词。给出若干区间，每段的左右端字母不同，开区间两两不交。只对其**右端点**组成的子序列分块。原词中标出每个字母的第一次和最后一次，共至多 \(2n\) 处。每个右端点的块号取不晚于它的标记总数，故至多 \(2n+1\) 块。

若同块有两个右端点 \(u<v\) 同为 \(a\)，以 \(v\) 为右端点的区间的左端点落在 \((u,v)\)，设其字母为 \(b\ne a\)。从 \(u\) 之后直至 \(v\) 都无标记，故 \(b\) 在 \(u\) 前、\(v\) 后各出现一次，产生 \(babab\)。所以右端点序列满足块内无重复。取 \(j=3,\ Q_i(3)\ge2n+1\)，(4) 给出换名数至多 \(52(i+1)n\)。若原词为二阶，用同样分块和二阶界即可得到 \(4n+1\)。证明见 [DSSwitch](../lean/analysis/EpsNetsAnalysis/TwoB/DSSwitch.lean)。

[38jq 引理 4](38jq_mixed_cover_sampling_and_linear_repairs.md) 的二次半抽样提供这样的区间。若组有 \(u\) 个标签，换名数上界是 \(Ku+1\)，则不同二元型至多 \(16(Ku+1)+1\)。这只用到胜者在其行有标记、其他保留的标签在该行均不属于完整迹。同序键的副本若完整成员关系相同，就不可能代表两个不同二元型。见 [DSMarked](../lean/analysis/EpsNetsAnalysis/TwoB/DSMarked.lean) 与 [MarkedCap](../lean/analysis/EpsNetsAnalysis/TwoB/MarkedCap.lean)。

## 5　把换名界接到修补承诺

在 §1 的任一计数层，假定各列分组，每组有一个序，标记 \(M_i\subseteq U_i\)，且 \(|M_i|\ge k/16\)。设一个分离子族 \(S\) 满足 (1)，\(m=|S|\)。记 \(p_x\) 为 \(x\) 处出现过的不同组数，假定
\[
              32\sum_x p_x\le An.                                 \tag{5}
\]
设 \(H=16384\)。记 \(W\) 为 \(d_x\le HA\) 且同一组内有至少两个标记的行。若 \(x\notin W\)，则该行的标记数至多为 \(p_x+d_x^2/(HA)\)。若 \(x\in W\)，再加 \(HA\) 即可。由 (1)、(5) 得
\[
       An/16\le mk/16\le An/32+160An/H+HA|W|,\qquad n\le64H|W|.
\]
和 [38jq 引理 3](38jq_mixed_cover_sampling_and_linear_repairs.md) 一样，存在固定的半抽样使至少 \(2^{-HA}|W|\) 行保留了预定的同组双标记，且在所有组中恰好只有这两列覆盖它。假定组内每对不同列有 \(D|M_i\cap M_j|<k\)。以 \(N\) 表示不同二元型数，结合 §4，
\[
       Dn\le64H\,2^{HA}Nk
           \le64H\,2^{HA}(16K+17)mk
           \le64H\,2^{HA}(16K+17)\,2An .
\]
因此预定
\[
       D=(64H\,2^{HA}\cdot34A+1)(K+1)                              \tag{6}
\]
即得矛盾。这里 \(K\) 可随 \(r\) 变化，(6) 仅线性依赖 \(K\)。形式证明见 [MarkedRows](../lean/analysis/EpsNetsAnalysis/TwoB/MarkedRows.lean) 和 [MarkedCap](../lean/analysis/EpsNetsAnalysis/TwoB/MarkedCap.lean)。

**内层。** 在 [38jr §§3–4](38jr_marked_alternations_and_one_sided_repairs.md) 的后缀迹上，取一个组，\(A=32\)，标记为计数迹自身，故 (5) 成立。对固定比例的外层近邻预付修补点，另对内层计数迹的交量门槛 \(k/D\) 用 [VC 强网](../lean/analysis/EpsNetsAnalysis/SampleUpper.lean) 修补，取 \(K=4\)。分离后有二阶禁形和所需交量界。由 (2) 给出线性费用。见 [GuardVC](../lean/analysis/EpsNetsAnalysis/TwoB/GuardVC.lean) 和 [GuardLocal](../lean/analysis/EpsNetsAnalysis/TwoB/GuardLocal.lean)。

**外层。** 给定常数 \(\Gamma\ge128\)，先以完整交量 \(k/\Gamma\) 为门槛预付修补点，留下的每一对交量严格小于 \(k/128\)。再按 38jr §§1–4 两侧分别做一次上述内层修补，以 \(1/D\) 为组内截尾后标记的相对交量门槛。网格可以每次取最早使前缀计数乘 \(D\) 达到 \(k\) 的点，然后递归处理余下后缀，因而在参考列上只用至多 \(2D\) 个点。加上首末行以及两侧修补，总代价 \(O_\Gamma(D)\)。见 [OrderGrid](../lean/analysis/EpsNetsAnalysis/TwoB/OrderGrid.lean)、[OrderStrip](../lean/analysis/EpsNetsAnalysis/TwoB/OrderStrip.lean)、[OrderSuffix](../lean/analysis/EpsNetsAnalysis/TwoB/OrderSuffix.lean) 和 [OrderRepair](../lean/analysis/EpsNetsAnalysis/TwoB/OrderRepair.lean)。

只要有 (5)，五项禁形允许取 \(K=52(i+1)\)，其中 \(Q_i(3)\ge4Ar+1\)，这是因为 \(m\le2An/k\le2Ar\)。若 \(r=\lceil1/\varepsilon\rceil\)，可取 \(i=\alpha(1/\varepsilon)+4A+1\)。确实 \(Q_{a+1}(3)=Q_a(4)\ge2Q_a(3)\) 对 \(a\ge1\) 成立。以 \(k=\lceil\varepsilon n\rceil\) 代入 (2)，得到 \(O_{A,\Gamma}(\alpha(1/\varepsilon)/\varepsilon)\)。见 [LayerPlan](../lean/analysis/EpsNetsAnalysis/TwoB/LayerPlan.lean) 和 [LayerBound](../lean/analysis/EpsNetsAnalysis/TwoB/LayerBound.lean)。这些模块只假定相应的分组性质与 (5)，真实椭圆还需要单独证明这些假设。
