# 1167　同一次放松不等式的次序，每条直线上的凸包交段只变对数次

2026-12-24 UTC · [向外分层](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md#outer) · [凸包判别](1166_routing_a_convex_hull_query_through_two_separator_sections.md#main) · [English proof](#english)

<a id="main"></a>

## 1　放松一岸的约束

在固定环境维数 $d$ 中，取一只有界单形 $W_A$，允许位于较低维的仿射包中。在该仿射包中给 $n$ 个闭半空间 $H_i^-$，令
$$
     A(S)=W_A\cap\bigcap_{i\in S}H_i^-,
        \qquad K(S)=\operatorname{conv}(A(S)\cup B).
$$
$A([n])$ 非空。$B$ 为固定紧凸多胞体或空集。设 $N\ge2+n+v(B)$，$v$ 表示顶点数。

**定理 1。** 存在删除这 $n$ 个半空间的一个排列，使对所有直线 $L$ 同时成立，从 $S=[n]$ 每次删一位直到空集的过程中
$$
            \#\{\text{使 }K(S)\cap L\text{ 改变的步}\}
                                \le C_d\log N .                  \tag{1}
$$
只看整条交段，包括由空变非空。对随机次序，失败概率还可压到任意预定的 $N^{-c}$，只改变常数。

<a id="basis"></a>

## 2　给定剩余表，最多常数位能改变交段

若 $B$ 非空，用 $(t,y)$ 表示取自 $A$ 一岸的系数和乘以该系数的坐标。写 $x=y+z$，要求
$$
           0\le t\le1,\qquad y\in tW_A,\qquad
           z\in(1-t)B,\qquad x\in L .
$$
这些是凸约束，在 $t=0,1$ 仍按紧凸体的缩放定义。对 $H_i^-=\{a_i\cdot x\le h_i\}$ 再加线性约束 $a_i\cdot y\le t h_i$。若 $B$ 为空，只用 $t=1,z=0$。沿 $L$ 的仿射坐标记为 $w(x)$。这些约束的可行投影正是交段。

若无解，Helly 定理保证只需常数个 $S$ 中的约束便可使系统无解，计全部固定约束为同一个凸集。若交段非空且端点值为 $a\le b$，分别加上 $w(x)<a$ 和 $w(x)>b$。对这两个不可行系统分别取常数个约束。严格半空间也可用有限形式的 Helly 定理。保留两表的并即可保持两个端点。因此，无论是哪一种情形，能单独删除并改变交段的标号至多 $c_d$ 个。

<a id="tail"></a>

## 3　逐步条件概率

剩余 $j$ 位时，给定此前所有删除，下一步改变交段的概率至多 $\min(1,c_d/j)$。记改变次数为 $Z_L$。由条件期望逐步迭代，
$$
       \mathbb E e^{Z_L}
        \le\prod_{j=1}^n(1+(e-1)c_d/j)\le N^{C'_d}.
$$
故对一条固定直线有 $\Pr(Z_L\ge t)\le N^{C'_d}e^{-t}$。无需不同层独立。

<a id="lines"></a>

## 4　一次照顾全部直线

任意 $A(S)$ 的顶点都能由至多 $d$ 道不等式的边界及固定仿射包确定，包括 $W_A$ 的面。将这些候选点与 $B$ 的顶点并在一起得到至多 $N^{O_d(1)}$ 个点。每个 $K(S)$ 都是这些点的某一子集的凸包，即其所含的候选单形的并。按 Carathéodory 定理只需列出至多 $d+1$ 个仿射独立点的凸包，允许所有低维单形。整个候选单形表仍为多项式长度。

每只候选单形可用常数个固定线性等式和不等式表示。对 $x=x_0+\tau v$，$v\ne0$，将等式也写成两条不等式，每条变成
$$
                      \gamma(x_0)+\tau\omega(v)\ge0 .
$$
只须知道所有 $\gamma,\omega$ 及所有两两式 $\gamma_i\omega_j-\gamma_j\omega_i$ 的符号，就知道每只候选单形在线上的交区间是否为空和全部端点的相对次序，包括重合。因而也知道对每个 $S$ 及每个 $i\in S$，交段是否会在删去 $i$ 后改变。用 $x_0,v$ 的次数至多二的单项式作新坐标，这些符号由固定维数中的多项式张超平面的排列给出。包括零符号在内，只有 $N^{O_d(1)}$ 个可能的表。

现在在每个实际出现的表中任取一条代表直线。对这些代表用第 3 节的尾界并取并集，即得 (1)。这里没有对指数多个子集逐个作概率合并。$\square$

<a id="application"></a>

## 5　每次变化只需一只旧面作扣除

若放松的是 $H_i^-$，令 $A_+=A(S\setminus\{i\})$，$A_-=A(S)$，新增侧闭块 $D=A_+\cap H_i^+$，$F=A_+\cap H_i$。沿用 $J(X,Y)=\operatorname{conv}(X\cup Y)$，则
$$
                J(A_+,B)\setminus J(A_-,B)
                       =J(D,B)\setminus J(F,B).                 \tag{2}
$$
因为 $A_+=D\cup A_-$，且两个凸包的交恰为 $J(F,B)$。后一结论把两种表示在带系数坐标中插值，第一岸必经过 $F$，或系数为零，见 1166。空侧、冗余不等式及 $B=\varnothing$ 也符合该式。

<a id="english"></a>

## English proof

A line interval in a join is the projection of a bounded-dimensional convex feasibility problem in perspective coordinates. Helly's theorem certifies emptiness, or certifies both endpoints by excluding each of the two strict exterior rays. Only constantly many single deletions can change it. Uniform random deletion therefore gives an exponential moment bounded by a fixed power of $N$.

All vertices of all subproblems come from a polynomial list. The simplices on this list have only polynomially many possible interval endpoint orders on lines. Indeed all comparisons are signs of polynomials of degree at most two in the line parameters, and linearization uses fixed dimension. A union bound proves (1) for one order. The exact difference formula (2) follows by interpolating representations across the released constraint.
