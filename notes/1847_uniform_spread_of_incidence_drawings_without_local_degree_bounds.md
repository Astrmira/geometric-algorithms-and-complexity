# 1847　临界点线表在所有赋值下的分散性，不限制当地扩张次数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [概率](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [复刚性](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [有限核验](../experiments/handbook_20261223/local_incidence_and_frame_lifts.py) · [English proof](#english)

<a id="main"></a>

## 1　局部标架

在 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的规模条件和概率下，给图的两侧各一份单射射影标号，分别为点和线，指定旗全部精确关联。底域为 $\mathbb C$ 或 $\mathbb Q_p$ 的有限扩张，$|p|=1/p$。齐次列和对偶行分别乘 $M$ 和 $M^{-1}$。在无穷处用欧氏范数，在有限处用最大模。距离为单位代表外积的范数。

无穷处使点的单位投影均值为 $I/3$。有限处用原始代表模极大理想，要求向量维数 $d=1,2$ 的任何剩余子空间承载的点质量至多 $d/3$。

**定理。** 这样的标架存在。在所有这些标架上，下列球的边缘质量一致为 $o(1)$，对点、线两侧都成立。

* 无穷处半径趋零的球。
* $p\to\infty$ 时任一单个剩余类。
* $p$ 固定时半径趋零的球。

