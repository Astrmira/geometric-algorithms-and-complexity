# 1180　按法向量分组，把三维划分拉回到同一只高维多胞体

2026-12-24 UTC · [三维分层](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#main) · [二维版本](1177_product_examples_for_the_overlay_bound_and_an_internal_plane_with_many_open_visits.md#product) · [无关组数的交块估计](1179_a_dimension_only_tuple_bound_for_arbitrary_collections_with_low_line_stabbing.md#overlay) · [English proof](#english)

<a id="main"></a>

## 1　同时控制规模和各维穿越

设 $C$ 是 $\mathbb R^d$ 中满维有界凸多胞体，保留 $g$ 张指定面。其余 $h$ 张面的法向量分成 $T$ 组，每组张成的子空间维数至多三。只列非空组。令 $D$ 是全部这 $h$ 个向量合在一起的秩。取
$$
    A=2+T+g,\qquad H=2+h,\qquad \lambda=\log(2+h).
$$
允许 $T=h=D=0$。

**定理 1。** 存在一份开部不交的闭满维单形划分，对每个 $1\le k\le d$ 和每个 $k$ 维仿射平面 $L$，有
$$
    \boxed{\#\{\Delta:L\cap\Delta^\circ\ne\varnothing\}
         \le C_d A^{C_d}(1+\lambda)^d
                   H^{\min(T,\lfloor\min(k,D)/2\rfloor)}.}        \tag{1}
$$
用 $k=d$ 就是总规模。所有 $L$ 共用这份划分。这里无须限制截面与新面接触，也无须假定 $C$ 简单。

<a id="projection"></a>

## 2　各组只需要一份低维凸体

对第 $i$ 组取满行秩线性映射 $\pi_i:\mathbb R^d\to\mathbb R^{a_i}$，使行空间为这一组法向量的张成空间。每道半空间都成为 $\pi_i x$ 的一个线性不等式。用这组 $h_i$ 道不等式及一只开部包含 $\pi_i(C)$ 的大单形，取得满维有界多胞体 $B_i$。满维性由 $\pi_i(C^\circ)$ 是非空开集给出。指定的 $g$ 道旧不等式和全部 $\pi_i x\in B_i$ 恰好定义 $C$。

由三维 Euler 公式或低维直接计数，$B_i$ 有 $O(1+h_i)$ 个顶点。对它用 1150 的三维划分，二维用 1177 的内部分层，一维用整个区间。所用单形数为 $O(1+h_i)$，每条直线进入 $O(1+\lambda)$ 只开单形。投影为一点时至多一次。故将这些单形拉回原空间，同组的开部仍不交，对每一条直线都保留上述界。

<a id="count"></a>

## 3　按投影秩数交块

每组取一只拉回体，和 $g$ 道旧不等式相交，保留满维交块。它们的开部两两不交。所有避开拉回边界的 $C^\circ$ 中的点均被覆盖，稠密性给出闭覆盖。每块至多有 $4T+g$ 道不等式，按旗标细分只乘 $C_d A^{C_d}$，并且每只开单形都在原块的开部中。

固定 $L$，只计那些开部遇到 $L$ 的块。把所有 $\pi_i$ 叠成一个线性映射 $\pi$，取 $\pi(L)$ 为环境，维数 $e\le\min(k,D)$。对每组只保留在该环境有严格内点的单形约束，并用同一只大单形截断使有界，其开部包含 $\pi(L\cap C)$。在同组中有严格点的约束块开部仍不相交，因为一个具有严格点的有限线性不等式组在其可行域的每一内点都严格成立。任一直线经每个坐标投影得到一点或一条直线。由此各组合计
$$
        N=O(h+T),\qquad L_{\rm sum}=O(T(1+\lambda))
$$
分别控制体数和直线进入的开体数。每只体至多有 $4+d+1$ 道不等式。先丢掉旧不等式只会增加有公共开点的选择数。

若 $e=0$，只有一种选择。否则按 1179 式 (2)，选择数至多
$$
          C_d(2+h)^{\lfloor e/2\rfloor}
                   (1+T(1+\lambda))^{\lceil e/2\rceil}.
$$
另一个界是各组单形数之积。只在 $T<\lfloor e/2\rfloor$ 时用这个界，此时 $T$ 有只依赖 $d$ 的上界，故可写成 $C_d H^T$。计入旗标代价即得 (1)。没有分组约束时直接对 $C$ 用旗标。$\square$

<a id="scope"></a>

## 4　两个适用范围

五维时，任意多组的总数指数均至多二，组数只出现在前面的多项式中。在更高维，只要 $D\le5$ 或 $T\le2$，同样有这个指数。直线只付对数和组数、旧面数的代价。用许多单元素组处理任意方向时，前面的多项式会变大，不能由此直接推出任意方向下的界。

<a id="english"></a>

## English proof

Keep $g$ old inequalities. Group the remaining $h$ facet normals into $T$ groups of rank at most three, with combined rank $D$. Factor each group through a surjective linear projection onto its row space and bound the resulting low-dimensional polytope by a distant simplex. It has linearly many vertices. Use the nested deletion partitions of Notes 1150 and 1177 in dimensions three and two, and an interval in dimension one.

On a given flat pass to its image under the joint projection. A line maps in each component to a line or a point. Discard constraints with no strict point and truncate the pullbacks beyond the section being counted. They have bounded complexity, $O(h+T)$ total size and $O(T(1+\lambda))$ total line count. Dropping the old inequalities can only increase the number of strict tuples. Apply Note 1179 in the dimension of the joint image, or multiply the family sizes if there are fewer groups than the resulting exponent. A flag subdivision of each actual full-dimensional block costs a polynomial in $2+T+g$. This gives (1) simultaneously on all flats.
