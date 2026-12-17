# 457　用标号在小表中的共同出现次数控制两条末端线

2026-12-18 · [English proof](#english) · [带权树](456_a_weighted_holder_inequality_for_join_and_meet_trees.md#main) · [几何中的小表](455_small_local_tables_at_every_power_scale.md#main) · [几何应用](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#main)

<a id="main"></a>

## 1　一个标号的两条线可由两张表提供

本篇的 $n$ 是**一个块**的规模参数。设 $0<b<1$ 固定，$k=n^b$，$d=1-b$。标号集 $U$ 有至多 $n^{1+o(1)}$ 项，给出至多 $n^{2d+o(1)}$ 张表 $C$，每表支撑 $U_C\subseteq U$。定义
$$
   \chi(u,v)=n^{-d}\#\{C:u,v\in U_C\},\qquad
   \max_u\sum_{v\in U}\chi(u,v)^3\le n^{e+o(1)}.                  \tag{1}
$$
允许支撑重复，按表的身份计数。假设 $\max(0,3b-2)\le e\le1$。对角项也要计入。

有至多 $n^{O(1)}$ 个目标，各有 [456](456_a_weighted_holder_inequality_for_join_and_meet_trees.md#main) 的随机树，$h\ge n^{1-o(1)}$，$c=n^{o(1)}$。在每个点叶位再作两次末端选择。给定到此的来路，各选一张含有该点的表。每份分布每张表的概率至多 $n^{-d+o(1)}$。给定整棵点树及其来路，全部末端选择独立，各自的分布只用自己的来路。同一目标允许多份实现，只要一份实现的所有末端表都被选中，该目标即告完成。

**定理 1。** 给定任意固定 $\eta>0$，若树深 $t$ 固定且足够大，则只需选择
$$
                    \boxed{n^{\,d-(1-e)/3+\eta}}                \tag{2}
$$
张表以内，即可同时完成全部目标。树深的充分下界只依赖 $\eta$。这里的假设只控制每个叶位的两次选择，无需规定两份实现中同一标号用哪两个方向。

<a id="proof"></a>

## 2　同一叶位的两个相等事件必须合算

固定 $t$，记 $l=4^t$，$a=a_t$，$p=1/a>3/2$。独立抽取两份随机实现。给定两棵点树和到各叶位的来路。在某一末端位置，若对应叶标号为 $u,v$，两份实现选到**同一张表**的概率至多
$$
                  n^{-d+o(1)}\psi(u,v),\qquad
               \psi(u,v)=\min(1,\chi(u,v)).                       \tag{3}
$$
用两份分布的逐项上界相乘再数共同表给出含 $\chi$ 的界，只用一份分布的最大概率给出另一个界。

任意指定 $q$ 个末端位置，要求各自两次选到同一张表。固定第一棵点树的全部标号，对第二棵用 456 式 (2)。若某个叶位有两个指定位置，用的函数是 $\psi(u,\cdot)^2$，因 $2p\ge3$，
$$
               \left(\frac1n\sum_v \psi(u,v)^{2p}\right)^{1/p}
                         \le n^{-(1-e)a+o(1)}.                     \tag{4}
$$
只有一个指定位置时，柯西不等式和 $|U|\le n^{1+o(1)}$ 给出 (4) 右侧的平方根，仍允许 $n^{o(1)}$ 的损失。没有指定的位置取一。因此这 $q$ 个相等事件同时发生的概率至多
$$
                 n^{-q(d+(1-e)a/2)+o(1)} .                       \tag{5}
$$
三次幂来自两个末端位置和 $p_t\downarrow3/2$。只看每个叶位第一条线的边缘概率，会漏掉第二条线也碰撞的事件。

<a id="sample"></a>

## 3　把同时相等的概率换成费用

对 $2l$ 个末端位置分别独立抽表。每个位置中，各表以
$$
                 \pi=n^{-d-(1-e)/3+\eta/2}
$$
独立入样。可以先减小 $\eta$ 使 $\pi<1$。对给定目标，令 $Z$ 为随机实现每个位置都命中相应样本的概率除以 $\pi^{2l}$，给定样本，只对实现取平均。则 $\mathbb E Z=1$。第二矩等于对两份实现求平均，每个相等位置给因子 $\pi^{-1}$，其余给一。将各因子写成 $1+(\pi^{-1}-1){\bf1}_{\rm 相等}$，用 (5) 逐项展开。只要
$$
             1/3-a_t/2<\eta/4 ,
$$
每个非空指定集的贡献至多 $n^{-q\eta/4+o(1)}$。深度固定，总二阶矩为 $1+o(1)$。因此每个目标未完成的概率为 $o(1)$。

独立重复 $O(\log n)$ 次，再取所有位置、所有重复的并。以趋于一的概率完成所有目标，期望使用张数至多 $n^{d-(1-e)/3+\eta/2+o(1)}$。由马尔可夫不等式可同时达到 (2)。$\square$

当 $b=2/3$ 且三次和为 $n^{o(1)}$ 时，任意固定正幂的表数已足够。若只知道每张表用 $k n^{o(1)}$ 个标号，每标号出现 $n^{d+o(1)}$ 次以内，直接估计只给 $e=b$。这两个结论有严格的量级差别。

<a id="weighted"></a>

## 4　只按实际使用的概率付费

**推论 2。** 允许用非负数 $A(u,C)$ 代替支撑的示性函数。若每个末端选择在 $u$ 处取 $C$ 的条件概率至多是 $n^{-d+o(1)} A(u,C)$，且 $A(u,C)\le n^{o(1)}$，则 (1) 可改用
$$
                     \chi(u,v)=n^{-d}\sum_C A(u,C)A(v,C).
$$
还可直接截到一。证明中 (3) 仍由两份概率相乘求和及单个最大概率得到，其余不变。

<a id="english"></a>

## English proof

### Two terminal lines per leaf

Let $n$ denote the size parameter of one block. Fix $0<b<1$, $d=1-b$, $k=n^b$. There are at most $n^{1+o(1)}$ labels in $U$ and at most $n^{2d+o(1)}$ indexed tables with supports $U_C\subseteq U$. Assume
$$
        \chi(u,v)=n^{-d}\#\{C:u,v\in U_C\},\qquad
        \max_u\sum_v\chi(u,v)^3\le n^{e+o(1)},\quad
        \max(0,3b-2)\le e\le1.
$$
The diagonal is included and equal supports may have separate indices.

Each of $n^{O(1)}$ targets has a random tree as in [456](456_a_weighted_holder_inequality_for_join_and_meet_trees.md#english) with $h\ge n^{1-o(1)}$, $c=n^{o(1)}$. At each point leaf make two further choices, each a table containing its label. The law of each choice depends only on the path and has atoms at most $n^{-d+o(1)}$. Conditional on the entire preceding tree and its histories, all these choices are independent. A target succeeds if all terminal tables of some realization are selected.

**Theorem 1.** Given fixed $\eta>0$ and sufficiently large fixed depth $t$ depending only on $\eta$ as a lower threshold, a collection of at most $n^{d-(1-e)/3+\eta}$ tables suffices simultaneously.

### Joint coincidences

Write $l=4^t$, $a=a_t$, $p=1/a>3/2$. Take two independent realizations. Given both histories through the point leaves, a specified terminal slot with leaf labels $u,v$ matches with probability at most
$$
         n^{-d+o(1)}\psi(u,v),\qquad \psi(u,v)=\min(1,\chi(u,v)).
$$
Multiply the two atom bounds and count common tables, or use just one maximal atom.

Prescribe matches at any $q$ terminal slots. Fix the first point tree and apply the weighted bound of 456 to the second one. A leaf with two prescribed slots contributes the function $\psi(u,\cdot)^2$, with
$$
         \left(n^{-1}\sum_v\psi(u,v)^{2p}\right)^{1/p}
                         \le n^{-(1-e)a+o(1)}
$$
since $2p\ge3$. With one prescribed slot Cauchy–Schwarz gives the square root of this bound up to $n^{o(1)}$. Use one at unconstrained leaves. Thus joint match probability is at most $n^{-q(d+(1-e)a/2)+o(1)}$. The cubic power comes from the pair of terminal choices and the limiting exponent $3/2$.

### Selection

Decrease $\eta$ if necessary. Independently at each of the $2l$ slots include each table with probability $\pi=n^{-d-(1-e)/3+\eta/2}<1$. For a target let $Z$ be the conditional probability of matching the samples at every slot, divided by $\pi^{2l}$. Its mean is one. Its second moment is the expectation over two independent realizations of a product with factor $1+(\pi^{-1}-1){\bf1}_{\rm match}$ per slot. If $1/3-a_t/2<\eta/4$, each nonempty subset in the expansion contributes at most $n^{-q\eta/4+o(1)}$. Thus the second moment is $1+o(1)$ and individual failure probability is $o(1)$.

Repeat independently $O(\log n)$ times and take the union over repeats and slots. All targets succeed with probability tending to one. The expected table count is at most $n^{d-(1-e)/3+\eta/2+o(1)}$. Markov's inequality gives the claimed simultaneous choice. $\square$

At $b=2/3$, a subpower cubic sum suffices for any fixed positive power as table budget. The bounds $|U_C|\le k n^{o(1)}$ and at most $n^{d+o(1)}$ tables per label alone give only $e=b$.

**Corollary 2.** Replace support indicators by nonnegative $A(u,C)\le n^{o(1)}$. If each conditional terminal probability at $u$ is bounded by $n^{-d+o(1)}A(u,C)$, one can use $\chi(u,v)=n^{-d}\sum_C A(u,C)A(v,C)$, optionally capped at one. The same joint estimate follows by summing products of the two bounds and by using one maximal atom.
