# 2036　三点弦高的精度、投影后的颜色和一维差图

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [多项式商](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#main) · [匹配](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) · [平面模型](2037_subquadratic_rapid_incidences_on_five_parallel_lines_and_polar_blowup_trees.md#main) · [有限核验](../experiments/handbook_20261223/five_parallel_lines_and_paired_microclone_trees.py) · [English proof](#english)

<a id="main"></a>

## 1　横距比不可略去

设一行在三个位置 $a<b<c$ 取 $p_t=(x_t,y_t)$，其相对于某仿射函数的有符号竖差为 $h_t$，深度为 $\lambda_t=-\log_2|h_t|$。假设
$$
 \mu=(x_c-x_a)/(x_c-x_b),\quad
 |\mu|+|\mu-1|\le 2^{E+1},\quad
 \lambda_b,\lambda_c\ge\lambda_a+98E,\quad E\ge 15 .
$$
则用后两点的直线在第一点读出的**竖差**为
$$
 G=y_a-\mu y_b+(\mu-1)y_c=h_a-\mu h_b+(\mu-1)h_c,\qquad
 |G/h_a-1|\le 2^{1-97E}.
$$
故 $-\log_2|G|$ 读出 $\lambda_a$ 的误差小于一。若在位置 $a$ 共用一个标号的两行深度至少相隔 $E$，三标号就确定整行。该式不要求位置连续。若不控制横距比，取 $x_a=0,x_b=1,x_c=1+\epsilon$ 可使 $\mu h_b$ 任意大。改用垂距还须除以后两点连线斜率 $s$ 所给的 $\sqrt{1+s^2}$。

## 2　只在对数的二进档上作一般计数

固定三位置，标号任取实坐标，令颜色为 $\lfloor\log_2(2+\max(0,-\log_2|G|))\rfloor$。任意 $u\ge1$ 个分列标号诱导 $O(u)$ 种颜色。事实上 $G$ 是 $2u$ 个实数的有界次整系数多项式之商，系数绝对值之和有绝对界。在正对数超过 $10$ 的颜色中隔固定多个档取一个代表，使相邻读数之比至少四。若有 $l$ 个，则零一子集和间距至少一。清共同分母后按 [1483 式 (2)](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#main) 的乘积证明，用二元数字得
$$
              2^l\le {2u+2l\choose 2u}(1+C l).
$$
若 $l/u$ 无界，取对数除以 $l$ 即矛盾。其余颜色只有常数种。

每列至多 $M$ 个标号。对每种颜色取一份极大不交三元组族，以其顶点并为覆盖 $U_c$。由 [1586](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) 对匹配大小按二进档求和，某个绝对 $a>1/3$ 满足
$$
                       \sum_c|U_c|=O(M^{2-a}\log(2M)).
$$
这种颜色不保证与第一标号一起确定行。相差 $E$ 的两个深度可以在同一二进档。

在素域中取行 $(k,m,k+m,k+2m,\ldots)$，系数互异且非零，$k,m$ 任取。任两位置确定行。用 $m$ 作颜色，含第二位置的投影在小点集上只见线性多种颜色。但投影至第一、第三位置时取 $0\le k<s$、$k+m\in\{s,2s,\ldots,s^2\}$，$s^2<p$，用 $2s$ 个标号就见 $s^2$ 种颜色。对任何略去第二位置的三列，固定 $m$ 后改变 $k$ 还得到大小 $p$ 的匹配。完整行上的星形颜色类不能代替各投影的假设。

<a id="line"></a>

## 3　一维差图

实轴两侧各有至多 $M$ 个标号，边长为端点差的绝对值且为正。同一顶点上的边长两两相差至少八倍，则边数 $O(M\log(2M))$。用平移量 $0,1/3,2/3$ 的三套嵌套二进网格，先缩放使全体直径小于 $1/16$。边长 $d$，取 $3d<2^{-j}\le 6d$，三套边界模该长度相距 $2^{-j}/3$，故有一格包含两端。在这套树上把边交给两端最低公共祖先，并由人数较少的孩子中的端点支付。祖先长度 $l$ 满足 $d\le l\le6d$，每端在一个祖先至多支付一次。每次支付向上人口至少加倍，只需计有分支的层，重合点作为同一叶内的标号保留。

取 $M=2^r$，把 $0\le z<2M$ 的二进位按十六进制读成实数，偶数和奇数分作两侧。偶数 $z$ 连向将第零位和第 $t$ 位各翻转一次所得的奇数，$0\le t\le r$，重合位只翻一次。每个端点各有一条长度 $1$ 的边和各一条长度在 $[16^t-1,16^t+1]$ 的边（$t\ge1$），满足要求，边数 $M(r+1)$。任意 $M$ 可向下取二次幂。

---

<a id="english"></a>

# Accuracy of three-point readings, projected colors and differences on a line

For three slots define the signed vertical errors $h_t$ and the depths as in §1. The chord extrapolation $G$ cancels the affine reference exactly. The displayed bound follows by dividing the two remaining errors by $|h_a|$. An $E$ separation at the first label makes this triple injective. An arbitrarily short final gap can amplify the second error, and perpendicular distance has an additional slope factor.

For $u$ labeled points, $G$ is a quotient of degree at most two in $2u$ coordinates with bounded integer coefficients. Among the dyadic bins of the positive log depths above ten, take one residue class with constant spacing so successive readings have ratio at least four. Their binary subset sums are separated by one. Multiplying the corresponding quotients and clearing a common denominator gives degree at most $2l$ and logarithmic coefficient norm $O(l)$ for $l$ representatives. The integer linear form bound on the monomials gives the displayed inequality in §2. It implies $l=O(u)$. Applying [1586](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) to dyadic matching sizes gives the stated total size of maximal matching covers. A dyadic bin need not distinguish different depths at a common first label.

In the finite field example every pair of slots is invertible, but color $m$ is a star only when slot two is present. Taking $k$ and $k+m$ in the two sets displayed above yields $s^2$ different positive differences below $p$. On three slots excluding slot two each fixed color has a matching of size $p$.

For positive lengths separated by a factor eight at each vertex use the three shifted dyadic grids of §3 after rescaling. Some grid contains both ends in a cell of length at most six times the distance. Charge the lower population child at the least common ancestor. Each vertex pays at most once there and its population doubles each time. This gives $O(M\log(2M))$. Reading the binary digits of $0,\ldots,2M-1$ in base sixteen and toggling the stated bits gives $M(1+\log_2 M)$ edges when $M$ is a power of two, with the required separation on both sides.
