# 468　哪些三重交会隔开正在使用的换面

2026-12-18 · [English proof](#english) · [原边同室](465_room_bounds_for_quadratic_subdivisions_with_many_slits.md#main) · [一般窗口](467_roof_windows_with_arbitrary_triple_points.md#main)

<a id="main"></a>

## 1　同一只室只收有用部分

沿用 465 的三维测试平面和活跃三角形，允许任意 $m$。取 $N=1+n^2+m$，普通横穿数 $X$，$L=\log_2(4+X/N)$，$W=1+\log^*(2+L)$。测试平面数 $D\ge1$，避开真交段端点、三重交和普通横穿。以 462 的就近横穿为预选点。用 $K_{\rm use},K_{\rm tip}$ 数至少含一次预选横穿、至少含一个真端点的活跃相交对记录，记录由三角形对和开室共同指定。

在各端曲面上分别取一份有用记录，沿室中该真交段的开部按三重交分段，令 $x_J$ 为小段 $J$ 上预选点数。定义 $M_*$ 为至少有两张所涉三角形在所在室活跃的真三重交点数。定义 $M_{\rm sep}$ 只数存在这样一对，且在同一端、同一室内，该对的交段上在此三重交两边各有预选点的三重交。允许两点与它之间还有别的三重交。

**定理 1。** 任意这些测试都给出三维零冲突分割上界
$$
 \begin{aligned}
 \tau_0&= O\left(N+n^2\mathcal A(\min\{D,n\})+n(D+1) W^2
                     +K_{\rm tip}L+\sum_J\min\{x_J,L\}\right),\\
 \sum_J\min\{x_J,L\}
       &\le (2K_{\rm use}+6M_{\rm sep})L,\qquad
                      M_{\rm sep}\le M_*\le m .                    \tag{1}
 \end{aligned}
$$
还可把 $K_{\rm tip}$ 限制到在至少一个实际用到的窗口内、支撑了入选面边界的段的内部端点记录。若某一端的记录只有一小段含预选点，无论这条交段上有多少三重交，该记录在和式中至多付 $L$。

<a id="zone"></a>

## 2　窗口的边数也是一次量

固定真三角形 $T$，将 $D$ 张测试平面限制到它的平面。活跃窗口只取触及 $T$ 原边开部的直线排列格与 $T$ 的交。三边支撑线各自的[带复杂度](https://www.cosy.sbg.ac.at/~held/teaching/compgeo/cg_study.pdf#page=64)为 $O(D+1)$，裁到 $T$ 每格至多再加三条边。因此全体窗口边数
$$
                             d=O(n(D+1)).
$$
这一点在 [465](465_room_bounds_for_quadratic_subdivisions_with_many_slits.md#windows) 的 $m=0$ 情形也可把 $n(D+1)^2W$ 改为 $n(D+1)W$。

由 [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#main)，遗漏 $E_0=O(n^2\mathcal A(\min\{D,n\}))$，每一 $e,T$ 表上至多留两个窗口，故 $Z_0=O(n^2)$。位置在开室内的裂缝尖端来自另一张真三角形的原边，该三角形在此室也活跃，故 $t_0\le4K_{\rm tip}$。对 $x_J>L$ 的小段才留下拼合，记 $g$ 为其数。用 467 第一行及
$$
 (d+g+t_0+\sqrt{(d+g+t_0)m})W
                   =O(m+dW^2+(g+t_0)L),\qquad
                 h+b(G)-v\le t_0/2+g .
$$
保留小段按 $L$ 计，删除的按 $x_J$ 计，得到 (1) 第一行。

每份记录每一端上第一个非空小段之后，每次再遇到非空小段，就取它和上一个非空小段之间一处三重交。该点计入 $M_{\rm sep}$。同一点每端只有三对可用，每对只在一间室中出现一次。故第二行成立。$\square$

<a id="scope"></a>

## 3　尚需哪个一般估计

若有 $D=O(1)$ 的测试使
$$
                  K_{\rm tip} L+\sum_J\min\{x_J,L\}=O(N),
$$
则零冲突端达到目标。也可让 $D$ 增长，另证遗漏数为 $O(N)$ 且 $n(D+1)W^2=O(N)$。仅按记录数的充分条件为 $K_{\rm tip}+K_{\rm use}+M_{\rm sep}=O(N/L)$，它比要求全体 $m=O(N/L)$ 更灵活。尤其当 $M_{\rm sep}=0$ 时，无须假定 $m=0$。本篇尚未证明一般输入总有这样的测试，也未转到任意 $r$。

[有理复算](../experiments/verify_selected_roof_links.py)在 128 份输入的 437 个真三重交上，逐面选择切口并作 1,280 次两侧拼合检查，含 658 次部分保留。直接数顶点、边、面得到的总第一同调秩为 $3714=2432+2673-1391$，对应平面孔、拼合图回路及补全内圈，逐例符合 467 式 (3)。另对 466 末节 12 组整弦实例核对了 228 条切线和 792 个横穿。检查未涉及最优选窗或一般分割数。

<a id="english"></a>

## English proof

Use the test planes, active triangles, and pair–room records of [465](465_room_bounds_for_quadratic_subdivisions_with_many_slits.md#english), allowing arbitrary $m$. Put $N=1+n^2+m$, $L=\log_2(4+X/N)$ for $X$ ordinary crossings and $W=1+\log^*(2+L)$. Use $D\ge1$ generic test planes and preselect the near crossings of [462](462_localizing_direct_and_lateral_switches_at_true_edges.md#english). Let $K_{\rm use}$ and $K_{\rm tip}$ count active pair–room records containing a preselected crossing or an original fold endpoint respectively. In each record split the open fold in the room at triple points. Count preselected crossings by $x_J$ on each resulting interval, separately for the two endpoint surfaces. Count by $M_{\rm sep}$ the triple points separating two preselected crossings along one of the three folds on one surface in the same room. Other triples may intervene. This is at most the number $M_*$ of triples with at least two of their sheets active in the room.

For each triangle, only arrangement cells reached along its three original edges give windows. The planar [line zone theorem](https://www.cosy.sbg.ac.at/~held/teaching/compgeo/cg_study.pdf#page=64) bounds their total pre-clipping complexity by $O(D+1)$. Clipping to the triangle adds at most three sides per cell. Thus $d=O(n(D+1))$, also saving a factor of $D+1$ in the window term of 465 for $m=0$.

The preliminary omissions cost $O(n^2\mathcal A(\min\{D,n\}))$ by 462. Each list uses at most two windows, so changes cost $O(n^2)$. The original interior endpoints counted in [467](467_roof_windows_with_arbitrary_triple_points.md#english) lie on an original edge of the other triangle, and hence cost at most $4K_{\rm tip}$ in total. It suffices to count records actually contributing such tips. Keep the $g$ intervals with $x_J>L$. Use the first bound of 467 with $a=d+g+t$ and
$$
        (a+\sqrt{a m})W=O(m+dW^2+(g+t)L),\qquad
                         h+b(G)-v\le t/2+g .
$$
This gives
$$
 \begin{aligned}
 \tau_0&=O\left(N+n^2\mathcal A(\min\{D,n\})+n(D+1)W^2
                    +K_{\rm tip}L+\sum_J\min(x_J,L)\right),\\
 \sum_J\min(x_J,L)&\le(2K_{\rm use}+6M_{\rm sep})L.
 \end{aligned}
$$
Indeed, charge the first nonempty interval to its record on that surface. Between successive nonempty intervals charge a separating triple. Each triple serves at most three pairs per surface. A record with just one nonempty interval on a given surface pays at most $L$ there regardless of the number of triples.

For bounded $D$ it would suffice to have $K_{\rm tip}L+\sum_J\min(x_J,L)=O(N)$. The coarser condition $K_{\rm tip}+K_{\rm use}+M_{\rm sep}=O(N/L)$ also suffices. Neither a general choice of tests nor the transfer to all conflict thresholds follows here.
