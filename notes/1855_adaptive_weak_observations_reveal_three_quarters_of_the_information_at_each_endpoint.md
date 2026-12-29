# 1855　任意次换画法的逐步观测，点与线各获得总信息的四分之三

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [临界图](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [画法平衡](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) · [有限核验](../experiments/handbook_20261223/flag_information_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　随机抽一面旗，只公布观测记录

用自然对数。设简单二部图的点、行、旗分别为 $P,Q,E$。参数 $L=\log m\to\infty$。设
$$
 \begin{gathered}
 |P|,|Q|\le e^{3L+F},\quad |E|\ge e^{4L-F},\quad
 \max\deg\le e^{L+F},\\
 |E\cap(A\times D)|\le e^F\big((|A||D|)^{2/3}+|A|+|D|\big),\\
                       \log(2+L)\le F=o(L).
 \end{gathered}                                                     \tag{1}
$$
固定 $0<\epsilon<1$。均匀抽取隐藏的旗 $(p,i)$，以后一直用它。记第 $j$ 步之后给定记录的后验概率为 $\lambda_j$，边缘为 $\mu_j,\nu_j$。开始时记录为空。

在每步之前只根据已有记录，给点、行各选一批实单位向量 $U_p,V_i$，要求
$$
  \mathbb E_\lambda(U-V)=0,\qquad
                  |\langle U_p,V_i\rangle+1/2|\le \delta
                                      \quad ((p,i)\in E).           \tag{2}
$$
其中 $\lambda$ 表示当前后验。空间维数至多固定的 $d$，补零至 $d$。不同步不用相同坐标。取 $\delta=1/L$。等概率选 $k\in\{1,\ldots,d\}$，再取一个符号 $b$，公布 $(k,b)$。给定隐藏旗，两者的联合概率为
$$
  \frac{1+b\delta S_{pi,k}}{2d},\qquad
                      S_{pi}=(U_p-V_i)/\sqrt3 .                   \tag{3}
$$
由中心条件，给定此前记录时，全部 $2d$ 种输出等概率。允许在任一步之前停止，包括没有可用向量时。额外的独立随机选择可以公开。

设 $q=\delta^2/(2d)$，$t_j=jq$，至多做 $J=\lfloor4(1-\epsilon)L/q\rfloor$ 步。记 $s_j=m\exp(-t_j/4)$。用第 $r$ 步前的记录和该步所选向量定义
$$
  a_r(p)=\|\mathbb E[V\mid p]+U_p/2\|^2,\qquad
  c_r(i)=\|\mathbb E[U\mid i]+V_i/2\|^2.
$$
所有条件期望都针对当前后验。$a_r,c_r$ 包括在实向量空间中算出的全部分量。

**定理。** 任给 $1\le w=o(L)$，记 $M=F+\sqrt{Lw}+w$。以至少 $1-O_d(e^{-w})$ 的概率，在同一条记录上的每个已完成步数 $j$（包括零）同时有
$$
\begin{aligned}
 \log\lambda_j(p,i)&=-4\log s_j+O_d(M),\\
 \log\mu_j(p)&=-3\log s_j+\tfrac13\sum_{r\le j}q a_r(p)+O_d(M),\\
 \log\nu_j(i)&=-3\log s_j+\tfrac13\sum_{r\le j}q c_r(i)+O_d(M),\\
        \sum_{r\le j} q\big(a_r(p)+c_r(i)\big)&\le C_d M .
\end{aligned}                                                       \tag{4}
$$
这里在**实际抽到的旗**处求值。对任意一种选择策略都成立，常数与备选表长度、换表次数无关。没有要求同一次抽样替所有策略同时作证。最后一项的期望为 $O_d(F)$。

因此到任意给定时刻 $t$（取最近的已安排步数），若策略保证走到那里，记录与隐藏旗、点、行的互信息依次为
$$
                    t,\quad 3t/4,\quad 3t/4                       \tag{5}
$$
各容许 $O_d(F)$ 的加性误差。以下证明保留途中所有时刻，便于更换画法和取停时。

<a id="proof"></a>

## 2　三条不同的鞅

在已知隐藏旗和以往记录的条件下，该旗对数后验的增量等于 $\log(1+b\delta S_{pi,k})$。若只知隐藏点和以往记录，点的对应增量是 $\log(1+b\delta T_k)$，其中 $T=\mathbb E[S\mid p]$。给定这些条件，$(k,b)$ 的律也是 (3) 把 $S$ 换成 $T$ 的结果。行同理。对任何这样出现的 $T$，增量模为 $O(\delta)$，均值为
$$
 q\|T\|^2+O_d(\delta^4),
$$
直接将 $(1+x)\log(1+x)$ 在正负 $x$ 处平均即可。用 (2) 有
$$
 \|S\|^2=1+O(\delta),\qquad
 \|\mathbb E[S\mid p]\|^2=3/4+a_r(p)/3+O(\delta),
$$
行的式子把 $a_r$ 换成 $c_r$。第二式是把 $U_p-\mathbb E[V\mid p]$ 写成 $3U_p/2-(\mathbb E[V\mid p]+U_p/2)$，内积误差为 $O(\delta)$。

三种增量各减去对应的条件均值，都给出鞅差。对点只能预先公开点，对行只能预先公开行。停止后把相应差置零。增量界的平方和是 $O_d(L)$，故最大偏差同时为 $O_d(\sqrt{Lw})$，失败概率 $O_d(e^{-w})$。例如对于绝对值至多 $b_0$ 的中心增量，条件指数矩至多为 $\cosh(\theta b_0)\le e^{\theta^2 b_0^2/2}$，用凸性即得。把相应指数上鞅停在首次越界时，优化 $\theta$ 并取两种符号即得上述界。累计的确定误差是 $O_d(1)$。

初始旗的对数质量为 $-4L+O(F)$，边缘质量至多为 $e^{-3L+2F}$。抽到质量小于 $e^{-3L-F-w}$ 的点或行的概率各至多为 $e^{-w}$。由此得前三式。

## 3　一个矩形计数封住累计偏差

固定一个后验和步数，令 $s=s_j$。前三式在相应好事件上给出
$$
 \lambda_j(p,i)\le s^{-4}e^{C M},\qquad
                   \mu_j(p),\nu_j(i)\ge s^{-3}e^{-C M}.            \tag{6}
$$
给定当前记录，把满足 (6) 且
$$
             \log(\mu_j(p)\nu_j(i))+6\log s>K M
$$
的旗按各自的两个边缘对数向下取整分组。有 $O_d((1+L)^2)$ 组。若一组的两边缘质量下界为 $u,v$，至多用 $1/u,1/v$ 个点、行。故这组的总后验质量至多
$$
 s^{-4}e^{CM+F}\big((uv)^{-2/3}+1/u+1/v\big)
       \le e^{C'M-2KM/3}+s^{-1}e^{C'M}.
$$
此处 $uv\ge s^{-6}\exp(KM-2)$，并且分别有 (6) 的边缘下界，容许取整因子。$s\ge m^\epsilon$，$M=o(L)$，而 $M\ge w+\log(2+L)$。取充分大的固定 $K$，即使再对 $J+1=O_d(L^3)$ 个时刻求和，失败概率仍为 $O_d(e^{-w})$。这个计算先在每份记录中作，再对记录平均，因此也适用于停在随机时刻的策略。结合边缘公式与非负性即得最后一式。

## 4　平均损失只付原始的 $F$

令 $j$ 是实际完成的最后一步。比较
$$
   Z_j=\log(\mu_j(p)\nu_j(i))-\tfrac32\log\lambda_j(p,i).
$$
在 $w=\sqrt L$ 的好事件上，三种对数均在 $[-6L,0]$，且两种边缘各比旗质量至少大 $m^{\epsilon/2}$ 倍。给定末记录，把三种对数都向下取整。在下界为 $u,v,l$ 且 $Z_j>z\ge0$ 的组，用 (1) 得质量至多
$$
                C e^F\big(e^{-2z/3}+m^{-\epsilon/2}\big).
$$
确实每旗质量至多 $el$，且 $uv\ge e^{z-2}l^{3/2}$。限定这个好事件只会减少人数。共有 $O(L^3)$ 组。对 $0\le z\le9L$ 积分，概率上界再与一取小，得好事件上正部的期望至多 $O_d(F)$。坏事件的贡献可忽略，因为起始非零旗质量至少 $e^{-4L-2F}$，每步对数增量绝对值 $O(\delta)$，故正部确定地至多 $O_d(L^2)$。

同样用初始概率的上下界或熵界得 $\mathbb E Z_0=O(F)$。在三条鞅中分别取期望，有
$$
 \mathbb E Z_j-\mathbb E Z_0
 =\tfrac13\mathbb E\sum_{r\le j}q(a_r(p)+c_r(i))+O_d(1).
$$
这就证明累计量的期望界。后验与先验的对数比的期望就是互信息，故 (5) 也成立。若提前停，(5) 的 $t$ 换成实际完成时间的期望即可。$\square$

---

<a id="english"></a>

# Adaptive observations of an incidence reveal three quarters of the information at each endpoint

## 1. The experiment

All logarithms are natural. Let $P,Q,E$ be the point labels, row labels and flags of a simple bipartite graph. Put $L=\log m\to\infty$. Assume
$$
\begin{gathered}
 |P|,|Q|\le e^{3L+F},\quad |E|\ge e^{4L-F},\quad
 \max\deg\le e^{L+F},\qquad \log(2+L)\le F=o(L),\\
 |E\cap(A\times D)|\le e^F\big((|A||D|)^{2/3}+|A|+|D|\big).
\end{gathered}                                                       \tag{1}
$$
Choose a hidden flag $(p,i)$ uniformly once. Given the public record through step $j$, let $\lambda_j$ be its posterior law and $\mu_j,\nu_j$ its marginals. The initial record is empty.

Before each observation assign unit vectors $U_p,V_i$ in $\mathbb R^d$ using only the record. The dimension $d$ is fixed. We allow fresh public randomness and use the current posterior $\lambda$ in the requirements
$$
       \mathbb E_\lambda(U-V)=0,\qquad
       |\langle U_p,V_i\rangle+1/2|\le\delta=1/L
                                          \quad ((p,i)\in E).       \tag{2}
$$
There is no consistency requirement across steps. Publish a pair $(k,b)$, where $1\le k\le d,\ b=\pm1$, drawn conditionally on the flag and record with probabilities
$$
           \frac{1+b\delta S_{pi,k}}{2d},\qquad
                           S_{pi}=(U_p-V_i)/\sqrt3 .               \tag{3}
$$
These probabilities average to $1/(2d)$ given the record. The strategy can stop before any step, including when no assignment is available.

Fix $0<\epsilon<1$, put $q=\delta^2/(2d)$, $t_j=jq$, $J=\lfloor4(1-\epsilon)L/q\rfloor$ and $s_j=m\exp(-t_j/4)$. Run at most $J$ steps. With the law and vectors just before step $r$, put
$$
 a_r(p)=\|\mathbb E[V\mid p]+U_p/2\|^2,\qquad
 c_r(i)=\|\mathbb E[U\mid i]+V_i/2\|^2.
$$

**Theorem.** Take $1\le w=o(L)$ and $M=F+\sqrt{Lw}+w$. With probability at least $1-O_d(e^{-w})$ the following hold at the sampled flag, simultaneously for every completed time $j$ including zero.
$$
\begin{aligned}
 \log\lambda_j(p,i)&=-4\log s_j+O_d(M),\\
 \log\mu_j(p)&=-3\log s_j+\tfrac13\sum_{r\le j}q a_r(p)+O_d(M),\\
 \log\nu_j(i)&=-3\log s_j+\tfrac13\sum_{r\le j}q c_r(i)+O_d(M),\\
        \sum_{r\le j} q\big(a_r(p)+c_r(i)\big)&\le C_d M .
\end{aligned}                                                       \tag{4}
$$
The last sum has expectation $O_d(F)$. Consequently the mutual informations of the final record with the flag, the point and the row, respectively, are
$$
                       t,\qquad 3t/4,\qquad 3t/4                   \tag{5}
$$
up to $O_d(F)$ each, where $t$ is the expected completed time. The assertions hold for each policy, uniformly in the number of choices and switches. They make no simultaneous assertion over policies on one random path.

## 2. Three filtrations

If the hidden flag is included in the filtration, its log posterior changes by $\log(1+b\delta S_{pi,k})$. In the filtration revealing only the point in addition to the record, the point log posterior changes by $\log(1+b\delta T_k)$, where $T=\mathbb E[S\mid p]$. The output law in this filtration is also (3) with $T$ in place of $S$. Use the analogous filtration for the row. Each increment is $O(\delta)$ with conditional mean
$$
                       q\|T\|^2+O_d(\delta^4),
$$
by averaging $(1+x)\log(1+x)$ at opposite arguments. By (2),
$$
   \|S\|^2=1+O(\delta),\qquad
   \|\mathbb E[S\mid p]\|^2=3/4+a_r(p)/3+O(\delta)
$$
and similarly on the row side. Indeed $U_p-\mathbb E[V\mid p]$ equals $3U_p/2-(\mathbb E[V\mid p]+U_p/2)$ and the cross term is $O(\delta)$.

Subtract the conditional means in the respective filtrations and use zero increments after stopping. The squared bounds on each martingale difference sequence sum to $O_d(L)$. Thus the three maximal deviations are $O_d(\sqrt{Lw})$ except with probability $O_d(e^{-w})$. For completeness, a centered difference bounded in modulus by $b_0$ has conditional exponential moment at most $\cosh(\theta b_0)\le e^{\theta^2 b_0^2/2}$ by convexity. Stop the resulting exponential supermartingale at first passage, optimize $\theta$ and take both signs. The accumulated deterministic error is $O_d(1)$.

The initial flag has log mass $-4L+O(F)$. The marginal masses are at most $e^{-3L+2F}$ and each sampled endpoint has probability at most $e^{-w}$ of initial mass below $e^{-3L-F-w}$. This proves the first three lines of (4).

## 3. A rectangle estimate along the path

At a given time and record write $s=s_j$. The first three estimates imply
$$
           \lambda_j(p,i)\le s^{-4}e^{CM},\qquad
                  \mu_j(p),\nu_j(i)\ge s^{-3}e^{-CM}.               \tag{6}
$$
Group flags satisfying (6) and $\log(\mu_j(p)\nu_j(i))+6\log s>KM$ by the integer parts of the two marginal logarithms. There are $O_d((1+L)^2)$ groups. A group with lower marginal mass bounds $u,v$ uses at most $1/u,1/v$ vertices. By (1) its posterior mass is at most
$$
   s^{-4}e^{CM+F}\big((uv)^{-2/3}+1/u+1/v\big)
                    \le e^{C'M-2KM/3}+s^{-1}e^{C'M}.
$$
Here $uv\ge s^{-6}e^{KM-2}$ and the separate lower bounds in (6) hold up to rounding factors. We have $s\ge m^\epsilon$, $M=o(L)$ and $M\ge w+\log(2+L)$. For a sufficiently large constant $K$, summing also over $O_d(L^3)$ times costs $O_d(e^{-w})$. These bounds are conditional on each record and can be averaged, including for stopped strategies. The last line of (4) follows by nonnegativity.

## 4. The expected cost

Use the actual final step $j$ and put
$$
   Z_j=\log(\mu_j(p)\nu_j(i))-\tfrac32\log\lambda_j(p,i).
$$
On the good event with $w=\sqrt L$, all three logarithms belong to $[-6L,0]$ and each marginal exceeds the flag mass by a factor at least $m^{\epsilon/2}$. Given the terminal record, group all three log masses by integer parts. A group of flags on this event with lower bounds $u,v,l$ and $Z_j>z\ge0$ has mass at most
$$
                 C e^F\big(e^{-2z/3}+m^{-\epsilon/2}\big).
$$
Indeed each flag has mass at most $el$ and $uv\ge e^{z-2}l^{3/2}$. There are $O(L^3)$ groups. Integrating up to $9L$ and capping the probability at one gives $O_d(F)$ for the positive part on the good event. On the exceptional event the deterministic bound on the positive part is $O_d(L^2)$, by the initial mass bound and the bounded log increments.

By (1) also $\mathbb E Z_0=O(F)$. Taking expectations in the three martingales gives
$$
 \mathbb E Z_j-\mathbb E Z_0
       =\tfrac13\mathbb E\sum_{r\le j} q(a_r(p)+c_r(i))+O_d(1).
$$
This proves the expected cost bound. The expected log posterior to prior ratio is the mutual information, giving (5). $\square$
