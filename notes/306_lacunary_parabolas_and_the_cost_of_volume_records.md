# 306　稀疏抛物线上的体积档费用可以远大于实际弱网

2026-12-17 · [English proof](#english) · [条件重抽逆定理](305_fractional_weights_and_local_inverse_theorems_for_sections.md#main) · [平面下界](293_four_direction_indices_in_planar_weak_nets.md#main) · [有理数复算](../experiments/verify_section_volume_records.py)

<a id="main"></a>

## 1　同一份样本上的两种尺度

在平面取 $P=\{(x_i,x_i^2):x_i=16^i,\ 1\le i\le n\}$，$n\ge12$。在 [305 (4)](305_fractional_weights_and_local_inverse_theorems_for_sections.md#program) 中取 $Q=P$，$6\le s\le n$、$0<\epsilon\le1/100$，第二种比值的分母用全局最大面积。记可行的最小 $T$ 为 $T_*$，即最少位移总权除以 $n$，不计固定次数的重复平移。

**命题。** 有
$$
                          T_*=\Theta(ns).                         \tag{1}
$$
另一方面当 $R=n/s\ge2$，仅取全表就有 $f(P,R)/R\le s$。所以有限规划刻画的是这一种用体积档分配权的充分证明方式。它与真正弱网之间没有常数倍逆向估计。

## 2　每个中间点都有很多独立费用

对 $p<r<q<n$，Vandermonde 行列式给
$$
 \begin{aligned}
  V(p,q,r)&=(x_q-x_p)(x_q-x_r)(x_r-x_p),\\
  B(p,q)&=(x_q-x_p)(x_n-x_p)(x_n-x_q).
 \end{aligned}
$$
第二式由 $x_n$ 最优得到。横坐标在 $x_q$ 以下的候选，后两个差的乘积绝对值至多 $x_q^2$，在 $x_q$ 以上则随横坐标递增。

任意两个不同正横坐标之差的绝对值在较大者的 $[15/16,1)$ 倍。故
$$
 (15/16)^2\,16^{q+r-2n}
       \le V(p,q,r)/B(p,q)\le(16/15)^2\,16^{q+r-2n}.
$$
固定 $r$，不同 $q$ 对应的 $b$ 档不相交，即使 $p$ 不同。固定 $(p,q)$，$V(p,q,r)$ 在 $16^{2q+r}$ 的 $[(15/16)^3,1)$ 倍内。换成 $u<p$，指数变成 $2q+p$。换成 $u>q$，指数变成 $2u+q$。以另一中间点 $u$ 替换，指数变成 $2q+u$。因此正体积中只有 $r$ 自己能在第二种比值上回到当前档。对含有三点的每个 $S$ 都有 $\mu_S(e)=1/s$。

从所有 $s$ 元子表中均匀取 $S$，再在其中独立有放回取 $p,q,r$。事件 $E=\{p<r<q<n\}$ 的概率为
$$
 \frac{s(s-1)(s-2)}{s^3}\cdot\frac{n-3}{6n}\ge \frac1{16}.
$$
于是任一可行权满足
$$
 \frac1{16}-\epsilon
   \le \mathbb E\left[{\bf1}_E w_{r,b(r;p,q)}/s\right]
   \le \frac{n\sum_{r,b}w_{r,b}}{s n(n-1)(n-2)} .
$$
末步用每个互异三元组的概率至多 $1/(n(n-1)(n-2))$，且固定 $(r,b)$ 后至多一个 $q$，再选 $p$ 至多有 $n$ 种。这给出下界。反之所有正行列式都是 $1$ 与 $16^{3n}$ 之间的整数，每个 $r$ 只需 $O(n)$ 个 $b$ 档。取权全部为 $s$，因 $\mu_S(e)\ge1/s$，损失为零，得到 (1)。$\square$

## 3　条件重抽的量级也可直接看到

仍用均匀的 $S$，恰在 $E$ 时接受。固定接受的 $r$ 后，$q$ 在 $r+1,\ldots,n-1$ 上均匀，故 $\beta\le1/(n-1-r)$。固定接受的 $S,p,q$ 后，$r$ 在 $S$ 的严格中间标号上均匀。若有 $j$ 个这样的标号，则 $\chi=1/j$。

取更简单的接受规则，将 $p,r,q$ 分别限制在前、中、后三个互不相交的连续指标区间 $I_1,I_2,I_3$ 中，每段长度 $\lfloor(n-1)/3\rfloor$，都避开 $n$。接受率仍有常数下界，且 $\beta\le1/|I_3|$。令 $j_i=|I_i\cap S|$，条件于 $S$ 的接受率为 $j_1j_2j_3/s^3$。接受时 $\chi=1/j_2$。令 $l=|I_3|$。按两项、三项分别入表的概率计数，
$$
 \mathbb E_\nu[\beta\chi]\le
      \frac{\mathbb E[j_1j_3]}{l\mathbb E[j_1j_2j_3]}
      =\frac{n-2}{l^2(s-2)}=O(1/(ns)).
$$
反过来，每个 $q$ 对应至多两个 $b$ 档，由区间长度小于一档得到。故 $\mathbb E_\nu[\beta]\ge1/(2n)$，且 $\chi\ge1/s$。这给出与 (1) 倒数同阶的条件重抽概率。

<a id="english"></a>

## Lacunary parabolas and the cost of the volume records

Set $x_i=16^i$ and take $(x_i,x_i^2)$ for $1\le i\le n$, $n\ge12$. Apply [305 (4)](305_fractional_weights_and_local_inverse_theorems_for_sections.md#program) on $Q=P$ with $6\le s\le n$, loss at most $1/100$, and global maximum area as the second denominator. The minimum normalized budget $T_*$ is $\Theta(ns)$. For $R=n/s\ge2$ taking the entire table gives $f(P,R)/R\le s$. Thus a converse up to a constant fails for this allocation of shift weights.

For $p<r<q<n$ the Vandermonde formulas in §2 hold. The maximizing extension is $n$ since the product of the two additional distances is at most $x_q^2$ below $x_q$ and increases above it. Each nonzero difference has absolute value between $15/16$ and one times the larger coordinate. The first ratio is therefore within factors $(15/16)^2,(16/15)^2$ of $16^{q+r-2n}$. For fixed $r$, distinct $q$ give disjoint bin sets even when $p$ varies. The determinant itself is between $(15/16)^3$ and one times $16^{2q+r}$. Replacing $r$ by $u$ below $p$, between $p,q$, or above $q$ changes the exponent respectively to $2q+p$, $2q+u$, or $2u+q$. Only $r$ itself can have the original second bin, so $\mu_S(e)=1/s$.

Take a uniform $s$-subset $S$ and sample three labels independently from it. The probability of $p<r<q<n$ is at least $1/16$ by the displayed computation in §2. Each ordered distinct triple has probability at most $1/(n(n-1)(n-2))$. Each index $(r,b)$ accounts for at most one $q$ and at most $n$ choices of $p$. The loss constraint therefore gives $\sum w_{r,b}=\Omega(n^2s)$. Conversely all positive determinants are integers at most $16^{3n}$, so each row has $O(n)$ first bins. Taking every weight equal to $s$ suffices because each occupied fraction is at least $1/s$.

For a direct return experiment retain exactly the triples with $p,r,q$ in three successive disjoint intervals $I_1,I_2,I_3$ of length $\lfloor(n-1)/3\rfloor$ avoiding $n$. Acceptance has constant probability. Conditional on the retained $r$, $q$ is uniform in $I_3$, giving $\beta\le1/|I_3|$. With $j_i=|S\cap I_i|$ the acceptance rate given $S$ is $j_1 j_2 j_3/s^3$ and $\chi=1/j_2$ upon acceptance. Counting the inclusion probabilities for a pair and a triple gives the upper bound $(n-2)/(|I_3|^2(s-2))$ on the mean product. Each $q$ accounts for at most two first bins by the ratio bounds. Conditional collision probability averaged over $r$ is at least $1/(2n)$ and $\chi\ge1/s$, proving the matching order.
