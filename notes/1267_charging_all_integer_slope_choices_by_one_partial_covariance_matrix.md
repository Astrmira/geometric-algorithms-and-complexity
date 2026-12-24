# 1267　同一个部分协方差矩阵控制所有整数斜率的标记费用

2026-12-24 UTC · 手册第 2 问 · [五维构造](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) · [完整二阶矩](265_projecting_flat_queries_and_quadratic_moments.md#transfer) · [English proof](#english)

<a id="main"></a>

## 1　斜率和标号的盒子

固定 $s\ge1$，整数 $L\ge q\ge2$。令 $X=(X_1,\ldots,X_s)$。取
$$
   X_1=GJ+i,\qquad G=4q,\quad i,J\in[q]_0,\qquad
   X_j\in[L]_0\quad(2\le j\le s).
$$
$[N]_0$ 从零起有 $N$ 个整数。每张表有 $M=q^2 L^{s-1}$ 项，遍历上述全部选择。表用
$$
         Y=a\cdot X+cJ+b,\qquad
        a_1,c\in[q]_0,\quad a_2,\ldots,a_s\in[L]_0                 \tag{1}
$$
定义，截距 $b$ 可任取有限多种，不重复同一参数组。保留以下坐标。
$$
                 \left(X,J,Y,\ (X_j X_l)_{j\le l},\
                                  XJ,\ XY\right).                 \tag{2}
$$
最后两项各为 $s$ 维向量。没有 $J^2$、$JY$ 和 $Y^2$。

**引理 1。** 对空间中任意一点 $z$，在每张表中可标出一批标号，全部表合计至多 $C_s M$ 项，使每张表中凡凸包包含 $z$ 的子集都与该表的标记相交。标记可以逐表不同，按表重复计数。截距选择数不影响界。

<a id="support"></a>

## 2　固定公共支撑空间

只考虑整表凸包包含 $z$ 的参数组。把任意凸表示的系数看作概率。各均值和
$$
   V=\operatorname{Cov}(X,X),\quad
   W=\operatorname{Cov}(X,J),\qquad D=\operatorname{Cov}(X,Y)
$$
从 (2) 读出，不随表示改变。每个参数组满足
$$
                 Va+cW=D,\qquad b=\mu_Y-a\cdot\mu_X-c\mu_J .      \tag{3}
$$
$X$ 的每一份支撑均落在 $\mu_X+\operatorname{im}V$，因为沿核的方差为零。令 $r=\operatorname{rank} V$。可取 $r$ 个坐标 $I$ 使 $V_{II}$ 正定，且向这些坐标投影在该支撑空间上单射。由 $V$ 的 Gram 表示选取一组基即可。若 $V_{11}>0$ 则要求 $1\in I$。

当 $V_{11}=0$，$X_1$ 及 $J$ 固定。此时 $1\notin I$，给定 $a$ 在 $I$ 外的分量及 $c$ 后，(3) 决定其余参数。共至多 $q^2 L^{s-1-r}$ 张表，每张表的公共空间内至多 $L^r$ 项，标掉它们即可。这包括 $r=0$。

<a id="packing"></a>

## 3　剩余整数系数的间隔

设 $V_{11}>0$。按 $I$ 外的斜率分组，共至多 $L^{s-r}$ 组。在同一组中 $c$ 决定 $a_I$ 和 $b$。单表在公共空间中至多有 $q^2 L^{r-1}$ 项。须证明**一整组**仅需这个量级。

若 $W_1=0$，由 [1266 的差积](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#cost)，$J$ 恒定，每张表只有 $qL^{r-1}$ 个可能标号，乘至多 $q$ 张表即够。以下 $W_1>0$。设组内共有 $h$ 张表，$h\ge2$，单张表直接全标。取两个最近的 $c$，以 $\Delta$ 记这两份参数之差，则
$$
                      1\le|\Delta c|\le(q-1)/(h-1).
$$
必有某个 $j\in I\setminus\{1\}$ 满足 $|\Delta a_j|\ge1$。否则 (3) 第一行给
$$
              |\Delta a_1|=|\Delta c|\, W_1/V_{11}
                       \le(q-1)/(G-q+1)<1.
$$
整数性迫使 $\Delta a_1=0$，与 $W_1>0$ 矛盾。特别地，$r=1$ 时这类多表组根本不会出现。

<a id="slab"></a>

## 4　用已知坐标消去块号的主要变化

在**任一张**相关表、**任一份**表示上，(3) 的差给出
$$
       \operatorname{Cov}(X,\Delta a\cdot X+\Delta c\,J)=0.
$$
不是要在其他表上重新假设那两张表的逐点等式。这里用的是共同的 $V,W$。记
$$
           T=\Delta a\cdot X+\Delta c\, X_1/G,\qquad
           e=J-X_1/G=-i/G .
$$
$T$ 对 $X$ 线性，故
$$
  0=\operatorname{Cov}(T,T+\Delta c\,e),\qquad
              \sqrt{\operatorname{Var}T}\le |\Delta c|
                        \sqrt{\operatorname{Var}e}\le|\Delta c|/4 .
$$
方差为零时不必相除。每份表示至少有一项满足
$$
                         |T-\mathbb ET|\le|\Delta c|/4.             \tag{4}
$$
由于 $\mathbb ET$ 也固定，在每张表中标记公共空间内满足 (4) 的全部项。

$T$ 只用 $I$ 内坐标。在其中固定除 $X_j$ 外的坐标，$X_j$ 的系数为非零整数。故至多有 $1+|\Delta c|/2$ 种整数选择。投影单射给出整组费用
$$
          h q^2 L^{r-2}(1+|\Delta c|/2)
                  \le 2q^2 L^{r-2}q\le 2q^2 L^{r-1}.
$$
乘至多 $L^{s-r}$ 组即得 $2M$。$\square$

若仅用 $J$ 的取值范围控制方差，这一步会多损失一个 $q$ 因子。写出 $J-X_1/G$ 后，薄带宽度只取决于同组最接近的两种整数系数。

<a id="english"></a>

## English proof

Use (1) on the grid $X_1=GJ+i$, $G=4q$, $i,J\in[q]_0$, $X_j\in[L]_0$ for $j>1$, with $L\ge q\ge2$. Here $[N]_0$ consists of the first $N$ nonnegative integers. Take the partial moment lift (2), where $XJ,XY$ are vectors. For any point $z$ we can mark at most $2M$ labels in total, counted separately by table, $M=q^2L^{s-1}$. Every subset of one table with hull containing $z$ must contain a mark on that table. Intercepts can belong to any finite list without duplicated parameter choices.

Consider tables whose full hull contains $z$. All convex representations give the same means, covariance matrix $V$ of $X$ and covariance vectors $W,D$ with $J,Y$ respectively. Thus (3) holds and all supports lie in $\mu_X+\operatorname{im} V$ by zero variance on the kernel. Put $r=\operatorname{rank}V$. Choose $r$ coordinates $I$ with $V_{II}$ positive definite, including coordinate one if $V_{11}>0$. This is a basis selection in a Gram representation. Projection to $I$ is injective on the common affine space.

If $V_{11}=0$, $X_1,J$ are fixed. The slopes outside $I$ and $c$ determine all other parameters by (3). At most $q^2L^{s-1-r}$ tables need at most $L^r$ labels each. Otherwise group by the slopes outside $I$, obtaining at most $L^{s-r}$ groups. In one group $c$ fixes the rest. A single table has at most $q^2 L^{r-1}$ labels in the common space. If $W_1=0$, the pairwise difference argument of [1266](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#cost) fixes $J$. Each of at most $q$ tables in a group then costs at most $qL^{r-1}$.

Suppose $W_1>0$ and a group has $h\ge2$ tables. Take differences of the two closest coefficients $c$, so $1\le|\Delta c|\le(q-1)/(h-1)$. Some $\Delta a_j$ with $j\in I\setminus\{1\}$ is a nonzero integer. Otherwise (3) gives $|\Delta a_1|=|\Delta c|W_1/V_{11}\le(q-1)/(G-q+1)<1$ by the same pairwise estimate, forcing $\Delta a_1=0$, impossible.

In every representation of any relevant table, $\operatorname{Cov}(X,\Delta a\cdot X+\Delta c\,J)=0$ since $V,W$ are common. Write $T=\Delta a\cdot X+\Delta c\,X_1/G$ and $e=J-X_1/G=-i/G$. Then $\operatorname{Cov}(T,T+\Delta c\,e)=0$, so the standard deviation of $T$ is at most $|\Delta c|/4$. Some supported label satisfies (4). Mark every label in the common space satisfying (4) on each table of the group. The mean is common and $T$ uses only $I$. Fixing all but $X_j$ there leaves at most $1+|\Delta c|/2$ integers. The total per group is at most $h q^2 L^{r-2}(1+|\Delta c|/2)\le2 q^2 L^{r-1}$. Multiply by the group count to obtain $2M$. $\square$
