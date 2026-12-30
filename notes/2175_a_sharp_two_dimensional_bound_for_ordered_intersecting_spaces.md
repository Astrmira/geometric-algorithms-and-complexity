# 2175　同一位置取三份，按顺序要求有交时可以排多长

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) · [2174](2174_directed_intersections_of_gradient_spaces_on_a_single_row.md) · [有限核验](../experiments/handbook_20261223/ordered_gradient_spaces_and_stationary_walks.py)

<a id="main"></a>

<a id="s1"></a>

## 1　有限子空间问题

在任意特征零域上，给 $t$ 个位置，每个位置有三份子空间对
$$
               (S_{ha},T_{ha}),\qquad 1\le h\le t,\quad 1\le a\le3 .
$$
设 $\dim S_{ha}\le u,\ \dim T_{ha}\le v$，且
$$
\begin{split}
   (S_{ha}+T_{ha})\cap(S_{hb}+T_{hb})&=0\qquad(a\ne b),\\
                         S_{ha}\cap T_{kb}&\ne0\qquad(h<k)
                                                  \quad\text{对所有 }a,b.
\end{split}                                                     \tag{1}
$$
同一份内允许有交。写
$$
 \mathcal D(u,v)=\begin{cases}
      1 & \min(u,v)\le1,\\
      1+\lfloor\max(u,v)/2\rfloor & \min(u,v)=2,\\
      \binom{u+v}u-4 & \min(u,v)\ge3.
 \end{cases}
$$
**定理。** $t\le\mathcal D(u,v)$。前两档都可达到。第二档里 $\max(u,v)=4$ 时只允许三个位置。

若 $t\ge2$，每个 $S_{1a}$ 至少要碰到两个互不相交的末位空间，维数至少为二。末位同理。一般的二项式界只用两份。取 $S_{h1},T_{h2}$ 作对，给它们各补私有方向到维数 $u,v$，再投影到 $u+v$ 维，保持每个对角和空间上的单射。有限多个行列式同时非零可由无穷域选取。用两边基的外积作向量，楔乘得到一个对角非零、上三角非对角项全零的方阵。因此第一组 $u$ 次外积线性无关，个数至多 $\binom{u+v}u$。

再用首尾各三份节省四维。设 $t\ge2,\ u,v\ge3$。首位三份 $S$ 与末位三份 $T$ 全部纳入上述补维和投影，要求首位三者中任两者的和、末位三者中任两者的和都达到投影所允许的最大维数。这只多了有限多个非零子式要求。首位三个外积线性无关。事实上任两子空间的交余维至少为二，两个外积取非平凡线性组合不可能仍是单一外积。先提出交的基，在商空间得到两个不交的 $k$ 维空间，$k\ge2$。用 $k-1$ 个线性泛函收缩，结果的张成包含这两个空间，超过单一外积允许的 $k$ 维。末位同理。

首位三份和中间各一份 $S$ 的外积共 $t+1$ 项，仍线性无关。若有关系，取最后一个有非零系数的中间位置，用它的对角 $T$ 检验即得矛盾，再用首位独立性。这些外积与末位三个独立的 $T$ 外积楔乘都为零。由互补外幂配对非退化，$t+1+3\le\binom{u+v}u$。

<a id="s2"></a>

## 2　当一边是二维时

交换 $S,T$ 并倒序不改变问题。令 $v=2,\ u\ge2$，设 $t>1$。第一位置的三份出发空间记为 $A,B,C$，两两交为零。其后任一 $T$ 都是二维，分别与 $A,B$ 交于一条一维空间，因此落在 $A\oplus B$ 内。$C\cap(A\oplus B)$ 对两个分量的投影均单射，故是某个同构 $M:L\to L'\subset B$ 的图，$L\subset A$。$T$ 还须与这张图有交，因此存在 $0\ne x\in L$，使
$$
                    T=\operatorname{span}((x,0),(0,Mx)).
$$
将这块空间识别成 $L\oplus L$，记该平面为 $D(x)$。同一位置的三份对应三个互不成比例的 $x$。

记 $L_h$ 为第 $h$ 至第 $t$ 位全部 $x$ 的张成，$2\le h\le t$，另记 $L_{t+1}=0$。下面证明
$$
                        \dim L_h-\dim L_{h+1}\ge2 .               \tag{2}
$$
置 $W=L_{h+1}, r=\dim W$。对第 $h$ 位每一份，写 $Y_a=S_{ha}+T_{ha}$。从后续位置选 $r$ 个 $x$ 作 $W$ 的基。各 $S_{ha}$ 都与这 $r$ 个 $D(x)$ 有交，它们是直和，因此
$$
                       \dim(Y_a\cap(W\oplus W))\ge r.
$$
因任意两份 $Y_a$ 交为零，各处必须恰好为 $r$。本位的 $x_a$ 不可能在 $W$ 中。否则把 $D(x_a)\subset Y_a$ 放入，再从后续向量选 $r-1$ 个补成 $W$ 的基，便得至少 $2+(r-1)=r+1$ 维。

若 $x_1,x_2$ 模 $W$ 共线，则在
$(W+\langle x_1\rangle)\oplus(W+\langle x_1\rangle)$
中，$Y_1,Y_2$ 各至少占 $r+2$ 维，总共超过 $2r+2$ 维，矛盾。这就证明 (2)，也适用于 $r=0$。于是 $2(t-1)\le\dim L_2\le u$。

<a id="s3"></a>

## 3　抽象条件下的紧例

取 $t=1+\lfloor u/2\rfloor$。给每个 $2\le k\le t$ 一个独立四维块 $E_k=K^2\otimes K^2$。选三条不同的一维空间 $l_a\subset K^2$，置
$$
        T_{ka}=K^2\otimes l_a\ \text{放在 }E_k,\quad T_{1a}=0,\qquad
        S_{ha}=\bigoplus_{k>h}(l_a\otimes K^2)\ \text{放在相应 }E_k .
$$
同一位置的两份在每个块都交为零。$h<k$ 时，$S_{ha}$ 和 $T_{kb}$ 在第 $k$ 块共用 $l_a\otimes l_b$。出发空间维数最多 $2(t-1)$。第一档取一个位置和全零空间即可。这些例子只实现 (1)，不声称能在实际点线表上产生。

对更高维可取 $r=\lfloor u/2\rfloor,s=\lfloor v/2\rfloor$，用 $r+s$ 个四维块。位置由所有 $r$ 元子集 $A$ 标号。第 $a$ 份出发空间在 $A$ 的各块用 $l_a\otimes K^2$，到达空间在补集各块用 $K^2\otimes l_a$。不同 $A,B$ 有 $A\setminus B\ne\varnothing$，故两个方向都满足交条件。得到 $\binom{r+s}r$ 个位置。一般上界与这个数仍有距离。
