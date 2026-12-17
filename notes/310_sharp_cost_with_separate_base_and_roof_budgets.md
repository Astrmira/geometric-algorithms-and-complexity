# 310　分别限制底面边数、特殊角和普通横穿时的填充紧阶

2026-12-17 · [English proof](#english) · [非对称上界](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) · [连续图册下界](216_superlinear_cover_below_a_concave_roof.md#result) · [真实输入](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)

<a id="main"></a>

## 1　三项预算

取 [191 §1](191_gluing_caps_after_shortening_vertical_walls.md#result) 的图册。底格为三角形，底面按各角的上界值仿射插值，未配对边上的上界仿射。只看正厚度部分的闭包。记 $R,H,X$ 如 308，其中 $R$ 数底格边的出现次数加一，$H$ 是 $R$ 加上特殊角数，$X$ 是普通红蓝横穿数。

给 $h\ge b$，$x\ge0$，$b$ 足够大。对满足
$$
                 R\le b,\qquad H\le h,\qquad X\le x
$$
的图册，令 $F(b,h,x)$ 为最少四面体分割数的上确界，$G(b,h,x)$ 为最少四面体覆盖数的上确界。覆盖允许任意交叠，每只闭四面体须含在待填区域内。两个问题都允许任意附加点。

**定理 1。**
$$
 \boxed{\quad F(b,h,x),\ G(b,h,x)
      =\Theta\!\left(h+b\log(2+\min\{b,x/b\})\right).\quad}        \tag{1}
$$
此处各自取同阶，不主张两个最优数相等。即使允许在每一片三角形的未配对边上有高度折点，且仍用角点插值作下界，上界也成立。

**上界。** 用 308 处理一次上界，剩余每格是凸体，底面仿射。取锥后费用为 $O(H+R\log(2+X/R))$。每条蓝色直链只在特殊点终止，每条红边与它至多有一次普通横穿。按端点的角计，蓝直链数 $O(H)$，故 $X=O(RH)$。由 $z\log(2+x/z)$ 对 $z$ 的单调性，得到
$$
             O\big(h+b\log(2+\min\{h,x/b\})\big).
$$
当 $x/b>b$ 时，用 $b\log((2+h)/(2+b))\le h$ 即可改成 (1)。当然 $G\le F$。

**只用一只底格的下界。** 取外接圆半径为一、圆心为原点的正三角形，三个角高度为零。另在三角形内部任选 $q$ 个不同点，取高度 $1-\|p\|^2$。取这些提升点和三角形顶点凸包的上边界作上界，底面为零。上界在外边恒为零。严格凹二次函数在各点的切平面只接触相应的一个点，所以这 $q$ 个点全是立体的暴露顶点。平面图计数给 $H=O(1+q)$，$R=4$，$X=0$。任何内含于此凸体的四面体若覆盖一个暴露顶点，就必须以它为顶点。取 $q=\lfloor c h\rfloor$，$c>0$ 足够小，至少需 $q/4=\Omega(h)$ 只，允许交叠也一样。

**可重复的下界。** 令 $v=\min\{b,x/b\}$。$v$ 有界时已有第一项。其余情况，[216 的位反转构造](216_superlinear_cover_below_a_concave_roof.md#result)在每个二的幂 $s\ge2$ 上给出
$$
              R\le H\le C_1 s,\qquad X\le C_2s^2,\qquad
                          G_{\rm instance}\ge c_1 s\log s .
$$
其中 $H$ 界来自底面的 $O(s)$ 个三角形和屋面的 $O(s)$ 条直折线，折线横穿一般底面边的点都是普通点。折线过剖分顶点、沿边重合或在外界终止时按底面角或折线端点付费。取不超过 $c_2 v$ 的最大二的幂 $s$，其中 $c_2$ 足够小。分开平移放置 $\lfloor b/(C_1 s)\rfloor$ 份，总 $H$ 至多 $b\le h$，总 $X\le C_2 b s/C_1\le x$。每只四面体连通，不能同时进入两份。于是总共需要 $\Omega(b\log v)$ 只。对两项下界取大即可。$\square$

<a id="inverse"></a>

## 2　若三维精确端失败，横穿究竟要有多少

对真实三角形，取 $n\ge1$，记 $D$ 为最少精确分割数，$a=m/n^2$，$q=D/(n^2+m)$。用 [309 式 (2)](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)。有绝对常数 $c>0,q_0$，当 $q\ge q_0$ 时，沿**任一**一般方向、任一原边顺序，
$$
             X/n^2\ge\exp(cq(1+a)),\qquad
             q(1+a)=O(1+\log(2+\alpha(n+2))).                \tag{2}
$$
第一式由把 309 的上界中的线性项吸收到 $D/2$ 后移项得到。第二式再用 $X=O(n^2(1+\alpha(n+2)))$。特别地，一列精确端反例若 $q\to\infty$，必有 $a=o(1+\log(2+\alpha(n+2)))$。这个限制不要求 $m=0$。

(1) 给出的图册下界允许多份互不相干的位反转地形。它没有证明这些图册能共用足够少的真实三角形，更没有证明真实问题中四面体必须留在指定图册内。故 (2) 是必要条件。

<a id="english"></a>

## 3　Separate budgets for the base, special corners and crossings

Take the atlas of [191](191_gluing_caps_after_shortening_vertical_walls.md#result) with triangular base cells, affine interpolation of the corner heights below, and an upper function affine along unpaired sides. Take the closure of the positive-thickness part. Use $R,H,X$ as in [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main). For $h\ge b$ with $b$ sufficiently large, and $x\ge0$, impose $R\le b$, $H\le h$ and $X\le x$. Let $F$ and $G$ be the suprema of the minimum numbers of tetrahedra for a subdivision and for a cover, respectively. Both allow arbitrary Steiner points. A cover allows overlap, with each tetrahedron contained in the solid.

**Theorem 1.** Each supremum has order
$$
                  \Theta\big(h+b\log(2+\min\{b,x/b\})\big).
$$
The upper bound still holds if the upper function may bend along unpaired edges.

Apply 308 once. The remaining convex bodies have affine bottoms and can be coned at linear cost in their final complexity. This gives $O(H+R\log(2+X/R))$. Each straight blue chain ends at special points and crosses a given red edge ordinarily at most once. There are $O(H)$ chains by endpoint incidence, so $X=O(RH)$. Monotonicity of $z\log(2+x/z)$ gives $O(h+b\log(2+\min\{h,x/b\}))$. Use $b\log((2+h)/(2+b))\le h$ when $x/b>b$. Also $G\le F$.

For the first lower bound take an equilateral base triangle centered at zero with circumradius one and corner heights zero. Add $q$ distinct interior points $p$ at heights $1-\|p\|^2$. Take the upper hull of all lifted points including the corners. Its boundary values are zero, $R=4$, $H=O(1+q)$ by planarity and $X=0$. The tangent plane to the strictly concave quadratic at each added point exposes that point alone. Any contained tetrahedron covering such a point must have it as a vertex. Taking $q=\lfloor ch\rfloor$ for small absolute $c$ forces $\Omega(h)$ tetrahedra even with overlaps.

Set $v=\min\{b,x/b\}$. If it is bounded the first lower bound suffices. For large $v$ use [216](216_superlinear_cover_below_a_concave_roof.md#result). Its bit-reversal example for a power of two $s$ has $R\le H\le C_1s$, $X\le C_2s^2$ and needs $\Omega(s\log s)$ tetrahedra in any cover. The $O(s)$ base triangles and $O(s)$ straight creases pay for all special corners. Creases meeting a base vertex, coinciding with an edge or ending at the boundary are charged to corner degrees or crease endpoints. Take the largest power of two $s\le c'v$ with $c'$ small. Place $\lfloor b/(C_1s)\rfloor$ positively separated translates. Their total $H$ is at most $b\le h$ and their total $X$ at most $C_2bs/C_1\le x$. Each tetrahedron is connected and belongs to just one copy. This forces $\Omega(b\log v)$ tetrahedra. Taking the larger lower bound proves the theorem. $\square$

**Necessary condition for exact spatial subdivisions.** For a real input of $n$ triangles with $m$ intersecting triples let $D$ be the minimum size of an exact subdivision, $a=m/n^2$ and $q=D/(n^2+m)$. By [309, (2)](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact), whenever $q$ exceeds a sufficiently large absolute constant, every generic choice of direction and every edge order satisfy
$$
       X/n^2\ge\exp(cq(1+a)),\qquad
       q(1+a)=O(1+\log(2+\alpha(n+2))).
$$
Indeed the linear terms are then absorbed by $D/2$. Rearrange and use $X=O(n^2(1+\alpha(n+2)))$. In particular if $q$ diverges then $a=o(1+\log(2+\alpha(n+2)))$. The abstract lower bound allows unrelated copies. It does not force the required reuse of actual triangle labels or constrain a spatial tetrahedron to any prescribed atlas.
