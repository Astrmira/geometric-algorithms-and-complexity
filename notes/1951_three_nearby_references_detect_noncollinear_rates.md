# 1951　用三个近邻检出同一行上不共线的变化率

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三点反解](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#read) · [区间内的组数](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) · [相容性](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) · [有限核验](../experiments/handbook_20261223/reversible_marks_and_changing_polynomial_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　逐面旗改变传递公式

在 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 的主幂 $3/2$ 早图中，取任意 $m^{4-o(1)}$ 面旗。沿用其[短公式与合格门槛](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read)，$D=m^{o(1)}$。称 $\exp(MD^{O(1)})$ 以内为温和上界，其倒数为温和下界，常数一致。固定维数 $k\ge1$，点和行分别给任意标记 $u_p,v_i\in\mathbb R^k$。每面旗 $e=(p,i)$ 各选两个短单值公式
$$
             u=F_e(x,s,b,v),\qquad v=G_e(x,s,b,u).                 \tag{1}
$$
允许全图共用固定个任意实参数。假设如下。

* 在真实输入附近，两式关于最后一项局部互逆。具体地，在各自真实输入为中心、半径有温和下界的开球内为 $C^2$，一、二阶导数有温和上界。在这些邻域里正逆复合有定义时为恒等。真实输入用 $(x_p,s_i,b_i)$ 与对应的真实标记。
* 在各自真实输入的输出与对端真实标记相差可忽略。不要求标记的大小有界。只要求上述所选分支的性质。

令 $X=\partial_x,\ Y=\partial_s-x\partial_b$。在各自真实输入记
$$
                    R_e=XF_e,\qquad T_e=YG_e .                    \tag{2}
$$
取固定横格长度 $m^{-5/8}$，写 $A=m^{3/8}$。三相异点 $p,q,r$ 取自同一行 $i$ 的同一横格。记
$$
       \Delta_{ipqr}=(x_p-x_r)(T_{qi}-T_{pi})
                       -(x_p-x_q)(T_{ri}-T_{pi}).
$$

**定理。** 对任一固定温和下界 $\ell$，$\|\Delta_{ipqr}\|\ge\ell$ 的有序组数至多 $m^{4-\sigma} A^2$，其中 $\sigma>0$ 固定。同样的结论适用于同一点同一斜率格，以 $(s_i,R_{pi})$ 取代 $(x_p,T_{pi})$。后者用 [1949 的对偶](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 并交换 $F,G$，因对偶的 $Y$ 拉回即 $X$。近似关联引起的可忽略误差可吸收到下界的一半。

这是对任意逐旗换式的结论。没有要求各条行或各个格使用同一函数。

<a id="diff"></a>

## 2　参照点不动，移动待求点

**证明。** 假如有 $m^{4-o(1)} A^2$ 个违例。固定 $p=(x,y)$，给定沿行 $i$ 到达的 $q=(z,w)\ne p$。由 $p,q$ 定
$$
       t=(y-w)/(x-z),\qquad l=w-tz,\qquad
       W_q(p)=F_{pi}(x,t,l,G_{qi}(z,t,l,u_q)).
$$
在真实输入 $t=s_i+O(m\tau)$，$l=b_i+O(m\tau)$，$W_q(p)=u_p$ 至可忽略误差。相同 $q$ 不可能来自两条邻行，因为斜率间距至少 $1/m$。作为 $p$ 的函数，$W_q$ 在半径有温和下界的邻域有温和的一、二阶导数界。

下面的等式以 $\simeq$ 表示相差可忽略。在真实 $p$ 处
$$
  dW_q\simeq R_{pi}\,dx+
        \left(F_{pi,b}+F_{pi,v}\frac{T_{qi}-T_{pi}}{x-z}\right)
                                               (dy-s_i\,dx).      \tag{3}
$$
确实 $dl=-z\,dt,\ dt=(dy-t\,dx)/(x-z)$，而微分局部逆关系给 $YF_{pi}\simeq-F_{pi,v}T_{pi}$。真实输入的替换只用二阶界。矩阵 $F_{pi,v}$ 的最小奇异值有温和下界，由逆式的一阶界即得。故若 $(p,q,r)$ 违例，两个 (3) 的括号之差的范数有温和下界。

<a id="sample"></a>

## 3　同一批参照点供整个小块使用

每点至多有 $O(m)$ 条行，同行同格至多 $O(A)$ 点。按点和行先后舍去计数过低的项，可留 $m^{3-o(1)}$ 个点 $p$，每点有 $m^{1-o(1)}$ 条行各给至少 $A^2m^{-o(1)}$ 对违例。具体地，若总数至少 $m^4A^2/K$ 且顶点数至多 $K m^3$，可依次丢弃总数小于 $mA^2/K^3$ 的点和在这些点上少于 $A^2/K^5$ 的行，取 $K=m^{o(1)}$ 足够大。

对任意单位向量 $d=(d_x,d_y)$ 和任意目标向量 $h$，至少有 $m A m^{-o(1)}$ 个不同的候选 $q$ 满足
$$
                        \|(dW_q)d-h\|\ge\ell'                     \tag{4}
$$
其中 $\ell'$ 为统一温和下界。除 $O(1)$ 条行外 $|d_y-s_i d_x|\gtrsim 1/m$，由斜率间距和有界性即得。每对违例至少给一个满足 (4) 的点，每个点至多计入 $O(A)$ 对。

在每个横格再按纵长 $A/m$ 分格。处于一个纵格的 $p$ 只需相邻常数格内的 $q$，由斜率有界即得。球计数给合并后的候选池至多 $m^{1+o(1)} A^2$ 点。对该块独立作三次抽样，每次取 $A m^{o(1)}$ 个池内点。先使第一份命中任意候选 $q_1$。第二份用 (4) 对 $d=(1,0),h=(dW_{q_1})d$ 取 $q_2$。在 $d(W_{q_2}-W_{q_1})$ 中选一个行向量 $w_2$，其长度有温和下界。第三份在垂直于 $w_2$ 的单位方向上再用 (4)，目标仍由 $q_1$ 给出，得 $q_3$ 和 $d(W_{q_3}-W_{q_1})$ 的一行 $w_3$，使
$$
                           |\det(w_2,w_3)|\ge\ell''                \tag{5}
$$
有温和下界。每次条件成功概率可取至少 $9/10$。重复 $O(\log m)$ 次后由并集界，每块一份 $A m^{o(1)}$ 的清单可同时供其全部所选 $p$ 使用。这里只抽样坐标与标记，所走的行无需存储。

<a id="read"></a>

## 4　两个方程读两坐标

用 (5) 选出的两个分量，将 $W_{q_j}-W_{q_1}$ 相应分量置零。一、二阶导数和中心雅可比逆有温和上界，中心残差可忽略。以中心雅可比逆左乘方程再从恒等映射减去，在半径为中心位移两倍的小闭球上是压缩映射。中心已为解时直接取它。由此有可忽略距离内的非奇异根。

孤立根可由短单值公式选出。要求解处各函数局部 $C^1$、分母非零且雅可比可逆，再按 [1944 第 1 节](1944_controlled_charts_and_values_at_small_gradients.md#main) 将参数放在前面作柱状分解。固定参数后解集离散，故输出各层都是根层。逐次选其实际根和导数符号即可。无需估计全部根的个数。

每个小块把三个参照点的坐标和标记合并成一组，组数至多
$$
                 A^3m^{o(1)}=m^{9/8+o(1)},\qquad
                 (A^2m)^{2/3}=m^{7/6}.
$$
两指数相差 $1/24$。每个选中的 $p$ 仍有 $m^{1-o(1)}$ 面旗。对 $B=m$ 的这些块应用 [1949 推论第一项](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read)，取 $\delta=1/48$，矛盾。$\square$

---

<a id="english"></a>

# Three nearby references detect noncollinear rates on a row

Take any $m^{4-o(1)}$ flags in the early graph of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english) under exponent $3/2$, with its sequence budget and $D=m^{o(1)}$. A moderate upper bound means $\exp(MD^{O(1)})$ and a moderate lower bound its reciprocal, uniformly. Points and rows have arbitrary marks $u_p,v_i\in\mathbb R^k$ for fixed $k\ge1$. Each flag $e=(p,i)$ selects its own short single-valued maps
$$
             u=F_e(x,s,b,v),\qquad v=G_e(x,s,b,u).
$$
A fixed number of real parameters are common to the entire graph. In balls about the true inputs of radii with a moderate lower bound the maps are $C^2$ with moderate first and second derivative bounds, locally inverse in the mark wherever the compositions in these neighborhoods are defined. At true inputs $(x_p,s_i,b_i)$ with the respective marks they give the opposite marks with negligible error. Mark sizes are unrestricted.

Write $X=\partial_x,Y=\partial_s-x\partial_b,R_e=XF_e,T_e=YG_e$ at the respective true inputs. Set $A=m^{3/8}$. For distinct points $p,q,r$ of row $i$ in one abscissa interval of length $A/m$ set
$$
       \Delta_{ipqr}=(x_p-x_r)(T_{qi}-T_{pi})
                       -(x_p-x_q)(T_{ri}-T_{pi}).
$$
**Theorem.** For any fixed moderate lower bound $\ell$, the number of ordered choices with $\|\Delta_{ipqr}\|\ge\ell$ is at most $m^{4-\sigma}A^2$ for some fixed $\sigma>0$. The same holds for $(s_i,R_{pi})$ in one slope interval at a point. Indeed duality in 1949 exchanges the two maps and the dual $Y$ pulls back to $X$, up to negligible evaluation errors absorbed by halving the cutoff.

**Proof.** Otherwise on a subsequence there are $m^{4-o(1)}A^2$ violations. At $p=(x,y)$ keep a reference $q=(z,w)$ fixed, reached along row $i$. Put
$$
       t=(y-w)/(x-z),\qquad l=w-tz,\qquad
       W_q(p)=F_{pi}(x,t,l,G_{qi}(z,t,l,u_q)).
$$
Then $t=s_i+O(m\tau),l=b_i+O(m\tau)$, so $W_q(p)$ differs negligibly from $u_p$. Each $q$ is reached along only one row by slope separation. The first two derivatives in $p$ have moderate bounds on a neighborhood of moderately bounded below radius. Up to negligible errors,
$$
 dW_q\simeq R_{pi}\,dx+
        \left(F_{pi,b}+F_{pi,v}\frac{T_{qi}-T_{pi}}{x-z}\right)
                                               (dy-s_i\,dx).
$$
Use $dl=-z\,dt,\ dt=(dy-t\,dx)/(x-z)$ and $YF_{pi}\simeq-F_{pi,v}T_{pi}$ from the local inverse. The inverse derivative bound gives a moderate lower bound on the least singular value of $F_{pi,v}$. For each violation the two parenthesized vectors therefore differ by at least a moderate lower bound.

By the degree and separation bounds, keep $m^{3-o(1)}$ points each with $m^{1-o(1)}$ rows giving $A^2m^{-o(1)}$ violations apiece. Explicitly for a lower count $m^4 A^2/K$ and at most $Km^3$ points, discard points below $mA^2/K^3$ and then rows at these points below $A^2/K^5$ with sufficiently large $K=m^{o(1)}$. For any unit $d$ and any vector $h$, at least $mA m^{-o(1)}$ distinct $q$ satisfy $\|(dW_q)d-h\|\ge\ell'$ for a uniform moderate lower bound. Indeed $|d_y-s_i d_x|\gtrsim1/m$ off boundedly many rows. Each violating pair contributes at least one such point, charged at most $O(A)$ times.

Subdivide each abscissa interval vertically at the same length. For $p$ in one box only boundedly many neighboring boxes are needed. Their pool has at most $m^{1+o(1)}A^2$ points by the ball estimate. Use three independent lists of $A m^{o(1)}$ uniform samples. First hit any candidate $q_1$. In the second use the preceding estimate with $d=(1,0)$ and $h=(dW_{q_1})d$. Select $q_2$ and a row $w_2$ of $d(W_{q_2}-W_{q_1})$ with moderately bounded below length. In the third use a unit direction perpendicular to $w_2$ and again the target from $q_1$. This gives $q_3$ and a row $w_3$ of $d(W_{q_3}-W_{q_1})$ such that $|\det(w_2,w_3)|$ has a moderate lower bound. Each conditional hit probability can exceed $9/10$. Repeating $O(\log m)$ times and taking a union bound gives one list per box serving all selected points.

Set the selected components of $W_{q_j}-W_{q_1}$ to zero. Moderate derivative and inverse Jacobian bounds and negligible residuals give a nonsingular root at negligible distance. Subtract the equations multiplied by the central inverse Jacobian from the identity and use contraction on the ball of twice the central displacement, taking the center if already a root. Require local $C^1$ regularity, nonzero denominators and nonsingularity at the solution. For fixed parameters this solution set is discrete. Parameter-first cylindrical decomposition as in [1944](1944_controlled_charts_and_values_at_small_gradients.md#english) selects the actual isolated root by short root sections and derivative signs.

Group the three reference coordinates and marks. The list size is at most $A^3m^{o(1)}=m^{9/8+o(1)}$ per box, while $(A^2m)^{2/3}=m^{7/6}$. The difference is $1/24$. The selected points retain $m^{1-o(1)}$ flags each. Apply the first reading consequence of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english) for $B=m,\delta=1/48$ to obtain a contradiction. $\square$
