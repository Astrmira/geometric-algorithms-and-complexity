# 1310　近似点线表在两侧同时具有局部代数交比

2026-12-24 UTC · 手册第 2 问 · [精确模板](1309_finite_projective_templates_cover_almost_all_extremal_point_line_flags.md#power) · [正则模型](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#main) · [早期表的短区间](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两种不同的精度

令 $N,J$ 为两侧标号数，$I=(NJ)^{2/3}$，$d=\min(I/N,I/J)$。设 $0<w\le1$，$|x_v|,|s_i|\le1$，$|y_v|,|b_i|\le1/w$，且
$$
                 |y_v-s_i x_v-b_i|\le\tau
$$
在所有指定关联上成立。每行横坐标及每束斜率各自落在长 $w$ 闭区间内的项数至多 $g$。令
$$
                   D=(2T/w)^{1+\log\log(4T)},\qquad L=\exp(T^\eta).
$$

**定理。** 对每个固定 $\eta>0$ 存在 $c>0,C>1,T_0$，使得若 $T_0\le T\le d$，$\tau\le D^{-2C}$，则除至多 $(4g+1)T^{-c}I$ 条关联外，可分成关联不交的局部表。每张表两侧各至多 $C T^3$ 个顶点，最小度至少 $T^{1/2}$，且有至少 $T^{7/2}$ 条关联。设该表有 $n$ 个顶点。

* 由四个实际点选一射影标架，每个顶点在此图中离一份实代数模型至多 $D^C\tau$。该模型精确满足一份 $2n-8$ 条指定关联的正则方基，其他指定关联残差至多 $D^C\tau$。
* 在同一张局部表中，任一行四个关联横坐标的交比及任一束四个关联斜率的交比都可在误差 $D^C\tau$ 内用**同一数域**中的数逼近。域次数至多 $L$，每个逼近值的整系数定义多项式次数和对数高度也至多 $L$。
* 若还有 $D^C\tau<\exp(-L)$，该模型的**全部**指定关联精确成立，此时可以用模型的真交比。这里允许不同的非邻接标号在模型中重合，未对所有未指定的关联作保真断言。

<a id="proof"></a>

## 2　证明

先按 1305 第 2 节分色。取 $C,T_0$ 充分大使 $4\tau<w^2$。逐色、逐次从至少 $T^{-c}I$ 条未用关联中取出一张所需小表即可。每色在每个所用邻域的相应间距至少为 $w$。

若取出步骤没有所需常数，对 $c=1/j,\ C=j,\ T\ge j$ 取失败列，令 $j\to\infty$。如 1309 第 2 节，双向分块及 1307 给出两侧规模 $T^{3+o(1)}$、度 $T^{1+o(1)}$ 的子图。1308 的 $B$ 与此处 $D$ 各以对方的固定幂为上界。故残差在 1308 所需意义下可忽略。取该篇的指数为 $\eta/2$。其模型、误差、方基、数域均满足第一条和第二条的规模预算，还给出每个模型关联残差若非零则绝对值至少为 $\exp(-L)$，因为它只是固定复杂度的点积。故最后一条的附加假设足以迫使全部残差为零。

只须说明第二条的交比在没有附加假设时也能读出。固定一行，把其实际点暂换为
$$
           (x_v,s_i x_v+b_i,1)^\top=U x_v+V,\qquad
           U=(1,s_i,0)^\top,\quad V=(0,b_i,1)^\top .
$$
此变动至多 $\tau$。设标架矩阵为 $G$，模型点为 $p_v$。按 1308，可写
$$
                    p_v=\lambda_v G(Ux_v+V)+O(D^{C_0}\tau)
$$
且 $G,G^{-1},\lambda_v,1/\lambda_v$ 均有 $D$ 的固定幂界。取 $GU,GV$ 的三个二阶子式中绝对值最大的一个，记为 $M$。因 $U,V$ 的第一、三分量给出子式一，逆矩阵的幂界保证 $|M|\ge D^{-O(1)}$。用同一对分量读本行的全部两点子式：
$$
            [p_v,p_z]=\lambda_v\lambda_z (x_v-x_z)M
                                         +O(D^{O(1)}\tau).
$$
主项的模至少为 $D^{-O(1)}$。四个这样的量作交比
$[p_1,p_3][p_2,p_4]/([p_1,p_4][p_2,p_3])$，主项的标架因子全部相消，绝对误差至多 $D^{O(1)}\tau$。对斜率用对偶换图和 $(s_i,y_v-x_vs_i,1)$，与齐次线坐标只差固定的符号、置换及共同缩放。两者均只取模型坐标的固定复杂度有理式。若模型上精确关联，所选的两分量在相应射影线上给出真坐标。所有固定幂均被 $j$ 吸收，矛盾。$\square$

<a id="early"></a>

## 3　回到弱网的早期表

若平面弱网没有固定幂次的改进，取 954 推论 2 的表。可把短区间长度 $\omega$ 缩为 $w=\min(\omega,1/(C_1 n_{\rm all}))$，$C_1$ 取足够大。于是 $g=m^{o(1)}$，两侧各 $m^{3+o(1)}$，关联数 $A=m^{4+o(1)}$。对每个固定 $\eta>0$，可取趋于无穷的
$$
                             T=m^{o(1)}
$$
使 $(4g+1)T^{-c}I=o(A)$。这只需 $T^c$ 支配次幂小量 $(4g+1)I/A$ 并再多一个趋于无穷的因子。按 954，$D$ 的任意固定幂乘 $\tau$ 仍为 $o(\min_W H_i)$，也为 $o(1)$。因此定理的前两条适用于几乎全部早期关联。若还知道 $gI/A\le(\log m)^{O(1)}$，则可取 $T=(\log m)^{O(1)}$，选足够小的固定 $\eta$ 时需注意 $c$ 也依赖 $\eta$，不能仅凭这个假设交换量词。

不同表的标架仍可不同。更重要的是，四点交比控制的是一条射影线，而 952 的两点插值使用三个点的**仿射比**，在那里还须知道无穷远点的位置。这些差别妨碍用上述局部模板直接排除整个早期表。

<a id="english"></a>

## English proof

Assume $|x_v|,|s_i|\le1$, $|y_v|,|b_i|\le1/w$ and vertical residuals at most $\tau$ on a prescribed incidence table with $N,J$ vertices on its sides. Any closed interval of length $w$ contains at most $g$ abscissae on a row or slopes in a pencil, counting entries. Use $I,d,D,L$ of Section 1. For fixed $\eta>0$ there exist $c>0,C>1,T_0$ such that for $T_0\le T\le d$ and $\tau\le D^{-2C}$, all but at most $(4g+1)T^{-c}I$ incidences partition into tables with at most $CT^3$ vertices per side, minimum degree at least $T^{1/2}$ and at least $T^{7/2}$ incidences.

In each table a frame of four actual points puts the vertices within $D^C\tau$ of a real algebraic model satisfying a regular basis of $2n-8$ specified equations exactly and the rest to residual at most $D^C\tau$, with $n$ the local vertex count. All ordered cross-ratios of four abscissae on a row or four slopes at a point admit approximations within $D^C\tau$ in one number field of degree at most $L$, with defining degrees and logarithmic heights at most $L$. If $D^C\tau<\exp(-L)$, every specified incidence of the model is exact. No preservation of unspecified nonincidences is required.

Color as in 1305, using $4\tau<w^2$. Within each color it suffices to extract one table whenever at least $T^{-c}I$ incidences remain. Otherwise take failures for $c=1/j,\ C=j,\ T\ge j\to\infty$. As in 1309, localization and 1307 give sizes $T^{3+o(1)}$ and degrees $T^{1+o(1)}$. The parameter $B$ of 1308 and $D$ are bounded by fixed powers of each other. Apply 1308 with exponent $\eta/2$. A nonzero residual of the model has magnitude at least $\exp(-L)$ by the bound on fixed-complexity evaluations. This proves the additional exactness assertion.

For cross-ratios, replace actual points on a row by $Ux_v+V$ as in Section 2 at cost at most $\tau$. The model vectors have the form $\lambda_v G(Ux_v+V)+O(D^{O(1)}\tau)$ with the frame, normalization factors and inverses power bounded. Choose a largest absolute two-row minor $M$ of the columns $GU,GV$. Its magnitude is at least an inverse power of $D$ by applying the inverse matrix and using the unit minor of $U,V$. Thus the projected two-point determinants have main terms $\lambda_v\lambda_z(x_v-x_z)M$ of magnitude at least an inverse power. Use the same projection throughout a row. The four factors in the cross-ratio cancel all normalization and frame factors. The error is $D^{O(1)}\tau$ in absolute value. The dual argument at a point uses $(s_i,y_v-x_vs_i,1)$ with a fixed signed coordinate change. All evaluations have fixed complexity. The powers are absorbed by $j$, a contradiction.

In the planar weak-net obstruction of 954 shrink its separation parameter to $\min(\omega,1/(C_1 n_{\rm all}))$. We have $g=m^{o(1)}$ and $A=m^{4+o(1)}$ incidences. For each fixed $\eta$ choose $T=m^{o(1)}$ growing so that $T^c$ dominates $(4g+1)I/A$ by a diverging factor. Then the first two conclusions cover all but $o(A)$ incidences by 954. The frames are local, and four-point projective data do not specify the three-point affine interpolation weights in 952 without the location of infinity.
