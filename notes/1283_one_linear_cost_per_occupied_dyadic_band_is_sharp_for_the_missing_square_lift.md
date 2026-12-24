# 1283　缺一个平方的提升，每个用到的倍增斜率档都恰好付一次费用

2026-12-24 UTC · 手册第 2 问 · [缺方差下界](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#main) · [取整后的四面体](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　斜率集合可以任取，甚至连续

取 $s\ge0$、正偶数 $M$。在标号
$$
       x\in[M]_0^s,\quad z\in[M]_0,\quad y\in[(s+2)M]_0
$$
上使用提升
$$
              (x,z,y,(x_i x_j)_{i\le j},xz,xy,zy).                    \tag{1}
$$
取任意非空集合 $\mathcal C\subseteq[0,M]$。定义 $L$ 为 $\mathcal C$ 遇到的斜率档数，档为 $[0,1)$ 与 $[2^j,2^{j+1})$，整数 $j\ge0$。取以下每张表的所有至少一半子集的像凸包。
$$
           y=\lfloor(a\cdot x+cz)/M\rfloor+b,\qquad
              a\in[M]_0^s,\quad c\in\mathcal C,\quad b\in[M]_0.       \tag{2}
$$

**定理 1。** 此族的最小横截数是
$$
                            \Theta_s(M^{s+1} L).                     \tag{3}
$$
上界还允许在每条记录中按 $x$ 独立选任意实数 $c_x\in\mathcal C,\lambda_x\in\mathbb R$，只需
$$
                           y=\lfloor c_x z/M+\lambda_x\rfloor
$$
全部在允许的高度中。上界允许再对提升作同一仿射映射。该结论不涉及 (1) 上没有列入测试的其他重凸集。

**下界。** 当有正整数起点的档被用到时，去掉 $[0,1)$ 后按档号奇偶留多的一类，每档留一个 $c$，至少留 $L/4$ 个。依次相邻的值相差至少两倍。[1281 第 2–3 节](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#res) 的证明只需此性质和 $c\ge1$，故给出 (3) 下界。$s=0$ 时去掉全部 $x$ 及矩阵的项，直接用 $U=Z-\mu_Z$。若只用第一档，任取其中一个 $c$，由均值给出的半开区间，每个 $a$ 仍只有一个 $b$。固定 $c$ 的互补宽度不变，每个合用的 $x$ 直接标出 $M$ 项即可。

<a id="fiber"></a>

## 2　只数某个固定 $x$ 上的费用

取一个固定的 $x$，令 $t=z/M$，把高度上限放宽为 $C M$，其中 $C=s+2$。在这个子表上，(1) 是
$$
                             (t,y,ty)\in\mathbb R^3                 \tag{4}
$$
的仿射像。考察所有允许的 $c,\lambda$ 和任意至少 $M/2$ 个被选位置。我们将在 (4) 中用 $O_C(M L)$ 个点命中这些测试。这样对 $M^s$ 种 $x$ 分别付费即可，因为一张表至少选了一半的位置，必有某个 $x$ 上选了至少一半。

用 [1282](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#main) 的引理，令 $\delta=1/2$，必要时把球半径 $\rho$ 缩至小于 $1/4$。小分母情形用 [该篇第 4 节](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#exception) 的 $O_C(M)$ 份清单，每份有至多 $M$ 项，重性至少为 $1/(4B+6)$。每份用常数个点即可，以下给出直接证明。逐份按 $z\bmod q$ 分组。某一余数类保有至少 $M/(q(4B+6))$ 个被选位置。在一类中 $y$ 是 $t$ 的仿射函数，故 (4) 是 $(t,t^2)$ 的仿射像。对 $M$ 大于只依赖 $B$ 的常数时，选中横坐标里能取到间距至少 $1/(4q(4B+6))$ 的三个点，取最小、中位、最大即可。它们在抛物线上形成的三角形的二倍面积是三个差的乘积，周长有常数上界，故内切圆半径有正的常数下界。在单位方形内固定一份足够细的常数网格，取其仿射像即可。小 $M$ 直接取全部输入。

<a id="grid"></a>

## 3　对一个档只须 $O(M)$ 个预选实点

在其余情形，$c>0$ 且 $c$ 不在 $[0,1)$，固定其档 $A\le c<2A$。用仿射变量 $T,Y,W$ 表示 (4) 的三个坐标。可逆仿射变换
$$
          (T,Y,W)\longmapsto
          \left(T,\ Y-cT-\lambda,\ (W-\lambda T)/c\right)           \tag{5}
$$
在每个样本处恰给出 $(t,e,t^2+te/c)$。对任一被选子集，其像凸包内有一个半径 $\rho$ 的球。

预选 $T$ 为 $[0,1]$ 中间距至多 $\rho/4$ 的等距网，$Y$ 为 $[0,CM]$ 中间距至多 $\rho/4$ 的网，包括端点。给每对 $T,Y$ 预选
$$
                         W=TY+j\, A\rho/4,\qquad
                      j\in\mathbb Z,\quad |j|\le 40/\rho .
$$
每档共 $O_C(M)$ 个点。

确实，将球心写成 $(t_0,e_0,w_0)$。坐标范围给出 $0\le t_0\le1$，$|e_0|\le1$，$|w_0|\le2$。先选 $|T-t_0|\le\rho/4$。若 $Y_*=cT+\lambda+e_0$，则 $0\le Y_*\le CM$，因为 $(T,e_0,w_0)$ 在球内，逆像在原凸包内。可取 $|Y-Y_*|\le\rho/4$。最后
$$
                 |\lambda T+cw_0-TY|
              \le c|w_0|+T(cT+|e_0|+\rho/4)
              \le 3c+2\le8A .
$$
某个预选 $W$ 与 $\lambda T+cw_0$ 的差至多 $A\rho/4$。在 (5) 的像里三项误差各至多 $\rho/4$，故确在球内。以上选择只在命中性证明中使用 $c,\lambda$ 和球心，预取点集只依赖 $A,M,C,\rho$。$\square$

<a id="meaning"></a>

## 4　为什么增加斜率数没有再改进一般下界

若把 1281 的倍增表扩到区间 $[0,M]$ 内的所有斜率，(3) 只多常数倍。要超过这一构造，必须改动查询、标号分布、坐标或它们的关系。尤其不能把 (3) 当作一般 $f_3(R)$ 的上界。$s=0$ 的表只有 $\Theta(M\log M)$，而一般三维问题已有 [Bhore、Browne 和 Zheng](https://arxiv.org/abs/2610.40982) 的 $\Omega(R^{3/2})$。

<a id="english"></a>

## English proof

For integer $s\ge0$ and even $M$ use (1) and (2) with the first $M$ nonnegative integers for each $x$ coordinate, $z$, each $a$ coordinate and $b$, and the first $(s+2)M$ heights. Let $\mathcal C$ be any nonempty subset of $[0,M]$. Let $L$ count the occupied bands $[0,1)$ and $[2^j,2^{j+1})$ for integers $j\ge0$. The piercing number of all hulls of at least half of each row is $\Theta_s(M^{s+1}L)$.

For the lower bound, outside the initial band keep one slope in each occupied band of the more numerous parity. This retains at least $L/4$ slopes if any higher band occurs. The proof in 1281 only needs slopes at least one growing by factors at least two. For $s=0$ use $U=Z-\mu_Z$. If only the initial band occurs use one slope and all $M$ positions $z$ at each marked $x$ in the complementary width argument.

For the upper bound some fixed $x$ has at least $M/2$ chosen entries. On each of the $M^s$ fibers (1) is an affine image of $(t,y,ty)$ with $t=z/M$. Allow arbitrary rows $y=\lfloor ct+\lambda\rfloor$ with real $\lambda$, $c\in\mathcal C$ and legal heights in $[0,CM]$, $C=s+2$. Apply 1282 with density $1/2$. In the small denominator alternative its $O_C(M)$ lists need constant size weak nets at constant density. Split each list into the bounded number of residue classes modulo $q$. One class still has a constant fraction of the $M$ indices selected. There the lifted list is an affine image of $(t,t^2)$. For large $M$ the first, median and last selected positions of that class give three abscissae separated by a positive constant. The triangle on the parabola has twice its area equal to the product of the three differences and bounded perimeter, so has inradius bounded below. Use the image of a sufficiently fine constant mesh in the unit square. For bounded $M$ take all the labels.

Otherwise $c$ belongs to a band $A\le c<2A$ with $A\ge1$. Under the invertible affine map (5) the selected hull contains a ball of radius $\rho$, with $\rho<1/4$ fixed independently of the row. Preselect a mesh of spacing at most $\rho/4$ on $[0,1]$ for $T$ and on $[0,CM]$ for $Y$, including the endpoints. For each pair take $W=TY+j A\rho/4$ for integers $|j|\le 40/\rho$. This takes $O_C(M)$ points per band.

Write the ball center as $(t_0,e_0,w_0)$ with $0\le t_0\le1$, $|e_0|\le1$ and $|w_0|\le2$. Choose $T$ within $\rho/4$ of $t_0$. The point $(T,e_0,w_0)$ is in the ball, so $cT+\lambda+e_0$ is in the height interval. Choose $Y$ within $\rho/4$ of this value. Then $|\lambda T+cw_0-TY|\le3c+2\le8A$. Some preselected $W$ is within $A\rho/4$ of $\lambda T+cw_0$. All three transformed coordinates are within $\rho/4$ of the corresponding center coordinates, giving a hit. This proves the bound, even if the slope and intercept vary freely with $x$. It covers only the specified queries. $\square$
