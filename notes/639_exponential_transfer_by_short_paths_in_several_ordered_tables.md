# 639　可以换轴查表，甚至可以走一条较长但沿路不换序的路径

2026-12-18 · [English proof](#english) · [一条轴](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [固定真面后的条件分布](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer)

<a id="main"></a>

## 1　用两种样本比较一份名单

沿用 634。大样本 $G$ 的可选标签独立入样，概率 $\theta\ge p/2$，小样本 $G'$ 由 $G$ 独立减半。给定不动资料及 $G'$ 可以计算一批有序表，统称小表。位置由轴名和轴上坐标给出。一张记录可在常数条轴上有位置，或有常数个指向其他记录的固定指针。$L$ 计记录及位置总数。每个大对象 $u$ 有一份名单 $J_u$，置 $w_u=|J_u|,\ g_u=|J_u\cap G|$。

假设给定大样本后，每个对象有至少 $\delta>0$ 的概率由以下方式读回。每个成功对象只指定一份读法。

1. 取一个小记录作开头。给出一个长度有常数界的指令序列，逐次沿固定指针，或从已读坐标沿给定轴走到一个新记录。走到的记录可以换轴。允许用已读资料计算下一步的出发轴和出发坐标。除沿轴选择记录外，各步分支有统一常数界。
2. 给定小样本和这份读法，就能算出名单。对每对大小样本，每种完整读法至多用于 $d$ 份成功对象。
3. 每次走轴把出发到结束的闭区间记在这条轴上。对每对大小样本，所有成功对象指定的全部区间在任一点的重数至多 $d$。同一对象可以用掉若干次重数。只沿固定指针转移不计区间。

上述常数和读法可以逐档指定，只要有统一的界。

**定理 1。** 对任意常数 $c_0>0$，存在 $c,C>0$ 使
$$
                  \mathbb E\sum_u e^{c(pw_u+g_u)}
                  \le C\,\mathbb E\left(L+\sum_u e^{c_0g_u}\right).    \tag{1}
$$
允许每条轴上有重合位置。各方向可以是不同的几何量，例如先在墙上找三道横线，再在其中一道横线上找对岸。

**证明。** 记沿轴的次数上界为 $a\ge1$。指定 $s\ge1$，$k=\lceil\exp(s/(128a))\rceil$。对 $p w_u\ge s,\ g_u<pw_u/8$ 的成功对象，若有一步闭区间内记录数超过 $k$，按重数相加，个数至多 $dL/k$。其余对象每步只须枚举两个方向前 $k$ 个表项。闭区间计入全部重合项，故可任意打破并列。读法数至多 $C_a L k^a$，每份至多供应 $d$ 次。固定小样本，每份读法的名单固定，$g_u$ 随机支配 $\operatorname{Bin}(w_u,p/4)$。低于 $pw_u/8$ 的概率至多 $e^{-s/32}$，不要求读法确实成功。再反向使用成功率，得到
$$
 \mathbb E\#\{u: pw_u\ge s,\ g_u<pw_u/8\}
 \le C_{a,d}\delta^{-1}\mathbb E L\,(1/k+k^a e^{-s/32}).
$$
另一部分直接用 $g_u$。取足够小的指数相加，得到 (1)。$\square$

<a id="depth"></a>

## 2　允许延长的条件

更一般地，固定一对样本时，可以给每份成功读法一个正整数秩 $b$。只需
$$
  \#\{\text{成功且 }b>k\}\le D L/k,\qquad
  \#\{\text{小样本可枚举的秩至多 }k\text{ 的读法}\}\le D L k^a.
$$
还要保持同一份枚举结果只供应常数次。原证明不变，多付 $D$。例如一条很长的单轴有序走法，若中间记录可从首尾及整个小表唯一算出，就只枚举末端。若 $D$ 在第 $j$ 档至多 $2^{C_1(j+1)}$，且
$$
 \mathbb E\left(L_j+\sum_{u\in\mathcal U_j}e^{c_0g_u}\right)\le C_2 N,
 \qquad \mathbb E|\mathcal U_j|\le C_2 N2^{-\beta j},\quad\beta>0 ,
$$
则仍有某个 $c'>0$ 使
$$
                   \mathbb E\sum_{j,u\in\mathcal U_j}
                              e^{c'(pw_u+g_u)}=O(N).            \tag{2}
$$
在对象与概率的联合测度上，用 Hölder 不等式，取 (1) 的 $\lambda$ 次幂和对象数的 $1-\lambda$ 次幂相乘，选 $0<\lambda<\beta/(\beta+C_1)$ 即可。若成功率倒数或重数上界也有这样的增长，合并到 $D$ 中。

只知道路径依次走过一长串交点，而下一站有任意多种可能，不能由这条结论略掉中间选择。

<a id="english"></a>

## English proof

Use 634. Given fixed data, eligible labels independently enter $G$ with probability $\theta\ge p/2$ and are then independently halved to $G'$. From the small sample compute ordered lists on named axes. A record can have positions on boundedly many axes and boundedly many fixed pointers. Let $L$ count records and positions. A large object has a list $J_u$, size $w_u$ and count $g_u$ in $G$.

Suppose each object, conditional on the large sample, has probability at least $\delta>0$ of being read as follows. Fix one reading per success. Start at a small record. In a bounded number of steps use fixed pointers or specify an axis and starting position from the data read so far and walk to a new record on that axis. All choices except positions have bounded branching. The complete reading determines the list from the small data, and is used at most $d$ times for each pair of samples. On each axis all closed intervals walked in the designated readings have depth at most $d$. Fixed pointers incur no interval.

**Theorem.** For every fixed $c_0>0$, some $c,C>0$ give
$$
  \mathbb E\sum_u e^{c(p w_u+g_u)}\le C\mathbb E(L+\sum_u e^{c_0g_u}).
$$
Indeed, with at most $a\ge1$ walks, put $k=\lceil\exp(s/(128a))\rceil$ at threshold $s\ge1$. At most $dL/k$ successes use an interval containing over $k$ records. For all others enumerate the first $k$ positions in either direction at every step, counting all ties in the closed interval. There are at most $C_a L k^a$ readings. Given the small sample, any fixed list with $p w\ge s$ has probability at most $e^{-s/32}$ of having fewer than $pw/8$ selected labels, since restoration has probability at least $p/4$. Thus the expected number with $p w_u\ge s$ and $g_u<pw_u/8$ is at most $C_{a,d}\delta^{-1}\mathbb E L(1/k+k^a e^{-s/32})$. This exponential tail and the given ghost moment prove the claim.

The same proof uses only a rank on successful readings with at most $DL/k$ successes of rank above $k$ and at most $DLk^a$ small-sample candidates of rank at most $k$, with bounded reuse. A long ordered traversal recoverable from its first and last records and the small data needs only the endpoint choice. The loss is a factor $D$. At level $j$ allow combined losses at most $2^{C_1(j+1)}$, a right-hand expectation before losses of $O(N)$ and expected object count $O(N2^{-\beta j})$ with $\beta>0$. Hölder on the joint counting and probability measure with exponent fraction $0<\lambda<\beta/(\beta+C_1)$ yields a summable exponential moment with exponent $\lambda c$. Arbitrary branching along a long path does require a bound on its number of readings.
