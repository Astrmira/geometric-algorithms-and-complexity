# 1731　交替链的位移、加法能量与互异移位

2026-12-26 UTC · 手册第 2 问 · [一步估计](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [末两步](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main) · [维数推论](1732_additive_constraints_on_projective_denominators_near_the_dimension_threshold.md#main) · [有限核对](../experiments/handbook_20261223/denominator_walk_energy.py) · [English proof](#english)

<a id="main"></a>

设 $\mathcal D$ 是交换群中大小为 $b$ 的有限集。记 $r_k(z)$ 为交替和 $D_1-D_2+D_3-\cdots=z$ 在 $\mathcal D^k$ 中的表示数，允许重复，并置
$$
       S_k=|\{z:r_k(z)>0\}|,\qquad E_k=\sum_z r_k(z)^2 .
$$
交换等式两侧的负号项，$E_k$ 也就是两个有序 $k$ 项正和相等的解数。

有 $N$ 个标号，每个标号给 $t$ 对 $(B,D)$，其中 $D\in\mathcal D$ 在同一标号内互异。$B-D$ 确定标号，允许一个标号给不同的差。$B$ 和 $C=B+D$ 各至多有 $M$ 种取值。记 $P=Nt$。以下均用二进对数。

**定理 1。** 对 $k\ge2$ 有
$$
 N^{k-1}P^{k^2-1}\le M^{k^2+k-2} b^{k^2-2} S_k,\qquad
           NP^{k^2+2k}\le M^{k^2+2k+2} b^{k^2} E_k .              \tag{1}
$$
另对 $2\le k\le4$，置 $r=6-k,\ K=40-k^2$，则
$$
                       N^r P^K\le M^{r+K+1} b^{K-2k} E_k.          \tag{2}
$$

**证明。** 均匀取一对，记 $a=H(B-D)\ge\log N$，$J=H(B,C)=\log P$，$m=\log M,l=\log b,c=m+l-J$。从 $C$ 的边际分布开始交替按 $B\mid C$ 和 $C\mid B$ 走，位置记为 $X_i$。写
$$
 h_i=H(X_i-X_0),\qquad e_i=I(X_i-X_0;X_i).
$$
用 $U_i$ 记前 $i$ 步按边定向的移位串，每一项均为相应边上的 $C-B$。由逆链的条件熵和数据处理，
$$
 H(U_i\mid X_i)\ge i(J-m),\qquad H(U_i)\ge i(J-m)+e_i,\qquad
                  e_i\le ic,\qquad h_i\le m+e_i .                  \tag{3}
$$
给定位移再独立抽取一次该串，两个串合计熵为 $2H(U_i)-h_i$，支撑至多 $E_i$。所以
$$
    h_i-2e_i\ge2i(J-m)-\log E_i,\qquad h_i\le\log S_i .             \tag{4}
$$
这里保留 $2e_i$，使它和接下来一步的同一项抵消。

[1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) 的一步式为
$$
                      a-m\le h_{i+1}-h_i+c+2e_i .                  \tag{5}
$$
先取 $l=H(D)$，从第一步加到 $k-1$ 得
$$
           h_k\ge l+(k-1)(a-m)-(k^2-1)c.                          \tag{6}
$$
把 $l$ 提到 $\log b$ 时右端不增。用 (4) 的上界得 (1) 第一式。用 (5) 的 $i=k$、(3) 的 $h_{k+1}\le m+(k+1)c$ 及 (4) 的下界得
$$
        a-m+2k(J-m)\le m+(k+2)c+\log E_k,
$$
即 (1) 第二式。

为证明 (2)，在 [1723，式 (3)](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main) 中用 $j=4$。其中 $F=J+h_4-e_4$，因该段两端边际相同。保留这个等式得 $a+h_4\le P_0+2c+2e_4$，$P_0$ 是该篇的联合熵 $P$。另一式为 $a+P_0\le3m+14c$。相加得
$$
               h_4-2e_4\le m-2(a-m)+16c .
$$
从 $4$ 退到 $k$，每次由 (5) 和 $e_{i+1}\le(i+1)c$ 得
$$
       h_i-2e_i\le h_{i+1}-2e_{i+1}-(a-m)+(2i+3)c .
$$
故 $h_k-2e_k\le m-r(a-m)+(K-2k)c$。代 (4) 即得 (2)。$\square$

## 2　短和唯一时的路径估计

假设 $\mathcal D$ 的两个 $k$ 项正和相等必为同一多重集，通常称为 $B_k$ 集。这里 $k\ge2$。任给一个交替和值，所有项互异的表示数至多
$$
                        \lceil k/2\rceil!\lfloor k/2\rfloor! .     \tag{7}
$$
事实上，移项后由多重集相等，第一串的奇位项不能被本串偶位项抵消，故全在第二串奇位，偶位同理。

**定理 2。** 一致地有 $P\ll k M^{1+1/k}$。另对每个固定 $k$ 有
$$
                 N P^{3k+2}\le C_k M^{3k+4} b^{2k+2} .             \tag{8}
$$

**证明。** 在 $B,C$ 两侧把每对画成标有 $D$ 的边。每个端点处每种标记至多一次。反复删度小于 $P/(4M)$ 的点，至少留一半边。若 $P/(4M)\ge2k$，从固定顶点出发逐步避开已用标记，长 $k$ 的路至少有 $(P/(8M))^k$ 条。允许重复顶点。终点确定交替和，标记串和起点确定整条路。由 (7) 总数至多 $M k!$，即得第一断言。较小 $P$ 直接满足它。

用所余边的均匀分布重做 (3) 和 (5)。现在 $a\ge\log(N/2)$，因为一个标号至多含 $t$ 条边。$J\ge\log(P/2)$。若 $P\le C_k' M(1+\log b)$，则由 $N\le P$ 及 $(1+\log b)^{3k+3}\ll_k M$ 直接得 (8)。这一步可先丢掉未用移位，使 $b\le M^2$，最后恢复原上界。否则每步在当前顶点均匀取邻边，故出现标记重复的概率至多 $4k^2 M/P$。给定位移后，分是否重复两类，用 (7) 和平凡的 $b^k$ 种可能性得
$$
                   H(U_k\mid X_k-X_0)\le O_k(1).
$$
所以 $h_k\ge k(J-m)+e_k-O_k(1)$。由 (5) 和 $h_{k+1}\le m+(k+1)c$，
$$
       a-m+k(J-m)\le m+(k+2)c+e_k+O_k(1)
                        \le m+(2k+2)c+O_k(1).
$$
整理得 (8)。$\square$

<a id="english"></a>

# Displacement support, energy and distinct shifts in alternating chains

For a finite subset $\mathcal D$ of an abelian group with $b$ elements write $r_k(z)$ for the number of representations $D_1-D_2+D_3-\cdots=z$ in $\mathcal D^k$, repetitions allowed. Put
$$
        S_k=|\{z:r_k(z)>0\}|,\qquad E_k=\sum_z r_k(z)^2 .
$$
Exchanging the negative terms between the two sides also counts $E_k$ as equal pairs of ordered $k$-term positive sums.

Each of $N$ labels gives $t$ pairs $(B,D)$ with $D\in\mathcal D$ distinct within the label. The difference $B-D$ determines the label, which may allow several differences. Both $B$ and $C=B+D$ take at most $M$ values each. Put $P=Nt$ and use binary logarithms.

**Theorem 1.** For $k\ge2$,
$$
 N^{k-1}P^{k^2-1}\le M^{k^2+k-2} b^{k^2-2} S_k,\qquad
           NP^{k^2+2k}\le M^{k^2+2k+2} b^{k^2} E_k .              \tag{1}
$$
For $2\le k\le4$ put $r=6-k,\ K=40-k^2$. Then also
$$
                        N^r P^K\le M^{r+K+1} b^{K-2k} E_k.          \tag{2}
$$

**Proof.** Sample a uniform pair. Write $a=H(B-D)\ge\log N$, $J=H(B,C)=\log P$, $m=\log M,l=\log b,c=m+l-J$. Start with marginal $C$ and alternate the transitions $B\mid C,C\mid B$. At positions $X_i$ define
$$
 h_i=H(X_i-X_0),\qquad e_i=I(X_i-X_0;X_i).
$$
Let $U_i$ be the string of the first $i$ edge shifts, each oriented as $C-B$. The reversed path and data processing give
$$
 H(U_i\mid X_i)\ge i(J-m),\qquad H(U_i)\ge i(J-m)+e_i,\qquad
                  e_i\le ic,\qquad h_i\le m+e_i .                  \tag{3}
$$
Resample the string independently given its displacement. The pair of strings has entropy $2H(U_i)-h_i$ on at most $E_i$ possibilities. Hence
$$
    h_i-2e_i\ge2i(J-m)-\log E_i,\qquad h_i\le\log S_i .             \tag{4}
$$
Retaining $2e_i$ permits cancellation at the following step.

The one-step inequality of [1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english) is
$$
                      a-m\le h_{i+1}-h_i+c+2e_i .                  \tag{5}
$$
First using $l=H(D)$, sum through $k-1$ to get
$$
           h_k\ge l+(k-1)(a-m)-(k^2-1)c.                          \tag{6}
$$
Increasing $l$ to $\log b$ can only decrease the right side. The upper bound of (4) proves the first part of (1). At $i=k$ use (5), $h_{k+1}\le m+(k+1)c$ and the lower bound of (4) to get $a-m+2k(J-m)\le m+(k+2)c+\log E_k$, proving the second part.

In [1723, equation (3)](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english) take $j=4$. There $F=J+h_4-e_4$ because the two end marginals agree. Keeping this identity gives $a+h_4\le P_0+2c+2e_4$ where $P_0$ is the joint entropy denoted by $P$ there. The other inequality is $a+P_0\le3m+14c$. Thus
$$
                h_4-2e_4\le m-2(a-m)+16c .
$$
Going back from $4$ to $k$, use (5) and $e_{i+1}\le(i+1)c$ at each step to obtain
$$
       h_i-2e_i\le h_{i+1}-2e_{i+1}-(a-m)+(2i+3)c .
$$
Hence $h_k-2e_k\le m-r(a-m)+(K-2k)c$. Substitution of (4) proves (2). $\square$

**Theorem 2.** Suppose $\mathcal D$ is a $B_k$ set for some $k\ge2$, so equal $k$-term positive sums have identical multisets. Uniformly $P\ll k M^{1+1/k}$. For each fixed $k$ also
$$
                  N P^{3k+2}\le C_k M^{3k+4} b^{2k+2} .            \tag{8}
$$

**Proof.** The number of representations of any prescribed alternating sum by distinct terms is at most
$$
                       \lceil k/2\rceil!\lfloor k/2\rfloor! .       \tag{7}
$$
Indeed, move negative terms to the other side. Every odd-position term of the first string must occur in an odd position of the second string since it cannot cancel against its own even positions. Likewise for even positions.

Draw the bipartite graph on $B,C$ with shifts as edge colors. Each color occurs at most once per vertex. Peel below degree $P/(4M)$, retaining at least half the edges. For $P/(4M)\ge2k$, from a fixed remaining vertex avoid all previously used colors. There are at least $(P/(8M))^k$ such walks of length $k$, allowing vertex repetitions. The endpoint determines the alternating sum and the color string determines the walk. By (7) there are at most $Mk!$ walks. This proves the first assertion, immediate also for smaller $P$.

Use the uniform surviving edge law in (3) and (5), so $a\ge\log(N/2)$ by the $t$ cap and $J\ge\log(P/2)$. Discard unused shifts first so $b\le M^2$, restoring the original bound at the end. When $P\le C_k'M(1+\log b)$ use $N\le P$ and $(1+\log b)^{3k+3}\ll_k M$ to obtain (8). Otherwise each transition uses a uniform incident edge so the probability of repeating a color is at most $4k^2 M/P$. Given the displacement, split according to whether any color repeats. By (7) and the trivial $b^k$ bound in the exceptional case, $H(U_k\mid X_k-X_0)\le O_k(1)$. Thus $h_k\ge k(J-m)+e_k-O_k(1)$. By (5) and $h_{k+1}\le m+(k+1)c$,
$$
      a-m+k(J-m)\le m+(k+2)c+e_k+O_k(1)
                       \le m+(2k+2)c+O_k(1).
$$
This gives (8). $\square$
