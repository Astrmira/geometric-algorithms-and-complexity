# 1578　同一个有限旗集适用于一张图的所有近似实现

2026-12-25 UTC · 手册第 2 问 · [多重回复](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#main) · [精确关联图](1577_induced_real_incidence_graphs_after_arbitrary_edge_deletion_and_false_positives.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把关联等式放到形式变量上

给定有限二分图 $F\subseteq I\times J$。取两侧的自由整数基 $u_i,v_j$，另取中心坐标的自由整数基 $b_i,y_j$ 及每条非边的 $t_{ij}$。定义双线性配对
$$
       L(u_i,v_j)=
       \begin{cases}y_j-b_i &(i,j)\in F,\\
                     t_{ij}&(i,j)\notin F .
       \end{cases}
$$
在[旗群乘法](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#main)中把内积换成 $L$。对所有边使用旗 $(u_i,v_j,b_i)$。每个行端点和每个列端点都在群中严格相容。

**引理。** 给定任意固定的正密度，这个图样有一个只依赖图和密度的有限回复集。若给图样代入任意实参数 $(A_i,B_i),(X_j,Y_j)$，使各边的竖向误差至多 $\zeta$，则有限回复集中每面旗的竖向误差至多 $C\zeta$。对于预选的每一份图样副本，任一对端点的新误差都等于原误差乘以同一个正整数的平方再加 $O(\zeta)$。常数与实参数无关。

因此可以先固定回复集，再让图样依赖分辨率。即使一系列近似图样趋向奇异位置，只要误差足够小，仍可使用统一的进位数界。

<a id="english"></a>
# One recurrence set for all approximate realizations of a graph

**Abstract.** An integer bilinear map determined by a finite bipartite graph makes its edge equations exact in a two-step group. We apply polynomial recurrence there before substituting any real coordinates. Every approximate realization can then use the same finite set. All errors in the substitution have a uniform bound linear in the original edge tolerance.

## 1. A group defined by the graph

Let $F\subseteq I\times J$ be finite and have no isolated vertices. Let $U,V$ be free abelian groups with respective bases $u_i,v_j$. Let $Z$ have free basis $b_i,y_j$ and $t_{ij}$ for nonedges, with all symbols distinct. Define a bilinear map $L:U\times V\to Z$ by
$$
                 L(u_i,v_j)=
             \begin{cases} y_j-b_i & (i,j)\in F,\\
                             t_{ij} & (i,j)\notin F.
             \end{cases}
$$
In $\Gamma=U\times V\times Z$ take
$$
        (u,v,b)(u',v',b')=(u+u',v+v',b+b'-L(u,v')).
$$
The row endpoint of a flag is $(u,b)$ and the column endpoint is $(v,b+L(u,v))$. Thus the flag set
$$
                       \mathcal F=\{(u_i,v_j,b_i):(i,j)\in F\}
$$
has endpoints $(u_i,b_i),(v_j,y_j)$ on every edge.

**Lemma 1.** Given $0<\delta\le1$, there is a nonempty finite $W\subset\Gamma$ such that every subset of relative size at least $\delta$ contains a copy $(\Delta_n\mathcal F)g$ with $n\ge1$. Here $\Delta_n(u,v,b)=(nu,nv,n^2 b)$. One may fix a finite list of such copies in advance.

**Proof.** The proof of [Note 1576, Lemma 1](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#english) uses only bilinearity and finite integer bases. In particular the same boxes of side lengths of order $j,j,j^2$ give the translation estimate, and the word $(0,v,0)^n(u,0,0)^n(0,0,b)^{n^2}$ is unchanged. Apply the polynomial recurrence theorem there and choose one copy per successful subset. $\square$

## 2. Substitution with an error

Give real row data $(A_i,B_i)$ and column data $(X_j,Y_j)$ with $A_i,X_j\in\mathbb R^s$. Write $d_{ij}=Y_j-B_i-A_i\cdot X_j$ and suppose
$$
                          |d_{ij}|\le\zeta\qquad ((i,j)\in F).
$$
Use the additive evaluations
$$
 \begin{aligned}
  U\longrightarrow\mathbb R^s &: u_i\mapsto A_i,\qquad
  V\longrightarrow\mathbb R^s : v_j\mapsto X_j,\\
  Z\longrightarrow\mathbb R &: b_i\mapsto B_i,\quad y_j\mapsto Y_j,
                   \quad t_{ij}\mapsto A_i\cdot X_j .
 \end{aligned}
$$
Denote evaluation by brackets. For $u=\sum_i r_i u_i$, $v=\sum_j w_jv_j$,
$$
              [L(u,v)]-[u]\cdot[v]=\sum_{(i,j)\in F}r_iw_j d_{ij}.    \tag{1}
$$
In particular the evaluated endpoints of every flag in $W$ differ from incidence by at most $C\zeta$. Here and below constants can depend on $F,\delta$ and the chosen finite witnesses.

**Lemma 2.** For a preselected copy with $g=(u_0,v_0,b_0)$, write $A_0=[u_0]$, $X_0=[v_0]$, $B_0=[b_0]$. Its evaluated endpoints have the form
$$
 \begin{aligned}
 A'_i&=A_0+nA_i,&
 B'_i&=B_0+n^2B_i-n A_i\cdot X_0+O(\zeta),\\
 X'_j&=X_0+nX_j,&
 Y'_j&=B_0+A_0\cdot X_0+n A_0\cdot X_j+n^2Y_j+O(\zeta).
 \end{aligned}                                                      \tag{2}
$$
In particular $Y'_j-B'_i-A'_i\cdot X'_j=n^2d_{ij}+O(\zeta)$ on *every* pair, including nonedges.

**Proof.** The endpoint formula (1) of [Note 1576](1576_polynomial_recurrence_of_real_point_hyperplane_flags_in_finite_sets.md#english) holds in the group with $L$ in place of the dot product. Substitute the three additive evaluations and apply (1) above to each bilinear term. The coefficients of all formal group elements used are bounded because the list is finite. $\square$

For uniformly bounded original data, all evaluated coordinates in $W$ and (2) are uniformly bounded. The error bounds (1) and (2) do not require a lower bound on distances between distinct points or on determinants. In particular no solution of the exact incidence equations over the reals is required.
