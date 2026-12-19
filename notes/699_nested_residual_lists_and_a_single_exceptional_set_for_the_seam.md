# 699　一次删掉整墙共有的例外，对所有剩余名单同时转移

2026-12-19 · [English proof](#english) · [保留整列](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [实测超额](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#proof) · [列端余项](679_one_exponential_remainder_for_all_distances_from_a_selected_fold.md#all) · [墙单位](698_testing_an_entire_seam_one_row_at_a_time.md#unit)

<a id="main"></a>

## 1　名单可以成链

在 674 的无查找情形，允许每份小表记录确定一条有限包含链 $\mathcal H$，每项为可选标签的集合。要求读回的是整条链。记
$$
       Z(\mathcal H)=\max_{H\in\mathcal H}
                             (p|H|-8|H\cap G|)_+ .
$$
则 674 式 (1) 对此 $Z$ 仍成立，常数与链长无关。

给定小表，取 $t\ge1$。将 $p|H|\ge t$ 分档，每档为 $[u,3u/2)$，$u=(3/2)^s t$，$s=0,1,\ldots$。若本档有一项超额至少 $t$，则本档最小集合中的标记数小于 $3u/16$。其条件分布随机支配均值至少为 $u/4$ 的二项变量。二项下尾给 $e^{-u/128}$，各非空档相加为 $O(e^{-c_0t})$。乘小表质量，用确切读法条件重数和统一正成功率，再积分即可。递减链反向排列。

<a id="sets"></a>

## 2　列端附近的全墙名单

在 698 每一可能使用的原列 $D$ 的一条红侧上，令 $W$ 为从整列底弦到真高度的闭侧层，取满整侧。允许 653 的初次有界截短。对 $a_i\le v\le b_i$ 的整数折线位置，$W(v)$ 是该处的竖直纤维，$\widehat v$ 是 633 的普通真交整段。记 $\delta(v)=\min(v-a_i,b_i-v)$。给整数 $0\le k\le h_i$，以 $L_D(k)$ 记以下非真面标签的并集。

* 碰到 $V_D$，或有原边碰到 $W$。
* 在某个 $\delta(v)\le k$ 的位置碰到 $W(v)$ 或 $\widehat v$。

全用实际接触。$L_D(k)$ 依赖所选侧，下面按两侧分别计。令
$$
       R_D=1+C_D+Z(\{L_D(k)\}_{k=0}^{h_i}),\quad
       k_D=\min(h_i,\lceil R_D\rceil),\quad E_D=L_D(k_D)
$$
其中 $C_D$ 用 698 的记法，已含 679 的两个余项。以 $\omega$ 计非真面权 $p+{\bf1}_{i\in G}$，$N=r^2+mp^3$。

**引理 1。** 有
$$
           \mathbb E\sum_D e^{c R_D}=O(N),\qquad
                      \omega(E_D)\le C R_D^2.                    \tag{1}
$$

**证明。** 以 633 的小表候选列各给质量一。读回整列已知每个真折线和红侧，固定真面即可读出所有 $\widehat v$，也就知道整条链。确切重数有界。第 1 节、630 及 692 式 (2) 给第一式。

纯标记原边避开 $W$。给 $v$ 配最近列端 $q$。遇到 $W(v)$ 却未遇 $V_D$ 的纯标记在两头严格偏高，由 698 的走墙论证。在 $v$ 等高时用 $\widehat v$。严格偏低时有从 $v$ 至 $q$ 的短弦实际横穿。由 671 的完整截面论证，或碰到 $\widehat q,\widehat v$，或属于 $J_Q(v)$。故每个 $v$ 的两份名单，扣掉 $V_D$ 后，纯标记数至多 $C(\delta(v)+R_D)$，这里用 679 式 (1)。两端本身直接用端线价。于是
$$
    |G\cap L_D(k)|\le C(k+1)(k+R_D).
$$
由超额定义，$\omega(L_D(k))\le R_D+9|G\cap L_D(k)|$，代入 $k_D$ 得第二式。$\square$

<a id="residual"></a>

## 3　剩余部分不再含列端价格

对 698 所选组界 $j\in J$ 的公共行 $y$，记
$$
  H_{j,y}(k)=\{\lambda\notin R:T_\lambda\cap W_{j,y}\ne\varnothing\}
                                  \setminus L_D(k),\qquad
  Z_{j,y}=Z(\{H_{j,y}(k)\}_{k=0}^{h_i}).
$$
这里 $R$ 表示真面集合。698 的单位记录给出整列，故也读出这条递减链。由第 1 节和 698 引理 1 的质量分配，
$$
               \mathbb E\sum_{j\in J}\sum_y e^{c Z_{j,y}}=O(N). \tag{2}
$$

**引理 2。** 用 698 的 $M_i$，有
$$
       \omega(H_{j,y}(k_D))\le Z_{j,y}+C(M_i(y)+M_i(y+1)).       \tag{3}
$$

**证明。** 取剩余纯标记，平面记为 $g$。用 698 第 2 节，两列端均严格偏高，在某个内部端点 $f=y$ 或 $y+1$ 不高于真高度。等高用对应真行图。否则 $f$ 为负，在实现 $\eta_i(f)$ 的方向，选列端 $q$ 及由它退回 $\eta_i(f)$ 行的 $u$。按 692 第 2 节可在此墙换用 $[f,q]$ 的实际弦，截面完整。

若 $\eta_i(f)\le k_D$，则 $g(u)>U(u)$。否则因两端严格偏高，整侧上 $g$ 高于底弦。由完整截面，在 $u$ 会实际碰到 $W(u)$。而 $\widehat u$ 的接触也已删掉。若 $\eta_i(f)>k_D$，则 $k_D\ge R_D$，692 第 3 节除真行价外的 $F(u)$ 至多 $C\eta_i(f)+R_D$，已被 $O(\eta_i(f))$ 吸收。两种情况下 $\widehat q$ 都已删掉。对剩余的正号 $u$，从 $[f,u]$ 沿所选方向传送，遇到 $\widehat f$ 或到达行端均由相应的 $B$ 支付，见 692 第 3 节。合并两种 $f$ 并用 (2) 所用超额的定义即得。$\square$

$k_D$ 可以查看大样本后再定。对全墙和逐单位的两次转移都先在整条链上求最大值，所以没有把自选的 $k_D$ 当成小样本已知信息。

<a id="english"></a>

## English proof

In the no-lookup version of Note 674 let a small-table record determine a finite chain $\mathcal H$ of nested lists of eligible labels, and require successful decoding of this entire chain. Its length is unrestricted. Equation (1) there holds for
$$
            Z(\mathcal H)=\max_{H\in\mathcal H}(p|H|-8|H\cap G|)_+ .
$$
Indeed, condition on the small sample and bin $p|H|\ge t\ge1$ into $[u,3u/2)$ for $u=(3/2)^s t$, $s=0,1,\ldots$. An excess of at least $t$ in a bin forces fewer than $3u/16$ marks in its smallest list. That count dominates a binomial of mean at least $u/4$. The lower tail is at most $e^{-u/128}$, summing to $O(e^{-c_0 t})$. Weight by table mass, use the conditional bound on multiplicity and the uniform lower bound on success probability, and integrate as in Note 674.

On a red side of each possible original column $D$ of Note 698 in block $i$, let $W$ be the whole closed wall layer between its bottom chord and the true roof. Allow an initial bounded trim. For an integer fold index $v$ let $W(v)$ be its vertical fiber, $\widehat v$ its extended ordinary true intersection segment, and $\delta(v)=\min(v-a_i,b_i-v)$. Define $L_D(k)$ for $0\le k\le h_i$ to contain all nonreal labels hitting $V_D$, having an original edge in contact with $W$, or hitting $W(v)$ or $\widehat v$ for some $\delta(v)\le k$. All contacts are actual. Put
$$
 R_D=1+C_D+Z(\{L_D(k)\}_k),\qquad
 k_D=\min(h_i,\lceil R_D\rceil),\qquad E_D=L_D(k_D)
$$
with $C_D$ as in Note 698. Counting both sides separately,
$$
                  \mathbb E\sum_D e^{c R_D}=O(N),\qquad
                         \omega(E_D)\le C R_D^2.
$$
For the first assertion give each candidate column in Note 633 unit mass. The true faces are fixed in ghost thinning, so recovering the column determines all its ordinary segments and the whole chain. Use bounded multiplicity, the chain estimate, Note 630 and (2) of Note 692.

For the second assertion, marked edges avoid $W$. A ghost meeting $W(v)$ and missing $V_D$ is strictly high at both column extremes by Note 698. Equality at $v$ is charged to $\widehat v$. For strict negative sign there, the chord from $v$ to its nearer extreme $q$ has an actual transverse hit. By the complete-section argument of Note 671 this gives a hit on $\widehat v$ or $\widehat q$, or membership in $J_Q(v)$. By (1) of Note 679 these charges are at most $C(\delta(v)+R_D)$ per position. At the extremes use their own prices. Thus $|G\cap L_D(k)|\le C(k+1)(k+R_D)$. Apply $\omega(L_D(k))\le R_D+9|G\cap L_D(k)|$ at $k_D$.

On each selected internal boundary $j$ and common row $y$, put
$$
 H_{j,y}(k)=\{\lambda\notin R:T_\lambda\cap W_{j,y}\ne\varnothing\}
                       \setminus L_D(k),\qquad
 Z_{j,y}=Z(\{H_{j,y}(k)\}_k).
$$
The unit record of Note 698 recovers this entire decreasing chain. Thus
$$
 \mathbb E\sum_{j\in J}\sum_y e^{c Z_{j,y}}=O(N),\qquad
 \omega(H_{j,y}(k_D))\le Z_{j,y}+C(M_i(y)+M_i(y+1)).
$$
To prove the latter inequality, take a remaining ghost. Its plane $g$ is strictly high at both column ends and nonpositive relative to the roof at some interior fold $f=y$ or $y+1$. Equality is charged to the true row graph. Otherwise take the extreme $q$ and the shortened endpoint $u$ realizing $\eta_i(f)$ as in Note 692. The chord from $f$ to $q$ has an actual hit and the section is complete.

If $\eta_i(f)\le k_D$, then $g(u)>U(u)$ since $g$ is above the bottom chord throughout the wall and an actual hit on $W(u)$ was excluded. Hits on $\widehat u$ were also removed. If $\eta_i(f)>k_D$, then $k_D\ge R_D$, so $F(u)\le C\eta_i(f)+R_D=O(\eta_i(f))$ by Note 679. In both cases hits on $\widehat q$ were excluded. For the remaining positive endpoint $u$, transport the shortened chord as in Section 3 of Note 692. A hit on $\widehat f$ or arrival at the row end is covered by the corresponding $B$ price. Sum over the two possible folds and apply the residual excess bound. Both transfers take their maximum over the chain before choosing $k_D$ from the large sample.
