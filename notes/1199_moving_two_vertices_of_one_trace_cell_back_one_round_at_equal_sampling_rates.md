# 1199　同一个截格的一对顶点可以同时提前一轮

2026-12-24 UTC · [交线的提前](170_window_zones_and_successive_sampling.md#promote) · [最后一轮的面偶](1198_a_deletion_inequality_for_the_second_moment_of_window_cell_complexity.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两轮同强度时的比较

固定若干满维有界简单旧窗 $B$ 和一张 $D$ 维测试平面 $L$，沿用 1198 的横截约定。每窗第一轮的名单 $A_B$ 已固定。按标号独立抽取，概率 $u>0$，在每窗内作有效入样平面的完整排列。每只所得开格 $P^\circ$ 的第二轮名单可以看完第一轮再定，但必须满足
$$
       A_P\subseteq A_B,\qquad
       i\in A_P\ \Longrightarrow\ H_i\cap P^\circ\ne\varnothing.
                                                                    \tag{1}
$$
第二轮概率 $z\le u$，使用独立于此前的抽取。在每个 $P$ 内作第二轮有效入样平面的完整排列。两轮各自可在不同窗间共用同一标号的抽取。不要求 $H_i$ 穿过 $L$ 才入名单。

设 $V_1,V_2$ 为两轮后分别在 $L$ 上读出的所有截格的顶点平方和，尚未取期望。

**定理 1。**
$$
                       \mathbb E V_2\le C_D\mathbb E V_1 .      \tag{2}
$$
常数不依赖窗数、窗壁数、名单大小及 $u$。实际单形进入子格则必进入母窗，故 (1) 对按实际单形激活支撑的规则成立。

<a id="two"></a>

## 2　同时保留两个点需要什么资料

只看一只旧窗 $B$。$D=0$ 显然。设 $D\ge1$。一次收费是一只最终截格及其两个有序顶点 $x,y$，允许相等。每个顶点由 $D$ 道不同的紧墙确定。取两套原窗壁和名单标号，后者之并记为 $U\subseteq A_B$，$k=|U|\le2D$。同一标号可以在两点同时紧，两点的位置由这些资料与 $L$ 唯一确定。

只揭示第一轮在 $U$ 外的结果。它在 $B$ 内给出开格 $P^-$。对固定资料，将下列 $P^-$ 列入候选。它的开部在 $L$ 中有点，而且将 $U$ 全部加入 $P^-$ 后，有一只开部遇 $L$ 的格，其在 $L$ 中的闭截格同时含 $x,y$，且两点处指定的紧墙均存在。

若实际发生收费，把第一轮删掉 $U$ 后，收费格的母格必在此表上。事实上，$U$ 的每一位都在两轮中至少一轮入样且用于这条路径。因为这些平面在最终格全有固定弱符号，可将两点连向该格中 $L$ 上的开点，保留所有 $U$ 的对应符号而删去第二轮的其余墙。由闭包仍得到两点，指定的紧约束在截面中独立，故仍为顶点。

给定上述揭示，全部 $U$ 在两轮的某一轮被抽到的概率至多 $(u+z)^k$。第二轮可先为所有标号预备抽取，即使实际名单会删掉其中一些。对一只 $P^-$ 和固定资料，实际最终的收费次数有仅依赖 $D$ 的上界。一种直接的看法是，在任一顶点的邻域，除指定紧墙外均有严格余量。至多 $2^D$ 个局部开象限，每个至多属于一只开截格。此论证在第一轮与第二轮的墙未共形延续时仍适用。

<a id="force"></a>

## 3　强制之后没有名单大小的重数

改为强制 $U$ 全在第一轮抽中。概率为 $u^k$，与候选表独立。在每个候选 $P^-$ 内选择一只见证格。这是**第一轮**的截格，含两个指定顶点。对同一份强制后的实现在同一窗内，见证格及其有序顶点对恢复两套紧墙、它们的标号并 $U$ 以及删去 $U$ 前后所属的位置。具体地，删去 $U$ 后从见证格的任一内点即可找回 $P^-$。因而没有不同资料对同一有序对的无界收费。

对每份资料单独将概率相除，所得比值至多
$$
                       \frac{(u+z)^k}{u^k}\le 2^{2D}.
$$
再按第一轮的原概率分布相加。这相当于计算所有资料对应的入样指示量之和的期望，并未同时强制不同的 $U$。乘上前节的局部重数即得 (2)。$\square$

<a id="use"></a>

## 4　与面偶不等式的分工

若第二轮直接放大 $R$ 倍，上面比较给出的粗因子会是 $(1+R)^{2D}$。在两轮同强度处用一次 (2)，再按 1198 积分，主项只需 $(t/u)^{2\lfloor D/2\rfloor}$。重复的那些面偶落在低一维。不能直接把高概率轮中的顶点对都用概率比送回去。

<a id="english"></a>

## English proof

In an old window describe an ordered pair of vertices of one final trace cell by its two tight lists. At most $2D$ distinct labels occur in addition to the window walls. Reveal only the first-round choices outside this union $U$. Mark each remaining chamber in which inserting all of $U$ gives a trace chamber with the two specified vertices. Any actual charge must come from a marked chamber. Remove the unused second-round walls and keep the signs at an interior trace point. Both vertices persist.

The required labels must be sampled in one of the two rounds, at cost at most $(u+z)^{|U|}$. Multiplicity per chamber and description is bounded by the local orthants at the first vertex. Force $U$ into the first round instead, at cost $u^{|U|}$. A first-round witness and its ordered vertex pair recover the original lists and the chamber before reinsertion. Sum the comparisons with respect to the original first-round law. Since $z\le u$, this gives (2). Only the geometric nesting of the active lists in (1) is needed.
