# 2164　实数表跨越多档绝对精度时的匹配计数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2149](2149_first_separation_at_exponentially_small_gaps.md) · [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md) · [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个不用指定匹配的量

有 $N\ge2$ 个站点。对每个站点的每个版本，在 $E_0,\ldots,E_d$ 中各有一列 $u_j$，其中 $u_0=1$。版本的实读数为 $s$，满足
$$
              A_j u_j=s u_{j-1},\qquad
              u_j\text{ 为整数列},\qquad \|u_j\|\le e^M .
$$
同一级所有站点和版本共用 $A_j$。$M\ge1$。站点 $p$ 的全部第 $j$ 级列在维数至多 $b_j$ 的固定空间中。不同站点的空间可以相交。把各站点该空间的一组正交基乘 $e^M$，称为这个站点的第 $j$ 级全表。

给内部两两不交的区间 $[h'_i,h_i]\subset(0,\infty)$。第 $i$ 个匹配各对的两端可各自选择版本，要求其读数满足
$$
                  h'_i e^g\le |s-t|\le h_i .
$$
端点数记为 $m_i$。令 $Q=N^{1/d}$，$t_j=Q^j/N$。每个站点独立以概率 $t_j$ 入样，取样本站点第 $j$ 级全表的并列阵 $Y_j$。用 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s1) 的费用，定义
$$
       B_{i,j}=\mathbb E[r_{j,h_i}(Y_j)-r^-_{j,h_i}(Y_j)] .
$$
这个量在指定匹配、配对和所用版本之前就能定义。$B_{i,1}=0$。

**计数式。** 存在仅依赖 $d$ 的常数 $C_d$，使得当 $g\ge C_d M$ 时，
$$
 \sum_i m_i
 \le C_d Q\left(N\sum_{j=1}^d b_j+
             \sum_{j=2}^d\frac1{t_j}\sum_i B_{i,j}\right).        \tag{1}
$$
当每个 $b_j$ 有界，若多出的费用之和在除以各自的 $t_j$ 后总共为 $O_d(N)$，右边就是 $O_d(N^{1+1/d})$。这里 $d$ 可以预先任取，$C_d$ 也可以取成关于 $d$ 的单指数。尚无一般证明保证多出的费用满足这一估计。

<a id="s2"></a>

## 2　抽样比较

固定一轮，略去 $i$。每个端点在第 $j$ 级只用这一轮所选的那一列。按概率 $t_j$ 独立抽端点，记所得列阵为 $Z_j$。写
$$
     a_j=t_j^{-1}\mathbb E r_{j,h}(Z_j),\qquad
     D_j^*=t_j^{-1}\mathbb E G_j(Y_j).
$$
第零级按 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s3) 取值。故 $a_0\ge(1-e^{-1})m_i$，因为非空时费用至少为一，非空概率至少为 $1-e^{-m_i/N}$。

取 $p=t_{j-1},\ t=t_j$。按第 $j-1$ 级抽样，凡有端点入样的对都取出。每对取出的概率至多 $2p$，所取对数期望至多 $pm_i$。在 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s3) 式 (3) 中使用这些对，并独立抽取第 $j$ 级全表 $Y_j$ 作背景。左边的下一级观察包含 $Z_{j-1}$。

估计右边加差列的费用。每对的差列外积至多是两根端点列外积之和的两倍。把所选对的端点列全部乘 $\sqrt2$，与不乘相比，费用至多多 $O(1/g)$ 乘所选对数。固定极小点后用行列式引理即可，因为增加的列阵秩至多是对数的两倍。故由次模性，期望新增费用至多为
$$
         2p\sum_{\text{端点 }v}\mathbb E
                [r_{j,h'}(Y_j+u_{v,j})-r_{j,h'}(Y_j)]+O(pm_i/g).
$$
把背景换成同一样本上各端点的所选单列，只会增大这份边际费用。全表的协方差支配单列的外积，可按 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s2) 将剩余部分分解为额外的列。若端点本身已入样，则仍须计重复加一列的费用，至多 $(\ln2)/(2g)$。

设 $\phi(x)$ 为独立以概率 $x$ 抽端点时这些单列的期望 $r_{j,h'}$。上式的和至多为
$(1-t)\phi'(t)+O(m_i/g)$，由次模性 $\phi$ 凹，$\phi'(t)\le\phi(t)/t$。在 $t=1$ 时第一项直接为零。按同一样本耦合，由 [2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s2) 式 (2) 有
$$
                 \phi(t)\le3t(a_j+D_j^*).
$$
合并这些估计得
$$
 a_{j-1}\le 12(1-t)a_j+(2Q+12)D_j^*+O(jm_i M/g).                  \tag{2}
$$
最后一级不会留下 $a_d$。

<a id="s3"></a>

## 3　相加

迭代 (2)，把 $O(d\,12^d m_i M/g)$ 吸收到左侧。对各轮求和时，每一级的全表可以每轮用同一份随机样本。[2163](2163_a_discount_on_lower_degrees_controls_every_subtable.md#s1) 式 (1) 给出
$$
   \sum_i D_{i,j}^*
   \le t_j^{-1}\left[g^{-1}\mathbb E L_\eta(Y_j)+\sum_i B_{i,j}\right]
   \le O(N b_j)+t_j^{-1}\sum_i B_{i,j}.
$$
末步先逐列用范数 $e^M$ 估计，再取列数的期望。代回即得 (1)。

<a id="s4"></a>

## 4　费用何时为零

第 $j$ 级只观察全表时，若在低次费用减半的某个极小点中 $F_{j-1,h_i}=0$，这份全表的费用差为零。一般地，若该极小点的低次部分为 $B$，费用差至多为 $F_{j-1,h_i}(B)/(2g)$。这是把同一个极小点拿去试算原费用得到的。逐次取最坏上界只能给出 $O_d(t_j N b_j)$，乘以轮数后不足以证明一般的近线性界。

对 [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md#s4) 的站点线性读数，$b_j\le\binom{b+j}j$。这里每次读一个实数，任意精度区间之间都允许有很大的公共前缀。相比 [2149](2149_first_separation_at_exponentially_small_gaps.md)，省去了两端对数精度的比值要求，代价是 (1) 右边保留一项低次费用。
