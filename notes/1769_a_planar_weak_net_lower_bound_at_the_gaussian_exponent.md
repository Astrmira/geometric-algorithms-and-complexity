# 1769　平面一般凸集弱网下界达到高斯临界幂，附三重对数的平方根损失

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [高斯极值](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [窄层选码](1767_integer_gram_shells_and_one_common_projection.md#main) · [补齐](1768_balancing_the_four_slots_in_groups_of_square_root_size.md#main) · [四个普通位置](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 令 $X=\log_2\log_2 R$，$\beta_G$ 为 1766 式 (4) 的零点，满足
$$
              1.94007526274942999305<\beta_G<1.94007526274942999306 .
$$
存在绝对常数 $C,C_1$，使得对充分大的 $R$，置
$$
           G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}\exp(C\sqrt{\ln X})},
$$
则对一般平面凸集有
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad
 F_2(R,b_*)=\Omega\!\left(R\min\{b_*,G(R)\}\right)
                   \quad(b_*\ge C_1\log_2 R).}                       \tag{1}
$$
第二式将样本限制在 $[-2^{b_*},2^{b_*}]^2$ 内的整数点。两式都可取无三点共线的样本，允许刺点在整个实平面。

相对任意固定的 $\beta>\beta_G$，$G(R)/((\log_2 R)^4/X^\beta)$ 趋于无穷。特别地，它在渐近意义下改进了 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main) 的 $1.9400752628$。与该小数的差极小，不能由此推断实际有限规模上的增益。式 (1) 仍有 $\exp(C\sqrt{\ln X})$ 损失。

## 1　让表随 $R$ 增长

取
$$
                  n=\left\lceil\frac{\ln X+3\ln\ln X}{D_0}\right\rceil ,
$$
其中 $D_0$ 见 1766 式 (5)。用 1768 的表，记录数暂记作 $S_0$。由该篇 (1)，
$$
 \begin{gathered}
 M\asymp X\ln X,\qquad M^2=o(S_0),\qquad \ln S_0\le\exp(O(\sqrt{\ln X}))=o(X),\\
                   J^4\le S_0 X^{\beta_G}\exp(O(\sqrt{\ln X})).
 \end{gathered}                                                      \tag{2}
$$
取素数 $P\in[64S_0,128S_0]$，对向量用一个共同的均匀随机线性型模 $P$。原坐标绝对值小于 $S_0$，故不同主码的差和同记录中不同平移的差模 $P$ 仍是非零向量，各以 $1/P$ 的概率被压成零。每个主码冲突删一端，有平移冲突则删整条记录，期望删除量至多
$$
             \bigg(\binom{S_0}{2}+S_0\binom M2\bigg)/P<S_0/2 .
$$
保留 $S\ge S_0/2$ 条记录，取 $[0,P)$ 内整数代表元。主码按整数运算仍单射。各普通位置 $e$ 和 $e-v$ 分别至多有 $J$ 和 $2J$ 个值，$e$ 依次表示四个原槽。令
$$
 B=4P,\quad W=\left\lceil(SX^{\beta_G})^{1/4}\exp(A\sqrt{\ln X})\right\rceil
$$
其中 $A$ 为足够大的绝对常数。于是 $B\asymp S,\ W=o(B),\ \ln W=o(X)$。由 (2) 可使
$$
                      J(1+\ln B)^2=o(W).                           \tag{3}
$$

## 2　逐项检查时刻和位数

对 $X\le p\le12X$ 取 $q=2^p$。用 [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) 的时刻，前段位置为 $1,\ldots,L$，$L=\lceil4\log_2 B\rceil=o(X)$，后段从允许平移中取 $p-L$ 个不同的 $v$，使用 $2L+v$。每个位置独立用零或一作四进制数字。每条记录都有足够的平移，时刻间距至少 $4^{-B}$。前段给出半径 $2^{-u}$ 的最大区间比例 $O(2^{-\min(L,\lfloor u/2\rfloor)})$，到 $u=O(B)$ 的和有统一常数界。

按 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的速度，普通轴只用 $d4^e$，$1\le d\le S$，每个方向至多 47 条活动普通轴。前段各普通轴所需数字位置合并后为 $O(JL)$ 个，后段为 $O(J)$ 个。向上预留 $\lceil\log_4(1000pS)\rceil=O(1+\ln B)$ 位。由 (3) 仍可补到 $W$ 个位置。1740 的分段加法给出至少一半覆盖率。因此 $C_0 h$ 条普通轴和每记录一条时钟轴共用
$$
                          \log_2 N=2 C_0 h W+pS                    \tag{4}
$$
的源点集。各常数与 $R$ 无关。

固定这套表，令 $h=2^j,\ p=4j+\lceil\log_2 S\rceil$，在 $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$ 间取整数。此时 $X\le p\le12X$，$q/2<h^4 S\le q$。由于 $\ln S,\ln W=o(X)$，一致有
$$
                \log_2(2N/q)\sim 2C_0 h W,\qquad \log_2 N=o(q).
$$
相邻两项的第一式之比趋于二。两端分别小于和大于 $\log_2 R=2^X$，故可取 $R_j=2N/q\le R<R_{j+1}$。得到
$$
                q\asymp(\log_2 R)^4 S/W^4\asymp G(R),\qquad C=4A .
$$

