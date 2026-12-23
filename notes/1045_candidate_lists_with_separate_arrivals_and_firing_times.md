# 1045　先到场、再出发，两种时刻给中途候选表腾出一批独立输入

2026-12-23 UTC · [度数的耗散](1044_sublinear_moments_of_the_upstream_sizes_in_a_random_stopping_forest.md#rate) · [预定位置检验](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md) · [English proof](#english)

<a id="main"></a>

## 1　同时需要早墙和晚样本

设 $0<p\le1$。一批已知标签从时刻零起在场。其余标签以概率 $p$ 到场，条件于到场，时刻在 $(0,1)$ 均匀。各标签独立。一个标签只集体出发一次，取
$$
                            a(t)=\exp(-1/\sqrt t).
$$
正时刻到场者以概率 $a(t)$ 当场出发。否则从该时刻起等待。已知标签从零等待。等待出发的瞬时率是 $a(t)/(1-t)$。等待时独立用此率计时，故到场者几乎必在 $1$ 以前出发。以下的过去只看已经发生的事，不提前查看各钟。

固定一名观察者。允许把常数多个例外标签的全部时刻预先指定，其余仍独立。对非例外标签 $j$，设有至多 $b$ 个位置，每个是这名观察者的有序表中的一项，$b$ 为常数。每项只会从可用变为不可用，出发后本标签的项全部失效。要求

* 等待的 $j$ 此时出发，或未到场的 $j$ 此时到场并立刻出发，都会令本标签当前最前可用项及排在它以后的全部可用项失效。该项不存在时无要求。
* 可用性由过去确定，假想尚未到场的标签现在到场时须按同一规则判断。其他事件可任意使表项失效。

时刻 $s\le 1/2$ 给未到场项权 $p$，等待项权一，记可用总权为 $Y(s)$。对未到场项不必先知道它最终是否会到。

**定理 1。** 一致于表的大小及例外标签时刻，有
$$
         \boxed{\displaystyle
               \mathbb E Y(s)\le C_b s^{-1}\exp(\sqrt{2/s}) .}   \tag{1}
$$
特别地，在 $s=t/2$ 看表，对每一项还要求其标签最终到场，并可外加常数个预先知道的位置，所得候选数期望至多
$$
                         C_b t^{-1}e^{2/\sqrt t}.                \tag{2}
$$
第二项可供联合事件的并界用，不声称到场身份与后续检验独立。

<a id="drift"></a>

## 2　有权的删尾

在 $s\le1/2$ 内，未到场标签的条件到场率为 $p/(1-ps)\in[p,2p]$。跳到等待态造成的期望增量率至多 $2Y$。每个可用项所在标签的即时出发率至少为 $a(s)$ 乘该项权重，含到场即出发的情形。按可用项的次序记权为 $w_i$。用每标签至多 $b$ 次得期望损失率至少
$$
         \frac{a(s)}b\sum_i w_i\sum_{h\ge i}w_h
                              \ \ge\ \frac{a(s)}{2b}Y^2 .
$$
故 $u(s)=\mathbb E Y(s)$ 满足 $u'\le 2u-a(s)u^2/(2b)$，例外时刻只会向下跳。也可用条件跳率的不等式积分。将 $e^{-2s}u(s)$ 取倒数，在 $[s/2,s]$ 上积分即得 (1)。未到场标签将来到场的条件概率 $p(1-s)/(1-ps)\le p$，给出 (2)。

<a id="price"></a>

## 3　表长和单项检验的配合

设一个已到场的观察者在 $t$ 出发。观察者本标签作为例外。给定 $s=t/2$ 的过去，允许一个固定候选和表中每项各给一个量 $H_q\ge0$。对表中一项，再固定该项的标签此后全部时刻，只在它最终到场时使用。若逐项有
$$
                   \Pr(H_q>x\mid\text{上述条件})\le C e^{-ct x},      \tag{3}
$$
则实际任选一项的量 $H$（无项取零）满足
$$
       \Pr(H>x\mid\text{例外时刻})
             \le\min\{1,C_b' t^{-1}\exp(2/\sqrt t-ct x)\}.       \tag{4}
$$
固定有限个额外候选同样成立。故 $k$ 次矩至多 $C_k t^{-3k/2}$，$k>0$。使用 (4) 的平移尾，不能将表长直接乘在矩上。

最后把观察者的出发钟也平均掉。已知标签出发密度在 $t\le1/2$ 时至多 $2a(t)$。其余条件于到场，出发密度至多 $a(t)+2t a(t)$。因此在任何已知标签上，或在仅指定最终到场的其他标签上，得到
$$
                     \mathbb E\exp(c_0 H^{1/3})\le C_0.           \tag{5}
$$
确实先用出发早于 $K x^{-2/3}$ 的概率，余下部分取 $K$ 充分大代入 (4)，两项均有 $e^{-\Omega(x^{1/3})}$ 界。其他例外标签的时刻可任意，只须恢复观察者本身的上述边际分布。若观察者存在另要求一些时序，只可将其量在不满足时置零，不能再条件于时序成立。

<a id="english"></a>

## English proof

Some labels are initially present. Each other label arrives with probability $p$ at a uniform time on $(0,1)$ and otherwise never arrives. A positive-time arrival fires immediately with probability $a(t)=\exp(-1/\sqrt t)$. Otherwise it waits with hazard $a(t)/(1-t)$, also used for the initially present labels. Histories record only events that have occurred. Fix a bounded number of exceptional schedules. All other labels are independent.

Consider an ordered table of at most $b$ slots per nonexceptional label. Eligibility is adapted and can only disappear. Firing removes a label's slots. Firing from the waiting state or immediately on arrival must also cancel the whole eligible suffix starting at the label's earliest eligible slot, if any. Other events may remove further slots. Give eligible waiting slots weight one and eligible unarrived slots weight $p$.

Before time $1/2$ the arrival hazard is between $p$ and $2p$. Thus the total weighted eligibility $Y$ gains at rate at most $2Y$. For each slot of weight $w_i$ its label fires at rate at least $a(s)w_i$. The weighted suffix losses, divided by $b$ for repeated labels, total at least $a(s)Y^2/(2b)$. Jensen and integration of the reciprocal of $e^{-2s}\mathbb EY(s)$ on $[s/2,s]$ prove (1). Preset jumps can only decrease the total. An unarrived label has conditional probability at most $p$ of ever arriving.

Look at time $s=t/2$. For each candidate whose label eventually arrives suppose (3) holds even after specifying that label's future schedule, with boundedly many fixed candidates also allowed. A union bound averaged using (1) proves (4). Integrate the shifted tail for the conditional moments. If $t$ is the observer's own firing time, conditional only on eventual presence, its density near zero is at most $2a(t)$ on either scheme. Split at $Kx^{-2/3}$ to obtain (5). Vanishing on a further timing restriction is allowed, conditioning on it is not.
