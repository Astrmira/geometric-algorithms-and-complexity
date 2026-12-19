# 679　从同一条端线走任意步，只付一个指数余项

2026-12-19 · [English proof](#english) · [按步保留](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [外缘向内](651_recovering_a_fold_a_fixed_number_of_steps_inside_a_regular_chain.md#moment) · [对岸特殊片](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#source) · [封口](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#moment) · [负端](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#source) · [内墙](676_shortening_a_chord_once_at_its_positive_end.md#local)

<a id="main"></a>

## 1　线性步数代价

沿用 676，允许事先作固定上限 $d$ 内的任意逐端截短。对选中记录 $q$ 和同一格同一排内任一横线 $v$，令 $l(q,v)$ 为行距离。$J_Q(v)$ 用 671 的定义，即使 $v$ 未被选中。对在长列上接头的普通横线，另计 $\widehat v$ 上的实际纯标记数。记这两数之和为 $F(v)$。若不使用整段只计第一项。

**定理 1。** 有常数 $C,c>0$ 和每记录一个非负数 $Z_q$，使
$$
            F(v)\le C\,l(q,v)+Z_q\quad\text{对全部 }v,
              \qquad\mathbb E\sum_q e^{cZ_q}=O_d(N).           \tag{1}
$$
其中 $N=r^2+mp^3$。可在看完所有标记之后任选距离和方向。这里只估计到达位置的两份名单，不把沿途各行逐张相加。

<a id="distance"></a>

## 2　固定距离的指数常数不随步数改变

先用未截短的原端线。将 $v$ 配给同排最近的一条原端线 $v_0$，并列时固定一种。记 $j=l(v_0,v)$。下面证明对绝对 $C_0,c_0>0$，
$$
       \mathbb E\sum_{v:\ l(v_0,v)=j}e^{c_0 F(v)}
                                    \le C_0 e^{C_0 j}N.        \tag{2}
$$
$j=0$ 用 671、633 和 648。$j>0$ 时 $v$ 在一条未截短长列的内部，从 $v_0$ 到它都在该列内。

**出发分点。** 若 $v_0$ 来自 627，从原分点到 $v$ 至多 $j+2$ 次换面。沿原侧列出 $v$ 和两向紧邻支撑，用 627 的小真面表及式 (3) 的整列估计。小表长度期望和保留概率倒数只多 $e^{O(j)}$。从这里读 $\widehat v$ 如 633。对 $J_Q(v)$ 中在该处低于格下沿的标签，从 $v$ 朝各自的严格正点用 670 的首次封口证明。该证明给定起步位置、单侧和紧接支撑后的阶乘矩上界与到达步数无关。$v$ 在原侧开部，起步归属仍按局部入射有界。合并直接整列和两种扫描即得 (2)。

**原外缘。** 梯形格从 651 式 (1) 得整段及上方余项，另用本格 $I_Q$。确实完整截面未碰原角列凸包而在下方时不可能在另一道横线上严格高于真上沿。每只格每个距离只有常数个这样的 $v$。带格原角可用出发分点。

**对岸特殊片。** 按 652 第 2 节，在给出这种来源的侧上，从 $v_0$ 至 $v$ 对应对岸格 $Q'$ 上从原外缘 $v'_0$ 到 $v'$ 的同样 $j$ 步。整段已由对岸 651 支付。对 $J_Q(v)$ 中的标签，若在 $v_0$ 整道严格偏低，用 $J_Q(v_0)$。若在 $v_0$ 有等高，由完整截面用该线的整段。否则在 $v_0$ 整道严格偏高。于是共享侧在 $v_0,v$ 间有严格异号，且真实上沿的等高点在实际三角形上。这里是原长列的闭侧，标记原边不碰真实高度。把两旁近点推入 $Q'^\circ$，得到实际三角形进入该格，因而截面完整。若在 $v'$ 上等高，用其整段；否则在 $v'$ 上严格偏低。$v'_0$ 的共享端有正号，排除全在角列凸包下方，故由 $I_{Q'}$ 或 651 的上方余项支付。一次对岸外缘在固定距离只供应常数次。至此每种来源都只合并常数份名单，故 (2) 的 $c_0$ 可统一取正。$\square$

<a id="all"></a>

## 3　同时给所有距离取上确界

每个截后 $q$ 距原端线至多 $d+1$。对 $l(q,v)=l$ 的项，最近原端线距离至多 $l+d+1$。同一侧每个 $v$ 对固定 $l$ 最多有两个这样的 $q$。由 (2)，
$$
        \mathbb E\sum_{q,v:\ l(q,v)=l}e^{c_0 F(v)}
                                    \le C_d e^{C_1 l}N.
$$
取 $c_0 C>C_1+1$，令 $Z_q=\max_v(F(v)-C l(q,v))_+$。用一加各指数项上界最大值，逐 $l$ 求几何级数得到 (1)。这里并未在给定自选距离后使用删样概率。

<a id="chord"></a>

## 4　只需一条新弦

