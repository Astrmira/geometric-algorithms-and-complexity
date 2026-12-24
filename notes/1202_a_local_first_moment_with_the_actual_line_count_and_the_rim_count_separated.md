# 1202　凸窗中分开计真实交线和边界面，虚端费用只多一轮的倍率

2026-12-24 UTC · [凸窗区域与提前](170_window_zones_and_successive_sampling.md#vertices) · [局部名单](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#cost) · [单形配额](1201_testing_real_simplex_traces_without_a_quota_on_an_entire_intermediate_polytope.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一窗多轮插入的局部费用

取一只 $g$ 面的紧满维简单凸窗 $B$，$N$ 张原片，窗壁、各片和支撑满足 170 的一般位置条件。原片不必包含于窗。依 1200 作 $J$ 轮局部插入，各轮入样概率为
$$
                p_i=\rho\,s^{i/J-1},\qquad 1\le i\le J .
$$
取 $s^{1/J}\ge2$，$0<\rho\le1$，$D_0\ge1$ 且 $N\le D_0/q$。记

* $I=q^{d-1}$ 乘以在开窗内有真实公共点的 $(d-1)$ 元组数；
* $M$ 为在开窗内有真实公共点的 $d$ 元组数；
* $R$ 为进入开窗的实际原片边界面数，每片至多 $d$ 个；
* $V$ 为最终各室按格计重的顶点总数。

设 $\rho=c\,sq\log(2s)$，$c\ge1$，则
$$
 \begin{aligned}
 \mathbb E V\le C_{d,J,c}\big[&
          (2+g)^d(1+D_0 s\log(2s))^{d-2}\\
       &+(s\log(2s))^{d-1} I+\rho^d M\\
       &+(2+g)^d D_0^{d-1}
          s^{d-1+1/J}\log^d(2s)\, qR\big].                    \tag{1}
 \end{aligned}
$$
对 1201 的成功事件条件化只会把上界乘二。特别是第一行没有把一只多胞体的整体名单代成单形配额。

<a id="low"></a>

## 2　窗壁和真实公共点

每个顶点由 $d$ 道独立支撑给出，到访格数至多 $2^d$。若只用至多 $d-2$ 个原标号，按每位至少入选一次的概率至多 $2\rho$，得到 (1) 第一行。若用 $d-1$ 个原标号，没有一位在顶点处为虚，则其交线遇到开窗。这里沿交线往窗内移动一小段，若原顶点已经落在某张原片的相对边界，则会有一道额外的独立等式，为一般位置所排除。每条这样的交线在窗边界至多给两点。若有标号在该顶点为虚，它在窗内入选时有实际部分进入开窗，故它的一个边界面进入开窗。直接指定它及其余 $d-2$ 个标号即可，费用至多 $C_d\rho^{d-1} R N^{d-2}$，被 (1) 最后一行吸收。这里即使给定交线的顶点为虚，仍只取它与窗边界的至多两个交点。

用足 $d$ 个原标号且都实际到达的情形付给 $\rho^d M$。余下只须算开窗内至少一位为虚的顶点。

<a id="late"></a>

## 3　一个虚标号

固定一位 $f$，使其支撑 $H_f$ 通过所计顶点而原片未到。沿产生该顶点的路径，$f$ 在某轮 $j$ 被用到。激活它的旧开格遇到 $T_f$，闭包含所计顶点。由连线从真实部分走向虚点，必有一张边界面 $E$ 进入该旧开格。因此求和只须 $R$ 份资料。令 $L=\operatorname{aff} E$。当 $j=1$，这位的全部费用至多
$$
                       C_d p_1(1+N\rho)^{d-1}.
$$

当 $j\ge2$，在 $H_f$ 内看 $L$ 的区域，之前的各轮不抽 $f$。设上一轮结束后，开部遇 $L$ 的截格的顶点总数为 $Z_{j-1}$，所有旧墙顶点都计入。170 引理 2、3 及第 4 节的交线提前法给出
$$
           \mathbb E Z_{j-1}
             \le C_{d,J}(2+g)^d(1+Np_{j-1})^{d-2}.             \tag{2}
$$
这里需要说明小于单位期望时如何起步。若 $Np_{j-1}\le1$，全部先前入样次数的固定阶矩有界，直接按 $d-1$ 张紧墙计。若中间有第一轮 $i$ 使 $Np_i>1$，先前入样次数的所有固定阶矩仍有界。在 $H_f$ 内对每个先前格使用 170 引理 2，包括旧墙的交线只须选 $d-2$ 道支撑。为免对 $g$ 重复乘幂，先前格数至多是先前入样次数加一的 $d-1$ 次幂乘维数常数，因为全补齐后在原窗内的排列已有此界。由此本轮至多花 $C_{d,J}(2+g)^d(1+Np_i)^{d-2}$。其后才连续使用 170 式 (5)，故 (2) 对所有轮次均成立。

把顶点的其余紧标号提前到 $j-1$ 轮。固定到 $j-2$ 轮的历史，未用这一轮以前的紧墙仍视为旧墙。所需的每一个新标号不论实际在哪一轮出场，都在所考察的第 $j-2$ 轮开格中可以激活。对这些标号，实际入样的概率至多 $(2\rho)^k$，强制一同提前的概率为 $p_{j-1}^k$，$k\le d-1$。提前后在 $H_f$ 中从 $L$ 上的旧格内点连向该顶点，紧等式保证仍有一个遇 $L$ 的区域格把它作为顶点。由该顶点的紧墙可找回标号和先前所在的格，重数有维数上界。这是 170 第 5 节的同一计数。故这一位和一轮的期望费用至多
$$
           C_d p_j (2\rho/p_{j-1})^{d-1}\mathbb E Z_{j-1}.     \tag{3}
$$
由于 $D_0p_{j-1}/q\ge1$，在 (2) 中可放宽 $1+Np_{j-1}\le 2D_0p_{j-1}/q$。代入 (3) 恰得
$$
       C_{d,J}(2+g)^d D_0^{d-2}\,
       \frac{p_j}{p_{j-1}}\,\rho^{d-1}q^{2-d}
         \le C_{d,J,c}(2+g)^d D_0^{d-2}
                         s^{d-1+1/J}\log^{d-1}(2s)\,q .
$$
第一轮的粗界也被 (1) 的末行单份费用支配。加总即得 (1)。$\square$

<a id="english"></a>

## English proof

In the successive local process, count the final vertices by the number of input labels supporting them. At most $d-2$ such labels give the first term of (1). For $d-1$ labels there are at most two endpoints per line. Either the line is actual in the open window or a defining label has a rim entering that window. True interior vertices give the term involving $M$.

For an interior false vertex fix a false label $f$ and a rim encountered in the cell where it was activated. On $H_f$ apply the window zone and promotion argument of Note 170 to the affine span of this rim. Start the estimate at the first rate with expected sample size above one, as explained before (2). Promoting the other defining supports one round before $f$ gives (3). Cancellation leaves the single ratio $p_j/p_{j-1}=s^{1/J}$. Sum over the entering rims and rounds. This charge depends on the root list and the physical rims, with no quota assumption on whole intermediate cells.
