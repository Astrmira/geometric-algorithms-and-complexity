# 1786　用上三角分块投影同时保住所有前缀

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [前缀体积](1785_gram_shells_with_translations_supported_on_prescribed_prefixes.md#main) · [原表](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [轮换](1787_rotating_the_translation_law_at_a_growth_factor_of_57_over_25.md#main) · [核验](../experiments/handbook_20261223/triangular_hashes_and_rotating_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

沿用 1785 的切点、原记录及平移，设倒数第二个切点至多 $0.70n$。记
$$
 H_h=\tfrac12\ln v_h-\tfrac14\ln w_0,\qquad
 P_h=\tfrac12\ln u_h-\tfrac14\ln w_0,\qquad
 E_1=E_2=n^{1/4}(K/L)^n,\quad E_3=n^{-1/2}K^n.
$$
其中 $H_n=H_0,\ P_n=P_0$ 的右侧用 [1766 式 (5)](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的记号。下文固定 $\gamma=10^{-6}$。

**定理。** 可取一张整数三列表，$F=B+C+Z$ 单射，保留以下规模的记录数、末端平移数及位置上界。
$$
 \begin{gathered}
 S_*\asymp n^{-1/2}(K\sqrt{f_0})^n,\qquad
 M_*\asymp n^{-5/4}e^{nH_0},\\
 |\{X_j\}|\lesssim E_j,\qquad |\{X_j-U_n\}|\lesssim E_j y^{n/2},\qquad
                 |\{U_n\}|\lesssim n^{1/4}e^{nP_0}.
 \end{gathered}                                                       \tag{1}
$$
每条记录另外在每个正切点 $h<n$ 有至少 $\exp((H_h-3\gamma)h)$ 个只用前 $h$ 项的平移 $U_h$，并有
$$
       |\{U_h\}|\le e^{(P_h+3\gamma)h},\qquad
       |\{X_j-U_h\}|\le E_j y_{hj}^{h/2}e^{3\gamma h}.              \tag{2}
$$
值数遍历全表。若 $3u_h>4\mu_{h3}$，则 $2Z+D-U_h$ 的值数也至多为对应 $j=3$ 的上界乘 $2^n$，其中 $D\in\{0,1\}^n$ 任意，末点仍允许常数因子。各前缀可用不同的平移，无需同一平移的截断。

## 1　低位投影看全部后续坐标

记 $Q_0=1$。沿正切点顺次选素数 $p_i$，使 $Q_{h_i}=\prod_{j\le i}p_j$ 满足
$$
 \begin{cases}
 (Le^\gamma)^h\le Q_h\le2(Le^\gamma)^h & (h<n),\\
 C n^{-3/4}L^n\le Q_n\le 2C n^{-3/4}L^n .
 \end{cases}                                                        \tag{3}
$$
每次按目标下界除以前一乘积，用 Bertrand 定理。每个素数均超过 $n$ 的任意固定幂，末步用 $n-h_{b-1}\ge0.30n$。$C$ 取充分大的绝对常数。

在第 $i$ 行，$\lambda_i$ 是模 $p_i$ 的独立均匀线性泛函，只看 $h_{i-1}$ 以后的全部坐标。记 $\lambda=(\lambda_i)_i$。按 $(\lambda B,\lambda C)$ 给记录贴标签。各正切点另独立取均匀目标 $t^h$，只在前 $h$ 对应的各行取值，之后补零。平移要求 $\lambda U_h=t^h$，末端也如此。于是每一固定标签类的原位和各次移后位置都落在各自的固定标签类内。第三列直接计数。

## 2　按后缀上的秩计碰撞

固定一条记录，只比较同 $F$ 的其它记录。两列差在每个后缀上的秩，依次为若干个二、若干个一、再全零。令 $k,h$ 为前两段各自结束的坐标切点，允许 $k=0$ 或 $k=h$，$h>0$。所有二阶子式为 $O(n^3)$，故各行取模不改变秩。两标签同时相同的概率恰为
$$
                              (Q_k Q_h)^{-1}.                        \tag{4}
$$
若 $k=h$，候选数在 $h<n$ 时至多 $L^{2h}\exp(o(h))$，在 $h=n$ 时至多 $C' n^{-3/2}L^{2n}$，用 1785 引理 2。除以 $Q_h^2$ 并求和，至多 $o(1)+C'/C^2$。

若 $k<h$，对前 $k$ 项任意同和选择，接下来 $h-k$ 项用秩一上界，尾部相同。候选数至多
$$
                 L^{2k}\exp(o(k)) L^{h-k} e^{-0.04(h-k)}
$$
（空前缀因子为一）。这里两列的秩和三列的秩相同，因为差的三列和为零。乘 (4) 后求和为 $o(1)$，因 $h-k\ge(1-1/1.4)h$ 且 $h/\ln n\to\infty$。可把每条记录因碰撞被删的概率压至 $1/20$ 以下。

## 3　平移数量

对固定记录和切点 $h$，取 1785 给出的 $N_h$ 个候选平移。入选数均值 $N_h/Q_h$。两候选相异的最后一块止于 $k\le h$ 时，同时入选的概率为 $1/(Q_h Q_k)$。当 $k=h$ 正好独立。由 1785 引理 2，入选数的方差除以均值平方至多
$$
        \frac{Q_h}{N_h}\left(1+
             \sum_{0<k<h}\frac{(K\sqrt{v_h})^k e^{o(k)}}{Q_k}\right).             \tag{5}
$$
和只取切点。因 $H_h>0.17$，$k\le h/1.4$，由 (3) 及 1785 式 (2)，上式为 $\exp(-\Omega(h))$。故同时保留各切点至少一半均值的失败概率为 $o(1)$。末点的均值下界为常数乘 $n^{-5/4}e^{nH_0}$。

## 4　不能为每个前缀都付一次全维损失

考察第一或第二列的原位和末点移后。原位整球与末点移后整球分别至多有常数乘 $n^{-1/2}K^n$ 和 $n^{-1/2}(K\sqrt y)^n$ 个整数点。末点目标均匀，故后者的期望数直接除以 $Q_n$。原位标签由当前记录本身给出，差的最后一块在 $n$ 时也用 $1/Q_n$。最后差块在 $k<n$ 时，候选在余下坐标相同，前段有至多 $K^k e^{o(k)}$ 种，除以 $Q_k$ 再加自身即可。这部分比 $E_j$ 指数小。只数满足 1785 区间限制的候选。

固定 $h<n$。前 $h$ 项平移后模方除以 $n^2$ 至多 $h(y_{hj}+o(1))$。尾部仍为原记录，模方至多 $n-h+o(h)$，由原位的全长窄条件减去前缀下界得到。因此全部候选数至多
$$
                       K^n y_{hj}^{h/2}e^{o(h)} .                   \tag{6}
$$
末块相异的乘 $1/Q_n$。其余按 $k$ 分组，取 $h$ 与相对当前原列最后差块的较大切点（相同也取 $h$）。通过标签要求的概率为 $1/Q_k$，因为前 $h$ 项的目标独立均匀，其后仍比原位标签。固定尾部后的候选至多
$$
                       K^k y_{hj}^{h/2}e^{o(k)} .
$$
用长度 $h,k-h$ 两段的球界即可。除以 $Q_k$ 后 $k<n$ 的贡献比 (2) 指数小。负号位置 $U_h$ 的目标均匀，只需将 $(K\sqrt{u_h})^h e^{o(h)}$ 除以 $Q_h$。末点用窄层球界。

第三列直接用 (6) 或末点球界，$n^{1/2}=e^{o(h)}$。平方位置在前段的系数为 $4+u_h-4\mu_{h3}<4y_{h3}$，在尾部用原列的两倍。加 $D/n$ 对模方影响至多常数，故按放大两倍的球计数即得 $2^n$ 因子，末点同理。

对固定记录，原位及末点的各期望界取充分大的固定倍数，前缀用 (2) 的余量，Markov 不等式和并集界保证超标概率小于 $1/10$。连同前两节，可固定投影及平移目标，保留至少半数记录。取保留记录中最大标签类，至少有 1785 式 (1) 的常数倍除以 $Q_n^2$ 条。用 $\det\Sigma=f_0w_0$ 即得 (1)，记录和平移数量可依下界截齐。$\square$

---

<a id="english"></a>

# Upper triangular projections for all prefixes of the translation table

Use the cuts and records of [1785](1785_gram_shells_with_translations_supported_on_prescribed_prefixes.md#english), with penultimate cut at most $0.70n$. For positive cuts write
$$
 H_h=\tfrac12\ln v_h-\tfrac14\ln w_0,\quad
 P_h=\tfrac12\ln u_h-\tfrac14\ln w_0,\quad
 E_1=E_2=n^{1/4}(K/L)^n,\quad E_3=n^{-1/2}K^n .
$$
At $h=n$ these rates are $H_0,P_0$ of 1766. Fix $\gamma=10^{-6}$.

**Theorem.** An integer table with injective $F=B+C+Z$ has the following record and final translation counts and marginal bounds.
$$
 \begin{gathered}
 S_*\asymp n^{-1/2}(K\sqrt{f_0})^n,\qquad
 M_*\asymp n^{-5/4}e^{nH_0},\\
 |\{X_j\}|\lesssim E_j,\quad |\{X_j-U_n\}|\lesssim E_j y^{n/2},\quad
 |\{U_n\}|\lesssim n^{1/4}e^{nP_0}.
 \end{gathered}
$$
At every positive cut $h<n$ each record also has at least $\exp((H_h-3\gamma)h)$ translations supported on the prefix, with
$$
       |\{U_h\}|\le e^{(P_h+3\gamma)h},\qquad
       |\{X_j-U_h\}|\le E_j y_{hj}^{h/2}e^{3\gamma h}.
$$
If $3u_h>4\mu_{h3}$, the count for $2Z+D-U_h$ with arbitrary $D\in\{0,1\}^n$ is bounded by $2^n$ times the corresponding bound for column three, including the final cut with its constant factor. Each cut may use its own translations.

**Proof.** Starting with $Q_0=1$, choose successive primes so that $Q_{h_i}=\prod_{j\le i}p_j$ lies between a target and twice that target, using Bertrand's theorem. Targets are $(Le^\gamma)^h$ for $0<h<n$ and $C n^{-3/4}L^n$ at $n$, with $C$ large. All primes exceed every fixed power of $n$. Row $\lambda_i$ is an independent uniform linear functional modulo $p_i$ supported on coordinates after $h_{i-1}$. Label each record by $(\lambda B,\lambda C)$. At each cut choose a separate uniform target $t^h$ on the rows through that cut, extended by zeros. Keep translations with $\lambda U_h=t^h$. Within a label class both projected columns and each of their translates now have fixed labels.

For a fixed record consider another with the same sum. The ranks of the first two difference columns on the successive suffixes start with twos, followed by ones and then zeros, allowing empty runs. Write $k,h$ for the ends of the first two runs in coordinate indices. Thus $0\le k\le h$ and $h>0$. The ranks survive reduction since minors are $O(n^3)$. The probability of matching labels is $1/(Q_kQ_h)$. When $k=h$, Lemma 2 of 1785 gives $L^{2h}\exp(o(h))$ candidates, improved to $C'n^{-3/2}L^{2n}$ at $h=n$. The total collision bound in this case is $o(1)+C'/C^2$. When $k<h$, count freely with fixed sum through $k$, then use rank one through $h$. The third difference is determined by the first two. There are at most
$$
 L^{2k}\exp(o(k)) L^{h-k}e^{-0.04(h-k)}
$$
choices, taking a factor of one for the empty prefix. Summing probabilities gives $o(1)$ because $h-k\ge(1-1/1.4)h$ and $h/\ln n\to\infty$. Take $C$ so the total is below $1/20$.

For fixed record and cut, let $N_h$ count the candidate translations in 1785. The mean retained is $N_h/Q_h$. A pair differing last in the block ending at $k$ survives with probability $1/(Q_h Q_k)$, giving independence at $k=h$. The variance divided by the squared mean is bounded by
$$
        \frac{Q_h}{N_h}\left(1+
             \sum_{0<k<h}\frac{(K\sqrt{v_h})^k e^{o(k)}}{Q_k}\right).
$$
The sum is over cuts. It gives an exponentially small relative variance since $H_h>0.17$ and $k\le h/1.4$. With probability $1-o(1)$ every cut retains at least half the mean.

For each of the first two columns the original and fully translated balls contain $O(n^{-1/2}K^n)$ and $O(n^{-1/2}(K\sqrt y)^n)$ integer points. For the final translation use the independent uniform target and divide by $Q_n$. For the original label of the fixed record use $1/Q_n$ on differences reaching the final block. If the last different block ends at $k<n$, the tail is fixed and at most $K^k e^{o(k)}$ prefixes qualify by the interval restrictions. Dividing by $Q_k$ and adding the record itself gives an exponentially negligible contribution.

At a partial cut the squared norm of the translated prefix after scaling by $1/n$ is at most $h(y_{hj}+o(1))$. Subtracting the original prefix lower bound from the full thin constraint gives a tail bound of $n-h+o(h)$. Thus there are at most $K^n y_{hj}^{h/2}e^{o(h)}$ candidates. Use $1/Q_n$ if the last block differs. Otherwise take $k$ to be the maximum of $h$ and the last different cut relative to the original column of the fixed record, taking $h$ also for equality. The probability is $1/Q_k$ by uniformity through $h$ and suffix comparison thereafter. For fixed tail there are at most $K^k y_{hj}^{h/2}e^{o(k)}$ choices, using two balls of dimensions $h,k-h$. For $k<n$ this again gives exponential savings. For $U_h$ divide $(K\sqrt{u_h})^h e^{o(h)}$ by $Q_h$, with the thin ball estimate at the last cut.

Use direct ball counts on the third column, absorbing $n^{1/2}=e^{o(h)}$ for partial cuts. For the squared position the prefix coefficient is $4+u_h-4\mu_{h3}<4y_{h3}$, and doubling the original tail suffices there. Adding $D/n$ changes squared norms by $O(1)$. The factor from the doubled radii is $2^n$.

For a fixed record the original and final estimates may use large constant factors. The partial estimates have exponential slack. Markov's inequality and a union bound give failure probability below $1/10$ for the marginal counts. Fix a choice retaining at least half the records after all deletions. The largest label class has size at least a constant times (1) of 1785 divided by $Q_n^2$. Use $\det\Sigma=f_0w_0$ and truncate the numbers of records and translations as needed. $\square$
