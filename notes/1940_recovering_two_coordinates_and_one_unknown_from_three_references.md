# 1940　用三个参照点反解一个点的两坐标与一个未知量

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [换向微分](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) · [读取代价](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) · [应用](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) · [有限核验](../experiments/handbook_20261223/contact_derivatives_and_closed_walk_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　三条两步路

给一个简单点线二部图，点与行的坐标有界，每面旗满足 $|y-sx-b|\le C\tau$，$\tau=m^{-\omega(1)}$。同行不同点的横距和共点不同行的斜率差均至少 $1/m$。设 $a=m^\beta$，$0<\beta<1$ 固定。点数 $ma^2 m^{o(1)}$，每点度数 $m^{1+o(1)}$，每行度数 $a m^{o(1)}$，误差项一致。给一个有界次、有界实系数的多项式 $f(x,s,b)$，用 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 的 $X,Y$。假设每面旗都有
$$
                  |(X^2Y f)(x_p,s_i,b_i)|\ge m^{-A}                 \tag{1}
$$
其中 $A$ 固定。

给每个点一个任意实数 $u_p$，给每条行一个任意实数 $v_i$。对每面旗有读数 $k_{pi}$，满足
$$
   |u_p-v_i-f(x_p,s_i,b_i)-k_{pi}|\le\rho,\qquad
                                \rho=m^{-\omega(1)} .                \tag{2}
$$
这些辅助量本身不需要有界。

**定理。** 可取至多 $a m^{o(1)}$ 个公共参照点。每个点 $p$ 可用其中三个点的实际坐标与 $u$、六个读数及 $f$ 的系数，单值读出 $(x_p,y_p,u_p)$ 至误差 $m^{O(1)}(\tau+\rho)$。六个读数来自三条两步路 $p,i,q$，每路给 $k_{pi},k_{qi}$。读取无须给出这三条行的坐标，只用有界次、有界整数系数、有界个局部量词的实公式。公式可逐点选。固定界依赖于次数，误差幂次还可依赖于 $A$ 及坐标、系数界。

<a id="gradient"></a>

## 2　第二点移动时梯度怎样变

固定 $p=(x,y)$。对经 $i$ 到达的 $q=(z,w)\ne p$，记
$$
 t=(y-w)/(x-z),\quad b=w-tz,\qquad
                F(p,q)=f(x,t,b)-f(z,t,b).
$$
这些 $q$ 互异，同一 $q$ 不可能由两条邻行到达，因为 $|t-s_i|=O(m\tau)$。共有 $ma m^{o(1)}$ 个。由 (2) 有
$$
           u_p-u_q=F(p,q)+k_{pi}-k_{qi}+O(m\tau+\rho).             \tag{3}
$$

固定 $q$，在 $p$ 上求梯度。写 $H=Yf$，则
$$
 \begin{split}
             \nabla_p F&=(f_x(x,t,b)-t T,T),\\
         T&=\frac{H(x,t,b)-H(z,t,b)}{x-z}+f_b(x,t,b).
 \end{split}                                                       \tag{4}
$$
确实 $db=-z\,dt$，$H(z,t,b)=f_s(z,t,b)-z f_b(z,t,b)$。差商是多项式。因而在 (4) 右侧把 $t,b$ 换成共同的 $s_i,b_i$，只改变 $O(m\tau)$。在这份同一行的表达式中，把第二式视为 $z$ 的多项式 $T_i(z)$，有
$$
                T_i'(x)=\tfrac12(X^2Y f)(x,s_i,b_i).               \tag{5}
$$

任给梯度平面上一条直线，取单位法向 $(\lambda,\mu)$。除常数条邻行外 $|\mu-\lambda s_i|\ge c/m$。确实，若 $|\lambda|$ 很小由斜率有界直接成立，否则用斜率间距。对其余每行，将 (4) 的同行表达式代入直线的有向距离，得关于 $z$ 的有界次多项式，在 $x$ 的导数模至少 $c m^{-1-A}/2$。若有超过次数上界的不同 $z$ 都使其模小于 $2m^{-A'}$，用间距 $1/m$ 的这些点拉格朗日插值，再在有界的 $x$ 处求导，就与该下界矛盾，只需 $A'$ 固定且足够大。

因此任何直线的 $m^{-A'}$ 邻域中只有 $O(a m^{o(1)}+m^{1+o(1)})$ 个实际梯度，计重数，已吸收换行参数的误差。这个数是全部候选的 $o(1)$ 比例。先取一个，再让第二个避开过第一个的任一直线的邻域，最后让第三个避开前两个确定的直线的邻域。三个独立均匀邻点以 $1-o(1)$ 的概率给出
$$
             |\det[\, -\nabla_p F(p,q_j),1\,]_{j=1}^3|
                                    \ge m^{-2A'}.                   \tag{6}
$$

<a id="read"></a>

## 3　共同抽样与孤立根

对每个 $p$，从全部点中独立均匀抽样命中一个候选 $q$ 的概率至少 $a^{-1}m^{-o(1)}$。取三张独立清单，各长至多 $a m^{o(1)}$，使每张对任意指定的 $p$ 至少命中一次的概率大于 $9/10$。首次命中为均匀候选。三次首次命中同时存在且满足 (6) 的概率有正的常数下界。独立重复 $O(\log m)$ 次，合并清单，用并集界即可同时处理全部 $p$。

用这三个 $q_j$ 在 (3) 中去掉误差，解 $(x,y,u)$。在真实解的 $m^{-3}$ 邻域，分母至少 $1/(2m)$，所有一阶、二阶导数模至多 $m^{O(1)}$，不含无界的辅助量。由 (6) 在中心的逆导数范数至多 $m^{O(1)}$。将残差函数左乘这个逆导数，再从恒等映射中减去。中心位移至多 $m^{O(1)}(\tau+\rho)$，在其两倍上界的球中导数范数至多 $1/2$，故球内有一个非奇异精确根。此论证也允许中心原已是根。

清分母并要求分母、雅可比行列式非零。所得实代数条件的全部解都是孤立点。用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的固定维柱状分解，逐坐标选定根图，所需的多项式次数与整数系数均有固定界。具体地，先将参照坐标、辅助量和 $f$ 的系数放在自由变量的最前面。在实际参数上，一个孤立解所在的格在三个未知坐标层不能有开区间。每个根图用某个非零一元式和各阶导数的符号指定，如 [1894 第 3 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read)。因此对其他参数取值也至多给一个解。$\square$

---

<a id="english"></a>

# Recovering two coordinates and one extra unknown from three reference points

Let a simple point-line graph have bounded coordinates and $|y-sx-b|\le C\tau$ on every flag, with $\tau=m^{-\omega(1)}$. Separate abscissae on a row and slopes at a point by at least $1/m$. Let $a=m^\beta$ with fixed $0<\beta<1$. There are $ma^2m^{o(1)}$ points. All point degrees are $m^{1+o(1)}$, all row degrees $am^{o(1)}$, uniformly. For a real polynomial $f(x,s,b)$ of bounded degree and coefficients use the operators of [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english). On every flag suppose
$$
                  |(X^2Y f)(x_p,s_i,b_i)|\ge m^{-A}                 \tag{1}
$$
for fixed $A$. Give each point a real $u_p$ and each row a real $v_i$. Assume readings $k_{pi}$ satisfy
$$
     |u_p-v_i-f(x_p,s_i,b_i)-k_{pi}|\le\rho,\qquad
                                  \rho=m^{-\omega(1)} .              \tag{2}
$$
The auxiliary quantities need no bound.

**Theorem.** There is a common list of at most $am^{o(1)}$ reference points. For each $p$ three of them suffice to read $(x_p,y_p,u_p)$ to error $m^{O(1)}(\tau+\rho)$ from their actual coordinates and $u$ values, six readings and the coefficients of $f$. Use three two-step paths $p,i,q$, with readings $k_{pi},k_{qi}$ per path. No row coordinates are needed. The single-valued real formulas use bounded degree, integer coefficients and local quantifier count, and may vary with $p$. The formula bounds depend on degree. The error exponent can also depend on $A$ and the coordinate and coefficient bounds.

**Variation of the gradient.** Fix $p=(x,y)$. For $q=(z,w)\ne p$ reached through $i$ write
$$
        t=(y-w)/(x-z),\qquad b=w-tz,\qquad
        F(p,q)=f(x,t,b)-f(z,t,b).
$$
These $ma m^{o(1)}$ candidates are distinct since $|t-s_i|=O(m\tau)$ prevents arrival via two rows. By (2),
$$
            u_p-u_q=F(p,q)+k_{pi}-k_{qi}+O(m\tau+\rho).             \tag{3}
$$
Differentiate in $p$ with $q$ fixed. Writing $H=Yf$ gives
$$
 \begin{split}
          \nabla_p F&=(f_x(x,t,b)-tT,T),\\
          T&=\frac{H(x,t,b)-H(z,t,b)}{x-z}+f_b(x,t,b).
 \end{split}                                                       \tag{4}
$$
Indeed $db=-z\,dt$ and $H(z,t,b)=f_s(z,t,b)-zf_b(z,t,b)$. The divided difference is polynomial. Replacing $t,b$ in (4) by $s_i,b_i$ thus costs only $O(m\tau)$. In the common row expression the second component is a polynomial $T_i(z)$ with
$$
                T_i'(x)=\tfrac12(X^2Y f)(x,s_i,b_i).               \tag{5}
$$

Take a line in the gradient plane with unit normal $(\lambda,\mu)$. All but boundedly many neighboring rows have $|\mu-\lambda s_i|\ge c/m$, by bounded slopes when $|\lambda|$ is small and separation otherwise. On each remaining row the signed distance evaluated at the common row expression in (4) is a polynomial of bounded degree in $z$. Its derivative at $x$ has magnitude at least $cm^{-1-A}/2$. More than the degree bound many distinct $z$ with magnitude of the polynomial below $2m^{-A'}$ would contradict this by Lagrange interpolation at spacing $1/m$, differentiated at bounded $x$, for sufficiently large fixed $A'$.

Thus the $m^{-A'}$ neighborhood of every line contains only $O(a m^{o(1)}+m^{1+o(1)})$ actual gradients with multiplicity, absorbing the replacement error. This is an $o(1)$ fraction. After the first choice require the second to avoid a strip about any line through the first, then the third to avoid the strip about the line through both. Three independent uniform candidates give with probability $1-o(1)$
$$
          |\det[\, -\nabla_p F(p,q_j),1\,]_{j=1}^3|\ge m^{-2A'}.    \tag{6}
$$

**Sampling and isolated roots.** For each $p$, uniform sampling from all points hits a candidate with probability at least $a^{-1}m^{-o(1)}$. Take three independent lists of length at most $am^{o(1)}$ each, making each list succeed for any given $p$ with probability above $9/10$. First hits are uniform candidates. The probability they all exist and satisfy (6) is bounded below by a positive constant. Repeat independently $O(\log m)$ times and take a union bound over $p$.

Solve (3) without errors for $(x,y,u)$ using these three $q_j$. On the $m^{-3}$ neighborhood of the actual triple the denominators are at least $1/(2m)$ in magnitude. First and second derivatives are bounded by $m^{O(1)}$ independently of the unbounded auxiliary values. The inverse derivative norm at the center is at most $m^{O(1)}$ by (6). Multiply the residual map by this inverse derivative and subtract from the identity. The displacement at the center is at most $m^{O(1)}(\tau+\rho)$. On the ball with twice this upper bound as radius the derivative norm is at most $1/2$. This gives a nonsingular exact root there, also allowing the center itself to be a root.

Clear denominators and require them and the Jacobian determinant to be nonzero. Every real solution is isolated. Use fixed-dimensional cylindrical decomposition as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), placing the reference coordinates, auxiliary inputs and coefficients of $f$ first. Over the actual parameters the cell of the isolated root has no open interval in the three unknown coordinates. Specify each root graph by a nonzero univariate polynomial with the signs of its derivatives as in [1894, Section 3](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read). The degrees and integer coefficients are bounded and the formula has at most one solution at any other parameters too. $\square$
