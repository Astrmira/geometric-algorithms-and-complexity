# 1314　两个标量方程迫使整束行服从同一个平面射影变换

2026-12-24 UTC · 手册第 2 问 · [联合求值秩](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　由按行相容得到整束相容

采用 1313 的两份复射影点列与逐行射影对应。再假定两边的支撑直线均按行互异。记最小点度为 $k$，最短行长为 $l$，选任意让给定点落在有限位置的两份仿射图。以下求值空间为 1313 的 $\mathcal V_r$。

**定理。** 若整数 $r\ge1$ 满足
$$
       k>\max(3,2r),\qquad l>4r+2,\qquad
                  \dim\mathcal V_r<\binom{r+3}3 ,                   \tag{1}
$$
则存在一个可逆平面射影变换 $A$ 和非空的标号集 $U$。记 $V$ 为所有与 $U$ 相邻的行。有：

1. $V$ 中每行的逐点对应都由 $A$ 实现，每行至多 $4r$ 项不在 $U$。
2. 逐行射影同构不等于 $A$ 在该行上的限制时，该行至多两个标号满足 $A(P_v)=P'_v$。

允许有完全相符的行不在 $V$ 中。结论不要求两份实现的横序或实结构相同。

<a id="relation"></a>

## 2　两个同时可解的坐标

在第一份图写点坐标为 $p=(x,y)$，在第二份写 $p'=(x',y')$。对每个复数 $\lambda$，将三元总次数至多 $r$ 的多项式代入 $(x,y,x'+\lambda y')$。由 (1)，有非零多项式 $F(X,Y,Z)$ 在全体标号上为零。选总次数最小的一份。

$F$ 必须含 $Z$。否则支撑线上有超过 $r$ 个不同点使之为零，故每条支撑线都整除 $F$，而通过任一点的不同支撑线就超过 $r$ 条。由特征零及最小性，$F_Z$ 在至少一个标号上非零。取多于标号数的不同 $\lambda$，有两份 $F_1,F_2$ 在同一标号 $p_0$ 对各自末变量的导数均非零，且相应的两个线性式 $L_j(p')=x'+\lambda_j y'$ 独立。隐函数定理因此给出 $p_0$ 邻域的解析映射 $f$，满足
$$
              f(p_0)=p'_0,\qquad F_j(p,L_j(f(p)))=0
                                  \quad (j=1,2).                   \tag{2}
$$

对任意一行，用 $p=a+tv$ 参数化其第一条直线，第二条直线的对应点为向量一次式除以同一个一次式。每个 $F_j$ 代入后，乘分母的 $r$ 次方是次数至多 $2r$ 的多项式。该行有多于 $2r$ 个不同零点，所以两关系在整行上作为有理恒等式成立。由局部唯一性，通过 $p_0$ 的每条行都在其附近与 $f$ 一致。

<a id="jet"></a>

## 3　一次与二次导数决定直线上的射影同构

$M=Df(p_0)$ 可逆。沿每条入射行的导数非零，且不同支撑线被送往过 $p'_0$ 的不同支撑线，故秩为二。对 $Q(v)=M^{-1}D^2f(p_0)[v,v]$，二元齐次三次式
$$
                            \det(v,Q(v))
$$
在至少 $k>3$ 个方向上为零，故恒为零。于是 $Q(v)=\ell(v)v$，其中 $\ell$ 是线性式。这由两个变量互素直接得到。

在以 $p_0,p'_0$ 为原点的两份图中，
$$
                   A(p_0+v)=p'_0+\frac{Mv}{1-\ell(v)/2}             \tag{3}
$$
是可逆射影变换。在每个入射方向上，局部对应的一元分式具有形式 $p'_0+t Mv/(1+ct)$。比较二阶导数得 $c=-\ell(v)/2$。故 (3) 在整束行上与原对应完全一致。

<a id="next"></a>

## 4　一次通过，继续传播

将 (3) 代入 (2)，乘共同分母的 $r$ 次幂，各得一个总次数至多 $2r$ 的二元多项式。它们在过 $p_0$ 的至少 $k>2r$ 条直线上恒为零，故在全平面恒为零。

将所有满足 $A(p)=p'$ 且两份 $F_{j,Z}(p,L_j(p'))$ 都非零的标号放进 $U$。它包含 $p_0$。在每个这样的点，由隐函数唯一性和整行恒等式，经过它的每条行的射影对应就是 $A$ 的限制。沿其中任一条行，两份末变量导数乘各自分母适当幂后都是次数至多 $2r$ 的一元多项式，且在这个点处不为零。故至多 $4r$ 项不在 $U$。

沿任意一条行，三个不同对应点唯一决定两条线之间的射影同构，所以与 $A$ 不相符的行至多有两个相符标号。完全相符但不经过 $U$ 的行不需要满足第一项的例外界。$\square$

<a id="english"></a>

## English proof

For the two configurations of 1313 assume also that the supporting lines are distinct on each side. Work in affine charts finite on all the labelled points. If (1) holds there are an invertible plane projectivity $A$ and a nonempty set $U$ of matching labels with the following properties. Every row meeting $U$ agrees with $A$ on the entire row and contains at most $4r$ labels outside $U$. Every row whose projectivity differs from the restriction of $A$ has at most two matches. A matching row disjoint from $U$ is allowed.

For each complex $\lambda$, evaluate polynomials in three variables of total degree at most $r$ at $(x,y,x'+\lambda y')$. By the dimension assumption a nonzero polynomial vanishes on all labels. Choose one of least total degree. It must involve the last variable since otherwise it vanishes on each supporting line by the row size, and more than $r$ distinct lines divide it. Its derivative in the last variable is nonzero at some label by minimality and characteristic zero. Using more choices of $\lambda$ than labels gives two equations $F_1,F_2$ with independent linear forms $L_j(p')=x'+\lambda_j y'$ and both derivatives nonzero at one label $p_0$. The implicit function theorem yields (2) near it.

On any supporting line the first point is affine linear in a parameter and its image under the prescribed row projectivity is affine linear divided by affine linear. Clearing the denominator to power $r$ gives polynomials of degree at most $2r$. Thus both relations hold identically on the row correspondence. By local uniqueness, $f$ agrees with all the row maps through $p_0$ in a neighborhood there.

The matrix $M=Df(p_0)$ is invertible since the derivatives along two different incident lines are nonzero in distinct image directions. For $Q(v)=M^{-1}D^2 f(p_0)[v,v]$, the cubic $\det(v,Q(v))$ vanishes in more than three directions, hence identically. Coprimality of the two variables gives $Q(v)=\ell(v)v$ for a linear form $\ell$. Formula (3) defines an invertible projectivity. A row map locally has form $p'_0+t Mv/(1+ct)$, so the second derivative forces $c=-\ell(v)/2$. This proves equality on the whole pencil.

Substitute $A$ in (2) and clear the denominator to power $r$. The resulting polynomials have degree at most $2r$ and vanish on more than $2r$ lines. Thus they vanish identically in the plane. Let $U$ consist of all matches where both last-variable derivatives are nonzero. The same uniqueness argument forces every incident row to agree with $A$. On such a row the two derivatives have numerators of degree at most $2r$ and neither is identically zero. Thus at most $4r$ labels lie outside $U$. Finally a row with at least three matches agrees with $A$ by uniqueness of a projectivity on the line. It need not itself meet $U$. $\square$
