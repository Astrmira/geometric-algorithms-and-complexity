# 1793　上三角投影容许固定的小素数，按出现降秩的候选另计

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [原投影](1786_upper_triangular_projections_for_all_prefixes_of_the_translation_table.md#main) · [不等间距的整数坐标](1792_gram_shells_with_a_fixed_first_cut_and_coordinate_dependent_integer_scales.md#main) · [应用](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [核验](../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

沿用 1792 的整数、切点和参数。令
$$
 \gamma=10^{-8},\qquad H_h=\tfrac12\ln v_h-\tfrac14\ln w_0,\qquad
 P_h=\tfrac12\ln u_h-\tfrac14\ln w_0,\qquad
 E_1=E_2=n^{1/4}K_n/L_n,\quad E_3=n^{-1/2}K_n .
$$
末点用 $H_n=H_0,\ P_n=P_0,\ y_{nj}=y$。取 1792 的 $\epsilon,\eta$ 充分小，使所有下述固定倍数的容差损失均小于 $\gamma/10$。再取 $A$ 充分大。

**定理。** 可取 $F=B+C+Z$ 单射的整数表，使
$$
 \begin{gathered}
 S_*\asymp n^{-1/2}K_n f_0^{n/2},\qquad M_*\asymp n^{-5/4}e^{nH_0},\\
 |\{X_j\}|\lesssim E_j,\quad |\{X_j-U_n\}|\lesssim E_j y^{n/2},
                      \quad |\{U_n\}|\lesssim n^{1/4}e^{nP_0}.        \tag{1}
 \end{gathered}
$$
每条记录每个正切点 $h<n$ 至少有 $\exp((H_h-3\gamma)h)$ 个前缀平移，且在全表上
$$
            |\{U_h\}|\le e^{(P_h+3\gamma)h},\qquad
           |\{X_j-U_h\}|\le E_j y_{hj}^{h/2}e^{3\gamma h}.           \tag{2}
$$
$S_*$ 是记录数，$M_*$ 是每条记录的末点平移数。允许任意 $D\in\{0,1\}^n$ 时，$2Z+D-U_h$ 的值数不超过第三列对应的移后上界乘 $2^n$ 及常数，包括末点。

## 1　投影及两种误差界

如 1786，取 $Q_0=1$，每个切点一行，模素数 $p_i$ 的线性泛函 $\lambda_i$ 在坐标 $(h_{i-1},n]$ 上取独立均匀系数。各行独立。逐次按目标下界除以前一乘积，用 Bertrand 定理选 $p_i$，使 $Q_{h_i}=\prod_{j\le i}p_j$ 满足
$$
    L_h e^{\gamma h}\le Q_h\le2L_h e^{\gamma h}\quad(0<h<n),
       \qquad C_0 n^{-3/4}L_n\le Q_n\le2C_0 n^{-3/4}L_n.             \tag{3}
$$
末行 $n-h_{b-1}\ge2n/7$，故目标比仍远大于二。用 $\lambda B,\lambda C$ 标记记录。每个切点 $h$ 选一个全表共用的独立均匀目标 $t^h$，仅对应前 $h$ 的行取随机值，其余为零。要求 $\lambda U_h=t^h$。

考虑固定的一个或两个整数差列，最后非零块止于 $h$。所有坐标为 $O(h^{9/2})$，由 1792 的尺度和 $A\le h$ 即得。每行取模后的秩决定相应标签相同的概率。下述两种估计针对同一概率。

**粗估计。** 假定两列差在各行所看的后缀上，按有理数计算的秩先为二（截至 $k$），再为一（截至 $h$），之后全零。允许 $k=0$ 或 $k=h$。若无模降秩，概率为 $(Q_kQ_h)^{-1}$。有降秩时，概率至多放大 $h^{O(1)}$ 倍。确实，当 $k>0$，在最后一个秩二后缀上选一个非零二阶子式。更早的每个后缀都含它。秩一段另取最后一个非零块内的非零元。会降秩的素数整除这些非零整数之一，而这些整数都只有 $h^{O(1)}$ 大小。由
$$
                    \ln p_i\asymp h_i\ln h_i
$$
和切点的几何增长，每个素数至多用到常数次。此处用 $s_j=A^2j^2$ 及 $A\le h_i$，常数对 $A$ 一致，末行取 $n$ 充分大。故所有坏行因子 $p_i^2$ 的乘积至多为 $h^{O(1)}$。单列相异时同理用 $h^{O(1)}/Q_h$，也适用于只检查连续若干行。

**精估计。** 若某行从秩二降秩，或一列从非零变成零，则 $p_i\le h^{O(1)}$，所以 $h_i\ln h_i=O(\ln h)$，把 $A$ 取大即可有 $h_i<h/2$。在 $(h_{i-1},h]$ 上，两列满足同一个非零模线性关系，或一列满足逐项相等的同余式。固定第一条记录，关系及该行共有 $h^{O(1)}$ 种可能。解出系数非零的一列，1792 的加长盒估计给候选数额外因子
$$
                             h^{O(1)} 2^{-h/2}.                      \tag{4}
$$
用在部分平移后的单列时，只对未用随机目标的行做这项检查，故这些约束都在平移前缀之后。此界与粗估计的多项式相乘仍指数小。下文仅当名义概率不能再损失一个多项式时才需要它。

## 2　记录与平移的碰撞

只比较同 $F$ 的记录。用第 1 节的 $k,h$ 分类。若 $k<h$，固定第一条后用 1792 在 $(0,k]$ 的同和界以及 $(k,h]$ 的秩一界，候选数至多
$$
                  L_k^2 e^{\epsilon k} L_{(k,h]} e^{-0.04(h-k)}
$$
（空段因子一）。乘粗概率，因 $h-k\ge2h/7$，在所有切点对上的和可随 $A$ 增大而任意小。若 $k=h<n$，候选数至多 $L_h^2 e^{\epsilon h}$，由 (3) 的指数余量也只需粗估计。若 $k=h=n$，无降秩部分用 $C n^{-3/2}L_n^2/Q_n^2\le C/C_0^2$。有降秩部分用粗同和上界乘 (4)，再乘粗概率，得到指数小量。总删除概率可小于 $1/20$。

对当前记录和切点 $h$ 的 $N_h$ 个候选平移，入选数均值为 $N_h/Q_h$。两平移最后相异的块止于 $k$ 时，联合概率为 $1/Q_h$ 乘差列通过对应零标签的概率，这是由于目标独立均匀。若 $k=h$ 且没有模降秩，恰好独立。有降秩的这些对固定第一项后，第二项至多
$$
               K_h v_h^{h/2} e^{\epsilon h} h^{O(1)}2^{-h/2}
$$
种，故对相对方差的贡献指数小。其余各对及对角项对相对方差的贡献至多
$$
             \frac{Q_h}{N_h}\left(1+\sum_{0<k<h}
               \frac{k^{O(1)} K_k v_h^{k/2}e^{\epsilon k}}{Q_k}\right).
$$
由 $H_h>0.17$ 和 $k\le h/1.4$，上式为 $e^{-\Omega(h)}$。取 $A$ 足够大，所有切点保住一半均值的失败概率之和小于 $1/20$。由 1792 式 (2) 及 (3) 给出所需平移数。

## 3　保留长尾上的平方根因子

固定一条记录，估计其标签类中的可能位置数。前两列原位按相对于本记录的最后差块分组。在末块相异且未降秩时，1792 式 (4) 的整球点数除以 $Q_n$ 即得 $O(E_j)$。有降秩用本篇 (4) 乘粗概率。若最后差块止于 $k<n$，只需首 $k$ 项的计数 $K_k e^{\epsilon k}$ 乘 $k^{O(1)}/Q_k$，加上自身，比 $E_j$ 指数小。末点移后的目标独立均匀，整球点数直接除以 $Q_n$。负号位置 $U_h$ 的球点数也直接除以 $Q_h$，末点球保留 $n^{-1/2}$。

当 $h<n$ 时，移后的前缀模方至多 $h(y_{hj}+O(\eta))$，尾部模方由原列的窄条件减去前缀下界，至多 $n-h+O(\eta h+1)$。因 $n-h\ge2n/7$，对尾部用 1792 式 (4)，全部候选数仍至多
$$
                   C n^{-1/2}K_n y_{hj}^{h/2}e^{\gamma h/2}.         \tag{5}
$$
不能将这里的 $n^{-1/2}$ 吸收到依赖 $h$ 的指数中。

对前两列取 $h$ 及相对原列最后差块终点的较大者为 $k$。前 $h$ 对应各行的目标独立均匀，之后看未移尾部。名义概率是 $1/Q_k$。若 $k=n$，对坏行用 (4)，其余直接用 (5)。若 $k<n$，固定后续坐标后对前 $h$ 项及 $(h,k]$ 用球界，候选至多 $K_k y_{hj}^{h/2}e^{\gamma k/2}$ 乘常数，再乘 $k^{O(1)}/Q_k$。这些项的和相对 $E_j y_{hj}^{h/2}$ 指数小。第三列可直接用 (5)。对 $2Z+D-U_h$，前缀模方系数为 $4+u_h-4\mu_{h3}<4y_{h3}$，尾段用原位的两倍。由 1792 式 (3) 加入 $D$ 只改变常数。两个球的半径放大二，给出 $2^n$ 因子。末点同样成立。

按 1786 第 4 节，原位和末点各用充分大的常数倍，较短前缀用 $e^{3\gamma h}$。Markov 不等式及几何增长使单条记录位置超标概率小于 $1/10$。综合以上删除，固定投影和目标后可保留至少半数记录。再取最大的标签类，至少有 1792 式 (1) 的常数倍除以 $Q_n^2$ 条。用 $\det\Sigma=f_0 w_0$ 并按下界截齐，得到 (1)、(2)。$\square$

---

<a id="english"></a>

# 1793　Small prime rank losses in triangular projections with a fixed first cut

Use 1792, put $\gamma=10^{-8}$ and write
$$
 H_h=\tfrac12\ln v_h-\tfrac14\ln w_0,\quad
 P_h=\tfrac12\ln u_h-\tfrac14\ln w_0,\quad
 E_1=E_2=n^{1/4}K_n/L_n,\quad E_3=n^{-1/2}K_n .
$$
Choose $\epsilon,\eta$ sufficiently small compared with $\gamma$, then $A$ large.

**Theorem.** One can make $F=B+C+Z$ injective, retaining $S_*\asymp n^{-1/2}K_n f_0^{n/2}$ records and $M_*\asymp n^{-5/4}e^{nH_0}$ final shifts per record. The original column counts are $O(E_j)$, the final translated counts $O(E_j y^{n/2})$ and the final shift image $O(n^{1/4}e^{nP_0})$. At each positive $h<n$ each record has at least $e^{(H_h-3\gamma)h}$ shifts supported on the prefix. The global counts satisfy
$$
                |\{U_h\}|\le e^{(P_h+3\gamma)h},\qquad
                |\{X_j-U_h\}|\le E_j y_{hj}^{h/2}e^{3\gamma h}.
$$
The count for $2Z+D-U_h$ with arbitrary $D\in\{0,1\}^n$ is at most the third translated bound times $O(2^n)$, also at the final cut.

**Projections.** As in 1786 take independent uniform linear forms $\lambda_i$ modulo primes $p_i$ on suffixes $(h_{i-1},n]$. Use Bertrand's theorem at each step to make $Q_h=\prod_{h_i\le h}p_i$ between the target and twice the target, which is $L_h e^{\gamma h}$ for $0<h<n$ and $C_0n^{-3/4}L_n$ for $n$. Put $Q_0=1$. The final increase is possible since $n-h_{b-1}\ge2n/7$. Label records by $(\lambda B,\lambda C)$, and require $\lambda U_h=t^h$ for independent uniform common targets through the rows up to $h$, extended by zeros.

For one or two fixed difference columns with last nonzero block ending at $h$, entries are $O(h^{9/2})$ by 1792. Suppose the rational suffix ranks are two through cut $k$, one through $h$ and thereafter zero, allowing $k=0$ or $k=h$. The nominal collision probability is $1/(Q_k Q_h)$. Rank drops modulo primes cost at most $h^{O(1)}$ times this. Indeed a nonzero minor in the last rank two suffix persists in all earlier suffixes. For the rank one part use a nonzero entry in the last nonzero block. Primes causing a drop divide one of these nonzero polynomially bounded integers. Since $\ln p_i\asymp h_i\ln h_i$ and positive cuts grow geometrically, any prime occurs boundedly often. The product of the bad factors $p_i^2$ is polynomial. For one column the analogous bound is $h^{O(1)}/Q_h$, with the corresponding product for any consecutive rows.

When a polynomial loss matters, handle the exceptional candidates separately. A bad prime is polynomially bounded in $h$, so $h_i\ln h_i=O(\ln h)$ and $h_i<h/2$ for large $A$. A rank drop from two imposes a common nonzero modular relation on the two columns throughout $(h_{i-1},h]$. A drop for one column imposes congruence to the reference throughout. With the first record fixed there are polynomially many choices of row and relation. Solving for a column with nonzero coefficient, the enlarged cell argument of 1792 saves a factor $h^{O(1)}2^{-h/2}$ in candidate counts, sufficient even after the polynomial probability loss. With a shifted prefix this test is only used in rows past the random target.

**Records and shifts.** Count rivals with the same sum. For $k<h$ the bound at a fixed first record is $L_k^2 e^{\epsilon k} L_{(k,h]}e^{-0.04(h-k)}$ by 1792, using one for the empty prefix factor. Since $h-k\ge2h/7$, the coarse probability suffices to make the sum small as $A$ grows. For $k=h<n$ use $L_h^2 e^{\epsilon h}$ and the slack $e^{2\gamma h}$ in the product of moduli squared. For $k=h=n$ the good contribution is $C n^{-3/2}L_n^2/Q_n^2\le C/C_0^2$. Bad candidates use the coarse count with the enlarged cell saving and hence contribute exponentially little. The total loss can be less than $1/20$.

For $N_h$ candidate shifts at a record and cut, the selected count has mean $N_h/Q_h$. A pair with last differing block ending at $k$ has joint probability $1/Q_h$ times the zero label probability for its difference. At $k=h$ without rank loss this is independence. With rank loss, for each first choice at most $K_h v_h^{h/2} e^{\epsilon h}h^{O(1)}2^{-h/2}$ second choices occur, giving exponentially small relative variance contribution. The other pairs and diagonal cost at most
$$
     \frac{Q_h}{N_h}\left(1+\sum_{0<k<h}
             \frac{k^{O(1)}K_k v_h^{k/2}e^{\epsilon k}}{Q_k}\right).
$$
This is exponentially small in $h$ by $H_h>0.17$ and $k\le h/1.4$. Summing over cuts makes the probability of falling below half the mean anywhere smaller than $1/20$.

**Marginal counts.** For the first two original columns classify candidates relative to the current record by the last differing block. At $n$ the ordinary full ball count divided by $Q_n$ gives $O(E_j)$, and bad rows use the enlarged cell saving. Earlier cuts $k$ cost $K_k e^{\epsilon k}k^{O(1)}/Q_k$ each and together with the record itself are exponentially smaller. For the final translated column, the independent target divides the ball count by $Q_n$ directly. The shift image similarly uses $Q_h$ and the final ball keeps its $n^{-1/2}$ factor.

For a proper cut the translated prefix squared norm is at most $h(y_{hj}+O(\eta))$. The tail has squared norm at most $n-h+O(\eta h+1)$ by subtracting the original prefix lower bound. Since $n-h\ge2n/7$, the tail ball estimate keeps a factor $n^{-1/2}$, giving at most $C n^{-1/2} K_n y_{hj}^{h/2}e^{\gamma h/2}$ possibilities in total. This polynomial factor matters at bounded $h$.

For the first two columns use the larger $k$ of $h$ and the last differing cut relative to the original column. The independent target through $h$ and the difference test thereafter give nominal probability $1/Q_k$. At $k=n$ use the preceding count and the exceptional saving for rank losses. At $k<n$ the possible prefixes with tail fixed are bounded by $C K_k y_{hj}^{h/2}e^{\gamma k/2}$ from balls on $(0,h]$ and $(h,k]$. Multiplying by $k^{O(1)}/Q_k$ gives an exponentially small total relative to $E_j y_{hj}^{h/2}$. The third column uses the direct count. For $2Z+D-U_h$ the prefix squared norm coefficient $4+u_h-4\mu_{h3}$ is below $4y_{h3}$, the tail uses the doubled original column, and $D$ affects squared norms by $O(1)$ as in 1792. Doubling both radii gives the factor $2^n$, also valid at the final cut.

As in 1786 use fixed large multiples for the original and final bounds and $e^{3\gamma h}$ at earlier cuts. Markov's inequality and geometric growth give a per-record failure probability below $1/10$. Fix choices retaining at least half the records and pass to the largest label class. Dividing 1792, (1) by $Q_n^2$ up to constants, using $\det\Sigma=f_0w_0$, and trimming yields the theorem. $\square$
