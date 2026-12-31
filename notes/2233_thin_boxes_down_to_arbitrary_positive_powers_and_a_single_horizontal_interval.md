# 2233　用近点对估计把细长块切到任意固定正幂，最细一层允许只剩一个横格

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1727](1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md) · [1948](1948_group_generation_and_two_inputs_in_either_orientation.md) · [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md) · [2225](2225_local_tables_in_cells_at_the_scale_of_the_star_spacing.md) · [有限核验](../experiments/handbook_20261223/block_design_pruning_and_projective_rescalings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　分块和平均人数

取 [2225](2225_local_tables_in_cells_at_the_scale_of_the_star_spacing.md#s1) 的早图。用
$$
 1\le A,B\le m,\quad X=A/m,\quad S=B/m,\quad H=XS,\qquad
       N=A^2B,\quad J=AB^2,\quad I=A^2B^2.
$$
先按长 $S$ 把斜率分格，记左端 $s_0$。再按长 $X,H$ 给 $x,y-s_0x$ 分格。一面旗依这三项落入一个块。两侧同一标号可有多份块内副本。

**平均界。** 对真旗 $(p,i)$，设 $n_{pi},j_{pi}$ 是本块的不同点数和行数。则
$$
           \sum_{p\sim i}n_{pi}\le m^{4+o(1)}N,\qquad
           \sum_{p\sim i}j_{pi}\le m^{4+o(1)}J.                     \tag{1}
$$
这补足 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 中 $N$ 或 $J$ 小于 $m$ 的范围。

同块的点 $q$ 满足
$$
          |q-p|\lesssim X,\qquad
          |y_q-y_p-s_i(x_q-x_p)|\lesssim H .
$$
距离至多 $C H$ 的点对，按 [1727 式 (2)](1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md#main)，再乘每点的行数上界，贡献至多
$$
     m^{4+o(1)}\max(1,m^2H,m^3H^2)\le m^{4+o(1)}N .
$$
在更远的二进壳 $u\le |q-p|\le2u$，若有贡献必有 $|x_q-x_p|\gtrsim u$。每对只配 $O(1+mH/u)=O(mH/u)$ 条邻行，因 $u\lesssim X$。又 $u\gtrsim m^{-2}$，故贡献至多
$$
              m^{4+o(1)}\max(m^2H,m^3Hu)\le m^{4+o(1)}N .
$$
相加得第一式。对同块两行有 $|\Delta s|\le S$ 且
$|\Delta b+x_p\Delta s|\lesssim H$，由两面旗的残差及块内定义得到。交换方向同证第二式。$\square$

<a id="s2"></a>

## 2　从任意正幂的块回到全图

固定 $0<b,a\le1$，先取 $A=m^b,B=m^a$，令 $c=\min(a,b)$，$z=c/16$。给定 $m^{4-o(1)}$ 面旗。在任意一侧用下述方法选出一个起始块和逐层父块。

将两个指数每次各提高至多 $z/10$，经固定层到一。最后可直接用全图。每层按本层和所有更高层的块名一起取交。这样一个本层原块只分成常数份。确实较粗的 $X',S'$ 窗只各遇常数个，新的 $y-s'_0x$ 在原块上的变化至多 $H+O(S' X)=O(X'S')$。全体点、行副本数在每层分别至多 $m^{4+o(1)}/B,m^{4+o(1)}/A$，其中 $A,B$ 用该层参数。前者按每点的斜率格数计，后者按每行的横格数计，在横格内 $y-s_0x$ 的变化至多 $O(H)$。

由 (1) 可先删点数或行数超过标称量 $N,J$ 的充分大次幂倍数的块，所有层合计损失少于四分之一。再在所有层同时反复剥度低于 $B/K,A/K$ 的点副本和行副本，$K=m^{o(1)}$ 充分大，按副本总数所失仍少于四分之一。每个非空块上，点度、行度至多 $O(B),O(A)$，来自星上间距。规模确为 $N,J,I$ 乘 $m^{o(1)}$。因为有 $E$ 面旗时两侧至多 $KE/B,KE/A$ 个，代入遗传关联界可略去线性项，得 $E\ge I m^{-o(1)}$。任取所剩一面旗即可选定整条链。

从起始块任一侧标称量的 $m^{-z}$ 倍个标号出发，每轮加入有两个已知邻居的标号，固定轮后可到达全图某一侧至少 $m^{3-z}$ 个标号。事实上进入父块后，相对标称量的亏损指数至多 $z+3z/10$。若本侧是点，已知 $u\ge Nm^{-1.3z}$，有至少 $uB/K$ 面出旗，至多损失 $Jm^{o(1)}$ 面到只有一个已知邻点的行。因 $A\ge m^c$ 可略去，该层的关联界给
$$
      v\ge m^{-o(1)}B^{3/2}\sqrt u\ge J m^{-0.65z-o(1)}
$$
条已知行。反向交换 $A,B$。每层只需一轮。终层直接用全图时，取两侧各一个常数倍宽窗即可，同样估计成立。$\square$

<a id="s3"></a>

## 3　最细横格中的分组

固定 $0<a\le1$，令 $B=m^a$，在第 1 节取 $A=1$，称这些块为细格。注意此处只用 (1)，不要求一条行在细格内有两个点。各细格可独立给出至多
$$
                         m^{2a/3-\kappa}                            \tag{2}
$$
张表，$0<\kappa<2a/3$，每张符合 [2194 第一节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的预算。以旗计，允许每次选本细格任意一张表读该点的两坐标，误差取 $h\exp(m^\theta)$，$0\le\theta<1$ 固定。

**结论。** 不能在 $m^{4-o(1)}$ 面旗上成功。行侧有对偶形式。

取 $0<b<\min(a,\kappa)$。若有满幂成功，按第 2 节在成功旗中选块，起始层的斜率格与细格完全相同。一个起始块只涉及 $O(m^{2b})$ 个细格，故将各点按所选表分组，用任一保留旗的读法即可。组数至多
$$
              O(m^{2b+2a/3-\kappa})\le (A^2 B)^{2/3} m^{-\kappa/4}.
$$
由 [1948](1948_group_generation_and_two_inputs_in_either_orientation.md#main)，从固定个组作固定轮更新可到达至少 $Nm^{-z}$ 个点，再用第 2 节。因每次计算只合并两个已知读数，固定轮后全表参数预算仍合格，误差放大多项式倍用略大的 $\theta$ 即可。得到超过 $m^{2+1/2}$ 个同表可读标号，与 [2194 第二节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s2) 矛盾。$\square$

允许 $A=1$ 的关键是先按所有真实点对的距离计费。仅仅用边长 $1/m$ 的球内人数界，(1) 的第一项会多出一个 $m$ 代替这里的 $B$。
