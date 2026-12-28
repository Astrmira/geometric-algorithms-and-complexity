# 1910　从真实弦高到逐点求值秩，只需两套错开的二进网格

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [有序行](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [时间差分块](373_multiple_matchings_at_separated_scales_of_affine_error.md#time) · [两端首次分开](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#read) · [有限核验](../experiments/handbook_20261223/first_differences_and_block_decoding.py) · [English proof](#english)

<a id="main"></a>

## 1　实数读数和可选的公共改写

在 $N$ 个平面标号上有 $J$ 行 $S_i$，每行至多 $m$ 项，行内标号互异。设 $0<H_1\le\cdots\le H_J$，仿射函数 $\ell_i$ 满足
$$
                   |y_p-\ell_i(x_p)|\le H_i/100\quad(p\in S_i).
$$
给定 $A\ge1$。对每行、每条仿射函数 $g$、每个 $h>0$ 及正整数 $t$，要求
$$
 \#\{p\in S_i:|y_p-g(x_p)|\le h/16,\quad
             \#\{k<i:p\in S_k,\ H_k\ge h\}\ge t\}
                     \le A(m/t+1).                                  \tag{1}
$$

每行任取常数 $\alpha_i$ 及仿射函数 $d_i$，在该行有 $1\le d_i(x_p)\le2$。各次出现任给一个实数 $u_{ip}$，满足
$$
  \left|u_{ip}-\alpha_i-\frac{y_p-\ell_i(x_p)}{d_i(x_p)}\right|
                       \le H_1/1000 .                               \tag{2}
$$
例如 $d_i=1$ 时可取 $u_{ip}=y_p-s_i x_p$，其中 $s_i$ 是 $\ell_i$ 的斜率。若 $0\le x_p\le1$，取 $d_i(x)=x+1,\ \alpha_i=s_i$，则可取从 $(-1,\ell_i(-1))$ 到 $p$ 的割线斜率。各行允许独立选读法。

取有限的 $B\ge24(1+H_J+\max|u_{ip}|)$，写 $v_{ip}=1/6+u_{ip}/B$，$D_*=\lceil\log_2(1000B/H_1)\rceil$。对每行选 $\beta_i=0$ 或 $1/3$，使 $v_{ip}+\beta_i$ 在该行全落入同一个长度 $2^{-j_i}$ 的半开二进格，其中
$$
                 j_i=\lfloor\log_2(B/H_i)\rfloor .
$$
总能选到。两套边界相隔至少 $2^{-j_i}/3$，而该行的跨度至多 $0.022 H_i/B$。平移后全部数在 $[0,1)$ 内。

取小数点后前 $D_*$ 个二进位，二进有理数用末尾为零的写法。允许在每行独立地把这些词改写为任意域 $\mathbb F$ 上的向量 $z_{ip}$，只须保持同行任意两词**首次不同的下标**，相同词给相同向量。可以逐位扣掉任意行公共向量。甚至在每个共同前缀处分开选择两个不同的域元素来写下一位。真实坐标没有位数假设，$D_*$ 不进入下式。

<a id="bound"></a>

## 2　任意保留的出现

在全部出现中任意选取 $E$。只对 $E$ 内的向量在每个 $p$ 处计算求值秩
$$
 r_p(D)=\operatorname{rank}\big(z_{ip}^{\alpha}\big)_{i:(i,p)\in E,\ |\alpha|\le D},
                \qquad L=\lceil\log_2(2+Jm)\rceil .
$$
空表秩为零。

**定理。** 有绝对常数 $C$，对每个整数 $1\le t\le m$，
$$
       \boxed{\quad |E|\le C L\frac{J A m}{t}
                  +C L^5 t\sum_p r_p(\lceil C L^4\rceil).\quad}       \tag{3}
$$
若要全表一律用两个固定网格，可以计算两份向量在每个位置合在一起的求值秩，或将两份秩相加。选用的那份向量已包含在其中。

**证明。** 只在 $E$ 内按标号数出现，略去每个标号最初 $t$ 次，代价至多 $t\sum_p r_p$。对余下的 $(i,p)$，记此前倒数第 $t$ 次出现的行号为 $k$。按 $w\le i-k<2w$ 分档，$w$ 取二的幂。每行每档不足 $8Am/t$ 项的全略去，代价至多 $8LJAm/t$。

固定一档，按原行号分块 $bw+1,\ldots,(b+1)w$，末块截断。每个标号在一个块的此档至多有 $t$ 次余下出现，否则最后一次的时间差小于 $w$。同时这档每次余下出现的 $t$ 次先前使用均有高度至少
$$
      h_b=H_{\max(1,(b-2)w+1)},\qquad
      H_b^+=H_{\min(J,(b+1)w)}\ge H_i .
$$
这是 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#time) 的时间差分块。对有余项的一行，在同一档内考虑未扰动读数 $\alpha_i+(y_p-\ell_i(x_p))/d_i(x_p)$。与一个给定实数相差至多 $h_b/32$ 的项都在半宽 $h_b/16$ 的仿射带内，由 (1) 至多有 $2Am/t$ 个。故在这档每行内能取不交的对，覆盖至少一半余项，未扰动读数之差均大于 $h_b/32$。取极大配对即可，因为剩余项均靠近其中任一项。

未扰动读数跨度至多 $H_b^+/50$，所以每个使用块有 $H_b^+>(50/32) h_b$。每对在 (2) 后仍相距大于 $h_b/40$。于是首次不同的位号 $\ell$ 满足
$$
               \log_2(B/H_b^+)<\ell\le
                         \lceil\log_2(40B/h_b)\rceil.               \tag{4}
$$
下界用所选网格中共同的前 $j_i$ 位。上界用半开格的长度，且在截断前已经分开。

按 $b$ 模三分组，一组内下一个使用块的 $h$ 至少为上一块的 $H^+$。每个区间 $[\log_2 h_b,\log_2 H_b^+]$ 长度大于 $\log_2(50/32)$，内部不交。满足 (4) 的区间必碰到一个只依赖 $\ell,B$ 的常长区间，故每个 $\ell$ 至多来自常数个块。每个标号在一块至多出现 $t$ 次，因此 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) 逐档适用，$b_p\ll t$。端点数至多 $Jm$，无需按原二进词长付费。各档求值秩逐点至多是所给的 $r_p$，共至多 $L$ 档。加回略去的出现即得 (3)。$\square$

<a id="power"></a>

## 3　适用于每一个超线性幂次

设 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 在固定 $a=q/(q-1)\ge3$ 下成立，$N,J=m^{a+o(1)}$，各行长度、各标号总度为 $m^{1+o(1)}$。可把最大行长作为这里的 $m$，$A=m^{o(1)}$。允许对每行另外选拟合线，只要保留原窄带条件。对上面全部选择和任意保留表 $E$，记
$$
                S=\sum_p r_p\big(\lceil C_a(\log(2m))^4\rceil\big).
$$
有
$$
                  |E|\le m^{o(1)}\sqrt{m^{a+1}S}.                  \tag{5}
$$
确实 $S\le |E|\le Jm$。当 $S\ge J/m$ 时，取 $t$ 为 $\sqrt{Jm/S}$ 向上取整，用 (3)。更小时，每个出现过的标号贡献至少一秩，故 $|E|\le m^{1+o(1)} S$，也满足 (5)。

特别地，任何 $m^{a+1-o(1)}$ 次出现都需要 $S\ge m^{a+1-o(1)}$。而且固定 $0<\sigma<1$，每个点任取一份秩至多 $m^{1-\sigma}$ 的局部子表，**所有点合计**至多有 $m^{a+1-\sigma/2+o(1)}$ 次出现。只需把这些子表的并取作 $E$。断言在减去任意行公共向量之后仍有效。

这个结论使用实际实数及水平分母，未把实数变形解释成一个形式参数。限制落在多尺度读数上。单个原始数 $y_p-s_i x_p$ 在固定 $p$ 处关于 $s_i$ 为一次式，其各位在同一处的多项式求值秩仍可很高，故 (5) 单独没有排除超线性幂次。

---

<a id="english"></a>

# 1910　From actual chord heights to local evaluation ranks using two shifted dyadic grids

## 1　Real readouts and common recoding within rows

On $N$ planar labels take $J$ rows $S_i$ of at most $m$ distinct labels each. Suppose $0<H_1\le\cdots\le H_J$ and the affine functions $\ell_i$ satisfy
$$
                    |y_p-\ell_i(x_p)|\le H_i/100\quad(p\in S_i).
$$
For some $A\ge1$, every row, affine function $g$, $h>0$ and positive integer $t$ satisfy
$$
 \#\{p\in S_i:|y_p-g(x_p)|\le h/16,\
            \#\{k<i:p\in S_k,\ H_k\ge h\}\ge t\}
                      \le A(m/t+1).                                 \tag{1}
$$

For each row take any constant $\alpha_i$ and affine function $d_i$ with $1\le d_i(x_p)\le2$ on that row. At each occurrence choose a real $u_{ip}$ with
$$
   \left|u_{ip}-\alpha_i-\frac{y_p-\ell_i(x_p)}{d_i(x_p)}\right|
                      \le H_1/1000.                                 \tag{2}
$$
For $d_i=1$ we can use $u_{ip}=y_p-s_i x_p$, where $s_i$ is the slope of $\ell_i$. For $0\le x_p\le1$, take $d_i(x)=x+1,\ \alpha_i=s_i$ to use the slope from $(-1,\ell_i(-1))$ to $p$. The choice is independent on each row.

Fix a finite $B\ge24(1+H_J+\max|u_{ip}|)$, and put $v_{ip}=1/6+u_{ip}/B$, $D_*=\lceil\log_2(1000B/H_1)\rceil$. On each row choose $\beta_i=0$ or $1/3$ so that the $v_{ip}+\beta_i$ are all in one half-open dyadic cell of length $2^{-j_i}$, where
$$
                 j_i=\lfloor\log_2(B/H_i)\rfloor .
$$
This is always possible. The two boundary sets are separated by at least $2^{-j_i}/3$ and the span is at most $0.022H_i/B$. All shifted values lie in $[0,1)$.

Keep the first $D_*$ binary digits after the binary point, using terminating expansions at dyadic rationals. Each row may recode its words by vectors $z_{ip}$ over any field $\mathbb F$, subject only to preserving the **index of first difference** for every two words in that row and giving identical words the same vector. In particular an arbitrary common vector can be subtracted on a row. Even the two output symbols for the next bit can be chosen independently at each common prefix, as long as they differ. The real coordinates have no bit bound and $D_*$ does not enter the estimate.

## 2　An arbitrary retained set

Choose any subset $E$ of the occurrences. At each $p$ take the evaluation rank only on the retained vectors,
$$
 r_p(D)=\operatorname{rank}\big(z_{ip}^{\alpha}\big)_{i:(i,p)\in E,\ |\alpha|\le D},
                 \qquad L=\lceil\log_2(2+Jm)\rceil .
$$
Empty sets have rank zero.

**Theorem.** With an absolute $C$, for each integer $1\le t\le m$,
$$
             |E|\le C L\frac{J A m}{t}
                  + C L^5 t\sum_p r_p(\lceil C L^4\rceil).           \tag{3}
$$
For two fixed grids used throughout, one can instead count the rank on the union of their vectors at each site, or sum their two ranks. This includes the selected vectors.

**Proof.** Count uses of each label within $E$, skipping its first $t$ occurrences at cost at most $t\sum_p r_p$. At each remaining $(i,p)$ let $k$ index its $t$th previous use. Group by $w\le i-k<2w$ for powers of two $w$. Drop every row within a group in which it has fewer than $8Am/t$ terms, losing at most $8LJAm/t$ occurrences.

Fix a group. Partition the original row indices into blocks $bw+1,\ldots,(b+1)w$, truncating the last. Each label has at most $t$ remaining occurrences per block in the group, since otherwise the last would have time difference shorter than $w$. At each retained occurrence the previous $t$ uses all have heights at least
$$
       h_b=H_{\max(1,(b-2)w+1)},\qquad
       H_b^+=H_{\min(J,(b+1)w)}\ge H_i .
$$
This is the time-difference partition of [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#time). In one retained row and group consider the unperturbed values $\alpha_i+(y_p-\ell_i(x_p))/d_i(x_p)$. Those within $h_b/32$ of a given real number lie in an affine strip of half-width $h_b/16$. There are at most $2Am/t$ of them by (1). Hence disjoint pairs differing by more than $h_b/32$ cover at least half the remaining terms in that row and group. Take a maximal matching, since all leftovers are close to any one of them.

The unperturbed span is at most $H_b^+/50$, so every used block has $H_b^+>(50/32)h_b$. Each paired difference still exceeds $h_b/40$ after (2). Thus the first differing digit $\ell$ satisfies
$$
                \log_2(B/H_b^+)<\ell\le
                           \lceil\log_2(40B/h_b)\rceil .              \tag{4}
$$
The lower bound uses the common first $j_i$ digits. The upper bound follows from cell length, and the separation occurs before truncation.

Group the blocks modulo three. In one class the next used $h$ is at least the previous $H^+$. The intervals $[\log_2 h_b,\log_2 H_b^+]$ have disjoint interiors and lengths greater than $\log_2(50/32)$. Those contributing a fixed $\ell$ by (4) meet a common bounded-length interval depending only on $\ell,B$, so only constantly many contribute. Each label occurs at most $t$ times per block. Apply [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english) to each time-difference group with $b_p\ll t$. There are at most $Jm$ ends, independently of the original word length. Each group has ranks bounded site by site by the given ranks. Summing over at most $L$ groups and restoring the skipped terms proves (3). $\square$

## 3　Every superlinear power

Assume item 4 of [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) with fixed $a=q/(q-1)\ge3$, so $N,J=m^{a+o(1)}$ and the row lengths and label degrees are $m^{1+o(1)}$. We can use the maximum row length as $m$, with $A=m^{o(1)}$. One can reselect the affine fits within the prescribed narrow strips. For all the above choices and every retained set $E$ write
$$
                  S=\sum_p r_p\big(\lceil C_a(\log(2m))^4\rceil\big).
$$
Then
$$
                     |E|\le m^{o(1)}\sqrt{m^{a+1}S}.               \tag{5}
$$
Indeed $S\le|E|\le Jm$. For $S\ge J/m$ take $t=\lceil\sqrt{Jm/S}\rceil$ in (3). For smaller $S$, each active label contributes at least one to $S$, so $|E|\le m^{1+o(1)}S$, which also suffices.

In particular any $m^{a+1-o(1)}$ occurrences require $S\ge m^{a+1-o(1)}$. For any fixed $0<\sigma<1$, choose one local subset of rank at most $m^{1-\sigma}$ at each label. Their union contains at most $m^{a+1-\sigma/2+o(1)}$ occurrences by taking it as $E$. This remains true after arbitrary common translations on each row.

The argument uses actual real data and affine denominators. Its conclusion concerns the multiscale readouts. The scalar $y_p-s_i x_p$ is linear in $s_i$ up to translation at a fixed $p$, but its successive bits can have high polynomial evaluation rank there. Thus (5) alone does not exclude superlinear powers.
