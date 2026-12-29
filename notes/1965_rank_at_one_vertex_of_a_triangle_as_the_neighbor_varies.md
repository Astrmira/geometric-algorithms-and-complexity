# 1965　多项式交错和在三角形一个顶点上的秩，及其随邻点改变的方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三角形判据](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) · [差商](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#gradient) · [开链应用](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) · [有限核验](../experiments/handbook_20261223/open_chain_ranks_dual_boundaries_and_variable_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　固定一个顶点，移动另外两个

本篇的微分结论不需要弱网主幂假设。设 $V$ 是有限维实多项式空间，变量为旗坐标 $(x,s,b)$。要求其中没有非零的点函数加行函数 $h(x,sx+b)+g(s,b)$。等价地，由 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main)，没有非零成员在所有三角形上交错和为零。对横坐标不同的 $p=(x,y),q=(w,v)$，置
$$
   s=\frac{y-v}{x-w},\quad b=y-sx,\qquad
   K_f(p,q)=f(x,s,b)-f(w,s,b),\qquad f\in V.
$$
把 $K(p,q)$ 视为 $V^*$ 中的向量。固定 $z$，记
$$
                       T_z(p,q)=K(z,p)+K(p,q)+K(q,z).
$$
对于 $V^*$ 值有理函数，以下所说的一般位置指除去有限多个非零多项式的零集及所需分母为零的位置。秩在此意义下一般地取最大值。

**定理。** 若 $\dim V\ge2$，则对每个固定的 $z$，在一般位置的 $p,q$ 处，三角形交错和只对 $p$ 的两个坐标求导，已经有
$$
                             \operatorname{rank}D_pT_z(p,q)=2.     \tag{1}
$$
这里 $z$ 可以依赖整个空间。空间一旦固定，不能随 $p,q$ 改变。

<a id="alternative"></a>

## 2　一个顶点处秩至多一的两个可能

固定 $z,p$，两者横坐标不同。写 $q=(w,y+s(w-x))$，用 $(s,w)$ 变动邻点。但在取 $D_p$ 时仍把 $q$ 当作固定点。取两列
$$
      A(s)=D_pT_z(p,q)(1,s)^{\mathsf T},\qquad
      B(s,w)=D_pT_z(p,q)(0,1)^{\mathsf T}.
