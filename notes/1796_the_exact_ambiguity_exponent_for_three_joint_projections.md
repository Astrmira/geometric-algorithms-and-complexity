# 1796　三组联合读数的精确歧义指数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [六对的范围](1790_a_sharp_two_parameter_region_for_translations_with_six_cross_pair_bounds.md#main) · [八个边缘](1795_two_cross_pairs_and_the_missing_term_for_a_variable_translated_position.md#main) · [核验](../experiments/handbook_20261223/two_cross_pairs_and_three_joint_projections.py) · [English proof](#english)

<a id="main"></a>

沿用 1795 的 $\mathcal X=(A,X_1,X_2,X_3),\ D=A-V,\ Y_i=X_i-V$ 以及
$$
       F=\sum X_i-A,\quad W=\sum Y_i+V,\quad T=(V,Y_1,Y_2,Y_3).
$$
现在只给出三组联合读数 $P_i=(X_i,Y_j,Y_k)$，以及 $A,D$ 的预算，其中 $i,j,k$ 两两不同。设
$$
   Q=\tfrac13\left(H(A)+2H(D)+\sum_i H(P_i)\right),\quad
   h=H(V\mid\mathcal X),\quad d=H(\mathcal X\mid F).
$$

**定理。** 对 $\beta,c,\theta\ge0$，以下不等式对每个有限支撑的交换群联合律成立，
$$
      H(F)+\beta h+cd\le Q+\theta H(V\mid W,A),                       \tag{1}
$$
当且仅当
$$
                 \boxed{\displaystyle
         \beta\le1,\qquad c\le2/3,\qquad\theta\ge1/3.}                 \tag{2}
$$
只取整数律也有同一范围。即使 $F$ 区分全部行、每条记录只有一种平移，$\theta$ 也不能减小。这里右边把正号边缘合成了联合熵。将每个 $H(P_i)$ 换成三个边缘熵之和会增大预算，以下反例没有否定八个边缘的无修正界。

## 1　恢复和计数

令 $J=H(T,D)$，定义
$$
 \Delta=\sum_{i=1}^3 H(Y_j,Y_k\mid W)-2H(Y_1,Y_2,Y_3\mid W)\ge0.
$$
这是条件熵的两重覆盖界，按同一次序展开，少给条件只会增加熵。由于 $P_i$ 与 $(W,Y_j,Y_k)$ 互相确定，$(W,Y_1,Y_2,Y_3)$ 又与 $T$ 互相确定，故
$$
             \sum H(P_i)=H(W)+2H(T)+\Delta .
$$
把 $H(W)$ 与 $H(A)$ 合并，两份 $H(T)$ 与 $H(D)$ 分别合并。用 $F=W+2V-A$，得到恒等式
$$
 \begin{aligned}
  3Q+H(V\mid W,A)
    &= H(F,A,V)+2J+I(W;A)+2I(T;D)+\Delta\\
    &= 3H(F,A,V)+2H(\mathcal X\mid F,A,V)
                                  +I(W;A)+2I(T;D)+\Delta.           \tag{3}
 \end{aligned}
$$
因 $H(F,A,V)\ge H(F)+h$ 且 $J=H(F)+d+h$，得充分性。

对有限的允许行，记 $K_E$ 为读数 $E$ 的值数，$n_{fav}$ 为给定 $(F,A,V)=(f,a,v)$ 的行数。记
$$
       L_{wa}=|\{v:n_{w+2v-a,a,v}>0\}|,\qquad
       \mathcal B=\left(K_A K_D^2\prod_i K_{P_i}\right)^{1/3}.
$$
则
$$
  \boxed{\displaystyle
       \sum_{f,a,v:n_{fav}>0}
            \frac{n_{fav}^{2/3}}{L_{f+a-2v,a}^{\,1/3}}\le\mathcal B.}          \tag{4}
$$
按和式各项抽 $(f,a,v)$，条件均匀抽行，在 (3) 中用 $H(V\mid W,A)\le\mathbb E\log L_{WA}$ 即得。也可直接按 $(w,a)$ 分组，用 $n_{wa}=\sum_v n_{w+2v-a,a,v}$ 得 $\sum_{w,a}n_{wa}^{2/3}\le\mathcal B$，组内用 Hölder 就是 (4)。

