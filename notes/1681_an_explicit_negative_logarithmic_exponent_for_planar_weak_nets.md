# 1681　平面一般凸集弱网可以取一个明确的负对数指数

2026-12-26 UTC · 手册第 2 问 · [局部三角形网](1675_local_triangle_nets_and_nearest_dominated_sites.md#main) · [两轮聚类](1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main) · [早段相对密度](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) · [总费用](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) · [显式关联子系统](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 取 $\delta=2^{-319}$。每个有限支撑平面概率关于全部凸集均有大小
$$
                       O\!\left(R^{3/2}(\log(2R))^{-\delta}\right)
$$
的弱 $1/R$-网，$R\ge2$。这个数只是可取的指数。常数与起效门槛没有数值化。对 $R$ 的主幂仍为 $3/2$。

## 1　将密度损失一直带到小表

固定 $\alpha=2^{-318},\ \gamma=2^{-314}=16\alpha$。证明 1678 命题 2 对这个 $\alpha$ 成立。若否，沿一列 $D\to\infty$ 用该篇第 1 节的局部网和抽样，保留 $m=\sqrt D,\ L=\log(2D),\ u=m L^{-\alpha}$，将配权减到 $W=Du/2$。入样两侧各至多 $O(m^3)$，留下至少 $cWu\gtrsim m^4 L^{-2\alpha}$ 条旗。三项抽样条件及梯形上限 $h=O(L)$ 的证明只用 $u\le m,\ u/d=2,\ u=m^{1-o(1)}$，其中 $d=W/D$。

按 1678 第 2 节，同一组秩块名单在所有颜色合计漏去 $O(m^4 L^{-7}+m^3L^5)$ 条旗。从每行 $O(\log(2L))$ 个档中取最满的一个，删去低于最高点一半的项，每行至多再丢 $O(L)$，取常数个高度带中最满的一个。至少还剩
$$
                          c' m^4 L^{-2\alpha}/\log(2L)               \tag{1}
$$
条旗。保留 1677 第 1 节的其他全部条件。

此处不能直接用 1677 定理 1，因为 (1) 有固定对数幂的损失。重新核对其第 2、3、4 节。去掉点度超过 $mL^4$ 的部分仍只损失 $O(m^4 L^{-5}+m^3L)$。用 $m^3,m^3,m^4$ 归一化两侧与旗数为 $a,b,e$，取 $p=11/20$。在第一轮最大化 $\Phi=e/(ab)^p$ 后，五个固定段的选择只依赖相对矩形界和最低度。早段与共同点保留最大者的固定比例旗。第 3 节只需 $m^{3-o(1)}$ 个点、每点在各段有 $m^{1-o(1)}$ 次出现，损失有 $m$ 的固定幂节省。由此再在早段最大化同一比值。两次最大化均有
$$
                 L^{-3\alpha}\le \Phi\lesssim L^4(ab)^{1/20},
                 \qquad ab\ge L^{-81},\qquad e\ge L^{-46}.          \tag{2}
$$
这里第一次的下界来自 (1)，第二次直接比较第一最大者中留下的固定比例，常数及 $\log(2L)$ 统一吸收到 $L^\alpha$。因两侧各有常数上界，$ab\ge L^{-81}$ 给出每侧至少 $m^3L^{-82}$ 个标号。故第 4 节用 $n/L^{105}$ 预列坐标图仍足够，1676 定理 2 仍能用 $C=100$。横向、方向及聚类删旗合计为早段旗数的 $o(1)$。仍有
$$
  G\ge m^{1-o(1)},\quad w=\exp(-G/m^{0.0004}),\quad
  \tau\le H_-e^{-G},\quad H_+\le O(m^3)e^{-G},\quad
  \log(1/\xi)\le G/m^{0.0001}.                                    \tag{3}
$$
其中 $H_-,H_+$ 是换图后的中段高度端点，$w$ 是每行至多容纳 $m^{0.002}$ 项的闭横窗长度，$\xi$ 是清理后的真实间距。

以第二最大者的两侧大小 $N,J$ 作母数。清理后两向均有割线区间表示，且旗数除以 $(NJ)^{2/3}$ 至少为 $c_1 L^{-3\alpha}$，因为 $p<2/3$ 而 $ab=O(1)$。由 1305 第 3 节将两参数同时取为 $\lfloor\min((NJ)^{2/3}/N,(NJ)^{2/3}/J)\rfloor$，取得两侧至多各 $M^3$ 个标号的块，$M=mL^{\pm O(1)}$，旗数至少
$$
                     c_2 L^{-3\alpha} M^4\ge(\log_2(4M))^{-\gamma}M^4.
$$

## 2　只在根上使用约 $M^{2.7}$ 个点

对该块应用 1680 定理 2，取 $B=16m^6/\xi$。由 (3)，$(1+\log\log(4M))\log B=o(G)$，精度有余。选择该定理的标架及恰好 $\lceil M^{2.7}\rceil$ 个模型标号，含此标架。回到原实坐标，每点移动至多 $H_-e^{-G/2}$。

只取这批标号在中段的原出现。每点有 $m^{1-o(1)}$ 次。丢掉各点最早一半，仍将它们计为历史。中段至多有 $O(m^3)$ 行，故有一行留下至少 $m^{0.7-o(1)}$ 项，每项有至少 $m^{1-o(1)}$ 次高度不低于 $H_-$ 的此前出现。由 1677 第 1 节的历史计数，任一半宽 $H_-/16$ 的仿射带中至多有其中 $m^{o(1)}$ 项。两端横距至少 $w$，必有一项偏离两端弦超过 $H_-/16$。这三点的行列式模至少 $wH_-/16$ 且至多 $H_+/50$，后者用本行自己的窄带。

移动的影响为 $O(m^5 H_-e^{-G/2})=o(wH_-)$。故模型上此行列式非零。由标架四个子式的下界及余子式公式，标架及逆的范数至多 $(m^5/\xi)^{O(1)}$，于是这三个模型点在标架中按最大分量归一后的行列式模至多
$$
                           (m^5/\xi)^{O(1)}H_+\le e^{-G/2}.
$$
但 1680 式 (3) 对非零值给出的负对数上界只有 $\exp(O((\log(4M))^{3/4}))=m^{o(1)}$，与 (3) 矛盾。故 1678 命题 2 允许这里固定的 $\alpha$。

## 3　还原弱网

使用 1678 第 3 节。令 $T=\lceil\log_2(2R)\rceil$，两种档组的费用合起来，加上初始费用，至多
$$
            O(R^{3/2}T^{-\alpha}(\log(2T))^{14}
                   +R^{3/2}T^{-41/8}+R T^{41/4}+R^{5/4}).
$$
这里的 $\alpha$ 已经固定，故可用 $O(R^{3/2}T^{-\alpha/2})$ 控制。对子参数上限估算时负对数权之比为 $1+O(\log T/T)$，递归仍有固定余量。按该篇处理复制、微扰和有理逼近，得到 $\delta=\alpha/2$。$\square$

<a id="english"></a>
# An explicit negative logarithmic exponent for planar weak nets

**Theorem.** With $\delta=2^{-319}$ every finitely supported planar probability has a weak $1/R$-net for all convex sets of size $O(R^{3/2}(\log(2R))^{-\delta})$ for $R\ge2$. Only the exponent is made explicit. The implicit constant and threshold remain unspecified, and the power of $R$ is still $3/2$.

## 1. Following a fixed loss to the small table

Fix $\alpha=2^{-318}$ and $\gamma=2^{-314}=16\alpha$. We prove [Note 1678 Proposition 2](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#english) for this $\alpha$. Otherwise along failures with $D\to\infty$ use the local net and sampling of its Section 1, taking $m=\sqrt D,\ L=\log(2D),\ u=m L^{-\alpha}$ and scaling down to $W=Du/2$. The two sides have sizes $O(m^3)$ and we retain at least $cWu\gtrsim m^4 L^{-2\alpha}$ flags. The three sampling events and the trapezoid bound $h=O(L)$ only use $u\le m,\ u/d=2,\ u=m^{1-o(1)}$ where $d=W/D$.

The common rank lists of Note 1678 §2 miss $O(m^4 L^{-7}+m^3L^5)$ flags over all colors. Keep a most frequent of the $O(\log(2L))$ bins in each row. Discarding entries below half maximum costs $O(L)$ more per row. Use a most frequent of a bounded number of height bands. At least
$$
                             c' m^4 L^{-2\alpha}/\log(2L)            \tag{1}
$$
flags remain, with the other hypotheses of Note 1677 §1.

Note 1677 Theorem 1 does not apply directly since (1) loses a fixed logarithmic power. We check its argument again. Sites of degree exceeding $mL^4$ still cost $O(m^4 L^{-5}+m^3L)$ flags. Normalize the two sizes and flag count by $m^3,m^3,m^4$ to get $a,b,e$ and put $p=11/20$. After maximizing $\Phi=e/(ab)^p$ the choice of five fixed segments uses the relative rectangle bound and minimum degrees only. The early segment and common sites retain a constant fraction of the maximizer's flags. Section 3 needs only $m^{3-o(1)}$ sites with $m^{1-o(1)}$ uses per segment and saves a fixed power of $m$ in the loss. Maximize again in the early table. At both maxima
$$
          L^{-3\alpha}\le\Phi\lesssim L^4(ab)^{1/20},\qquad
                    ab\ge L^{-81},\qquad e\ge L^{-46}.              \tag{2}
$$
Indeed compare directly with the retained fraction of the first maximum and absorb all constants and $\log(2L)$ in $L^\alpha$. Both sides have at least $m^3 L^{-82}$ labels, since $a,b=O(1)$. Thus the chart cutoff $n/L^{105}$ of Section 4 still works, and Note 1676 Theorem 2 still applies with $C=100$. The horizontal, slope and cluster deletions cost a vanishing fraction. As before
$$
  G\ge m^{1-o(1)},\quad w=\exp(-G/m^{0.0004}),\quad
  \tau\le H_-e^{-G},\quad H_+\le O(m^3)e^{-G},\quad
  \log(1/\xi)\le G/m^{0.0001}.                                     \tag{3}
$$
Here $H_-,H_+$ are the rescaled middle heights, $w$ is the horizontal window length with at most $m^{0.002}$ entries per row and $\xi$ is the genuine gap after cleaning.

Keep the second maximizer's counts $N,J$ as denominators. After cleaning we have both secant representations and at least $c_1 L^{-3\alpha}(NJ)^{2/3}$ flags, since $p<2/3$ and $ab=O(1)$. Take both parameters equal to $\lfloor\min((NJ)^{2/3}/N,(NJ)^{2/3}/J)\rfloor$ in Note 1305 §3. We obtain a block with at most $M^3$ vertices per side, $M=mL^{\pm O(1)}$, and at least
$$
                     c_2 L^{-3\alpha}M^4\ge(\log_2(4M))^{-\gamma}M^4
$$
flags.

## 2. Stopping at $M^{2.7}$ sites

Apply [Note 1680 Theorem 2](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#english) with $B=16m^6/\xi$. By (3), $(1+\log\log(4M))\log B=o(G)$. Take exactly $\lceil M^{2.7}\rceil$ model labels, including its frame. Each displacement in the original chart is at most $H_-e^{-G/2}$.

Use their original occurrences in the middle segment. Each site has $m^{1-o(1)}$ uses. Drop its first half, counting these for history. There are $O(m^3)$ rows, so some row retains at least $m^{0.7-o(1)}$ entries with $m^{1-o(1)}$ earlier uses of heights at least $H_-$. The history estimate puts at most $m^{o(1)}$ of these in any affine band of half-width $H_-/16$. The extremes span at least $w$ and one entry deviates from their chord by more than $H_-/16$. This triple determinant has modulus between $wH_-/16$ and $H_+/50$ by the row's own narrow band.

The displacements cost $O(m^5 H_-e^{-G/2})=o(wH_-)$, leaving a nonzero determinant. By the frame minors and the cofactor formula the frame matrix and inverse have norms at most $(m^5/\xi)^{O(1)}$. The normalized determinant thus has modulus at most $(m^5/\xi)^{O(1)} H_+\le e^{-G/2}$. For a nonzero value Note 1680 (3) permits negative logarithm at most $\exp(O((\log(4M))^{3/4}))=m^{o(1)}$, contradicting (3). This proves the proposition for our fixed $\alpha$.

## 3. Cost

Use Note 1678 §3. With $T=\lceil\log_2(2R)\rceil$ the two branches and initial cost sum to
$$
            O(R^{3/2}T^{-\alpha}(\log(2T))^{14}
                   +R^{3/2}T^{-41/8}+R T^{41/4}+R^{5/4}).
$$
This is $O(R^{3/2}T^{-\alpha/2})$ since $\alpha$ is fixed. On the upper arguments of the recursive calls the negative logarithmic weights change by a factor $1+O(\log T/T)$, so a fixed margin remains. The replication, perturbation and rational approximation there give $\delta=\alpha/2$. $\square$