这里点线数和扩张次数可以同时增长。用到 [Tidor 网站所载结构稿，第 3 节](https://hexagonmath.org/2612.06239v1) 的原子、提升和首次位移思路。下面针对幂次误差给出证明。只用一个极限，保留其中可数多的原子。

每条精确直线上的点质量为 $o(1)$。其他指定线各至多贡献一条旗，其余至多有一个线顶点。故无穷处可按 [1550 第 2 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 平衡，实输入也可用实标架。该篇第 4 节给出无穷处的断言。确实这里可取仿射图后把 $B$ 任意增大，$\tau=0$，顶点和旗的质量上界及尖锐测试由 1846 给出。排除原子仅用这些假设，不用对所有顶点传播的临界矩形条件。

有限处极小化
$$
          \sum_x\mu_x\log\|Mx\|-\tfrac13\log|\det M|.
$$
逐点代表预先固定。模去标量，极小值存在。用初等因子分解，去掉左端的整可逆矩阵，右端整可逆矩阵可取收敛子列。设中间对角模的对数为 $a\ge b\ge c$。对每个点，右端变换后极限的第一个非零分量给出相应对数减常数的下界。第一类质量大于 $1/3$，前两类之和大于 $2/3$，故 $a-c\to\infty$ 时目标趋于无穷。比值有界时只剩紧集。把任一剩余子空间放在前 $d$ 维，将前 $d$ 个分量同乘素元。恰好是约化落在子空间内的点损失一层，极小性给出所需界。

## 2　从一个原子得到全部原子

反设有限处存在正质量集中。取子列，使 $p\to\infty$ 并用剩余域上的离散距离，或 $p$ 固定并用原当地距离。所有下述标量也分别按约化或原值使用。沿子列在两侧同时取出可数个原子中心。两个不同中心距离有正极限，原子事件是到相应中心的距离极限为零。极限指把这些距离截到一后作为记录取联合弱极限。另可同时记入与任意对侧中心配对的绝对值等可数多个有界实记录。

说明两个选取细节。

1. 在与前面有限多个中心极限距离均为正的选择中，允许再取子列，每次取新原子质量至少为可能上确界的一半。各质量和至多一，故上确界趋零或过程结束。取对角子列保留每份有限清单的极限。给定 $\beta>0$，可取有限个中心，使对每个固定 $r>0$，离这些中心都超过 $r$ 的部分里，充分小固定半径的任一球最终质量至多 $2\beta$。否则沿半径趋零的子列可再取质量至少 $\beta$ 的新原子。初始给出的集中故保证至少有一个原子。
2. 若从对侧顶点可预测本侧标号，预测误差极限为零的事件几乎处处落在这些原子里。事实上对上一项的外部部分按小球分割，对侧按预测球分割，两族各自不交。用 [1846 式 (4)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 得到命中质量至多 $C(2\beta)^{1/4}+o(1)$。在极限中先令 $r\downarrow0$ 再令 $\beta\downarrow0$。可用严格距离不等式传到开事件。此法也适用于任意指定子集上的有界标量，只要使用原质量。

各中心选定一个单位分量归一为一。再取对角子列使所有有理系数多项式的取值模收敛。模去模趋于零的序列，取分式域，得可数特征零域 $F$。在剩余域情形非零有理常数最终非零，在固定 $p$ 情形其模固定为正。非零分母远离零。以后可以添入可数多个有界标量序列。记点中心为 $X_i$，线中心为 $A_h$。极限配对为零称为关联，对两个中心就是 $F$ 中的关联。

一个与点中心 $X_i$ 关联而自身非原子的线记录，只能与该点原子配对。否则，实际点和 $X_i$ 的连线预言了此线，误差趋零。这里先限到实际点离 $X_i$ 超过固定正数，外积公式给出误差上界为中心配对误差除以两点距离，再令下界趋零。与两个不同中心关联的记录必为原子，因交点或连线唯一且相关二阶子式远离零。对偶同理。故两侧的原子以及与对侧原子关联的记录构成封闭部分，联合质量和两个边缘质量同为 $a>0$。由 1846 式 (2) 有 $a\le a^{4/3}$，所以 $a=1$。

把 $F$ 嵌入 $\mathbb C$，取超越基再作代数扩张即可。对剩余非原子记录，在其唯一指定的线或线束上按酉不变概率另取复标号。给定原记录后独立取样，关联仍成立，尖锐测试由条件期望和 Jensen 保留。复点律的单点和直线质量分别至多 $1/3,2/3$。对原子和指定线用剩余子空间条件即可，固定 $p$ 时极限配对为零蕴含最后模极大理想为零。其他直线只有点原子贡献，若有两个，过它们的线在 $F$ 上定义。固定 $p$ 时将其代表按一个最大分量归一后，任何有限批在线上的原子最终约化在同一直线上，给出同一界。

将复点律混入趋零比例的全射影空间均匀律，两界变严，可以平衡。对一般概率的存在性证明与有限集相同，在逃向无穷时将三个对数奇异值归一化，取极限特征标架，用 Fatou 引理和上述两处严格不等式即可。于是对原律得到一列点均值趋于 $I/3$ 的变换。保留对偶变换和所有记录。由 [1550 第 2 节的二阶变分](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english)，在极限中有
$$
       \mathbb E[Y\mid\text{点记录}]=(I-X)/2,\qquad
       \mathbb E[X\mid\text{线记录}]=(I-Y)/2,                      \tag{1}
$$
这里 $X,Y$ 为点和法向的秩一正交投影。可取对角子列使每个中心的投影收敛。每个非原子记录的对侧投影由所指定的一个中心确定，与 (1) 右端秩为二矛盾。故全部质量由原子承载。

再记下一个结论。即使在本侧记录中添入后续使用的任意可数批记录，给定本侧后任一对侧中心的条件概率也至多 $1/2$。确实所有中心的极限投影已经固定，再用 (1)，沿该中心方向测试即可。尖锐不等式随联合记录进入弱极限，对可测测试用连续函数在边缘下逼近。

## 3　取首个非零位移

对每份有限中心清单可在实际当地域中选代表，精确保持清单内的一切关联。所选代表在变动素数时有指定约化，在固定素数时与原代表之差趋零。为此，把有限个坐标生成的域写成 $\mathbb Q(z,\theta)$，其中 $z$ 为超越基，$\theta$ 的首一极小多项式为 $P(z,T)$。有理表达式所需的有限多个分母和 $P_T(z,\theta)$ 都非零。素数变动时任取 $z$ 的整提升，$\theta$ 为剩余单根。固定 $p$ 时有 $P(z_N,\theta_N)\to0$ 而导数模有正下界。用固定的 $p$ 幂缩放成整系数和整参数后，牛顿迭代给出所需根。确实 $|P(u)|<|P'(u)|^2$ 时，第一步长小于 $|P'(u)|$，导数模保持不变，$|P(u)|/|P'(u)|^2$ 至少逐步平方衰减。清分母后的恒等式均是 $P$ 在 $\mathbb Q(z)[T]$ 中的倍数，故提升精确。

让有限清单充分慢地增长，取中心的不交邻域，固定 $p$ 时半径充分慢地趋零，变动素数时取剩余类。可使漏掉的两侧总质量为 $o(1)$，中心数至多 $m^{1/4}$，每个所用固定中心的质量收敛。所有保留旗的中心对均关联，因为每份固定清单中不关联的配对模有正下界。下文 $X_{i,N},A_{h,N}$ 表示精确提升，$N$ 为序列下标。

固定 $\alpha=10^{-6}$。用一个公共矩阵变换实际标号，变动素数时要求模极大理想等于 $I$，固定 $p$ 时要求模 $p$ 等于 $I$。这些变换构成紧群。各标号都将所属中心指定的单位坐标归一为一。极小化除两侧合计至多 $\alpha$ 质量外，所留标号到各自提升的最大距离 $r_N$。因单射、中心数界和顶点质量界，最小值为正。取 $|s_N|=r_N$。恒等变换表明，变动素数时 $s_N$ 在极大理想内，固定 $p$ 时 $s_N\to0$。在极小位置写
$$
       x=X_{i,N}+s_N u,\qquad a=A_{h,N}+s_N w,\qquad
       A_{h,N}u+wX_{i,N}=-s_Nwu.                                  \tag{2}
$$
位移的指定坐标均为零。保留顶点仍按原来的中心名记录。

变动素数时将范数大于一的位移称为逃出，固定 $p$ 时则指范数趋于无穷的极限事件，可记录 $\|u\|/(1+\|u\|)$ 等。两侧逃出质量和 $q\le\alpha$。逃出点若有未逃出邻线，则这样的邻线至多有一个中心。在 (2) 中 $|A_{h,N}u|=|wx|\le\|w\|$。两个不同邻线中心在指定位移平面上独立，变动素数时逆矩阵范数至多一，固定 $p$ 时对每组固定中心有固定上界。为此，直接对每个固定中心对及固定范数截断，记录本侧看到各类邻居的条件概率，乘积在逃出事件上必为零。对偶同理。由 (1) 的推论，至少一半条件质量也逃出。故
$$
                  q/4\le\Pr(\text{两端逃出})\le(q/2)^{4/3}.
$$
因此 $q=0$。

## 4　消去首次位移

对每对固定中心和有界位移，(2) 给出一个标量预测。变动素数时两端约化后相等，固定 $p$ 时两端之差趋零。用第 2 节的预测论证，在各固定整数截断和中心对上，$-A_{h,N}u$ 和 $wX_{i,N}$ 的共同值几乎处处落在可数多个原子里。可在一次对角选取中保留全部标量原子及距离记录。在本侧记录中，每个可能的对侧中心给出的标量值只用本侧位移即可计算。由 (1) 的推论，几乎每个本侧记录有至少两个不同的对侧中心给出这样的值。这两个值在指定坐标为零的平面上确定整个本侧位移。由两行的逆矩阵界，实际位移在变动素数时有相同约化，在固定 $p$ 时距所确定的代表趋零。线侧同理。

把这些可数多个有界代表加入 $F$，延拓复嵌入。由 (2) 得到一份至多可数的中心及位移联合律，其每面正质量旗上都有
$$
                          A_h u+wX_i=0 \quad\text{于 }F.              \tag{3}
$$
存在同一 $3\times3$ 矩阵 $B$ 使正质量记录均满足
$$
                  u-BX_i\in FX_i,\qquad w+A_hB\in FA_h.             \tag{4}
$$
说明此处怎样处理可能无界的复位移。取覆盖 $1-o(1)$ 质量的有限记录，限制两端都保留的旗并归一。用第 2 节的复平衡序列，按同一矩阵变换每个中心及其位移，再除以变换后中心的长度，并把位移投到相应垂直平面。线行取共轭转置。由关联，去掉平行分量不改变切向方程。有限律的点均值趋于 $I/3$，仍满足带 $o(1)$ 的尖锐测试。

对这列有限律应用 [1550 第 3 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 的切向论证。为明确其适用性，先把每个记录独立复制为许多等权标号，给定原旗后在两端独立选副本。条件期望保持测试，最大质量趋零。去掉条件均值与 (1) 相差超过 $1/100$ 的记录，再如该篇式 (4) 修剪，丢失 $o(1)$ 质量。若剩余部分有非射影位移，减去在射影运动空间的正交投影，把余项按两侧平方和归一。该篇的尾递推此时误差为零，故二阶矩一致可积，极限有六阶矩。极限仍垂直于所有射影运动，且满足线性化方程。该篇末尾的二、三阶变分给出矛盾。因而在充分晚的保留有限表上，**原位移恰为射影运动**。每个固定正质量记录最终至少有一个副本留下。送回原复坐标，(4) 的每个有限子系在复数上相容。把平行性写成外积为零，只含九个未知数的线性方程。取系数行的有限基并消元，得到整个系统在 $F$ 上的解。

取 $B$ 的代表 $B_N$，在变动素数时任取整提升，固定 $p$ 时有界。进一步以 $I-s_NB_N$ 变换实际点，线用逆矩阵。该变换最后属于允许的群。将指定坐标 $d$ 重新归一为一，在原尺度上的新点位移为
$$
            u-B_N X_{i,N}+(B_N X_{i,N})_d X_{i,N}
$$
加上约化为零或趋于零的误差。线的主项是
$w+A_{h,N}B_N-(A_{h,N}B_N)_d A_{h,N}$。由 (4) 和指定坐标为零，两主项也约化为零或趋于零。先取有限多个位移记录，覆盖除 $\alpha/2$ 以外的两侧总质量。因此最终除至多 $\alpha$ 质量外，两侧距离都严格小于 $r_N$，与其极小性矛盾。$\square$

---

<a id="english"></a>

# Uniform spread at all places without a bound on local degrees

## 1. Frames

Use the size assumptions and probability of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english). Give injective projective labels to the points and to the lines with exact incidence on the specified flags. Work over $\mathbb C$ or a finite extension of $\mathbb Q_p$, with $|p|=p^{-1}$. Change point columns and line rows by $M$ on the left and $M^{-1}$ on the right, respectively. Use Euclidean norms at infinity and maximum norms at finite places. Distance is the exterior norm of unit representatives.

At infinity require the point mean projector to be $I/3$. At finite places take primitive representatives and reduce modulo the maximal ideal. Require point mass at most $d/3$ in every residue subspace of vector dimension $d=1,2$.

**Theorem.** Such frames exist. Uniformly over all of them the following sets have marginal mass $o(1)$ on either side.

* Balls of radius tending to zero at infinity.
* Single residue classes for $p\to\infty$.
* Balls of radius tending to zero for fixed $p$.

The local degrees may grow with the sizes. We use the atomic reduction, lifting and first motion ideas in [the structural manuscript hosted by Tidor, Section 3](https://hexagonmath.org/2612.06239v1). For the present power losses we give a single-limit proof with countable atomic laws.

Every exact line carries point mass $o(1)$, since all other line labels each contribute at most one flag and the possible exceptional line has vanishing mass. At infinity balance as in [Note 1550, Section 2](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english), using real frames for real data if desired. Section 4 there gives the archimedean assertion. One can choose affine coordinates and enlarge $B$ arbitrarily with $\tau=0$. The vertex and flag bounds and the sharp tests follow from Note 1846. The argument excluding atoms does not require the critical rectangle condition used later to propagate agreement to every vertex.

At a finite place minimize
$$
          \sum_x\mu_x\log\|Mx\|-\tfrac13\log|\det M|
$$
with the individual lifts fixed. For existence modulo scalars, use elementary divisors and drop the left integral invertible matrix. The right integral invertible matrices have a convergent subsequence. Let the logarithms of the diagonal absolute values be $a\ge b\ge c$. For each point the first nonzero limiting coordinate after the right change gives a lower bound by the corresponding logarithm minus a constant. The first class has mass greater than $1/3$ and the first two together greater than $2/3$. Thus the objective diverges when $a-c\to\infty$. Bounded ratios leave a compact set. Put a chosen residue subspace in the first $d$ coordinates and multiply these coordinates by a uniformizer. Precisely the points reducing into that subspace lose one digit, giving the required bound by minimality.

## 2. One atom forces a purely atomic law

Suppose there is positive concentration at finite places. Pass to growing primes using the discrete metric on residue fields, or to a fixed prime using the local metric. Use reductions or actual values, respectively, for scalar labels as well. Pass to subsequences extracting at most countably many atomic centers on each side. Distinct centers have positive limiting distance. An atom is the event of zero limiting distance to a corresponding center, in a joint weak limit of the distances truncated at one. We allow countably many further bounded real records, including absolute pairings with all opposite centers.

Two details about extraction will also be used for scalars.

1. At each step, among centers separated in the limit from the previous finite list, allowing further subsequences, choose an atom of at least half the supremal possible mass. These masses sum to at most one, so the suprema tend to zero or the process stops. Take a diagonal subsequence preserving the limits for every finite list. Given $\beta>0$ there is an initial list such that for each fixed $r>0$, outside the $r$-neighborhoods of that list any ball of sufficiently small fixed radius eventually has mass at most $2\beta$. Failure would give a new atom of mass at least $\beta$ along a subsequence with radii tending to zero. The initial concentration thus ensures an atom.
2. When the opposite label predicts a label with limiting error zero, that event is almost surely contained in the atoms. Partition the part outside the neighborhoods above by small balls and the other side by the predicted balls. Both families are disjoint. By [Note 1846, (4)](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) their match probability there is at most $C(2\beta)^{1/4}+o(1)$. Use strict inequalities for open events in the weak limit, then let $r\downarrow0$ and $\beta\downarrow0$. This works on any prescribed subsets with the original masses.

Normalize a fixed unit coordinate of each center to one. Pass to a further diagonal subsequence on which the absolute values of all rational polynomial evaluations converge. Quotient by the sequences tending to zero in absolute value and take the fraction field. The resulting countable field $F$ has characteristic zero, since each nonzero rational constant eventually has nonzero reduction at growing primes or has constant positive absolute value at fixed $p$. Nonzero denominators stay bounded away from zero. One can enlarge this construction by countably many bounded scalars later. Write $X_i,A_h$ for point and line centers. Incidence with a center means vanishing limiting pairing, which for two centers is incidence over $F$.

A nonatomic line record incident to $X_i$ can pair only with point atom $i$. Otherwise the join of the actual point with $X_i$ predicts the line with vanishing error. Indeed first require that point to be at distance bounded below from $X_i$. The exterior product identity bounds the prediction error by the absolute center pairing divided by this distance. Then let the lower bound decrease to zero. A record incident to two distinct centers must be atomic, since some two by two minor stays away from zero. The dual statements hold as well. Thus the atoms and the records incident to opposite atoms form a closed part with joint mass and both marginal masses equal to $a>0$. By Note 1846, (2), $a\le a^{4/3}$, so $a=1$.

Embed $F$ into $\mathbb C$ via a transcendence basis followed by algebraic extension. For any remaining nonatomic record draw a complex label from the unitarily invariant law in its uniquely designated line or pencil. Draw independently conditional on the original records. This preserves incidence and the sharp tests by conditional expectation and Jensen. The complex point law assigns a point at most $1/3$ and a line at most $2/3$. For atoms and designated lines use the residue bounds, since vanishing limiting pairing for fixed $p$ implies eventual vanishing after reduction. Any other line gets mass only from point atoms. If there are two, their join is defined over $F$. At fixed $p$ normalize its representative by a largest coordinate. Each finite list of atoms on the join eventually reduces into one residue line, giving the same bound.

Mix the point law with a vanishing proportion of the uniform law on the whole complex plane of projective points. Both inequalities become strict, so we can balance. For arbitrary probabilities the same existence proof works by normalizing the three logarithmic singular values on an escaping sequence, taking limiting eigenframes and using Fatou's lemma and the two strict inequalities. The original law now admits changes with point mean tending to $I/3$. Include the dual changes and all side records. The second variation of [Note 1550, Section 2](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) gives in the limit
$$
       \mathbb E[Y\mid\text{point records}]=(I-X)/2,\qquad
       \mathbb E[X\mid\text{line records}]=(I-Y)/2,                  \tag{1}
$$
where $X,Y$ are the point and normal projectors. Take a diagonal subsequence on which each center projector converges. Each nonatomic record has its opposite projector determined by its designated center. This contradicts rank two in (1). All mass is therefore on the atoms.

Even after including any further countable lists of side records, the conditional probability of any individual opposite center given the current side is at most $1/2$. Indeed the limiting center projectors are fixed. Test (1) in the direction of that center. The sharp inequality passes to the joint weak limit and then to measurable tests by continuous approximation in the marginals.

## 3. First nonzero displacement

For any finite list of centers choose representatives in the actual local fields preserving all incidences in that list exactly. The representatives have the required reductions at growing primes and differ by quantities tending to zero at fixed $p$. To do so, write the field generated by the finite list of coordinates as $\mathbb Q(z,\theta)$ for a transcendence basis $z$ and a primitive element with monic minimal polynomial $P(z,T)$. All the denominators needed for the rational expressions and $P_T(z,\theta)$ are nonzero. At growing primes lift $z$ integrally and use the simple residue root $\theta$. At fixed $p$ use $P(z_N,\theta_N)\to0$ with derivative bounded away from zero. After rescaling by fixed powers of $p$ to make coefficients and arguments integral, Newton iteration gives the required root. Indeed $|P(u)|<|P'(u)|^2$ makes the first step smaller than $|P'(u)|$, keeps the derivative norm constant and at least squares the small ratio at each step. After clearing denominators every required identity is a multiple of $P$ over $\mathbb Q(z)$, so the lifts are exact.

Increase the finite lists sufficiently slowly. Use disjoint neighborhoods of the centers, shrinking sufficiently slowly for fixed $p$ or given by residue classes at growing primes. The combined omitted mass is $o(1)$, the number of centers can be kept below $m^{1/4}$, and each fixed center mass converges. All retained flags have incident centers since each fixed list has nonzero pairings bounded away from zero. Denote the exact lifts by $X_{i,N},A_{h,N}$, where $N$ is the sequence index.

Fix $\alpha=10^{-6}$. Change the actual labels by a common projectivity congruent to $I$ modulo the maximal ideal for growing primes or modulo $p$ for fixed $p$. These matrices form a compact group. Normalize the designated coordinate of each label to one. Minimize the maximum distance $r_N$ to the respective lifts, allowing combined exceptional mass at most $\alpha$ among retained labels. Injectivity and the bounds on center counts and vertex masses give a positive minimum. Choose $|s_N|=r_N$. The identity gives $s_N$ in the maximal ideal for growing primes and $s_N\to0$ for fixed $p$. At the minimum write
$$
       x=X_{i,N}+s_N u,\qquad a=A_{h,N}+s_N w,\qquad
       A_{h,N}u+wX_{i,N}=-s_Nwu.                                  \tag{2}
$$
Displacements vanish in the designated coordinates. Retain the original center names as records.

Call a displacement escaping if its norm exceeds one at growing primes or tends to infinity in the limiting records at fixed $p$, using records such as $\|u\|/(1+\|u\|)$. Their combined mass $q$ is at most $\alpha$. For an escaping point all nonescaping neighboring lines must use at most one center. Indeed $|A_{h,N}u|=|wx|\le\|w\|$. Two distinct line centers restrict to independent forms on the plane of zero designated coordinate. Their inverse matrix has norm at most one for growing primes and is bounded for each fixed pair of centers at fixed $p$. Formally, for every fixed center pair and fixed norm cutoff include the two conditional probabilities of seeing such neighbors as point records. Their product vanishes on the escaping event. Take all integer cutoffs at fixed $p$. The dual argument is identical. By the consequence of (1), at least half the conditional mass then escapes on the other side. Thus
$$
                     q/4\le\Pr(\text{both escape})\le(q/2)^{4/3},
$$
so $q=0$.

## 4. Removing the first motion

For each fixed pair of centers and bounded displacements, (2) is a scalar prediction. The two scalars $-A_{h,N}u,wX_{i,N}$ agree after reduction at growing primes or up to a vanishing error at fixed $p$. By Section 2 their common value lies almost surely in countably many atoms. Use all fixed integer cutoffs and center pairs and retain their scalar atoms and distance records along one diagonal subsequence. On the current side, the scalar at each possible opposite center is computed from the displacement on this side alone. By (1) almost every record has at least two different opposite centers giving such values. These determine the whole displacement in the plane of zero designated coordinate. The two-row inverse bound gives agreement after reduction at growing primes or vanishing error at fixed $p$. The same holds on lines.

Adjoin the countably many bounded representatives to $F$ and extend the complex embedding. This gives a countable joint law of centers and displacements, satisfying on every positive-mass flag
$$
                          A_h u+wX_i=0 \quad\text{over }F.            \tag{3}
$$
There is a common $3\times3$ matrix $B$ such that all positive-mass records satisfy
$$
                  u-BX_i\in FX_i,\qquad w+A_hB\in FA_h.             \tag{4}
$$
Here is the argument allowing for unbounded complex displacements. Restrict to finite lists covering $1-o(1)$ of the mass and normalize the remaining flags. Use the sequence of complex balancing changes from Section 2. Transform each center and displacement by the same change, divide by the norm of the transformed center and project the displacement perpendicular to the unit center. For line rows use conjugate transposes. Incidence makes the parallel components irrelevant to the tangent equation. The resulting finite laws have point mean tending to $I/3$ and still satisfy the sharp tests up to $o(1)$.

Apply the tangent argument of [Note 1550, Section 3](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). For clarity, split every record into many equally weighted copies drawn independently at the two ends given the original flag. This preserves the tests by conditional expectation and makes maximum mass vanish. Delete the records where the conditional means deviate from (1) by more than $1/100$ and trim as in (4) there, losing $o(1)$ mass. If nonprojective motions remain, subtract the orthogonal projection onto projective motions and normalize the remainder in the sum of the marginal squared norms. The tail recursion there has zero error, giving uniform integrability of the squares and sixth moments in the limit. The limiting motion is still orthogonal to all projective motions and satisfies the linearized equation. The second and third variations at the end of that section give a contradiction. Hence on all sufficiently late retained finite laws the original motions are exactly projective. Every fixed positive-mass record eventually has a surviving copy. Returning to the original complex coordinates gives consistency over $\mathbb C$ of every finite subsystem of (4). Taking exterior products gives linear equations in just nine unknowns. Choose a finite basis of coefficient rows and eliminate to obtain a solution over $F$ of the entire system.

Take representatives $B_N$ of $B$, using arbitrary integral lifts at growing primes and bounded representatives at fixed $p$. Apply $I-s_NB_N$ to the actual points and the inverse on the right to lines. These changes eventually belong to the allowed group. Renormalizing the designated coordinate $d$ gives new point displacement at the old scale
$$
            u-B_N X_{i,N}+(B_N X_{i,N})_d X_{i,N}
$$
up to an error zero after reduction or tending to zero. The line expression is $w+A_{h,N}B_N-(A_{h,N}B_N)_d A_{h,N}$. By (4) and the vanishing designated coordinate the main terms also vanish in the corresponding limits. First take finitely many displacement records covering all but $\alpha/2$ combined mass. Eventually all distances on both sides are strictly smaller than $r_N$ except for combined mass at most $\alpha$, contradicting minimality. $\square$
