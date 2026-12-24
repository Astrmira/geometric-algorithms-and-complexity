# 1203　只按本格实际出现的标号记截面，合并时丢失的资料按两张边界面收费

2026-12-24 UTC · [真实边界面](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#main) · [删面](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#construction) · [记录支撑](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#joint) · [English proof](#english)

<a id="local"></a>

## 1　局部截面表

在 1156 的相对一般位置输入与旧单形 $P$ 上，令 $A_P$ 为进入旧开格的真实标号集。$a_P\le 2$。将 1155 的截面量限为
$$
 Y_j(P)=q^j\#\{(E,J):\,G(E,J)\cap P^\circ\ne\varnothing,\
                            J\subset A_P,\ |J|=j-1\},
     \qquad Y_j=\sum_PY_j(P).
$$
$E$ 是母标号 $i$ 的真实边界面，$J$ 不含 $i$，$G=E\cap\bigcap_{l\in J}H_l$。不要求 $J$ 的真实原片到达截面，只要求分别进入这只开格。母标号自动进入。于是
$$
        Y_1(P)=x_P,\qquad Y_j(P)\le 2^{j-1} x_P,\qquad
        Y_{d-1}\le d(nq)^{d-1}.                                 \tag{1}
$$
末式仍由每张点截面的位置唯一得到。

固定 $0<\theta\le1$。在 1156 中把 $x_P>\theta$ 的格也禁用，保持其原样，并禁止与其余旧格合并。其余规则不变。1156 式 (1) 右端中 $bX_1$ 改为 $(b+\theta^{-1})Y_1$ 即可。确实额外禁用数至多 $Y_1/\theta$，每只禁用旧格在真实交段行走中按原证明付常数代价。合并体 $Q$ 及小格个数上界仍然成立。一个通过合并产生的 $Q$ 最多来自 $D$ 只旧格，且这些旧格都满足 $x_P\le\theta$。

<a id="loss"></a>

## 2　一次漏记必涉及两个不同母标号

在各 $Q$ 内用真实标号的支撑作局部细分，允许固定多轮，只要每个用于 $Q$ 的标号都实际进入 $Q^\circ$。使用最终原框，严格内框的情形见第 4 节。各子室内的填充任意，但单只 $Q$ 的输出数有只依赖 $s,d$ 的上界。不妨设在给定第一批以后，每位在指定 $Q$ 中被采用的概率至多 $B_s q$，其中 $B_s$ 不依赖 $\theta$。例如可用 1201。以下 $B_s$ 还可吸收所有固定局部参数。

取充分近的下一份一般输入 $T^+$，相对所有已产出的划分一般。在下一份输入中，若一张局部截面遇到一只开输出单形，则其母标号和 $J$ 中每一位的真实原片都进入同一只 $Q^\circ$。可在命中中选一点，位于该单形和一只 $P$ 的共同开部，且避开旧格骨架。点截面也可由一般位置做到。凡在测试输入中进入某个旧开格的原片或真实边界面，在当前输入中也进入同一旧开格。这里由紧性先得闭接触，再用当前输入相对于旧格的一般位置，所有表均有限。

若 $J$ 有一位 $l\notin A_P$，则 $H_l^+$ 在上述点穿过 $P^\circ\cap Q^\circ$，但 $T_l^+$ 不进 $P^\circ$。在 $Q^\circ\cap H_l^+$ 内把上述点连向 $T_l^+$ 的实际点，可见 $T_l^+$ 的某张边界面进入 $Q^\circ$。它必遇到一只组成旧格的闭包。因此除母标号 $i$ 外，另有一个标号 $l$ 的边界面在某只组成旧格中出现。两位不同。母标号的边界面就在旧 $P$ 中出现。

在旧 $P$ 内另记录实际使用的支撑表 $S_P$。第一批只记本格启用的平面。对第二批以及以后的局部抽取，只在 $Q^\circ\cap P^\circ$ 非空且支撑穿过该开交时记入。若有一位 $l\in S_P\setminus A_P$，同一连线论证用当前输入表明，其某张边界面出现在一只组成旧格中。第一批没有这种标号。

<a id="quadratic"></a>

## 3　不需要逐一追踪漏记的截面

固定第一批以后，每只旧格遇到的 $Q$ 数有上界 $B_s$。取一只 $P$ 和这些 $Q$ 的所有组成旧格的并表。若有跨格合并，表中至多 $B_s$ 只旧格，都有 $x\le\theta$。因而全部真实标号和全部带边界面的标号数分别至多 $B_s/q$ 和 $B_s\theta/q$。若没有跨格合并，前节两种漏记均不可能。