沿用 1742 的二次投影、两条参照行与标记计数。其常数只用活动轴数的绝对界、$B\asymp S$、时刻区间比例的求和界和位数余量。特别是同粗层内主码差为正整数 $d$ 的行，平方距离均值至多 $64(1+d)4^{-d}$，求和没有引入 $S$ 因子。每个刺点仍只需 $O(q)$ 个标记，至少常数乘 $N$ 条行各需超过 $q/2$ 个标记，故横截数为 $\Omega(N)$。

最大粗幂为 $O(h^4)$，底数只用 $O(B)$ 位，$h^4B=O(q)$。因此 [1508 第 6 节](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) 的一般投影、保空交及去共线仍只需 $O(q)$ 位。取 $\lfloor R/R_j\rfloor$ 份分离副本，得 $\Omega(Rq)$，平移另用 $O(\log R)$ 位。若位预算不足以放下整个 $G(R)$，先在 $G(R')$ 等于 $b_*$ 的一个足够小的常数倍处构造，再作分离平移。$G$ 在充分大处连续递增，且 $b_*\ge C_1\log_2 R$ 足以覆盖额外位数。得到 (1)。$\square$

<a id="english"></a>

## A planar weak net lower bound at the Gaussian exponent with a remaining subpower loss

[中文证明](#main) · [Common coordinates](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english)

Let $X=\log_2\log_2 R$ and let $\beta_G$ be the zero in 1766, strictly between $1.94007526274942999305$ and $1.94007526274942999306$. For an absolute $C$ put
$$
              G(R)=(\log_2 R)^4 X^{-\beta_G}\exp(-C\sqrt{\ln X}) .
$$
For arbitrary planar convex sets, $f_2(R)=\Omega(RG(R))$. For samples of integer points in $[-2^{b_*},2^{b_*}]^2$ we have $F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})$ when $b_*\ge C_1\log_2R$. Samples can have no three collinear points and piercing points are unrestricted. This beats every fixed larger exponent asymptotically. The gain over 1700 concerns a very small exponent difference and gives no practical finite-scale comparison.

**Proof.** Take $n=\lceil(\ln X+3\ln\ln X)/D_0\rceil$ for the constant in 1766. The table of 1768 with $S_0$ records satisfies (2). Apply one random linear functional modulo a prime $P\in[64S_0,128S_0]$. Code differences and within-record translation differences stay nonzero as vectors modulo $P$ by the coordinate bounds. Deleting one endpoint per code collision and any record with a translation collision costs at most $(\binom{S_0}2+S_0\binom M2)/P<S_0/2$ records in expectation. Take representatives in $[0,P)$ for the surviving $S\ge S_0/2$ records. Each position $e$ has at most $J$ values and each $e-v$ at most $2J$. Set $B=4P$ and $W=\lceil(SX^{\beta_G})^{1/4}\exp(A\sqrt{\ln X})\rceil$. For a sufficiently large absolute $A$, (2) gives $J(1+\ln B)^2=o(W)$, $W=o(B)$ and $\ln W=o(X)$.

For $X\le p\le12X$ use $q=2^p$ times per record as in [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#english). The first $L=\lceil4\log_2 B\rceil=o(X)$ positions are consecutive, followed by $p-L$ positions $2L+v$ chosen from distinct admissible translations. The binary digits in base four give separation at least $4^{-B}$ and a uniform bound on the sum up to $O(B)$ of the maximum interval masses at radii $2^{-u}$. The four ordinary slots of 1742 need $O(JL)$ positions for the prefix and $O(J)$ for the remaining times. Reserving $\lceil\log_4(1000pS)\rceil$ additional places for carries at each still fits in $W$. At most 47 ordinary axes are active. The block addition argument gives at least half coverage. With $C_0 h$ ordinary axes and one clock axis per record this gives (4).

Keep this table fixed while varying integer $j$ from $\lfloor X/2\rfloor$ to $\lceil2X\rceil$. Set $h=2^j$ and $p=4j+\lceil\log_2 S\rceil$. Then $X\le p\le12X$ and $q/2<h^4 S\le q$. As both $\ln S,\ln W=o(X)$, uniformly $\log_2(2N/q)\sim2C_0hW$ and $\log_2 N=o(q)$. Consecutive log ratios tend to two and the endpoints straddle $\log_2 R$. Choose $R_j=2N/q\le R<R_{j+1}$. Hence $q\asymp(\log_2 R)^4 S/W^4\asymp G(R)$ with $C=4A$.

The quadratic projection and marking proof of 1742 now applies uniformly. At a fixed coarse level the squared distance mean is bounded by $64(1+d)4^{-d}$ for distinct positive integer code gaps $d$, so there is no extra factor of $S$. Each piercing point costs $O(q)$ marks and $\Omega(N)$ rows each require more than $q/2$ marks. The largest coarse exponent is $O(h^4)$ on a base of $O(B)$ bits, and $h^4B=O(q)$. Thus the generic projection, empty-intersection margins and collinearity removal of Section 6 in 1508 still require $O(q)$ bits. Taking $\lfloor R/R_j\rfloor$ separated copies gives $\Omega(Rq)$ with $O(\log R)$ extra bits. If needed start at a smaller $R'$ where $G(R')$ is a sufficiently small constant times $b_*$ and use separated copies again. Eventual monotonicity and continuity of $G$ and the lower bound on $b_*$ justify this choice. $\square$
