# 763　给最先遇到的截点预留随机层数

2026-12-19 · [English proof](#english) · [逐次删除](735_recovering_insertions_at_the_first_disagreement_of_many_scans.md#moment) · [有限截段](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#main) · [同向穿过两面墙](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#main)

<a id="main"></a>

## 1　一次放回允许改变截点的资格

第七问中有一种反复使用的费用。一对起点确定以后，在远方取一个换面 $s$。某些未抽中的三角形同时穿过两条通往 $s$ 的弦。若把它们放回，上沿变了，原来用来认出 $s$ 的局部条件也可能失效。本篇给一个允许这种损失的计数引理。它控制的量包括未入样本的原输入。

固定有限标号集。每个标号 $i$ 独立取一个状态，状态 $1$ 表示真面。其他状态 $a$ 可以有不同的权 $w_i(a)\in[0,1]$，真面权为零。记各状态概率为 $\pi_i(a)$，假定
$$
        \sum_{a\ne1}w_i(a)\pi_i(a)\le D\pi_i(1),\qquad D>0.          \tag{1}
$$
常驻资料不参加此式。向状态表 $T$ 放回一批非真面 $J$ 是将它们全改为 $1$，写作 $T+J$。

每份 $T$ 给一张**有序**截点表，记录各有名字 $v$ 和非负整数门槛 $h_v(T)$。同名在一张表中最多一次。名字来自一个预先给定的有限全集，每名有独立于 $T$ 和其余名字的随机余量
$$
             \Pr(K_v\ge a)=\lambda^a\qquad(a=0,1,\dots),\quad
                          0<\lambda<1 .
$$
记录在 $K_v\ge h_v(T)$ 时生效。表的成员、顺序及门槛都不读余量。记首个生效者为 $v_*$。若存在，按 $T,v_*$ 给出一批非真面 $Y$，没有则取空。允许在只依赖 $T,v_*$ 的有限个选择中取权重最大者。写 $W=\sum_{i\in Y}w_i(T_i)$。

**定理 1。** 假设给定任意状态表和全部余量即可按统一规则列出至多 $d\ge1$ 个标号。对每个非空 $J\subseteq Y$，若
$$
          K_{v_*}\ge h_{v_*}(T)+b|J|,                              \tag{2}
$$
则在 $T+J$ 上列出的标号中至少一个在 $J$。这里 $b$ 是固定非负整数，规则不知道 $T,J,v_*$。则对所有整数 $q\ge0$，
$$
 \boxed{\displaystyle
     \mathbb E\!\sum_{\substack{J\subseteq Y\\ |J|=q}}
                   \prod_{i\in J}w_i(T_i)
       \le (dD\lambda^{-b})^q,\qquad
     \mathbb E\exp\!\left(\frac{W}{2+2dD\lambda^{-b}}\right)\le2 .}   \tag{3}
$$

<a id="proof"></a>

## 2　为什么不需要认出哪一份余量被加大

给定 $T$ 和首个生效的名字 $v$，这个事件只要求它之前的记录失效，且 $K_v\ge h_v(T)$。所以再要求 $K_v\ge h_v(T)+bq$，恰好把条件概率乘以 $\lambda^{bq}$。这一步不改变 $Y$。对 $q>0$，空表和没有生效者时贡献为零。

只对有这份余量的项放回 $q$ 张。给定结果和同一份余量向量，按假设先删回其中一个标号，记录所用的选项序号与被删标号的旧状态。接下来仍是从原表放回 $J$ 的一个子集，故可以用**原来同一份余量**继续，直至恢复原表。对每步取首个正确选项。给定放回结果和这些数据，可以逐步重建原像，其中包括无序集 $J$。

一次逆向删除的概率比乘该步的权为 $w_i(a)\pi_i(a)/\pi_i(1)$。对所有可行旧状态求和至多为 $D$。若某个标号不能成为真面，按 (1) 它没有正权贡献。按树的深度归纳，给定结果的全部原像总权与其概率之比至多 $(dD)^q$。先固定余量再积分，除以 $\lambda^{bq}$ 得第一式。第零阶为一。

令 $A=dD\lambda^{-b}$，$u=1/(1+2A)$。由第一式
$$
       \mathbb E\prod_{i\in Y}(1+u w_i(T_i))
                \le\sum_{q\ge0}(uA)^q\le2 .
$$
$0\le w\le1$ 给出 $\log(1+uw)\ge uw/(1+u)$，即得第二式。$\square$

<a id="rates"></a>

## 3　两种权可以同时算

在 612 的抽样中，固定 $A$ 后每张其余输入的三态为未入样、纯边标记、真面，概率分别为 $1-p,p/2,p/2$，$0<p\le1$。若用 $p$ 和 $1$ 作前两态的权，(1) 可取 $D=3$。实际权 $p+{\bf1}_G$ 在非真面上至多是这套权的两倍。

也可先把真面的一半随机定为常驻，再从其余已入样标签中独立各留一半作已知原边。给定这两张表，剩下每个有已知原边的标签以 $1/3$ 为真，余下为纯标记。无已知原边的三态概率正比于 $1-p,p/4,p/8$。于是 (1) 可统一取 $D=10$，无已知原边时相应比值为 $[p(1-p)+p/4]/(p/8)=10-8p$。此处直接按两种旧状态计权，避免先把真面率一律降到 $p/8$ 再用它估计纯标记个数。

计数允许给定先验资料后再固定一次读法。若要在许多读法上取最大，仍须控制读法数或给出一次同时适用的列举规则。也不能在看完全部随机余量后，挑许多生效记录中最昂贵的一条套用 (3)。

<a id="english"></a>

## English proof

### An insertion may invalidate the old stop

Fix a finite product distribution on states $T_i$. State $1$ is observed. Give every other state $a$ weight $w_i(a)\in[0,1]$, and assume
$$
                \sum_{a\ne1} w_i(a)\pi_i(a)\le D\pi_i(1),
$$
where $\pi_i$ is the state law and $D>0$. Write $T+J$ for switching all labels in $J$ to state $1$.

For each $T$ take an ordered list of distinct names $v$ from a fixed finite universe, with integer thresholds $h_v(T)\ge0$. Give the names independent reserves with tails $\Pr(K_v\ge a)=\lambda^a$ for integers $a\ge0$, independent of the states, with $0<\lambda<1$. The list and thresholds do not consult the reserves. Let $v_*$ be the first record with $K_v\ge h_v(T)$. Choose a set $Y$ of unobserved labels as a function of $T,v_*$ alone, taking the empty set if there is no such record. Put $W=\sum_{i\in Y} w_i(T_i)$.

**Theorem 1.** Suppose a fixed rule given only the current states and the reserves lists at most $d\ge1$ labels. Assume that for each nonempty $J\subseteq Y$ it lists a member of $J$ on $T+J$ whenever
$K_{v_*}\ge h_{v_*}(T)+b|J|$, for a fixed nonnegative integer $b$. Put $A=dD\lambda^{-b}$. Then
$$
    \mathbb E\!\sum_{\substack{J\subseteq Y\\ |J|=q}}
       \prod_{i\in J}w_i(T_i)\le A^q,\qquad
    \mathbb E e^{W/(2+2A)}\le2 .
$$

**Proof.** Given $T$ and the first active record $v$, the additional requirement $K_v\ge h_v(T)+bq$ has conditional probability $\lambda^{bq}$. Indeed the preceding tests concern other names. The choice of $Y$ stays fixed. For $q>0$ it suffices to count insertions satisfying this additional requirement and divide by $\lambda^{bq}$.

Keep the entire reserve vector fixed. From the result of inserting $J$ choose the first successful option of the rule and restore that label to its initial state. The remaining set is still a subset of the original $Y$, so the same rule works with the same reserves at every subsequent step. The ranks of the options and the restored states recover both the original table and the unordered set of inserted labels. For each option, summing the factors $w_i(a)\pi_i(a)/\pi_i(1)$ over old states costs at most $D$. Labels with $\pi_i(1)=0$ contribute no positive weight. Induction down this tree bounds the sum of the weighted probability ratios by $(dD)^q$. Integrate over reserves and divide as above. The order-zero bound is immediate.

Take $u=1/(1+2A)$. The expected product of $1+u w_i(T_i)$ over $Y$ is at most $\sum_{q\ge0}(uA)^q\le2$. Use $\log(1+uw)\ge uw/(1+u)$ for $0\le w\le1$. $\square$

### Two weights in the same count

Outside the first fixed sample in Note 612, the states absent, marked edge only and observed have probabilities $1-p,p/2,p/2$. The weights $p,1,0$ allow $D=3$ and dominate half the original nonobserved weight $p+{\bf1}_G$. If half the observed labels are first fixed, and half the remaining sampled labels independently reveal their edges, a revealed edge has observation probability $1/3$. Otherwise the three probabilities are proportional to $1-p,p/4,p/8$, giving ratio $10-8p$. Thus $D=10$ suffices uniformly. The theorem applies to a rule fixed after this preliminary exposure. Choosing an arbitrary expensive stop after inspecting all reserves would need another argument.
