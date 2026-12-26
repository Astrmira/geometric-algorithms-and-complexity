# 1750　七步表的 $227/140$ 次矩界

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [两段时钟](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main) · [平移最大值](1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md#main) · [整数系数表与精确合并](../experiments/handbook_20261223/two_offsets_in_the_seven_step_moment.py) · [English proof](#english)

<a id="main"></a>

对 1747 的任意非空有限整数集 $D$ 有
$$
              \boxed{\displaystyle\sum_{f\in 3D-D} n_D(f)^{227/140}\le |D|^4.}             \tag{1}
$$
与 1516 的普通四列表相比，指数只差 $1/280$。1747 表明同一个 $D$ 上两种矩之比可以无界，故不能靠逐点比较把普通界搬过来。下证只用 35 个读数中的 19 个。

**加权形式。** 令 $X=(A,B,C,Z,\delta)$ 及 $V$ 为自由阿贝尔群中有限支撑的随机量，
$F=B+C+Z-A+7\delta$，$h=H(V\mid X)$。写 $E_J(j)=H(J+j\delta)$，$L_J(j)=H(J+j\delta-V)$，以 $+$ 作下标时取 $B,C$ 两项的算术平均。则
$$
\begin{aligned}
280H(F)+454h\le {}&
 26E_A(0)+42E_A(1)+125L_A(0)+87L_A(2)\\
 &+44E_+(2)+91E_+(3)+122E_+(5)\\
 &+81L_+(2)+169L_+(4)+53L_+(7)\\
 &+129E_Z(0)+53L_Z(0)+98L_Z(1).                                    \tag{2}
\end{aligned}
$$

**证明。** 先令 $F$ 决定 $X$。给定 $X$，依照 $V$ 的律独立抽第二份 $W$。关键是让两份平移使用各自的偏移。按以下七种方式将 $(A,B,C,Z,V,W)$ 分别加上 $(a,b,c,0,v,w)\delta$，
$$
 \begin{array}{c|c}
 (a,b,c)&(v,w)\\ \hline
 (-1,3,3)&(-1,-1)\\
 (0,2,5)&(-2,-2),\,(-2,0),\,(0,0)\\
 (1,3,5)&(-1,-1),\,(-1,1),\,(1,1)
 \end{array}
$$
每一行都有 $b+c-a=7$。单行容许暂时出现表外读数。例如首行的 $A-\delta$ 不在原位表，第二行取 $v=-2$ 时 $Z+2\delta-V$ 不在移后表。它们会在不同偏移间抵消。

下面给出有理恒等式的复核方法。用[系数表](../experiments/handbook_20261223/two_offsets_in_the_seven_step_moment.py)中的 `TABLE`，`@` 后为上述五个参数。组内的字母按已加偏移的量计算，$F$ 用 $B+C+Z-A$ 表示。其余符号如下，
$$
\begin{array}{c|l}
 DPQR&A-V,\ B-V,\ C-V,\ Z-V\\
 aeg&B+C-V,\ B+Z-V,\ C+Z-V\\
 cil&A-B-V,\ A-C-V,\ A-Z-V\\
 T&B+C+Z-V\\
 dpqr,\ xfh,\ kmn,\ s&\text{前四行用 } W \text{ 替换 } V\\
 bujy&A-B,\ A-C,\ A-Z,\ V-W
\end{array}
$$
拼接表示联合观察，短横线表示空列表。每组三项 $k,U,J$ 若 $J$ 有一个字符，取 $kH(J\mid U)$。若有两个字符 $J=ij$，取 $k I(i;j\mid U)$。将各项在**加偏移之前**的 $B,C$ 和 $V,W$ 独立换名下平均，即对原随机量换名，偏移参数仍留在原位置。共 12 项条件熵、220 项条件互信息，全部非负。

展开后以 $(A,B,C,Z,V,W,\delta)$ 为列序，对联合观察的系数行取有理行最简形。自由阿贝尔群中乘非零整数单射，故行空间相同给出相同熵。若行空间含 $(-1,1,1,1,0,0,7)$，已知该观察就知道 $F$ 及 $X$。在 $V,W$ 两列上的投影若为零空间、一条坐标轴或全平面，熵分别为 $H(F),H(F)+h,H(F)+2h$。其他直线单独保留其条件熵项，只有在斜率相同或交换两轴后相同时合并。

按上述规则相加，右边的 13 个边缘平均项的系数按 (2) 顺序恰为
$$
 (26,42,125,87),\quad (44,91,122,81,169,53),\quad (129,53,98).
$$
含 $F$ 的三类系数依次为 $34,-174,-140$，其余系数全零。因
$$
    34H(F)-174(H(F)+h)-140(H(F)+2h)=-280H(F)-454h,
$$
得到 (2)。核验只需整数表和分数消元。

一般情形下，对每个 $f$ 按 $X\mid F=f$ 独立选一条记录，保留 $F$ 的边缘律和记录内 $V$ 的条件律。对选择求平均时左边不变，右边由熵的凹性至多为原右边，故 (2) 仍成立。

最后对每个 $f$ 选达到 $n_D(f)$ 的记录，按 $n_D(f)^{227/140}$ 比例抽取，再均匀选择其平移。每个边缘熵至多 $\log |D|$，总权为 $1120$。将 (2) 除以 $280$ 即得 (1)。$\square$

所以 1746 的有限表若有 $S$ 条记录、每条 $M$ 个平移、各读数值数至多 $K$，必有 $SM^{227/140}\le K^4$。它限制这一类下界构造，一般平面弱网的阶仍待确定。

<a id="english"></a>

## A moment bound for the seven-step table

For the maximum translation counts of 1747, (1) holds for every finite nonempty integer set. In fact (2) holds for all finitely supported laws in a free abelian group. Here $F=B+C+Z-A+7\delta$, $X=(A,B,C,Z,\delta)$, $h=H(V\mid X)$, $E_J(j)=H(J+j\delta)$ and $L_J(j)=H(J+j\delta-V)$. The subscript $+$ averages the two slots $B,C$.

**Proof.** First suppose $F$ determines $X$. Draw $W$ independently of $V$ given $X$ with the same conditional law. In each block of [the integer table](../experiments/handbook_20261223/two_offsets_in_the_seven_step_moment.py), the five parameters after `@` specify the increment $(a,b,c,0,v,w)\delta$ to $(A,B,C,Z,V,W)$. Each block has $b+c-a=7$, so reading $B+C+Z-A$ after the increment gives $F$. The two translations can have different increments. Individual blocks may use unavailable readings that cancel across blocks.

Use the symbol array above on the incremented variables, replacing $V$ by $W$ in its first four rows for the corresponding lowercase symbols in its fifth row. A dash denotes the empty list. For each triple $k,U,J$ add $kH(J\mid U)$ for a one-letter $J$, or $kI(i;j\mid U)$ for $J=ij$. Average under independent swaps of the original $B,C$ and $V,W$ before adding the fixed increments. All 12 conditional entropies and 220 conditional mutual informations are nonnegative.

Expand and identify lists with equal rational row spaces in the seven original variables, with $\delta$ last. This is valid by injectivity of multiplication by nonzero integers. For a space containing $F$, conditioning on $F$ leaves just a projection of $(V,W)$. A zero projection, a coordinate axis and the whole plane give joint entropies $H(F)+jh$ for $j=0,1,2$ respectively. Retain other lines separately up to swapping the two axes. Fraction elimination yields the marginal terms in (2), coefficients $34,-174,-140$ for the three classes just specified, and zero elsewhere. Their sum is the right side of (2) minus its left side.

For a general law choose one record per output from the conditional law, retaining the output law and the translation kernel. Averaging preserves the left side and concavity bounds the average right side by the original one. For (1) take maximizing records, use output probabilities proportional to $n_D(f)^{227/140}$ and choose translations uniformly. The marginal weights sum to $1120$ and each entropy is at most $\log |D|$. This proves (1) and $SM^{227/140}\le K^4$ for 1746. The restriction concerns this particular construction. $\square$
