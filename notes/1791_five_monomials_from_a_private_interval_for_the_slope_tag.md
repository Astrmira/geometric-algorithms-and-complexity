# 1791　用负号槽的私有区间把斜率标记写成五个单项式

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [原标记](1773_a_binary_slope_tag_with_at_most_two_records_per_adjusted_height.md#main) · [平面投影](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) · [逐线选位](1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md#main) · [应用](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [核验](../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

设 $p_*$ 为素数，整数 $\alpha$ 在模 $p_*$ 下非零。用 $[x]$ 表示模 $p_*$ 的最小非负代表。设 $N\ge2,\ N^5\ge p_*$。一组整数 $F$ 模 $p_*$ 互异。写
$$
        y=[\alpha^{-1}F]=\sum_{j=0}^4 q_j N^j,\qquad
        0\le q_j<N,\quad
        d_j(F)=(2j+1)p_*+[\alpha q_j],\quad
        r(F)=\sum_{j=0}^4 4^{-d_j(F)}.                               \tag{1}
$$
下文取 $N\le p_*/2$，并设所有 $y$ 同在 $[0,p_*/2)$ 或同在 $[p_*/2,p_*)$。各位的位置区间不交且依次递增。

## 1　先从码中除去私有坐标的系数

**引理。** 固定一个 $F_0$。对每个其它 $F$，令 $j$ 为从低位起首个不同的数字，$\ell(F)=\min(d_j(F),d_j(F_0))$。则
$$
  \tfrac23\,4^{-\ell(F)}\le|r(F)-r(F_0)|\le\tfrac43\,4^{-\ell(F)},
           \qquad \max_t\#\{F:F+\ell(F)=t\}\le15.                   \tag{2}
$$

**证明。** 首项不能抵消，余项由四进制尾和控制。固定 $j$，若取到 $d_j(F_0)$，每个整数结果至多一次。若取到 $d_j(F)$，给定结果便知道
$$
                 [\alpha^{-1}(F+d_j(F))]=[y+q_j].
$$
由半区间假设及 $N\le p_*/2$，$y+q_j$ 的跨度小于 $p_*$，给定剩余类就知道整数值。第零位在每个长 $N$ 的块内将块内编号加倍，因此在块内单射。第 $j\ge1$ 位在每个长 $N^j$ 的块内平移固定距离，也在块内单射。由 $0\le q_j<N$，给定 $y+q_j$ 时 $y$ 落在长 $N$ 的连续整数段中，至多经过两个块。五位合计至多 $5(1+2)=15$。$\square$

## 2　每个标记位只扩大一次私有区间

沿用 [1788 第 2 节](1788_a_third_logarithm_exponent_below_four_in_the_planar_weak_net_lower_bound.md#main) 的末层模压缩。负号槽有一个私有整数 $w\in[0,P)$，系数为 $\alpha$，其余槽和平移在这一个坐标均为零。假定 $P\ge N$。若整数主码 $F$ 单射且绝对值为 $O(p_*)$，可先按 $\lfloor F/p_*\rfloor$ 取最大类，再按第 1 节取一半，记录数仍有常数比例。

带标记的速度 $r(F)4^a$ 改用五条普通轴。第 $j$ 条速度为 $4^{a-d_j(F)}$。对每个时刻位 $u$ 要预留 $a-u-d_j(F)$。在负号槽的末层核心中把 $w$ 换成 $w-q_j$，允许整个 $[-N+1,P)$，它的长度至多 $2P$。由于
$$
             [x]-[\alpha q_j]\in\{[x-\alpha q_j], [x-\alpha q_j]-p_*\},
$$
原位和每个前缀移后的值数上界都只多常数倍，$(2j+1)p_*$ 是固定偏移。即使 $q_j$ 由整条记录决定也无影响。这样每个单项式只需预留一个数字位置，不需标记的进位区间。

## 3　放进投影

在 1774 式 (2) 的 $A=4^aL+rT$ 中用 (1)，$T=4^t$。$rT,r^2T$ 仍在记录时钟上实现。交叉项 $2r4^aL$ 用四组各五个单项普通坐标，系数二写在线性形式上。于是普通活动坐标至多 $24+20=44$，没有允许进位的附加轴。取 $B_*\ge 20p_*$，位置界仍为 $O(B_*)$，选择足够大的粗幂底数即可使 1774 式 (3) 的斜率误差小于 $4^{-10p_*}/100$。

粗指标的两次舍去只用 $0\le r\le1/3$。最后固定粗指标时，$F,I_*=F-a+t$ 两码仍须分别单射。用 1773 第 2 节的同一参照行。$\theta=a-t$ 相同的行用 (2) 代替原来的二次重数，每档至多十五行。$\theta$ 不同的行仍按 $\min(F-\theta_0,I_*)$ 分档。故只要时刻间距和区间比例条件保持，每个刺点的标记数仍为 $O(q)$。

---

<a id="english"></a>

# 1791　Five monomials from a private interval for the slope tag

Let $p_*$ be prime, $\alpha$ nonzero modulo $p_*$ and brackets denote least nonnegative residues. Suppose $2\le N\le p_*/2$, $N^5\ge p_*$ and the integers $F$ are distinct modulo $p_*$. Write
$$
    y=[\alpha^{-1}F]=\sum_{j=0}^4 q_j N^j,\quad 0\le q_j<N,\qquad
    d_j(F)=(2j+1)p_*+[\alpha q_j],\quad r(F)=\sum_j4^{-d_j(F)}.
$$
Keep $y$ in one of $[0,p_*/2)$ and $[p_*/2,p_*)$.

**Lemma.** Fix $F_0$. For each other $F$ let $j$ be the first differing digit from the low end and $\ell=\min(d_j(F),d_j(F_0))$. Then $|r(F)-r(F_0)|$ lies between $\tfrac23\,4^{-\ell}$ and $\tfrac43\,4^{-\ell}$, and each integer $F+\ell$ occurs at most fifteen times.

The positions for successive digits are in disjoint ordered ranges, so the leading difference dominates the base four tail. For fixed $j$, the case $\ell=d_j(F_0)$ contributes at most once. Otherwise the result determines $[y+q_j]$ by dividing by $\alpha$ modulo $p_*$. The span of $y+q_j$ is less than $p_*$, so this determines its integer value. The map $y\mapsto y+q_j$ is injective within each block of length $N$ for $j=0$ (doubling the local index), and within each block of length $N^j$ for $j\ge1$ (constant translation). The possible $y$ lie in an interval of $N$ consecutive integers, meeting at most two blocks. Summing gives $5(1+2)=15$.

**Positions.** In the modular compression of 1788 suppose a private negative coordinate $w\in[0,P)$, $P\ge N$, has coefficient $\alpha$, and the translations and other slots are zero there. For distinct integer $F$ of magnitude $O(p_*)$, keep a largest class of $\lfloor F/p_*\rfloor$ and then a larger half for $y$. A constant proportion remains.

Replace speed $r(F)4^a$ by five ordinary axes with speeds $4^{a-d_j(F)}$. To cover $a-u-d_j(F)$ at clock position $u$, allow the private coordinate $w-q_j$ to range over $[-N+1,P)$, at most doubling the length. Since $[x]-[\alpha q_j]$ equals $[x-\alpha q_j]$ or that value minus $p_*$, and $(2j+1)p_*$ is fixed, each prefix count changes by only a constant factor. This works even though the digit depends on the entire record. No carry interval is required.

In 1774, (2) retain $A=4^aL+rT$, $T=4^t$, and use clock coefficients for $rT,r^2T$. Realize $2r4^aL$ by four groups of five ordinary monomials, with the factor two in the linear form. This leaves at most 44 active ordinary coordinates. Take $B_*\ge20p_*$ and the coarse base large enough to have slope errors less than $4^{-10p_*}/100$. Both coarse reductions use only $0\le r\le 1/3$. In the reference row count of 1773, Section 2, equal $\theta=a-t$ now gives multiplicity fifteen per level. For different $\theta$ keep the levels $\min(F-\theta_0,I_*)$, using injectivity of both $F$ and $I_*=F-a+t$. With the same spacing and time fraction hypotheses, the bound per piercing point remains $O(q)$.
