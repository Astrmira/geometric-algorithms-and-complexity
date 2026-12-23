# 962　同时恢复全部点的两个坐标，真实种子数降到任意小的固定正幂

2026-12-23 · [分层修剪](961_pruning_all_levels_of_the_dual_partition_at_once.md#main) · [中间行穿块](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main) · [关联上界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [实表与误差](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [English proof](#english)

<a id="main"></a>

## 1　固定深度的几何生成

沿用 961 的母表、子表 $G$、$m,\omega$。当一条行已有两个已知标号且横距至少 $\omega$，即可连线得到该行。当一处标号已有两条已知行且方向差至少 $\omega$，即可求交得到该点。始终只许用 $G$ 中的关联。以下所说的“得到”先指这个生成规则，行只需有两个输入，**不会自动使其他入射点已知**。

**定理 1。** 对每个固定 $0<\epsilon<1$，可用至多 $m^\epsilon$ 个真实点，在不超过 $O(1/\epsilon)$ 轮的连线、求交中生成 $G$ 的全部标号和行。常数绝对。还可以选 $\lfloor m^{3-\epsilon}\rfloor$ 套种子，各套标号两两不交，每套独自有同样的结论。

这里不预设对偶分表的重叠矩，不需要把任何局部表实现为整数格点。每个表达式用多少次输入可依赖 $\epsilon$。定理只在 961 的量级和双侧分散下使用。

<a id="lists"></a>

## 2　用少数原平面块服务整张表

先固定 $t\ge2$ 和 $\delta=1/(10^4t^2)$，允许禁用 $m^{3-\delta}$ 个种子标号。用 961 取得原平面块和保留行段。**这一节求值和选目标仍在修剪前的 $G$ 上。** 若原来 $(i,u)\in G$，即使 $u$ 已被删掉，仍可用该行其他位置的保留段求出该行。

看三元组 $(u,i,v)$，两次关联均在 $G$ 中且 $u\ne v$。总数为 $m^{5+o(1)}$。当 $(i,v)$ 在 961 没有保留时去掉该三元组，损失至多 $m^{5-\delta/2+o(1)}$。还要控制从 $u$ 看过去，经过同一个块的行有多少条。用 **母表** 上的 417 定理 1，按 $v$ 在 $u$ 的哪一侧分开。该定理中的
$$
   V\le m^{3+o(1)}m^{2+\delta+o(1)}=m^{5+\delta+o(1)}
$$
由穿过开块的母行数得到。取 $h=\lceil m^{4\delta}\rceil$。去掉同侧至少有 $2h$ 条过 $u$ 的母行在该块有项的三元组，损失至多
$$
    m^{4+o(1)}+m^{5-3\delta+o(1)}+m^{5-2\delta/3+o(1)} .           \tag{1}
$$
这一步只使用母表的分区曲线，故可计入后来删掉的 $u$。变换后的方向仅供选择实际的求交输入，母表中各条折线的顺序不用改变。

对每个 $u$，按 $G$ 的 $s_i$ 排序，取经过它的最低和最高的各三分之一行。每份清单最初都有 $m^{2+o(1)}$ 个三元组，两份间任意选行均允许求交。若其中一份已损失一半以上，则暂缓恢复 $u$。由以上损失，一共暂缓至多
$$
                            m^{3-\delta/2+o(1)}                    \tag{2}
$$
个标号。对其余标号，每份清单中每块至多占 $4h m^{3\delta}$ 个剩余三元组。这里两侧各有少于 $2h$ 条行，每条行在该块的保留段长度至多 $m^{3\delta}$。所以每份至少有 $m^{2-7\delta+o(1)}$ 个可选块。

在至多 $m^{2-2\delta+o(1)}$ 个块中均匀有放回抽 $\lceil m^{6\delta}\rceil$ 次，漏掉某份清单的概率至多 $\exp(-m^{\delta+o(1)})$。清单数至多 $m^{3+o(1)}$，故能同时命中。每个选中块只支付一次 961 的种子成本。对命中行的保留段，去掉目标本身后仍有多于 $m^{o(1)}$ 量级的项，故可取横距至少 $\omega$ 的两个已恢复点连线。再用两份清单的行求交。至此深度至多 $t$ 轮，种子数至多
$$
                    m^{1/t+(16t+7)\delta}<m^{2/t}.                \tag{3}
$$
所有目标都只用未禁用的种子。

<a id="finish"></a>

## 3　从很少的未恢复项补到零

若某侧有 $A$ 个未知对象，更新另一侧后还剩 $B$ 个未知对象，则每个剩下的对象已知邻居都位于一个长 $\omega$ 的区间里。因而它有至少 $m^{1-o(1)}$ 个未知邻居。对这两批未知对象用 397 的关联界，得
$$
          Bm^{1-o(1)}
           \le m^{o(1)}\big((AB)^{2/3}+A+B\big),\qquad
          B\le m^{o(1)}(A^2/m^3+A/m).                             \tag{4}
$$
每半轮重新允许使用另一侧所有可读对象，旧结果始终保留。只要 $A\le m^{3-\lambda+o(1)}$，下一半轮就有 $B\le m^{3-\min(2\lambda,1+\lambda)+o(1)}$。从 (2) 的 $\lambda=\delta/2$ 出发，至多 $\lceil\log_2(2/\delta)\rceil+3$ 个半轮使指数严格为负，再加一半轮就读完两侧。这里的 $o(1)$ 对固定轮数可累加。只按有限个已知点连线、已知行求交，并未在推导中输入横坐标表。

取 $t=\lceil4/\epsilon\rceil$。(3) 至多为 $m^{\epsilon/2}$，深度 $t+O(1+\log t)$。连续选 $\lfloor m^{3-\epsilon}\rfloor$ 套，每次禁用以前所有种子。禁用数至多 $m^{3-\epsilon/2}\le m^{3-\delta}$，(1)–(4) 的预算一致，故每次都适用。$\square$

<a id="real"></a>

## 4　任意平面输入逼近弱网上界时

假设平面弱网最坏大小 $f_2(R)$ 不满足任何固定幂次改进 $O(R^{3/2-\eta})$，$\eta>0$。沿 [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 的抽样母表取 [954 推论 2](954_simultaneous_power_spread_in_rows_and_pencils.md#main) 的早期表 $G$。母表的割线区间可用 $[s_i^{\rm old}-10H_i,s_i^{\rm old}+10H_i]$，在共同纵向正缩放、剪切下仍满足 380。$G$ 的横距与方向用 954 的最终坐标与端点弦。间距取该篇的共同 $\omega$，必要时再减半。

**推论 2。** 在同一份 $G$ 上，对任意固定 $0<\epsilon<1$，定理 1 的每套种子可同时给出全部早期点的两坐标和全部早期行的斜率、截距。在 954 记号下，每个分量的绝对误差至多
$$
                 (n/\omega)^{C/\epsilon}\tau .                     \tag{5}
$$
它是 $o(\min_W H_i)$，并且相对 $\min_F H_i$ 至多 $2^{-m^{1-o(1)}}$。每个坐标是种子坐标的整系数有理式，分子、分母次数、系数绝对值及每式使用的种子数都有仅依赖 $\epsilon$ 的界。

**证明。** 954 §5 的单步误差上界为 $(n/\omega)^{C_0}(e+\tau)$。定理 1 的所有推导均用达到所需横距和方向差的真关联，用 954 式 (1)、(2) 保证每一步误差远小于 $\omega$。这给出 (5) 和两个高度比较。斜率、截距及求交点坐标都是固定个数的四则运算，真输入和计算输入的除数均非零。深度只依赖 $\epsilon$，逐步清分母即得有理式。选择推导时使用几何信息，执行给定推导时不输入其他实数。$\square$

沿慢趋零的 $\epsilon$ 取对角序列，还能使种子数为 $m^{o(1)}$、方案数为 $m^{3-o(1)}$。此时不主张次数有绝对常数界。定理把两个坐标都纳入恢复，仍需排除这样的低参数实点配置，才能改进一般弱网指数。

<a id="english"></a>

## English proof

Use the parent arrangement and the separated subtable of Note 961. Allow $m^{3-\delta}$ forbidden seed labels. Apply Note 961 and count triples $(u,i,v)$ in the original subtable. Dropping triples whose second incidence was lost costs at most $m^{5-\delta/2+o(1)}$. In the parent arrangement the sum of sizes of cells crossed by extended rows, with multiplicity, is at most $m^{5+\delta+o(1)}$. Note 417 at $h=\lceil m^{4\delta}\rceil$ gives (1) for triples with high same-side multiplicity.

For each target use the lowest and highest thirds of its pencil in the subtable. Each list starts with $m^{2+o(1)}$ triples. Apart from (2) targets both lists keep at least half of their triples. A cell accounts for at most $4h m^{3\delta}$ per list. Thus $m^{6\delta}$ random cells suffice to serve all lists, against $m^{2-2\delta+o(1)}$ available cells. Recover their surviving labels, take two separated endpoints from one portion per list, and intersect the resulting lines. This costs (3) even if the target itself was removed in the local pruning.

An object still missing after one update has only a subpower number of known neighbors, because they fit in a short interval. Applying the incidence bound to both missing sets yields (4) in either direction. The exponent deficit doubles up to one and then rises by one per update. This recovers every object in a further $O(\log t)$ steps. Taking $t=\lceil4/\epsilon\rceil$ permits all previous seeds to be forbidden for $m^{3-\epsilon}$ successive constructions.

The early table from Note 954 satisfies these hypotheses inside the parent array of Note 405. Its one-step perturbation estimate gives (5). The normalizations and the two later height gaps in Note 954 give the remaining assertions. Fixed depth bounds the degrees, coefficient sizes and arities of all coordinate formulas. Letting the exponent tend to zero diagonally does not keep this last bound fixed.
