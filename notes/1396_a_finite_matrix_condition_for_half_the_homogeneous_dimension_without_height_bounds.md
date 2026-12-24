# 1396　去掉位数条件的一条充分条件，只问有限实矩阵的非零项

2026-12-24 UTC · 手册第 2 问 · [相邻块](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) · [有序抽取与锥覆盖](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="condition"></a>

## 1　两个下标的费用不对称

令 $p$ 为固定正整数。考虑以下性质 $\mathcal C(p)$。

对每个 $\gamma>0$ 存在 $K,C\ge1$，使任意秩至多 $p$ 的实矩阵 $A$，若有 $M\ge2$ 行、任意有限列，就可给每行 $i$ 一份至多 $K$ 个正数的表 $U_i$，每列 $j$ 一份至多 $C M^\gamma$ 个正数的表 $V_j$，使
$$
           A_{ij}\ne0
       \quad\Longrightarrow\quad
          C^{-1}|A_{ij}|\le uv\le C|A_{ij}|
              \quad\text{对某个 }u\in U_i,\ v\in V_j .               \tag{1}
$$
每一项可以自己选下标。$K,C$ 不得依赖具体矩阵、其尺寸或位数。零项无要求。给矩阵各行、各列单独作任意非零伸缩不改变要求。

**定理。** 若 $\mathcal C(d+1)$ 成立，$d\ge2$，则对任意固定 $\xi>0$，任意 $d$ 维点表关于所有凸集的弱 $1/R$ 网存在大小上界
$$
                        C_{d,\xi} R^{\lceil(d+1)/2\rceil+\xi}.        \tag{2}
$$
允许任意实坐标。特别地，五维只要 $\mathcal C(6)$。本篇没有证明该矩阵性质的一般情形。即使 (2) 成立也没有给出全维的紧阶。

<a id="rows"></a>

## 2　把任意线性形式换成有限行

记 $D=d+1,\ b=\lceil D/2\rceil$。固定 $0<\rho<1$，先证明预选结论。给定任意齐次原列 $v_j=(1,x_j)$，存在一份 $M=O_{d,\rho}(R^{2D})$ 行的矩阵，秩至多 $D$。对每个线性形式 $F$，除至多 $\rho n/R$ 项外，凡 $F(v_j)\ne0$ 都有
$$
             |F(v_j)|/B_D\le a_i|A_{ij}|\le |F(v_j)|                \tag{3}
$$
其中 $i$ 属于由 $F$ 确定的至多 $B_D$ 行，每个 $a_i>0$ 也只依赖 $F$ 及该行。$B_D$ 不依赖 $\rho$。

事实上用 1379 引理 3，将形式系数作为 $D$ 维参数，测试为 $F\mapsto F(v_j)$。取分辨率 $s=R/\rho$，多项式函数增长指数 $D$ 足够。用所有锥生成元在各列上的取值作行，必要时补零行。行数为 $O_D(s^D\log^{7D+7}(2s))$，可放宽到上述界。每锥内非例外项按 1379 式 (4) 分解成同号项，保留最大项即可。矩阵是线性求值表，故秩满足要求。

<a id="common"></a>

## 3　不同的列下标不要求同步

令 $0<\zeta<1$ 后定，先在 $\mathcal C(D)$ 中取 $\gamma=\zeta/(2D)$。预选后的每列有至多 $T=O_{d,\zeta,\rho}(R^\zeta)$ 个正数。对任一 $F$，结合 (1)、(3)，在非例外标号上 $|F(v_j)|$ 可由表中某一数乘以一份未知单位读出，误差因子至多 $B_D C$。单位只可能取 $B_D K$ 个值，独立于 $R,\rho$。具体地，单位为 $a_i u$。同一个标号给不同的 $F$ 可以用不同的列下标。

先假设全表一般位置。对任何 $k=\lceil n/R\rceil$ 项，用 1379 引理 4 的单系统抽取，得到长的正比例分离组。先依 $B_DC,D$ 选择分离倍率，再依 $(B_D K)^D$ 选择组数，使按单位向量作一次有限抽屉选择后还能放下 1387 全部位置，包括切口的空组。抽取得到比例 $c_0>0$ 后，再定 $\rho<c_0/(2D)$。因此删去全部 $D$ 行的异常仍每组至少留 $c_0 k/2$ 项。先在每组内留同一单位向量的最大类，再保留足够多有相同单位向量的组。最终每组有至少 $ck$ 项，$c>0$ 为常数。各行在各组的**单位**一致。列下标可以逐个标号不同，完全不按它筛组。

<a id="ratios"></a>

## 4　只排序一份并表

在每一列 $j$ 收录所有 $v/v'$，$v,v'\in V_j$，附原标号。把这些记录合为一份非降表，长度至多 $nT^2$。取 $v_0=\lceil R^{6\zeta}\rceil$，均分为至多 $v_0$ 份。每份记两端值，并对其中**不同的原标号**取递归网，门槛为 $ck/2$。若目标凸包未被这些网命中，则任一保留的空组提供给任一指定切口的 $ck$ 份合适记录，不可能都落在同一份。因此有记录端值介于合适记录的最小和最大值之间。即使相邻份有相同数值也成立。

对每个块切口，取右行与左行之比的一个上述端值，并在两侧标记上分别取左行与右行的列读数。选对时，切口门槛及两个标记读数中的两份单位相消。因为空组两侧与整块之间留有足够多组，乘除的固定误差不影响 1387 的对角占优结论。所得系数比的选择数每切口至多 $2v_0 T^2$。不必知道任何一行的实际单位、原标号的颜色或某个端值来自哪一列。

每个有序 $b$ 元组取全部相邻系数比选择，将仿射平均并入同一张保重数的表。每个从指定标记组取出的元组，至少有一个像落在同一份由 $D$ 个固定参考标号张成的单形内。因此按阈值 $(ck)^b$ 在并表上取单形强网，费用至多
$$
                 O_{d,\zeta}(R^b (2v_0 T^2)^{b-1}\log(2R))
                  =O_{d,\zeta}(R^{b+8\zeta(b-1)}\log(2R)).           \tag{4}
$$

<a id="induct"></a>

## 5　递归

取 $6\zeta<1,\ 8\zeta(b-1)<\xi$。$R$ 有界时用经典弱网。$n\le R^b$ 时取全表。其余情况 $k$ 足够大，且任一排序子表至多 $nT^2/v_0+1$ 项，子比值至多 $C' R^{1-4\zeta}$。在 (2) 的归纳中全部子表份额至多
$$
                      O_{d,\xi}(R^{6\zeta-4\zeta(b+\xi)})=o(1),
$$
因为 $b\ge2$。子表非空且值得递归时对原始标号数严格减小。式 (4) 吸收于目标。一般位置限制通过 1379 第 12 节的有限族空交保持去掉。$\square$

注意第一步的有限行数只以 $R$ 为参数。允许 $K$ 也增长到 $M^\gamma$ 会破坏第 3 节选常数的次序。第 4 节的并表只能解决列下标自由变化。

<a id="english"></a>

## English proof

Consider property $\mathcal C(p)$. For each $\gamma>0$ let there be constants $K,C$ such that every real matrix of rank at most $p$ with $M\ge2$ rows and arbitrarily many finite columns admits positive lists $U_i,V_j$ of sizes at most $K,CM^\gamma$ respectively. Every nonzero $|A_{ij}|$ must be approximated within a factor $C$ by some $uv$, $u\in U_i,v\in V_j$. We show that $\mathcal C(d+1)$ implies (2) for every $\xi>0$ and $d\ge2$.

Write $D=d+1$, $b=\lceil D/2\rceil$, choose $\zeta>0$ with $6\zeta<1$ and $8\zeta(b-1)<\xi$, and take $\gamma=\zeta/(2D)$. On the space of linear forms on homogeneous input columns use 1379, Lemma 3, at resolution $R/\rho$, with $\rho$ a small fixed constant. Evaluate all cone generators on the original columns to make a matrix of rank at most $D$ with $O_{d,\rho}(R^{2D})$ rows. For every form $F$ there are at most $B_D$ fixed generator rows, with coefficients depending on $F$, such that except on at most $\rho n/R$ labels each nonzero absolute evaluation is read by one weighted row up to factor $B_D$. This follows by taking the largest term of the same-sign sum. The constant $B_D$ is independent of $\rho$.

The matrix hypothesis now supplies lists of size $T=O_{d,\rho,\zeta}(R^\zeta)$ per label. For each form, outside the exceptions, its positive values can be read to factor $B_D C$ by some list entry times one of at most $B_D K$ possible units. On a generic heavy list use ordered extraction in full space as in 1379, Lemma 4. Choose separation first and then length allowing a finite selection among $(B_D K)^D$ unit vectors. After obtaining the group fraction $c_0$ choose $\rho<c_0/(2D)$. Remove all exceptional labels and select a most frequent unit vector per group, then enough groups with the same vector. Each group has at least $ck$ labels. We do not restrict the index used in each column.

For each label record all ratios of its list entries. Pool the records with their labels and sort, splitting into at most $v_0=\lceil R^{6\zeta}\rceil$ equal parts up to rounding. On the distinct original labels of each part recurse at threshold $ck/2$. On a missed hull the valid records for a cut in a reserved group cannot lie in one part. Thus a recorded extreme value lies between the extreme valid ratios. The two unknown units cancel against the two mark readings at that cut. With sufficiently separated slots this is enough for 1387. Each cut uses at most $2v_0 T^2$ choices.

Pool all outputs on all ordered $b$-tuples, including all choices with multiplicity. At least $(ck)^b$ tuples supply an image in the same reference simplex. A simplex strong net costs (4). For $n>R^b$ and large $R$ each child has ratio at most $C'R^{1-4\zeta}$. Their total share in (2) tends to zero since $6\zeta-4\zeta(b+\xi)<0$. Use the entire input for $n\le R^b$ and classical weak nets for bounded ratios. The finite empty-intersection transfer of 1379 removes the genericity assumption. $\square$
