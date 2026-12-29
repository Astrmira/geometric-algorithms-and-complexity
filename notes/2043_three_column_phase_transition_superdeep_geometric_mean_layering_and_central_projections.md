# 2043　三列同档的二次例子和乘积极大表的共同后续列

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [三列](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main) · [插值次数](2041_lagrange_rational_zero_isolation_hilbert_cube_rank_collapse_and_heisenberg_folding_barrier.md#main) · [抽样重构](2039_cramer_seed_reconstruction_cross_bin_codegree_narrow_cone_whitening_and_gap_grids.md#main) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　三列的共同深度窗

取整数 $m\ge2$，$E\ge 15$，$W\ge100 m^2 E$。在 $x=0,1,2$ 三列上，对 $1\le i,j\le m$，令
$$
        z_j=2^{-W-5jE},\qquad
         y_1=i,\quad y_2=j+z_j,\quad y_3=2j-i .
$$
每列少于 $3m$ 点，任两列的标号确定 $(i,j)$。令 $k=(i-1)m+j$，指定第二、三列的有符号竖差
$$
         r_2=2^{-W-(20m+5k+200)E},\qquad
         r_3=2^{-W-(20m+5k+400)E}.
$$
通过 $(1,y_2-r_2),(2,y_3-r_3)$ 取直线。第一列竖差为 $-2z_j+2r_2-r_3$。其深度与 $W+5jE-1$ 相差不足一，满足第一列共标号分离。后两列由 $k$ 分离。各行逐列增加至少 $98E$。若 $W\ge1000 m^2 E$，三列的深度还全部落在 $[W,2W)$。这是竖差模型的 $m^2$ 条行，没有四列以上的内部约束。

<a id="overlap"></a>

## 2　共同后续位置可以逐行保证

有 $K$ 列，每列 $n_r$ 个标号，行族 $\mathcal F$ 有 $F$ 条行，给定任意全序。假设对所有标号子集 $U_r$ 有
$$
 \frac{|\mathcal F\cap \prod_r U_r|}{F}
            \le \left(\prod_r |U_r|/n_r\right)^{\sigma/K},
                    \qquad 1<\sigma\le2 .                         \tag{1}
$$
可在非空子矩形内最大化行数除以列大小乘积的 $\sigma/K$ 次方得到该条件。允许按标号保留重数。

指定 $J$ 个位置，固定整数 $K/\sigma<b\le J$。存在常数 $c>0$ 与前后两段，取前段的 $\ge cF$ 行和同一组 $J-b+1$ 个指定位置。在所取的**每条行、每个所取位置** $r$，其标号在后段至少出现 $c F/n_r$ 次。仅需 $F$ 超过依赖 $K,\sigma,b$ 的常数。

**证明。** 取小常数 $\rho>0$，前 $\lfloor\rho F\rfloor$ 行为前段。若标号在后段出现少于 $\rho F/(K n_r)$ 次，称其为坏。删去后段使用任一坏标号的行，仍余至少 $(1-2\rho)F$ 条。由 (1)，每一列坏标号比例至多
$$
           1-(1-2\rho)^{K/\sigma}\le 2K\rho/\sigma .
$$
由 (1) 再次应用于任意 $b$ 个指定位置，使用至少 $b$ 个坏标号的行数至多
$$
            {J\choose b}(2K\rho/\sigma)^{b\sigma/K}F.
$$
因指数严格大于一，可令其小于 $\rho F/4$。故前段至少 $\rho F/2$ 行有 $J-b+1$ 个好位置，按位置集合再取大类即可。$\square$

例如 $K=100,\ J=99,\ \sigma\ge4/3$ 时取 $b=76$，可保留共同的 $24$ 个后续位置。按首列深度排序且每步深度增长 $\ge98E$ 时，后段这些位置的深度都比前段各首列深度高至少 $98E$。若只需 $100E$，可从第三列起指定 $J=98$ 个位置，此时得到 $23$ 个共同位置和至少 $196E$ 的差。这是出现次数结论，不能据此断定有两族横截割线。

---

<a id="english"></a>

# A quadratic three-column example and common later columns in product-maximal tables

In §1 the last two prescribed residuals determine a reference line. Its first residual is $-2z_j+2r_2-r_3$, so its depth differs from $W+5jE-1$ by less than one. At a common first label the indices $j$ differ. At the other slots the row indices $k$ differ. The required separations and growth follow directly, and for $W\ge1000m^2 E$ the depths belong to a single dyadic interval. Every column pair determines the row.

Suppose a table satisfies the product inequality (1) of §2. This holds after maximizing the normalized count on a nonempty subrectangle. Order its rows arbitrarily. For $J$ designated slots and $K/\sigma<b\le J$, take a small fixed fraction $\rho$ of initial rows. In each slot call a label bad if it occurs fewer than $\rho F/(Kn_r)$ times later. Removing later rows with a bad label retains at least $(1-2\rho)F$ rows. By (1) the bad labels have fraction at most $2K\rho/\sigma$ in each slot. Apply (1) to every choice of $b$ bad slots. The resulting bound in §2 is less than $\rho F/4$ for small enough $\rho$ since $b\sigma/K>1$. On a positive fraction of all rows from the initial segment the same $J-b+1$ slots are good. Each retained label there has later degree at least a constant times $F/n_r$. For the displayed parameters this gives 24 slots, or 23 if starting at the third slot. Ordering by first depth gives the stated margins, without implying angular separation.
