# 1832　有限近关联表上任意固定双次数的稳定插值

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [条件不等式与公共读数](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main) · [选权和换图](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) · [条件方向](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#rows) · [早段和后段](1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#main) · [有限核验](../experiments/handbook_20261223/flag_polynomial_transfer.py) · [English proof](#english)

<a id="main"></a>

## 1　逐点给一个斜率多项式，逐行给一个横坐标多项式

取 [1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 的实图。两侧各有 $m^{3+o(1)}$ 个标号，指定边数 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$，任意 $u,v$ 个两侧顶点之间至多有 $m^{o(1)}((uv)^{2/3}+u+v)$ 条边。给点 $(x_p,y_p)$ 和行 $(s_i,q_i)$，在边上
$$
                        |y_p-s_ix_p-q_i|\le\tau .
$$
同行横坐标与同点斜率在任意长 $\omega\le1$ 的区间内各至多出现 $g=m^{o(1)}$ 次，$\omega>0$。坐标绝对值和 $2n/\omega$ 均至多 $B$，$n$ 为顶点总数，$\tau=B^{-\omega(1)}$，指数表示快于每个固定负幂，也允许零。

对固定非负整数 $a,b$，在每点任给至多 $b$ 次的 $A_p(S)$，在每行任给至多 $a$ 次的 $D_i(X)$。系数范数取最大绝对值，令 $M$ 为全表两类多项式范数的最大值，$\epsilon=\max_{p\sim i}|A_p(s_i)-D_i(x_p)|$。记 $\mathcal H_{a,b}$ 为下列有限维空间
$$
 H(X,Y,S)=\sum_{n=0}^a\sum_{u=0}^n X^uY^{n-u}c_{nu}(S)
       +\sum_{j=1}^b(Y-SX)^j\sum_{u=0}^a X^uY^{a-u}d_{ju}(S),
 \quad \deg c_{nu}\le b,\quad \deg d_{ju}\le b-j .                 \tag{1}
$$
用这份独立基底的系数范数。令
$$
       A^H_p(S)=H(x_p,y_p,S),\qquad D^H_i(X)=H(X,s_iX+q_i,s_i).
$$

**定理。** 可先取一个诱导子图 $G$，两侧规模和边数的幂次均保持。对任意上述输入，在 $G$ 上有同一个 $H\in\mathcal H_{a,b}$ 满足
$$
    \|H\|\le B^C M,\qquad
    \max_{p,i\ {\rm in}\ G}
        \{\|A_p-A^H_p\|,\|D_i-D^H_i\|\}
                          \le B^C(\epsilon+\tau M).                \tag{2}
$$
$C$ 只依赖次数。$G$ 不依赖读数。只给 $G$ 内的读数且只在其上算 $M,\epsilon$ 也成立。限制映射 $H\mapsto(A^H,D^H)|_G$ 单射，逆在其像上范数至多 $B^C$。精确关联时全部精确解的维数为 $(a+1)(b+1)(a+b+2)/2$。例如 $a=1$ 时为 $(b+1)(b+3)$。

若另有 [1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 的矩形界，即两侧比例 $u,v$ 之间的边比例至多 $(uv)^{11/20}$，则全图可用同一个 $H$，只在误差项将 $B^C$ 换为 $B^{C(1+\log\log(4m))}$。这里的精确维数断言在一般图上只用于 $G$。

<a id="gap"></a>

## 2　平衡位置的常数估计

用 [1412 引理 1、2](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) 的边律、边缘及平衡变换。点和线的单位代表记为 $P_p,L_i$。可先在每个顶点独立再乘一个随机正负号，取联合极限时两端的符号也独立。等价地，先选一个截面，其不连续集合在均匀极限下为零。下文用后一约定，变号相应改变对侧变量多项式的整体系数符号，见 [1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#section)。所有限制多项式用对应二维平面中的对称张量表示，嵌入环境空间，取 Frobenius 范数。

点端给 $P_p^\perp$ 上的 $b$ 次齐次式 $U_p$，线端给 $L_i^\perp$ 上的 $a$ 次齐次式 $V_i$。作用到环境向量时先正交投影。定义
$$
                 J(U,V)_{pi}=U_p(L_i)-V_i(P_p).
$$
取双齐次式的固定代表空间 $\mathcal R$，即把 (1) 的 $Y-SX$ 改用 $q$，再按 $P=(X,Y,1),L=(-S,1,-q)$ 齐次化。把 $K\in\mathcal R$ 在每个点或线固定一端后限制到相应垂直平面，记为 $R K$。它在真旗标上不受选择代表的影响。有限表上每个点的限制也只用与该点精确关联的方向，线侧相同。

写范数 $2$ 为保留两侧原边缘加权平方和开根，边范数只用两端均保留的原边权。存在两侧各保留 $1-o(1)$ 质量的子图 $G$，其中每个顶点的原边缘至少 $m^{-5}$，使
$$
 \|K\|\le C\|R K\|_2,\qquad
 \|(U,V)\|_2\le C\|J(U,V)\|_2\quad\text{若 }(U,V)\perp R\mathcal R . \tag{3}
$$
第一式由 [1414](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) 的均匀极限、[1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#section) 的独立性及有限维紧性得到。以下证明第二式。证明还适用于固定多份实坐标的各自次数，只须取 [1414](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) 中不同组的代表，用各份的张量积。

按 [1415](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#rows)，除去 $o(1)$ 质量顶点，给定本端记录时，对端方向在相应垂直平面上的条件矩可同时逼近均匀矩到任意固定精度。单位张量在均匀方向上的读数平方均值有正下界。因此可选 $0<c<1/4$，使每个余顶点的任意张量在至少 $2c$ 的原条件质量上读数绝对值至少为自身范数的 $c$ 倍。这里同时性由单位球紧性得到。先删掉例外和边缘小于 $m^{-5}$ 者。按 [1413 第 2 节](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#tail) 的删点法，再删损失至少 $c$ 条件质量的顶点及违反
$$
           \lambda(A,D)\le\theta(\mu(A)+\nu(D))
              \quad\text{当 }\mu(A)+\nu(D)\le\rho                    \tag{4}
$$
的两侧集合。取 $\theta>0$ 充分小于 $c^3$，再取 $\rho$ 足够小。每次可在被删顶点内向新增内部边收费至少 $\theta$ 倍新增质量，这些边不重复。已删总质量 $z\le2\rho$ 时由 [1412 式 (2)](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 有 $\theta(z-o(1))\le(z/2)^{4/3}+o(1)$，故 $z=o(1)$。一次成批至多删 $\rho$，单点至多删此前质量除以 $c$，不能首次越过 $\rho$。保留边仍有 $1-o(1)$ 质量，由单点、单边上界得所需规模。

若第二式失败，取单位范数正交输入，残差 $e=|J(U,V)|$ 的二阶矩趋零。令 $q(t)$ 为两边张量范数大于 $t$ 的总边缘质量。对大 $t$，保留邻居中至少 $c$ 条件质量给出绝对值大于 $ct$ 的读数，故
$$
          c q(t)\le 2\theta q(ct/2)+2\lambda(e>ct/2).
$$
确实两端同时超过 $ct/2$ 时用 (4)，另一类靠残差，并且每条边至多计两次。$q(ct/2)\le4/(c^2t^2)$ 保证可以使用 (4)。乘 $2t\,dt$ 从一大门槛积到无穷，取上极限再让门槛趋于无穷，因 $8\theta/c^3<1$ 得平方一致可积。

删去处填零。把张量与坐标一同取联合弱极限，单位范数及正交性保留。原边律的极限满足 [1831 式 (1)](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main)，底律为均匀旗标律，保留边残差消失，极限中两读数相等。由 1831 定理 2，它们来自同一个 $K$。给定一端后另一端底方向均匀，读数等于限制式也迫使张量自身相等。与正交性矛盾，得到 (3)。

<a id="transfer"></a>

## 3　回到仿射多项式

写 $T$ 为平衡矩阵，选非零实数 $c_p,d_i$ 使
$$
     T(x_p,y_p,1)^\top=c_p P_p,\qquad
           T^{-\top}(-s_i,1,-q_i)^\top=d_i L_i.
$$
矩阵、逆、两种因子及其倒数均为 $B^{O(1)}$。把 $A_p$ 齐次化为 $L_2^b A_p(-L_1/L_2)$，把 $D_i$ 齐次化为 $P_3^a D_i(P_1/P_3)$。点侧输入用前式在 $T^\top L$ 取值再乘 $c_p^{-a}$，线侧用后式在 $T^{-1}P$ 取值再乘 $d_i^{-b}$，最后都限制到垂直平面。不作限制时边上之差是 $c_p^{-a}d_i^{-b}(A_p(s_i)-D_i(x_p))$。投影移动至多 $B^{O(1)}\tau$，故张量范数至多 $B^{O(1)}M$，残差至多 $B^{O(1)}(\epsilon+\tau M)$。

取正交投影 $RK$。由 (3) 第一式，$\|K\|\le B^{O(1)} M$。在近似边上 $J R K$ 至多 $B^{O(1)}\tau M$，这是分别将一端投影到另一端垂直平面所付的误差。对正交余量用 (3) 第二式，按保留边缘下限可逐顶点取同阶幂界。把 $K$ 拉回 $K(TP,T^{-\top}L)$，再限制到真旗标，按 (1) 写成 $H$。固定点后代入 $L=(-S,1,Sx_p-y_p)$，固定线后代入 $P=(X,s_iX+q_i,1)$，两种代入都在精确垂直平面中，系数损失至多 $B^{O(1)}$。这就是 (2)。反向换图和取代表同样是固定维数、幂范数的线性操作，由 (3) 第一式得所称逆界。

有额外矩形条件时，在两侧从保留顶点开始传播。一端有超过 $(a+b+1)g$ 个已知邻居就可选足够多的相隔至少 $\omega$ 的参数。用一元插值求未知端的差多项式，代入公共多项式的两边差至多 $B^{O(1)}\tau M$。每轮代价至多 $B^{O(1)}$，按 [1416 引理](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 将重数改成 $(a+b+1)g=m^{o(1)}$，$O(1+\log\log(4m))$ 轮覆盖全部。$\square$

---

<a id="english"></a>

# Stable interpolation of every fixed bidegree on finite near-incidence tables

## 1. Result

Use the hypotheses of [Note 1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#english). A bipartite graph with $m^{3+o(1)}$ labels on each side, $m^{4+o(1)}$ edges and maximum degree at most $m^{1+o(1)}$ has at most $m^{o(1)}((uv)^{2/3}+u+v)$ edges between any $u,v$ labels on the two sides. Its real points and rows obey
$$
                              |y_p-s_ix_p-q_i|\le\tau
$$
on edges. In every interval of length $\omega\in(0,1]$, each row has at most $g=m^{o(1)}$ incident abscissas and each pencil at most $g$ incident slopes. Absolute coordinates and $2n/\omega$ are bounded by $B$, where $n$ is the total vertex count. The error is smaller than every fixed negative power of $B$, possibly zero.

Fix nonnegative integers $a,b$. At each point give a polynomial $A_p(S)$ of degree at most $b$ and at each row a polynomial $D_i(X)$ of degree at most $a$. Use the maximum absolute coefficient norm. Let $M$ be the maximum of the input norms and $\epsilon$ the maximum of $|A_p(s_i)-D_i(x_p)|$ over edges. Let $\mathcal H_{a,b}$ have the independent basis specified in (1) above, with $Y-SX$ representing the intercept variable. Set
$$
     A^H_p(S)=H(x_p,y_p,S),\qquad D^H_i(X)=H(X,s_iX+q_i,s_i).
$$

**Theorem.** One can first select a vertex-induced subgraph $G$ preserving the size exponents on both sides and on edges. For every input on $G$, computing $M,\epsilon$ there, a single $H\in\mathcal H_{a,b}$ satisfies
$$
       \|H\|\le B^C M,\qquad
       \max_{p,i\ {\rm in}\ G}\{\|A_p-A_p^H\|,\|D_i-D_i^H\|\}
                                      \le B^C(\epsilon+\tau M).
$$
Here $C$ depends only on the degrees. The restriction map is injective with inverse norm at most $B^C$ on its image. For exact incidences the dimension of the exact solution space on $G$ is $(a+1)(b+1)(a+b+2)/2$.

If the edge fraction between vertex fractions $u,v$ is at most $(uv)^{11/20}$ as in [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english), the same $H$ works on the full graph, using the full input bounds and replacing the error factor by $B^{C(1+\log\log(4m))}$.

## 2. A uniform estimate in balanced coordinates

Take the edge law, marginals and balancing transformation of [Note 1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#english). Write $P_p,L_i$ for the balanced unit representatives, using sections continuous outside sets of zero limiting measure. The sign convention for odd degrees is as in [Note 1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#english). Represent homogeneous polynomials on each orthogonal plane by symmetric tensors in the ambient space with Frobenius norm, projecting to the plane before evaluation.

At a point use a form $U_p$ of degree $b$ on $P_p^\perp$, at a row a form $V_i$ of degree $a$ on $L_i^\perp$. Put
$$
                     J(U,V)_{pi}=U_p(L_i)-V_i(P_p).
$$
Use representatives $\mathcal R$ of the global bihomogeneous forms given by (1): replace $Y-SX$ in its second sum by $q$ and homogenize in $P=(X,Y,1),L=(-S,1,-q)$. For $K\in\mathcal R$ let $R K$ be the two tables obtained by fixing each point or each line and restricting to its orthogonal plane. These restrictions use true flags, even in an inexact drawing.

Use original marginal weights on retained labels and original edge weights when both endpoints are retained. With marginal mass $1-o(1)$ retained on both sides and each retained marginal atom at least $m^{-5}$, we claim
$$
 \|K\|\le C\|R K\|_2,\qquad
 \|(U,V)\|_2\le C\|J(U,V)\|_2\quad\text{if }(U,V)\perp R\mathcal R . \tag{8}
$$
The first bound follows by convergence to the uniform law in [Note 1414](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#english), independence of the basis in [Note 1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#english), and compactness in fixed dimension. This proof of (8) also works with tensor products for a fixed number of balanced real representatives of distinct classes in Note 1414 and fixed degrees in each copy.

By [Note 1415](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#english), outside vertices of mass $o(1)$ the conditional moments of opposite directions in the respective orthogonal planes approximate the uniform moments to any prescribed fixed accuracy. Every unit tensor has second moment bounded away from zero under uniform directions. Hence some $0<c<1/4$ works simultaneously for all tensors at each retained vertex: at least $2c$ conditional mass has absolute reading at least $c$ times the norm. Uniformity follows by compactness. Initially remove the exceptional vertices and those with mass below $m^{-5}$. As in [Note 1413, Section 2](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#english), remove vertices losing at least $c$ of their conditional mass and pairs of sets violating
$$
        \lambda(A,D)\le\theta(\mu(A)+\nu(D))
                    \quad\text{when }\mu(A)+\nu(D)\le\rho .
$$
Choose $\theta$ sufficiently small compared with $c^3$, then $\rho$ sufficiently small. Each new deletion charges at least $\theta$ times its mass to newly internal edges of the deleted sets. For deleted mass $z\le2\rho$ the approximate inequality of Note 1412 gives $\theta(z-o(1))\le(z/2)^{4/3}+o(1)$, so $z=o(1)$. A batch costs at most $\rho$, and a single vertex costs at most the previous mass divided by $c$, preventing a first crossing of $\rho$. The remaining edges have mass $1-o(1)$ and the atom bounds imply the claimed size exponents.

If the second bound in (8) fails, take orthogonal unit inputs with squared mean of $e=|J(U,V)|$ tending to zero. Let $q(t)$ be the sum of marginal masses with tensor norm above $t$. For large $t$ at least $c$ conditional mass at such a vertex remains with absolute reading above $ct$. The opposite norm or the residual must then exceed $ct/2$. Hence
$$
                    c q(t)\le 2\theta q(ct/2)+2\lambda(e>ct/2).
$$
Here $q(ct/2)\le4/(c^2t^2)$ allows the small-set bound, with each edge counted at most twice. Integrate against $2t\,dt$ from a large threshold to infinity. Taking a limit superior and then sending the threshold to infinity gives uniform integrability of the squares because $8\theta/c^3<1$.

Extend by zero on deleted vertices. In a joint weak limit with the coordinates, the unit norm and orthogonality persist. The full limiting law satisfies (7) of Note 1831 and has uniform base law. The readings coincide almost surely. By its second theorem they come from a single $K$. Conditional uniformity of the opposite base direction given the whole record on one side forces equality of the tensors themselves. This contradicts orthogonality and proves (8).

## 3. Returning to the affine chart

Write $T$ for the balancing matrix and take signed scalars such that
$$
     T(x_p,y_p,1)^\top=c_p P_p,\qquad
           T^{-\top}(-s_i,1,-q_i)^\top=d_i L_i .
$$
These factors and their reciprocals, $T$ and its inverse, have polynomial bounds in $B$. Homogenize the input polynomials as $L_2^b A_p(-L_1/L_2)$ and $P_3^a D_i(P_1/P_3)$. For the first evaluate at $T^\top L$ and multiply by $c_p^{-a}$, for the second at $T^{-1}P$ and multiply by $d_i^{-b}$. Restrict to the appropriate orthogonal planes. Before restriction their difference on an edge is $c_p^{-a}d_i^{-b}(A_p(s_i)-D_i(x_p))$. Projection moves either argument by at most $B^{O(1)}\tau$, so the norms are bounded by $B^{O(1)}M$ and the residual by $B^{O(1)}(\epsilon+\tau M)$.

Project orthogonally onto $R\mathcal R$, obtaining $RK$. The first bound of (8) gives $\|K\|\le B^{O(1)}M$. On each retained edge $J R K$ has size at most $B^{O(1)}\tau M$ by projecting the arguments onto the two planes. Apply the second bound of (8) to the orthogonal remainder and use the marginal lower bound for pointwise estimates. Pull back by $K(TP,T^{-\top}L)$ and restrict to true flags to obtain $H$ in (1). At a fixed point substitute $L=(-S,1,Sx_p-y_p)$, and at a fixed line substitute $P=(X,s_iX+q_i,1)$. These substitutions stay on true flags and cost only polynomial factors. This proves the estimate. The reverse change of chart and choice of representatives are also polynomially bounded linear operations in fixed dimension, proving the inverse bound by the first part of (8).

Under the additional rectangle condition propagate from the retained vertices. More than $(a+b+1)g$ known neighbors suffice for interpolation at well-separated parameters. Interpolate the difference polynomials, allowing $B^{O(1)}\tau M$ for the disagreement of the global restrictions. Each round costs $B^{O(1)}$. The propagation lemma of [Note 1416](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#english) with multiplicity $(a+b+1)g=m^{o(1)}$ covers the graph in $O(1+\log\log(4m))$ rounds. $\square$
