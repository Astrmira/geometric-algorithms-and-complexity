# 1980　三个方向共用一次读数，就能用两条固定参考线消去它

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [换点路径](1979_one_short_resampling_sequence_for_all_rich_directions.md#main) · [整数坐标的应用](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) · [有限核验](../experiments/handbook_20261223/block_resampling_and_subword_recovery.py) · [English proof](#english)

<a id="main"></a>

## 1　不必知道共同读数的坐标

在实向量空间 $V$ 中取有限多个两两不平行的非零向量 $v_i$。给线性映射 $D:\mathbb R^b\to V$，允许 $b=0$，记
$$
        G(D,M)=D\big([-M,M]^b\cap\mathbb Z^b\big),\quad M\ge1 .
$$
给概率空间 $(\Omega,\mu)$ 和 $m$ 个任意的向量值函数 $S_l$。每个 $i$ 有概率至少 $\beta>0$ 的事件 $E_i$。在此事件上可选 $l_i\in[m]$、实数 $t_i$ 以及向量 $c_i$，满足
$$
                    t_i v_i-S_{l_i}-c_i\in G(D,M).                   \tag{1}
$$
$c_i$ 的备选表按 $i$ 各自固定，大小至多 $Q$。只要求对每个 $i$ 和每个实数 $t$ 有
$$
                       \mu(E_i\cap\{t_i=t\})\le 1/q .                \tag{2}
$$
所有选择可测。不同下标的时刻、函数编号和偏移可以任意相关。

**定理。** 令 $\gamma=\beta/m,\ \alpha=\gamma^2/2$。若
$$
                        Q^3/q<\alpha^2/2,                           \tag{3}
$$
有一个共同的实矩阵 $U$，列数 $O_\gamma(b+1)$，每个方向都满足
$$
               \lambda_i v_i\in G(U,2M),\qquad \lambda_i\ne0 .      \tag{4}
$$
更具体地，除 $O_\gamma(1)$ 个方向外，每个 $i$ 能取至少 $\alpha^2 q/(2Q^3)$ 个不同时刻，任两个之差乘 $v_i$ 都在 $G(U,2M)$。

<a id="pairs"></a>

## 2　选常数对参考方向

增添一个在 $[m]$ 均匀的独立下标 $l$，改用事件 $A_i=E_i\cap\{l=l_i\}$，概率至少 $\gamma$。在同一事件交中，共同读数就是 $S_l$，(2) 的上界仍然可用。

若一批事件各有概率至少 $a$，两两交的概率都小于 $a^2/2$，则批大小至多 $2/a^2$。确实，设大小为 $n$，包含给定结果的事件数为 $Z$，则
$$
              n^2a^2\le\mathbb E Z^2\le n+n(n-1)a^2/2.
$$
在余下事件中选一对 $A_j,A_k$，使交 $F$ 的概率至少 $\alpha$。将所有满足 $\Pr(A_i\cap F)\ge\alpha^2/2$ 的下标交给这一对并移出，包括 $j,k$。继续到选不出为止。不同次选的 $F$ 两两交的概率小于 $\alpha^2/2$，所以只选了至多 $2/\alpha^2$ 对，末尾余下至多 $2/\gamma^2$ 个下标。

<a id="recover"></a>

## 3　同一次取差消去三个偏移

给交给 $(j,k)$ 的下标 $i$。在三事件交中，固定三个偏移 $c_i,c_j,c_k$ 的一组值，仍可保留至少 $\alpha^2/(2Q^3)$ 的概率。由 (2)、(3) 至少出现两个不同的 $t_i$。取其中任两份记录，用 $\Delta$ 表示同一次相减。记 $X=(\Delta t_i)v_i$。由 (1) 可写
$$
     A=X-(\Delta t_j)v_j=D(a_i-a_j),\qquad
     B=X-(\Delta t_k)v_k=D(a_i-a_k),\quad
                   \|a_i\|_\infty,\|a_j\|_\infty,\|a_k\|_\infty\le2M ,
$$
其中三个 $a$ 都是整向量。取一个固定的线性形式 $f$ 使 $f(v_j)=1,f(v_k)=0$，置 $Tz=f(z)v_j$。则
$$
  X=A+T(B-A)=D a_i-(I-T)D a_j-TD a_k.                              \tag{5}
$$
因此添入三批列 $D,(I-T)D,TD$ 即可，负号放入系数。各对分别这样做，末尾未交出去的下标各加一列 $v_i$。这证明 (4) 及较强结论。$\square$

同一对参考方向可以处理它们张成的平面内或平面外的任意方向。即使 $i=j$，也允许把 (5) 用在相同的两份事件上。若 $b=0$，(5) 会给 $X=0$，故这时只有 $O_\gamma(1)$ 个方向。

---

<a id="english"></a>

## Removing a shared reading using two fixed reference directions

Let $v_i$ be finitely many pairwise nonparallel nonzero vectors in a real vector space $V$. Write $G(D,M)=D([-M,M]^b\cap\mathbb Z^b)$ for a linear map $D:\mathbb R^b\to V$, allowing $b=0$ and taking $M\ge1$. On a probability space let $S_1,\ldots,S_m$ be arbitrary vector-valued functions. For each $i$ there is an event $E_i$ of probability at least $\beta>0$ on which
$$
                     t_i v_i-S_{l_i}-c_i\in G(D,M).
$$
Here $l_i\in[m]$, the vector $c_i$ belongs to a fixed list of size at most $Q$ for that $i$, and $\Pr(E_i,\ t_i=t)\le1/q$ for every real $t$. All choices are measurable and arbitrary dependence is allowed.

**Theorem.** Put $\gamma=\beta/m,\ \alpha=\gamma^2/2$. If $Q^3/q<\alpha^2/2$, a common matrix $U$ with $O_\gamma(b+1)$ columns represents a nonzero multiple of every direction in $G(U,2M)$. Except for $O_\gamma(1)$ directions, each $i$ has at least $\alpha^2 q/(2Q^3)$ distinct times whose pairwise differences times $v_i$ all belong to $G(U,2M)$.

**Proof.** Add an independent uniform $l\in[m]$ and put $A_i=E_i\cap\{l=l_i\}$. Each has probability at least $\gamma$. At an intersection the reading is the same $S_l$, and the bound on time atoms still holds. At most $2/a^2$ events of probability at least $a$ can have every pair intersection of probability less than $a^2/2$. Indeed, for $n$ such events and $Z$ their number occurring, $n^2a^2\le\mathbb E Z^2\le n+n(n-1)a^2/2$.

Choose among remaining events a pair $A_j,A_k$ with intersection $F$ of probability at least $\alpha$. Assign to this pair and remove all $i$ with $\Pr(A_i\cap F)\ge\alpha^2/2$, including $j,k$. Repeat while possible. The chosen intersections $F$ meet pairwise in probability less than $\alpha^2/2$. Hence there are at most $2/\alpha^2$ pairs and at most $2/\gamma^2$ leftover indices.

For an assigned $i$ fix the three offsets on a part of the triple intersection of probability at least $\alpha^2/(2Q^3)$. This yields the stated number of distinct $t_i$, strictly greater than one. Take any two records there, write $\Delta$ for their difference and $X=(\Delta t_i)v_i$. The shared readings cancel to give
$$
 A=X-(\Delta t_j)v_j=D(a_i-a_j),\qquad
 B=X-(\Delta t_k)v_k=D(a_i-a_k),
$$
where all three integer vectors have norm at most $2M$ in $\ell_\infty$. Choose a fixed linear form $f$ with $f(v_j)=1,\ f(v_k)=0$ and set $Tz=f(z)v_j$. Then
$$
               X=A+T(B-A)=D a_i-(I-T)D a_j-TD a_k .
$$
Use the three sets of columns $D,(I-T)D,TD$ for this pair, and one column $v_i$ for each leftover index. This also works within the plane spanned by the reference directions and for $i=j$ or $i=k$. When $b=0$ the formula forces $X=0$, so only boundedly many directions can occur. $\square$
