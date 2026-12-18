# 504　末态扇形与全部被跳过的三角形有共同上支撑

2026-12-18 · [English proof](#english) · [最早扇心](503_supporting_chords_seen_from_the_first_fan_center.md#main) · [下降填充](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main)

<a id="main"></a>

## 1　嵌套的底边替换

用 503 的 $O,B_0,\ldots,B_b,\pi_{ij},S$ 和初始支撑。对每个相邻保留下标 $c<d$，取末态扇心 $A$ 与 $B_c,B_d$ 的扇面 $f_{cd}$。要求 $\bar A$ 严格在 $\bar B_c\bar B_d$ 的左侧。所有这些扇面都支撑所有保留底点。另要求 $A$ 满足 [503 式 (2)](503_supporting_chords_seen_from_the_first_fan_center.md#main)。

若 $d>c+1$，在 $c,d$ 之间放回一个中间下标 $e$，插入三角形 $B_c B_e B_d$，然后对子区间 $[c,e]$ 和 $[e,d]$ 递归，直到没有缺失下标。称这些插入三角形为耳片。每只耳片的水平投影按所列次序严格正向。每条父子共边两侧高度局部凹，即父面的平面在子片第三点处不低于该点。每个保留间隙的第一张父面为其末态扇面。

**定理 1。** 在这些条件下，末态的每一扇面及每一耳片平面都支撑全部 $B_l$ 及 $A$。结论同时包含同一间隙和不同间隙之间的支撑，无需假设所有投影合成凸域。无需假定空间顶点无四点共面。

<a id="inside"></a>

## 2　同一间隙内部

为简记，取当前区间两端为 $C=B_c,D=B_d$，中间点为 $E=B_e$。令 $\ell_{cd}$ 为在有向直线 $\bar C\bar D$ 左侧为正、线上为零的仿射式。每个 $c<l<d$ 都有 $\ell_{cd}(\bar B_l)<0$。先对 $E$ 用正方向。每次在两点 $U,V$ 之间插入 $W$ 时，
$$
                  \bar W=\lambda\bar U+\mu\bar V-\nu\bar O,
              \qquad \lambda,\mu,\nu>0,\quad\lambda+\mu-\nu=1 .   \tag{1}
$$
这是因为从 $\bar O$ 看射线居中，且 $\bar W$ 与 $\bar O$ 在 $\bar U\bar V$ 两侧。用 $\ell_{cd}(\bar O)>0$ 递归即得。

在共边 $CD$ 处，父面 $f$ 和子面 $g$ 可写成
$$
             f=\pi_{cd}-a\ell_{cd},\qquad
             g=\pi_{cd}-b'\ell_{cd},\qquad a\ge b'\ge0 .           \tag{2}
$$
后一个不等式由 [503 §3](503_supporting_chords_seen_from_the_first_fan_center.md#ear) 给出，前一个由局部凹性在 $E$ 处比较。故在整个子树的底点上 $f\ge g$。自下向上，任一扇面或耳片都支撑自己的全部后代底点。

<a id="across"></a>

## 3　在原扇面之间传递

取末态间隙 $[c,d]$ 的扇面 $f$，另一末态扇面 $f'$，以及 $W=B_l,\ c<l<d$。由 503，$A\le\pi_{cd},\pi_{cl},\pi_{ld}$。两扇面各自都有 $O\ge f,f'$，因为 $A$ 与 $O$ 在各自保留边同侧，且 $A$ 在相应的初始弦平面上或下方。

若 $A<\pi_{cd}$，则 $O>f$，且可唯一写出空间仿射组合
$$
                     W=\lambda C+\mu D+\nu A+\omega O .          \tag{3}
$$
系数和为一。将 $X\mapsto z(X)-\pi_{cd}(\bar X)$ 作用于 (3)，由 $W\ge\pi_{cd}$ 得 $\nu\le0$。由 $W\le f$ 得 $\omega\le0$。以下直接验证另外两个系数的符号，包括底点共面时。

平移 $O=0$，在水平面写 $\bar W=\lambda_0\bar C+\mu_0\bar D$，其中两系数均正，$\bar A=u\bar C+v\bar D$。置
$$
        q=\pi_{cd}(\bar A)-z(A)>0,\qquad
        t=z(W)-\pi_{cd}(\bar W)\ge0 .
$$
则 $\nu=-t/q$，而
$$
     \lambda=\lambda_0+ut/q,\qquad
     \mu=\mu_0+vt/q .
$$
由 $\pi_{ld}-\pi_{cd}$ 在 $\bar D$ 为零、在 $\bar W$ 取 $t$，有 $\pi_{ld}(\bar A)-z(A)=q+ut/\lambda_0\ge0$。同理 $q+vt/\mu_0\ge0$。故两系数都非负。因 $A$ 在 $f'$ 上，$C,D\le f'$ 且 $O\ge f'$，代回 (3) 得 $W\le f'$。

若 $A=\pi_{cd}$，则 $f=\pi_{cd}$，由 §2 及 503 得 $W=\pi_{cd}$。此时 (1) 对 $C,D,W$ 成立，且是空间中的仿射等式，因为四点均在 $\pi_{cd}$ 上。仍由 $C,D\le f',\ O\ge f'$ 得 $W\le f'$。至此全部末态扇面均支撑全部底点。

<a id="descend"></a>

## 4　从扇面传到每一只耳片

对 (2) 中的子面 $g$，若 $a>0$，则 $g$ 是父面 $f$ 与 $\pi_{cd}$ 的凸组合。若 $a=0$，三者相同。在 $[c,d]$ 外的一切底点及 $A$ 处，$\pi_{cd}$ 已是上支撑，由 503 即知。在 $[c,d]$ 内用 §2。故从根扇面向下归纳，全部耳片都有所求支撑。$\square$

<a id="english"></a>

## English proof

Use the initial fan, support, notation and subsequence of [503](503_supporting_chords_seen_from_the_first_fan_center.md#english). For each consecutive retained pair $c<d$ let $f_{cd}$ pass through $C=B_c,D=B_d$ and the final apex $A$, projected strictly to the left of $\bar C\bar D$. Each of these planes supports all retained base vertices from above. Suppose $A$ is below or on the initial two end planes and all $\pi_{cd}$ for consecutive retained pairs.

In each gap $[c,d]$ insert an intermediate $E=B_e$ by the triangle $CED$ and recurse on the two resulting gaps until every missing index is restored. Call the inserted triangles ears. Each projects with strictly positive orientation in the given order. Across each parent-child edge assume local concavity, so the parent plane lies on or above the new vertex. The initial parent in each gap is its final fan face.

**Claim.** All final fan planes and ear planes support every base vertex and $A$. The union of the projected patches need not be convex. Spatial coplanarity is allowed.

Let $\ell_{cd}$ vanish on $\bar C\bar D$ and be positive on its left. Each intermediate base point has $\ell_{cd}<0$. This holds for $E$ by orientation. Whenever a point $W$ is inserted between $U,V$ its projection has an affine expression $\lambda\bar U+\mu\bar V-\nu\bar O$ with $\lambda,\mu,\nu>0$, by angular order at $\bar O$ and the opposite sides of $\bar U\bar V$. Since $\ell_{cd}(\bar O)>0$, induction proves the assertion. Write parent and child planes at $CD$ as
$$
                  f=\pi_{cd}-a\ell_{cd},\qquad
                  g=\pi_{cd}-b'\ell_{cd},\qquad a\ge b'\ge0 .
$$
The second inequality follows from the ear observation in 503 and the first from local concavity at $E$. On all base vertices in this subtree $f\ge g$. Bottom-up induction shows that each plane supports all its own descendant base vertices.

Let $f$ be the final fan plane of a retained gap $[c,d]$, $f'$ another final fan plane, and $W=B_l$ inside that gap. By 503, $A\le\pi_{cd},\pi_{cl},\pi_{ld}$. We have $O\ge f,f'$ since $A$ and $O$ are on the same side of each retained edge. If $A<\pi_{cd}$ then $O>f$ and there is a unique affine expression
$$
                         W=\lambda C+\mu D+\nu A+\omega O .
$$
Here $\omega\le0$ because $W\le f$. Translate $O=0$, write $\bar W=\lambda_0\bar C+\mu_0\bar D$ with positive coefficients and $\bar A=u\bar C+v\bar D$. Put $q=\pi_{cd}(\bar A)-z(A)>0$ and $t=z(W)-\pi_{cd}(\bar W)\ge0$. Then $\nu=-t/q$, $\lambda=\lambda_0+ut/q$ and $\mu=\mu_0+vt/q$. Since $\pi_{ld}-\pi_{cd}$ vanishes at $\bar D$ and equals $t$ at $\bar W$, we get $q+ut/\lambda_0=\pi_{ld}(\bar A)-z(A)\ge0$. Likewise $q+vt/\mu_0\ge0$. Thus $\lambda,\mu\ge0$. Since $A$ lies on $f'$, $C,D\le f'$ and $O\ge f'$, this proves $W\le f'$.

If $A=\pi_{cd}$ then $f=\pi_{cd}$ and the descendant bound and 503 imply $W=\pi_{cd}$. The projected expression for $W$ with positive coefficients on $C,D$ and negative coefficient on $O$ is now valid in space as well. It again gives $W\le f'$. This proves global support by all final fan planes.

Finally in the displayed comparison of parent and child, $g$ is a convex combination of $f$ and $\pi_{cd}$ if $a>0$, and all three coincide otherwise. The plane $\pi_{cd}$ supports $A$ and every base vertex outside this gap by 503. Inside use the descendant bound. Induction down the tree now proves global support by every ear. $\square$
