# 1971　带共同方向的空间曲线乘积，参数只多算一次

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [空间曲线](1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main) · [参数锥](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有限核验](../experiments/handbook_20261223/fiber_edges_and_augmented_orders.py) · [English proof](#english)

<a id="main"></a>

## 1　直接控制实点上的多项式函数

固定 $m,B\ge1$。第 $i$ 个三元组 $Y_i$ 受两式
$$
                 P_i(Y_i)=Q_i(\theta,Y_i)=0                         \tag{1}
$$
限制，$\theta$ 是共同实数。$P_i$ 的次数 $d_i$ 和 $Q_i$ 对 $Y_i$ 的次数 $e_i$ 均在 $[1,B]$ 内，后者对每个实 $\theta$ 不变，系数为 $\theta$ 的至多 $B$ 次多项式。假定每一实 $\theta$ 下，两式关于 $Y_i$ 的最高次齐次部分在复数上互素。允许附加任意限制。

**定理。** 次数至多 $D$ 的实多项式在该参数集的限制空间维数满足
$$
       \dim V_D(\theta,Y_1,\ldots,Y_m)\le C_{B,m}(D+1)^{m+1}.       \tag{2}
$$
固定 $\theta$ 时指数可换成 $m$。不要求各条曲线不可约或光滑。特别地，即使有多条曲线都用了 [1970 式 (2)](1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main) 中的第二种方向，额外的指数也只有一。

<a id="reduce"></a>

## 2　分两次除法，每次次数只增一个常数倍

在每个三元组中单独选取实线性坐标 $(x,y,z)$，使 $P$ 中 $z^d$ 的系数是非零常数。先除掉它。令
$$
                       R(\theta,x,y)=\operatorname{Res}_z(P,Q).
$$
结式属于 $(P,Q)$，其 $x,y$ 总次数至多 $de$，$de$ 次部分是两个最高次齐次部分关于 $z$ 的结式，代入的 $z$ 次数上界分别取 $d,e$。这可从 Sylvester 行列式各项的权 $de$ 得到。因为 $P$ 首一，第二式降 $z$ 次时补零不影响非零性。由互素，最高次结式对每个实 $\theta$ 均为非零二元齐次式。结式的 $\theta$ 次数有仅依赖 $B$ 的界。

在 $(x,y)$ 平面预选 $de+1$ 个不同射影方向。按最高次结式在哪一方向非零分片，使该方向成为 $y$ 轴。于是 $R$ 的 $y^{de}$ 系数 $L(\theta)$ 在本片非零。各组选择组成的片数仅依赖 $B,m$。

对次数至多 $D$ 的多项式，先按各 $P_i$ 约去 $z_i^{d_i}$ 及以上次数。总次数不增。再按各 $R_i$ 约去 $y_i^{d_i e_i}$ 及以上次数。每个单项式的每次改写都严格降低该 $y_i$ 的次数，不增加所有三元组变量的总次数，也不再使用 $z_i$。故在本片上共同乘
$$
                          \prod_i L_i(\theta)^D
$$
就足够清去全部分母。所得多项式的 $\theta$ 次数至多 $C_{B,m}(D+1)$，各 $x_i$ 次数至多 $D$，其余 $2m$ 个变量各有固定次数上限。计数单项式得 (2)，因为在函数空间上乘以共同处处非零的函数不改变维数，分片的维数可相加。固定 $\theta$ 则无需计它的次数。$\square$

## 3　留下几个曲线点作输入

对于 [1970](1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main) 的 $t+1$ 个锚点，测试若只通过 $t-1$ 个锚点和方向 $\theta$ 使用未知数据，且关于它们是定次多项式，就能在 [1379 引理 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 取增长指数 $t$。每锥至多 $O(n/s)$ 个例外标号，锥数为 $O(s^t\log^{O(1)}(2s))$。相同结论适用于固定方向时的 $t$ 个锚点。只有一个锚点被省略、方向仍未知时，(2) 只给出 $t+1$。维数估计本身没有构造省略两个锚点后足够的测试。

---

<a id="english"></a>

# One additional parameter for an entire product of space curves

## 1. Polynomial functions on the real parameter set

Fix $m,B\ge1$. Each triple $Y_i$ satisfies
$$
                     P_i(Y_i)=Q_i(\theta,Y_i)=0
$$
with one common real $\theta$. The degrees in the triple are $1\le d_i,e_i\le B$ for every real $\theta$. The coefficients of $Q_i$ have degree at most $B$ in $\theta$. Assume that for every real $\theta$ the two leading homogeneous parts in the triple are coprime over $\mathbb C$. Additional restrictions are allowed.

**Theorem.** The dimension of the restrictions of polynomials of degree at most $D$ to this parameter set is at most $C_{B,m}(D+1)^{m+1}$. For fixed $\theta$ the exponent is $m$. The curves need not be smooth or irreducible.

## 2. Two divisions

Choose real linear coordinates $(x,y,z)$ in each triple making the coefficient of $z^d$ in $P$ nonzero, then normalize it to one. The resultant
$$
                        R(\theta,x,y)=\operatorname{Res}_z(P,Q)
$$
belongs to $(P,Q)$ and has degree at most $de$ in $x,y$. Its part of degree $de$ is the resultant of the two highest homogeneous parts, using degree bounds $d,e$ in $z$. This follows from weight $de$ in the Sylvester determinant. Padding with zeros when the second polynomial drops degree in $z$ preserves nonvanishing because the first is monic. Coprimality gives a nonzero leading binary form at every real $\theta$. The degree in $\theta$ is bounded in terms of $B$.

Choose $de+1$ different projective directions in the real $(x,y)$ plane. Split into pieces according to a direction where the leading binary form is nonzero, and make that direction the $y$ axis. The coefficient $L(\theta)$ of $y^{de}$ is then nonzero on the piece. The total number of pieces over the triples is bounded in terms of $m,B$.

Reduce first by the $P_i$ to powers of $z_i$ below $d_i$, without raising the total degree. Then reduce by the $R_i$ to powers of $y_i$ below $d_i e_i$. Each substitution strictly lowers that power of $y_i$, introduces no $z_i$, and does not increase the total degree in triple variables. Multiplying by the common denominator $\prod_i L_i(\theta)^D$ suffices. Degrees in $\theta$ are now $O_{B,m}(D+1)$, those in each $x_i$ are at most $D$, and all other degrees have fixed bounds. Counting monomials gives the theorem, since a common nonvanishing multiplier preserves dimension and dimensions can be summed over pieces. For fixed $\theta$ omit its degree factor. $\square$

## 3. Which tests fit the parameter budget

With $t+1$ anchors from [Note 1970](1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main), bounded-degree tests using just $t-1$ of them and the common direction allow growth exponent $t$ in [Note 1379, Lemma 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english). The number of cones is $O(s^t\log^{O(1)}(2s))$ with $O(n/s)$ exceptional labels per cone. With fixed direction one may use $t$ anchors. Omitting only one anchor with the direction still unknown gives exponent $t+1$ by this estimate. The dimension bound alone does not produce the required tests with two omissions.
