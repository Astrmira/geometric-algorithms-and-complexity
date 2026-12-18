# 598　两个坐标都动时，常数个点就能固定全表的局部解

2026-12-18 · [English proof](#english) · [两侧同时传播](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main) · [原来的分块固定法](477_recovering_actual_chords_from_pins_and_quadratic_inequalities.md#main) · [离散火腿三明治定理](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Matousek/Matousek3.pdf#page=10)

<a id="main"></a>

## 1　同时二分关联

沿用 [597 §1](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main) 的假设和矩阵 $M$，写 $n=2N+2J$。奇异值按 $M^\top M$ 的 $n$ 个特征值开方，计重数并含零。以下 $\delta$ 充分小，仅依赖 $\alpha,\beta$。

**定理 1。** 有只依赖 $\alpha,\beta$ 的 $K,C$。取
$$
           \epsilon=(16/\omega)^{-C(1+\log\log(4n))}.
$$
则 $M$ 至多 $K$ 个奇异值不超过 $\epsilon/\sqrt n$。可选至多 $K$ 个标号组成 $P$，使所有向量同时满足
$$
       \boxed{\displaystyle
       \|v\|_\infty\le \Lambda
         \left(\|Mv\|_\infty+\max_{u\in P}\max(|X_u|,|Y_u|)\right),\qquad
       \Lambda=8(K+1)n^2\epsilon^{-2}.}                             \tag{1}
$$
标号的选择只用表、$x$ 和 $s$。不需要固定任何行的斜率或截距。

**证明。** 写 $V_*$ 为上述小奇异值的右奇异空间。对 $v\in V_*$，$\|Mv\|_\infty\le\epsilon\|v\|_\infty$。选一个固定整数 $h$ 使
$$
             (h+1)2^{-h(1-1/(\alpha+\beta))}<1/2 .                  \tag{2}
$$
对 $\eta=1/(4h)$ 用 597 定理 1，取所需 $\delta,C$。设 $\dim V_*\ge1+2^{h-1}$。空间中有 $Y_u=B_i=1,X_u=A_i=0$ 的向量，其投影值 $f_{ui}=Y_u-s_i X_u$ 恒为一。再取 $2^{h-1}$ 个向量与之线性无关，以它们的 $f_{ui}$ 为坐标嵌入全部 $I$ 条关联，允许重合。

连续 $h$ 次用离散火腿三明治定理同时二分已有的开符号类，每次至多 $2^{h-1}$ 类。重合点先分开再令扰动趋零，取单位法向量和有界截距的收敛子列，两侧开半空间中的计数上界保留。对每个超平面，方程拉回为 $V_*$ 中非零向量的投影，按向量无穷范数归一化。删掉任一方程绝对值至多 $\epsilon$ 的关联，按 597 至多损失 $I/4$ 条。每个保留符号类占比 $z_c\le2^{-h}$。

对一条行，保留项的每个符号等于 $A_i x+B_i$ 的符号，按横序至多变一次。在一个行束中，每个符号等于 $Y_u-sX_u$ 的符号，按斜率也至多变一次。因此每个标号和每条行各自只遇至多 $h+1$ 个符号类。写 $a_c,b_c$ 为遇到类 $c$ 的两侧顶点占比。由 597 式 (1) 有 $z_c\le a_c^\alpha b_c^\beta$。令 $d=\alpha+\beta$，用 Hölder 得
$$
 \frac34\le\sum_c z_c
  \le 2^{-h(1-1/d)} \sum_c a_c^{\alpha/d}b_c^{\beta/d}
  \le 2^{-h(1-1/d)}(h+1),
$$
与 (2) 矛盾。可取 $K=2^{h-1}$。

<a id="pins"></a>

## 2　只固定标号

设 $\dim V_*=k$。由 597 式 (3)，每个非零 $v\in V_*$ 有某条关联满足 $|Y_u-s_iX_u|>\epsilon\|v\|_\infty$。故标号的 $2N$ 个坐标泛函限制在 $V_*$ 上有秩 $k$。在同一基下取绝对行列式最大的 $k$ 个标号坐标，令 $P$ 为所涉及的标号。任一标号坐标是这些坐标的线性组合，系数绝对值至多一。因此对 $v\in V_*$，
$$
        \|v\|_\infty\le 2K\epsilon^{-1}
                       \max_{u\in P}\max(|X_u|,|Y_u|).             \tag{3}
$$
一般向量拆为 $V_*$ 分量和正交余项。余项的二范数至多 $\sqrt{n I}\epsilon^{-1}\|Mv\|_\infty$。用 (3) 并注意 $I\le NJ$ 得 (1)。$\square$

<a id="nonlinear"></a>

## 3　回到实际关联方程

设真实表上有
$$
             |y_u-s_ix_u-b_i|\le\tau\qquad ((u,i)\in E).
$$
给另一组 $\tilde x,\tilde y,\tilde s,\tilde b$，在同一关联表上有对应的界 $\tilde\tau$。用 $v$ 表示后者减去前者的坐标差，$A_i=\tilde s_i-s_i,\ B_i=\tilde b_i-b_i$。

**推论 2。** 若 $\max_u|\tilde x_u-x_u|\le 1/(2\Lambda)$，则
$$
      \|v\|_\infty\le2\Lambda
          \left(\tau+\tilde\tau+
                        \max_{u\in P}\max(|X_u|,|Y_u|)\right).       \tag{4}
$$
只限制了全表的横坐标粗精度。对两份关系式作差得
$$
        (Mv)_{ui}=(\tilde y_u-\tilde s_i\tilde x_u-\tilde b_i)
                       -(y_u-s_i x_u-b_i)+A_i X_u .
$$
故 (1) 右端的二次项至多 $\|v\|_\infty/2$，移项即得。特别地，精确关联时在这些横坐标区间内，固定 $P$ 的两坐标即至多剩一解。

(4) 给出的局部唯一性和条件数都不控制这个解相对于所固定坐标的代数次数。还有每个标号各自的粗区间需要记录。

<a id="english"></a>

## English proof

**Theorem.** Under [597](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#english), take $\delta$ sufficiently small depending only on $\alpha,\beta$. Put $n=2N+2J$ and $\epsilon=(16/\omega)^{-C(1+\log\log(4n))}$. For suitable $C,K$ depending only on those exponents, at most $K$ singular values of (2) of 597 are at most $\epsilon/\sqrt n$, counting all $n$ right singular directions. At most $K$ point labels suffice for (1), with no row parameters pinned.

**Proof.** On the corresponding right singular space $V_*$ the residual in sup norm is at most $\epsilon$ times the sup norm of the vector. Choose $h$ by (2), and apply 597 with $\eta=1/(4h)$. If $\dim V_*\ge1+2^{h-1}$, take a vector projecting to the constant one, given by $Y_u=B_i=1,\ X_u=A_i=0$, and another $2^{h-1}$ vectors jointly independent with it. Embed the incidences using their values $Y_u-s_iX_u$ for these latter vectors. Apply the [discrete ham sandwich theorem](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Matousek/Matousek3.pdf#page=10) successively $h$ times, bisecting at most $2^{h-1}$ open sign classes simultaneously at each step. Multiplicities follow by perturbing and taking a limit with unit normals and bounded offsets.

Each hyperplane pulls back to projections of a nonzero vector of $V_*$. Normalize this vector in sup norm and delete incidences of absolute projection at most $\epsilon$. By (3) of 597 at most one quarter of the incidences are lost in total. Each remaining class has edge fraction $z_c\le2^{-h}$. On a row each sign agrees with the sign of $A_i x+B_i$ and changes at most once in $x$ order. At a label it is the sign of $Y_u-sX_u$ and changes at most once in slope order. Thus on each side a vertex sees at most $h+1$ classes. The fractions $a_c,b_c$ of vertices meeting class $c$ satisfy $z_c\le a_c^\alpha b_c^\beta$. Put $d=\alpha+\beta$. By Hölder,
$$
      3/4\le\sum_c z_c
            \le 2^{-h(1-1/d)}\sum_c a_c^{\alpha/d} b_c^{\beta/d}
            \le 2^{-h(1-1/d)}(h+1),
$$
contradicting (2). Take $K=2^{h-1}$.

By 597, any nonzero vector in $V_*$ has a projection exceeding $\epsilon$ times its sup norm in absolute value. Thus point coordinates alone separate this space. Choose a full minor of maximum absolute determinant among point coordinate functionals in a fixed basis of $V_*$. Every point coordinate is a linear combination of the chosen ones with coefficients of magnitude at most one. This gives (3) for the involved labels $P$. The component orthogonal to $V_*$ has Euclidean norm at most $\sqrt{n I}\epsilon^{-1}\|Mv\|_\infty$. Combining with (3) gives (1).

**Nonlinear consequence.** For two realizations of the same incidence graph with absolute residuals at most $\tau,\tilde\tau$, use their difference as $v$. The difference of residuals is $(Mv)_{ui}-A_iX_u$. If the abscissae differ by at most $1/(2\Lambda)$, the product term in (1) costs at most half the left-hand side. This proves (4). In particular exact solutions in these horizontal intervals are unique given the pinned points. This is local control with a coarse interval per label. The algebraic degree of the solution in the pins is still unrestricted. $\square$
