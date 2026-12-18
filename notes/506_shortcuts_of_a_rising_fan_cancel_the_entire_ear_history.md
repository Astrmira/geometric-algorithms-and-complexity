# 506　向上换扇心时，一条新弦可以消去两侧已经发生的整段记录

2026-12-18 · [English proof](#english) · [初始底链](503_supporting_chords_seen_from_the_first_fan_center.md#main) · [固定底链](470_many_changes_of_apex_over_the_same_polygonal_chain.md#main) · [删星取锥](471_persistent_fixed_edges_in_the_two_star_reductions.md#main)

<a id="main"></a>

## 1　两端底点保留即可

沿用 [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main) 的底点、扇心、递减子列、耳片补法及新面取旧心锥，仍要求满维四面体开内部不交。改用以下假设。

* 只要求 $0,b\in S_r$。每一时刻 $i$ 从 $\bar A_i$ 看到的**当前** $S_i$ 按下标严格逆时针排列，总张角小于 $\pi$。初态、末态扇面各自支撑本态底点。
* 新添耳片仍按下标正向投影。旧心 $A_i$ 在本步所有新面平面上或**下方**。无需假设旧耳片与以后各态局部凹。

**定理 1。** 只用**最后**的底链 $S_r$，令其全部边从一开始就在场，配原来的 $A_0,\ldots,A_r$。所得固定底链的非退化四面体与原来完全相同。特别地，若 $b'=|S_r|-1$，待填区域只用
$$
                         O(\min\{b'r,\ b'+r^3\})                  \tag{1}
$$
只内点不交的四面体。此处次数界看的是末态边数。

<a id="induct"></a>

## 2　沿一条弦比较所有旧扇心

如 503，记 $O=A_0$。对 $c<d$，固定一个过 $B_c,B_d$ 的仿射高度 $p$，以 $\ell$ 表示沿该边为零、左侧为正的仿射函数。当 $\bar A_j$ 在左侧时，用系数
$$
                    \lambda_j^{cd}
                     =\frac{z(A_j)-p(\bar A_j)}{\ell(\bar A_j)}
$$
描述相应扇面。只比较同一条弦的系数。

归纳保持下述性质。在第 $i$ 态，每个当前相邻对 $c,d$ 都能向前追到时刻零，系数 $\lambda_0^{cd},\ldots,\lambda_i^{cd}$ 不减。此前已经取到的全部非退化四面体正好是这些当前边各自完整历史给出的非退化四面体。所有早先的扇心都在当前弦左侧，因为早先的子列包含这两个下标且张角小于 $\pi$。初态显然。

一次更换时，先保持扇心 $A_i$ 不动，按耳片树从下向上删中间下标。一次删去当前相邻的 $C=B_c,E=B_e,D=B_d$ 中的 $E$，耳片平面记为 $g$。由 [503 §3](503_supporting_chords_seen_from_the_first_fan_center.md#ear)，$O\ge g$。于是 $g\le\pi_{ce}$ 在 $\bar C\bar E$ 左侧成立，因为两个平面沿边相同，$O$ 的投影在左侧。对 $\bar E\bar D$ 同理。故
$$
     g(\bar A_i)\ \le\ \pi_{ce}(\bar A_i)\ \le\
                          z(A_i)\ \le\ g(\bar A_i).                \tag{2}
$$
中间不等式来自系数不减，最后一个是本步的取锥方向。将 $ce$ 换成 $ed$ 仍成立。因此全部取等。因 $\bar A_i$ 严格在两条边左侧，$\pi_{ce}=\pi_{ed}=g$。这两条边的系数从时刻零到 $i$ 均为常数，全部旧扇心都在 $g$ 上。

两条边的全部旧记录和这只耳片与 $A_i$ 的锥都只有零体积。换成 $CD$ 后，它从零到 $i$ 的全部系数同样恒定，过去的取锥仍只有零体积。这样可按任意嵌套层数逐耳归纳。

完成所有删减后，在剩余各边上由 $A_i$ 换到 $A_{i+1}$。旧心在新面上或下方，故系数保持不减，新增记录就是所给的锥。归纳完成。

末态边追溯至初态的扇面都是 $\pi_{cd}$，由 [503 式 (1)](503_supporting_chords_seen_from_the_first_fan_center.md#main) 支撑全部末态底点。末态自己的支撑由假设保证。应用 [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#main) 得 (1)。$\square$

本证明的张角条件只为使每一条后来出现的弦在更早时刻也能用正分母比较，并使初态服从 503。因此除初态外，可改成对每条实际使用的底边和耳片边逐一验证它在所有此前扇心处的严格左侧条件。单纯知道扇心在当时相邻两点的左侧，不自动包含这一要求。

<a id="english"></a>

## English proof

Use the decreasing active subsequences, ear insertions and cones to old apices in [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#english). Full-dimensional interiors are still disjoint. Now only the first and last base vertices have to persist. At each $A_i$ the current subsequence $S_i$ is seen in strict counterclockwise order in an angle less than $\pi$. The initial and final fan planes each support their own active base points. The new ears have positive projected orientation. The old apex lies on or **below** the planes of the new faces. No later concavity across ear edges is needed.

Keep just the last chain $S_r$ throughout, with the original $A_0,\ldots,A_r$. The nondegenerate tetrahedra are unchanged. Consequently for $b'=|S_r|-1$ one can fill the union with $O(\min\{b'r,b'+r^3\})$ interior-disjoint tetrahedra.

Write $O=A_0$. On each directed chord $B_cB_d$ choose an affine height $p$ through the two points and an affine function $\ell$ zero there and positive on the left. Use coefficients
$$
                    \lambda_j^{cd}
                     =(z(A_j)-p(\bar A_j))/\ell(\bar A_j).
$$
At stage $i$ maintain that every current edge has a nondecreasing coefficient history from time zero to $i$, and that all nondegenerate tetrahedra so far are exactly those of the complete histories of the current edges. All earlier projections are on the left of a current chord by inclusion of its endpoints and the angular assumption. The invariant holds initially.

Keep $A_i$ while removing intermediate indices bottom-up in the new ear trees. Let $C=B_c,E=B_e,D=B_d$ be consecutive at a removal and $g$ the plane of $CED$. By [503](503_supporting_chords_seen_from_the_first_fan_center.md#english), $O\ge g$. Thus $g\le\pi_{ce}$ on the left of $\bar C\bar E$, as the planes agree on the edge and $\bar O$ is on its left. Likewise for $ed$. Hence
$$
             g(\bar A_i)\le\pi_{ce}(\bar A_i)\le z(A_i)
                              \le g(\bar A_i).
$$
The middle comparison uses coefficient monotonicity and the last uses the cone orientation. The same holds for $ed$. Equality at a point strictly on the left gives $\pi_{ce}=\pi_{ed}=g$. Both histories are constant since their first and last coefficients agree. Every old apex lies in $g$. Both old histories and the cone over this ear have zero volume. Replacing them by the full history of $CD$ also gives constant coefficients and zero volume.

After all removals move from $A_i$ to $A_{i+1}$ over the remaining edges. The old apex comparison preserves monotonicity and the added records are exactly the prescribed cones. This proves the invariant. At time zero the chords of the final chain support its retained vertices by 503. At the final time support holds by assumption. Apply [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#english). $\square$

After time zero it suffices to check directly that each base and ear edge used later has all the required earlier apices strictly on its left. Knowing this only for edges consecutive at each particular time does not suffice for the argument.
