# 1355　短样本平面网中的二元分支常数，无需离散化基线

2026-12-24 UTC · 手册第 2 问 · [同点装填](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md#main) · [样本取键](1353_from_disjoint_intervals_in_short_samples_to_common_keys_for_all_rows.md#main) · [共用直线](1354_rounding_arbitrary_local_keys_to_shared_lines_at_a_cost_independent_of_the_number_of_rows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　给定横坐标档内上限

在平面取横坐标 $x>0$ 的 $N$ 个标号。给定整数 $1\le K\le N$，记 $Y=\max(2,N/K),\ L=\log(2Y)$。以下 $[s]=\lfloor\log_2 s\rfloor$。定义
$$
                  \rho=\frac{\log 2}{u},\qquad u\ge 1.
$$

**定理。** 绝对常数 $A,C$ 可使如下论断成立。至多
$$
       C Y L^{12}\exp\left(\frac{(\log 2)\log Y}{u-\log 2}\right)     \tag{1}
$$
个点同时击中所有拥有一份 $K$ 元标号子集 $S$、且
$$
                    \max_j|\{v\in S:[x_v]=j\}|
                      \le \frac{K}{A e^u L^5}                        \tag{2}
$$
的凸集。更强地，允许事先给任意有限多行，每行就是满足 (2) 的 $S$ 和任意直线 $g(x)=ax+b$。若每个 $v\in S$ 都有 $h_v=y_v-g(x_v)\ge0$，则 (1) 可同时击中各行竖段 $[(x_v,g(x_v)),(x_v,y_v)]$ 的凸包。

因此 (1) 的指数取决于 $Y$，与直线总数或参数平面排列的大小无关。式 (2) 的限制仍不可从本论证中去掉。

<a id="rows"></a>

## 2　先按行自身分类

取足够大绝对常数 $B$，设
$$
          M=\left\lceil (B Y L^2)^{1/(1-\rho)}\right\rceil,\qquad
          L_0=\log(2M),\qquad s=\left\lceil K/(B_1 L_0)\right\rceil,
                                                                     \tag{3}
$$
$B_1$ 取绝对常数，使 1350 中每线的 $|H_i|+|D_i|$ 至多 $B_1L_0/128$。先定 $B_1$，再定 $B$，最后定 $A$。因 $\rho\le\log 2<1$，有 $L_0\le C(1+\log B)L$。

- 若正高度 $h_v$ 在某一档有至少 $s$ 项，保留该档的 $s$ 项，称同高行。
- 否则若 $h_v/x_v$ 有这样的正值档，保留 $s$ 项，改用 $(x',y')=(1/x,y/x)$。此时直线变为 $bx'+a$，高度变为 $h_v/x_v$。每个新横坐标档至多涉及两个旧档。此变换在正半平面上双向保线段，故可在新坐标中做同高行。
- 余下为普通行，保留全部 $K$ 项，含零高项。

三组分别处理，以 $k$ 表示该组行长（$s$ 或 $K$）。对同高行给标号的区间为
$$
                [a-128h_v/x_v,\ a+128h_v/x_v],
$$
其中用当前坐标。对普通行给区间 $[a,(y_v-b)/x_v]$。

<a id="sample"></a>

## 3　只需对 $M$ 行的样本估计总装填

任取该组 $M$ 行，允许重复，仅对这些行的直线用 1350。为估计各标号的最大不交区间数之和，先在样本内临时去掉横表所指的项。每行至多去掉
$$
                C e^u L_0^4\,\frac{2K}{A e^u L^5}\le k/128
$$
项，最后一步由 $k\ge K/(B_1L_0)$ 并取 $A$ 充分大。普通行再去掉高度表、长度表所指的正高项。每个相关正值档少于 $s$ 项，即严格少于 $K/(B_1L_0)$，故另损失至多 $k/128$ 项。

同高行若在标号处的区间不交，则有 1350 第 1 项的斜率分离。普通行中正高的不交区间用第 2 项，零高的互异单点用第 1 项。故在未删的关联上每标号总装填至多 $C M^\rho L_0$。把临时删掉的全部关联加回，得
$$
         \sum_v \nu_v(S_{\rm sample})
                  \le Mk/64+C N M^\rho L_0\le Mk/32.                \tag{4}
$$
因为 $M^{1-\rho}\ge B Y L^2$，$N/k\le B_1Y L_0$，而 $B/(1+\log B)^2$ 可任意大。也有 $M\ge16N/k$。式 (4) 在所有样本上成立，排除表本身允许随样本而变。

<a id="hit"></a>

## 4　从样本返回全族

由 1353，至多 $Mk/8$ 条记录可在每行受理至少 $3k/4$ 个标号。对非空组，用 1354 的 $D=\lceil k/2\rceil$ 在当前坐标中取网，代价至多 $C M L_0^4$。第二组点变回原坐标，横坐标保持为正。由 $2/(1-\rho)+4\le 2/(1-\log 2)+4<12$，(3) 给出 (1)。这就证明了竖段的结论。

再对原凸集问题，若存在合格子集，其最左与最右横坐标不同。将 $K$ 个点中这两个极端点连线，线上点可计入任一侧。至少 $\lceil K/2\rceil$ 个点在同一闭侧，且各点至该线的竖段全在凸包内。按需要反射纵坐标。每个子集作一次固定选择就只有有限多行。以新门槛在两种反射中分别使用竖段结论，原 (2) 的常数预先放大即可。包括完全共线的情况。$\square$

<a id="english"></a>

## English proof

For $N$ positive-abscissa labels let $1\le K\le N$, $Y=\max(2,N/K)$, $L=\log(2Y)$, $u\ge1$ and $\rho=(\log 2)/u$. The net size (1) suffices to hit all convex sets containing $K$ labels with at most $K/(Ae^uL^5)$ per dyadic abscissa bin. We first prove this for an arbitrary finite collection of rows, each consisting of $K$ such labels with downward segments to a common affine function $g(x)=ax+b$ depending on the row. We hit the hull of the segments.

Use (3), choosing $B_1$ so the two nonhorizontal lists of 1350 together have size at most $B_1 L_0/128$. Then choose $B$ sufficiently large and finally $A$ sufficiently large. We have $L_0\le C(1+\log B)L$ uniformly in $u$. If a positive height bin has at least $s$ entries retain $s$ of them. Otherwise if a positive normalized height bin has that many, do the same after the projectivity $(x,y)\mapsto(1/x,y/x)$. Heights then become normalized heights, lines remain affine, and each new horizontal bin meets at most two old ones. For these two groups use the intervals of radius $128h_v/x_v$ centered at $a$ in the current coordinates. In the remaining group retain all $K$ entries and use $[a,(y_v-b)/x_v]$, allowing singletons.

In one group of row size $k$ sample any $M$ rows with repetition and apply 1350 only to the sampled lines. Temporarily removing occurrences in their horizontal lists costs at most $C e^uL_0^4\cdot2K/(A e^u L^5)\le k/128$ per row. In the last group also remove the positive entries in the two other lists. Each such bin has strictly fewer than $K/(B_1 L_0)$ entries, costing at most another $k/128$. At any label, disjoint intervals in either common-height group give slope separation. In the last group count positive disjoint intervals and distinct singletons separately. Thus the remaining packing number is at most $C M^\rho L_0$ per label. Restoring the removed entries gives (4) since $M^{1-\rho}\ge B Y L^2$, $N/k\le B_1 Y L_0$ and $B/(1+\log B)^2$ can be arbitrarily large. Also $M\ge16N/k$.

By 1353 at most $Mk/8$ records hit at least three quarters of each row's intervals. Apply 1354 with $D=\lceil k/2\rceil$, invert the second group and sum to obtain $O(M L_0^4)$ points. This gives (1) since $2/(1-\log 2)+4<12$. For the convex-set assertion choose the line through a leftmost and a rightmost designated point, whose abscissae differ by dispersion. Some closed side contains at least half the designated points. The vertical segments to the line are contained in the hull. Use both reflections and the halved threshold, increasing the dispersion constant initially. Only finitely many designated subsets occur. $\square$