若整数表中 $F$ 决定 $\mathcal X$，并且允许的 $(T,D)$ 为直积，则 $L_{wa}=1$ 对每个非空组成立。确实取同 $W,A$ 的两行，平移为 $v,v'$。交换两个 $D$ 后仍是允许行，主码同为 $W+v+v'-A$，故两行的三个原正号槽相同。再由 $W=\sum X_i-2V$ 得 $v=v'$。更一般地，若允许集由 $b$ 个这样的矩形覆盖，$L_{wa}\le b$。故主码区分记录时，总行数至多 $b^{1/3}\mathcal B$。这里矩形只须在给定允许集内。

## 2　两个无歧义例子

以下熵取二进单位，所有区间变量独立均匀。

* 固定 $X_i=0$，取 $D,V\in[1,N]$。则 $A=D+V,\ W=-2V$，歧义为零。$H(F)=\log N+O(1),\ h=\log N+O(1)$，$d=0$，$Q=2\log N+O(1)$，所以 $\beta\le1$。
* 取 $W=D=0$，三个 $Y_i$ 在 $[1,N]$ 上，$V=-\sum Y_i$。则 $F=A=V$，歧义和 $h$ 都为零。$H(F)=\log N+O(1)$，$d=2\log N+O(1)$。每个 $P_i$ 等价于另外两个 $Y$，故 $Q=\tfrac73\log N+O(1)$，有 $c\le2/3$。同例也迫使 (4) 的分子指数至多 $2/3$。

## 3　互信息有界，歧义仍可无界

熵用二进单位。取大整数 $m$，$n=4m^2,\ k=n/2+m$。取 $[n]$ 的子集族 $\mathcal I$，各元素大小 $\ell$ 均在 $[k+2,k+m+1]$。可取一个 $k\times n$ 二进矩阵 $B$，使至少半数 $I\in\mathcal I$ 同时满足
$$
           \operatorname{rank} B_I=k,\qquad
           \operatorname{rank} B_{I^c}=n-\ell
                   \quad\text{在 }\mathbb F_2\text{ 上}.              \tag{5}
$$
下标指选取的列。事实上独立等概率填零一。对非零行组合和非零列组合分别求并，两种失败概率至多为 $2^{k-\ell}$ 和 $2^{n-\ell-k}$，和小于 $1/2$。取期望即可。保留全部满足 (5) 的 $I$，记其族为 $\mathcal G$。

遍历每个 $I\in\mathcal G$ 及每个 $k$ 位二进词 $b$。先取 $v=bB$ 的模二结果，再将 $v$ 在 $I$ 内的位翻转得到 $d'$。以下加减全部在整数向量中作。令
$$
       V=v,\quad D=d',\quad Y_1=-V,\quad Y_2=Y_3=0 .
$$
这时 $W=0,\ F=V-D,\ A=V+D$，$P_1$ 固定，另外两个 $P_i$ 都与 $V$ 等价。十进位线性压缩保留涉及的全部差别。差 $F$ 恢复 $I$ 及 $v_I$，由 (5) 恢复 $b$，故 $F$ 区分全部 $N=2^k|\mathcal G|$ 行。和 $A$ 恢复 $I$ 及 $v_{I^c}$，由另一条秩条件，正好有
$$
                  L_{0a}=2^{k+\ell-n}                                \tag{6}
$$
个可能的平移，各对应一行。

先取整个大小区间的所有子集。此时 $|\mathcal G|\gtrsim2^n$。确实由 Stirling 公式，每个大小离 $n/2$ 至多 $2m+1$，各有 $\gtrsim2^n/m$ 个子集。均匀抽行，有 $h=d=I(W;A)=\Delta=0$，且
$$
          I(T;D)=I(V;D)\le k+n-\log N=O(1),\qquad
          H(V\mid W,A)=\mathbb E(k+|I|-n)\ge2m+2 .
$$
由 (3)，若 (1) 成立则 $(1-3\theta)H(V\mid W,A)\le2I(T;D)$，强制 $\theta\ge1/3$。

