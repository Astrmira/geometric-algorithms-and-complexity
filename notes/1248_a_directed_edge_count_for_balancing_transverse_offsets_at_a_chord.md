# 1248　弦的一端只许用近点配对时，失败次数的三维上界

2026-12-24 UTC · 手册第 2 问 · [从删行到多面体边数](277_slicing_spatial_weak_nets_by_a_plane.md#array) · [English proof](#english)

<a id="main"></a>

## 1　不准用两个远点

在三维取不交标号表 $U,V$，大小为 $u,v\ge2$。设无四点共面，在 $xy$ 上无三点共线，各点横坐标不同。对 $a\in U,b\in V$，从各点的 $y,z$ 坐标中减去在 $a,b$ 两点插值得到的关于 $x$ 的仿射函数。记所得两个余量为 $Y,Z$。整条直线 $ab$ 正是 $Y=Z=0$。

除去 $a,b$。两个 $Y$ 异号的点在连线上有唯一的内分点使 $Y=0$，称为这对的平衡点。**只允许至少一个成员来自 $U$ 的对。** 若允许的平衡点中有 $Z$ 正负两种符号，就可以再连一次，得到直线 $ab$ 上一点。其横坐标在这些平衡点的横坐标范围内。

**引理 1。** 对满足 $V\setminus\{b\}$ 中 $Y$ 有两种符号的 $(a,b)$，至多
$$
                    3(u+v)+2v(v-1)                                  \tag{1}
$$
对不能得到上述两种符号的平衡点。第二项不依赖于 $u$。

**证明。** 余点的 $Y$ 均非零，且各比值 $s=Z/Y$ 两两不同。正、负两点的平衡点上 $Z$ 的符号是 $s_+-s_-$ 的符号。至少有一个允许的配对。若失败，翻转 $Z$ 后可令所有允许的差都为正。

如果连两个 $V$ 点之间的差也都为正，在全部负侧比值与全部正侧比值之间选 $t$。则 $Z-tY=0$ 是只碰到 $a,b$ 的支撑平面，$ab$ 是凸包的一条边。由三维凸多面体边图的平面性，这类情形至多 $3(u+v)$ 次。

否则有 $c,d\in V\setminus\{b\}$，其中 $Y_c>0>Y_d$ 且 $s_c<s_d$。对于 $w\in U\setminus\{a\}$，
$$
           Y_w>0\ \Rightarrow\ s_w>s_d>s_c,\qquad
           Y_w<0\ \Rightarrow\ s_w<s_c .
$$
故平面 $Z-s_cY=0$ 经过 $a,b,c$，其余全部 $U$ 点严格在同侧。固定有序的 $b,c$，三角形 $abc$ 是 $\operatorname{conv}(U\cup\{b,c\})$ 中含边 $bc$ 的一个面。每条边恰有两个邻面，每面只给一个 $a$。翻转坐标不改变邻面计数。对 $b,c$ 求和得 (1)。$\square$

<a id="sample"></a>

## 2　如何共用一批辅助点

设 $A,B$ 是两张大表，$A$ 已分成若干块，$a,b$ 分别在两表独立均匀选取。对 $A$ 的每个至少有 $u$ 项的块取随机 $u$ 项，对 $B$ 取随机 $v$ 项，各次独立，表内不放回。把这些点作为公共辅助表。小块的查询另计。

在 $a$ 所在大块的样本中删去 $a$，若它不在样本中就删去随机排列的末项。加回查询 $a$ 得 $U$。同样构造含 $b$ 的 $V$。给定所在块，条件于无序的 $U,V$，被标记的 $(a,b)$ 在 $U\times V$ 上仍均匀。固定 $U,V,a$，$V$ 中至多两个 $b$ 不满足异号条件，因为从 $a$ 看各点的投影斜率有严格次序，这里要求两表横坐标区间分离。由 (1)，大块中查询不能得到上述两种符号的概率至多
$$
                      \frac{5}{v}+\frac{3+2(v-1)}{u}.                \tag{2}
$$
在成功时，构造所得点只用公共辅助表中的标签，**不用**查询端点。式 (2) 是对辅助表与查询一同取平均；可以合并两次方向相反的抽样后再用平均法固定一份公共表。

<a id="english"></a>

## English proof

Let $U,V$ be disjoint spatial lists of sizes $u,v\ge2$, with distinct abscissae, no four coplanar points and no three collinear projections onto $xy$. For $a\in U,b\in V$ subtract the affine interpolants in $x$ through $a,b$ from $y,z$, leaving $Y,Z$. Omit $a,b$. A pair of opposite $Y$ signs has a unique interior balance point with $Y=0$. Require at least one member of the pair to lie in $U$. Two allowed balance points with opposite $Z$ signs yield, by one more segment, a point on the line $ab$ whose abscissa lies between theirs.

Among pairs $(a,b)$ for which $V\setminus\{b\}$ has both $Y$ signs, at most (1) fail to supply the two balance points. Indeed all remaining $Y$ are nonzero and the ratios $s=Z/Y$ are distinct. The sign at a balance point is the sign of $s_+-s_-$. At least one pair is allowed. In case of failure reflect $Z$ if necessary so that every allowed difference is positive. If all differences, including those within $V$, are positive, a plane $Z=tY$ with $t$ strictly between the negative-side and positive-side ratios exposes the edge $ab$. Planarity gives at most $3(u+v)$ such edges.

Otherwise some $c,d\in V\setminus\{b\}$ have $Y_c>0>Y_d$ and $s_c<s_d$. Each remaining $w\in U$ satisfies $s_w>s_d>s_c$ on the positive side and $s_w<s_c$ on the negative side. Thus the plane $Z=s_cY$ through $a,b,c$ has all other $U$ strictly on one side. For fixed $b,c$, the triangle $abc$ is incident to the edge $bc$ in the hull of $U\cup\{b,c\}$. Its two incident facets allow at most two choices of $a$, regardless of the reflection. This gives the other term in (1).

For lists $A,B$ separated in $x$, partition $A$ into blocks. Sample $u$ labels independently in each sufficiently large block and $v$ in $B$, uniformly without replacement within each sample. For independent uniform queries $a,b$ in $A,B$, remove $a$ from its block sample if present and otherwise remove the last random entry. Insert $a$ to form $U$ and use the same rule for $b,V$. Conditional on the unordered lists and the block, the marked pair is uniform on $U\times V$. At most two $b$ are extreme in slope from $a$. Adding this exception to (1) gives (2) for large blocks. All witnesses use only the common samples with the queries removed. The estimate averages over queries and samples, so opposite directions can be combined before fixing the samples. $\square$
