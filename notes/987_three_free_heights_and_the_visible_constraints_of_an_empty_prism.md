# 987　固定一个三角形上盖，同时检验三个自由底高

2026-12-23 · [可变中间面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [固定点证书](209_constant_support_for_actual_layer_tetrahedra.md#point) · [English proof](#english)

<a id="main"></a>

## 1　一张表可以管无限多的高度选择

取三维一般位置的有限闭三角形。选一个非退化平面投影三角形 $D=[v_1,v_2,v_3]$ 和其上的仿射上盖 $h$。下限 $\ell<\min h$，可取在整个框以下。写 $\lambda(x)$ 为在 $D$ 上的三个重心坐标，$b_z(x)=\lambda(x)\cdot z$。记
$$
  P(z)=\{(x,u):x\in D,\quad b_z(x)\le u\le h(x)\},
       \qquad \ell\le z_j\le h(v_j).
$$
任给真面集 $R$。$K_R$ 收集所有使 $P(z)^\circ$ 避开 $R$ 的高度向量 $z$。$\mathcal I(z)$ 记**开体**遇到的全部输入标签。$V(K_R)$ 记极点集。

**定理 1。** $K_R$ 是非空有界凸多面体。若 $z\in K_R$，则有至多四个点 $z^s\in V(K_R)$ 使
$$
      P(z)\subseteq\bigcup_s P(z^s),\qquad
      \mathcal I(z)\subseteq\bigcup_s\mathcal I(z^s).               \tag{1}
$$
每个极点只须保留至多三张 $R$ 面就能在任意中间子样本中仍为极点。允许下界根据整份输入、样本或其他连续方程联合选择。

**证明。** 输入 $T_i$ 的投影和仿射高度记为 $D_i,H_i$。取
$$
        C_i=\overline{D^\circ\cap D_i^\circ\cap\{H_i<h\}} .
$$
空集不列。非空时为常复杂度闭凸多边形。在盒约束外，只须对 $i\in R$ 加入
$$
           \lambda(x)\cdot z\ \ge H_i(x)
                          \qquad (x\in V(C_i)).                       \tag{2}
$$
若开体与 $T_i$ 相遇，实际相对内点也在开体中，故有严格违反。反过来，在顶点的严格违反可以从定义 $C_i$ 的开集逼近，开冲突确实发生。特别地，整片与 $h$ 共面不会带来下约束。盒的上角永远可行。

写 $z$ 为至多四个极点的凸组合。给定任一 $x$，至少一份 $b_{z^s}(x)\le b_z(x)$。同一份覆盖该处整根列，严格在 $b_z$ 上方时仍然严格。由此得 (1)。在任一极点，紧不等式的法向量必须张成三维空间，否则沿共同核的一小段两个方向都可行。任选三个独立紧约束，只保住所用输入，盒界固定。点仍可行且这三项仍紧，故仍为极点。证明不要求一般位的高度解。$\square$

<a id="visible"></a>

## 2　极点数只由三个侧向和原顶点付费

对 $x\in D$，称下方的 $q=(x,H_i(x))\in T_i$ 可见，如果 $H_i(x)<h(x)$，而两高度间的开段不遇任何 $R$ 中三角形的**相对内部**。本节只数 $i\in R$ 的下列记录，合计为 $b_R(h)$。

* 投影落在 $D$ 内的可见原顶点，允许落在周界上。
* 可见的原边点，其投影为该边与 $D$ 一条侧边的孤立相交点。

如有投影重段，只看端点。它们已是原顶点或盖角。允许按三个侧向分别记重。

**定理 2。** 有绝对常数满足
$$
                    |V(K_R)|\le C(1+b_R(h)).                         \tag{3}
$$
若能看到的原边很多，但都横穿开底域且不在三个侧向或顶点作证，也不用计入 (3)。

**证明。** 若可行集只有盒上角，结论直接成立。否则某个可行 $b_z$ 在 $D^\circ$ 上处处严格低于 $h$。凡 $C_i$ 的顶点由 $H_i=h$ 截出，约束为 $b_z(x)\ge h(x)$，等价于对 $\lambda_j(x)>0$ 的每个角都固定 $z_j=h(v_j)$。这些约束合计只需三个方向。重合情形也按此处理。其余顶点来自两个投影三角形的相交。对于同一盖角，低于盖的约束只留最高的一条即可。

余下顶点是实际原顶点或横穿投影侧边的原边点。若对应的不等式在 $K_R$ 上取过等号，则 $q$ 可见。否则开竖段中更高的一张实际相对内片在 $x$ 附近仍严格夹在两层之间，向 $D^\circ$ 略移即违反可行性。仅在原边处出现的遮挡不用于这个推理。于是除常数项外，至多 $b_R(h)$ 个约束可以取等。由三维凸多面体的欧拉公式，面数的常数倍控制顶点数。若有固定坐标，先限制到仿射包，平面多边形、线段和点也成立。$\square$

<a id="tetra"></a>

## 3　一个四面体用几个上盖

取一只在上层内的实心四面体 $\sigma$。按竖直方向看其给出下端的非竖直面 $F$。这些面投影为三角形，开部互不交，合起来覆盖投影。若每一片上都有已知仿射上盖 $h_F$，使 $\sigma$ 的上端不高于 $h_F$，且从 $F$ 升到 $h_F$ 的开柱体仍避开 $R$，便能用 (1) 估计开冲突。至多四个盖，每盖至多四份极点表。若输入只在投影接缝上被看见，对开四面体中的相对内片稍移，因输入面非竖直可避开这些接缝。

有时一个仿射盖不足以控制四面体的上端。也有下述更宽的用法。把四面体的投影按上下两端的仿射区相交后再三角化，各小三角形 $D'$ 用**原上端本身**作盖，则任何避开 $R$ 的 $\sigma$ 都满足要求。若上端本身依赖未知的联合选高，要另证这些上盖可在小样本列举。只允许下端的三个数自由，不能直接将六个高度都当作三个参数。

在真上界 $U$ 局部凹的整块凸三角形上，若已选下端 $b$ 仿射且满足 $a\le b\le U$，则总可用三个真高 $U(v_j)$ 的弦作盖来保护 $b$ 本身，所扫开部仍在同一上层。**这一句没有说该盖高于任意另一张凹曲面。** 应用于两张中间图的体积时，须使用共同细分，或按上端三角形利用下界沿弦的方向逐片检查。

<a id="english"></a>

## English proof

Fix a nonvertical triangular lid of affine height $h$ over $D$. Vary the three bottom heights in a box from a fixed lower bound to the three lid heights. The admissible vectors for which the open prism misses the real sample $R$ form a nonempty convex polytope. For a real triangle of height $H_i$ and projection $D_i$, take the closure of the open common projection where $H_i<h$. On this polygon the bottom must dominate $H_i$. Testing the vertices gives exactly the linear constraints (2). Strict violation there persists at nearby open points. A coplanar triangle imposes no constraint. The upper corner is feasible.

Express any feasible vector as a convex combination of at most four vertices. At each projected point one of the four bottom heights is at most the chosen height. This covers the entire fiber and preserves strict bottom inequalities for interior contacts. Each vertex has three independent tight constraints, including any fixed box constraints, so retaining at most three sample labels preserves it under every intermediate deletion. This argument includes lower-dimensional feasible sets.

Constraints at the height cut $H_i=h$ merely fix those lid coordinates with positive barycentric weights. At a projection corner keep only the strongest remaining inequality. All other potentially tight constraints arise from an original vertex or an edge crossing a lid side in projection. If a real relative interior point were strictly between the tight contact and the lid, it would give an interior conflict after a small move into the base. Thus each such inequality uses a visible record as in Section 2. Euler's formula, or its lower-dimensional counterpart, gives (3).

For a tetrahedron it suffices to provide a lid above each lower facet and check that the enlarged prism is sample-empty. One may always overlay the two projected facet maps and use the actual top on a constant triangulation of this overlay. The resulting lids still need to be enumerable for any sampling application. A chord of the true heights above a single affine lower triangle need not cover a different concave upper surface.
