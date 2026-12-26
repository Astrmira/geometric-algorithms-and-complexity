# 1676　点对可重复时，在全体样本上清除小间距

2026-12-26 UTC · 手册第 2 问 · [一次聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [局部三角形网](1675_local_triangle_nets_and_nearest_dominated_sites.md#main) · [双向割线](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) · [English proof](#english)

<a id="main"></a>

希望以少量删边换来行内横距和共点行间斜率差的下界。若直接把所有近点对按共同出现次数计费，笔记 1675 的两点例会出问题。以下先在每个颜色内清理，再将所有颜色合并。第二次聚类允许不带任何关联的标号增加局部人口。

## 1　点格权重包括未用的样本

有 $N_0$ 个点标号和 $J$ 个行标号。活动端点的点坐标 $(x,y)$ 与行参数 $(s,b)$ 的绝对值至多 $B\ge2$，每条指定旗上 $|y-sx-b|\le\tau$。两平面都用最大范数。$n_z(t)$ 数半径 $t$ 内的同侧全部标号，含自身。对每行的邻点横坐标和每点的邻行斜率，任一长 $v\in(0,1]$ 的闭区间至多有 $q$ 项。

**引理 1。** 给定 $b_0\ge2$，$T\ge1$，取
$$
k\ge 8\log(2+N_0+J)/\log b_0,\qquad
r_0=v/(100B),\qquad r_j=r_{j-1}^{10},\qquad r=r_k .
$$
若 $\tau\le r$，至少一端满足 $n_z(4r)\ge T$ 的旗集 $E_*$ 满足
$$
       |E_*|\lesssim q b_0\big((N_0J)^{2/3}T^{-1/3}+N_0+J\big).      \tag{1}
$$
不需要任何共同邻居数上界。

**证明。** 若 $n_z(r_{j-1})\le b_0 n_z(r_j)$ 则该层对 $z$ 正常。每标号至多 $k/8$ 层不正常。仅在 $E_*$ 上平均，某一层至少半数旗的两端正常。取这些旗，写 $R'=r_{j-1}$，$\rho=r_j$。两平面各用边长 $\rho$ 的半开格。每个用到的格取一条被计旗的端点作代表。格权为离格至多 $4\rho$ 的原标号数。每侧总权为 $O(N_0)$ 或 $O(J)$，每条被计旗至少一格权达 $T$。未用标号只加权，代表都有坐标界。

每对有旗的格只连一次，代表残差至多 $5B\rho$。每个代表行的相邻点中，横向跨度至多 $d=(R')^2$ 的一批，其纵向跨度至多 $Bd+10B\rho$。邻行的斜率与截距同理。这批代表的直径加 $\rho$ 小于 $R'$。选其中 $n_z(\rho)$ 最小的一个。各代表的 $\rho$ 邻域均在其 $R'$ 邻域内，重叠至多 25，所以代表数至多 $25b_0$。把同行横距或共点方向差不超过 $d$ 的边分开，贪心只用 $O(b_0)$ 色。因 $20B\rho<d^2$，按笔记 1305 第 2 节，每色有割线表示。由 1662 引理 1，任意 $u,w$ 个代表格间至多 $O(b_0((uw)^{2/3}+u+w))$ 条代表边。

一对权为 $b,l$ 的格至多承载 $q\min(b,l)$ 条原旗，固定任一端，对侧格的局部参数跨度小于 $v$。对点端重的边，令 $U_z,V_z$ 计权重至少 $\max(T,z)$ 的点格及权重至少 $z$ 的行格，$z$ 遍历二次幂 $1,2,\ldots$。每条边累加至较小权重为止。由有界重叠及两段几何级数，
$$
 \sum_z z(U_z+V_z)\lesssim N_0+J,\qquad
 \sum_z z(U_zV_z)^{2/3}
 \lesssim (N_0J)^{2/3}\sum_z{z\over(z\max(T,z))^{2/3}}
 \lesssim (N_0J)^{2/3}T^{-1/3}.
$$
交换两端并计入选层损失，得到 (1)。$\square$

## 2　两次清理的输入

用笔记 1675 的几何与符号。取 $m\to\infty$，$L=\log(2m^2)$，固定 $C\ge2$。在一个横档 $[X,2X)$ 上采用 $x'=(x-X)/X$ 和 $Y=ay+bx'+c$，$a>0$。活动早段有 $N$ 点、$J$ 行、$A$ 条旗，共有 $N_0$ 个入样标号。这些标号全都用同一变换，包括横档以外的标号。假设
$$
 m^3L^{-C}\le N,J\le m^3L^C,\qquad N\le N_0\le m^3 L^C,\qquad A\ge m^4L^{-C}.
$$
有笔记 1675 引理 3 的假设，$h\le L^C$。用抬高后的基线作近似直线，斜率在 $[0,1]$，点与直线坐标在 $[-m^5,m^5]$ 内。未使用的样本不受此限。给定 $G\ge m^{1-o(1)}$，有残差至多 $\tau\le e^{-G}$，到未抬高基线的高度至多 $2\tau$。在长 $v\le1$ 的行内横距及束内方向窗口上重数至多 $m^{0.01}$，$\log(1/v)\le G/m^{0.0003}$。

置 $T=L^{12(C+1)}$。原行已按笔记 1675 引理 2 标记并执行最近对删除。当前凸集未被引理 1 的网刺中。有一张其预备图表，从 $(x',Y)$ 到此图表及反向的最大范数 Lipschitz 常数均至多 $Z\ge1$，$\log Z\le G/m^{0.0002}$。在该图表内，含至少 $4T/\pi$ 个原始标签的最大范数球均有至少 $T$ 个入样标号。

**定理 2。** 只删 $o(A)$ 条旗，可使每行横距及每束斜率差均大于同一个 $\xi$，其中
$$
                  \log(1/\xi)\le G/m^{0.0001},\qquad 4\tau<\xi^2.     \tag{2}
$$
从而余表有双向割线区间表示。

**证明。** 令 $B=m^5$。先按笔记 1675 引理 3 分至多 $4h+1$ 色。每一色独立应用 1660 定理 1，未用顶点作孤点保留，$I=(NJ)^{2/3}$，$a_0=\min(I/N,I/J)$ 及 $M_0=\max(I/N,I/J)$ 均在 $m L^{\pm O(1)}$ 内。因此 $a_0^{1/50}\ge m^{0.01}$，层数最终小于 6000。取
$$
              r_*=(v/(100B))^{10^{6000}},\qquad d_*=r_*^2 .
$$
$\tau\le r_*$。合并**所有**清理后的颜色，总删旗至多 $(4h+1)Ia_0^{-1/8}=m^{4-1/8+o(1)}$。合并后在长 $d_*$ 的两种窗口上重数均至多 $q=4h+1$。跨色点对仍可重复。

再用引理 1，初始窗口为 $d_*$，$b_0=L$，$k=\lceil32\log m/\log L\rceil$。因 $10^k=m^{o(1)}$，所得 $r$ 满足 $\log(1/r)\le G/m^{0.0002}$，残差合格。式 (1) 两项除以 $A$ 后分别为
$$
       O(L^{1+10C/3-4(C+1)})=o(1),\qquad O(m^{-1}L^{3C+1})=o(1).
$$
删去这些旗。每个仍有旗的端点在半径 $4r$ 内的同侧人口小于 $T$。

令 $\xi=r^2/(100Z^2)$，满足 (2)。共点两行的斜率差若至多 $\xi$，则截距差至多 $\xi+2\tau<4r$。每行至多 $T$ 个候选，且每对行至多共用 $8h+1$ 个点，删去这些冲突的两端至多 $O(JTh)=o(A)$ 条旗。

若同行 $p,q$ 横距至多 $\xi$，则距离至多 $2\xi$。一旦 $p$ 支配 $q$，全部更近或等距的被支配原始行标签也都在以 $p$ 为中心的 $2\xi$ 球内。这些点在预备图上落在半径 $2Z\xi$ 球内，放大十二倍再拉回只到半径 $24Z^2\xi\le4r$。放大球含少于 $T$ 个入样标号，故含少于 $4T/\pi$ 个原始标号。由 1675 引理 2，支配不可能，反向同理。于是此近点对的割线在两端均属于原角区间。门槛 $\xi$ 对所有行相同，若此对还出现在另一行，两个不交区间将含同一割线方向。至此近点对才至多共行一次。每点至多 $T$ 个近邻，删旗 $O(NT)=o(A)$。最后用笔记 1305 第 2 节，两个方向的区间中心分别取行斜率和 $-x'$，半径均为 $2\tau/\xi$。$\square$

<a id="english"></a>

# Cleaning a table with unrestricted point-pair multiplicity

**Lemma 1.** Take $N_0$ point labels and $J$ line labels. Only active endpoints must have coordinates $(x,y),(s,b)$ of modulus at most $B\ge2$. On the specified flags $|y-sx-b|\le\tau$. In each row and pencil a closed interval of length $v\in(0,1]$ contains at most $q$ neighbor abscissae and slopes respectively. Let $n_z(t)$ count **all** same-side labels within maximum-norm distance $t$ of $z$, including itself. For $b_0\ge2,T\ge1$ set
$$
 k\ge8\log(2+N_0+J)/\log b_0,\qquad r_0=v/(100B),\quad
 r_j=r_{j-1}^{10},\quad r=r_k.
$$
If $\tau\le r$, flags at either endpoint with $n_z(4r)\ge T$ number at most
$$
                 O(qb_0((N_0J)^{2/3}T^{-1/3}+N_0+J)).                \tag{1}
$$
There is no codegree assumption.

**Proof.** A label is normal at level $j$ if $n_z(r_{j-1})\le b_0 n_z(r_j)$. At most $k/8$ levels fail for any label. Averaging only on the specified large-neighborhood flags, retain at least half with normal endpoints at one level. Put $R'=r_{j-1}$ and $\rho=r_j$. In each plane use half-open squares of side $\rho$. Represent each used square by one retained endpoint in it. Its weight counts all original labels within $4\rho$ of the square. Total weights are $O(N_0)$ and $O(J)$ by bounded overlap. Each retained flag has at least one square of weight at least $T$.

Join each occupied square pair just once. The representative residual is at most $5B\rho$. On a representative row, neighboring representatives in an abscissa interval of length $d=(R')^2$ have ordinate span at most $Bd+10B\rho$. The dual assertion holds for slopes and intercepts at a point. Such a collection has diameter less than $R'-\rho$. Choose a member $z$ minimizing $n_z(\rho)$. All radius-$\rho$ neighborhoods lie in its radius-$R'$ neighborhood with overlap at most 25. There are at most $25b_0$ members. Greedily color flags separating conflicts of abscissae in one row or slopes at one point at distance at most $d$. This takes $O(b_0)$ colors. As $20B\rho<d^2$, Note 1305 §2 gives a secant representation per color. By Note 1662 Lemma 1 any $u,w$ representative squares span $O(b_0((uw)^{2/3}+u+w))$ edges.

A pair of squares of weights $b,l$ supports at most $q\min(b,l)$ original flags by fixing each endpoint in turn. Count the edges heavy at the point end first. For dyadic $z\ge1$ let $U_z,V_z$ count squares of weights at least $\max(T,z)$ and $z$ respectively. Paying $z$ up to the smaller weight covers it. We have
$$
 \sum_z z(U_z+V_z)\lesssim N_0+J,\qquad
 \sum_z z(U_z V_z)^{2/3}
 \lesssim (N_0J)^{2/3}\sum_z\frac{z}{(z\max(T,z))^{2/3}}
 \lesssim (N_0J)^{2/3}T^{-1/3}.
$$
Sum the two geometric series, exchange heavy ends and include the level selection loss. $\square$

**Theorem 2.** Use Note 1675 with $m\to\infty$, $L=\log(2m^2)$ and fixed $C\ge2$. On a bin $[X,2X)$ use $x'=(x-X)/X$ and $Y=ay+bx'+c$ with $a>0$. The active table on $N$ sites and $J$ rows has $A$ flags among $N_0$ sampled sites, with
$$
 m^3L^{-C}\le N,J\le m^3L^C,\qquad N\le N_0\le m^3 L^C,\qquad A\ge m^4 L^{-C}.
$$
Assume Lemma 3 of Note 1675 applies with $h\le L^C$. Use translated baselines of slopes in $[0,1]$ as approximate lines. Coordinates at active ends have modulus at most $m^5$. Take $G\ge m^{1-o(1)}$. Residuals are at most $\tau\le e^{-G}$ and actual heights above the untranslated baselines at most $2\tau$. The two window counts in Lemma 1 are at most $m^{0.01}$ at $v\le1$, with $\log(1/v)\le G/m^{0.0003}$.

Use $T=L^{12(C+1)}$ and assume the nearest-pair deletions of Note 1675 were made on the missed hulls of its Lemma 1. One prepared chart and its inverse have Lipschitz constants at most $Z\ge1$ relative to $(x',Y)$, with $\log Z\le G/m^{0.0002}$. Every maximum-norm ball of this chart with at least $4T/\pi$ original sites contains at least $T$ sampled sites. Then after deleting $o(A)$ flags all row abscissa and pencil slope gaps exceed a common $\xi$ with
$$
                 \log(1/\xi)\le G/m^{0.0001},\qquad 4\tau<\xi^2 .
$$

**Proof.** With $B=m^5$, color as in Note 1675 Lemma 3. Apply Note 1660 Theorem 1 separately in each color, counting unused vertices as isolates. For $I=(NJ)^{2/3}$ the smaller and larger of $I/N,I/J$ are both within fixed powers of $L$ of $m$. The smaller $a_0$ satisfies $a_0^{1/50}\ge m^{0.01}$ and fewer than 6000 levels suffice eventually. Put
$$
              r_*=(v/(100B))^{10^{6000}},\qquad d_*=r_*^2 .
$$
We have $\tau\le r_*$. Recombine all colors after losing at most $(4h+1)Ia_0^{-1/8}=m^{4-1/8+o(1)}$ flags. Both window counts are at most $q=4h+1$ at $d_*$. Point pairs can still recur across colors.

Apply Lemma 1 at $d_*$ with $b_0=L$ and $k=\lceil32\log m/\log L\rceil$. As $10^k=m^{o(1)}$, we get $\log(1/r)\le G/m^{0.0002}$ and $\tau\le r$. Dividing (1) by $A$ gives
$$
        O(L^{1+10C/3-4(C+1)}+m^{-1}L^{3C+1})=o(1).
$$
Delete the counted flags. Every active endpoint now has fewer than $T$ labels in its original $4r$-neighborhood.

Take $\xi=r^2/(100Z^2)$, satisfying the claimed inequalities. At a common site two slopes within $\xi$ have intercepts within $\xi+2\tau<4r$. Each row has at most $T$ possible partners and each row pair shares at most $8h+1$ sites. Remove both flags in each conflict at total cost $O(JTh)=o(A)$.

Two sites $p,q$ in one row within horizontal distance $\xi$ are at distance at most $2\xi$. If $p$ dominates $q$, all original entries dominated by $p$ up to this horizontal distance, including ties, are within $2\xi$ of $p$. In the prepared chart use the ball of radius $2Z\xi$. Its twelvefold enlargement pulls back inside radius $24Z^2\xi\le4r$, so has fewer than $T$ sampled and therefore fewer than $4T/\pi$ original sites. Note 1675 Lemma 2 forbids the domination. The reverse is identical. Hence the secant belongs to both angular intervals. The cutoff $\xi$ is common to all rows. Repetition in another row would put this secant in disjoint intervals. Only now do close site pairs occur at most once. Each site has at most $T$ nearby candidates. Remove the corresponding flags at cost $O(NT)=o(A)$. Note 1305 §2 gives secant representations in both directions, centered at the slopes and at $-x'$ respectively, with radius $2\tau/\xi$. $\square$
