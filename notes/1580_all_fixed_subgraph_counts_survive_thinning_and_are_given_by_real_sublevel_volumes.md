# 1580　取整超平面中每一张固定二分图的副本数，逐条删边后仍由实体积给出紧阶

2026-12-25 UTC · 手册第 2 问 · [近似实现的装填数](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#main) · [统一回复集](1578_a_single_recurrence_set_for_all_approximate_realizations_of_a_bipartite_graph.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意固定图的计数

令 $G_M$ 为 $s$ 维斜率的取整超平面关联图，$G\subseteq G_M$ 任意保留至少 $\delta M^{2s+1}$ 条边，$\delta>0$ 固定。给任意固定非空有限二分图 $F$，取 $D=(s+1)|V(F)|$ 个实参数。每个左顶点有 $(A_i,B_i)$，每个右顶点有 $(X_j,Y_j)$。定义
$$
   P_F=\sum_{ij\in E(F)}(Y_j-B_i-A_i\cdot X_j)^2,\qquad
   V_F(t)=\operatorname{vol}\{z\in[-1,1]^D:P_F(z)\le t^2\}.
$$

**定理。** 带标号保侧的单射副本数、允许顶点重合的同态数与未删边整图的同态数满足
$$
      \operatorname{inj}(F,G)\asymp
      \operatorname{hom}(F,G)\asymp
      \operatorname{hom}(F,G_M)\asymp M^D V_F(1/M).
$$
这里数普通子图，额外的边不影响副本。允许任意删边，常数只依赖 $F,s,\delta$。若 $P_F$ 的实对数典范阈值与重数为 $(\lambda,m)$，三种计数的紧阶都是
$$
                          M^{D-2\lambda}(\log M)^{m-1}.
$$

## 2　为什么奇异位置也计入

上界把每个格点加厚。下界先把坐标压进一个很小的固定盒，再单独平移各点的横坐标和各行的斜率，使同侧顶点互异。小盒使平移造成的残差仍小于网格精度。因而完整体积都能用[装填定理](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#main)转成单射副本，无须在积分前删除退化部分。证明中用到的实体积渐近是已有的奇点理论结论。

<a id="english"></a>
# Counting every fixed bipartite graph in thinned rounded hyperplanes

**Abstract.** In a rounded hyperplane graph, deleting arbitrary edges while retaining a fixed positive fraction preserves the order of every fixed subgraph count. Even the injective count in the thinned graph matches the homomorphism count in the original graph up to constants. We identify their order with a sublevel volume and hence with a power and a logarithmic multiplicity specified by a real log canonical threshold.

## 1. Statement

Let $G_M$ have rows $(a,b)\in[M]_0^s\times[M]_0$ and columns $(x,y)\in[M]_0^s\times[(s+1)M]_0$, with $s\ge1$. Adjacency means $y=b+\lfloor a\cdot x/M\rfloor$. Let $G$ be a spanning subgraph with at least $\delta M^{2s+1}$ edges, for fixed $\delta>0$.

Fix a finite bipartite graph $F\subseteq I\times J$ with at least one edge. Count labeled maps respecting the two sides and taking edges to edges. Write $\operatorname{hom}$ for their number and $\operatorname{inj}$ for the number that are injective. Extra edges are allowed. Define
$$
 \begin{aligned}
 D&=(s+1)(|I|+|J|),&
 d_{ij}&=Y_j-B_i-A_i\cdot X_j,\\
 P_F&=\sum_{ij\in F}d_{ij}^2,&
 V_F(t)&=\operatorname{vol}\{z\in[-1,1]^D:P_F(z)\le t^2\}.
 \end{aligned}
$$
Here $z$ lists all parameters $(A_i,B_i),(X_j,Y_j)$.

**Theorem 1.** Uniformly over such $G$,
$$
 \operatorname{inj}(F,G)\asymp \operatorname{hom}(F,G)
       \asymp \operatorname{hom}(F,G_M)\asymp M^D V_F(1/M).          \tag{1}
$$
Constants may depend on $s,F,\delta$. Only the lower bound for injective maps and the upper bound for all maps into $G_M$ need proof.

## 2. The upper bound

Divide all integer coordinates by $M$. Each edge has $|d_{ij}|\le1/M$. Thicken each labeled assignment by a cube of side $1/(2M)$ about it in all $D$ coordinates. These cubes have disjoint interiors, including for assignments that identify vertices. Throughout them the coordinates are bounded by a fixed constant and $P_F^{1/2}\le C/M$ by the uniform derivative bound there.

Use the change of variables
$$
         (A_i,B_i,X_j,Y_j)\longmapsto
                  (r A_i,r^2 B_i,r X_j,r^2 Y_j)                    \tag{2}
$$
for a sufficiently small fixed $r>0$. It multiplies each $d_{ij}$ by $r^2$, takes these cubes into the unit box, and has a fixed positive Jacobian. The transformed union contributes to $V_F(1/M)$. This proves the upper bound.

## 3. Injective copies

We first assume there are no isolated vertices. The proof of [Note 1579, Theorem 1](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#english) has the following version for ordinary subgraphs. Use coordinate bound one and edge tolerance $1/M$. Require a separation of at least $C_0/M$ between distinct vertices on the same side. Impose no condition on nonedges. For every $1/M$-separated collection of such lists, $G$ contains at least a constant times its size in labeled injective copies. Indeed, in Sections 2 and 3 of that proof keep the common correction on edges and the injectivity estimate. Omit (3) and the avoidance of false positives. The counting argument in Section 4 uses only the endpoint formulas and is unchanged.

It remains to obtain a sufficiently large separated collection. Start from the entire set in $V_F(1/M)$. Contract by (2) with $r$ fixed later. For each list, move only the first coordinate of each $A_i$ and each $X_j$ by a nonnegative amount at most $C_1/M$, where $C_1$ depends on $C_0$ and the number of vertices. This can force separation of the first coordinates on each side. In increasing order, using labels to break ties, add $2j C_0/M$ to the coordinate at position $j$.

Before these moves each horizontal coordinate is bounded by $r$ in absolute value. Consequently the new edge errors have magnitude at most
$$
                 {r^2+2r C_1\over M}+{C_1^2\over M^2}.
$$
Choose $r$ small depending on $C_1$ and then $M$ sufficiently large. The bound is at most $1/M$, and all coordinates remain in the unit box. The order of choices matters here. The separation constant $C_0$ was obtained for the fixed tolerance $1/M$ before choosing $r$.

For a volume argument choose a maximal $(2C_1+2)/M$-separated collection in the contracted set before making the moves. Balls of that radius cover the set, so the collection has size $\Omega(M^D V_F(1/M))$. After the moves it is still $1/M$-separated. Apply the ordinary subgraph version above. Isolated vertices, if any, each multiply the number of extensions by $\Theta_s(M^{s+1})$ even under injectivity, while their parameters are free in the volume. This proves (1). $\square$

## 4. The power and the logarithm

Use the convention in [Lin, Uhler, Sturmfels and Bühlmann, Section 3, (8) and Definition 3.2(iii)](https://arxiv.org/pdf/1209.0285#page=9) for the real log canonical threshold and its multiplicity. The analytic function here is $P_F$ itself, the domain is a compact full-dimensional box, the density is constant, and the zero set meets the interior at the origin. Since $F$ has an edge, $P_F$ is not identically zero. For the corresponding pair $(\lambda,m)$ the sublevel volume at level $z$ is asymptotic to a positive constant times $z^\lambda(\log(1/z))^{m-1}$ as $z\downarrow0$. In (1) the level is $M^{-2}$, giving
$$
                      \Theta\big(M^{D-2\lambda}(\log M)^{m-1}\big).
$$
The exponent is rational. Equation (1) requires no resolution of singularities. The analytic input identifies the form of the asymptotics. We obtain comparisons up to constants for graph counts and make no assertion about their leading coefficients.
