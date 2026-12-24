# 1343　不平衡关联表中的单点抽样与定长插值路

2026-12-24 UTC · 手册第 2 问 · [按整行抽样](1326_sublinear_many_anchor_rows_generate_almost_all_points_by_linear_interpolation.md#main) · [所有子表的关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [Tropp 的矩阵 Bernstein 界](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82) · [English proof](#english)

<a id="main"></a>

## 1　只给一批锚点和起点

固定 $0<\alpha\le1$，记
$$
       a=m^\alpha,\qquad N=ma^2,\qquad J=m^2a .
$$
一张二部表的标号数 $N'=N m^{o(1)}$，行数 $J'=Jm^{o(1)}$，标号度 $m^{1+o(1)}$，行长 $a m^{o(1)}$，上下界一致。任意两标号共行至多一次。任取 $x$ 个标号与 $y$ 行，关联数至多
$$
                  m^{o(1)}\left(x+y+(xy)^{2/3}\right).           \tag{1}
$$
允许用同行两不同标号插值得到该行其他标号。

**定理。** 存在至多 $\lceil a^3\rceil$ 个锚标号，使从任一单独起点都可在至多 $1+\lceil 8\log N'/\log a\rceil$ 步内读到至少 $N'a^{-1/2}$ 个标号。每条读取路的每一步只用上一步的标号和一个锚，按表达式完全展开仍只有 $O(1/\alpha)$ 步。被读到的标号集合依赖起点。锚与路都只依赖关联图。

这里允许比 1326 多的锚，换得真正的定长路径，无须预先取得整图谱隙。下游应用中 $a$ 的指数可预先定得很小。

<a id="sample"></a>

## 2　锚矩阵的平均与抽样

均匀抽一个标号 $z$。每条过 $z$ 的行 $L$ 在 $L\setminus\{z\}$ 上放一个全一方阵，嵌入标号方阵后相加为 $M_z$，包括对角线。这些支撑互不相交，故 $M_z$ 半正定且范数至多 $a m^{o(1)}$。令 $M=\mathbb E M_z$。标号 $v$ 处的期望行和为
$$
              \frac1{N'}\sum_{L\ni v}(|L|-1)^2=m^{o(1)} .         \tag{2}
$$
所以 $\|M\|\le m^{o(1)}$，且
$$
     \left\|\mathbb E(M_z-M)^2\right\|
       \le \|\mathbb E M_z^2\|\le a m^{o(1)} .
$$
抽取 $s=\lceil a^3\rceil$ 个独立样本，令 $\widehat M$ 为样本均值。由 [Tropp 定理 6.1.1](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf#page=82)，
$$
 \mathbb E\|\widehat M-M\|
 \le m^{o(1)}\left(\sqrt{a\log(2N')/s}+a\log(2N')/s\right)
 \le a^{-1+o(1)} .
$$
每个标号的单样本行和在 $[0,a m^{o(1)}]$ 中，期望由 (2) 给出。标量 Bernstein 界及并集界保证以趋于一的概率每个样本平均行和至少有其期望的一半。故存在一份抽样同时满足
$$
         \|\widehat M-M\|\le a^{-1/2},\qquad
                         \min_v(\widehat M\mathbf1)_v\ge m^{-o(1)}.       \tag{3}
$$

<a id="exp"></a>

## 3　小集的邻居必须多出固定幂

对任一非空 $S$，记 $V$ 为它与其在 $\widehat M$ 中的邻点的并集。反设
$$
              u=|S|/N'\le a^{-1/2},\quad v=|V|/N'\le a^{1/8}u .
$$
由 (3)，
$$
 \mathbf1_S^{\mathsf T}M\mathbf1_V\ge
               m^{-o(1)}|S|-a^{-1/2}\sqrt{|S||V|}
                         \ge m^{-o(1)}|S| .
$$
一行的贡献至多 $|L||L\cap S||L\cap V|/N'$，所以
$$
                     \sum_L |L\cap S||L\cap V|
                               \ge ma |S| m^{-o(1)} .             \tag{4}
$$
剔除 $|L\cap V|<a^{31/32}$ 的行，其贡献至多 $a^{31/32}m^{1+o(1)}|S|$，可略。余行 $\mathcal L$ 携带至少 $m^{1-o(1)}|S|$ 个来自 $S$ 的关联。

由 (1) 在 $V,\mathcal L$ 上解出
$$
   w=\frac{|\mathcal L|}{J}
   \le m^{o(1)}\left(v^2a^{3/32}+v a^{1/32}/m\right)
   \le u\,a^{-5/32+o(1)} .
$$
最后用了 $u\le a^{-1/2},a\le m$。再在 $S,\mathcal L$ 上用 (1)，以 $m|S|$ 相除，得
$$
             m^{-o(1)}\le m^{o(1)}
                \left(1/m+w/(au)+(w^2/u)^{1/3}\right).
$$
右端节省固定幂，矛盾。因此小集每步至少扩张 $a^{1/8}$ 倍。非对角的每条正权边都有一个与两端不同的样本锚作证，从任一点取球即证定理。$\square$

<a id="english"></a>

## English proof

Fix $a=m^\alpha$ with $0<\alpha\le1$, $N=ma^2$ and $J=m^2a$. Assume $N'=Nm^{o(1)}$ sites and $J'=Jm^{o(1)}$ rows of respective degrees $m^{1+o(1)}$ and $am^{o(1)}$, at most one common row per pair of sites and incidence bound (1) on every subtable. At most $\lceil a^3\rceil$ anchor sites suffice to read at least $N'a^{-1/2}$ sites from any additional starting site, using at most $1+\lceil 8\log N'/\log a\rceil$ steps per output. Each step takes the previous site and an anchor on the same row and reads a third site on that row.

For a uniform anchor $z$ sum the all-ones blocks, including the diagonal, on $L\setminus\{z\}$ for rows $L$ through $z$. They have disjoint supports. The resulting positive semidefinite matrix $M_z$ has norm at most $am^{o(1)}$. Its expectation $M$ has row sums $\sum_{L\ni v}(|L|-1)^2/N'=m^{o(1)}$ and norm at most $m^{o(1)}$. The centered second moment has norm at most $am^{o(1)}$ by $M_z^2\preceq\|M_z\|M_z$. For the mean $\widehat M$ of $\lceil a^3\rceil$ independent samples, matrix Bernstein gives expected norm error at most $a^{-1+o(1)}$. Scalar Bernstein on the row sums and a union bound give simultaneous lower bounds of half their expectations with probability tending to one. Thus (3) holds for some sample.

For nonempty $S$ let $V$ include $S$ and its neighbors in $\widehat M$. If $u=|S|/N'\le a^{-1/2}$ and $v=|V|/N'\le a^{1/8}u$, (3) gives $\mathbf1_S^{\mathsf T}M\mathbf1_V\ge |S|m^{-o(1)}$. Each row contributes at most $|L||L\cap S||L\cap V|/N'$, giving (4). Rows meeting $V$ fewer than $a^{31/32}$ times contribute negligibly to (4). The other rows carry at least $m^{1-o(1)}|S|$ incidences from $S$. By (1) on $V$, their count divided by $J$ is at most $w=m^{o(1)}(v^2a^{3/32}+v a^{1/32}/m)\le u a^{-5/32+o(1)}$. Applying (1) on $S$ and these rows and dividing by $m|S|$ gives $m^{-o(1)}\le m^{o(1)}(1/m+w/(au)+(w^2/u)^{1/3})$, impossible. Hence balls grow by factors at least $a^{1/8}$ to the required size. Each off-diagonal edge admits an anchor distinct from both endpoints. $\square$
