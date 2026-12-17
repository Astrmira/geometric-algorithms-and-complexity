# 446　上沿上升、底边起高下降时，所有间隙可以一起近似

2026-12-18 · [English proof](#english) · [共同基线](247_relative_clearance_along_input_edges.md#anchors) · [任意次序的下界](444_relative_clearance_above_many_parallel_floor_segments.md#main) · [穿过的凸通道](267_inserting_crossings_in_convex_slice_channels.md#setup)

<a id="main"></a>

## 1　只要求开带内没有其他段

给 $n$ 条非竖直线段及从左到右两两分开的 $b$ 个闭窗口 $I_i=[a_i,a_i+D_i]$，$D_i>0$。在每窗有底边
$$
            B_i(a_i+t)=V_i-w_i t,\qquad w_i\ge0,\qquad
                     V_1\ge V_2\ge\cdots\ge V_b .
$$
上界 $u_i$ 是一批覆盖整窗的输入段的最小值，这批段斜率均非负。假设 $u_i>B_i$，且没有任何输入段进入开带 $B_i<z<u_i$ 的内部。名单按窗给出，允许其他段在底边以下，不要求 $u_i$ 是所有在场段的最小值。

**定理 1。** 给 $0<\epsilon\le1/2$。每窗可以从上界名单中选一些真段，跨窗口重复计的总数为 $O((n+b)/\epsilon)$。写所选段的逐窗最小值为 $\widehat u_i$，则
$$
       u_i-B_i\le \widehat u_i-B_i\le(1+\epsilon)(u_i-B_i).
                                                                    \tag{1}
$$
用同阶片数可在每窗作真实上界的弦插值 $v_i$，满足
$$
             (1-\epsilon)(u_i-B_i)\le v_i-B_i\le u_i-B_i .
$$
特别地，平行水平底边可取任意多个不同的高度。对照 444，上方线段全上升时，底边的**次序**能改变有无反 Ackermann 损失这一结论。

<a id="groups"></a>

## 2　两种分组

逐窗略去不在开子区间上获胜的段，重合时留一个即可，取最小值不变。上方段 $\ell$ 的斜率为 $m\ge0$，记
$$
          S_i=\ell(a_i)-V_i>0,\qquad M_i=m+w_i,\qquad
          \ell(a_i+t)-B_i(a_i+t)=S_i+M_i t .
$$
先列出可用的三种组。每组只要 $O(1/\epsilon)$ 个支撑即可满足本组的 (1)。

- $S_i$ 在 $[H,2H]$ 内。按 $S_i$ 每 $\epsilon H$ 分箱，箱内取 $M_i$ 最小者。对任何 $t\ge0$，它超过箱内最小值至多 $\epsilon H$。
- $M_i$ 在 $[H,2H]$ 内。同样按 $M_i$ 分箱，取 $S_i$ 最小者，超额至多 $\epsilon Ht$。$M_i=0$ 的常数另取最小者。
- $M_i>0$ 且 $r_i=S_i/M_i$ 在 $[H,2H]$ 内。按 $r_i$ 分箱，取 $M_i$ 最小者。与同箱任意一条 $M_i(r_i+t)$ 比，超额至多 $\epsilon H M_i$。对 $r_i\ge D_i$ 的整组，改按 $D_i/r_i\in[0,1]$ 每 $\epsilon$ 分箱，在 $S_i(1+(D_i/r_i)t/D_i)$ 中取 $S_i$ 最小者。

各窗中 $m\le w_i$ 的段用第二种组，$w_i=0$ 时只取常数。其余有
$$
                 0<m\le M_i<2m .
$$
$r_i\ge D_i$ 已经处理。称 $m>w_i$ 且 $0<r_i<D_i$ 的获胜段在本窗有一次记录。每段在第一条记录上可直接选取，总数至多 $n$。以后每条记录记 $p<i$ 为**同段上一次有记录的窗口**。$S_p,M_p,r_p$ 均用同段计算。

<a id="trees"></a>

## 3　横坐标与高度各用一棵树

用下列一维事实。一个有限实数集可用两套嵌套的二进格处理。任意两点距离 $d>0$，总有一套的某个长度不超过 $6d$ 的格同时含两点，而其两个子格分别含这两点。取标准格及边界为 $2^j(\mathbb Z+(-1)^j/3)$ 的格。最小的 $2^j>3d$ 不超过 $6d$，两套同层边界相隔至少 $2^j/3$，至少一套不会在两点间截断，再下行至分开前的末格。取半开格处理端点。每套有两子格都含点的格至多为不同点数减一，可在有限层上数二叉森林。

同一线段的两次记录给出
$$
              S_i=S_p+m(a_i-a_p)+(V_p-V_i).                    \tag{2}
$$
由 $S_p<2m D_p\le 2m(a_i-a_p)$，右边三项均非负。按最后一项分两种情形。

**横距。** 若 $V_p-V_i<S_i/2$，则
$$
               r_i/6<a_i-a_p\le 2r_i .
$$
在横坐标表 $\{a_j\}$ 上给这两个起点找上述分岔格。格长与 $r_i$ 相差常数倍。对同一格，可能被记入的窗口 $i$ 只有常数个，因为各起点在格内，窗口长度 $D_i>r_i$，且窗口两两分开。每窗在该格只用常数个 $r_i$ 倍比组。因此只需 $O(b)$ 组。

**高度。** 若 $V_p-V_i\ge S_i/2$，则 $S_i/2\le V_p-V_i\le S_i$。在起高表 $\{V_j\}$ 上给两点找分岔格，设格长为 $l$，则
$$
                     l/6\le S_i\le 2l .
$$
写 $H_i=\max_{I_i}(u_i-V_i)$。因本段实际获胜且斜率非负，有 $H_i\ge S_i$。$S_i\ge H_i/32$ 的记录每窗直接用常数个 $S_i$ 倍比组。

余下的记录，**每个高度分岔格最多只对应一个目标窗口**。若同格对应 $i<j$，取窗口 $j$ 的一条此类线段 $\ell'$，其前次窗口为 $p'$。$V_{p'}$ 在上子格，$V_i,V_j$ 在下子格，所以 $p'<i$。段 $\ell'$ 从前次窗口一直跨到 $j$，在 $i$ 内始终高于 $V_{p'}\ge V_i\ge B_i$。由空带条件，它在整个 $I_i$ 上不低于 $u_i$，端点用连续性。因其斜率非负，
$$
                    S_j=\ell'(a_j)-V_j\ge H_i .
$$
但 $H_i>32S_i\ge 32l/6$，而 $S_j\le2l$，矛盾。故这些记录也只需 $O(b)$ 个 $S_i$ 倍比组。这里同一格上的许多段可以一起记，不能把它们按标签另乘一次。

合计 $O(n+b)$ 组，按 §2 选取，在各窗内对全部选中支撑取小即得 (1)。每条入选线只在一个区间上获胜。在 $\widehat u_i$ 的折点和两端改取 $u_i$ 的值并插值。因 $u_i$ 凹，所得折线不高于 $u_i$。在每小段两端以 (1) 给下界，$\widehat u_i-B_i$ 在其间仿射，故整段上 $v_i-B_i\ge(\widehat u_i-B_i)/(1+\epsilon)$。$\square$

<a id="use"></a>

## 4　如何用于截段

各窗口可分别选坐标原点，但若以倾斜坐标应用定理，须在整批窗口统一减去同一个仿射函数，再查起高次序与斜率条件。水平反射给出倒序版本。只在若干子表满足时，可以在各子表中分开使用，只数在该子表实际获胜的不同上段。另一子表中的段仍要遵守原空带条件。

共同基线时 247 的 $O(n/\sqrt\epsilon)$ 更精细。这里没有对 $\epsilon$ 声称最优。底边起高随窗口上升、上段也上升时，(2) 中最后一项可能与横距抵消。即使所有窗口本来就互不重叠，本文也没有消掉这种抵消。

<a id="english"></a>

## English proof

### 1. Empty gaps

Take $n$ nonvertical segments and $b$ pairwise separated closed windows $I_i=[a_i,a_i+D_i]$, $D_i>0$, ordered from left to right. The floors have equations
$$
 B_i(a_i+t)=V_i-w_i t,\qquad w_i\ge0,\qquad V_1\ge\cdots\ge V_b .
$$
On each window let $u_i$ be the minimum of a list of input segments spanning the window with nonnegative slopes. Assume $u_i>B_i$ and no input segment enters the interior of the band $B_i<z<u_i$. Other segments may lie below the floor.

**Theorem 1.** For $0<\epsilon\le1/2$ we can select $O((n+b)/\epsilon)$ segments from the lists, counting uses across windows, whose minimum $\widehat u_i$ in each window satisfies
$$
 u_i-B_i\le \widehat u_i-B_i\le (1+\epsilon)(u_i-B_i).             \tag{1}
$$
With the same order of pieces we can interpolate $u_i$ by chords to obtain $(1-\epsilon)(u_i-B_i)\le v_i-B_i\le u_i-B_i$. The starting heights may all differ. Compare [444](444_relative_clearance_above_many_parallel_floor_segments.md#main) for horizontal floors in arbitrary order.

### 2. Grouping supports

Discard supports that do not win on an open interval, keeping a representative for ties. For a remaining segment $\ell$ of slope $m\ge0$ set
$$
 S_i=\ell(a_i)-V_i>0,\qquad M_i=m+w_i,\qquad
                 \ell(a_i+t)-B_i(a_i+t)=S_i+M_i t .
$$
Each of the following groups needs only $O(1/\epsilon)$ supports for (1) relative to its own minimum.

* If $H\le S_i\le 2H$, bin $S_i$ in steps of $\epsilon H$ and keep the smallest $M_i$ per bin. The excess is at most $\epsilon H$.
* If $H\le M_i\le 2H$, bin $M_i$ in steps of $\epsilon H$ and keep the smallest $S_i$. The excess is at most $\epsilon Ht$. For constants keep just the smallest.
* For $M_i>0$ let $r_i=S_i/M_i$. If $H\le r_i\le 2H$, bin $r_i$ in steps of $\epsilon H$ and keep the smallest $M_i$. Compared to any $M_i(r_i+t)$ in the bin the excess is at most $\epsilon H M_i$. For the entire group $r_i\ge D_i$ bin $D_i/r_i\in[0,1]$ in steps of $\epsilon$ and minimize $S_i$ in $S_i(1+(D_i/r_i)t/D_i)$.

The second rule handles all $m\le w_i$ together. Of the others call a winning segment with $0<r_i<D_i$ a record in window $i$. Now $0<m\le M_i<2m$. Keep the first record of each segment directly. At any subsequent record let $p<i$ be the preceding record of this very segment.

### 3. Two lists of branching intervals

On a finite real set use the ordinary dyadic grid and the nested grid with boundaries $2^j(\mathbb Z+(-1)^j/3)$. For any two points at distance $d>0$, one grid has a cell of length at most $6d$ containing both in different children. Indeed take the smallest $2^j>3d$, use the separation of the two boundary sets and descend to the last common cell. Use half-open cells. In each grid there are at most as many cells with two occupied children as distinct points minus one, by counting a finite binary forest.

For consecutive records,
$$
                 S_i=S_p+m(a_i-a_p)+(V_p-V_i).                 \tag{2}
$$
All terms on the right are nonnegative and $S_p<2mD_p\le 2m(a_i-a_p)$.

**Horizontal distance.** If $V_p-V_i<S_i/2$, we have $r_i/6<a_i-a_p\le 2r_i$. Use a branching cell of the start coordinates $\{a_j\}$ for $a_p,a_i$. Its length is comparable to $r_i$. Only constantly many target windows can be charged to one cell since they start in it, have lengths $D_i>r_i$, and are pairwise separated. Within each such window a constant number of factor-two groups of $r_i$ suffice for the cell. This costs $O(b)$ groups.

**Height.** Otherwise $S_i/2\le V_p-V_i\le S_i$. Use the branching cell of the starting heights for $V_p,V_i$. Its length $l$ satisfies $l/6\le S_i\le 2l$. Put $H_i=\max_{I_i}(u_i-V_i)$. Actual attainment and nonnegative slope give $H_i\ge S_i$. Records with $S_i\ge H_i/32$ take only constantly many factor-two groups of $S_i$ per window.

Among the remaining records, a height cell has at most one target window. Suppose it has two, $i<j$. Take such a segment $\ell'$ at $j$ with preceding record $p'$. We have $V_{p'}$ in the upper child and $V_i,V_j$ in the lower child, so $p'<i$. The segment spans window $i$ and stays strictly above $V_{p'}\ge V_i\ge B_i$ there. By emptiness of the open band it stays at least as high as $u_i$, using continuity at the endpoints. Nonnegative slope gives
$$
                       S_j=\ell'(a_j)-V_j\ge H_i .
$$
But $H_i>32S_i\ge 32l/6$ and $S_j\le 2l$, a contradiction. This costs $O(b)$ more groups of $S_i$.

We used $O(n+b)$ groups in all. Take the minimum of all selected supports in each window. Each contributes at most one interval. At the breakpoints and window endpoints interpolate the true values of $u_i$. Concavity gives the upper bound. Applying (1) at the two ends of each piece gives $v_i-B_i\ge(\widehat u_i-B_i)/(1+\epsilon)$ throughout by affinity. $\square$

A common affine function can first be subtracted if the hypotheses hold in the new coordinates. Reflection gives the reverse ordering. For separate eligible sublists one may charge the distinct winning segments per sublist. The common-baseline estimate in [247](247_relative_clearance_along_input_edges.md#plane) has a better dependence on $\epsilon$. When both the supports and the starting heights rise, the last term of (2) can cancel the horizontal term and this proof does not apply.
