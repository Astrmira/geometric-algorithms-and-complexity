# 2221　一个位置取两个末行时，两个边界维数的精确长度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2175](2175_a_sharp_two_dimensional_bound_for_ordered_intersecting_spaces.md) · [2220](2220_forking_the_last_line_in_three_step_predictions.md) · [有限核验](../experiments/handbook_20261223/terminal_forks_two_triangles_and_weighted_quarter_bound.py)

<a id="main"></a>

<a id="s1"></a>

## 1　有序的空间组

用 [2220 第一节](2220_forking_the_last_line_in_three_step_predictions.md#s1) 的四个条件，要求每个 $h<k$ 都有箭头 $h\to k$。域为特征零，$u,v\ge0$ 是维数上界。令
$$
 d_*(u,v)=
 \begin{cases}
 1, & u<4\ \text{或}\ v<2,\\
 1+\lfloor u/4\rfloor, & v=2,\ u\ge4,\\
 1+\lfloor v/2\rfloor, & u=4,\ v>2,\\
 \lfloor\tfrac12\binom{u+v}{u}\rfloor, & u>4,\ v>2 .
 \end{cases}
$$

**定理。** 位置数 $t\le d_*(u,v)$。前三档在这些抽象条件下都可达到。最后一档只给上界。

若有两个位置，较早的任一个 $S$ 要碰到较晚的四个成直和的 $T$，故 $u\ge4$。较晚的 $T$ 要碰到较早的两个互不相交的 $S$，故 $v\ge2$。

<a id="s2"></a>

## 2　二维的到达空间

设 $t\ge2,\ v=2$。选第一位置三份出发空间 $A,B,C$，两两交为零。每个后来的 $T$ 恰为二维，和 $A,B$ 分别交于一条线，落在 $A\oplus B$ 中。$C\cap(A\oplus B)$ 在两边的投影均单射，故为某个 $M:L\to L'\subset B$ 的图，$L\subset A$。$T$ 必须碰到这张图，所以在 $L\oplus L$ 的表示下有
$$
              T=D(x)=\operatorname{span}((x,0),(0,x)),\quad x\ne0 .
$$
这一步同 [2175 第二节](2175_a_sharp_two_dimensional_bound_for_ordered_intersecting_spaces.md#s2)。现在同一份中有两个 $x$，它们线性无关。

从后向前，令 $W$ 为严格晚于 $h$ 的所有 $x$ 的张成，$r=\dim W$，$h\ge2$。从中取 $r$ 个原向量作基。第 $h$ 位任一份的 $S$ 必须与其 $r$ 个 $D(x)$ 各有交，故
$$
                  \dim(Y_{hc}\cap(W\oplus W))\ge r .
$$
两份 $Y$ 交为零，所以每份恰占 $r$ 维。记这一份的两个 $x$ 的张成为 $P_c$，$\dim P_c=2$。若 $\dim(P_c\cap W)=k>0$，先取 $(P_c\cap W)^{\oplus2}\subset Y_{hc}$，再选 $r-k$ 个后续原向量补成 $W$ 的基，至少占 $2k+(r-k)>r$ 维，矛盾。因此 $P_c$ 模 $W$ 仍为二维。

在 $(W+P_c+P_d)^{\oplus2}$ 中，两份 $Y_{hc},Y_{hd}$ 各自至少占 $r+4$ 维，故
$$
                   \dim(W+P_c+P_d)\ge r+4 .
$$
每向前一位，张成的维数至少增加四。于是 $4(t-1)\le\dim L\le u$。这里需要同一份两条末行与该份的出发空间一起保持横截。

<a id="s3"></a>

## 3　四维的出发空间

设 $t\ge2,\ u=4$。在最后位置选五个 $T_{tc1}$，记为 $B_1,\ldots,B_5$，任意四个直和。任一较早的 $S$ 恰为四维，是与 $B_1,\ldots,B_4$ 的四条交线的直和。$B_5\cap\bigoplus_{j=1}^4 B_j$ 到各 $B_j$ 的投影均单射，否则与任意四个直和矛盾。记这份交空间为 $L$，将四个投影像分别识别为 $L$。由于 $S$ 还要碰到 $B_5$，交线上的一个非零向量在前四项中分量均非零，故
$$
                     S=\langle x\rangle^{\oplus4}\subset L^{\oplus4}
$$
对某个非零 $x$ 成立。

从前向后，在位置 $h<t$ 令 $W$ 为严格早于 $h$ 的所有 $x$ 的张成，$r=\dim W$。每份 $Y_{hc}$ 中的两个 $T$ 各自与一组 $r$ 个早期出发空间相交，这些空间成直和，两个 $T$ 也成直和。因此
$$
                    \dim(Y_{hc}\cap W^{\oplus4})\ge2r .
$$
两份 $Y$ 相交为零，故每份恰占 $2r$ 维。若本份的 $x_c\in W$，先用本份的 $S$，再由 $r-1$ 个早期向量补基，得 $4+2(r-1)>2r$，矛盾。两份 $Y$ 在 $(W+\langle x_c,x_d\rangle)^{\oplus4}$ 中各至少占 $2r+4$ 维，因此 $x_c,x_d$ 模 $W$ 仍独立。逐位至少增加二，得 $2(t-1)\le\dim L\le v$。

<a id="s4"></a>

## 4　一般维数一次取两行两列

每个位置取两份 $c=1,2$，各只取第一个 $T$。可给各个空间补互不相同的私有方向，使维数恰为 $u,v$。把环境空间线性投影到 $u+v$ 维。用 $S$ 的基作前 $u$ 列，$T$ 的基作末 $v$ 列，取行列式，得到每个位置对应两行两列的 $2t$ 阶矩阵。不同位置的上三角块全为零。

每个对角块作为投影系数的多项式可以可逆。若某份的 $S,T$ 有交，相应对角元恒零，而两项交叉元可以同时非零，因为来自两份的空间相交为零。若两份内各自也无交，四个空间成直和，故可独立指定它们的像。使两份的 $S,T$ 分别互补，并让第二份的 $T$ 含第一份 $S$ 的一条线即可。因域无限，能同时取全部对角块可逆的投影。矩阵秩为 $2t$，但它经第 $u$ 外幂与其对偶的配对分解，秩至多 $\binom{u+v}u$。得到最后一档。

<a id="s5"></a>

## 5　前两种非平凡边界都能取等

更一般地令 $a=\lfloor u/4\rfloor,\ b=\lfloor v/2\rfloor$。取 $a+b$ 个独立块，每块为 $K^4\otimes K^2$。所有 $a$ 元子集 $A$ 各给一个位置。选互不相同的直线 $l_c\subset K^2$，以及任意四条成直和的直线 $q_{ce}\subset K^4$，$e=1,2$。后者可取互异参数 $z$ 的 $(1,z,z^2,z^3)$ 的张成。
$$
 S_{Ac}=\bigoplus_{j\in A} K^4\otimes l_c,\qquad
 T_{Ace}=\bigoplus_{j\notin A} q_{ce}\otimes K^2.
$$
同一位置的两份 $Y$ 在每块交为零，两条末行的 $T$ 也满足要求。不同位置 $A,B$ 在任一 $j\in A\setminus B$ 都有非零交线，反向同样。因此可有 $\binom{a+b}a$ 个位置，在 $a=1$ 或 $b=1$ 时已达到相应边界的上限。一般维数尚有差距。这些空间没有给出三步预测方案。
