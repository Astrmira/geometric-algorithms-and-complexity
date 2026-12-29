# 2084　三项相乘再除一项，负号切口可以从两端任选

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [单侧缺口](2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#lists) · [有符号次数](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main) · [平面应用](2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) · [有限核验](../experiments/handbook_20261223/ordered_rank_cuts_and_signed_brackets.py) · [English proof](#english)

<a id="main"></a>

在 [2083](2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#main) 的四份清单上，前三份作正号，第四份作负号。给定任意严格递增的实数 $t_1,\ldots,t_m$。项 $p$ 的任一切口 $g+\tfrac12$ 给出一个读数 $s$，可任取
$$
          \min_{j=g,g+1}|t_j-t_p|\le s\le
                              \max_{j=g,g+1}|t_j-t_p| .
$$
同一切口在不同清单或不同项处可以给出不同读数。

**定理。** 有 $\gg m$ 个中间项 $p\in[m/4,3m/4]$ 各有整数 $n_p\ge m/L^3$ 和 $M_p$ 种不同的四口选择，每份清单一个，所取读数均为正，且
$$
 \begin{gathered}
   M_p n_p\gtrsim m/W^4,\\
   (t_p-t_{p-n_p})(t_{p+n_p}-t_p)
       \le \frac{s_1s_2s_3}{s_4}
       \le (t_p-t_1)(t_m-t_p) .                                    \tag{1}
 \end{gathered}
$$
这里 $W=1+\lceil\log_2 L\rceil$。每项的多种选择可以给出同一个实数。应用中按记录计重数。

## 1　怎样保证两边界

若四口离 $p$ 的秩距离都至少 $d\ge4$，取 $n_p=\lfloor d/2\rfloor$。同侧读数都在对应的内、外距离之间。如同侧有两正一负，负号口在两正号口之间，则这三项的商在那两个正读数之间，余下的正口放在另一侧即可。

还可允许负号口有一近一远两种选择，近口比同侧的两正口都近，远口比它们都远。设该侧的内外距离为 $a,b$，两正读数为 $x,y$，近、远负读数为 $u,v$。则
$$
        a\le u\le\min(x,y)\le\max(x,y)\le v\le b.
$$
若 $xy\ge ab$，用 $xy/v$。若 $xy<ab$，用 $xy/u$。两者各在适用情形下落在 $[a,b]$ 内。这一步允许两正口重合，也不要求间隔近似等长。

## 2　先留大切口

用 2083 第 2 节取 $\eta=1/32$，仍写 $D=CW,\ E=CW^2,\ R_0=m/2^{16}$。令 $H=\lfloor m/128\rfloor$。在任一区间内，若某份清单在区间内没有距本项至少 $h$ 的切口，则这些项的秩径小于 $2h$，其中 $2h\ge\Delta$。否则一对相距至少 $2h$ 的项共有一个中间口，至少一项距它不小于 $h$。整行取 $h=2H$，对每份正清单分别只损失至多 $4H+1$ 项。对负清单分长 $H$ 的段，末尾不足一段者舍去，每段以 $2R_0$ 为门槛，损失至多 $4R_0+1$ 项。这里 $4R_0\gg\Delta$。故在中间一半内仍有 $\gg m$ 项同时满足 2083 的结论，且每份正清单有距离至少 $2H$ 的口，负清单有距离在 $[2R_0,H]$ 的口。

固定这样一项，把所选负口一侧称为右侧。若任一所选大正口在右侧，取它及该负口，余下两份正清单用 [2083 式 (2)](2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#two)，外半径 $R_0$。这给出第 1 节的第一种顺序，$M_pd\gtrsim R_0/D$。

<a id="choice"></a>

## 3　三份大正口都在左侧

负清单在距离不超过 $R_0$ 的最远左口距离记为 $k$。三正清单在同一范围的最远右口距离排成 $y_1\ge y_2\ge y_3$，相应改排清单。由 2083 固定半径的结论，四个距离均至少 $R_0/(2DL)$，否则有一份清单至少含 $2L$ 个口。

**情形一，$y_3\le 8Dk$。** 取距离 $k$ 的负口。第三份正清单有
$$
              \Omega(R_0/(D^2 k))
$$
种距离大于 $k$ 的左口选择。确实，若 $16Dk\le R_0/D$，则 $[16Dk,R_0]$ 缺右口，用 2083 的第一条。否则单用大正口即可。余下两份正清单用 2083 式 (2)，外半径取 $k/4$，因为 $k/4\ge R_0/(8DL)\ge4EL\Delta$ 对充分大 $L$ 成立。共得
$$
          M_pd\gtrsim \frac{R_0}{D^2k}\frac{k}{E}
                          \gtrsim \frac m{W^4}.
$$
左侧的负口夹在两个正口之间。

**情形二，$y_3>8Dk$。** 取距离 $y_1,y_2$ 的两个右正口。负清单在 $[y_2/(2D),y_2/2]$ 有切口，因 2083 的第三条适用。距离超过 $k$，故它是右口。原有的大右负口距离至少 $2R_0$。这给出第 1 节第二种选择。第三正清单可在左侧给出 $\gtrsim R_0/(D y_2)$ 种距离至少 $y_2$ 的口。若 $2y_2\le R_0/D$，即在 $[2y_2,R_0]$ 用第一条，否则用大正口。以 $d=y_2/(2D)$ 计，每种选择各保留一个合用的负口，故 $M_p d\gtrsim R_0/D^2$。

以上各处的 $d$ 均至少为常数乘 $R_0/(D E L^2)$，故 $\lfloor d/2\rfloor\ge m/L^3$。这证明 (1)。$\square$

---

<a id="english"></a>

# Bracketing the denominator in a product of three readings divided by a fourth

Use four systems as in [2083](2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#main), the first three positive and the fourth negative. Given any strictly increasing real times, a cut $g+1/2$ at $p$ can read any value between the distances from $t_p$ to $t_g,t_{g+1}$. Choices can depend on both the system and the position. For $\gg m$ positions $p$ in the middle half, there are $M_p$ distinct choices of one cut per system, with positive readings, and an integer $n_p\ge m/L^3$ satisfying (1). Distinct choices may have equal values.

If all rank distances are at least $d\ge4$, use $n_p=\lfloor d/2\rfloor$. Put two positive cuts and the negative one on one side, with the remaining positive on the other side. When the negative cut lies between the two positive cuts, the quotient of the three readings is between the two positive readings. Alternatively, suppose we have a nearer and a farther negative cut bracketing both positive cuts. Let $[a,b]$ be the interval of allowed distances on that side, from the inner to the outer endpoint. Write $x,y$ for the positive readings and $u,v$ for the near and far negative readings. Then $a\le u\le\min(x,y)\le\max(x,y)\le v\le b$. Use $xy/v$ if $xy\ge ab$ and $xy/u$ otherwise. The selected quotient lies in $[a,b]$ even for coincident positive cuts.

Use 2083 with $\eta=1/32$ and $D=CW,\ E=CW^2,\ R_0=m/2^{16}$. Set $H=\lfloor m/128\rfloor$. In any interval, positions having no cut within that interval at distance at least $h$ have diameter less than $2h$ when $2h\ge\Delta$. Indeed a pair at distance at least $2h$ would share an intermediate cut at distance at least $h$ from one endpoint. For each positive system take the full interval with $h=2H$, losing at most $4H+1$ positions. For the negative system use blocks of length $H$, omit the final incomplete block and take $h=2R_0$, losing at most $4R_0+1$ per block. Thus $\gg m$ positions in the middle half satisfy the preceding estimates and have a cut at distance at least $2H$ in each positive system and one at distance in $[2R_0,H]$ in the negative system.

Call the side of the latter cut right. If any selected large positive cut is on the right, use it, the selected negative cut, and the two-list bound of 2083 at $R_0$ for the other positive systems. The negative cut lies between the two right positive cuts, and $M_p d\gtrsim R_0/D$.

Otherwise all large positive cuts are on the left. Within radius $R_0$, let $k$ be the distance of the farthest left negative cut, and relabel the positive systems so the distances of their farthest right cuts satisfy $y_1\ge y_2\ge y_3$. Each of the four distances is at least $R_0/(2DL)$ by the fixed-radius bound, since failure forces at least $2L$ cuts.

If $y_3\le8Dk$, use the negative cut at $k$. The third positive system provides $\gtrsim R_0/(D^2k)$ left cuts beyond $k$. Apply the fixed-radius bound on $[16Dk,R_0]$ if $16Dk\le R_0/D$, and use the large left cut otherwise. Apply the opposite-pair bound to the other two positive systems at radius $k/4\ge R_0/(8DL)\ge4EL\Delta$. Thus the left negative cut lies between two left positive cuts and $M_pd\gtrsim R_0/(D^2 E)$.

If $y_3>8Dk$, take the right positive cuts at $y_1,y_2$. The negative system has a cut at distance in $[y_2/(2D),y_2/2]$ by the third bound of 2083. It must be on the right since its distance exceeds $k$. Together with the selected right negative cut beyond $R_0$ this gives the second bracketing rule. The third positive system supplies $\gtrsim R_0/(D y_2)$ left cuts at distances at least $y_2$, by the fixed-radius bound on $[2y_2,R_0]$ if $2y_2\le R_0/D$ and by the large left cut otherwise. Taking $d=y_2/(2D)$ gives $M_p d\gtrsim R_0/D^2$.

In all cases $d\gtrsim R_0/(D E L^2)$, sufficient for the asserted lower bound on $n_p$. $\square$
