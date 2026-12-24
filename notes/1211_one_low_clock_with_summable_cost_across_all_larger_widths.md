# 1211　一张短时刻表在所有更宽段下的总价

2026-12-24 UTC · [低位压缩](1210_compressing_a_binary_marker_without_losing_the_common_shift.md#product) · [上层时刻段](1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md#main) · [English proof](#english)

<a id="main"></a>

## 1　记号与最低位的真实段

用 $T\to\infty$，$\ell=\lceil\log_2 T\rceil$，$b=\lceil4096\log_2\ell\rceil$。本篇 $b$ 表示宽度，物理槽按序号区分。先构造可容纳 $\Omega(\ell)$ 位的短表。取
$$
 D_*=\lceil 2^{14}\ell/b\rceil,\quad n_1=4,\quad D_1=n_1,\qquad
 n_i=\min(D_{i-1},\lceil D_*/D_{i-1}\rceil),\quad D_i=D_{i-1}n_i
$$
直到首次 $D_h\ge D_*$，记 $D=D_h$。用 [1210 §2](1210_compressing_a_binary_marker_without_losing_the_common_shift.md#product) 的 $Q^{(i)},Z^{(i)}$，下文简写为 $q_i,z_i$，令 $q_0=z_0=1$。未截短前 $D_i=D_{i-1}^2$。故
$$
 \begin{gathered}
 D_*\le D<2D_*,\quad 2^h=O(\log\ell),\quad
 \sum_i1/n_i=O(1),\quad \log q_h\le4\sum_i n_i=O(D)=o(\ell).
 \end{gathered}                                                    \tag{1}
$$
在最低处取自由数字 $0\le z_*<8b$，只记入 $z$。依次在权 $8b q_{i-1}$ 上放入这些低位数字。再在权 $8b q_h$ 上只给 $z$ 加一个 $G$ 进制数字。取
$$
 G=\left\lceil C_0 T/(8b q_h)\right\rceil,\quad
 M=8b q_h G,\quad W_0=bD,\quad W_z=b z_h G ,
$$
$C_0$ 是充分大的固定常数。于是 $G\to\infty$，$M\asymp T$，$W_0\asymp\ell$。两码各自模 $M$ 单射，$J=0$。低位记录数 $S_0$ 满足
$$
              S_0\ge 8 W_z D/6^h,\qquad M/W_z\asymp D/4^h .        \tag{2}
$$
记低位物理指数为 $e$。一段宽度 $v$、平移量 $U$ 使用整数预留 $[e-U-v,e-U+v)$。

首段 $U=0$，宽 $b$。其次按长度 $i=1,\ldots,h$ 使用前缀平移
$$
   U=8b\sum_{a\le i} q_{a-1}(x_a+p_a u_a),
$$
前 $i-1$ 层用全部 $n_a$ 种选择，末位用 $m_i=\lceil n_i/(i+1)^2\rceil$ 种，唯 $m_h=n_h$。段宽仍为 $b$。所有平移是互异的 $8b$ 的倍数。段数 $1+\sum_i D_{i-1}m_i=O(D)$，最后一组已给 $W_0$ 位。七个非 $z$ 槽的每一库存至多
$$
        2bD\left(1+\sum_{i\le h}m_i/n_i\right)=O(W_0)
$$
个位置，因所用各层中 $x_a$ 消去，$n_a$ 种变成 $n_a$ 种或 $m_i$ 种。由 1210 的并集估计，即使逐层任选平移与否，$z$ 合计也只需 $O(W_z)$ 个位置。

<a id="menu"></a>

## 2　在任意更宽的一组中只选一部分全长平移

对宽度 $b_j=2^j b\le M/16$，$j\ge1$，只用全长平移。从 $D$ 个尾数
$$
               \sum_{a=1}^h q_{a-1}p_a u_a
$$
选 $g_j=\lceil D/2^j\rceil$ 个。按递增序每隔 $2^j$ 个取一个，数值差至少 $2^j$。这批选择与记录无关。各平移加回标记并乘 $8b$ 后仍相差至少 $8b_j$。对七个非 $z$ 槽，所有记录的预留并各至多 $2b_jg_j$ 个位置。

**引理。** 以 $C_j$ 记 $z$ 槽遍历所有低位记录和本组所选平移的预留并大小。即使改用所有全长平移，仍有
$$
            \sum_{\substack{j\ge1\\ b_j\le M/16}}2^{-j} C_j
                             =O(W_z),\qquad C_j=O(M).               \tag{3}
$$

**证明。** 当 $2^j<q_h$，取 $a<h$ 使 $q_a\le2^j<q_{a+1}$。前 $a$ 位连同最底自由数字绝对值 $O(b q_a)$，可直接并入宽段。后缀连同 $G$ 位的库存至多 $O(G z_h/z_a)$。于是
$$
        C_j=O(2^j W_z/z_a).
$$
同一 $a$ 的 $j$ 有至多 $1+\log Q_{a+1}=O(n_{a+1})$ 个，这里 $Q_{a+1}=q_{a+1}/q_a$。$n_1$ 固定，其后 $n_{a+1}\le D_a$，$z_a\ge D_a^2$，所以 $\sum_{a<h} n_{a+1}/z_a=O(1)$。当 $2^j\ge q_h$ 时全部值在长度 $O(M)$ 的区间，尾和 $O(M/q_h)=O(bG)\le O(W_z)$。全范围的 $C_j=O(M)$ 也由位数范围直接得到。$\square$

<a id="start"></a>

## 3　短表的尺度与坏偏移

前缀 $i$ 的平移落在 $[8b q_{i-1},8b q_i)$。在二进精度 $u$ 落在同一区间时，固定该组及以后的时刻位，之前的 $p_i$ 位在步长 $2^{-8b q_{i-1}}$ 的网格上，半径 $2^{-u}$ 的窗口至多占 $3\cdot2^{-p_i}$。这里先假定时刻所需总位数超过短表位数。在 $i\ge2$ 时
$$
           p_i\ge bD_{i-1}/i^2,\qquad
           \log(8b q_i)\le\log(8b)+4\sum_{a\le i}n_a\le p_i/16
$$
对充分大参数成立，因为 $b/h^2\to\infty$ 且 $\sum_{a\le i}n_a=O(D_{i-1})$。$i=1$ 用 $p_1=b$ 即可。首段单独控制 $u<8b$，比例至多 $2^{1-u}+2^{-b}$。从 $8b q_h$ 到 $M$ 之前，已有至少 $W_0\ge 2^{14}\ell$ 位，故该段和 $O(M2^{-W_0})$。短表的窗口比例总和有界。按双宽预留计，坏偏移总比例 $O(D2^{-b})=o(1)$。

<a id="english"></a>

## English proof

Iterate the compressed marker of 1210 with a fixed first branching factor, then square the cumulative branching factor until reaching $\lceil2^{14}\ell/b\rceil$. Only the final step may be truncated. The short table has $O(D)$ width-$b$ segments and at least $bD$ bits. Shorten the last active menu in every nonfinal prefix. The seven ordinary inventories cost $O(bD)$ each, and the union estimate of 1210 gives $O(b z_h G)$ for the last role. The preceding segment count proves the interval bounds in §3 before the first long shift.

On a wider segment of width $2^j b$, take every $2^j$-th ordered full offset. Because the offsets after subtracting the markers are independent of the record, the seven inventories cost at most $2b_j g_j$ each. For $q_a\le 2^j<q_{a+1}$ absorb the bottom $a$ digits into the width. The remaining inventory for $z$ costs $O(2^j W_z/z_a)$. There are $O(n_{a+1})$ such scales and $\sum n_{a+1}/z_a=O(1)$. The tail uses the full span $O(M)$ and starts at $2^j\ge q_h$. This proves (3), which permits the same short table to serve all the later groups.
