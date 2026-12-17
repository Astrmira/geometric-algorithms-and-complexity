# 398　按局部横距给连线与求交分配精度

2026-12-17 · [English proof](#english) · [两组先前方向](396_transverse_earlier_directions_from_nested_row_components.md#main) · [已知横坐标的插值](300_two_horizontal_scales_for_stable_interpolation.md#main)

<a id="main"></a>

## 1　允许两个坐标都带误差

假设各行内横坐标互异，点对斜率距 $s_i$ 至多 $10H_i$，其中 $H_i>0$。共用标号的两行满足
$$
                  |s_i-s_j|>F\max(H_i,H_j).                       \tag{1}
$$
记 $p_u=(x_u,y_u)$。对出现 $(i,u)$ 和长度 $w>0$，称估计点 $\hat p_u$ 在方向 $i$ 上有精度 $(M,w)$，若 $M\ge1$ 且
$$
         |\delta y-s_i\delta x|\le M H_i w,\qquad
                   |\delta x|\le M w/F,\qquad
                    (\delta x,\delta y)=\hat p_u-p_u .              \tag{2}
$$
估计可按使用它的出现分别选择。给行的一个子集 $S$ 以及整数 $1\le k<|S|$，令 $w_u$ 为 $u$ 到 $S$ 中第 $k$ 近的其他标号的横距。并列照计。

**引理 1（连线）。** 若 $u$ 两侧各有至少 $2k$ 个 $S$ 中的标号，存在两组候选 $V,W$，大小分别至少为 $k/2,k$。对任意 $v\in V,z\in W$，用分别有精度 $(M,w_v)$ 和 $(M,w_z)$ 的估计点连线，所得函数 $g$ 满足
$$
        |g'-s_i|\le 100 M H_i,\qquad
                     |g(x_u)-y_u|\le 300 M H_i w_u ,               \tag{3}
$$
其中 $F\ge 100 M$。可要求 $v,z$ 在 $u$ 的不同侧。

**证明。** 取最近 $k$ 项中人多的一侧为 $V$，仅保留该侧这些近项。另一侧取所有距离至少为 $w_u$ 的项作 $W$。记 $d=|x_z-x_u|\ge w_u$，则
$$
     |x_v-x_u|\le w_u,\qquad w_v\le2w_u,\qquad w_z\le 2d .
$$
后两式用 $u$ 和最近 $k$ 项，去掉被估计的标号本身即可。两估计点的横距至少为 $d-4Md/F\ge d/2$。在纵坐标减去 $s_i x$ 后，它们的高度差至多 $20H_i d+4M H_i d$。这给出 (3) 第一式。从较近的估计点推到 $x_u$，横距至多 $w_u+2Mw_u/F$，相对于真实 $u$ 的减斜率高度误差至多 $(10+2M)H_i w_u$。故第二式也成立。$\square$

<a id="meet"></a>

## 2　两个方向可以有不同的横距

**引理 2（求交）。** 三行 $i,j,k$ 共用标号 $u$。取 $P\ge1$，假设
$$
           \max(|s_i-s_j|,|s_i-s_k|)\le P|s_j-s_k|.                 \tag{4}
$$
给 $j,k$ 两条估计线 $g_j,g_k$，对 $l=j,k$ 满足
$$
     |g_l'-s_l|\le100 M H_l,\qquad |g_l(x_u)-y_u|\le 300 M Z,
$$
其中 $Z>0$，$F\ge 1000M$。则两线有唯一交点，且相对于 $p_u$ 的误差满足
$$
          |\delta y-s_i\delta x|\le 10^4 P M Z,\qquad
              |\delta x|\le 10^4 P M Z/(F H_i).                    \tag{5}
$$

**证明。** 令 $D=|s_j-s_k|$。由 (1)，估计斜率之差的绝对值至少为 $D/2$。故 $|\delta x|\le1200 M Z/D$，而 $P D\ge |s_i-s_j|\ge F H_i$。另有 $|g_j'-s_i|\le(P+1)D$。从 $g_j(x_u)$ 算交点的减斜率高度，代入前式即得 (5)。$\square$

**推论 3。** 对每个出现各给长度 $w_{iu}$。在同一个标号 $u$ 上，按 $H_i w_{iu}$ 非递减排列，任意打破并列。若在 $i$ 的先前行中找到满足 (4) 的 $j,k$，分别能用引理 1 在本行的 $u$ 处作 (3) 中的线，取 $Z=H_iw_{iu}$ 即得方向 $i$ 上精度 $(10^4 PM,w_{iu})$ 的点。只要轮数固定、$P$ 为多项式而 $F$ 超过任何固定多项式，误差因子仍为多项式。

<a id="compare"></a>

## 3　从块内横距换到整行横距

把长度 $m$ 的行分成任意若干个非空子集 $S$。给整行定近邻数 $K$，给各子集分别定近邻数 $k_S$，均在对应长度的 $1$ 与长度减一之间。不足两项的子集可直接忽略。令 $W_u$ 为整行的第 $K$ 近横距，$w_u$ 为所在子集的第 $k_S$ 近横距。

**引理 4。** 在每个 $S$ 中，$w_u>W_u$ 的项至多有 $2m k_S/K$ 个。

**证明。** 对这些项取闭区间 $[x_u-W_u,x_u+W_u]$。每个区间含整行至少 $K$ 项，含 $S$ 至多 $k_S$ 项。取极小的子族仍覆盖这些项的中心。其覆盖重数至多二，因为若三个区间同过一点，其中最靠左和最靠右的两个已覆盖第三个，若为同一个则它本身包含其余两个。故至多保留 $2m/K$ 个区间，结论成立。$\square$

三个估计都允许实际横距相差任意倍。尤其是推论 3 的排序随标号改变，不能用全体行共用的高度次序直接替代。

<a id="english"></a>

## English proof

The secant slopes on row $i$ differ from $s_i$ by at most $10H_i$. Rows sharing a label satisfy (1). Accuracy $(M,w)$ for an occurrence means the two bounds in (2). It may depend on the row that will use the point. Within a subset of a row let $w_u$ be the horizontal distance to the $k$-th nearest other label.

**Joining.** Suppose $u$ has at least $2k$ labels on either side in the subset. Among the $k$ nearest take the more numerous side as $V$. On the opposite side take all labels at distance at least $w_u$ as $W$. Then $|V|\ge k/2$, $|W|\ge k$. For $v\in V,z\in W$ put $d=|x_z-x_u|$. We have $|x_v-x_u|\le w_u\le d$, $w_v\le2w_u$ and $w_z\le2d$ by using $u$ and its $k$ nearest neighbors. For estimates with accuracy $(M,w_v)$ and $(M,w_z)$, $F\ge100M$ guarantees a horizontal gap of at least $d/2$. After subtracting $s_i x$ the estimated heights differ by at most $20H_i d+4MH_i d$. This gives the slope bound in (3). The nearer estimated point is within horizontal distance $(1+2M/F)w_u$ of $u$ and differs in sheared height by at most $(10+2M)H_i w_u$. Evaluating the line there gives the second bound in (3).

**Intersecting.** At $u$ shared by $i,j,k$ assume (4). Lines estimating $j,k$ have slope errors at most $100M H_j,100M H_k$ and both miss $y_u$ at $x_u$ by at most $300M Z$. If $F\ge1000M$, their slope gap is at least half of $D=|s_j-s_k|$, giving $|\delta x|\le1200 M Z/D$. Since $P D\ge F H_i$ and $|g_j'-s_i|\le(P+1)D$, evaluating the first line at the intersection proves (5).

Assign lengths $w_{iu}$ to occurrences. At each label order by increasing $H_i w_{iu}$. Using two preceding rows satisfying (4), each with a join satisfying (3) at its own radius, gives accuracy $(10^4 PM,w_{iu})$ by taking $Z=H_i w_{iu}$. For fixed depth this costs a polynomial factor when $P$ is polynomial and $F$ exceeds every fixed power.

**Comparing radii.** On a row of length $m$ let $W_u$ be the global $K$-th neighbor distance and $w_u$ the $k_S$-th neighbor distance in a subset $S$. For $w_u>W_u$, the interval of radius $W_u$ centered at $x_u$ contains at least $K$ row labels and at most $k_S$ labels from $S$, counting the center. A minimal subcover of the exceptional centers has multiplicity at most two, since among three intervals through a point the two extreme ones cover the third. At most $2m/K$ intervals suffice and at most $2m k_S/K$ labels in $S$ are exceptional. $\square$