取 676 的内墙或外墙。假设负端在 $s$，正端在 $t$，$s<u<t$。若能保持 $[s,u)$ 走到首行外端，取正端 $t$ 附近一行之内的记录 $q$，所在岸覆盖 $[s,t]$ 且共用真上沿。在两端蓝整段和首行 $B_\rho$ 之外，所有这类纯标记的数目只须再付
$$
                              C(t-u+1)+Z_q.                    \tag{3}
$$

事实上当 $g_i(u)>U(u)$ 时，只用 $u$ 的蓝整段和 676 的缩短传送。取等也用该整段，因从原弦触点至首次真高度的接触是实际的。若 $g_i(u)<U(u)$，则 $u$ 严格在首次真高度接点 $z$ 以前。记原弦触点为 $x$。在 $\max(x,u)$ 处，平面不高于 $[u,t]$ 的弦，在 $z$ 处不低于此弦。故在原来的实际段 $[x,z]$ 上碰到新弦。用 676 第 2 节的完整截面论证，除两端整段外只需 $J_Q(u)$。这两份关于 $u$ 的名单正合成 $F(u)$。按 (1) 得 (3)。若 $u=t$，无需加这项费用。

<a id="english"></a>

## English proof

Fix a preliminary bound $d$ for optional independent trims. For any selected record $q$ and any transverse line $v$ of its cell and chain let $l(q,v)$ be the row distance. Write $F(v)$ for the size of the pure-mark list $J_Q(v)$ of Note 671, adding the pure marks on its full ordinary run when using the line at a contact with a long column. The line need not be selected.

**Theorem.** There are constants $C,c>0$ and nonnegative $Z_q$ with
$$
  F(v)\le C l(q,v)+Z_q\quad\text{for all }v,\qquad
                       \mathbb E\sum_q e^{cZ_q}=O_d(N).
$$
This pays for the endpoint lists without summing the intervening rows.

Assign each $v$ a closest original untrimmed endpoint $v_0$ and let $j=l(v_0,v)$. We prove
$$
           \mathbb E\sum_{v:\ l(v_0,v)=j}e^{c_0F(v)}
                                   \le C_0 e^{C_0j}N
$$
with uniform positive constants. For $j=0$ use Notes 671, 633 and 648. Otherwise $v$ lies inside an original long column and the entire walk from $v_0$ lies there.

If $v_0$ was obtained from a starting record of Note 627, read at most $j+2$ changes from its original location on that side. Keep the position and adjacent supports as in Note 627. Table length and inverse survival probability incur factors $e^{O(j)}$. Use the full vertical column there and the ordinary run scan of Note 633. For labels of $J_Q(v)$ lying below the floor there, decode the first collapse towards their positive points in either direction by Note 670. Conditional on the initial data its factorial moment bound is independent of the distance already walked. Local multiplicities are bounded.

From an outer line of a trapezoid use Note 651 for the run and the upper residual list, adding $I_Q$. A section everywhere below the original corner hull cannot have a positive line. There are boundedly many such positions per cell and distance. An original corner of a band uses the starting-record case.

For a source on the opposite special face, Note 652 gives a corresponding path of $j$ steps on the neighboring $Q'$ from its outer line $v'_0$ to $v'$. The full run is paid by Note 651. For a label of $J_Q(v)$, strict negativity on $v_0$ gives $J_Q(v_0)$ and equality gives an actual full-run contact. Otherwise the sign is strictly positive there. The common side has opposite signs at $v_0,v$, so a roof contact on it is actual. This side is on a long column and has no marked edge at that contact. Push nearby points of opposite signs into $Q'^\circ$ to get an actual open entry, hence a complete section there. Equality on $v'$ is paid by its run. Otherwise the sign there is negative and positivity at the shared end of $v'_0$ excludes a lower residual section. Use $I_{Q'}$ or Note 651. Each opposite outer line serves boundedly many positions at fixed distance. Only boundedly many lists were combined in each case, so the exponent is uniform.

For $l(q,v)=l$ the original distance is at most $l+d+1$ and there are at most two such positions $q$ per chain side and $v$. Summing the last estimate gives $C_d e^{C_1 l}N$ at fixed $l$. Set $Z_q=\max_v(F(v)-C l(q,v))_+$ with $c_0 C>C_1+1$ and sum the geometric series. The bound holds simultaneously for adaptively chosen positions.

**One new chord.** In Note 676 suppose $s$ is negative and $t$ positive, and one can extend $[s,u)$ to the end of the first row, $s<u<t$. Suppose the chosen wall has a record $q$ within one row of $t$ on a covering bank. Beyond the two original runs and the first row price it suffices to pay $C(t-u+1)+Z_q$. For a positive sign at $u$ use the truncated crossing and its run. Equality there is actual by the path from the original crossing $x$ to the first roof equality $z$. For a negative sign at $u$, we have $u<z$. At $\max(x,u)$ the plane is at most the chord on $[u,t]$ and at $z$ it is at least that chord. Thus this new chord has an actual crossing on $[x,z]$. By the wall argument of Note 676 use $J_Q(u)$ or the endpoint runs. Both new charges together are covered by $F(u)$, proving the assertion.
