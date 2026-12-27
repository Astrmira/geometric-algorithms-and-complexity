# 1792　首切点固定时的内积窄层，整数精度只随坐标编号增长

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [四个窄条件](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [指定前缀](1785_gram_shells_with_translations_supported_on_prescribed_prefixes.md#main) · [分块投影](1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md#main) · [应用](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的 $\Sigma,\rho,\alpha,z,f_0,w_0$。给定任意小的固定 $\epsilon>0$，再取充分大的固定整数 $A$。选切点
$$
    0=h_0<h_1<\dots<h_b=n,\quad A\le h_1\le12A,\qquad
                     1.4\le h_{i+1}/h_i\le3\quad(i\ge1).
$$
区间指切点间左开右闭的整段或连续若干段。对坐标 $j$ 和区间 $I$ 置
$$
  s_j=A^2 j^2,\qquad
  K_I=\prod_{j\in I} s_j\sqrt{2\pi e},\qquad L_I=K_I w_0^{|I|/4}.
$$
乘积对每个坐标都包含 $\sqrt{2\pi e}$。下标 $h$ 代指 $(0,h]$。整数向量上标撇表示第 $j$ 项除以 $s_j$。

末点取 $a_n=\alpha\mathbf1,\ v_n=z$，其它正切点用
$$
       a_h=(0.35383374,0.12275846,0.00109905)^\top
           \ \text{的任一排列},\qquad v_h=0.37328016.
$$
置 $\mu_h=\Sigma a_h,\ u_h=v_h+a_h^\top\mu_h,\ y_{hj}=1+u_h-2\mu_{hj}$，这里 $j$ 作列号。取任意充分小的内积容差 $\eta$，下文先按 $\epsilon$ 选 $\eta$，再选 $A$，最后让 $n$ 增长。

## 1　计数结论

有至少常数乘
$$
                  n^{-2} K_n^3(\det\Sigma)^{n/2}                    \tag{1}
$$
个三列整数记录 $X=[B,C,Z]$。令 $F=B+C+Z$。全长满足
$$
  \|X'_i\|^2=n+O(1),\quad\|F'\|^2=n f_0+O(1),\qquad
                   (X')^\top X'=n\Sigma+O(\sqrt n).
$$
在每个长 $d$ 的区间 $I$ 上，$(X'_I)^\top X'_I$ 各项与 $d\Sigma$ 相差至多 $\eta d$。每条记录每个正切点 $h$ 有整数平移 $U$，仅前 $h$ 项允许非零。其数至少
$$
       K_h v_h^{h/2} e^{-\epsilon h}\quad(h<n),\qquad
              c n^{-2}K_n z^{n/2}\quad(h=n).                         \tag{2}
$$
在前缀内令 $R=U'-X'a_h$，所有区间上 $\|R_I\|^2$ 与 $dv_h$ 及 $(X'_I)^\top R_I$ 各项与零相差至多 $\eta d$。末点还有 $\|U'\|^2=nu_n+O(1)$ 及 $(X'_i)^\top U'=n\mu_{ni}+O(1)$。

对同一段 $I$ 的以下上界可同时成立。

* 该段 $F$ 固定时，三列的段内选择数至多 $L_I^2 e^{\epsilon d}$，全长可用 $C n^{-3/2}L_n^2$。
* 再固定第一条记录，同和且三列差在该段上秩一的段内选择数至多 $L_I e^{-0.04d}$。
* 在给定记录和切点的平移中，段内选择至多 $K_I v_h^{d/2} e^{\epsilon d}$。

若在第一项的一部分坐标上，给定 $C$ 后 $B$ 每个这样的整数坐标都局限在某个指定的模 $p$ 剩余类，$p\ge2$，则粗上界 $L_I^2 e^{\epsilon d}$ 还可乘 $2^{-l}$，$l$ 是这些坐标的个数。这里每个指定剩余类只依赖该坐标的 $C$ 值和固定数据。也可交换两列。第三项以及单列的球体积上界有相同的改进。

## 2　薄条件下的短前缀

原记录先取 1770 第 1 节的连续区域。为同时满足短区间的要求，**先固定整个三阶内积矩阵** $G=n\Sigma+O(\sqrt n)$。角向分布可由一个 $n\times3$ 的独立标准正态矩阵 $W$ 生成，
$$
                         W(W^\top W)^{-1/2}G^{1/2}.
$$
这是左正交不变性及满秩矩阵的极分解。对每段 $I$，由正态平方的指数矩以及对列和与列差的应用，
$$
    \Pr(\|W_I^\top W_I-dI_3\|>\delta d)\le C_\delta e^{-c_\delta d}.
$$
取 $\delta$ 足够小。全段及所有区间均满足对应好事件时，经上式变换就满足所需的段内条件，并可把容差缩至 $\eta/4$。以右端点 $h_i$ 分组，段长至少 $2h_i/7$，每组至多 $i$ 段，而 $h_i\ge A(1.4)^{i-1}$。故失败概率之和可取小于 $1/10$，一致于 $G,n$。保留 1770 的常数比例体积，并未用短段的尾界去除以全长窄条件的概率。

固定舍入后的记录时，短平移用前 $h$ 项方差 $v_h$ 的独立中心正态余量。用同一求和以及段内固定列与正态的内积尾界，可保留至少半数概率。相应区域的密度倒数至少为 $(2\pi e v_h)^{h/2}e^{-O(\eta h)}$。

在末点先按 1770 第 3 节把余量在三列张成空间内的中心调到范数 $O(1)$ 的位置，用三个宽度为 $n^{-1/2}$ 的区间。正交余量的模方限制到 $[nz,nz+1]$。固定径向量和这三个小坐标，方向由独立标准正态向量 $w$ 在三列正交补的投影归一得到。以概率至少 $9/10$，被减去的三维投影范数为 $O(1)$。同时每段 $\|w_I\|^2$ 为 $d(1+O(\delta))$，与三列的段内积均为 $O(\delta d)$，仍由上面的几何求和取足够高概率。加减的有界向量只产生 $O(\sqrt d+1)$ 的段内积误差，径向归一系数为 $\sqrt z(1+O(\delta))$。因此在末点窄条件内仍保留常数比例体积，损失为 $n^{-2}$。各切点可独立选平移集合。

## 3　从连续体积回到不等间距的整数坐标

在上述区域内，第 $j$ 个实坐标的绝对值至多 $C\sqrt{A+j}$，由第一个覆盖该坐标的前缀及相邻切点比的上界得到。逐项放大 $s_j$ 再舍入，因此任何段上的内积误差都至多常数乘
$$
             \sum_{j\ge1}\left(\frac{\sqrt{A+j}}{s_j}+
                                      \frac1{s_j^2}\right)=O(1).     \tag{3}
$$
允许各坐标误差为任意固定倍的 $1/s_j$ 也一样。舍入的每个原像的体积至多为对应 $\prod s_j^{-1}$，各列分别计。故 1770 的原区域体积和第 2 节给出 (1)、(2)。平移是在舍入后的 $X$ 上构造的。用略小的初始段内容差，(3) 可吸收进 $\eta d$。

上界反过来给整数点加单位盒再归一。单列在段内、任意指定中心、模方上界 $d\sigma^2+E$ 的球，若另限上述逐项大小且 $\sigma$ 在固定正紧区间内，其点数至多
$$
               C d^{-1/2} K_I \sigma^d\exp(C\max(E,0)) .            \tag{4}
$$
这由 (3)、球体积和 Stirling 公式即得。若部分坐标有剩余类限制，就在这些坐标加长二的盒，其余仍长一。盒内点仍符合 (3) 的误差范围，内部两两不交，故可除以 $2^l$。双列时先在 $C$ 上加单位盒，固定同一个整数 $C$ 时再对 $B$ 作此放大。

同和上界用 1785 第 2 节的两列中心化，归一后减 $F'/3$。段内的二阶内积矩阵为
$$
   d\left((1-\rho)\begin{pmatrix}2/3&-1/3\\-1/3&2/3\end{pmatrix}
                        +O(\eta)\right).
$$
由相应正态密度得 $L_I^2 e^{O(\eta d)+O(1)}$。全长用 1770 第 2 节的三个窄条件，归一后的体积估计完全相同，故保留 $n^{-3/2}$。秩一时按 1785 写差为 $v j_0^\top$，本原方向至多 $d^{O(1)}$ 种，因为段末编号至多 $7d/2$，且 $A=O(d)$。在归一化坐标中，向量 $v'$ 落在平移球中，模方半径至多 $d((1-\rho)/2+O(\eta))$，逐项仍有同一数量级的大小限制。与 $L_I$ 比的指数率至多 $\ln(3)/4-\ln(2)/2+O(\eta)<-0.04$，多项式因子也可吸收。平移余量的上界直接用 (4)。这证明了全部计数结论。$\square$

---

<a id="english"></a>

# 1792　Gram shells with a fixed first cut and coordinate dependent scales

Use the parameters of 1766. For any small fixed $\epsilon>0$ take a sufficiently small tolerance $\eta$, then a sufficiently large fixed integer $A$. Use cuts $0=h_0<h_1<\cdots<h_b=n$ with $A\le h_1\le12A$ and successive positive ratios between $1.4$ and $3$. Intervals are between cuts. Put
$$
 s_j=A^2j^2,\qquad K_I=\prod_{j\in I}(s_j\sqrt{2\pi e}),\qquad
                 L_I=K_I w_0^{|I|/4}.
$$
A subscript $h$ denotes the prefix $(0,h]$. Primes on vectors mean division by the respective $s_j$. Set $a_n=\alpha\mathbf1,\ v_n=z$. At other positive cuts let $a_h$ be any permutation of $(0.35383374,0.12275846,0.00109905)^\top$, and $v_h=0.37328016$. Put $\mu_h=\Sigma a_h$, $u_h=v_h+a_h^\top\mu_h$, $y_{hj}=1+u_h-2\mu_{hj}$.

**Counts.** There are $\gtrsim n^{-2}K_n^3(\det\Sigma)^{n/2}$ integer records $X=[B,C,Z]$, $F=B+C+Z$, with
$$
 \|X'_i\|^2=n+O(1),\quad\|F'\|^2=n f_0+O(1),\quad
                   (X')^\top X'=n\Sigma+O(\sqrt n).
$$
On every interval $I$ of length $d$ the Gram matrix differs entrywise from $d\Sigma$ by at most $\eta d$. Each record at each positive cut admits shifts $U$ supported on its prefix, at least $K_h v_h^{h/2} e^{-\epsilon h}$ for $h<n$ and $c n^{-2}K_n z^{n/2}$ at $n$. On intervals in the prefix the residual $R=U'-X'a_h$ has squared norm within $\eta d$ of $dv_h$, and inner products with each column bounded in magnitude by $\eta d$. At $n$ require also $\|U'\|^2=nu_n+O(1)$ and $(X'_i)^\top U'=n\mu_{ni}+O(1)$.

For fixed $F$ on an interval, its column restrictions have at most $L_I^2 e^{\epsilon d}$ possibilities, improved to $C n^{-3/2}L_n^2$ for the full interval. Given also a first record, rank one differences of equal sums have at most $L_I e^{-0.04d}$ possibilities there. Each shift restriction within its prefix has at most $K_I v_h^{d/2} e^{\epsilon d}$ possibilities at fixed record and cut. If in $l$ coordinates the first column is restricted to prescribed residues modulo $p\ge2$ given the second column, the coarse equal sum bound gains a factor $2^{-l}$. One may interchange these columns. The same factor applies to single column and residual ball counts with prescribed residues.

**Short intervals within a thin shell.** In the continuous region from 1770, Section 1, first fix the full Gram matrix $G=n\Sigma+O(\sqrt n)$. The angular law is that of $W(W^\top W)^{-1/2}G^{1/2}$ for a standard normal $n\times3$ matrix $W$, by orthogonal invariance. Squared normal tails applied also to column sums and differences give
$$
      \Pr(\|W_I^\top W_I-dI_3\|>\delta d)\le C_\delta e^{-c_\delta d}.
$$
For small enough $\delta$ the good events, including the full interval, imply the required bounds with tolerance $\eta/4$. At right endpoint $h_i$ there are at most $i$ intervals and each has length at least $2h_i/7$, with $h_i\ge A(1.4)^{i-1}$. Thus the total exceptional probability is below $1/10$ uniformly in the full Gram matrix, preserving a constant fraction of the thin volume.

After rounding the record, take centered Gaussian residuals of variance $v_h$ for short shifts. The same summation and scalar Gaussian tails for fixed inner products retain at least half the probability, with inverse density at least $(2\pi e v_h)^{h/2}e^{-O(\eta h)}$. For the final shift use the bounded adjustment within the three dimensional column span from 1770, Section 3, with widths $n^{-1/2}$ and orthogonal squared radius in $[nz,nz+1]$. At fixed small coordinates and radius, take the direction of the projection of an independent standard normal $w$ to the orthogonal complement. With probability at least $9/10$ the removed component has bounded norm. Simultaneously, with high probability all segment norms squared are $d(1+O(\delta))$ and inner products are $O(\delta d)$ before projection. Bounded adjustments change segment inner products by $O(\sqrt d+1)$ and radial normalization uses $\sqrt z(1+O(\delta))$. A constant fraction of the thin volume with its $n^{-2}$ factor remains.

**Rounding and upper estimates.** Every real entry at $j$ has magnitude $O(\sqrt{A+j})$ from the first covering prefix. Multiplying by $s_j$ and rounding changes normalized inner products on every interval by at most a constant times
$$
                 \sum_{j\ge1}\left(\sqrt{A+j}/s_j+1/s_j^2\right)=O(1),
$$
also for errors bounded by any fixed multiple of $1/s_j$. Cell volumes give the lower bounds above, choosing the initial tolerances smaller to absorb rounding.

Conversely thicken by unit cells and normalize. In a ball of squared radius $d\sigma^2+E$ about a prescribed center obeying the same coordinate bounds, with $\sigma$ in a compact positive interval, the count with these coordinate bounds is
$$
                  \le C d^{-1/2} K_I\sigma^d\exp(C\max(E,0))
$$
by the ball volume formula. Use cells of length two in prescribed residue coordinates. Their interiors remain disjoint, yielding $2^{-l}$. For pairs first thicken the second column with unit cells and then the first at each fixed integer second column.

For equal sums subtract $F'/3$ as in 1785, Section 2. The two column Gram matrix is $d$ times the matrix with diagonal $2(1-\rho)/3$ and off diagonal $-(1-\rho)/3$, up to $O(\eta d)$. The matching Gaussian density gives $L_I^2 e^{O(\eta d)+O(1)}$. For the full length keep the three thin constraints of 1770, Section 2 in normalized coordinates. For a rank one difference $v j_0^\top$ the primitive direction has only $d^{O(1)}$ choices since the right endpoint is at most $7d/2$ and $A=O(d)$. The normalized vector $v'$ lies in a translated ball of squared radius at most $d((1-\rho)/2+O(\eta))$ by 1785. Relative to $L_I$ the log rate is at most $\ln(3)/4-\ln(2)/2+O(\eta)<-0.04$, with room for the polynomial. The shift estimate follows from the residual ball directly. $\square$
