# 2083　两端各有同一处分割时，单侧缺口迫使另一侧有许多次选择

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [秩分割](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#rank) · [共同读数](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main) · [四列](2084_two_choices_of_denominator_in_four_signed_rank_lists.md#main) · [有限核验](../experiments/handbook_20261223/ordered_rank_cuts_and_signed_brackets.py) · [English proof](#english)

<a id="main"></a>

把 $m$ 项排成一行。位置 $p\in\{1,\ldots,m\}$ 的每份清单 $C_j(p)$ 含至多 $L$ 个半整数 $g+\tfrac12$，其中 $1\le g<m$。称之为切口，距离指 $|p-g-\tfrac12|$。假定 $L$ 充分大，$m\ge L^3$，令
$$
    \Delta=m/L^3,\qquad W=1+\lceil\log_2 L\rceil .
$$
每份清单都服从以下条件。若 $v-u\ge\Delta$，则 $C_j(u),C_j(v)$ 中有一个共同的切口严格位于 $u,v$ 之间。清单的份数有固定上界。对实数坐标的平衡秩树，只要一片叶子在该行覆盖至多 $\Delta$ 项，公共祖先的分割就给出此条件。

## 1　单侧没有切口的项

固定一份清单、一个方向和 $\Delta\le a\le b/4$，$b\le m$。这一侧在距离 $[a,b]$ 内没有切口，另一侧在该范围内只有不到 $k$ 个切口的项数至多
$$
                       O(mka/b),\qquad k\ge1 .                     \tag{1}
$$

**证明。** 设缺的是右侧。按长度 $\lfloor b\rfloor$ 分段。在每段取所计各项中最靠右的 $v$。同段在 $v-2a$ 左边的所计项 $u$ 与 $v$ 共有中间切口。此口离 $u$ 小于 $a$，故离 $v$ 至少 $a$，计入 $v$ 的左侧。一个这样的切口只够 $O(a)$ 个 $u$ 使用。各段加上最后 $2a$ 内的项后求和即得。另一方向对称。$\square$

<a id="lists"></a>

## 2　对同一批项同时使用任意半径

取 $R_0=m/2^{16}$。对任意固定 $\eta>0$，可选常数 $C$ 使除至多 $\eta m$ 项外，下列结论对每份清单、两侧同时成立。写 $D=CW,\ E=CW^2$。

* 固定外半径 $b=R_0$。若 $\Delta\le a\le b/D$，某侧在 $[a,b]$ 没有切口，则另一侧在 $[a,b]$ 有至少 $b/(Da)$ 个。
* 任取 $b\le R_0$。若 $\Delta\le a\le b/E$，同一结论成立，数量为至少 $b/(Ea)$。
* 只要 $D\Delta\le b\le R_0$，距离 $[b/D,b]$ 内一定有切口，方向不限。

前两项把内半径向上取到二的幂，第二项把外半径向下取到二的幂。对取整后的区间用 (1)，门槛用取整后半径给出的比值再乘四，故能控制原区间。需排除的比例分别为 $O(1/D),O(1/E)$ 乘 $O(W),O(W^2)$ 组。第三项只对外半径向下取整到 $b'$，用 $[2b'/D,b']$ 和 (1) 的 $k=1$，共 $O(W)$ 组。增大 $C$ 即可。

<a id="two"></a>

## 3　两份清单各取一个切口，方向相反

固定第 2 节保留的一项。给定 $4EL\Delta\le b\le R_0$，从任意两份清单各取一个切口。可以找到半径 $d$ 和 $M$ 种不同取法，使每种都一左一右，两距离都在 $[d,b]$ 内，且
$$
          Md\gtrsim b/E,\qquad d\ge b/(2EL).                       \tag{2}
$$

先看 $[b/(2E),b]$，每份清单都有切口。若有相反方向就取这一对。否则这两份清单在此处同向。改看 $[b/(2EL),b]$，每份都含反向切口，否则另一方向的切口数至少 $2L$。取两份之中离 $p$ 最远、距离不超过 $b$ 的反向切口，记其距离 $d$。另一份若 $2d\le b/E$，就在 $[2d,b]$ 内至少有 $b/(2Ed)$ 个原方向的选择，与它搭配即得 (2)。$d<b/(2E)$ 已保证这一步。若 $b=R_0$，同一证明中 $E$ 可换成 $D$，相应的半径下限也同时替换。$\square$

---

<a id="english"></a>

# Common separators turn one-sided gaps into many choices on the other side

At each position $p=1,\ldots,m$ let each of a bounded number of lists $C_j(p)$ consist of at most $L$ half-integers between 1 and $m$. A cut at $g+1/2$ has distance $|g+1/2-p|$. For sufficiently large $L$, take $m\ge L^3,\ \Delta=m/L^3,\ W=1+\lceil\log_2 L\rceil$. In every list system require that positions at distance at least $\Delta$ have a common cut strictly between them. For paths in a balanced rank tree this follows from the split at the lowest common ancestor if a leaf contains at most $\Delta$ row entries.

Fix a side, one system and $\Delta\le a\le b/4,\ b\le m$. The number of positions with no cut on that side at distances in $[a,b]$ and fewer than $k$ on the other side in the same range is $O(mka/b)$ for $k\ge1$. For a missing right side, partition into blocks of length $\lfloor b\rfloor$. In each block let $v$ be the rightmost position counted. Each counted $u<v-2a$ in that block shares a cut with $v$ within $a$ of $u$, hence at distance in $[a,b]$ to the left of $v$. Each such cut accounts for $O(a)$ positions. Add the final $2a$ positions and sum over blocks. Reflection gives the other case.

Fix $R_0=m/2^{16}$ and any $\eta>0$. With $D=CW,\ E=CW^2$ and $C$ sufficiently large, all but $\eta m$ positions satisfy these three conclusions simultaneously.

* If one side is missing in $[a,b]$ with $b=R_0$ and $\Delta\le a\le b/D$, the other side gives at least $b/(Da)$ cuts there.
* For arbitrary $b\le R_0$ and $\Delta\le a\le b/E$ this holds with $E$ replacing $D$.
* Whenever $D\Delta\le b\le R_0$, some cut occurs in $[b/D,b]$.

For the first two claims round $a$ up to a power of two, and for the second also round $b$ down. Use the preceding bound on the smaller interval with four times the corresponding threshold. The exceptional fractions are $O(1/D)$ and $O(1/E)$ per interval over $O(W)$ and $O(W^2)$ intervals respectively. For the last claim round $b$ down to $b'$ and use $[2b'/D,b']$ with $k=1$, over $O(W)$ choices.

At any retained position and for $4EL\Delta\le b\le R_0$, two lists admit $M$ pairs of opposite cuts, both distances in $[d,b]$, with $Md\gtrsim b/E$ and $d\ge b/(2EL)$. If opposite cuts are already available in $[b/(2E),b]$, use one such pair. Otherwise both lists have only the same side there. Both reach the other side in $[b/(2EL),b]$, since failure would force at least $2L$ cuts. Take the farthest such opposite cut across the two lists and call its distance $d$. The other list supplies at least $b/(2Ed)$ original-side cuts in $[2d,b]$ since $d<b/(2E)$. For $b=R_0$ one can use $D$ throughout in place of $E$. $\square$
