# 988　一次抽薄同时控制原冲突、纯标记和事后选高

2026-12-23 · [三高度极点](987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md#main) · [两次恢复](627_recovering_the_first_roof_changes_from_boundary_points.md#cost) · [有档次的读回](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#levels) · [English proof](#english)

<a id="main"></a>

## 1　只要求找回上盖，不要求找回解

给定 $A$，每个其余标签独立成为 $B,G,0$，概率分别为 $p/2,p/2,1-p$。$R=A\cup B$ 为真面，$L=R\sqcup G$。附加随机资料须独立于这份分色，或先条件化后具有上述分布。允许把 $A$ 的身份及几何全交给小表。以后再对 $A$ 平均。

把 $B$ 中的每个标签独立以概率一半降为纯标记。再从**此时的全部纯标记**中各以概率一半删除。记余下的真、纯标签为 $R'=A\cup B',G'$。小表只能看 $A,B',G'$ 和固定资料，不能看到两次动作之间的状态。

大样本给若干 987 的三角形上盖 $h$，按几何位置去重，或另用可找回的名字区分。对该盖定义
$$
     Y_R(h)=\sup_{z\in K_R(h)}
                 \big(p|\mathcal I(z)|+|\mathcal I(z)\cap G|\big).
$$
按开冲突计。设小表 $\mathcal B'$ 列出一批带名字的上盖，满足以下要求。

* 给定大样本，每一大盖以及**任意指定的至多三个 $B$ 标签**，至少以概率 $\delta>0$ 同时让小表列出原盖、使这几张标签仍在 $B'$。不要求所有盖同时成功。
* 在一对大小样本间，每个小表名字至多用于 $d$ 份大盖。若两边各自按同一名字去重，则 $d=1$。

**定理 1。** 对绝对 $c,C>0$，
$$
 \boxed{\displaystyle
   \mathbb E\sum_{h\ {\rm 大}}e^{cY_R(h)}
       \le {C d\over\delta}\ \mathbb E
            \sum_{h\in\mathcal B'} |V(K_{R'}(h))|.}                \tag{1}
$$
右侧由 987 可换成 $C d/\delta$ 乘小表的盖数与下方可见记录数之和的期望。若小表只需为一层固定的 $R$ 加一次独立新真面检测，可省去 $G$，直接用普通二等分抽薄。

<a id="proof"></a>

## 2　为何降级后还要再删除

给定小资料，标签仍条件独立。非 $A$ 标签的逐项条件分布是

| 小表状态 | 大样本为 $B$ | 大样本为 $G$ | 大样本为 $0$ |
|---|---:|---:|---:|
| $B'$ | $1$ | $0$ | $0$ |
| $G'$ | $1/3$ | $2/3$ | $0$ |
| $0$ | $p/(8-5p)$ | $2p/(8-5p)$ | $(8-8p)/(8-5p)$ |

特别是未列入小标记的候选也能恢复成真面。若大 $G$ 全部保留为可辨身份，就不能对它们使用这项检验。

对由小资料给出的名单 $J$，令 $\gamma=1/32$。逐项相乘给出
$$
 \mathbb E\left[{\bf1}_{J\cap R=\varnothing}
        \exp\{\gamma(p|J|+|J\cap G|)\}\mid A,B',G'\right]\le1.      \tag{2}
$$
实际含 $R'$ 的项为零。小纯标记的因子至多 $\tfrac23 e^{2\gamma}<1$。小表空项写 $q=p/(8-5p)$，其因子为
$$
       e^{\gamma p}\big(1-q+2q(e^\gamma-1)\big)
        \le \exp\big(\gamma p-q(1-2(e^\gamma-1))\big)\le1
$$
因为 $q\ge p/8$。这同时支付纯标记数，无须再把纯标记总量作为前提。

固定大样本和一个大盖。由 987 的并表性质，可以选一个极点，其名单权至少为 $Y_R(h)/4$。给出该极点的三个紧约束，要求保住其中来自 $B$ 的标签。抽薄成功后，原极点在相同上盖的小多面体上仍是极点。原开冲突名单完全相同，且在大样本避开 $R$。因此以至少 $\delta$ 的条件概率，小表中一项按 (2) 可以支付 $\exp(\gamma Y_R(h)/4)$。先对大表所选项求和，重数至多 $d$，再给定小表对全部极点用 (2)。这证明 (1)，可取 $c=1/128$。不需选高算法可重复，也不需认出原来是哪一个紧约束组。$\square$

<a id="scale"></a>

## 3　允许小表随尺度多项式增长

对 $j\ge0$，若第 $j$ 档大盖数期望 $O(N2^{-\eta j})$，$\eta>0$，而 (1) 右侧含重数和找回概率的总价为 $O(N2^{C_0 j})$，则有某个 $c'>0$ 使
$$
                       \mathbb E\sum_{j,h} e^{c'Y_R(h)}=O(N).
$$
在带期望的计数测度上用 Hölder，令 $\theta\in(0,1)$ 满足 $\theta C_0<(1-\theta)\eta$，取 $c'=\theta c$ 即可。允许每份大盖实际用于有界只常复杂度凸体，每只均包含于它的某个可行柱体中。若体有开内部，其开冲突计入柱体的开冲突。若一个实心体按投影细分成有界多块，可以各自使用不同盖。三维平面切割按 $O((1+Y_R)^3)$ 计费，见 984。

这里保留的条件是**同时恢复一只盖的三个顶点**及小表极点总数。分别能在一张线性长的表里找回每个点，直接枚举所有三元组，不能得到线性的小表。若一次只依赖常数个大样本标签留在其原身份，第一项要求自动满足，因为强制任意另三个真面留真仍有常数概率。

<a id="english"></a>

## English proof

Condition on $A$. Other labels independently enter $B,G,0$ with probabilities $p/2,p/2,1-p$. Demote half of $B$ independently to pure markers, then delete half of **all** current pure markers independently. The small data are only $A,B',G'$ and fixed information. The conditional distribution is the table in Section 2. In particular, a small pure marker was originally real with probability $1/3$, and a small absent label was real with probability $p/(8-5p)$.

For any list $J$ determined by the small data, the product estimate (2) holds with $\gamma=1/32$. A known real makes the product zero. A small pure term is at most $2e^{2\gamma}/3$. For a small absent term put $q=p/(8-5p)$. Its factor is $e^{\gamma p}(1-q+2q(e^\gamma-1))\le1$ since $q\ge p/8$.

Assume each large triangular lid can be recovered together with any three specified surviving real labels with probability at least $\delta$, with multiplicity at most $d$ per small name. Choose a vertex of its feasible height polytope carrying at least a quarter of the maximum feasible weight by Note 987. Ask to keep the labels of three independent tight constraints. On recovery this same vertex remains a small vertex, with the same conflict list and no large real collision. Sum this lower bound over large names and apply (2) to all small vertices. This proves (1) with $c=1/128$. No reconstruction of the actual lower heights is used.

A polynomial increase in table size at dyadic scale $2^j$ is harmless if the expected number of uses decreases geometrically. Apply Hölder between (1) and the counting measure as in Section 3. The condition concerns simultaneous recovery of a lid and total small vertex count. Separate point recovery in a linear table alone does not control all triples.
