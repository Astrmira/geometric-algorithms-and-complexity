# 437　四条早期行即可使一个三元组的放大任意大

2026-12-18 · [English proof](#english) · [一般弱网的必要条件](435_exponential_amplification_in_planar_weak_net_obstructions.md#main) · [有限复算](../experiments/verify_ordered_affine_lifts.py)

<a id="main"></a>

## 1　同一目标的许多不交推导仍可能同时不稳定

固定整数 $q\ge4$，$K\ge1$ 及任意实数 $B,F\ge100$。存在一条目标行及 $4K\binom q3$ 条早期行，各长 $q$，在同一份实际坐标上有如下性质。

* 行内沿横序是严格凹链。任意两行至多共用一个标号。各行可给定中心斜率 $s_i$、高度 $H_i>0$，使 378 式 (3) 以倍率 $F$ 成立。
* 目标行内每个三元组 $P$ 都有 $K$ 份推导，各用四条不同的早期行，每条只用四项。不同份除 $P$ 外标号不交。
* 以全部早期行为 $\mathcal E$，有 $B\le\Lambda(P;\mathcal E)<\infty$。

这里可以让 $B$ 大于规模的任何预定函数。只有一条目标行，绝大多数标号的总度数不超过二。这与 [435 定理 1](435_exponential_amplification_in_planar_weak_net_obstructions.md#main) 要求大量目标行同时出现相去甚远。

<a id="proof"></a>

## 2　六个公共项和一个不为零的行列式

取目标行为 $x_j=j/(q+1)$，$y_j=-x_j^2$，$1\le j\le q$，中心线取零，$H_*=200$，$s_*=0$。每个三元组满足
$$
                 |L_P(Y)|=(x_z-x_u)(x_v-x_z)\ge(q+1)^{-2}.
$$
对每个 $P$ 做 $K$ 次下述构造，每次使用新的四条直线。前三条分别通过 $P$ 的三个点，第四条另取。所有直线的斜率互异且大于 $1000 F$。使每组内六个交点的横坐标都在 $(0,1)$ 内，互不相同且不同于目标项。可以依次取斜率，每个新斜率足够大时，其与前面各线交点的横坐标趋向这条新线经过的指定点的横坐标。第四条也可预给一个在区间内的不同横坐标及一般高度。避开有限个额外相等条件即可。

每对直线的交点成为一个共同标号，用 $x_{ij}$ 表示。三条直线各已有一个目标标号。给第四条加一个私有标号，在各行上再补私有标号到 $q$ 项，横坐标在 $(0,1)$ 内。

先说明只用六个公共项和四个附加项怎样推出 $P$。若高度函数沿四行分别为 $a_i x+b_i$，则
$$
             (a_i-a_j)x_{ij}+b_i-b_j=0\qquad (1\le i<j\le4).       \tag{1}
$$
把第一行的函数从所有函数中减去，令 $a_1=b_1=0$。余下六元方阵的行列式是六个 $x_{ij}$ 的非零多项式。给边 $12,23,34$ 赋零，其余三边赋一，前一棵树强制截距全为零，后一棵树强制所有斜率全为零。这里只用赋值验证多项式不恒为零。可以将真实交点的六个横坐标任意小扰动使 (1) 满秩，真实高度不动。因此任何精确仿射解都在 $P$ 上仿射，等价于所需的线性推导。

<a id="bend"></a>

## 3　先弯曲，再把上述扰动取得足够小

为使所有早期行严格凹，实际构造时先在前三条线通过的目标点处把要求的高度临时换成 $y_j+\rho x_j^2$。保持斜率，连续移动截距，按新交点取公共标号。第四条线固定，私有标号也先放在各自的新线上。然后把全部点在各自横坐标处下移 $\rho x^2$，于是目标标号回到原高度。各早期行严格凹。

取早期高度参数统一为 $H=200\rho$，中心线为下移前的直线。取 $\rho>0$ 充分小，使
$$
               H<1,\qquad F H<\min_{i\ne j}|s_i-s_j|,\qquad
                        H/50<(q+1)^{-2}/B ,
$$
其中最小值取遍不同早期行。此时在六个实际公共横坐标上施行第 2 节的任意小扰动。可同时保持横序、严格凹性、中心线误差小于 $H/100$、全部割线斜率误差小于 $10H$。因而所有早期三点误差至多为 $H/50$。目标与早期行之间的斜率差也足够大。由真实高度检验，任何用早期三点泛函表示 $L_P$ 的系数绝对值之和至少为 $B$。由于每组独立扰动，可分别保证全部行列式非零。$\square$

本例中随放大量增加，横坐标可以需要很高的精度。没有给出短有理坐标中四条行产生同样代价的例子。

<a id="english"></a>

## English proof

For $q\ge4$, $K\ge1$ and arbitrarily large $B,F\ge100$, one target row and $4K\binom q3$ earlier rows, all of length $q$, can have the following properties. Each is strictly concave in horizontal order. Distinct rows share at most one label and satisfy the separation of 378 (3) with factor $F$. Each target triple $P$ has $K$ implications using four earlier rows and four labels per row each, sharing no labels outside $P$. Nevertheless $B\le\Lambda(P;\mathcal E)<\infty$ for all earlier rows together. Most labels here have degree at most two and there is only one target row.

Use $x_j=j/(q+1)$ and $y_j=-x_j^2$ in the target, with center line zero and height $200$. Every triple has absolute residual $(x_z-x_u)(x_v-x_z)\ge(q+1)^{-2}$. For each triple use $K$ fresh groups of four lines. The first three pass through its three labels respectively and the fourth is free. Choose all slopes distinct and greater than $1000F$, with all six intersections in each group at distinct abscissae in $(0,1)$ avoiding the target abscissae. This is possible by successively taking sufficiently steep lines through distinct prescribed abscissae, using generic height for the fourth anchor and avoiding finitely many equalities. Intersections with older lines tend horizontally to the new anchor. Make each of the six intersections a shared label. Add one private label to the fourth line, then pad all rows to size $q$ by private labels in the strip.

For a common affine solution on the four rows with equations $a_i x+b_i$, the shared abscissae impose
$$
                (a_i-a_j)x_{ij}+b_i-b_j=0,\qquad i<j .
$$
Subtract the first affine function. The resulting six-by-six determinant is a nonzero polynomial. Indeed setting $x_{12},x_{23},x_{34}$ to zero and the other three abscissae to one gives two spanning trees, first forcing equality of intercepts and then equality of slopes. Thus arbitrarily small perturbations of the six abscissae force all four functions to agree, implying $P$ using only the prescribed four entries per row.

Before performing this perturbation, temporarily move the target heights to $y_j+\rho x_j^2$ and move the first three lines of each group accordingly, preserving slopes. Use the new intersections and place private labels on the lines. Subtract $\rho x^2$ from every height. The target returns to its original position and all earlier rows are strictly concave. Take $H=200\rho$ for every earlier row with the line before subtraction as center. Choose $\rho>0$ small enough that $H<1$, $FH$ is below every pairwise slope gap among the earlier rows and $H/50<(q+1)^{-2}/B$. Now make the six abscissa perturbations in each group, keeping the heights fixed. They can preserve strict concavity, horizontal order, strip half-width $H/100$ and secant slope errors below $10H$, while making all determinants nonzero. Every earlier triple has absolute residual at most $H/50$, so applying any identity to these actual heights gives the claimed lower bound on its coefficient norm.

This permits very high precision in the abscissae. It does not achieve the simultaneous large number of target rows required by 435.
