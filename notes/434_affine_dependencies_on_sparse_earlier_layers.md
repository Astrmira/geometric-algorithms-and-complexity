# 434　很少的早期行也能精确推出后来的三点限制

2026-12-18 · [English proof](#english) · [长行的平均重数](433_long_rows_in_ordered_affine_lifts.md#main) · [弱网中的误差代价](435_exponential_amplification_in_planar_weak_net_obstructions.md#main)

<a id="main"></a>

## 1　固定横坐标，允许任意一份高度表

给定标号及实横坐标，规定每行内横坐标互异。对 $x_u<x_z<x_v$ 记
$$
        L_{uzv}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                         -\frac{x_z-x_u}{x_v-x_u}Y_v .
$$
一个三元组总按横序写。称一批行**推出**三元组 $P$，若 $L_P$ 是这些行内部三点泛函的实线性组合。等价地，在这些行上都与 $x$ 成仿射关系的每份高度表 $Y$ 均满足 $L_P(Y)=0$。推论可以使用行与行之间的公共标号。一条行只保留某个标号集内的部分时，仅准使用这部分的三元组。

**引理 1。** 行按层给出，层号较小者称为早期行，同层不互用。设每行长至少 $q\ge3$，标号数和层数至多 $q^C$。每个标号在一层内至多使用 $A$ 次。若某行没有任何一个三元组能由早期行推出，称之为例外行。例外行总数至多为
$$
                             O_C(AN/q),                              \tag{1}
$$
其中 $N$ 是标号数。

**证明。** 对每层，在全部早期行的公共仿射解空间中选一个函数。该层例外行内每个三点泛函在此空间上均非零，避开有限个真子空间就能同时使这些泛函均不为零。只留例外行并逆转层序，各层所选函数满足 [433](433_long_rows_in_ordered_affine_lifts.md#main) 的条件，$B=2$，可固定例如 $\delta=1/4$。用 $D_*\le AN$ 即得 (1)。$\square$

<a id="mainthm"></a>

## 2　推导所用行和内部标号都可以不交

令 $r\to\infty$。有 $N=rm$ 个标号，$J=rD$ 行，按层排列。各行长在 $[m,2m]$ 中，所有规模至多为 $r$ 的固定次幂。固定 $s>0$，假设
$$
       m,D\ge r^s,\qquad
       \max_{u,i} d_i(u)\le D r^{-s},                               \tag{2}
$$
其中 $d_i(u)$ 为标号 $u$ 在第 $i$ 层内的行度数。每行可以预先禁止至多 $m^3 r^{-s}$ 个三元组。

**定理 2。** 任意固定 $\epsilon>0$，除 $o(J)$ 行外，每行至少有
$$
                      m^3 r^{-\epsilon}                              \tag{3}
$$
个未禁止三元组 $P$，每个都有至少 $\min(m,D)r^{-\epsilon}$ 份下述推导。

* 每份至多用 $r^{1+\epsilon}$ 条早期行及 $r^{1+\epsilon}$ 个标号。参与的行只在相应的标号集内使用，且每行至多用 $r^\epsilon$ 个标号。
* 对固定的 $P$，不同份之间行不交，标号集除 $P$ 的三个标号外也不交。
* 每份都精确推出 $P$。这里不保证线性组合的系数很小。

<a id="sample"></a>

## 3　先取两次独立样本

取 $0<\kappa<\min(s,\epsilon)/10$，写 $w=r^\kappa$。各标号独立以概率 $\theta=w/m$ 入样，各行独立以概率 $\pi=w/D$ 入样，两类抽样独立。将入样行限于入样标号。除概率比 $r$ 的任意固定负幂都小的事件外，同时有以下界。

* 标号数和行数各不超过 $2rw$。
* 每一条原行在标号样本内的长度在 $[w/2,4w]$ 中。
* 每一层内的入样行在每个标号上至多出现 $\log^2(2r)$ 次。

前两条由二项尾界和并界得到。第三条的均值至多 $w r^{-s}<1$，也可用二项尾界。称上述事件为成功。

对入样行定义失败。若样本不成功，或行内出现被禁止的入样三元组，或样本中没有任何本行三元组能由样本中的早期行推出，则本行失败。成功时取 $q=\lfloor w/2\rfloor$，标号数和层数至多为 $q$ 的某个固定次幂。由 (1) 最后一类失败行至多 $O(r\log^2(2r))$。条件于一条行入样，其含有被禁止三元组的概率至多 $m^3 r^{-s}\theta^3=w^3 r^{-s}$。因此失败行的期望总数为 $o(rw)=o(\pi J)$。除 $o(J)$ 条原行外，条件于本行入样，成功且本行没有失败的概率至少为 $1/2$。

固定这样一行。对其中每个未禁止的 $P$，另取同参数的独立行和标号样本，但只取早期行，并强制 $P$ 的三项在标号样本内。设 $p_P$ 是能在定理所述规模内用该样本推出 $P$ 的概率。由原抽样成功时的规模界及并界，
$$
                 \frac12\le \theta^3\sum_{P}p_P .                   \tag{4}
$$
确实，给定本行及 $P$ 入样，严格在本层之前的行和其他标号仍按原概率独立抽取。这里不对整份样本成功与否再作条件化。原行至多有 $8m^3$ 个三元组，故至少 $m^3/(4w^3)$ 个未禁止 $P$ 满足 $p_P\ge1/(32w^3)$。

<a id="colors"></a>

## 4　同一三元组的多份推导

对这样的 $P$，取 $b=\lfloor\min(m,D)/w\rfloor$ 种颜色。给所有早期行及 $P$ 以外的所有标号独立均匀染色。在各色内再独立保留行和标号，概率分别为 $b\pi$ 与 $b\theta$。把 $P$ 加回每种颜色。每个单色样本的边缘分布正是 (4) 所用分布。能够推出 $P$ 的合格颜色数期望至少为 $b/(32w^3)$，不要求各色成功事件独立。取达到期望的实现，每色取一份推导。由 $\kappa<\epsilon/10$ 得到 (3) 及定理其余各项。$\square$

如果需要行内互不相交的目标，从 (3) 中贪心取出即可。每取一个至多删 $12m^2$ 个三元组，能取 $\Omega(mr^{-\epsilon})$ 个。不同目标之间无需共用颜色或推导。

<a id="english"></a>

## English proof

### 1. Consequences of earlier rows

For fixed abscissae, distinct within rows, write
$$
 L_{uzv}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                         -\frac{x_z-x_u}{x_v-x_u}Y_v
              \qquad(x_u<x_z<x_v).
$$
A family of rows implies a triple $P$ if $L_P$ belongs to the real span of its within-row triple functionals. Equivalently $L_P$ vanishes on every height vector affine in $x$ separately on each row. A row restricted to a label set contributes only triples in that set.

Order the levels, allowing only strictly earlier levels to imply a triple. Suppose there are $N$ labels, the number of labels and levels is at most $q^C$, row lengths are at least $q\ge3$, and the maximum degree within a level is $A$. At most
$$
                           O_C(AN/q)                               \tag{1}
$$
rows have no triple implied by earlier rows. Indeed for each level choose a generic vector in the common affine solution space for all earlier rows. On all exceptional rows at this level simultaneously, no three of the resulting points are collinear, by avoidance of a finite union of proper subspaces. Retain only the exceptional rows and reverse the level order. This gives [433](433_long_rows_in_ordered_affine_lifts.md#main) with $B=2$, $\delta=1/4$ and $D_*\le AN$, proving (1).

### 2. Sparse implications

Suppose $N=rm$, $J=rD$ rows have lengths in $[m,2m]$, and all sizes are polynomially bounded in $r\to\infty$. For a fixed $s>0$ assume $m,D\ge r^s$ and maximum degree within a level at most $Dr^{-s}$. Forbid at most $m^3 r^{-s}$ triples in each row in advance.

**Theorem 2.** For every fixed $\epsilon>0$, all but $o(J)$ rows have at least $m^3r^{-\epsilon}$ allowed triples $P$ each with at least $\min(m,D)r^{-\epsilon}$ implications. Each uses at most $r^{1+\epsilon}$ earlier rows and as many labels, with at most $r^\epsilon$ labels used per row. For a fixed $P$ the implications have disjoint row sets and share no labels outside $P$. There is no upper bound asserted on the coefficient norm.

### 3. Independent sampling

Choose $0<\kappa<\min(s,\epsilon)/10$ and put $w=r^\kappa$. Sample labels with probability $\theta=w/m$ and rows with probability $\pi=w/D$, all independently. Restrict rows to sampled labels. With failure probability smaller than any fixed inverse power of $r$, there are at most $2rw$ sampled rows and as many sampled labels, every original row retains between $w/2$ and $4w$ labels, and each label is used by at most $\log^2(2r)$ sampled rows per level. These follow from binomial tails and a union bound, with mean at most $w r^{-s}<1$ for the last count.

Call a sampled row unsuccessful if these global bounds fail, if a forbidden triple survives in it, or if no surviving triple in it is implied by the earlier restricted sample. Under the global bounds the last kind costs $O(r\log^2(2r))$ rows by (1) with $q=\lfloor w/2\rfloor$. Conditional on sampling the row, forbidden triples cost probability at most $w^3r^{-s}$. The expected number of unsuccessful rows is $o(rw)=o(\pi J)$. For all but $o(J)$ original rows success conditional on sampling that row thus has probability at least $1/2$.

Fix one such row. For each allowed triple $P$, force its three labels into a new sample of the same parameters and use only earlier rows. Let $p_P$ denote the probability that this sample implies $P$ within the size bounds of the theorem. Conditional on sampling the target row and the triple, the earlier rows and other labels in the first experiment retain their independent distributions. By a union bound,
$$
                         1/2\le \theta^3\sum_P p_P.
$$
We did not condition on the global size bounds here. Since there are at most $8m^3$ triples, at least $m^3/(4w^3)$ allowed triples have $p_P\ge1/(32w^3)$.

### 4. Disjoint witnesses

For one such $P$, color all earlier rows and all labels outside $P$ independently and uniformly with $b=\lfloor\min(m,D)/w\rfloor$ colors. Within each color independently retain rows with probability $b\pi$ and labels with probability $b\theta$, adding $P$ to every color. Each color individually has exactly the required distribution. The expected number of successful colors is at least $b/(32w^3)$. Choose a realization attaining this lower bound. Since $\kappa<\epsilon/10$ this gives all claims. Greedy selection also yields $\Omega(m r^{-\epsilon})$ disjoint target triples per good row, since each choice removes at most $12m^2$ candidates.
