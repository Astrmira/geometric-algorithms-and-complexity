# 1046　固定候选列，真截段在带内终止时也有新样本检验

2026-12-23 UTC · [候选表](1045_candidate_lists_with_separate_arrivals_and_firing_times.md#price) · [首个失败](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md) · [端列的凸包](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md) · [English proof](#english)

<a id="main"></a>

## 1　原端点可以直接截停

在平面里给有界开凸多边形带 $D$，两端竖列在 $0,h$，两列均有正长。取起列上的一个内点或避开所有新截线的固定单侧芽。未知标签各提供至多一条真实截段。各自独立以概率 $\theta$ 入样。一般位置下作下述试验。

* 若入样段有一个原端点在开带中，记失败。
* 否则入样段在带内都是整弦。取由起点确定的开格。若走不到末列的一个正长区间，记失败。
* 成功则计末列开区间里的未选标签数 $X$。失败时 $X=0$。

无横截时不用登记。对非预设的端点、顶点并列取通常一般位置，特别是无原端点恰落在末列。允许先把两端的相对开部外的无意外接触略去。

**引理 1。** 对任意整数 $k\ge1$，
$$
              \mathbb E\binom Xk\le
                        \left(\frac{2(1-\theta)}\theta\right)^k .         \tag{1}
$$
从而 $\mathbb E\exp(c\theta X)\le C$。实际尚可另遇截停，只要成功时到达的区间总包含于试验的区间内，估计仍成立。

**证明。** 在原成功样本上从末列名单选 $k$ 个加入。只给扩大样本。若有内端点，任取一个，必来自新增项。否则从原芽出发，开格包含于原格。未到末列就封口，或退化于末列，读会合的两界，至少一项是新的。到达正长区间则也读两界，因原末列区间内加入了截点，至少一项是新的。去掉一个正确候选重走，至多 $2^k$ 种恢复。按样本概率比给出 (1)。以 $u=\theta/4$ 展开 $\mathbb E(1+u)^X$ 即得。$\square$

<a id="arrival"></a>

## 2　届时未到场的全体标签

取 1045 的时刻，在 $s=t/2$ 看过去。可指定常数个例外钟，包括观察者和某个候选的标签。给一个由这些资料确定的开带、起点和末列。起点在一已知真截线的紧邻处时，从相应一侧读取。仅对 $s$ 时尚未到场的非例外标签作试验，入样指在 $(s,t]$ 到场。则
$$
                 \theta=\frac{p(t-s)}{1-ps}\ge pt/2 .
$$
假定实际走到末列时，有以下两条性质。

1. 凡新到场的非例外标签在开带内有原端点，实际路线就不能抵达。
2. 实际抵达的开列在入样整弦切出的起点开格内，已到场真面不经过实际开列。

那么本次实际开列所遇全体尚未到场标签数 $W$ 在未到达时置零，有
$$
                 \Pr(pW>x\mid\text{给定资料})\le C e^{-ct x}.          \tag{2}
$$
非例外项直接用引理 1，例外项加常数。忽略额外阻挡时不能预先条件于实际抵达。

若实际位置和能否抵达在 $t$ 时已确定，令 $J$ 为这根开列所遇以后才到场的标签数。给定该时刻的过去，各个未到场的非例外标签以后到场概率至多 $p$，彼此独立。故可在 (2) 中将 $pW$ 换为 $pW+J$，调小常数即可。这个结论也可在过去中已选定一个实际截停位置后，先给 $pW$ 作 1045 的候选表估计，再用二项矩加上 $J$。无须在 $s$ 时知道所有未到场标签以后是否到场。

<a id="english"></a>

## English proof

In a fixed convex strip with positive end sections, a selected segment with an original endpoint in the open strip causes failure. Otherwise use the cell of the prescribed entry germ cut by the selected full chords. Count unselected hits in its open exit interval, assigning zero on failure. Add any $k$ counted labels to a successful sample. From the enlarged sample an interior endpoint, when present, identifies a new label. Otherwise the two first closing supports, or the two exit supports if the cell still reaches the exit, include a new label. This follows from nesting and strict insertion into the old exit. Delete one correct candidate and repeat. The at most $2^k$ possibilities and the sampling ratio give (1).

Condition on the history at $s=t/2$ and constantly many exceptional schedules. For the remaining absent labels the independent arrival probability by $t$ is at least $pt/2$. If any fresh interior endpoint bars actual passage and the actual interval is contained in the test interval on passage, (2) follows. A bounded number of exceptions changes only the constant. After an adapted choice at $t$, later arrivals on the actual interval have conditional probabilities at most $p$ independently apart from the exceptions. Their count can be added by the binomial moment bound.