$$
令 $C=D_1K(p,z)$，$D_1$ 表示对第一点求导。记 $X=\partial_x,Y=\partial_s-x\partial_b$。由 [1940 式 (4)](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#gradient)，逐个 $f$ 有
$$
\begin{aligned}
 A_f(s)&=X f(x,s,b)-C_f(1,s)^{\mathsf T},\\
 B_f(s,w)&=\frac{Y f(x,s,b)-Y f(w,s,b)}{x-w}
                         + f_b(x,s,b)-C_f(0,1)^{\mathsf T}.
\end{aligned}                                                       \tag{2}
$$
注意 $Y f(w,s,b)$ 的 $Y$ 使用 $w$。差商有多项式延拓。取 $w=x$，由 $XY+\partial_b=YX$ 得
$$
                               B(s,x)=A'(s).                        \tag{3}
$$
等号左边是两点沿固定斜率相遇的极限，不需要定义重合点的连线。

**引理。** 若对一般 $q$ 两列秩至多一，则下列至少一项成立。

* $A$ 恒为零，故沿 $pq$ 的方向在核中。
* 对所有一般 $q$，两列都属于同一条只依赖于 $p,z$ 的向量直线。

事实上 $A\wedge B=0$，代入 (3) 得 $A\wedge A'=0$。若 $A$ 不恒零，用某个非零分量除其余各分量，所得有理函数导数为零，故比值为常数。因此 $A$ 在固定直线上。由 $A\wedge B=0$ 对一般斜率得 $B$ 也在该直线上。$\square$

<a id="mixed"></a>

## 3　为何第二种可能不能在整个三角形族上维持

**定理的证明。** 假如 (1) 不成立，则对一般 $p,q$ 秩至多一。若 $A$ 对一般 $p$ 恒零，固定 $q$ 让 $p$ 沿 $pq$ 移动，$T_z$ 的导数沿此线恒零。它作为线参数的有理函数为常数。令 $p$ 沿该线趋于 $q$，$K(p,q)\to0$，另外两项抵消，故常数为零。这迫使 $K(p,q)=K(p,z)-K(q,z)$ 对一般点成立，违反第 1 节的假设。

否则在一般 $p$ 处有第 2 节的第二种情形，记这条线为 $E(p)\subset V^*$。可取 $A(s)$ 的一个非零系数向量张成它，因而 $E(p)$ 有有理表示。若它为固定线，选非零 $f\in V$ 消去这条线。则 $D_p(T_z)_f=0$，即 $D_1K_f(p,q)$ 与 $q$ 无关。于是任一三角形在每个顶点的偏导都为零，其交错和作为有理函数为常数，反向变号又使它为零，矛盾。

若 $E(p)$ 不是固定线，一般的独立变量 $p,q$ 满足 $E(p)\cap E(q)=0$。对 $q$ 再求导，$D_qD_p T_z$ 的每个分量向量仍在 $E(p)$ 中。又因 $T_z(q,p)=-T_z(p,q)$，交换求导顺序知它也属于 $E(q)$。故全部混合偏导为零。于是对所有 $f$，$D_1K_f(p,q)$ 与 $q$ 无关，同样矛盾。以上的三角形恒等式在一般位置得出后，清分母便适用于所有相邻横坐标不同的三角形。$\square$

---

<a id="english"></a>

# Rank at one vertex of a triangle and variation of the neighboring point

This differential result does not require a weak-net exponent assumption. Let $V$ be a finite-dimensional space of real polynomials in flag coordinates $(x,s,b)$ containing no nonzero point-plus-row function $h(x,sx+b)+g(s,b)$. Equivalently by [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english), no nonzero member has zero alternating sum on every triangle. For $p=(x,y),q=(w,v)$ with $x\ne w$ put
$$
 s=(y-v)/(x-w),\quad b=y-sx,\quad K_f(p,q)=f(x,s,b)-f(w,s,b).
$$
View $K$ as taking values in $V^*$. Fix $z$ and set $T_z(p,q)=K(z,p)+K(p,q)+K(q,z)$. Generic statements below hold off proper polynomial zero sets and vanishing denominators.

**Theorem.** For $\dim V\ge2$ and every fixed point $z$, generic $p,q$ satisfy $\operatorname{rank} D_p T_z(p,q)=2$. The space may depend on $z$ but is fixed as $p,q$ vary.

**Local alternative.** Fix $z,p$ of distinct abscissae. Parametrize the neighbor by $q=(w,y+s(w-x))$, keeping $q$ fixed when differentiating in $p$. Put $C=D_1K(p,z)$, $X=\partial_x,Y=\partial_s-x\partial_b$. As in [1940](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#english), the columns $A=D_pT_z(1,s)^{\mathsf T}$ and $B=D_pT_z(0,1)^{\mathsf T}$ satisfy
$$
\begin{aligned}
 A_f(s)&=X f(x,s,b)-C_f(1,s)^{\mathsf T},\\
 B_f(s,w)&=\frac{Y f(x,s,b)-Y f(w,s,b)}{x-w}
                           +f_b(x,s,b)-C_f(0,1)^{\mathsf T}.
\end{aligned}
$$
The operator $Y$ uses the abscissa at the argument. The difference quotient extends polynomially. Since $XY+\partial_b=YX$, the extension has $B(s,x)=A'(s)$. If the columns have rank at most one for generic $q$, then $A\wedge B=0$ gives $A\wedge A'=0$. Either $A$ vanishes identically, putting the direction of $pq$ in the kernel, or the ratios to a nonzero component of $A$ are constant rational functions. In the latter case both columns lie in a single line depending only on $p,z$, for generic $q$.

**Proof of the theorem.** Suppose the rank is at most one for generic $p,q$. If $A$ vanishes identically for generic $p$, hold $q$ fixed and move $p$ on the line $pq$. The derivative of $T_z$ along it vanishes, so as a rational function of the line parameter it is constant. As $p$ tends to $q$ on that line, $K(p,q)$ goes to zero and the other terms cancel. Thus $K(p,q)=K(p,z)-K(q,z)$ generically, contradicting the assumption.

Otherwise write $E(p)$ for the line in the local alternative at generic $p$. It has a rational representative from a nonzero coefficient of $A(s)$. If constant, take a nonzero $f\in V$ annihilating this line. Then $D_p(T_z)_f=0$, so $D_1K_f(p,q)$ is independent of $q$. The sum on any triangle now has zero derivative at every vertex. It is constant as a rational function and zero by reversal, a contradiction.

If $E(p)$ varies, generic independent $p,q$ have $E(p)\cap E(q)=0$. Differentiating in $q$ leaves every mixed derivative vector in $E(p)$. Antisymmetry and equality of mixed partials put it also in $E(q)$. All mixed derivatives therefore vanish, making $D_1K_f(p,q)$ independent of $q$ for every $f$, again impossible. Clearing denominators extends the triangle identities from generic inputs to all triangles with distinct consecutive abscissae. $\square$
