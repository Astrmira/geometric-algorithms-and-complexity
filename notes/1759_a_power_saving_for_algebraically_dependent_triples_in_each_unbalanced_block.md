# 1759　任一不平衡早期块内，满足低次数代数关系的三元组有固定幂次节省

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共同插值系数](1344_a_power_saving_for_shared_interpolation_coefficients_in_every_extremal_unbalanced_block.md#main) · [常数个起点](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#main) · [代数读取](1758_bounded_algebraic_compositions_with_singular_specializations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许每一行有两个独立选择的实参数

取 [1338](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#main) 中一般平面弱网没有固定幂次改进时的早期表及 $m,\omega,B,\tau,\eta,\rho$。其中 $\eta=H_-B^{-\log^2(2m)}$，$\rho=H_-B^{-10}$，对任意固定 $C$ 有 $B^C(\tau+\eta)=o(\rho)$。任选原点或原直线作标号，另一侧称为行。标号坐标分别是 $(x_v,y_v)$ 或 $(s_v,b_v)$，统一写成 $(t_v,Y_v)$。在对偶情形，过原点 $i$ 的邻居满足 $b_v=-x_i s_v+y_i+O(\tau)$。

固定 $0<\beta\le1,\ 0<\gamma<1$ 和正整数 $l$。令 $b=m^\beta$，从早期表任取一个块，至多 $mb^2$ 个标号、$m^2 b$ 行，每行任取至多 $b$ 项。将每个标号的 $t_v$ 改到距离至多 $\eta$ 的 $\widetilde t_v$，同一标号在不同出现处取同一个值。

**定理。** 存在 $\sigma>0$，对充分大的 $m$ 有以下两条结论。块中共用一张至多 $m^\sigma$ 个任意实数的表。每条关系可单独选其中至多 $l$ 项作 $\theta$，用总次数至多 $m^\sigma$、系数绝对值之和至多 $\exp(m^{1-\gamma})$ 的整系数多项式。

1. 同行有序异标号三元组 $(u,v,w)$ 中，满足
$$
       Q(\theta,\widetilde t_u,\widetilde t_v,\widetilde t_w)=0,\qquad
                      Q(\theta,U,V,W)\ne0                           \tag{1}
$$
的总数至多 $m^{2-\sigma}b^4$。按行计重，三点中任意两个都无须确定第三点。
2. 每行 $i$ 另给两个任意实数 $a_i,b_i'$，不计入公共表，各行可以独立选择。满足
$$
           P(\theta,a_i,b_i',\widetilde t_v)=0,\qquad
                        P(\theta,a_i,b_i',T)\ne0                    \tag{2}
$$
的标记关联至多 $m^{2-\sigma}b^2$。此项可以去掉每行至多 $b$ 的限制。

例如 (2) 允许每行单独作有理参数化再取多项式根，允许不同关联使用不同多项式。只在一个不平衡块内检验。(1) 的系数可以依赖公共表，代入公共表后必须还有一项非零。两条均没有假设根的导数下界。扰动是逐标号统一选择，这一点在沿路径传递代数关系时要用到。一般实输入没有自动满足这些代数条件。

## 2　先将三元组变成每行两个参数

反设对任意小的 $\sigma$ 都有反例，取 $\sigma\downarrow0$ 的一列。以下次数与公共表长度均可写为 $m^{o(1)}$，对数系数和预算为 $m^{1-\gamma+o(1)}$。预算作固定次的 1758 运算仍有这些界。每次计算调用的公共表下标个数有固定上界。

若第一条失效，可取到 $m^{2-o(1)} b$ 行，每行有 $m^{-o(1)}b^3$ 个合格三元组。这由总量与单行上界取平均得到。对每条这样的行，称能由当前预算的非零一元式读出的标号为单独可读，允许使用至多 $l$ 个公共参数。若至少三分之一的合格三元组涉及这种标号，则已有 $m^{-o(1)}b$ 个这样的标号。否则在余下三元组逐个取 (1)。

* 若至少一半代入前两项后仍是关于第三项的非零多项式，固定有最多延伸的前两项，它们的值就是两个局部参数，给出 $m^{-o(1)}b$ 个可读标号。
* 否则有 $m^{-o(1)}b^2$ 个不同的前两项满足某个非零二元关系。取 $Q$ 关于 $W$ 的一个非零系数即可。代入其中任何一项后都不会成为零多项式，否则再取一个非零系数就给出那一项的单独读取。固定有最多邻居的第一项，第二项有 $m^{-o(1)}b$ 种，只用一个局部参数。

如此两种反例都给出符合 (2) 的 $m^{2-o(1)}b^2$ 个关联。若起初就是第二种反例，此前无需行长限制。

## 3　不平衡切分与可用输入对

选固定整数 $r\ge10$ 使 $d=2^r+8r-4$ 满足 $1/d<\beta$，下写 $t=m^{1/d}$。按 [1344 第 2 节](1344_a_power_saving_for_shared_interpolation_coefficients_in_every_extremal_unbalanced_block.md#cut) 在这些关联上分色、切分、截高度、剥低度。该段只用标记数、两侧规模及原早期表的间距分色和关联界，不用插值系数。具体地分色只损失 $m^{o(1)}$，取切分参数 $b/t$，损失
$$
          O((b/t)(m^{1+o(1)}+m^2 b)+m^{-5}|F|)=o(|F|),
$$
$F$ 是分色后取定的标记集。按块平均得至多 $mt^2m^{o(1)}$ 个标号、$m^2tm^{o(1)}$ 行和至少 $m^{2-o(1)}t^2$ 个关联。用 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 的上界截掉高次数并剥至两侧平均度的固定小比例，即得 1757 的量级。同行标号第一坐标间距和共点行参数间距至少 $\omega$，无四圈。

由 [1758 第 2 节](1758_bounded_algebraic_compositions_with_singular_specializations.md#main)，该表任一同行三元组都有 (1)，公共实数最多用 $3l$ 个，预算作上述放宽。下面要在输入的实际取值上能读取第三项。每次保留 $m^{2-o(1)}t^2$ 个关联后都可重剥低度，原最大度界给出相同的规模指数。

如果单独可读的关联仍有这个量级，就只取这些，任意输入对可用。否则删掉它们，仍保有原量级。此处单独可读用放宽后的预算及 $3l$ 个下标。称同行两点有关，若在这份预算下有非零二元关系。和第 2 节一样，有关的两点可以从任一点读到另一点。

若有关的同行有序对总数为 $m^{2-o(1)}t^3$，在每行取有最多邻居的标号，只留其邻居。因各行大小至多 $tm^{o(1)}$，共留 $m^{2-o(1)}t^2$ 个关联。同一行的任意两名留存者都可以经所取标号互读，两次读根即可，不必把所取标号另作起点。于是所有异点对都可作输入。

否则沿子列，有关的同行有序对至多 $m^{2-\epsilon}t^3$，$\epsilon>0$ 固定。删除含至少 $m^{-\epsilon/2}t^2$ 个有关对的整行，仅损失 $o(m^{2-o(1)}t^2)$ 个关联（至多 $m^{2-\epsilon/2+o(1)}t^2$）。再剥低度。在各行中，给每个目标选所有不含目标的无关有序对。(1) 在任一这种输入上是关于目标的非零式，否则产生二元关系。每行每目标至少有 $m^{-o(1)}t^2$ 对，每目标合计至少 $m^{1-o(1)}t^2=t^{d+2-o(1)}$ 对，满足 1757。这里的量级二择一可先取子列使命题中所计数的对数指数收敛。

## 4　从小概率读出回到原表

令 $g=8r-2$。应用 [1757](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#main)，每个指定标号以至少 $t^{-g-o(1)}$ 的概率在 $r+1$ 轮内读出。每个起点给出 $(\widetilde t_v,Y_v)$。每次先按第 3 节读出目标的**同一个** $\widetilde t_v$，再用两输入标号的已读坐标作仿射插值给出第二坐标。原坐标的关联残差至多 $\tau$，输入横距至少 $\omega$，故每步的第二坐标误差至多为此前最大误差加 $\eta+\tau$ 后乘 $B^{O(1)}$。读根本身对指定输入精确进行，只作存在性选择，没有在移动后的输入上跟踪根。

现在用四份独立抽样。对小块保留的每行指定两个相隔合格的邻居。分用第一、二份读它们，即能以至少 $t^{-2g-o(1)}$ 的概率读出该行，第三、四份也一样。回到完整早期表，这批 $J=m^{2+1/d+o(1)}$ 条不同行共带有 $Jm^{1+o(1)}$ 个关联。不能在这批行中选出两位间距至少 $\omega$ 的邻行的标号至多贡献 $m^{3+o(1)}$ 个关联，可略。由 [1337 第 4 节](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#expand) 的完整表关联界，能选出两位的标号数至少
$$
                       m^{3/2-o(1)}\sqrt J
                           =m^{5/2+1/(2d)-o(1)} .
$$
为每个这样的标号预选两行，分别用两对抽样读出。再做一次两输入运算，期望读出的标号数至少
$$
               m^{5/2+1/(2d)-4g/d-o(1)}\ge m^{2.2} .             \tag{3}
$$
这里 $r\ge10$ 时 $g/d\le78/1100$。固定一次达到此数的实现。取 $\lambda=\gamma/4$，按 1337 第 4 节在原表交替连线求交，有界轮内即可读到至少 $m^{3-\lambda}$ 个原点。因为从 $m^{2+\epsilon'}$ 个已读顶点出发，另一侧的指数亏损每轮至多减半再加 $o(1)$。此后只做真实指定关联上的两邻居操作，均有间距。最终最大误差至多
$$
                       B^{O_{r,\lambda}(1)}(\eta+\tau)\le\rho .
$$

## 5　和中段弓高比较

四次抽样一共至多 $2^{r+3}$ 个起点，把各自的两个初值补入公共实数表，表长仍为 $m^{o(1)}$。对每个输出，展开树的叶子数、读根和有理运算的总步数，以及用到的公共实数个数都有只依赖 $\beta,\gamma,l$ 的界。这里 $r$ 取满足条件的最小整数。局部两个参数已经在第 3 节消去，不进入这张表。

按 [1336 定理 1](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#main)，上述误差下的点中有至少 $m^{1-\lambda-o(1)}$ 个依次加倍的非零弓高绝对值。每个弓高只再用三个点和固定次有理运算。[1758 式 (3)](1758_bounded_algebraic_compositions_with_singular_specializations.md#main) 给出上界 $m^{1-\gamma+o(1)}$，矛盾。这证明两条结论。$\square$

这里用已给代数关系在块内插值，随后才撤销标记并使用通常的行点生成。没有从一条已知直线推断其全部邻点，故本论证没有给出任意双向割线图的常数种子界，也没有改变 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 的一般上界。

<a id="english"></a>

# 1759　A power saving for algebraically dependent triples in each unbalanced block

[Chinese proof](#main) · [Interpolation](1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md#english) · [Algebraic composition](1758_bounded_algebraic_compositions_with_singular_specializations.md#english)

Take the early tables of [1338](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#english) under the assumption that the general planar weak net upper bound admits no fixed power saving below $3/2$. Use its $m,\omega,B,\tau,\eta,\rho$, so $B^C(\tau+\eta)=o(\rho)$ for every fixed $C$. Use either original points or original lines as labels, the other side as rows. Write label coordinates $(t_v,Y_v)$ for $(x_v,y_v)$ or $(s_v,b_v)$. In the dual case $b_v=-x_i s_v+y_i+O(\tau)$ along the pencil at original point $i$.

Fix $0<\beta\le1,\ 0<\gamma<1$ and an integer $l\ge1$. Put $b=m^\beta$. Take any block with at most $mb^2$ labels and $m^2 b$ rows and retain at most $b$ entries per row. Move each first coordinate $t_v$ by at most $\eta$ to $\widetilde t_v$, consistently across occurrences of the same label.

**Theorem.** For some $\sigma>0$ and all sufficiently large $m$ the following hold. Fix a common list of at most $m^\sigma$ arbitrary real numbers for the block. Each relation separately chooses at most $l$ entries $\theta$ and an integer polynomial of total degree at most $m^\sigma$ and coefficient one-norm at most $\exp(m^{1-\gamma})$.

1. The total number of ordered triples of distinct labels within rows satisfying (1) is at most $m^{2-\sigma}b^4$, counting rows separately. The polynomial must remain nonzero in the three variables after the indicated real parameters are substituted. There is no requirement that any two labels determine the third.
2. Additionally give each row two arbitrary real numbers $a_i,b_i'$ chosen independently across rows. There are at most $m^{2-\sigma}b^2$ flags satisfying (2), which requires a nonzero univariate polynomial after substituting all parameters. The cap of $b$ entries per row is unnecessary here.

Both assertions concern just one block. There is no derivative lower bound at the chosen roots.

**Reduction to two real parameters per row.** If either assertion fails along $\sigma\downarrow0$, take counterexamples with list length and degrees $m^{o(1)}$ and logarithmic norm budget $m^{1-\gamma+o(1)}$. These budgets persist under boundedly many steps of 1758. The number of parameter indices per calculation remains bounded.

Failure of the first assertion gives $m^{2-o(1)}b$ rows with $m^{-o(1)}b^3$ good triples each, by the cap and averaging. Call a label individually readable if it satisfies a nonzero univariate relation using only the allowed common parameters. If at least a third of the good triples in a row touch such labels we obtain $m^{-o(1)}b$ of them. Otherwise fix witnesses for the remaining triples. If at least half remain nonzero in the third variable after the first two labels are substituted, the pair with most extensions gives the two local parameters and $m^{-o(1)}b$ readings. In the other case at least $m^{-o(1)}b^2$ first pairs satisfy a nonzero bivariate relation by taking a coefficient of the third variable. This relation cannot vanish identically upon substituting either label alone, since a nonzero coefficient would give individual readability. Fix the first label of largest degree and read $m^{-o(1)}b$ second labels from it. Thus in both failures we have $m^{2-o(1)}b^2$ flags as in (2), with no prior length cap needed when starting from the second failure.

**Cut and admissible pairs.** Choose the least fixed $r\ge10$ with $d=2^r+8r-4$ satisfying $1/d<\beta$ and put $t=m^{1/d}$. Use the coloring, cut, high degree truncation and pruning of [1344, Section 2](1344_a_power_saving_for_shared_interpolation_coefficients_in_every_extremal_unbalanced_block.md#english), which only use sizes, separation coloring and incidence bounds. After a subpower color loss the cut with parameter $b/t$ loses at most
$$
                 O((b/t)(m^{1+o(1)}+m^2 b)+m^{-5}|F|)=o(|F|),
$$
where $F$ is the chosen color. Averaging gives at most $mt^2 m^{o(1)}$ labels and $m^2t m^{o(1)}$ rows with at least $m^{2-o(1)}t^2$ flags. Truncate high degrees by [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) and peel low degrees as there. The sizes and degrees now have the exponents of 1757, with no four-cycle and the required gaps $\omega$ on both sides.

By 1758, Section 2 every triple in a row satisfies (1), using at most $3l$ common parameters under the enlarged budgets. Each time $m^{2-o(1)}t^2$ flags remain, peel again. The inherited maximum degree bounds preserve all exponents. Pass to subsequences for the following exponent alternatives.

If individually readable flags at these budgets still have that order, retain them and allow every input pair. Otherwise drop them. Call a pair related when a nonzero bivariate relation at the current budgets holds. Either label then reads the other. If there are $m^{2-o(1)}t^3$ such ordered pairs within rows, keep only the neighbors of a highest-degree label in each row for this relation. The maximum row length $tm^{o(1)}$ ensures $m^{2-o(1)}t^2$ flags remain. Any two retained labels on that row read each other through the chosen label in two root steps, without supplying its value as an initial parameter. Again all pairs work.

Otherwise there are at most $m^{2-\epsilon}t^3$ related pairs for some fixed $\epsilon>0$. Remove rows containing at least $m^{-\epsilon/2}t^2$ such pairs, losing at most $m^{2-\epsilon/2+o(1)}t^2$ flags. Peel again. For each target allow every unrelated pair in the row avoiding the target. Relation (1) specializes to a nonzero univariate relation on every such pair since otherwise it yields a bivariate relation. There are at least $m^{-o(1)}t^2$ choices per row and at least $m^{1-o(1)}t^2=t^{d+2-o(1)}$ per target as needed in 1757.

**Returning to the original table.** With $g=8r-2$, each label is read with probability at least $t^{-g-o(1)}$ in $r+1$ interpolation rounds. Give each starting point its $(\widetilde t_v,Y_v)$. At each step recover the specified $\widetilde t_v$ exactly as an allowed root, then interpolate the second coordinate affinely using the two input readings. The error in the second coordinate is at most $B^{O(1)}$ times the previous maximum error plus $B^{O(1)}(\tau+\eta)$ by the input gap. No perturbation of a root as a function of its inputs is needed.

Take four independent samples. Preselect two separated neighbors for each retained row. Use the first two samples separately for these neighbors, giving probability at least $t^{-2g-o(1)}$ of reading the row. The other two samples do the same independently. In the full early graph the $J=m^{2+1/d+o(1)}$ retained rows carry $Jm^{1+o(1)}$ flags. Labels without two separated neighbors among them account for only $m^{3+o(1)}$ flags. By [1337, Section 4](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#english) at least $m^{3/2-o(1)}\sqrt J$ labels admit two such neighbors. Prescribe these rows for each label and use a separate pair of samples per row. One more ordinary two-input step gives the expectation in (3), at least $m^{2.2}$ since $g/d\le78/1100$. Fix one successful outcome. Use alternating joins and intersections in the original graph for boundedly many rounds to read at least $m^{3-\lambda}$ original points for $\lambda=\gamma/4$. The exponent deficit halves up to $o(1)$ at each step after passing exponent two by a fixed amount. These operations all use separated inputs at specified flags. The final error is at most $B^{O_{r,\lambda}(1)}(\eta+\tau)\le\rho$.

The at most $2^{r+3}$ starting labels contribute only constantly many extra real parameters. Each output needs a bounded number of steps and common parameters even after full expansion, with bounds depending only on $\beta,\gamma,l$. Both local parameters have been eliminated. By [1336, Theorem 1](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#english) the moved points witness $m^{1-\lambda-o(1)}$ successively doubling nonzero chord errors in magnitude. Each needs just three points and boundedly many rational operations. Formula (3) of 1758 bounds the length by $m^{1-\gamma+o(1)}$, a contradiction. $\square$

Pair interpolation was used only with additional algebraic relations inside the block. The argument gives no bounded seed assertion for ordinary point-line generation in arbitrary secant graphs and does not change the [general upper bound](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
