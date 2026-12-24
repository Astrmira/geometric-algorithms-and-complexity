# 1315　只对每行保交比就能在同一大子图上全局射影相容

2026-12-24 UTC · 手册第 2 问 · [求值秩](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#bound) · [局部射影变换](1314_two_scalar_equations_force_a_projective_map_on_a_whole_pencil.md#jet) · [不平衡子图选择](982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#selection) · [English proof](#english)

<a id="main"></a>

## 1　线上的条件推出平面上的结论

一张点行关联表 $E$ 两行至多共享一个标号。写
$$
            N=a^2m,\qquad J=am^2,\qquad I=a^2m^2,\qquad
                                  a\le m ,
$$
分别为点数、行数和关联尺度。假设任意 $n$ 点 $j$ 行间关联数至多 $C((nj)^{2/3}+n+j)$，其中 $C$ 固定。真实点线表可用 1303。允许 $m$ 任意大。

**定理 1。** 固定 $\Delta>0$。对充分大的 $a$，若 $|E|\ge\Delta I$，则存在一张由图确定的子表 $G$，两侧各保留至少固定正比例的顶点，指定关联至少有 $c I$ 条，具有下列性质。

> 对 $G$ 的任意两份两侧单射的复射影实现，若每行分别保留其指定四点的全部有序交比，则同一个平面射影变换同时实现两份点列和两份线列的全部对应。

常数只依赖 $\Delta,C$。若改用 $a\to\infty,\ |E|\ge I a^{-o(1)}$，则三项保留比例可取 $a^{-o(1)}$，同一相容结论成立。

这里需要每行自己的坐标对应来自某个射影同构。证明的结论是所有这些同构来自一个三阶矩阵。两份实现之间可以任意改变未指定关联。

<a id="select"></a>

## 2　选取并检验矩形界

按 982 第 2 节，以 $x,y$ 表两端保留比例，$e$ 为关联数除以 $I$。在 $xy\ge a^{-1/8}$ 处最大化 $e/(xy)^p$，固定密度时取 $p=3/5$。变动密度时取 $p=2/3-\sigma\ge3/5$，$\sigma\to0$ 充分慢。由假设
$$
                    e\le C((xy)^{2/3}+x/m+y/a).                   \tag{1}
$$
因此最优处 $x,y,e$ 有固定正下界或均至少 $a^{-o(1)}$。删单点给最小度至少为相应平均度的 $p$ 倍。点度最小值 $k\ge m a^{-o(1)}$，行长最小值 $l\ge a^{1-o(1)}$。以下均在所得 $G$ 内计算两侧顶点占比 $u,v$ 与其间边占比 $f$。

当 $xyuv\ge a^{-1/8}$ 时，$f\le(uv)^{3/5}$。若低于此截断，$uv\le a^{-1/8+o(1)}$，由 (1)
$$
       f\le a^{o(1)}\left((uv)^{2/3}+(u+v)/a\right)=o(u+v),        \tag{2}
$$
因为 $(uv)^{2/3}\le(u+v)(uv)^{1/6}/2$。故一直有 $f\le(uv)^{3/5}+o(1)$，且凡非空端点对满足 $f\ge c_0(u+v)$，其中 $c_0>0$ 固定，则 $u,v$ 均有固定正下界。后一句也适用于极不平衡的两侧。

<a id="propagate"></a>

## 3　先让一份变换命中正比例，再排除所有不符项

设结论沿一列失败。在各失败子图取两份实现。行长至少四，由三个位置先定射影同构，交比相等迫使其余对应也在此同构上。取 $r=\lfloor a^{2/3}\rfloor$。由 1313，
$$
          \dim\mathcal V_r\le
          \frac{J(2r+1)}{k^2(1-(2r+1)/l)^2}
          \le a^{5/3+o(1)}<\binom{r+3}3 .
$$
又 $k,l\gg r$，两比值趋于无穷。故可用 1314。

取该篇 $U$ 和所有邻行 $V$。$U$ 的全部边落在 $V$ 中，而每个 $V$ 行至多 $4r$ 项不在 $U$。由最小度，这个矩形满足 $f\ge p u$ 和 $f\ge(1-4r/l)p v$，故两端占比均有正下界。特别地，所得平面射影变换 $A$ 已匹配正比例的点与行。

令 $P_+$ 为**全部**与 $A$ 相符的点，$L_+$ 为逐行射影同构等于 $A$ 限制的所有行。相符行只接相符点。不符行至多接两个相符点。记相符点、行比例为 $\alpha,\beta$，跨组边占比至多 $2/l$。按 (2) 及其上一句，在任一极限中有
$$
           1\le(\alpha\beta)^{3/5}
                     +((1-\alpha)(1-\beta))^{3/5}\le1 .
$$
最后一个界来自 Cauchy–Schwarz 和 $3/5>1/2$。由于 $\alpha,\beta$ 均有正下界，取等只能二者都趋于一。

若仍有不符项，不符点的所有邻行均不符，每个不符行也至少有 $l-2$ 个不符点。于是剩余矩形同样有 $f\ge p(1-\alpha)$ 及 $f\ge(1-2/l)p(1-\beta)$。由第 2 节，其非空就必须占固定正比例，矛盾。故所有点匹配，所有行也由其上两点确定。$\square$

<a id="field"></a>

## 4　交比生成整个归一化坐标域

**推论 2。** 对 $G$ 的任一两侧单射实实现，固定实际四点标架，用任一非零齐次分量归一。这样全部坐标在有理数上生成的域恰等于所有指定同行四点交比生成的域。点列和线列一起计入坐标。实现中可选四点标架，因为一行有至少三个点，经过其中两个点各取一条不同于本行的指定线，可以找到一般位置四点。

**证明。** 具体地，在一行上取两点 $p,q$，过 $p$ 的另一行上取点 $u$ 异于 $p$。过 $q$ 取一条不同于 $qp,qu$ 的行，在上面取一点 $z$，避开 $q$ 以及与 $pu$ 的交点，则 $p,q,u,z$ 即为标架。交比可按二阶子式求出，故交比域 $K$ 包含于坐标域 $F$。若有归一化坐标 $\theta\notin K$，存在固定 $K$ 的嵌入 $F\to\mathbb C$ 移动 $\theta$。若它代数，取另一个共轭根。若它超越，先把它送往另一个超越值。两种情况下均可再取其余超越基的代数独立像，最后延拓到代数部分，因为这里域在有理数上有限生成，而复数域代数闭且有足够多超越元。

嵌入保持关联与互异，所得两份复实现逐行有相同交比。定理 1 给平面射影变换，而它固定标架四点，故为恒等。归一坐标不能改变，矛盾。$\square$

<a id="english"></a>

## English proof

Let $N=a^2m,\ J=am^2,\ I=a^2m^2$ with $a\le m$. Two rows share at most one label. Assume every $n$ labels and $j$ rows support at most $C((nj)^{2/3}+n+j)$ incidences. If there are at least $\Delta I$ prescribed incidences, then for sufficiently large $a$ a graph-selected subtable retains constant fractions of both sides and at least $cI$ incidences. Any two sidewise injective complex projective realizations of this one subtable that preserve the ordered cross-ratios on each individual row agree via a single plane projectivity. The constants depend only on $\Delta,C$. At density $a^{-o(1)}$ as $a\to\infty$, the three retained fractions are $a^{-o(1)}$.

Maximize $e/(xy)^p$ on $xy\ge a^{-1/8}$ as in Section 2, using $p=3/5$ for fixed density and $p=2/3-\sigma\ge3/5$ approaching the endpoint sufficiently slowly otherwise. Inequality (1) gives the required fractions and single-vertex deletion gives minimum degrees at least $p$ times the averages. Thus $k\ge m a^{-o(1)}$ and $l\ge a^{1-o(1)}$. For relative fractions $u,v,f$ in the selected table, $f\le(uv)^{3/5}$ above the ambient cutoff. Below it (2) gives $f=o(u+v)$. Consequently $f\le(uv)^{3/5}+o(1)$ uniformly. Any nonempty rectangle with $f\ge c_0(u+v)$ for fixed $c_0>0$ has both fractions bounded below.

Equal cross-ratios make each row correspondence projective, by matching three labels first. Set $r=\lfloor a^{2/3}\rfloor$. By 1313 the joint rank is at most $a^{5/3+o(1)}<\binom{r+3}3$, while $k/r,l/r\to\infty$. Apply 1314. For the resulting $U$ and its neighboring rows $V$, $f\ge pu$ and $f\ge(1-4r/l)pv$, so both fractions are bounded below. In particular the plane projectivity $A$ matches positive fractions on both sides.

Now include all matching points and all rows whose projectivities agree with $A$, with fractions $\alpha,\beta$. Matching rows have no mismatched points. Other rows have at most two matches. Thus the crossing fraction is at most $2/l$ and in any limit
$$
       1\le(\alpha\beta)^{3/5}
                 +((1-\alpha)(1-\beta))^{3/5}\le1.
$$
Cauchy–Schwarz and the strict exponent above $1/2$ force $\alpha=\beta=1$ in the limit. A nonempty remaining mismatch rectangle would have $f\ge p(1-\alpha)$ and $f\ge(1-2/l)p(1-\beta)$. It would have to occupy positive fractions, a contradiction. Every point agrees and two points determine every line.

For a real realization of this subtable take two points $p,q$ of a row and a third point $u$ on a different row through $p$, off $pq$. Choose a row through $q$ different from $qp,qu$ and a fourth point there off $pu$ and distinct from $q$. Use these four points in general position as a frame and fix a nonzero homogeneous coordinate at every vertex. The resulting coordinate field over the rationals equals the field $K$ generated by the prescribed row cross-ratios. One inclusion follows from minors. For the other, if a coordinate is outside $K$, embed the finitely generated coordinate field into the complex numbers over $K$ moving that coordinate. Use another conjugate in the algebraic case or another transcendental image in the transcendental case, then extend over the remaining transcendence basis and the algebraic part. The embedding preserves distinctness and incidences. The two realizations have the same row cross-ratios, so they agree by a projectivity fixing a frame and thus fixing every normalized coordinate, a contradiction. $\square$
