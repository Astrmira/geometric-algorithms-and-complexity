# 1939　点线关联上的多项式，何时沿每条闭路抵消

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三步路](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) · [三点反解](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#main) · [闭路应用](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/contact_derivatives_and_closed_walk_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　沿两个方向微分

点 $p=(x,y)$ 与行 $i=(s,b)$ 精确关联时 $y=sx+b$。用 $(x,s,b)$ 作这张三维关联空间的坐标。给实多项式 $f(x,s,b)$，从点沿边到行时计 $f$，反向计 $-f$。记
$$
              X=\partial_x,\qquad Y=\partial_s-x\partial_b .
$$
算子 $X$ 沿固定行移动点，$Y$ 沿过固定点的线束换行。两者不交换，$YX-XY=\partial_b$。相应的平面场是接触形式 $db+x\,ds$ 的核。

**定理。** 以下三项等价。

1. 多项式满足 $X^2Yf=Y^2Xf=0$。
2. 有多项式 $h,g$ 使 $f(x,s,b)=h(x,b+sx)+g(s,b)$。
3. 在实仿射平面所有点与所有非竖直线上，任一闭游走的交错和都为零。

第 3 项只需检验六步闭游走，即三条边都不竖直的三角形。这里允许退化与回退。定理不对一张给定的有限图作此逆推。

**证明。** 第 2 项推出第 3 项，也直接推出第 1 项。反过来记 $H=Yf$。若第 1 项成立，
$$
             H=A(s,b)+xB(s,b),\qquad
             0=Y^2Xf=Y(XH+f_b)=B_s+A_b .
$$
于是存在多项式 $g(s,b)$ 满足 $g_s=A,\ g_b=-B$。例如从 $(0,0)$ 先沿 $s$ 再沿 $b$ 积分。故 $Y(f-g)=0$。换到 $(x,y,s)$，这说 $f-g$ 与 $s$ 无关，得第 2 项。

最后设六步和恒为零。对横坐标不同的两点 $p,q$，记 $F(p,q)$ 是沿它们的连线从 $p$ 到 $q$ 的两步和。取两个横坐标不同的参照点 $a,c$。当 $x_p\ne x_a$ 时令 $h(p)=F(p,a)$，当 $x_p=x_a$ 时令 $h(p)=F(p,c)+F(c,a)$。六步条件说明任一可用的其他参照点给出同样的值，从而 $F(p,q)=h(p)-h(q)$。具体地，取横坐标避开 $p,q,a,c$ 的新点 $u$，逐个用三角形把两个 $h$ 都改经 $u$ 即可。在每个点附近可固定一个与本点横坐标不同的参照点，所以 $h$ 局部光滑。于是 $f-h$ 只依赖于行，取该行上 $x=0$ 的点看出它也光滑。用第 2 项推出第 1 项时的微分，只需光滑性。$\square$

<a id="basis"></a>

## 2　可独立检验的读数

给定次数上界 $d\ge2$。在次数至多 $d$ 的多项式空间中，模掉第 2 项的子空间，可以取以下单项式为基，记作 $\mathcal B_d$。
$$
 \boxed{\quad x^r s^j b^k,\quad r+j+k\le d,\quad r\ge1,\quad
          k\ge1\ \text{或}\ (k=0,\ j>r).\quad}                    \tag{1}
$$
确实，先去掉所有与 $x$ 无关的项。点函数单项式 $x^u y^v$ 代入后最高总次项为 $x^{u+v}s^v$。这些首项互异，常数外都含 $x$，故不可能借一个行函数抵消更高次的首项。从高次往低次消去就得到 (1)。维数为
$$
       r_d=\binom{d+3}{3}-\binom{d+2}{2}
                     -\sum_{v=0}^{\lfloor d/2\rfloor}(d-2v+1)+1.
$$
$d=2$ 仅有 $xb$。在连线 $i$ 上，$(x_p-x_q)b_i=x_p y_q-x_q y_p$，故闭路和为相应点多边形的两倍有向面积，包括自交情形。$d=3$ 的五项是 $xb,x^2b,xsb,xb^2,xs^2$。

取 (1) 中任意一个最大系数模为一的实线性组合 $f$。有下界
$$
            \max(\|X^2Yf\|_\infty,\|Y^2Xf\|_\infty)\ge c_d>0 .       \tag{2}
$$
这是有限维单射在紧集上的下界，范数仍指最大系数模。可把较大的一侧换成第一侧。在对偶坐标
$$
       (\hat x,\hat y)=(s,-b),\qquad (\hat s,\hat b)=(x,-y)
$$
下，精确旗满足 $x=\hat s,\ s=\hat x,\ b=-\hat s\hat x-\hat b$，两算子对换。若按对偶的点到行方向计，另把权取负。此时次数至多 $2d$，系数仍有固定界。

在有界近似图上用同样的边权，有 $|y-sx-b|\le C\tau$ 时，每步换到对偶只费 $O_d(\tau)$。固定长度闭游走沿第 2 项的权只剩 $O_{f,d}(\tau)$。后文要证明，在主幂 $3/2$ 所需的真实早段上，(1) 中的非零组合有不同的行为。

---

<a id="english"></a>

# When a polynomial on flags cancels around every closed walk

An exact incidence between a point $p=(x,y)$ and a row $i=(s,b)$ has $y=sx+b$. Use $(x,s,b)$ as coordinates on this three-dimensional incidence space. Count a real polynomial $f(x,s,b)$ on a step from a point to a row and its negative in reverse. Write
$$
                     X=\partial_x,\qquad Y=\partial_s-x\partial_b.
$$
The first moves a point on a fixed line, the second moves a line in a fixed pencil. They satisfy $YX-XY=\partial_b$ and span the kernel of the contact form $db+x\,ds$.

**Theorem.** The following are equivalent.

1. $X^2Yf=Y^2Xf=0$.
2. There are polynomials $h,g$ with $f(x,s,b)=h(x,b+sx)+g(s,b)$.
3. On the whole affine plane with all nonvertical lines, every closed walk has zero alternating sum.

It suffices in part 3 to check six-step walks, the triangles with nonvertical sides. Degeneracies and reversals are allowed. This converse concerns the whole plane.

**Proof.** Part 2 implies parts 3 and 1 immediately. Conversely put $H=Yf$. Under part 1,
$$
         H=A(s,b)+xB(s,b),\qquad 0=Y^2Xf=Y(XH+f_b)=B_s+A_b .
$$
There is a polynomial $g$ with $g_s=A$ and $g_b=-B$, obtained by integrating from $(0,0)$ first along $s$ and then along $b$. Now $Y(f-g)=0$, so in coordinates $(x,y,s)$ the difference is independent of $s$. This proves part 2.

Suppose all six-step sums vanish. For points $p,q$ with different abscissae let $F(p,q)$ be the two-step sum via their joining line. Fix reference points $a,c$ with distinct abscissae. Put $h(p)=F(p,a)$ when $x_p\ne x_a$, and $h(p)=F(p,c)+F(c,a)$ otherwise. The triangle condition gives $F(p,q)=h(p)-h(q)$. Indeed take a new point $u$ with abscissa avoiding those of $p,q,a,c$ and use triangles to route both definitions through $u$. Locally one can keep a reference point fixed with abscissa away from the point in question, so $h$ is smooth. Then $f-h$ depends only on the row and is smooth, as seen at $x=0$ on that row. The differentiation from part 2 to part 1 requires only smoothness. $\square$

**Independent readings.** In degree at most $d\ge2$, modulo the subspace in part 2 a monomial basis $\mathcal B_d$ is
$$
        x^r s^j b^k,\quad r+j+k\le d,\quad r\ge1,\quad
                   k\ge1\ \text{or}\ (k=0,\ j>r).
$$
First discard terms independent of $x$. A point monomial $x^u y^v$ has top term $x^{u+v}s^v$ upon substitution. These are distinct and apart from the constant contain $x$, so no row function cancels a higher top term. Eliminate in decreasing degree. The dimension is
$$
       r_d=\binom{d+3}{3}-\binom{d+2}{2}
                     -\sum_{v=0}^{\lfloor d/2\rfloor}(d-2v+1)+1.
$$
For $d=2$ only $xb$ remains. On a joining line $(x_p-x_q)b_i=x_p y_q-x_q y_p$. The closed sum is twice the oriented area of the point polygon, including self-intersections. For $d=3$ the five entries are $xb,x^2b,xsb,xb^2,xs^2$.

For a linear combination $f$ in this basis of maximum absolute coefficient one,
$$
                \max(\|X^2Yf\|_\infty,\|Y^2Xf\|_\infty)\ge c_d>0 .
$$
This follows from injectivity on a compact set, using maximum coefficient norms. One can put the larger term first. In dual coordinates $(\hat x,\hat y)=(s,-b)$ and $(\hat s,\hat b)=(x,-y)$, exact flags give $x=\hat s,\ s=\hat x,\ b=-\hat s\hat x-\hat b$. The operators interchange. Negate the weight to count from dual points to dual rows. The degree is at most $2d$ with bounded coefficients.

On a bounded approximate graph with $|y-sx-b|\le C\tau$, dualization costs $O_d(\tau)$ per step. On a walk of fixed length returning to its start, a fixed weight of the form in part 2 leaves only $O_{f,d}(\tau)$. We next study nonzero combinations of the displayed basis in the early graph required by exponent $3/2$.
