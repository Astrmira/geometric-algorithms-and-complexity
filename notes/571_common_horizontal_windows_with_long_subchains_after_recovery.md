# 571　恢复后重新选公共横窗，每个窗里保住长子链

2026-12-18 · [English proof](#english) · [原来的横距表](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) · [不平衡关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [严格凹链](422_all_chords_on_the_same_long_chains_at_every_rank_exponent.md#main)

<a id="main"></a>

## 1　同时控制整批三元组

写 $f_2(R)$ 为平面凸集弱 $1/R$ 网的最坏最小大小。假设不存在固定 $\epsilon>0$ 使 $f_2(R)=O(R^{3/2-\epsilon})$。固定整数 $\ell\ge3$、$A\ge1$ 及 $0<\sigma<1/3$。以下沿 [405 第 2 节](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 的序列，$m$ 为其行长，令
$$
          \delta=\exp(-\sqrt{\ln m}),\qquad F=\exp((\ln m)^A).
$$

**定理 1。** 从 422 的同一批恢复中能选出 $m^{3+o(1)}$ 行，标号数至多 $m^{3+o(1)}$，以及一列全表共用的实数 $\xi_1<\cdots<\xi_\ell$。置 $d_a=\min_{b\ne a}|\xi_b-\xi_a|$。每行 $i$ 在每个窗口
$$
                   [\xi_a-\delta d_a,\xi_a+\delta d_a]
$$
内保留同样多的 $d=m^{1-o(1)}$ 个标号，记其集为 $V_{ia}$。真实横坐标和每份恢复横坐标都在相应窗口内。还可给每行指定一个正闭区间 $[A_b,B_b]$，相邻非空区间满足 $A_{b+1}\ge F B_b$，每个区间每标号至多用 $m^{o(1)}$ 次。所有窗口在以下结论中同时有效。

* 每行保留严格凹性。固定不同窗口 $a<c<e$，对每行任取 $p\in V_{ia},q\in V_{ic},r\in V_{ie}$。记 $S_{pq}=(y_q-y_p)/(x_q-x_p)$，$E_{pqr}$ 为中间高度减去端点内插。令
$$
                      K_{ace}=\frac{(\xi_c-\xi_a)(\xi_e-\xi_c)}{\xi_e-\xi_a}.
$$
则对本行的区间，
$$
             E_{pqr}\in[A_b,B_b],\qquad
             S_{pq}-S_{qr}=(1+O(\delta))\,E_{pqr}/K_{ace}.         \tag{1}
$$
因此对同一组固定窗号，相邻层的全部正斜率差也分开至少 $F/2$ 倍。不要求两臂长度相互可比。
* 标号共用时两行的割线斜率区间仍相互分离如 422。上述性质对每个标号分别任取一套恢复也成立。保留 $m^{2-o(1)}$ 套种子标号两两不交的方案，每套至多用 $m^{1/3+\sigma}$ 个原标号作种子。恢复为有界深度连线、求交表达式，恢复误差 $E_{pqr}$ 相对真实值的偏差至多 $2^{-m^{1-o(1)}}$，同 419。

这里每个区间只控制所属行的误差范围，区间内最大值与最小值的比可以很大。下篇处理层数、每层行数和同层共用标号的问题。

<a id="parameters"></a>

## 2　先固定秩门槛

从 [422 第 2–4 节](422_all_chords_on_the_same_long_chains_at_every_rank_exponent.md#time) 取该证明中已经同时选好的 $j=0$ 那一档。具体使用 $t_0=\lfloor W^{100}\rfloor=m^{o(1)}$，以及
$$
              D_{t_0}\le m/W^{90},\qquad d_0=\lfloor m/W^{12}\rfloor.
$$
将每行保留到 $d_0$ 项。两侧秩差均至少 $D_{t_0}$ 的三点，其真实和恢复误差都在本行的区间中。区间内标号重数至多 $t_0$。这直接使用 422 证明中的端档，无需将固定 $\lambda<1$ 的渐近式代入 $\lambda=1$。

保留 $J=m^{3+o(1)}$ 行、至多 $N=m^{3+o(1)}$ 个标号。将每行按横序分出 $\ell$ 块，各取 $d_1=\lfloor d_0/(2\ell)\rfloor$ 项，相邻块间空出 $d_1$ 项。跨三块任取三点都过秩门槛。在真实表上，跨块的任一对均能配一个第三块的点。若本行在 422 该档的下高度是 $h$，则三点误差大于 $h/32$。故这对横距至少为 $h/(640H_i)$，由 [419 式 (3)](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#sets) 与 422 式 (1)，每点的恢复横移是横距的 $o(\delta)$ 倍。

<a id="quantile"></a>

## 3　在删短的行上重作横距表

原行中少数例外对，删短后占比可能很大。这里重新证明公共表。由 [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main)，以行中任一点为中心，除至多 $b=m^{o(1)}$ 个例外，其余横差都在至多 $b$ 个有符号二进档。可取 $b\ge1$，增大一倍处理 378 中的共同正仿射变化。删项不影响此性质。

取 $f=\lceil b^2\delta^{-3}\rceil$、$t=\lceil d_1/f\rceil$。把全表标号按真实横坐标排序，分成至多 $G$ 个连续块，各至多 $\lceil N/G\rceil$ 项，每块首项横坐标列入 $Z$。可取 $G=m^{o(1)}$ 使除 $o(J)$ 行外，任一全表块在每行均少于 $t$ 项。

确实，若全表块有 $n'$ 项，设至少 $t$ 项落入其中的行数为 $u$。限制这些行到该块，用 397 式 (2)，$L=\lceil\log_2(2J)\rceil$，有
$$
       ut\le u+O(n'L+(n'u)^{2/3}L^{1/3}),\qquad
       u=O(n'L/t+(n')^2 L/t^3).
$$
故总计至多 $O(NL/t+N^2 L/(G t^3))$。首项为 $o(J)$，可取 $G=\lceil L(1+N^2 L/(Jt^3))\rceil=m^{o(1)}$。对每条余行，含其至少 $t$ 项的横区间一定遇到 $Z$，并列坐标也成立。

在任意两个不同的行内块之间，固定一个块中的点 $v$。以 $x_v$ 为中心，把每个有符号档再切成 $O(1/\delta)$ 个区间，长度至多该档最短距离的 $\delta/100$ 倍。只数另一块中的点，忽略少于 $t$ 项的小区间以及例外。忽略数至多
$$
                     b+O(bt/\delta)=o(d_1).
$$
故可从每块选一个代表，使任意两个代表按两个方向都未被忽略，独立均匀选取后取并即可。对每个代表，用与它最近的另一代表作中心。它所在的小区间有至少 $t$ 个本块标号，且有一个公共表坐标。取该坐标为本窗中心，留这 $t$ 个标号。每个中心偏离代表的距离不超过最近代表间距的 $\delta/100$ 倍。任意两窗中心距离与相应代表距离相差至多相对 $2\delta/100$。故连同恢复误差，均在定理规定的窗口内。

<a id="product"></a>

## 4　同时统一各窗

按中心清单选行数最多的一种，仅损失 $G^\ell=m^{o(1)}$ 倍。422 的非空区间相邻分开至少两倍，再按次序模 $\lceil\log_2 F\rceil+1$ 选行数最多的一类，仍有 $m^{3+o(1)}$ 行。对每一组三窗，全部横距均为中心距离乘 $1+O(\delta)$，代入恒等式
$$
           E_{pqr}=\frac{(x_q-x_p)(x_r-x_q)}{x_r-x_p}
                          (S_{pq}-S_{qr})
$$
即得 (1)。$\square$

当 $\ell\ge4$ 时，取 $a<c<e<f$。左窗对与右窗对的割线可**独立选取**。两斜率之差为 $S_{pq}-S_{qr}$ 与 $S_{qr}-S_{rs}$ 之和，$s\in V_{if}$。因此对固定四窗，这些差全落在本层区间按 $K_{ace}^{-1}+K_{cef}^{-1}$ 同步缩放并加相对 $O(\delta)$ 余量的范围内。

<a id="english"></a>

## English proof

Suppose there is no fixed $\epsilon>0$ giving $f_2(R)=O(R^{3/2-\epsilon})$ for planar convex weak nets. Fix integers $\ell\ge3,A\ge1$ and $0<\sigma<1/3$. Use the sequence of Note 405 with row length parameter $m$. Set $\delta=\exp(-\sqrt{\ln m})$ and $F=\exp((\ln m)^A)$.

**Theorem.** On $m^{3+o(1)}$ rows and at most $m^{3+o(1)}$ labels one can choose common horizontal centres $\xi_1<\dots<\xi_\ell$. Each row retains $d=m^{1-o(1)}$ labels in each window of radius $\delta\min_{b\ne a}|\xi_b-\xi_a|$ about $\xi_a$. Assign each row an interval $[A_b,B_b]$ of positive vertical errors, with $A_{b+1}\ge F B_b$. Label multiplicity per interval is $m^{o(1)}$. For any three slots $a<c<e$ and any choice $p,q,r$ from the corresponding row blocks, the middle height above the chord $E_{pqr}$ belongs to the assigned interval and
$$
        S_{pq}-S_{qr}=(1+O(\delta)) E_{pqr}/K_{ace},\qquad
        K_{ace}=\frac{(\xi_c-\xi_a)(\xi_e-\xi_c)}{\xi_e-\xi_a},
$$
where $S$ denotes secant slope. Strict concavity, slope separation at shared labels, and the $m^{2-o(1)}$ simultaneous disjoint-seed recovery schemes of Notes 419 and 422 persist. Each scheme uses at most $m^{1/3+\sigma}$ seed labels and bounded-depth joins and meets. Choices can be mixed by label. All windows still hold and vertical errors change by relative at most $2^{-m^{1-o(1)}}$.

**Proof.** Use the actual first grid point $j=0$ in the proof of Note 422. There $t_0=\lfloor W^{100}\rfloor=m^{o(1)}$ bounds label multiplicity in one interval, while the rank threshold is at most $m/W^{90}$ and each row still has at least $d_0=\lfloor m/W^{12}\rfloor$ entries. This uses the construction, without substituting an endpoint in a fixed-exponent statement. Choose $\ell$ rank blocks of size $d_1=\lfloor d_0/(2\ell)\rfloor$ with gaps of at least $d_1$. Every cross-block triple qualifies. Every pair in different blocks extends to such a triple. With the lower height $h$ of that row in Note 422, the vertical error exceeds $h/32$ and the horizontal gaps are at least $h/(640H_i)$. Equation (3) of Note 419 and equation (1) of Note 422 bound the recovered horizontal shifts by $o(\delta)$ times any such gap.

Rebuild the common horizontal table **after** shortening. Write $N,J$ for the label and row counts. By Note 370 there are $b=m^{o(1)}$ signed dyadic bins with at most $b$ exceptions about each row centre, increasing $b$ for the common affine rescaling. Set $f=\lceil b^2\delta^{-3}\rceil$, $t=\lceil d_1/f\rceil$, $L=\lceil\log_2(2J)\rceil$, and $G=\lceil L(1+N^2 L/(Jt^3))\rceil=m^{o(1)}$. Sort all labels by abscissa into at most $G$ blocks of size at most $\lceil N/G\rceil$, keeping every first abscissa. For a block of size $n'$ the $u$ rows meeting it in at least $t$ entries satisfy, by Note 397,
$$
              ut\le u+O(n'L+(n'u)^{2/3}L^{1/3}).
$$
Summing the resulting bounds on $u$ costs $O(NL/t+N^2L/(Gt^3))=o(J)$. In each remaining row any interval containing $t$ entries therefore contains a kept abscissa.

Fix a representative candidate in one rank block. Subdivide its signed bins into intervals of length at most $\delta/100$ times their minimum bin distance. In another rank block only $b+O(bt/\delta)=o(d_1)$ entries are exceptional or in intervals containing fewer than $t$ entries of that block. Choose one representative uniformly in each block. A union bound gives a choice good in both directions for every pair. For each representative use its nearest other representative as origin. Keep $t$ entries in its small interval and one of the common abscissae there. The displacement of each centre from its representative is at most $\delta/100$ times the nearest distance. The windows follow, including the recovery shifts.

Pigeonhole the $G^\ell=m^{o(1)}$ centre lists. Thin the ordered occupied intervals by residue modulo $\lceil\log_2 F\rceil+1$, keeping a class with the most rows. This leaves $m^{3+o(1)}$ rows. The displayed formula follows from the exact identity $E_{pqr}=(x_q-x_p)(x_r-x_q)(S_{pq}-S_{qr})/(x_r-x_p)$. For four fixed slots, independently selected left and right secants have difference equal to the sum of two such consecutive differences. Thus the same error intervals apply up to a common scaling by the sum of the two reciprocal factors and relative $O(\delta)$ slack. $\square$