还可让互信息趋零。在概率 $m^{-1/2}$ 下用上表，余下取一条固定行。给 $V,D$ 各附一个相同的额外坐标以记录所用分支，保持 $Y_1=-V,\ Y_2=Y_3=0$。为让差也恢复分支，在新增坐标上改用分支位及其相反数分别作为 $V,D$。于是 $I(T;D)$ 至多为分支熵加 $O(m^{-1/2})$，而 $H(V\mid W,A)\ge m^{-1/2}(2m+2)$，主码仍单射。

最后单取 $\ell=k+2$ 的所有子集来构造 (5)。此时 $|\mathcal G|\gtrsim 2^n/m$，$L=2^{2m+2}$ 对所有非空组相同，$K_A=N/L$。非零 $n_{fav}$ 都为一。因此 (4) 的分母幂改成 $\theta$ 必须有
$$
        N^3/L^{3\theta}\le\mathcal B^3
        \le (N/L)2^{2n+2k}\lesssim (N^3/L)m^2.
$$
故 (4) 的分母幂也至少为 $1/3$。$\square$

---

<a id="english"></a>

# The exact ambiguity exponent for three joint projections

As in 1795, let $\mathcal X=(A,X_1,X_2,X_3)$, $D=A-V$, $Y_i=X_i-V$, $F=\sum X_i-A$, $W=\sum Y_i+V$ and $T=(V,Y_1,Y_2,Y_3)$. For distinct $i,j,k$ put $P_i=(X_i,Y_j,Y_k)$ and define
$$
 Q=\tfrac13\left(H(A)+2H(D)+\sum_i H(P_i)\right),\quad
 h=H(V\mid\mathcal X),\qquad d=H(\mathcal X\mid F).
$$
For nonnegative $\beta,c,\theta$, the inequality
$$
                H(F)+\beta h+cd\le Q+\theta H(V\mid W,A)
$$
holds for every finitely supported law in an abelian group if and only if
$$
                    \beta\le1,\qquad c\le2/3,\qquad\theta\ge1/3 .
$$
The same region holds over the integers. The restriction on $\theta$ persists when $F$ identifies the entire row. Separating the three entries of every $P_i$ into marginals can increase the budget. Our example leaves open the corresponding question for eight marginals.

Put $J=H(T,D)$ and
$$
 \Delta=\sum_i H(Y_j,Y_k\mid W)-2H(Y_1,Y_2,Y_3\mid W)\ge0.
$$
The inequality follows by the chain rule with fewer conditioning variables in each pair. Since $P_i$ is equivalent to $(W,Y_j,Y_k)$ and $T$ to $(W,Y_1,Y_2,Y_3)$, we have $\sum H(P_i)=H(W)+2H(T)+\Delta$. Pairing $W$ with $A$ and $T$ with $D$ and using $F=W+2V-A$ gives
$$
 \begin{aligned}
 3Q+H(V\mid W,A)
    &=H(F,A,V)+2J+I(W;A)+2I(T;D)+\Delta\\
    &=3H(F,A,V)+2H(\mathcal X\mid F,A,V)+I(W;A)+2I(T;D)+\Delta .
 \end{aligned}
$$
This proves sufficiency since $H(F,A,V)\ge H(F)+h$ and $J=H(F)+h+d$.

For a finite set of allowed rows let $n_{fav}$ count the rows with $(F,A,V)=(f,a,v)$ and $K_E$ count values of $E$. Set $L_{wa}=|\{v:n_{w+2v-a,a,v}>0\}|$. Then
$$
   \sum_{f,a,v:n_{fav}>0}\frac{n_{fav}^{2/3}}{L_{f+a-2v,a}^{1/3}}
     \le \mathcal B=\left(K_A K_D^2\prod_i K_{P_i}\right)^{1/3}.
$$
Sample $(f,a,v)$ proportionally to its summand, choose a row uniformly in the class and use $H(V\mid W,A)\le\mathbb E\log L_{WA}$. Equivalently apply Hölder within each $(w,a)$ to the bound $\sum_{w,a} n_{wa}^{2/3}\le\mathcal B$ obtained from the same identity.