按 $p=sq$ 计价。遇到以下任何一项时，允许把该 $P$ 上的相应开输出到访全按 $B_s$ 倍粗计。

1. $J$ 有不在 $A_P$ 中的标号。按前节有两位不同的带边界面标号，$j\ge2$。条件于第一批就有
$$
     B_s p^j\,(\theta/q)^2(1/q)^{j-2}\le B'_s\theta^2 .          \tag{2}
$$
2. $S_P$ 含有不在 $A_P$ 中的标号。这种事件的条件概率至多 $B_s\theta$，由母窗数、候选标号和每位的条件入样率相乘得到。即使把所有可能遇到 $P$ 的相关局部截面都计入，也只须一位带边界面的母标号和其余 $j-1$ 位。所以费用期望至多
$$
       B_s\theta\,p^j\,(\theta/q)(1/q)^{j-1}
                                      \le B'_s\theta^2 .         \tag{3}
$$
这里可以先对所有可能身份作上界，不依赖事后如何取 $T^+$。条件概率与实际名单不用相互独立。

其余到访可用 1155 的旧格排列计数。先记全部必要的第一批及后续平面。略去不穿过相应开交的支撑，不会拆漏任何发生在旧开格内部的墙。于是每个开排列室均在一只局部细分室内。每个引起增加的支撑，其标号都在 $A_P$，而 $J$ 也在 $A_P$。采用 1159 式 (2) 的相邻两份输入分离，或采用 1155 式 (4) 的常数因子。混合相交按 1155 引理 2 退到当前旧格上，所得仍是**局部**截面。联合概率对 $a$ 个指定标号须满足 $B_s q^a$，这在 1201 的各窗独立条件化下由 1158 式 (3) 得到。

因此与使用 1155 全截面表相比，只须把代价分别换成 $Y_j$，并在各级未加权的**新费用**中加
$$
                              B_s\theta^2 F .                    \tag{4}
$$
其中 $F$ 是旧单形数。该句适用于用 1155 的排列到访乘任何确定的逐室填充上界的估计。在没有局部穿越上界时，(4) 本身不提供它。

<a id="limits"></a>

## 4　边界情形

一只 $Q$ 中若给出了严格内框逼近，可先固定每一轮的候选抽样指示，取一列使激活树的所有标号、墙和满维室的选择固定。内框进入的原片也进入原 $Q^\circ$。极限中有开贡献的局部墙若在 $P^\circ\cap Q^\circ$ 中分隔两个开点，其支撑必穿过这个开交。若只在边界相切，就不必列入 $S_P$。所有判断只取有限表中的单形或凸格。可对每份成功样本分别取极限，再统一选足够近的下一份输入。若成功事件随内框而变，可先在有限样本空间取子列固定成功集合，条件概率上界保持。$\square$

<a id="balance"></a>

## 5　参数的方向

设除 (4) 外的一次计算中，禁用高边界质量格只带来 $B_sY_1/\theta$，其余跨级系数均只依赖 $s$。则可取所有 $Y_j$ 权重为 $L_j(s)/\theta$，按编号先选 $L_j$ 吸收跨级系数。式 (4) 在加权后只付 $B'_s\theta F$，可最后减小 $\theta$。这里用到了两个不同的边界面来源。若只有 $B_s\theta F$ 而没有平方，则这个次序无效。

局部表另有 (1) 的逐格上界，可对实在昂贵的室直接按其输出单形数收费。这种直接收费又会乘 $L_j(s)/\theta$，不能单凭 (4) 把该项忽略。

<a id="english"></a>

## English proof

Retain a flag in an old simplex only if the mother rim enters it and all the other defining labels actually enter it as well. Freeze any simplex of rim mass above $\theta$ before merging. This costs at most $Y_1/\theta$ exceptional parents in the line walk.

At a visit from the next input, choose the old simplex containing the witness. A defining support whose label is absent from that simplex but active in the merged parent provides a second physical rim there, by a segment within the support. The mother rim is the first. Also omit from the recorded list any later support not crossing the particular overlap with the old simplex. Any remaining new label absent from the old list again has a rim in the merged parent.

Given the first sample, all possible neighbours of a merged parent have total normalized rim mass $O_s(\theta)$. A missing defining label costs two such factors. A missing sampled label occurs with conditional probability $O_s(\theta)$ and still requires the mother rim. This proves (2)–(4). All other mixed incidences remain on the old active list. After weighting by $L_j(s)/\theta$ the new overhead is $O_s(\theta)F$. This argument localizes the flags without freezing all old seams.
