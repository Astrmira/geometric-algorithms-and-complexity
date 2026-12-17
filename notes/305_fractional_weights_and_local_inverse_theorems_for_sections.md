# 305　大弱网迫使两次条件重抽很少同时回到原档

2026-12-17 · [English proof](#english) · [第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [共用三角形](303_heights_of_sections_and_a_common_triangle.md#triangle) · [投影与分块](304_weak_nets_from_occupied_simplex_volume_ratios.md#directions)

<a id="main"></a>

## 1　逆定理

设 $P$ 为有 $N$ 个等权标号的满仿射维数点表，允许重合。$d\ge2$，$a=d-2$，$R\ge2$。沿用 [303 (1)](303_heights_of_sections_and_a_common_triangle.md#ratios) 的两种体积比档号 $b(r;p,q),c(p,q;r)$。分母都由原表 $P$ 给出，即使下面在子表上抽样也一样。平面情形可统一用最大面积作第二种分母。

**定理 1。** 固定 $\xi>0$。存在常数 $C=C(d,\xi)$ 和 $\delta=\delta(d)>0$，有如下性质。若 $T\ge1$ 且
$$
                f(P,R)> C R^{d-1} T\log(2R),                      \tag{1}
$$
则存在子表 $Q\subseteq P$、整数 $s\le n=|Q|$ 和 $Q$ 的 $s$ 元子表上的概率分布，使
$$
            s\ge n/R,\qquad s\ge N R^{-(a+\xi)}\quad(d\ge3).
$$
当 $d=2$ 直接取 $Q=P$、$s=\lceil N/R\rceil$，无需第二个不等式。以下两步给出一份总体接受率至少 $\delta$ 的抽样。

1. 依该分布抽 $S$，再从 $S$ 独立均匀有放回取 $a+3$ 个标号 $e=(A,p,q,r)$。
2. 以依赖 $(S,e)$ 的概率接受，只接受正体积单形。

记接受后的联合概率为 $\nu$。对接受的一份 $(S,e)$，定义
$$
  \beta=\nu\big(b=b(r;p,q)\mid A,r\big),\qquad
  \chi=\nu\big(c=c(p,q;r)\mid S,A,p,q\big).                        \tag{2}
$$
等号左边的档取自独立的条件重抽，右边是当前样本的档。第一处没有固定 $S$。则
$$
       \boxed{\mathbb E_\nu[\beta\chi]\le C_d/T, \qquad
       H_\nu(b\mid A,r)+H_\nu(c\mid S,A,p,q)\ge\log_2 T-O_d(1).}    \tag{3}
$$
也就是说，独立做这两次条件重抽，同时回到原档的平均概率小。若两种档分别只有 $M,L$ 种，则 $ML\ge \Omega_d(T)$。后一项是 [304](304_weak_nets_from_occupied_simplex_volume_ratios.md#main) 的逆向计数，(3) 还要求尺度分布在有正接受率的样本中足够分散。

这里允许 $S$ 的分布集中，不能把它换成整个 $P$ 上的均匀抽样。$Q$ 和 $S$ 也没有被要求本身是凸集的迹。[稀疏抛物线](306_lacunary_parabolas_and_the_cost_of_volume_records.md#main)说明这种必要条件不能直接反向。

<a id="program"></a>

## 2　用一个有限线性规划容许例外

在 [304 的递归](304_weak_nets_from_occupied_simplex_volume_ratios.md#sum) 的任一节点，记绝对标号门槛为 $k$，$s=\lceil k\rceil$，表长 $n$，$r_0=n/k$。每个 $S\subseteq Q$ 恰有 $s$ 个标号。正体积元组 $e=(A,p,q,r)\in S^{a+3}$ 的记录编号和同档比例为
$$
 i(e)=(A,r,b(r;p,q)),\qquad
 \mu_S(e)=\frac{|\{u\in S:V(A,p,q,u)>0,\ c(p,q;u)=c(p,q;r)\}|}{s}.
$$
给每个出现的记录编号一个非负权 $w_i$，要求
$$
 \sum_i w_i\le n^{a+1}T,\qquad
 \frac1{s^{a+3}}\sum_{\substack{e\in S^{a+3}\\V(e)>0}}
            (1-w_{i(e)}\mu_S(e))_+\le \epsilon
                  \quad\text{对每个这样的 }S.                     \tag{4}
$$
这里 $x_+=\max(x,0)$，用辅助变量即可线性化，$\epsilon>0$ 是稍后固定的小维数常数。档只为正体积定义，零体积不进约束。它们在抽网时有未移动的原记录。

**断言。** 若每个活动节点都能满足 (4)，就有 (1) 右侧的上界。

**证明。** 沿用 304 的所有投影、分块与低秩处理。每个重凸集 $K$ 先在其中取恰好 $s$ 个标号作 $S$。只考虑满秩分支。由 [304 §4](304_weak_nets_from_occupied_simplex_volume_ratios.md#amplify)，存在 $U$ 和公共末标号表 $V_0\subseteq S$，其中
$$
                |U\cap S^a|\ge\eta s^a,\qquad |V_0|\ge\eta s .
$$
这里特意只数从 $S$ 来的锚。乘积保证本身仍对所有实锚点成立。平面时用空锚和 $V_0=S$。

对每个锚和末标号 $r$ 按 [303 §3](303_heights_of_sections_and_a_common_triangle.md#triangle) 列记录，位移的权换成 $w_i$，无位移的一份仍取一。允许权零。这里不要求 303 (2)，总权由 (4) 控制为 $O_d(n^{a+1}T)$。对每个 $A\in U\cap S^a$，按 303 的主坐标和弦端规则，在 $V_0^3$ 中至少 $|V_0|^3/6$ 个有序三元组可用。若正体积且 $w_{i(e)}\mu_S(e)<1/2$ 则舍弃。由 (4)，所有这些锚合计最多舍弃 $2\epsilon s^{a+3}$ 项。取 $\epsilon\le\eta^4/24$，保留的可用项数仍为 $\Omega_d(s^{a+3})$。

固定 $(A,p,q)$，把保留的末标号分成 303 中各组。弦上组取 $m_j=1$。其余组取本组权的最小值 $m_j$。每组对应一个 $c$ 档，故 $1/m_j\le2\mu_S(e)$。同一档仅有常数个细组，各档按**整个 $S$** 计算的比例之和至多一。因此 $\sum_j 1/m_j=O_d(1)$。即使只保留了某档中很少一部分，这个上界也成立。

记这份 $(A,p,q)$ 留下的可用项数为 $n_{A,p,q}$。按 303 的同侧插值和加权 Cauchy 估计，对第三顶点 $u\in V_0$ 求和，接住的记录总权为 $\Omega_d(n_{A,p,q}^2)$。再对至多 $s^{a+2}$ 个 $(A,p,q)$ 求和，得到 $\Omega_d(s^{a+4})$。除以 $|V_0|^3$，有一组三个标号共用时接住 $\Omega_d(s^{a+1})$ 的权。于是 [304 (3)](304_weak_nets_from_occupied_simplex_volume_ratios.md#lift) 的一次强网仍可用，费用 $O_d(r_0^{d-1}T\log(2r_0T))$。低秩分支不受影响。

若 $T>R$，直接用 304 第 5 节的一般上界即可。其余情况照 304 求和。另将固定块数 $b_0$ 取得足够大，使分块的门槛除数 $L$ 和参数下降倍数 $h$ 满足 $\log_h L\le a-1+\xi$，可行是因为 $L=O_d(b_0^{1-1/a})$、$h=\Omega_d(b_0^{1/a})$。深度至多 $\log_h R$，故每个节点都有 $k\ge N R^{-(a+\xi)}$，且 $n/k\le R$。平面不递归。这证明断言。$\square$

<a id="dual"></a>

## 3　从不可行性提取条件概率

由断言，若 (1) 成立，某个节点的 (4) 不可行。在该节点，考虑在预算内的全部 $w$，以及如下对手。对手给 $S$ 一份概率 $\lambda_S$，对正体积元组给质量 $0\le z_{S,e}\le\lambda_S/s^{a+3}$，其他质量为零。目标为
$$
                      \sum_{S,e} z_{S,e}(1-w_{i(e)}\mu_S(e)).
$$
固定 $w$ 最大化就得到 (4) 第二式最大左侧。两方是紧凸多胞体，目标双仿射。有限极小极大定理给出一份 $(\lambda,z)$，使预算内的每个 $w$ 都令目标严格大于 $\epsilon$。记 $m=\sum z_{S,e}$。先取 $w=0$，再把全部预算给任意单个 $i$，得到
$$
       m>\epsilon,\qquad
       \sum_{i(e)=i} z_{S,e}\mu_S(e)
           <\frac{m-\epsilon}{n^{a+1}T}\le\frac1{n^{a+1}T}.        \tag{5}
$$
求和包括所有 $S$。

按 $(S,A,p,q)$ 分列。列的总质量上限为 $\lambda_S/s^{a+2}$。删掉实际质量小于该上限的 $\epsilon/2$ 倍的列，损失至多 $\epsilon/2$。余下质量 $m'\ge\epsilon/2$，记余表为 $z'$。这就是第一节所用的接受规则，在 $\lambda_S>0$ 时以 $z'_{S,e}s^{a+3}/\lambda_S$ 接受。取 $\nu=z'/m'$。

给定保留的列，任意 $c$ 档中的实际质量至多为 $\lambda_S\mu_S(e)/s^{a+2}$。故 $\chi\le2\mu_S(e)/\epsilon$。第一种概率 $\beta$ 只依赖 $i=(A,r,b)$，记为 $\beta_i$。每个 $(A,r)$ 上 $\sum_b\beta_i\le1$，不存在的条件取零。由 (5)，
$$
  \mathbb E_\nu[\beta\chi]
     \le\frac{2}{\epsilon m'}\sum_i\beta_i
                    \sum_{i(e)=i}z'_{S,e}\mu_S(e)
     \le\frac{4}{\epsilon^2 T}.
$$
对 $-\log_2$ 用 Jensen 不等式即得 (3)。$\square$

**可以忽略什么。** 在 (4) 内，任一批正体积元组若在每个 $s$ 元子表中的比例都至多 $\epsilon/2$，可以完全不为它们准备位移，把余下的容差设为 $\epsilon/2$。分母仍按原支撑算。这是对少数异常的定量容许。

<a id="english"></a>

## A large weak net forces few simultaneous returns to two volume bins

Let $P$ be a spanning table of $N$ equally weighted labels in dimension $d\ge2$, allowing repetitions, and $a=d-2$. Always use the original support for the denominators of the bins $b,c$ from [303](303_heights_of_sections_and_a_common_triangle.md#english). In the plane the second denominator can be the global maximum.

**Inverse theorem.** For fixed $\xi>0$ there are $C(d,\xi)$ and $\delta(d)>0$ with the following property. If (1) holds with $R\ge2,T\ge1$, there are a subtable $Q$ of size $n$ and a distribution on its size-$s$ subtables $S$ with $s\ge n/R$ and, for $d\ge3$, $s\ge N R^{-(a+\xi)}$. For $d=2$ use $Q=P$ and $s=\lceil N/R\rceil$. Draw $S$ from this distribution and $e=(A,p,q,r)$ uniformly with replacement from $S^{a+3}$. There is a possibly randomized acceptance test on $(S,e)$ retaining mass at least $\delta$ and retaining only positive determinants. Under the accepted law $\nu$, resample once conditional on $(A,r)$, and independently once conditional on $(S,A,p,q)$. The first resampling may change $S$. The probabilities of keeping the current $b$ and $c$ respectively satisfy (2)–(3). In particular their simultaneous return probability is $O_d(1/T)$ and the sum of the two conditional entropies is at least $\log_2 T-O_d(1)$.

This is necessary for (1). The sampling distribution on the subtables need not be uniform. Neither subtable is required to be the trace of a convex set.

**Allowing exceptional tuples.** Use the recursion of [304](304_weak_nets_from_occupied_simplex_volume_ratios.md#english). At a node with size $n$ and absolute threshold $k$, let $s=\lceil k\rceil$, $r_0=n/k$. For a positive tuple in $S^{a+3}$ use record index $i(e)=(A,r,b)$ and let $\mu_S(e)$ be the fraction of all last labels of $S$ producing the same $c$ in column $(A,p,q)$. Consider the nonnegative weights of (4) simultaneously for all $s$-subsets $S$. The positive parts can be linearized.

If feasible at every node, these weights imply the upper bound on the right of (1). Indeed, take $s$ labels $S$ in a heavy convex set. In the full-rank case amplification gives a range $U$ containing at least $\eta s^a$ anchors from $S^a$ and a common last table $V_0\subseteq S$ of size at least $\eta s$. The geometric guarantee still holds for all real anchors in $U$. In the plane use the empty anchor and $V_0=S$.

Prepare the shifts of 303 with weights $w_i$, keeping each unmoved copy at weight one. Total weight is $O_d(n^{a+1}T)$. For each of the indicated anchors at least $|V_0|^3/6$ triples are eligible by the dominant span rule. Discard positive-volume eligible tuples with $w_i\mu_S(e)<1/2$. By (4) at most $2\epsilon s^{a+3}$ are discarded over all such anchors. Set $\epsilon\le\eta^4/24$ so $\Omega_d(s^{a+3})$ remain.

For fixed $(A,p,q)$ group remaining eligible last labels as in 303. For the segment group take minimum weight one. In each other group $j$ the minimum weight satisfies $1/m_j\le2\mu_S(e)$. There are constantly many groups per $c$ and the fractions on the **full** $S$ sum to at most one, so $\sum_j1/m_j=O_d(1)$. If the retained count in this column is $n_{A,p,q}$, interpolation and weighted Cauchy give captured weight $\Omega_d(n_{A,p,q}^2)$ summed over third vertices $u\in V_0$. Summing over at most $s^{a+2}$ columns gives $\Omega_d(s^{a+4})$. Divide by $|V_0|^3$ to get common labels capturing $\Omega_d(s^{a+1})$. The single VC net of 304 now costs $O_d(r_0^{d-1}T\log(2r_0T))$. Lower ranks are unchanged.

For $T>R$ use the general bound of 304 §5. Otherwise sum as there, taking the fixed block parameter large enough that $\log_h L\le a-1+\xi$ for threshold divisor $L$ and parameter reduction factor $h$. Indeed $L=O_d(b_0^{1-1/a})$ and $h=\Omega_d(b_0^{1/a})$ for block parameter $b_0$. Depth at most $\log_h R$ gives the two lower bounds on $s$. There is no planar recursion.

**Dual extraction.** Thus some node has infeasible (4). An adversary chooses probabilities $\lambda_S$ on the subtables and masses $0\le z_{S,e}\le\lambda_S/s^{a+3}$ on positive tuples. Maximizing the payoff displayed in §3 against fixed $w$ gives the largest loss in (4). Finite minimax on the two compact polytopes yields a single adversary with payoff greater than $\epsilon$ against every feasible budget allocation. Testing zero allocation and then spending the entire budget on each single index gives (5), with $m=\sum z_{S,e}$.

Remove columns $(S,A,p,q)$ carrying less than $\epsilon/2$ times their capacity $\lambda_S/s^{a+2}$. Total loss is at most $\epsilon/2$. The surviving masses $z'$ have sum $m'\ge\epsilon/2$. They define the acceptance test with probability $z'_{S,e}s^{a+3}/\lambda_S$ whenever $\lambda_S>0$. Normalize by $m'$.

Within a surviving column the mass in a $c$ bin is at most $\lambda_S\mu_S(e)/s^{a+2}$, whence $\chi\le2\mu_S(e)/\epsilon$. The other probability $\beta_i$ depends only on $(A,r,b)$ and sums over $b$ to at most one per row $(A,r)$. Using (5) gives $\mathbb E_\nu[\beta\chi]\le 4/(\epsilon^2 T)$. Jensen for $-\log_2$ gives the entropy statement. This proves (3).

In (4) tuples occupying at most $\epsilon/2$ of every size-$s$ table may all be ignored if the remaining loss is at most $\epsilon/2$. All denominators still use the original support.
