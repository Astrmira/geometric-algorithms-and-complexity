# 945　只计二维截面的端点、虚十字和真实穿墙

2026-12-23 · [有向截面的相容性](944_gluing_signed_planar_sections_at_arrangement_vertices.md#sections) · [截面旗与边界预算](930_cuttings_from_rim_budgets_and_actual_section_flags.md#main) · [手册第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [有限核验](../experiments/handbook_20261223/section_gluing.py) · [English proof](#english)

<a id="main"></a>

## 1　把维数问题放在同一张计数表里

给定外框单形 $W$ 内 $n$ 张有标号的闭 $(d-1)$ 维单形 $T_i$，支撑为 $H_i$，$d\ge3$ 固定。写 $m$ 为相交的 $d$ 元组数，$p=r/n$，$q=1/p$，$1\le r\le n$。记
$$
                          N_d=r^{d-1}+mp^d.
$$

在框内先按 944 取一份相容的原侧面标记。原排列内支撑集记作 $\mathcal H_0$，不含外壁。令 $h=|\mathcal H_0|$。它们可以含一部分输入支撑和额外辅助支撑。由标记得到的凸块记为 $C$。假设每个 $C^\circ$ 只遇到至多 $Aq$ 张原片的相对边界，$A$ 为固定常数。要求全部输入支撑、原排列和外壁的并在去掉同名重复支撑后简单，且不同输入有不同支撑。后面允许作一般位置的极限。

取一组 $B\subseteq[n]$，只要求 $i\in B$ 时 $H_i\in\mathcal H_0$。原墙在点 $v$ **实**，指它是 $H_i$ 上的墙且 $i\in B,v\in T_i$。其余称虚。记
$$
           M_B=\sum_{\substack{|I|=d\\ \cap_{i\in I}T_i\ne\varnothing}}
                            p^{|I\setminus B|}.                   \tag{1}
$$
若 $B$ 是入样概率至多 $cp$ 的独立样本，则 $\mathbb E M_B\le (1+c)^d mp^d$。若直接取 $B=\varnothing$，就把原墙都当虚墙处理。

令 $\mathcal H_+=\mathcal H_0\cup\{H_i:i\in[n]\}$。取 $\mathcal H_+$ 中任意 $d-2$ 张交成平面且该平面进框的支撑 $J$，对每种贴近侧别 $\sigma$，在 $L_J$ 中看**原先**闭墙留下的线段。新加入的支撑只把原室分细，新增邻接全开。故 944 的判据仍成立。相邻的共线闭小段必须先接起来，不因一条透明的线穿过就断开。只在开窗中计下列三数。

* $E_{J,\sigma}$ 为闭线段分支的端点数，按所属直线计。
* $X_{J,\sigma}$ 为两条闭线在交点两侧都贯通、且至少有一道在此为虚的十字数。
* $P_{J,\sigma}$ 为点与标签的关联数。对每道在该点为虚的闭线，数穿过它的真实截段。具体说，对墙支撑 $g\in\mathcal H_0\setminus J$ 和 $H_i\notin J\cup\{g\}$，若 $v=L_J\cap g\cap H_i$ 在该墙闭段上、在 $T_i$ 上，且 $g$ 在 $v$ 为虚，计一次。包括在闭段端点处的接触。这个上界允许多计。

写
$$
 \mathcal P=\sum_{J,\sigma}p^{|J\setminus\mathcal H_0|}
       \left(E_{J,\sigma}+X_{J,\sigma}+pP_{J,\sigma}\right).        \tag{2}
$$

**定理 1。** 普通单形切割数满足
$$
 \boxed{\displaystyle
    \tau\le O_{d,A}\big((1+h+r)^{d-1}+M_B+\mathcal P\big).}         \tag{3}
$$
因此当 $h=O_d(r)$ 且 $M_B=O_d(N_d)$ 时，只要 $\mathcal P=O_d(N_d)$ 就得到目标。一个较强的充分条件是每个有向截面付 $O_d(r)$，因为截面总权至多
$$
                 2^{d-2}(h+np)^{d-2}/(d-2)! .
$$
也可把 (3) 整体取期望选一份实现。只要求相容性和原边界配额对参与选取的每份标记成立。**各截面的最小值不能独立相加来代替 (2)。**

<a id="proof"></a>

## 2　为什么只用看两条留下的线

固定第一步分割。在每个 $C$ 内，按 930 暂存碰到相对边界的访客。其余开访客都填满 $H_i\cap C$，叫全截标签。另取一份独立的概率 $p$ 样本 $R$，仅在各块中插入它的全截标签。所有块使用同一份 $R$，这样边框处的支撑表很小。

令 $Z$ 为插入后全部凸室的顶点数之和，按室计重。先有
$$
                             \tau\le O_{d,A}(\mathbb EZ).           \tag{4}
$$
理由是对每块各自用 930 §3 的最低点取锥和删半。简单凸室的完整旗数为 $d!$ 乘顶点数。该删半估计的右端可直接使用小样本的期望旗数，而对全截排列再加超平面不减少总顶点计数。最后照旧补回暂存标签并作常数参数的细分。这还避免对不同块间的抽样要求独立。

过一个顶点的支撑恰为 $d$ 张，每张来自原块的侧面或插入的全截平面。在同一个块中这两类不能重合。相同支撑组确定唯一一点，每点至多给 $2^d$ 个室计费，因为各室占用不相交的开方向。含框壁者由枚举另至多 $d-1$ 张支撑，期望共 $O_d((1+h+r)^{d-1})$。不含框壁者，若所用原墙在此全实，则该 $d$ 元组实际相交，且不在 $B$ 的定义标签都必须入 $R$，由 (1) 付 $O_d(M_B)$。

其余顶点 $v$ 有一道虚原墙 $g$。任选另一张紧支撑 $a$，把其余 $d-2$ 张列为 $J$，取所在室指向的 $\sigma$。在这个有向截面中，$g$ 在 $v$ 附近至少有一条闭射线。事实上在该室的局部正交象限坐标中，取 $g=0$，其余紧不等式严格，沿 $a$ 指定的一侧读得到原侧面。这里的坐标仅要求仿射独立，不要求欧氏垂直。

* 若 $a$ 也是原墙，则它同样有一条闭射线。两线都在两端贯通就记一次 $X$，否则有一次 $E$。
* 若 $a=H_i$ 是刚插入的全截平面，则 $v\in T_i$，而 $i$ 须入 $R$。在 $P$ 中找到这一项。即使 $H_i$ 也曾用于别处的原墙，此处它穿过原块开部，仍须由本轮入样。

给定 $J$，其中不在 $\mathcal H_0$ 的支撑都须由独立样本提供，第二种情形还要乘独立的 $p$。这一收费没有先看 $R$ 再指定无条件概率。先按固定的截面、侧别、平面点及至多一个额外标签列出候选，再用每一项出现的必要条件取期望。端点处因排列简单，另一条过点线也唯一，故每个记录至多被收 $O_d(1)$ 次。由此得到 (3)。$\square$

可在 (2) 的 $P$ 内只取该侧实际进入一个邻接原块、在该块全截的候选。若某些 $C$ 在不同方向上有别的边界，取所有可能入射的并即可。只需保留刚才证明能出现的候选。

<a id="exact"></a>

## 3　零冲突端为什么更简单

设所有 $T_i$ 已在原墙中，没有一张进入原块开部。可以取 $B=[n]$ 且 $p=1$。此时不需补入一张平面，故**删去 $P$ 项**。若 $h=O_d(n)$，则零冲突分割数满足
$$
             \tau_0\le O_d\left(n^{d-1}+m+
                 \sum_{J,\sigma}(E_{J,\sigma}+X_{J,\sigma})\right). \tag{5}
$$
这里用的是原块直接取锥。平面中两段真交形成的十字可很多，不得把这些十字也列入 $X$。高维真交已经单独按 $m$ 支付。

为了局部表达强制的闭侧面，可以在每张输入支撑之外，对其每个相对侧面各加一张过它的通用辅助超平面，使 $T_i$ 在 $H_i$ 上由这 $d$ 个半空间截出。一般位置输入可使合并排列简单。具体可先在每组 $d+1$ 张平面上取一般系数，以其中一张为原支撑，在它上面用其余 $d$ 张截一个有界单形。反过来，给定单形后每个辅助面还可绕对应的边界转动。因非退化单形由支撑及各相对侧面确定，这些参数在局部正好给出两种描述之间的连续可逆变换。也可直接对原始输入及辅助平面同时作此微扰。对极限的使用须在该序列上有同一个规模常数，再用 151 的紧性。

此时原侧面的相对内部完全在 $T_i$ 中或完全在其外。要求前者闭。在每个有向截面中，$H_i\notin J$ 时，线 $H_i\cap L_J$ 上的强制部分至多是一个区间。若 $J$ 用到某些边界辅助面，就按其指定的侧别判断相应不等式。在窗内，一条线上剩余判断均为一维线性不等式。故每张截面单独可用 944 §3 的延长法做到 $E=O_d(n),X=0$。若还能使这些选择在每个顶点相容，就有 (5) 的目标阶。更一般地，允许修复选择后留下总共 $O_d(n^{d-1}+m)$ 的端点与虚十字。

## 4　不要求逐截面上界

设某个凸室顶点有 $b\ge1$ 道虚原墙。任选两张紧支撑不放入 $J$，能读到至少一道虚墙的选择恰有
$$
                       \binom d2-\binom{d-b}{2}.                  \tag{6}
$$
因此上述收费只需要这些读法中的一种。若保留三张支撑作三维检查，相应数为 $\binom d3-\binom{d-b}3$。其余所有支撑是真也好、是虚也好，均不需要在每一张辅助截面上再付三重交总数。对某一族低价截面，如果每个含虚墙的顶点至少有一种可读法落到族中，(3) 的求和可以限制在该族上。对于随机补入，应对每个可能产生的顶点成立，或直接在期望中控制漏项。

(5) 是一个固定支撑的充分路线。原题允许任意附加顶点和更多种支撑。即使某种预选支撑上无法廉价相容，也不能据此否定原题。一般 $p$ 还要承担 (2) 的实际穿墙和原边界配额。三维零冲突的 590 未要求这个特定支撑表，也未提供跨截面一致性。

<a id="english"></a>

## English proof

Start with a compatible arrangement coarsening from Note 944. Assume at most $A/p$ original rims enter an open block. Designate some original walls as real at the points where their corresponding input simplices are present. Within each block add the full visitors in one independent common sample of rate $p$. The thinning and refinement argument of Note 930 bounds the cutting size by a constant times the expected total vertex count after insertion.

Frame vertices use at most $d-1$ other supports. Vertices with only real original walls cost at most a constant times (1), since all their defining labels outside $B$ must be sampled. At any remaining vertex retain a virtual wall and one other tight support. Intersect the other $d-2$ supports and read from the side of the chamber. If the second support was an original wall, the planar diagram has a termination or a crossing with a virtual participant. If it was inserted, its actual simplex meets the virtual wall and this costs one extra sampling factor. Every defining support outside the original arrangement contributes its own factor $p$. Enumerating these fixed records before sampling proves (3).

If the original walls already contain all inputs, there is no insertion cost. For exact subdivisions one can encode the mandatory parts using a constant number of auxiliary supports per input. Each separate signed plane then admits linear termination cost and zero spurious crossings. The remaining issue is to make these choices agree at the vertices as in Note 944. No such uniform bound is claimed.
