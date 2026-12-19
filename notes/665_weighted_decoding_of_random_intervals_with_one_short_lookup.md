# 665　随机取区间时，按两端被使用的概率查表

2026-12-19 · [English proof](#english) · [整秩的区间读法](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [多次换轴](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main)

<a id="main"></a>

## 1　小表的长度可以按质量计

沿用 639 的两份样本。固定不动资料，每个可选标签独立以概率至少 $p/2$ 落在大标记集 $G$，再独立减半成 $G'$。另给定大样本后作辅助随机选择 $\xi$，与减半独立。对象、冲突名单、读法均可依赖 $\xi$。对对象 $u$ 的名单 $J_u$ 记
$$
                  w_u=|J_u|,\qquad g_u=|J_u\cap G|.
$$
名单只含可选标签。给定小样本，可列一批有序轴。每轴上有两种记录 $a,b$，质量分别为 $\alpha_a,\beta_b\ge0$。允许位置重复。小表的总质量为 $M$，包括两种记录及下文的辅助表。

**定理 1。** 对给定的大样本和 $\xi$，每份对象以至少固定 $\delta>0$ 的概率可以从小表读出名单。每次成功只指定一份读法。已知同轴的 $a,b$ 和至多一项辅助记录就能列出常数种候选名单，附加有限种操作类型也可。给定**两份**样本，下列要求只对 $\xi$ 取期望，常数统一。

1. 同轴从 $a$ 到 $b$ 的闭区间，在任一点上的读法重数期望至多 $D$。
2. 指定 $a,b$、辅助项和候选类型，成功读到的对象份数期望至多 $D\alpha_a\beta_b$。
3. 若用辅助记录，给 $a$ 指明一张有序子表，含出发坐标。把辅助记录到该坐标的闭区间所含子表项数记为短查秩。对一切 $k\ge1$，给定两份样本，成功而短查秩超过 $k$ 的对象数期望至多 $DM/k$。没有辅助项时忽略这条。

则对任意固定 $c_0>0$ 有 $c,C>0$ 使
$$
        \mathbb E\sum_u e^{c(pw_u+g_u)}
          \le C\,\mathbb E\left(M+\sum_u e^{c_0g_u}\right).      \tag{1}
$$
这里 $M$ 可以大于主表的总质量。各轴和子表只须有限。允许一张记录在许多轴上出现，每次出现分别计质量。

<a id="proof"></a>

## 2　把有序项对的数量换成乘积质量

考察 $pw_u\ge t\ge1,\ g_u<pw_u/8$ 的成功对象。取 $k=\lceil e^{t/128}\rceil$。若闭区间内第二类记录的总质量超过 $k$，由条件 1，给定两份样本后这种读法的期望份数至多 $DM/k$。短查秩超过 $k$ 同样处理。

其余读法对每个 $a$ 至多试 $2k$ 个辅助项，另允许不用。可用的 $b$ 在两个方向上合计质量至多 $2k$。确实沿任一方向取到最远的可用坐标，整个闭段内的质量已经受限。重合记录全部计入。故给定小样本，所有枚举结果的乘积质量 $\alpha_a\beta_b$ 之和至多 $C_1 M k^2$。

每份候选名单固定后，大样本中的标记数随机支配 $\operatorname{Bin}(w,p/4)$。这用的是给定小样本时的独立恢复，未给定该读法是否成功。名单达到上述大小且标记稀少的概率至多 $e^{-t/32}$。先对每对样本以条件 2 界住 $\xi$ 下的使用期望，再对恢复取期望，得到总上界
$$
             C_2\mathbb E M\,(1/k+k^2 e^{-t/32}).
$$
给定大样本及辅助选择后，每份对象的成功率至少 $\delta$，故再除以 $\delta$ 即得原对象的指数尾。另一部分直接用 $pw_u\le8g_u$。减小指数后得 (1)。$\square$

<a id="light"></a>

## 3　每份长记录可以在许多轴上各给很少的质量

一种足够的短查条件是，子表由轴与正整数 $h$ 编号，每个子表项在 $M$ 中加 $1/h$。给定两份样本后，每张子表上每点的辅助区间重数期望若至多 $C/h$，按各项相加就给出条件 3。可用同一几何记录在主表、子表中各付一次。

例如一条有 $h$ 行的列，每条内部横线在主表中用 $1/h$，共付不到一。若还要报出该列内另一个行号，可以对每个行号、每道横线的组合用 $1/h^2$。要这样做，须证明**同一确切读法**的使用期望含有相应因子。单有边际概率时，两端一起使用未必能付乘积质量。

<a id="english"></a>

## English proof

### 1. Two weighted lists

Use the sampling of 639. Given the fixed data, eligible labels enter $G$ independently with probabilities at least $p/2$. Keep each with probability $1/2$ in $G'$. Conditional on the large sample, make auxiliary choices $\xi$ independently of this thinning. For an object $u$ let $J_u$ be its list of eligible labels, $w_u=|J_u|$ and $g_u=|G\cap J_u|$. Objects and lists may depend on $\xi$.

The small sample supplies finite ordered axes. There are two kinds of records $a,b$ on each axis with nonnegative masses $\alpha_a,\beta_b$. Positions may coincide. Let $M$ dominate the total mass, including any auxiliary lists.

**Theorem 1.** Conditional on the large sample and $\xi$, each object is readable with probability at least a fixed $\delta>0$. Designate one reading on success. Two records on one axis, at most one auxiliary entry and a bounded choice of type determine a candidate list from the small sample. For each pair of samples assume the following bounds in expectation over $\xi$.

1. The closed intervals between the two records cover each point of each axis at most $D$ times in expectation.
2. Each fixed reading, including its auxiliary entry and type, supplies at most $D\alpha_a\beta_b$ objects in expectation.
3. The first record specifies an ordered auxiliary list and a starting coordinate if needed. Count all entries from that coordinate to the chosen entry, inclusively, as its rank. At most $DM/k$ successful objects in expectation use rank greater than $k$, for every $k\ge1$.

Then for any fixed $c_0>0$ there are $c,C>0$ with
$$
          \mathbb E\sum_u e^{c(pw_u+g_u)}
              \le C\,\mathbb E\left(M+\sum_u e^{c_0 g_u}\right).
$$

### 2. Counting by product mass

Consider successful objects with $pw_u\ge t\ge1$ and $g_u<pw_u/8$. Put $k=\lceil e^{t/128}\rceil$. Intervals containing more than $k$ mass of the second kind account for at most $DM/k$ objects in conditional expectation by the first bound. The third bound treats high auxiliary rank.

For each first record there are now at most $2k$ auxiliary choices and the option of none. On each side of the starting point the available second records have total mass at most $k$, by taking the farthest allowable closed interval and counting all ties. The sum of $\alpha_a\beta_b$ over the remaining enumerations is therefore $O(Mk^2)$.

Each enumerated list is fixed given the small sample. Restoration dominates $\operatorname{Bin}(w,p/4)$ on it, so the event of the required size and low marked count has probability at most $e^{-t/32}$. For each pair of samples first bound the expected use of that reading by the second hypothesis. Then integrate over restoration. Including both rank exceptions gives a bound of order $\mathbb E M\,(1/k+k^2e^{-t/32})$. Divide by $\delta$ for the original objects. This exponential tail and the direct bound $pw_u\le8g_u$ in the other case prove the theorem. $\square$

### 3. Auxiliary ranks

For sublists indexed by an axis and a positive integer $h$, charge $1/h$ per entry to $M$. Expected auxiliary interval depth $O(1/h)$ at every point implies the third hypothesis by summation. A column of height $h$ can similarly contribute mass $1/h$ on each internal fold. Reporting another row index as well can cost $1/h^2$ per combination when the joint use bound holds. Marginal probabilities alone would not justify the product.