Over the integers assume $F$ determines $\mathcal X$ and the allowed $(T,D)$ form a product. Two rows agreeing in $W,A$ have translations $v,v'$. Swapping their $D$ values produces allowed rows with the same output $W+v+v'-A$. Hence the three original positive slots agree. Since $W=\sum X_i-2V$, this forces $v=v'$. A cover by $b$ rectangles contained in the allowed set thus gives $L_{wa}\le b$ and a total row count at most $b^{1/3}\mathcal B$.

For necessity use base two. With $X_i=0$ and $D,V$ independent uniform on $[1,N]$, we have $W=-2V$ and no ambiguity. Both $H(F)$ and $h$ are $\log N+O(1)$, while $Q=2\log N+O(1)$. Hence $\beta\le1$. With $W=D=0$ and three independent uniform $Y_i$ on $[1,N]$, we have $F=A=V=-\sum Y_i$. The ambiguity and $h$ vanish, $H(F)=\log N+O(1)$, $d=2\log N+O(1)$ and $Q=\tfrac73\log N+O(1)$. This forces $c\le2/3$ and the same upper bound on the numerator exponent in the counting inequality.

For the last constraint take large $m$ and put $n=4m^2$, $k=n/2+m$. Let $\mathcal I$ be a family of subsets of $[n]$ whose sizes $\ell$ lie in $[k+2,k+m+1]$. There exists a binary $k\times n$ matrix $B$ such that at least half the sets $I$ satisfy both
$$
        \operatorname{rank} B_I=k,\qquad
        \operatorname{rank} B_{I^c}=n-\ell
                          \quad\text{over }\mathbb F_2 .
$$
Subscripts select columns. For independent fair entries, union bounds over nonzero row and column combinations give failure probabilities at most $2^{k-\ell}$ and $2^{n-\ell-k}$, with sum below $1/2$. Fix such a matrix and keep the family $\mathcal G$ of good sets.

For each good $I$ and binary $k$-word $b$, take $v=bB$ over $\mathbb F_2$ and flip its bits in $I$ to obtain $d'$. All subsequent arithmetic is over the integers. Set $V=v$, $D=d'$, $Y_1=-V$ and $Y_2=Y_3=0$. Then $W=0$, $F=V-D$, $A=V+D$, $P_1$ is constant and the other two projections are equivalent to $V$. Encoding in base ten preserves all required distinctions. The difference recovers $I$ and $v_I$, hence $b$ by the first rank condition. The sum recovers $I$ and $v_{I^c}$, giving exactly $2^{k+\ell-n}$ possible translations by the second condition. Each corresponds to a single row.

First take all subsets in the given size range. Each of the $m$ sizes is within $2m+1$ of $n/2$, so Stirling gives $\gtrsim2^n/m$ subsets of each size. Thus $|\mathcal G|\gtrsim2^n$. Under the uniform law on the $N=2^k|\mathcal G|$ rows, $h=d=I(W;A)=\Delta=0$ and
$$
 I(T;D)=I(V;D)\le k+n-\log N=O(1),\qquad
 H(V\mid W,A)=\mathbb E(k+|I|-n)\ge2m+2 .
$$
The identity requires $(1-3\theta)H(V\mid W,A)\le2I(T;D)$, proving $\theta\ge1/3$.

One can even make the mutual information tend to zero. Use this table with probability $m^{-1/2}$ and otherwise a fixed row. Append the branch bit to $V$ and its negative to $D$, retaining $Y_1=-V$ and $Y_2=Y_3=0$. The difference identifies the branch. The new mutual information is bounded by the branch entropy plus $O(m^{-1/2})$, while the ambiguity is at least $m^{-1/2}(2m+2)$.

Finally take only subsets of size $k+2$ in the construction. Now $|\mathcal G|\gtrsim2^n/m$, all nonempty groups have $L=2^{2m+2}$ and $K_A=N/L$. Every positive $n_{fav}$ is one. Thus a denominator power $\theta$ in the counting form would imply
$$
           N^3/L^{3\theta}\le\mathcal B^3
            \le (N/L)2^{2n+2k}\lesssim(N^3/L)m^2,
$$
again forcing $\theta\ge1/3$. $\square$
